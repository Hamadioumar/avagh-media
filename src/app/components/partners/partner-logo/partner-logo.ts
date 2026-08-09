import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../../services/language.service';
import { Partner, partnerLogoPath } from '../../../models/partner';

/**
 * One tile in the partner carousel.
 *
 * TWO-LAYER FALLBACK
 * The wordmark is the BASE layer and the <img> fades in over it. That is better
 * than swapping the image out on error: there is no broken-image glyph at any
 * point, it behaves correctly with loading="lazy" inside a translating container,
 * and dropping a PNG in later simply covers the wordmark with zero code change.
 *
 * WHY THIS IS A COMPONENT
 * The marquee renders the partner list twice to loop seamlessly, so the duplicate
 * set has to be aria-hidden. But aria-hidden on a subtree containing focusable
 * elements is an accessibility violation — screen readers hide it while the
 * keyboard still lands there. So `clone` renders a plain <span>: genuinely
 * non-interactive, not merely tabindex="-1".
 */
@Component({
  selector: 'app-partner-logo',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Interactive tile (remark 6: "every partner logo must be clickable"). -->
    <button
      *ngIf="!clone"
      type="button"
      class="logo-item"
      [class.has-logo]="loaded"
      [attr.aria-label]="triggerLabel()"
      (click)="activated.emit(partner)"
    >
      <ng-container *ngTemplateOutlet="layers"></ng-container>
    </button>

    <!-- Marquee duplicate: inert, and hidden from assistive tech by the parent. -->
    <span *ngIf="clone" class="logo-item is-clone" [class.has-logo]="loaded">
      <ng-container *ngTemplateOutlet="layers"></ng-container>
    </span>

    <ng-template #layers>
      <span class="logo-wordmark">{{ partner.shortName || lang.t(partner.name) }}</span>
      <img
        *ngIf="!failed"
        [src]="logoPath"
        [alt]="clone ? '' : lang.t(partner.name)"
        [class.is-loaded]="loaded"
        (load)="loaded = true"
        (error)="failed = true"
        loading="lazy"
        decoding="async"
        width="120"
        height="60"
      />
    </ng-template>
  `,
  styleUrls: ['./partner-logo.scss'],
})
export class PartnerLogoComponent {
  @Input({ required: true }) partner!: Partner;
  /** True for the marquee's duplicated set: renders inert. */
  @Input() clone = false;

  @Output() activated = new EventEmitter<Partner>();

  readonly lang = inject(LanguageService);

  loaded = false;
  failed = false;

  get logoPath(): string {
    return partnerLogoPath(this.partner);
  }

  triggerLabel(): string {
    return `${this.lang.translate('common.viewCaseStudy')}: ${this.lang.t(this.partner.name)}`;
  }
}
