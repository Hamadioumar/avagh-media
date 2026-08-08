import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalShellComponent } from '../../shared/modal-shell/modal-shell';
import { MediaGalleryComponent } from '../../shared/media-gallery/media-gallery';
import { LanguageService } from '../../../services/language.service';
import { CAMPAIGN_CATEGORY_LABEL_KEY, Campaign } from '../../../models/campaign';

/**
 * One campaign's dedicated presentation (client remark 4): a collage of all its
 * media, a short description, the date, and clear categorisation.
 *
 * Every block after the title is *ngIf-guarded, so a campaign with no tags, no
 * date or no media renders no empty headings.
 */
@Component({
  selector: 'app-campaign-modal',
  standalone: true,
  imports: [CommonModule, ModalShellComponent, MediaGalleryComponent],
  template: `
    <app-modal-shell [titleId]="titleId" (closed)="closed.emit()">
      <header class="cm-header">
        <span class="cm-category" [attr.data-category]="campaign.category">
          {{ t(categoryKey) }}
        </span>
        <h2 [id]="titleId" class="cm-title">{{ lang.t(campaign.title) }}</h2>
        <p class="cm-date" *ngIf="campaign.date">{{ lang.t(campaign.date) }}</p>
      </header>

      <p class="cm-description">{{ lang.t(campaign.description) }}</p>

      <section class="cm-gallery" *ngIf="campaign.media.length">
        <h3 class="cm-subhead">{{ t('caseStudy.gallery') }}</h3>
        <app-media-gallery [media]="campaign.media"></app-media-gallery>
      </section>

      <ul class="cm-tags" *ngIf="campaign.tags?.length" role="list">
        <li *ngFor="let tag of campaign.tags" class="cm-tag">{{ lang.t(tag) }}</li>
      </ul>
    </app-modal-shell>
  `,
  styleUrls: ['./campaign-modal.scss'],
})
export class CampaignModalComponent {
  @Input({ required: true }) campaign!: Campaign;
  @Output() closed = new EventEmitter<void>();

  readonly lang = inject(LanguageService);

  get titleId(): string {
    return `campaign-title-${this.campaign.id}`;
  }

  get categoryKey(): string {
    return CAMPAIGN_CATEGORY_LABEL_KEY[this.campaign.category];
  }

  t(key: string): string {
    return this.lang.translate(key);
  }
}
