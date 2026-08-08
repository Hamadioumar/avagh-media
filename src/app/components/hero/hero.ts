import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { prefersReducedMotion, scrollToSection } from '../../services/motion';
import { I18nText } from '../../models/i18n';

interface HeroSlide {
  src: string;
  title: I18nText;
  caption: I18nText;
}

/** 'probing' until the browser tells us whether hero-loop.mp4 is usable. */
type VideoState = 'probing' | 'playing' | 'unavailable';

/** Auto-advance interval. WCAG 2.2.2 requires a pause control above 5s. */
const SLIDE_INTERVAL_MS = 6000;

/**
 * If neither `loadeddata` nor `error` has fired by now, treat the video as
 * absent. Covers a hung request (captive portal, proxy) where the element
 * reports nothing at all.
 */
const VIDEO_PROBE_TIMEOUT_MS = 4000;

/** Minimum horizontal travel before a touch counts as a swipe, in px. */
const SWIPE_THRESHOLD_PX = 40;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="home" class="hero" role="banner">
      <div class="hero-background">
        <!--
          Video-ready hero (remark 2). Plays a silent looping reel when
          /assets/videos/hero-loop.mp4 exists and falls back to the image
          carousel when it does not. Dropping the file in later needs NO code
          change: angular.json ships everything under public/.

          We detect availability from the element's own "error" event rather than
          a HEAD/fetch probe. The dev server and most static hosts answer unknown
          paths under base href=/ with 200 + index.html, so a probe would
          report "exists" and we would render a permanently black box. The video
          error path tests decodability, so an HTML body fails with
          MEDIA_ERR_SRC_NOT_SUPPORTED — and it costs no extra request.

          The single src attribute is deliberate. With <source> children instead,
          a failing resource fires "error" at the <source> element, and error
          events do not bubble — so this handler would never run and we would be
          relying entirely on the timeout below. Using src puts the error on the
          media element itself, where we can actually hear it. The cost is no
          WebM alternative; revisit only if hero-loop.mp4 proves too heavy.
        -->
        <video
          *ngIf="videoState() !== 'unavailable'"
          class="hero-video"
          [class.is-visible]="videoState() === 'playing'"
          src="/assets/videos/hero-loop.mp4"
          autoplay
          loop
          muted
          playsinline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabindex="-1"
          (loadeddata)="onVideoReady()"
          (error)="onVideoUnavailable()"
        ></video>

        <!-- Image carousel: always the base layer, so a missing video shows
             nothing unusual and a present video simply crossfades over it. -->
        <div
          class="hero-carousel"
          role="group"
          aria-roledescription="carousel"
          [attr.aria-label]="translate('carousel.label')"
          (mouseenter)="hovered = true"
          (mouseleave)="hovered = false"
          (focusin)="hovered = true"
          (focusout)="hovered = false"
          (keydown)="onCarouselKeydown($event)"
        >
          <div
            class="carousel-viewport"
            id="hero-carousel-viewport"
            (touchstart)="onTouchStart($event)"
            (touchend)="onTouchEnd($event)"
          >
            <div
              class="hero-slide"
              *ngFor="let slide of slides; index as i"
              [id]="'hero-slide-' + i"
              role="group"
              aria-roledescription="slide"
              [attr.aria-label]="slideLabel(i)"
              [attr.aria-hidden]="i !== currentSlide()"
              [class.active]="i === currentSlide()"
            >
              <!-- Real <img> rather than background-image so the browser can
                   prioritise the first slide and defer the rest. -->
              <img
                [src]="slide.src"
                [alt]="t(slide.title)"
                [attr.loading]="i === 0 ? 'eager' : 'lazy'"
                [attr.fetchpriority]="i === 0 ? 'high' : 'auto'"
                decoding="async"
              />
            </div>
            <div class="hero-slides-overlay" aria-hidden="true"></div>
          </div>
        </div>

        <div class="gradient-mesh" aria-hidden="true"></div>
        <div class="floating-elements" aria-hidden="true">
          <div
            class="floating-element"
            *ngFor="let element of floatingElements; trackBy: trackByElement"
          ></div>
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
              (click)="goToSection('services')"
              [attr.aria-label]="translate('hero.cta.primary.aria')"
              type="button"
            >
              <span>{{ translate('hero.cta.primary') }}</span>
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button
              class="btn btn-secondary"
              (click)="goToSection('contact')"
              [attr.aria-label]="translate('hero.cta.secondary.aria')"
              type="button"
            >
              <span>{{ translate('hero.cta.secondary') }}</span>
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a4 4 0 100-8 4 4 0 00-4 4v4h1"
                />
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
        </div>
      </div>

      <!--
        Carousel chrome. Hidden while the video plays, since there are no slides
        to step through then. Laid out with logical properties so the caption and
        the controls swap sides under RTL with no override.
      -->
      <div class="carousel-bar" *ngIf="showCarouselChrome()">
        <p class="carousel-caption">
          <span class="caption-title">{{ t(slides[currentSlide()].title) }}</span>
          <span class="caption-text">{{ t(slides[currentSlide()].caption) }}</span>
        </p>

        <div class="carousel-controls">
          <button
            type="button"
            class="carousel-btn carousel-arrow"
            aria-controls="hero-carousel-viewport"
            [attr.aria-label]="translate('carousel.prev')"
            (click)="prev(true)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div class="carousel-dots" role="tablist" [attr.aria-label]="translate('carousel.label')">
            <button
              *ngFor="let slide of slides; index as i"
              type="button"
              role="tab"
              class="carousel-dot"
              [class.is-active]="i === currentSlide()"
              [attr.aria-selected]="i === currentSlide()"
              [attr.aria-controls]="'hero-slide-' + i"
              [attr.tabindex]="i === currentSlide() ? 0 : -1"
              [attr.aria-label]="slideLabel(i)"
              (click)="goTo(i, true)"
            ></button>
          </div>

          <button
            type="button"
            class="carousel-btn carousel-arrow"
            aria-controls="hero-carousel-viewport"
            [attr.aria-label]="translate('carousel.next')"
            (click)="next(true)"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <!-- Required by WCAG 2.2.2: content that auto-updates for more than 5s
               must offer a way to stop it. -->
          <button
            *ngIf="slides.length > 1"
            type="button"
            class="carousel-btn carousel-playpause"
            [attr.aria-label]="paused() ? translate('carousel.play') : translate('carousel.pause')"
            (click)="togglePlay()"
          >
            <svg *ngIf="!paused()" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="7" y="5" width="3.5" height="14" rx="1" />
              <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
            </svg>
            <svg *ngIf="paused()" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator">
        <button
          class="scroll-btn"
          (click)="goToSection('about')"
          [attr.aria-label]="translate('scroll.next')"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
        <span class="scroll-text">{{ translate('scroll.explore') }}</span>
      </div>
    </section>
  `,
  styleUrls: ['./hero.scss'],
})
export class HeroComponent implements OnInit, OnDestroy {
  floatingElements = Array(8)
    .fill(0)
    .map((_, i) => ({ id: i }));

  /**
   * Hero slides.
   *
   * Only the two dedicated hero images are wired up. The seven
   * school_charity photos are deliberately NOT reused here: the Portfolio
   * section one screen below already shows all seven, and repeating them would
   * make the site look like it has one project.
   *
   * TO ADD SLIDES: append entries below. Nothing else needs to change — the
   * dots, the keyboard handling and the captions are all driven off this array.
   * Each new slide needs a distinct project photo plus ar/en/fr title+caption.
   */
  readonly slides: readonly HeroSlide[] = [
    {
      src: '/assets/images/hero/hero-slide-1.jpg',
      title: {
        ar: 'فريق آفاق ميديا',
        en: 'The AVAGH MEDIA team',
        fr: 'L’équipe AVAGH MEDIA',
      },
      caption: {
        ar: 'تخطيط وإنتاج المحتوى الإعلامي في نواكشوط',
        en: 'Planning and producing media content in Nouakchott',
        fr: 'Planification et production de contenu médiatique à Nouakchott',
      },
    },
    {
      src: '/assets/images/hero/hero-slide-2.jpg',
      title: {
        ar: 'من الميدان',
        en: 'On location',
        fr: 'En tournage',
      },
      caption: {
        ar: 'تغطية ميدانية للأحداث والمشاريع',
        en: 'On-location coverage of events and projects',
        fr: 'Couverture sur le terrain d’événements et de projets',
      },
    },
  ];

  readonly currentSlide = signal(0);
  readonly videoState = signal<VideoState>('probing');

  /**
   * Set permanently once the visitor takes manual control of the carousel. Per
   * the ARIA APG, auto-rotation must not resume after a manual interaction.
   */
  readonly paused = signal(false);

  /** Transient: pointer or focus is inside the carousel. Distinct from paused(). */
  hovered = false;

  private slideTimer?: ReturnType<typeof setInterval>;
  private videoProbeTimer?: ReturnType<typeof setTimeout>;
  private touchStartX = 0;
  private touchStartY = 0;
  private readonly reducedMotion = prefersReducedMotion();

  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    if (this.reducedMotion) {
      // No autoplaying video and no auto-advance when the visitor has asked the
      // OS to reduce motion. The carousel stays fully usable by hand.
      this.videoState.set('unavailable');
      this.paused.set(true);
      return;
    }

    this.videoProbeTimer = setTimeout(() => {
      if (this.videoState() === 'probing') this.onVideoUnavailable();
    }, VIDEO_PROBE_TIMEOUT_MS);

    this.startAutoAdvance();
  }

  ngOnDestroy() {
    this.stopAutoAdvance();
    if (this.videoProbeTimer) clearTimeout(this.videoProbeTimer);
  }

  // ── Video ──────────────────────────────────────────────────────────────────

  onVideoReady(): void {
    if (this.videoProbeTimer) clearTimeout(this.videoProbeTimer);
    this.videoState.set('playing');
    // The reel replaces the slideshow; stepping through stills behind a playing
    // video would be wasted work.
    this.stopAutoAdvance();
  }

  onVideoUnavailable(): void {
    if (this.videoProbeTimer) clearTimeout(this.videoProbeTimer);
    this.videoState.set('unavailable');
  }

  /** Carousel controls are pointless while the reel is playing. */
  showCarouselChrome(): boolean {
    return this.videoState() !== 'playing' && this.slides.length > 1;
  }

  // ── Carousel ───────────────────────────────────────────────────────────────

  private startAutoAdvance(): void {
    if (this.slides.length < 2) return;
    this.stopAutoAdvance();
    this.slideTimer = setInterval(() => {
      if (this.paused() || this.hovered) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      if (this.videoState() === 'playing') return;
      this.advance(1);
    }, SLIDE_INTERVAL_MS);
  }

  private stopAutoAdvance(): void {
    if (this.slideTimer) {
      clearInterval(this.slideTimer);
      this.slideTimer = undefined;
    }
  }

  private advance(step: number): void {
    const n = this.slides.length;
    this.currentSlide.set((this.currentSlide() + step + n) % n);
  }

  next(userInitiated = false): void {
    if (userInitiated) this.takeManualControl();
    this.advance(1);
  }

  prev(userInitiated = false): void {
    if (userInitiated) this.takeManualControl();
    this.advance(-1);
  }

  goTo(index: number, userInitiated = false): void {
    if (userInitiated) this.takeManualControl();
    this.currentSlide.set(index);
  }

  togglePlay(): void {
    const nowPaused = !this.paused();
    this.paused.set(nowPaused);
    if (nowPaused) this.stopAutoAdvance();
    else this.startAutoAdvance();
  }

  private takeManualControl(): void {
    if (!this.paused()) {
      this.paused.set(true);
      this.stopAutoAdvance();
    }
  }

  slideLabel(index: number): string {
    return `${this.translate('carousel.slide')} ${index + 1} / ${this.slides.length}`;
  }

  onCarouselKeydown(event: KeyboardEvent): void {
    // Left/right are physical directions, so they must be mapped through the
    // writing direction: in Arabic, ArrowLeft means "forward".
    const forwardKey = this.languageService.isRTL ? 'ArrowLeft' : 'ArrowRight';
    const backKey = this.languageService.isRTL ? 'ArrowRight' : 'ArrowLeft';

    switch (event.key) {
      case forwardKey:
        event.preventDefault();
        this.next(true);
        break;
      case backKey:
        event.preventDefault();
        this.prev(true);
        break;
      case 'Home':
        event.preventDefault();
        this.goTo(0, true);
        break;
      case 'End':
        event.preventDefault();
        this.goTo(this.slides.length - 1, true);
        break;
    }
  }

  onTouchStart(event: TouchEvent): void {
    const t = event.changedTouches[0];
    this.touchStartX = t.clientX;
    this.touchStartY = t.clientY;
  }

  onTouchEnd(event: TouchEvent): void {
    const t = event.changedTouches[0];
    const dx = t.clientX - this.touchStartX;
    const dy = t.clientY - this.touchStartY;

    // Only act on a clearly horizontal gesture, so vertical page scrolling is
    // never hijacked. No preventDefault(), so listeners stay passive.
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;

    const swipedLeft = dx < 0;
    const forward = this.languageService.isRTL ? !swipedLeft : swipedLeft;
    forward ? this.next(true) : this.prev(true);
  }

  /** Don't burn cycles advancing slides nobody can see. */
  @HostListener('document:visibilitychange')
  onVisibilityChange(): void {
    if (typeof document === 'undefined') return;
    if (document.hidden) this.stopAutoAdvance();
    else if (!this.paused()) this.startAutoAdvance();
  }

  // ── i18n / misc ────────────────────────────────────────────────────────────

  getAnimatedTitle(): string {
    return this.translate('hero.title');
  }

  getTrustIndicators() {
    const currentLang = this.languageService.getCurrentLanguage();
    const indicators = {
      ar: [
        { number: '100+', label: 'مشروع مُنجز' },
        { number: '50+', label: 'عميل سعيد' },
        { number: '10+', label: 'سنوات خبرة' },
      ],
      en: [
        { number: '100+', label: 'Projects Done' },
        { number: '50+', label: 'Happy Clients' },
        { number: '10+', label: 'Years Experience' },
      ],
      fr: [
        { number: '100+', label: 'Projets Réalisés' },
        { number: '50+', label: 'Clients Satisfaits' },
        { number: '10+', label: "Années d'Expérience" },
      ],
    };
    return indicators[currentLang as keyof typeof indicators];
  }

  goToSection(sectionId: string) {
    // Shared helper: measures the real header height instead of assuming 80px,
    // and honours prefers-reduced-motion.
    scrollToSection(sectionId);
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  t(text: I18nText): string {
    return this.languageService.t(text);
  }

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByTrust(index: number, trust: any): string {
    return trust.number;
  }
}
