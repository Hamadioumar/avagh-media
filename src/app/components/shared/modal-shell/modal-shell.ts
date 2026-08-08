import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import { A11yModule } from '@angular/cdk/a11y';
import { LanguageService } from '../../../services/language.service';

/**
 * Shared dialog chrome: backdrop, panel, close button, scroll lock, focus trap.
 *
 * Follows the visual language of the existing news modal so the new dialogs look
 * native to the site, but adds the two things that pattern lacks: a focus trap
 * and focus restore.
 *
 * `cdkTrapFocus` with `cdkTrapFocusAutoCapture` is doing real work here —
 * autoCapture both moves focus into the dialog on open AND restores it to the
 * triggering element on destroy, which is exactly the behaviour required and is
 * fiddly to get right by hand.
 *
 * Chosen over @angular/cdk/dialog because `mat.theme()` emits design tokens
 * only, not the overlay's structural CSS, so Dialog would need
 * overlay-prebuilt.css registered in angular.json and still risks a
 * mispositioned backdrop. Rendering inline also means the dialog inherits [dir]
 * from the app wrapper automatically, so RTL needs no extra work.
 *
 * IMPORTANT: host components must place <app-modal-shell> AFTER their closing
 * </section> tag. Several sections use backdrop-filter, which creates a
 * containing block — a position: fixed backdrop nested inside one would be
 * clipped to the section instead of covering the viewport.
 */
@Component({
  selector: 'app-modal-shell',
  standalone: true,
  imports: [A11yModule],
  template: `
    <div class="ms-backdrop" (click)="requestClose()">
      <div
        class="ms-dialog"
        [class.size-md]="size === 'md'"
        role="dialog"
        aria-modal="true"
        [attr.aria-labelledby]="titleId"
        cdkTrapFocus
        [cdkTrapFocusAutoCapture]="true"
        (click)="$event.stopPropagation()"
      >
        <button
          type="button"
          class="ms-close"
          [attr.aria-label]="closeLabel()"
          (click)="requestClose()"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div class="ms-body">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./modal-shell.scss'],
})
export class ModalShellComponent implements OnInit, OnDestroy {
  /** id of the heading inside the projected content, for aria-labelledby. */
  @Input({ required: true }) titleId!: string;
  @Input() size: 'md' | 'lg' = 'lg';

  @Output() closed = new EventEmitter<void>();

  private readonly languageService = inject(LanguageService);
  private previousBodyOverflow = '';

  closeLabel(): string {
    return this.languageService.translate('common.close');
  }

  ngOnInit(): void {
    document.body.classList.add('modal-open');
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', this.onKeydown);
  }

  ngOnDestroy(): void {
    document.body.classList.remove('modal-open');
    document.body.style.overflow = this.previousBodyOverflow;
    document.removeEventListener('keydown', this.onKeydown);
    // Focus restore is handled by cdkTrapFocusAutoCapture.
  }

  requestClose(): void {
    this.closed.emit();
  }

  /**
   * Arrow function field so add/removeEventListener see the same reference.
   *
   * stopPropagation matters: App registers a global Escape handler that blurs
   * document.activeElement. If that ran, it would fight the focus trap's restore
   * and the trigger would not get focus back.
   */
  private readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    this.requestClose();
  };
}
