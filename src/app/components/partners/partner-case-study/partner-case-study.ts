import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalShellComponent } from '../../shared/modal-shell/modal-shell';
import { MediaGalleryComponent } from '../../shared/media-gallery/media-gallery';
import { PartnerLogoComponent } from '../partner-logo/partner-logo';
import { LanguageService } from '../../../services/language.service';
import { CaseStudy, Partner } from '../../../models/partner';
import { CAMPAIGNS } from '../../../data/campaigns.data';
import { CAMPAIGN_CATEGORY_LABEL_KEY, Campaign } from '../../../models/campaign';

/**
 * Partner case study (client remark 6).
 *
 * User flow: Partners → logo carousel → click partner → this → gallery + videos +
 * description.
 *
 * EVERY section below the name is *ngIf-guarded. A partner with no case study shows
 * its name, description and tags and nothing else — no empty headings, no zeroed
 * stats row, no "coming soon" placeholder. That is the whole point: the UI is
 * complete, and content arrives per partner over time.
 */
@Component({
  selector: 'app-partner-case-study',
  standalone: true,
  imports: [CommonModule, ModalShellComponent, MediaGalleryComponent, PartnerLogoComponent],
  template: `
    <app-modal-shell [titleId]="titleId" (closed)="closed.emit()">
      <header class="pcs-header">
        <!-- Reuses the carousel tile purely as a visual, hence clone=true: it must
             not be a nested button inside the dialog. -->
        <div class="pcs-logo">
          <app-partner-logo [partner]="partner" [clone]="true"></app-partner-logo>
        </div>

        <div class="pcs-heading">
          <h2 [id]="titleId" class="pcs-name">{{ lang.t(partner.name) }}</h2>

          <p class="pcs-date" *ngIf="cs?.date">
            <span class="pcs-label">{{ t('caseStudy.date') }}:</span>
            {{ lang.t(cs!.date!) }}
          </p>

          <a
            *ngIf="partner.website"
            class="pcs-website"
            [href]="partner.website"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('common.website') }}
          </a>
        </div>
      </header>

      <p class="pcs-description">{{ lang.t(partner.description) }}</p>

      <section *ngIf="cs?.overview" class="pcs-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.overview') }}</h3>
        <p>{{ lang.t(cs!.overview!) }}</p>
      </section>

      <section *ngIf="cs?.services?.length" class="pcs-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.services') }}</h3>
        <ul class="pcs-checklist" role="list">
          <li *ngFor="let item of cs!.services">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span>{{ lang.t(item) }}</span>
          </li>
        </ul>
      </section>

      <section *ngIf="cs?.deliverables?.length" class="pcs-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.deliverables') }}</h3>
        <ul class="pcs-checklist" role="list">
          <li *ngFor="let item of cs!.deliverables">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
            <span>{{ lang.t(item) }}</span>
          </li>
        </ul>
      </section>

      <!-- Gallery. This is where remark 6's All/Photos/Videos/Drone/Documentaries/
           Campaigns filter row appears — derived from the media present, so it can
           never offer a filter that returns nothing. -->
      <section *ngIf="cs?.media?.length" class="pcs-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.gallery') }}</h3>
        <app-media-gallery [media]="cs!.media!"></app-media-gallery>
      </section>

      <figure *ngIf="cs?.testimonial" class="pcs-testimonial">
        <blockquote>{{ lang.t(cs!.testimonial!.quote) }}</blockquote>
        <figcaption>
          <span class="pcs-author">{{ cs!.testimonial!.author }}</span>
          <span class="pcs-role" *ngIf="cs!.testimonial!.role">
            — {{ lang.t(cs!.testimonial!.role!) }}
          </span>
        </figcaption>
      </figure>

      <section *ngIf="relatedCampaigns.length" class="pcs-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.relatedProjects') }}</h3>
        <ul class="pcs-related" role="list">
          <li *ngFor="let campaign of relatedCampaigns">
            <span class="pcs-related-title">{{ lang.t(campaign.title) }}</span>
            <span class="pcs-related-category">{{ categoryLabel(campaign) }}</span>
          </li>
        </ul>
      </section>

      <ul class="pcs-tags" *ngIf="allTags.length" role="list">
        <li *ngFor="let tag of allTags" class="pcs-tag">{{ lang.t(tag) }}</li>
      </ul>

      <!-- Stats row at the bottom of the partner page, per remark 6. -->
      <section *ngIf="cs?.stats?.length" class="pcs-stats-block">
        <h3 class="pcs-subhead">{{ t('caseStudy.stats') }}</h3>
        <ul class="pcs-stats" role="list">
          <li *ngFor="let stat of cs!.stats" class="pcs-stat">
            <svg class="pcs-stat-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
            </svg>
            <span class="pcs-stat-value">{{ stat.value }}</span>
            <span class="pcs-stat-label">{{ lang.t(stat.label) }}</span>
          </li>
        </ul>
      </section>
    </app-modal-shell>
  `,
  styleUrls: ['./partner-case-study.scss'],
})
export class PartnerCaseStudyComponent implements OnInit {
  @Input({ required: true }) partner!: Partner;
  @Output() closed = new EventEmitter<void>();

  readonly lang = inject(LanguageService);

  /** Resolved once, not per change-detection tick. */
  relatedCampaigns: Campaign[] = [];

  ngOnInit(): void {
    this.relatedCampaigns = CAMPAIGNS.filter((c) => c.partnerId === this.partner.id);
  }

  /** Cheap alias so the template does not repeat `partner.caseStudy` everywhere. */
  get cs(): CaseStudy | undefined {
    return this.partner.caseStudy;
  }

  get titleId(): string {
    return `partner-title-${this.partner.id}`;
  }

  /** The partner's own tags, plus any extra categories the case study adds. */
  get allTags() {
    return [...this.partner.tags, ...(this.cs?.categories ?? [])];
  }

  categoryLabel(campaign: Campaign): string {
    return this.t(CAMPAIGN_CATEGORY_LABEL_KEY[campaign.category]);
  }

  t(key: string): string {
    return this.lang.translate(key);
  }
}
