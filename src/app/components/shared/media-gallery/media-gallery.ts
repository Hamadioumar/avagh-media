import { Component, HostListener, Input, OnChanges, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../../services/language.service';
import { I18nText } from '../../../models/i18n';
import { MEDIA_KIND_LABEL_KEY, MEDIA_KIND_ORDER, MediaItem, MediaKind } from '../../../models/media';

/**
 * Collage + filter row + lightbox, shared by campaign and partner case-study
 * modals (client remarks 4 and 6).
 *
 * Two deliberate design decisions:
 *
 * 1. The filter chips are DERIVED from the media present, not hardcoded to the
 *    client's six-item list. That is what guarantees "no empty shells": a filter
 *    can never be shown if selecting it would produce nothing. The chip row hides
 *    itself entirely when there is only one kind.
 *
 * 2. The lightbox renders INSIDE this component, which is already inside the
 *    modal's focus trap. That avoids nesting one focus trap in another; Escape
 *    closes the lightbox first and only then reaches the modal.
 */
@Component({
  selector: 'app-media-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="mg">
      <!-- Only rendered when there is a real choice to make. -->
      <div
        class="mg-filters"
        *ngIf="showFilters && availableKinds.length > 1"
        role="group"
        [attr.aria-label]="t('caseStudy.gallery')"
      >
        <button
          type="button"
          class="mg-chip"
          [class.is-active]="activeKind === null"
          [attr.aria-pressed]="activeKind === null"
          (click)="setKind(null)"
        >
          {{ t('media.filter.all') }}
          <span class="mg-chip-count">{{ media.length }}</span>
        </button>
        <button
          *ngFor="let kind of availableKinds"
          type="button"
          class="mg-chip"
          [class.is-active]="activeKind === kind"
          [attr.aria-pressed]="activeKind === kind"
          (click)="setKind(kind)"
        >
          {{ t(kindLabelKey(kind)) }}
          <span class="mg-chip-count">{{ countOf(kind) }}</span>
        </button>
      </div>

      <!-- Pure CSS mosaic: the first tile spans 2x2 and every fifth spans 2
           columns, which reads as a collage without a masonry library. -->
      <ul class="mg-grid" role="list">
        <li *ngFor="let item of visible; trackBy: trackByMedia; index as i" class="mg-tile">
          <button
            type="button"
            class="mg-tile-btn"
            [attr.aria-label]="tileLabel(item)"
            (click)="openLightbox(i)"
          >
            <img
              *ngIf="item.src"
              [src]="item.src"
              [alt]="item.caption ? lang.t(item.caption) : ''"
              [attr.width]="item.width || null"
              [attr.height]="item.height || null"
              loading="lazy"
              decoding="async"
            />
            <span class="mg-play" *ngIf="item.kind !== 'photo'" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            </span>
          </button>
        </li>
      </ul>
    </div>

    <!-- Lightbox. Inside the modal's existing focus trap by design. -->
    <div class="mg-lightbox" *ngIf="lightboxIndex !== null" (click)="closeLightbox()">
      <div class="mg-lightbox-inner" (click)="$event.stopPropagation()">
        <ng-container *ngIf="current as item">
          <video
            *ngIf="item.videoUrl; else stillOrLink"
            [src]="item.videoUrl"
            [poster]="item.src || null"
            controls
            preload="metadata"
            playsinline
          ></video>

          <ng-template #stillOrLink>
            <img *ngIf="item.src" [src]="item.src" [alt]="item.caption ? lang.t(item.caption) : ''" />
            <!-- externalUrl only: link out rather than iframe. Embedding third
                 party players would need CSP and privacy work for content we
                 have nothing to test against yet. -->
            <a
              *ngIf="!item.src && item.externalUrl"
              class="mg-external"
              [href]="item.externalUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t('media.openExternal') }}
            </a>
          </ng-template>

          <p class="mg-lightbox-bar">
            <span class="mg-caption" *ngIf="item.caption">{{ lang.t(item.caption) }}</span>
            <span class="mg-counter">{{ lightboxIndex! + 1 }} / {{ visible.length }}</span>
          </p>
        </ng-container>

        <button
          type="button"
          class="mg-nav mg-prev"
          *ngIf="visible.length > 1"
          [attr.aria-label]="t('common.previous')"
          (click)="step(-1)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          type="button"
          class="mg-nav mg-next"
          *ngIf="visible.length > 1"
          [attr.aria-label]="t('common.next')"
          (click)="step(1)"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  `,
  styleUrls: ['./media-gallery.scss'],
})
export class MediaGalleryComponent implements OnChanges {
  @Input({ required: true }) media: MediaItem[] = [];
  @Input() showFilters = true;

  readonly lang = inject(LanguageService);

  /**
   * Computed once per input change into plain fields, NOT getters called from the
   * template — a getter here would re-derive on every change-detection tick.
   */
  availableKinds: MediaKind[] = [];
  visible: MediaItem[] = [];
  activeKind: MediaKind | null = null;
  lightboxIndex: number | null = null;

  ngOnChanges(): void {
    this.availableKinds = MEDIA_KIND_ORDER.filter((k) => this.media.some((m) => m.kind === k));
    this.activeKind = null;
    this.recompute();
  }

  get current(): MediaItem | null {
    return this.lightboxIndex === null ? null : this.visible[this.lightboxIndex] ?? null;
  }

  setKind(kind: MediaKind | null): void {
    this.activeKind = kind;
    this.recompute();
  }

  private recompute(): void {
    this.visible = this.activeKind ? this.media.filter((m) => m.kind === this.activeKind) : [...this.media];
    this.lightboxIndex = null;
  }

  countOf(kind: MediaKind): number {
    return this.media.filter((m) => m.kind === kind).length;
  }

  kindLabelKey(kind: MediaKind): string {
    return MEDIA_KIND_LABEL_KEY[kind];
  }

  openLightbox(index: number): void {
    this.lightboxIndex = index;
  }

  closeLightbox(): void {
    this.lightboxIndex = null;
  }

  step(delta: number): void {
    if (this.lightboxIndex === null) return;
    const n = this.visible.length;
    this.lightboxIndex = (this.lightboxIndex + delta + n) % n;
  }

  /**
   * Arrow keys move through the lightbox; direction is mapped through the writing
   * direction so "next" always means forward. Escape closes the lightbox only —
   * the modal shell's own handler takes over once this is closed.
   *
   * Bound on the host rather than the lightbox element: after a tile click focus
   * stays on that tile button, which is inside this component, so host-level
   * keydown still hears the keystrokes.
   */
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.lightboxIndex === null) return;
    const forwardKey = this.lang.isRTL ? 'ArrowLeft' : 'ArrowRight';
    const backKey = this.lang.isRTL ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === forwardKey) {
      event.preventDefault();
      this.step(1);
    } else if (event.key === backKey) {
      event.preventDefault();
      this.step(-1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.closeLightbox();
    }
  }

  tileLabel(item: MediaItem): string {
    const caption = item.caption ? this.lang.t(item.caption) : '';
    const kind = this.t(MEDIA_KIND_LABEL_KEY[item.kind]);
    return caption ? `${kind}: ${caption}` : kind;
  }

  t(key: string): string {
    return this.lang.translate(key);
  }

  trackByMedia(_: number, item: MediaItem): string {
    return item.id;
  }
}
