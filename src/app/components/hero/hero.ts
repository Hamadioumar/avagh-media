import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { scrollToSection } from '../../services/motion';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero" role="banner">
      <div class="hero-background" aria-hidden="true">
        <div class="hero-slides">
          <div
            class="hero-slide"
            *ngFor="let slide of heroSlides; index as i"
            [class.active]="i === currentSlide"
            [style.background-image]="'url(' + slide + ')'"
          ></div>
          <div class="hero-slides-overlay"></div>
        </div>
        <div class="gradient-mesh"></div>
        <div class="floating-elements">
          <div class="floating-element" *ngFor="let element of floatingElements; trackBy: trackByElement"></div>
        </div>
      </div>
      
      <div class="container hero-content">
        <div class="hero-text" [attr.data-aos]="'fade-up'">
          <h1 class="hero-title">
            <span class="title-line" [innerHTML]="getAnimatedTitle()"></span>
          </h1>
          <p class="hero-subtitle" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'200'">
            {{ translate('hero.subtitle') }}
          </p>
          <div class="hero-buttons" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'400'">
            <button
              class="btn btn-primary"
              (click)="scrollToSection('services')"
              [attr.aria-label]="translate('hero.cta.primary.aria')"
              type="button">
              <span>{{ translate('hero.cta.primary') }}</span>
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
            <button
              class="btn btn-secondary"
              (click)="scrollToSection('contact')"
              [attr.aria-label]="translate('hero.cta.secondary.aria')"
              type="button">
              <span>{{ translate('hero.cta.secondary') }}</span>
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a4 4 0 100-8 4 4 0 00-4 4v4h1"/>
              </svg>
            </button>
          </div>
          
          <!-- Trust indicators -->
          <div class="trust-indicators" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
            <div class="trust-item" *ngFor="let indicator of getTrustIndicators(); trackBy: trackByTrust">
              <div class="trust-number">{{ indicator.number }}</div>
              <div class="trust-label">{{ indicator.label }}</div>
            </div>
          </div>

          <!-- Scroll indicator -->
          <div class="scroll-indicator" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'800'">
            <button
              class="scroll-btn"
              (click)="scrollToSection('about')"
              [attr.aria-label]="translate('scroll.next')"
              type="button">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
              </svg>
            </button>
            <span class="scroll-text">{{ translate('scroll.explore') }}</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./hero.scss']
})
export class HeroComponent implements OnInit, OnDestroy {
  floatingElements = Array(8).fill(0).map((_, i) => ({ id: i }));

  heroSlides = [
    '/assets/images/hero/hero-slide-1.jpg',
    '/assets/images/hero/hero-slide-2.jpg',
  ];
  currentSlide = 0;
  private slideTimer?: ReturnType<typeof setInterval>;

  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    this.slideTimer = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
    }, 7000);
  }

  ngOnDestroy() {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
    }
  }

  getAnimatedTitle(): string {
    const title = this.translate('hero.title');
    return title;
  }

  getTrustIndicators() {
    const currentLang = this.languageService.getCurrentLanguage();
    const indicators = {
      ar: [
        { number: '100+', label: 'مشروع مُنجز' },
        { number: '50+', label: 'عميل سعيد' },
        { number: '10+', label: 'سنوات خبرة' }
      ],
      en: [
        { number: '100+', label: 'Projects Done' },
        { number: '50+', label: 'Happy Clients' },
        { number: '10+', label: 'Years Experience' }
      ],
      fr: [
        { number: '100+', label: 'Projets Réalisés' },
        { number: '50+', label: 'Clients Satisfaits' },
        { number: '10+', label: 'Années d\'Expérience' }
      ]
    };
    return indicators[currentLang as keyof typeof indicators];
  }

  scrollToSection(sectionId: string) {
    // Shared helper: measures the real header height instead of assuming 80px,
    // and honours prefers-reduced-motion.
    scrollToSection(sectionId);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByTrust(index: number, trust: any): string {
    return trust.number;
  }
}