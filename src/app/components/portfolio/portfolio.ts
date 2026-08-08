import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { CampaignModalComponent } from './campaign-modal/campaign-modal';
import { CAMPAIGNS } from '../../data/campaigns.data';
import {
  CAMPAIGN_CATEGORY_LABEL_KEY,
  CAMPAIGN_CATEGORY_ORDER,
  Campaign,
  CampaignCategory,
} from '../../models/campaign';

/** How many cards to show before "Load More". */
const PAGE_SIZE = 6;

/**
 * Portfolio section (client remark 4).
 *
 * The data model change is the substance here — see campaigns.data.ts. This
 * component's job is to present campaigns so that different kinds of work read
 * differently, rather than as a uniform grid of identical tiles.
 */
@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, CampaignModalComponent],
  template: `
    <section id="portfolio" class="portfolio-section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">{{ translate('portfolio.title') }}</h2>
          <p class="section-subtitle">{{ translate('portfolio.subtitle') }}</p>
        </div>

        <!--
          Filter row. Offers 'all' plus ONLY the categories that actually have
          campaigns, and hides itself entirely unless there are at least two kinds
          of work to filter between. That is why the old empty video/brand tabs
          cannot come back: an empty tab is unrepresentable.
        -->
        <div
          class="portfolio-filters"
          *ngIf="showFilters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <button
            *ngFor="let cat of categories"
            class="filter-btn"
            [class.active]="activeCategory === cat"
            [attr.aria-pressed]="activeCategory === cat"
            (click)="setCategory(cat)"
            type="button"
          >
            {{ categoryLabel(cat) }}
          </button>
        </div>

        <p class="sr-only" aria-live="polite">
          {{ filtered.length }} {{ translate('portfolio.resultCount') }}
        </p>

        <!--
          "single" collapses the multi-column grid to one centred column. A lone
          featured card spanning 2 of 3 columns leaves a third of the row empty,
          which reads as a card that failed to load. The class stops applying by
          itself once a second campaign is added.
        -->
        <div
          class="portfolio-grid"
          [class.single]="filtered.length === 1"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <article
            *ngFor="let campaign of paged; trackBy: trackByCampaign"
            class="portfolio-item"
            [attr.data-category]="campaign.category"
            [class.featured]="campaign.isFeatured"
          >
            <div class="item-card">
              <div class="item-image">
                <img
                  *ngIf="cover(campaign) as coverSrc"
                  [src]="coverSrc"
                  [alt]="lang.t(campaign.title)"
                  loading="lazy"
                  decoding="async"
                />

                <div class="item-overlay">
                  <div class="overlay-content">
                    <span class="item-category">{{ categoryLabel(campaign.category) }}</span>
                    <h3 class="item-title">{{ lang.t(campaign.title) }}</h3>
                    <p class="item-description">{{ lang.t(campaign.summary) }}</p>
                    <!--
                      Presentational only. This used to be a real <button> inside
                      an opacity:0 overlay, so keyboard users tabbed to an
                      invisible control. The whole card is now one button
                      (.item-trigger) and this is inert.
                    -->
                    <span class="view-btn" aria-hidden="true">
                      <span>{{ translate('portfolio.viewProject') }}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div *ngIf="videoCount(campaign) > 0" class="play-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              <div class="item-footer">
                <span class="item-type-badge">{{ categoryLabel(campaign.category) }}</span>
                <span class="item-media-count">{{ mediaSummary(campaign) }}</span>
              </div>

              <!-- One tab stop per card, covering the whole tile. -->
              <button
                type="button"
                class="item-trigger"
                [attr.aria-label]="translate('portfolio.viewProject') + ': ' + lang.t(campaign.title)"
                (click)="openCampaign(campaign)"
              ></button>
            </div>
          </article>
        </div>

        <div
          class="portfolio-footer"
          *ngIf="filtered.length > visibleCount"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <button class="load-more-btn" type="button" (click)="loadMore()">
            <span>{{ translate('portfolio.loadMore') }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!--
      Placed AFTER </section> deliberately: several sections use backdrop-filter,
      which creates a containing block, and a position: fixed backdrop nested
      inside one would be clipped to the section instead of covering the viewport.
    -->
    <app-campaign-modal
      *ngIf="selectedCampaign"
      [campaign]="selectedCampaign"
      (closed)="closeCampaign()"
    ></app-campaign-modal>
  `,
  styleUrls: ['./portfolio.scss'],
})
export class PortfolioComponent {
  readonly lang = inject(LanguageService);

  readonly campaigns = CAMPAIGNS;

  /**
   * The categories that actually have campaigns. Computed once at construction,
   * not in a template getter — the old code rebuilt its label maps on every
   * change-detection tick.
   */
  private readonly realCategories: readonly CampaignCategory[] = CAMPAIGN_CATEGORY_ORDER.filter(
    (c) => CAMPAIGNS.some((x) => x.category === c)
  );

  /** 'all' plus the real categories, for the filter row. */
  readonly categories: readonly (CampaignCategory | 'all')[] = ['all', ...this.realCategories];

  /**
   * The filter row only earns its space when there is more than one KIND of work
   * to filter between. With a single campaign, offering "All" and its one
   * category would be two buttons that produce identical results — so the row
   * hides itself, and the empty video/brand tabs of the old design cannot return.
   */
  get showFilters(): boolean {
    return this.realCategories.length > 1;
  }

  activeCategory: CampaignCategory | 'all' = 'all';
  visibleCount = PAGE_SIZE;
  selectedCampaign: Campaign | null = null;

  get filtered(): readonly Campaign[] {
    return this.activeCategory === 'all'
      ? this.campaigns
      : this.campaigns.filter((c) => c.category === this.activeCategory);
  }

  get paged(): readonly Campaign[] {
    return this.filtered.slice(0, this.visibleCount);
  }

  setCategory(category: CampaignCategory | 'all'): void {
    this.activeCategory = category;
    this.visibleCount = PAGE_SIZE;
  }

  loadMore(): void {
    this.visibleCount += PAGE_SIZE;
  }

  openCampaign(campaign: Campaign): void {
    this.selectedCampaign = campaign;
  }

  closeCampaign(): void {
    this.selectedCampaign = null;
  }

  /** media[0] doubles as the card cover. */
  cover(campaign: Campaign): string | null {
    return campaign.media.find((m) => m.src)?.src ?? null;
  }

  photoCount(campaign: Campaign): number {
    return campaign.media.filter((m) => m.kind === 'photo').length;
  }

  videoCount(campaign: Campaign): number {
    return campaign.media.filter((m) => m.kind !== 'photo').length;
  }

  /** e.g. "7 photos · 2 videos", omitting either half when it is zero. */
  mediaSummary(campaign: Campaign): string {
    const parts: string[] = [];
    const photos = this.photoCount(campaign);
    const videos = this.videoCount(campaign);
    if (photos) parts.push(`${photos} ${this.translate('portfolio.count.photos')}`);
    if (videos) parts.push(`${videos} ${this.translate('portfolio.count.videos')}`);
    return parts.join(' · ');
  }

  categoryLabel(category: CampaignCategory | 'all'): string {
    return this.translate(
      category === 'all' ? 'portfolio.filter.all' : CAMPAIGN_CATEGORY_LABEL_KEY[category]
    );
  }

  translate(key: string): string {
    return this.lang.translate(key);
  }

  trackByCampaign(_: number, campaign: Campaign): string {
    return campaign.id;
  }
}
