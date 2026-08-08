import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Lang } from '../../models/i18n';

/**
 * A small flag icon for the language selector.
 *
 * Inline SVG rather than files under public/assets/flags/, for three reasons:
 *  1. The flag sits above the fold inside a fixed header. Three `<img src="*.svg">`
 *     would resolve only after the JS bundle, so the trigger paints empty and then
 *     pops — visible layout shift on the exact element we are polishing.
 *  2. SVG loaded via `<img>` cannot be styled by the page. We need the hairline
 *     edge below, otherwise the white bands of the French and UK flags vanish
 *     into a white header.
 *  3. No emoji. Regional-indicator flag emoji do not render on Windows/Chrome —
 *     they show as "MR" / "GB" / "FR" letter boxes.
 *
 * Flags are NOT mirrored under RTL: they are not directional.
 *
 * Uses Angular's built-in control flow (@switch), so no CommonModule import.
 */
@Component({
  selector: 'app-flag-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="flag" viewBox="0 0 20 14" width="20" height="14" aria-hidden="true" focusable="false">
      <defs>
        <clipPath [attr.id]="clipId">
          <!-- rx is icon-intrinsic geometry, not a design-system corner -->
          <rect x="0" y="0" width="20" height="14" rx="2" />
        </clipPath>
      </defs>

      <g [attr.clip-path]="'url(#' + clipId + ')'">
        @switch (code) {
          <!-- Mauritania, 2017 flag: green field, gold upward-opening crescent
               with a star above it, and red bands top and bottom. -->
          @case ('ar') {
            <rect x="0" y="0" width="20" height="14" fill="#006233" />
            <rect x="0" y="0" width="20" height="2" fill="#CD2A3E" />
            <rect x="0" y="12" width="20" height="2" fill="#CD2A3E" />
            <!-- Two concentric-ish circles with evenodd: the upper one is
                 subtracted, leaving a crescent whose concave side faces up. -->
            <path
              fill="#FFC400"
              fill-rule="evenodd"
              d="M6.4 7.9a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0
                 M6.4 6.2a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0"
            />
            <polygon
              fill="#FFC400"
              points="10,4.0 11.06,7.26 8.29,5.24 11.71,5.24 8.94,7.26"
            />
          }

          <!-- United Kingdom. At 20px wide the offset diagonals of the real
               saltire are invisible, so a symmetric saltire is the correct
               simplification. -->
          @case ('en') {
            <rect x="0" y="0" width="20" height="14" fill="#012169" />
            <path d="M0 0L20 14M20 0L0 14" stroke="#FFFFFF" stroke-width="3" />
            <path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" stroke-width="1.4" />
            <path d="M10 0V14M0 7H20" stroke="#FFFFFF" stroke-width="5" />
            <path d="M10 0V14M0 7H20" stroke="#C8102E" stroke-width="3" />
          }

          <!-- France -->
          @case ('fr') {
            <rect x="0" y="0" width="6.667" height="14" fill="#002654" />
            <rect x="6.667" y="0" width="6.666" height="14" fill="#FFFFFF" />
            <rect x="13.333" y="0" width="6.667" height="14" fill="#CE1126" />
          }
        }
      </g>

      <!-- Hairline so white bands read against both header backgrounds. -->
      <rect
        class="flag-edge"
        x="0.5"
        y="0.5"
        width="19"
        height="13"
        rx="1.5"
        fill="none"
        stroke-width="1"
      />
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        line-height: 0;
      }

      .flag {
        display: block;
        flex: none;
      }

      .flag-edge {
        stroke: rgba(0, 0, 0, 0.18);
      }

      :host-context(.theme-dark) .flag-edge {
        stroke: rgba(255, 255, 255, 0.22);
      }

      /* Flags are not directional — never mirror them. */
      :host-context([dir='rtl']) .flag {
        transform: none;
      }
    `,
  ],
})
export class FlagIconComponent {
  // Declared before clipId: static initialisers run in source order.
  private static nextId = 0;

  @Input({ required: true }) code!: Lang;

  /** Unique per instance so the two selectors' clipPath ids never collide. */
  readonly clipId = `flag-clip-${FlagIconComponent.nextId++}`;
}
