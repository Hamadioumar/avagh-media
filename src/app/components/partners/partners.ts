import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { scrollToSection } from '../../services/motion';
import { PARTNERS } from '../../data/partners.data';
import { Partner } from '../../models/partner';
import { PartnerLogoComponent } from './partner-logo/partner-logo';
import { PartnerCaseStudyComponent } from './partner-case-study/partner-case-study';

/**
 * Partners section (client remarks 6 and 7).
 *
 * Remark 6 asks for the static grid to go and only the automatic logo carousel to
 * remain. There was in fact no static grid in the compiled output already — it
 * lived only in partners.html, a stale sibling template Angular never compiled
 * (it referenced fields this class does not have, so it would not even have
 * built). That file and its ~180 lines of dead CSS are removed.
 */
@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule, PartnerLogoComponent, PartnerCaseStudyComponent],
  template: `
    <section id="partners" class="partners" role="region" [attr.aria-labelledby]="'partners-title'">
      <div class="partners-background" aria-hidden="true">
        <div class="gradient-mesh"></div>
        <div class="floating-elements">
          <div
            class="floating-element"
            *ngFor="let element of floatingElements; trackBy: trackByElement"
          ></div>
        </div>
      </div>

      <div class="container">
        <header class="section-header" [attr.data-aos]="'fade-up'">
          <h2 id="partners-title" class="section-title">{{ getSectionTitle() }}</h2>
          <p class="section-subtitle">{{ getSectionSubtitle() }}</p>
        </header>

        <div class="partners-marquee" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'400'">
          <div class="marquee-container">
            <!--
              ONE track holding both sets, translated -50%. The duplicated set is
              wrapped in an aria-hidden span with display: contents, so it stays
              part of the same flex line (the -50% geometry depends on that) while
              being invisible to assistive tech. Its tiles render as inert spans
              rather than buttons, because aria-hidden over focusable elements is a
              real violation, not a cosmetic one.
            -->
            <div class="logos-scroll">
              <app-partner-logo
                *ngFor="let partner of partners; trackBy: trackByPartner"
                [partner]="partner"
                (activated)="openCase($event)"
              ></app-partner-logo>

              <span class="logos-clone-group" aria-hidden="true">
                <app-partner-logo
                  *ngFor="let partner of partners; trackBy: trackByPartner"
                  [partner]="partner"
                  [clone]="true"
                ></app-partner-logo>
              </span>
            </div>
          </div>
        </div>

        <div class="partners-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <h3 class="cta-title">{{ getCtaTitle() }}</h3>
          <p class="cta-description">{{ getCtaDescription() }}</p>
          <button
            class="cta-button"
            type="button"
            (click)="goTo('contact')"
            [attr.aria-label]="getCtaButtonLabel()"
          >
            <span>{{ getCtaButtonText() }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>

    <!--
      After </section> deliberately: .partners-cta and .marquee-container both use
      backdrop-filter, which creates a containing block. A position: fixed backdrop
      nested inside one would be clipped to the section instead of covering the
      viewport.
    -->
    <app-partner-case-study
      *ngIf="selectedPartner"
      [partner]="selectedPartner"
      (closed)="closeCase()"
    ></app-partner-case-study>
  `,
  styleUrls: ['./partners.scss'],
})
export class PartnersComponent {
  readonly lang = inject(LanguageService);

  /**
   * Static reference. This used to be getLocalizedPartners(), which built a fresh
   * array literal of every partner on each call and was called twice per render —
   * so the whole list was reallocated on every change-detection tick. It also
   * carried a console.log that fired once per logo per tick.
   */
  readonly partners = PARTNERS;

  readonly floatingElements = Array(8)
    .fill(0)
    .map((_, i) => ({ id: i }));

  selectedPartner: Partner | null = null;

  openCase(partner: Partner): void {
    this.selectedPartner = partner;
  }

  closeCase(): void {
    this.selectedPartner = null;
  }

  getSectionTitle(): string {
    const titles = { ar: 'شركاؤنا', en: 'Our Partners', fr: 'Nos Partenaires' };
    return titles[this.lang.lang];
  }

  /** Wording taken from the client's brief. */
  getSectionSubtitle(): string {
    const subtitles = {
      ar: 'نفتخر بالعمل مع أبرز المؤسسات الوطنية والدولية',
      en: "We are proud to work with the country's leading national and international institutions",
      fr: 'Nous sommes fiers de collaborer avec les principales institutions nationales et internationales',
    };
    return subtitles[this.lang.lang];
  }

  getCtaTitle(): string {
    const titles = {
      ar: 'كن شريكنا القادم',
      en: 'Become Our Next Partner',
      fr: 'Devenez Notre Prochain Partenaire',
    };
    return titles[this.lang.lang];
  }

  getCtaDescription(): string {
    const descriptions = {
      ar: 'انضم إلى شبكة شركائنا المتميزين وابنِ معنا شراكة ناجحة',
      en: 'Join our network of distinguished partners and build a successful partnership with us',
      fr: 'Rejoignez notre réseau de partenaires distingués et construisez un partenariat réussi avec nous',
    };
    return descriptions[this.lang.lang];
  }

  getCtaButtonText(): string {
    const texts = { ar: 'تواصل معنا', en: 'Contact Us', fr: 'Contactez-Nous' };
    return texts[this.lang.lang];
  }

  getCtaButtonLabel(): string {
    const labels = {
      ar: 'الانتقال إلى قسم التواصل',
      en: 'Go to the contact section',
      fr: 'Aller à la section contact',
    };
    return labels[this.lang.lang];
  }

  goTo(sectionId: string): void {
    scrollToSection(sectionId);
  }

  trackByElement(_: number, element: { id: number }): number {
    return element.id;
  }

  trackByPartner(_: number, partner: Partner): number {
    return partner.id;
  }
}
