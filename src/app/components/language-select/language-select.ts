import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
  inject,
} from '@angular/core';
import { FlagIconComponent } from '../flag-icon/flag-icon';
import { LanguageService } from '../../services/language.service';
import { Lang } from '../../models/i18n';

interface LanguageOption {
  code: Lang;
  /** The language's own name for itself. NEVER translated — see below. */
  endonym: string;
  dir: 'ltr' | 'rtl';
}

/**
 * Language selector (client remark 1): a dropdown that shows ONLY the flag of
 * the currently selected language, with the others reachable through the panel.
 * Replaces the previous always-visible three-button bar.
 *
 * One component rendered twice (`variant` changes CSS only), not two
 * implementations — duplicating the keyboard and focus logic across the desktop
 * header and the mobile drawer would defeat the point of the refactor.
 *
 * Follows the ARIA APG "Select-Only Combobox" collapsed pattern: a button that
 * owns a listbox.
 *
 * Deliberately NOT using @angular/cdk/overlay here, though CDK is installed and
 * is the right tool for the page-level modals elsewhere in this app:
 *   - Overlay needs `overlay-prebuilt.css` registered in angular.json (it is not)
 *     and teleports the panel to a body-level container. Inside `.mobile-drawer`
 *     — position: fixed with overflow-y: auto — the panel would visually detach
 *     from the drawer and not scroll with it. Positioning here is one line of
 *     `inset-inline-end: 0`.
 *   - ListKeyManager needs every option to be a Highlightable directive in a
 *     QueryList: more plumbing than the small switch below, for three options.
 *   - FocusTrap would be an accessibility REGRESSION. A collapsed listbox must
 *     let Tab escape.
 */
@Component({
  selector: 'app-language-select',
  standalone: true,
  imports: [FlagIconComponent],
  template: `
    <div class="lang-select" [class.variant-drawer]="variant === 'drawer'">
      <button
        #trigger
        type="button"
        class="lang-trigger"
        aria-haspopup="listbox"
        [attr.aria-expanded]="open"
        [attr.aria-controls]="listboxId"
        [attr.aria-label]="triggerLabel()"
        (click)="toggle()"
        (keydown)="onTriggerKeydown($event)"
      >
        <app-flag-icon [code]="current()" />
        @if (variant === 'drawer') {
          <span class="lang-trigger-text">{{ currentEndonym() }}</span>
        }
        <svg
          class="chevron"
          [class.is-open]="open"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <ul
        [id]="listboxId"
        class="lang-panel"
        role="listbox"
        [attr.aria-label]="t('lang.switcher')"
        [hidden]="!open"
        (keydown)="onListKeydown($event)"
      >
        @for (l of languages; track l.code; let i = $index) {
          <li
            #option
            role="option"
            class="lang-option"
            [class.is-active]="l.code === current()"
            [attr.aria-selected]="l.code === current()"
            [attr.tabindex]="activeIndex === i ? 0 : -1"
            (click)="choose(l.code)"
          >
            <app-flag-icon [code]="l.code" />
            <span class="lang-name" [attr.lang]="l.code" [attr.dir]="l.dir">{{ l.endonym }}</span>
            @if (l.code === current()) {
              <svg class="tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
            }
          </li>
        }
      </ul>
    </div>
  `,
  styleUrls: ['./language-select.scss'],
})
export class LanguageSelectComponent {
  // Declared before listboxId: static initialisers run in source order.
  private static nextId = 0;

  /** 'header' = compact, flag-only trigger. 'drawer' = full-width, opens upward. */
  @Input() variant: 'header' | 'drawer' = 'header';

  /**
   * Emitted after a language is chosen in the drawer variant. The drawer is a
   * modal surface, so picking a language means the user is done with it — but
   * closing it is the header's business, not ours.
   */
  @Output() languageChosen = new EventEmitter<Lang>();

  @ViewChild('trigger') private triggerRef!: ElementRef<HTMLButtonElement>;
  @ViewChildren('option') private optionRefs!: QueryList<ElementRef<HTMLLIElement>>;

  private readonly languageService = inject(LanguageService);
  private readonly host = inject(ElementRef<HTMLElement>);

  /**
   * Endonyms are never translated. A visitor who reads only French must be able
   * to find "Français" while the interface is still in Arabic — that is the
   * accessibility convention for language pickers. Each option also carries its
   * own lang/dir so screen readers switch voice and "Français" is not laid out
   * right-to-left. Consequence: this control needs zero translation keys for the
   * language names themselves.
   */
  readonly languages: readonly LanguageOption[] = [
    { code: 'ar', endonym: 'العربية', dir: 'rtl' },
    { code: 'en', endonym: 'English', dir: 'ltr' },
    { code: 'fr', endonym: 'Français', dir: 'ltr' },
  ];

  open = false;
  activeIndex = 0;

  /** Distinct per instance so the header and drawer never collide on aria-controls. */
  readonly listboxId = `lang-listbox-${LanguageSelectComponent.nextId++}`;

  current(): Lang {
    return this.languageService.lang;
  }

  currentEndonym(): string {
    return this.languages.find((l) => l.code === this.current())?.endonym ?? '';
  }

  triggerLabel(): string {
    return `${this.t('lang.switcher')}: ${this.currentEndonym()}`;
  }

  t(key: string): string {
    return this.languageService.translate(key);
  }

  toggle(): void {
    this.open ? this.close(true) : this.openPanel();
  }

  private openPanel(): void {
    this.open = true;
    this.activeIndex = this.languages.findIndex((l) => l.code === this.current());
    if (this.activeIndex < 0) this.activeIndex = 0;
    // Wait a tick for [hidden] to clear before moving focus into the panel.
    setTimeout(() => this.focusActive());
  }

  /** @param returnFocus move focus back to the trigger (keyboard dismissal) */
  close(returnFocus: boolean): void {
    if (!this.open) return;
    this.open = false;
    if (returnFocus) this.triggerRef?.nativeElement.focus();
  }

  choose(code: Lang): void {
    this.languageService.setLanguage(code);
    // Read the endonym AFTER the switch so the announcement names the new language.
    this.languageService.announce(`${this.t('lang.changed')}: ${this.currentEndonym()}`);
    this.close(true);
    this.languageChosen.emit(code);
  }

  onTriggerKeydown(event: KeyboardEvent): void {
    switch (event.key) {
      case 'Enter':
      case ' ':
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault();
        this.openPanel();
        break;
      case 'Escape':
        this.close(false);
        break;
    }
  }

  onListKeydown(event: KeyboardEvent): void {
    const last = this.languages.length - 1;
    switch (event.key) {
      // Arrow keys are NOT remapped for RTL: up/down are logical directions in a
      // vertical listbox regardless of writing direction.
      case 'ArrowDown':
        event.preventDefault();
        this.activeIndex = this.activeIndex >= last ? 0 : this.activeIndex + 1;
        this.focusActive();
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.activeIndex = this.activeIndex <= 0 ? last : this.activeIndex - 1;
        this.focusActive();
        break;
      case 'Home':
        event.preventDefault();
        this.activeIndex = 0;
        this.focusActive();
        break;
      case 'End':
        event.preventDefault();
        this.activeIndex = last;
        this.focusActive();
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.choose(this.languages[this.activeIndex].code);
        break;
      case 'Escape':
        event.preventDefault();
        this.close(true);
        break;
      case 'Tab':
        // Let focus move on naturally — a collapsed listbox must not trap Tab.
        this.close(false);
        break;
    }
  }

  private focusActive(): void {
    this.optionRefs?.get(this.activeIndex)?.nativeElement.focus();
  }

  /**
   * `pointerdown`, not `click`: this fires before any same-tick focus change, so
   * the panel is already closed by the time the new target receives focus.
   */
  @HostListener('document:pointerdown', ['$event'])
  onDocumentPointerDown(event: Event): void {
    if (!this.open) return;
    if (!this.host.nativeElement.contains(event.target as Node)) this.close(false);
  }

}
