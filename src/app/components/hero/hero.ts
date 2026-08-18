import { Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { prefersReducedMotion, scrollToSection } from '../../services/motion';
import { I18nText } from '../../models/i18n';
import { CLIENT_RESULTS, STATS_SOURCE, Stat } from '../../data/stats.data';

interface HeroSlide {
  /** Poster/fallback still. ALWAYS required, even on a video slide. */
  src: string;
  /**
   * Optional clip. When present the slide plays it over `src` and advances when
   * it finishes; when it is missing, unreachable or undecodable, the slide is
   * just the still and the timer advances it as before.
   */
  videoSrc?: string;
  title: I18nText;
  caption: I18nText;
}

/**
 * Auto-advance interval for STILL slides. WCAG 2.2.2 requires a pause control
 * above 5s. A video slide ignores this and advances on its own 'ended' event so
 * clips are never cut off mid-shot.
 */
const SLIDE_INTERVAL_MS = 6000;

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
          Hero slideshow (remarks doc item 3): a loop of slides, each of which is
          either a still or a short clip.

          This replaced a single site-wide reel at /assets/videos/hero-loop.mp4.
          The mechanics that made that safe are kept, just moved per-slide:

          - The still is ALWAYS rendered, and the clip fades in over it once the
            browser confirms it decodes. A missing file is therefore invisible —
            never a black box, never a gap.
          - Availability is judged from the element's own 'error' event, not a
            HEAD/fetch probe. A static host answers unknown paths under
            base href=/ with 200 + index.html, so a probe would report "exists"
            and we would render that black box. The error path tests
            decodability, so an HTML body fails with MEDIA_ERR_SRC_NOT_SUPPORTED,
            and it costs no extra request.
          - A single src attribute, not <source> children: 'error' fires at the
            <source> element and does not bubble, so the handler would never run.
          - A clip that fails is remembered (failedVideos) so it is not
            re-requested every time its slide comes round.

          Only the ACTIVE slide's <video> is in the DOM, so exactly one clip is
          ever downloading or decoding — the still underneath covers the moment
          before it starts.
        -->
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

              <video
                *ngIf="shouldRenderVideo(slide, i)"
                class="hero-video"
                [class.is-visible]="readyVideo() === i"
                [src]="slide.videoSrc!"
                [loop]="slides.length === 1"
                autoplay
                muted
                playsinline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                tabindex="-1"
                (loadeddata)="onVideoReady(i)"
                (ended)="onVideoEnded($event, i)"
                (error)="onVideoError(i)"
              ></video>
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

          <!--
            Verified results (remarks doc items 10 and 12). These replace the old
            "100+ projects / 50+ clients / 10+ years" counters, which had no source
            and included the 10+ years figure item 11 says is wrong.

            The attribution line is not decoration: these are one client's figures
            over ten months, and without naming the client and period they would
            read as all-time company totals — the exact kind of unsupported claim
            the document asks to remove. Do not drop it.
          -->
          <div class="trust-indicators" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
            <div class="trust-item" *ngFor="let stat of clientResults; trackBy: trackByStat">
              <div class="trust-number">{{ stat.value }}</div>
              <div class="trust-label">{{ lang.t(stat.label) }}</div>
            </div>
          </div>
          <p class="trust-source">{{ lang.t(statsSource) }}</p>
        </div>
      </div>

      <!--
        Carousel chrome. Stays visible on video slides now that every slide is
        part of the same loop — the dots and arrows step through clips exactly as
        they step through stills. Laid out with logical properties so the caption
        and the controls swap sides under RTL with no override.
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
   *
   * TO ADD A VIDEO (remarks doc item 3): drop the file in
   * public/assets/videos/hero/ and set videoSrc on a slide. That is the whole
   * task — see the commented third entry at the end of this array. src stays
   * required on a video slide: it is the poster, and the fallback if the clip
   * cannot be played.
   *
   * Recommended encode: 1920x1080, H.264/MP4, no audio track (the element is
   * muted, so an audio track is pure download weight), 6-10s, seamless first and
   * last frame, under about 3MB. Anything much heavier and mobile visitors pay
   * for a background.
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
    // A video slide, ready to switch on. No MP4 has been supplied yet, so it is
    // commented out rather than shipped pointing at a 404 — uncomment it once
    // public/assets/videos/hero/showreel-1.mp4 exists. Uncommenting it before the
    // file is there breaks nothing: the poster shows and the timer advances the
    // slide as normal.
    //
    // {
    //   src: '/assets/images/hero/hero-slide-1.jpg',
    //   videoSrc: '/assets/videos/hero/showreel-1.mp4',
    //   title: { ar: '...', en: '...', fr: '...' },
    //   caption: { ar: '...', en: '...', fr: '...' },
    // },
  ];

  readonly currentSlide = signal(0);

  /**
   * Index of the slide whose clip has decoded and is on screen, or null. Drives
   * the fade-in, and tells the auto-advance timer to stand down: while a clip is
   * playing, its own 'ended' event decides when to move on.
   */
  readonly readyVideo = signal<number | null>(null);

  /**
   * Slides whose clip failed. Remembered for the life of the component so a
   * missing or undecodable file is requested once, not every time its slide
   * comes back round.
   */
  private readonly failedVideos = signal<ReadonlySet<number>>(new Set());

  /**
   * Set permanently once the visitor takes manual control of the carousel. Per
   * the ARIA APG, auto-rotation must not resume after a manual interaction.
   */
  readonly paused = signal(false);

  /** Transient: pointer or focus is inside the carousel. Distinct from paused(). */
  hovered = false;

  private slideTimer?: ReturnType<typeof setInterval>;
  private touchStartX = 0;
  private touchStartY = 0;
  private readonly reducedMotion = prefersReducedMotion();

  constructor(readonly lang: LanguageService) {}

  ngOnInit() {
    if (this.reducedMotion) {
      // No autoplaying clips and no auto-advance when the visitor has asked the
      // OS to reduce motion — shouldRenderVideo() checks the same flag, so every
      // slide is a still. The carousel stays fully usable by hand.
      this.paused.set(true);
      return;
    }

    this.startAutoAdvance();
  }

  ngOnDestroy() {
    this.stopAutoAdvance();
  }

  // ── Video ──────────────────────────────────────────────────────────────────

  /**
   * A clip is rendered only for the active slide: one download, one decode, and
   * no offscreen <video> elements quietly buffering. Slides whose clip already
   * failed, and every slide under prefers-reduced-motion, render as stills.
   */
  shouldRenderVideo(slide: HeroSlide, index: number): boolean {
    return (
      !!slide.videoSrc &&
      index === this.currentSlide() &&
      !this.reducedMotion &&
      !this.failedVideos().has(index)
    );
  }

  onVideoReady(index: number): void {
    // Guard against a late event from a clip whose slide has already moved on.
    if (index !== this.currentSlide()) return;
    this.readyVideo.set(index);
  }

  onVideoError(index: number): void {
    this.failedVideos.update((set) => new Set(set).add(index));
    if (this.readyVideo() === index) this.readyVideo.set(null);
  }

  /**
   * A clip finishing is what advances a video slide, instead of the 6s timer —
   * otherwise a 9s clip would be cut off and a 3s one would sit on its last
   * frame. When the visitor has paused, is hovering, or the tab is hidden, the
   * clip replays in place instead: it must not steal a slide change from someone
   * who asked the rotation to stop.
   */
  onVideoEnded(event: Event, index: number): void {
    if (index !== this.currentSlide()) return;

    const holding =
      this.paused() || this.hovered || (typeof document !== 'undefined' && document.hidden);

    if (holding) {
      const el = event.target as HTMLVideoElement | null;
      void el?.play().catch(() => {
        /* A blocked replay is harmless: the poster is still underneath. */
      });
      return;
    }

    this.advance(1);
  }

  /**
   * Chrome is about how many slides there are, not what they contain. It used to
   * be hidden while the old single reel played, because there was nothing to step
   * through then; now every clip is a slide in the same loop.
   */
  showCarouselChrome(): boolean {
    return this.slides.length > 1;
  }

  // ── Carousel ───────────────────────────────────────────────────────────────

  private startAutoAdvance(): void {
    if (this.slides.length < 2) return;
    this.stopAutoAdvance();
    this.slideTimer = setInterval(() => {
      if (this.paused() || this.hovered) return;
      if (typeof document !== 'undefined' && document.hidden) return;
      // A clip that is actually on screen advances itself when it ends.
      if (this.readyVideo() === this.currentSlide()) return;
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
    // Cleared first: the outgoing slide's clip is about to be torn out of the
    // DOM, and leaving readyVideo pointing at it would freeze the timer.
    this.readyVideo.set(null);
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
    this.readyVideo.set(null);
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
    const forwardKey = this.lang.isRTL ? 'ArrowLeft' : 'ArrowRight';
    const backKey = this.lang.isRTL ? 'ArrowRight' : 'ArrowLeft';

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
    const forward = this.lang.isRTL ? !swipedLeft : swipedLeft;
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

  // Verified figures only — see stats.data.ts for the source of each.
  readonly clientResults = CLIENT_RESULTS;
  readonly statsSource = STATS_SOURCE;

  goToSection(sectionId: string) {
    // Shared helper: measures the real header height instead of assuming 80px,
    // and honours prefers-reduced-motion.
    scrollToSection(sectionId);
  }

  translate(key: string): string {
    return this.lang.translate(key);
  }

  t(text: I18nText): string {
    return this.lang.t(text);
  }

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByStat(_: number, stat: Stat): string {
    return stat.value;
  }
}
