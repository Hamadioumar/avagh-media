import { Component, OnInit, ViewChild, ElementRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { YEARS_ACTIVE } from '../../data/stats.data';
import { TEAM_SIZE } from '../../data/team.data';
import { LanguageService } from '../../services/language.service';
import { scrollBehavior } from '../../services/motion';

interface CompanyStat {
  number: string;
  label: string;
  icon: string;
  description?: string;
}

interface CompanyValue {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="about" [attr.aria-labelledby]="'about-title'">
      <div class="container">
        
        <!-- Main About Content -->
        <div class="about-content">
          <div class="about-text" [attr.data-aos]="'fade-right'">
            <header>
              <h2 id="about-title" class="about-title">{{ translate('about.title') }}</h2>
              <p class="about-description">{{ getAboutDescription() }}</p>
            </header>
            
            <!-- Company Stats -->
            <div class="stats-container">
              <div 
                class="stat-item" 
                *ngFor="let stat of getLocalizedStats(); trackBy: trackByStat; index as i"
                [attr.data-aos]="'zoom-in'"
                [attr.data-aos-delay]="i * 150">
                <div class="stat-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor" [attr.aria-label]="stat.label">
                    <path [attr.d]="stat.icon"/>
                  </svg>
                </div>
                <div class="stat-content">
                  <div class="stat-number" [attr.aria-label]="stat.number + ' ' + stat.label">
                    {{ stat.number }}
                  </div>
                  <div class="stat-label">{{ stat.label }}</div>
                  <p class="stat-description" *ngIf="stat.description">{{ stat.description }}</p>
                </div>
              </div>
            </div>
            
            <!-- Company Values -->
            <div class="company-values">
              <h3 class="values-title">{{ getValuesTitle() }}</h3>
              <div class="values-grid">
                <div 
                  class="value-item" 
                  *ngFor="let value of getCompanyValues(); trackBy: trackByValue; index as i"
                  [attr.data-aos]="'fade-up'"
                  [attr.data-aos-delay]="i * 200">
                  <div class="value-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" [attr.aria-label]="value.title">
                      <path [attr.d]="value.icon"/>
                    </svg>
                  </div>
                  <div class="value-content">
                    <h4>{{ value.title }}</h4>
                    <p>{{ value.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- About Visual -->
          <div class="about-visual" [attr.data-aos]="'fade-left'" [attr.data-aos-delay]="'300'">
            <div class="visual-container">
              
              <!--
                'Our Vision' video (remarks doc item 6).

                THREE THINGS THIS BOX HAS BEEN
                1. A fake player: a play button, a "2:30" duration and an
                   "exclusive" badge over a remote Unsplash stock photo, with a
                   playVideo() that only wrote to the console. Clicking did
                   nothing.
                2. An honest still, once that was removed — our own photograph,
                   no play button, no promise.
                3. This: a real video. The client supplied
                   youtu.be/ERDT2BnGUjo, so the play button means something
                   again.

                WHY A FACADE RATHER THAN AN IFRAME
                An <iframe> in the page contacts Google on every page load,
                whether or not anyone watches — a third-party connection, cookies
                on the non-nocookie host, and a few hundred KB of player, all
                spent on the majority of visitors who never press play. So the box
                is a button over one of our own images until it is clicked, and
                the player is created only then. The poster is our file, not
                i.ytimg.com, so there is no Google request at all before the
                click. That is verifiable: watch the network panel.

                It also degrades honestly. If Google is blocked or unreachable,
                what fails is a player the visitor asked for — not the page.
              -->
              <figure class="video-card" [class.is-playing]="videoPlaying()">
                <!-- Spans, not divs: only phrasing content is valid in a button. -->
                <button
                  *ngIf="!videoPlaying()"
                  type="button"
                  class="video-facade"
                  (click)="playVideo()"
                  [attr.aria-label]="getVideoPlayLabel()"
                >
                  <span class="video-background">
                    <img
                      src="/assets/images/school_charity/school-charity-3.jpeg"
                      [alt]="getVideoTitle()"
                      loading="lazy"
                      decoding="async"
                    />
                    <span class="video-overlay"></span>
                  </span>

                  <span class="video-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>

                <iframe
                  *ngIf="videoPlaying()"
                  class="video-frame"
                  [src]="embedUrl"
                  [title]="getVideoTitle()"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen
                ></iframe>

                <figcaption class="video-content">
                  <div class="video-info">
                    <h4>{{ getVideoTitle() }}</h4>
                    <p>{{ getVideoSubtitle() }}</p>
                  </div>
                </figcaption>
              </figure>

              <!-- Floating Elements -->
              <div class="floating-elements" aria-hidden="true">
                <div class="floating-element element-1">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div class="floating-element element-2">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/>
                  </svg>
                </div>
                <div class="floating-element element-3">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Mission & Vision -->
        <div class="mission-vision" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <div class="mission-vision-grid">
            <div class="mission-card">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
              </div>
              <h3>{{ getMissionTitle() }}</h3>
              <p>{{ getMissionDescription() }}</p>
            </div>
            
            <div class="vision-card">
              <div class="card-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              </div>
              <h3>{{ getVisionTitle() }}</h3>
              <p>{{ getVisionDescription() }}</p>
            </div>
          </div>
        </div>
        
        <!-- Call to Action -->
        <div class="about-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'800'">
          <h3>{{ getCtaTitle() }}</h3>
          <p>{{ getCtaDescription() }}</p>
          <div class="cta-buttons">
            <button 
              class="cta-btn primary"
              type="button"
              (click)="scrollToContact()"
              [attr.aria-label]="getPrimaryCtaLabel()">
              <span>{{ getPrimaryCtaText() }}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
            
            <button 
              class="cta-btn secondary"
              type="button"
              (click)="scrollToServices()"
              [attr.aria-label]="getSecondaryCtaLabel()">
              <span>{{ getSecondaryCtaText() }}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./about.scss']
})
export class AboutComponent implements OnInit {
  
  // inject(), not a constructor parameter: a parameter property is assigned
  // AFTER field initializers run, so embedUrl below could not use it.
  private readonly sanitizer = inject(DomSanitizer);

  constructor(private languageService: LanguageService) {}

  // ── 'Our Vision' video (remarks doc item 6) ────────────────────────────────

  /** False until the visitor asks for the video. See the template for why. */
  readonly videoPlaying = signal(false);

  /**
   * youtube-nocookie.com, not youtube.com: the no-cookie host does not set
   * tracking cookies until playback actually starts.
   *
   * bypassSecurityTrustResourceUrl is required because Angular refuses to bind a
   * plain string to iframe[src]. It is safe here for the reason that rule exists
   * to check: the URL is a constant in this file, with no interpolated input.
   */
  readonly embedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.youtube-nocookie.com/embed/ERDT2BnGUjo' +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1',
  );

  playVideo(): void {
    this.videoPlaying.set(true);
  }

  ngOnInit() {
    // Initialize component
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  getAboutDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'آفاق ميديا للإعلام والإعلان، شركة موريتانية رائدة في صناعة المحتوى والخدمات الاتصالية، وحلقة وصل فاعلة بين العلامات التجارية وجمهورها. تقدم منظومة متكاملة من الحلول الإعلامية والإعلانية تشمل الإشهار، الترويج، التخطيط الاتصالي، وتصميم وإدارة صفحات التواصل الاجتماعي.',
      en: 'AVAGH MEDIA for Media and Advertising, a leading Mauritanian company in content creation and communication services, an effective link between brands and their audience. We offer an integrated system of media and advertising solutions including promotion, planning, and social media management.',
      fr: 'AVAGH MEDIA pour les Médias et la Publicité, une entreprise mauritanienne leader dans la création de contenu et les services de communication, un lien efficace entre les marques et leur public. Nous offrons un système intégré de solutions médias et publicitaires incluant la promotion, la planification et la gestion des réseaux sociaux.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  /**
   * Verified company facts only (remarks doc items 10-12).
   *
   * Previously "100+ projects / 50+ satisfied clients / 10+ years", none of which
   * had a source and the last of which was wrong — item 11 states AVAGH MEDIA was
   * established at the end of 2023. Only figures that can be evidenced remain:
   * years active, and the team size derived from the roster itself so it cannot
   * drift the way "14+" did.
   *
   * The reach and production figures live in the hero as an attributed TTV block;
   * they are deliberately not repeated here as anonymous company totals.
   */
  getLocalizedStats(): CompanyStat[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const stats = {
      ar: [
        {
          number: YEARS_ACTIVE,
          label: 'سنوات من العمل',
          description: 'تأسست آفاق ميديا في نهاية 2023',
          icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
        },
        {
          number: String(TEAM_SIZE),
          label: 'عضو في الفريق',
          description: 'فريق متعدد التخصصات في التحرير والتسويق والتقنية',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ],
      en: [
        {
          number: YEARS_ACTIVE,
          label: 'Years Active',
          description: 'AVAGH MEDIA was established at the end of 2023',
          icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
        },
        {
          number: String(TEAM_SIZE),
          label: 'Team Members',
          description: 'A multidisciplinary team across editorial, marketing and technical',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ],
      fr: [
        {
          number: YEARS_ACTIVE,
          label: "Années d'Activité",
          description: 'AVAGH MEDIA a été créée fin 2023',
          icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
        },
        {
          number: String(TEAM_SIZE),
          label: "Membres de l'Équipe",
          description: 'Une équipe pluridisciplinaire : édition, marketing et technique',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ]
    };
    return stats[currentLang as keyof typeof stats];
  }

  getCompanyValues(): CompanyValue[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const values = {
      ar: [
        {
          title: 'الإبداع والابتكار',
          description: 'نجمع بين الخبرة المهنية والرؤية الاستراتيجية لتقديم حلول إعلامية مبتكرة',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        },
        {
          title: 'الجودة والاحترافية',
          description: 'نلتزم بأعلى معايير الجودة في كل مشروع نقدمه لشركائنا',
          icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
        },
        {
          title: 'الشراكة الفاعلة',
          description: 'نبني علاقات طويلة المدى ونساهم في بناء صورة متماسكة لشركائنا',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ],
      en: [
        {
          title: 'Creativity & Innovation',
          description: 'We combine professional expertise with strategic vision to deliver innovative media solutions',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        },
        {
          title: 'Quality & Professionalism',
          description: 'We commit to the highest quality standards in every project we deliver to our partners',
          icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
        },
        {
          title: 'Effective Partnership',
          description: 'We build long-term relationships and contribute to building a cohesive image for our partners',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ],
      fr: [
        {
          title: 'Créativité & Innovation',
          description: 'Nous combinons expertise professionnelle et vision stratégique pour offrir des solutions médias innovantes',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        },
        {
          title: 'Qualité & Professionnalisme',
          description: 'Nous nous engageons aux plus hauts standards de qualité dans chaque projet livré à nos partenaires',
          icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
        },
        {
          title: 'Partenariat Efficace',
          description: 'Nous construisons des relations à long terme et contribuons à bâtir une image cohérente pour nos partenaires',
          icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
        }
      ]
    };
    return values[currentLang as keyof typeof values];
  }

  // Video-related methods
  getVideoTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'اكتشف آفاق ميديا',
      en: 'Discover AVAGH MEDIA',
      fr: 'Découvrez AVAGH MEDIA'
    };
    return titles[currentLang as keyof typeof titles];
  }

  // The previous copy was "Tour inside our production facilities", which
  // described a video tour that does not exist. This describes what the image
  // actually shows.
  // TODO: confirm this wording with the client.
  getVideoSubtitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const subtitles = {
      ar: 'من مشاريعنا الميدانية',
      en: 'From our field projects',
      fr: 'Nos projets sur le terrain'
    };
    return subtitles[currentLang as keyof typeof subtitles];
  }

  /**
   * Label for the facade button. The button contains only an image and an icon,
   * so without this a screen reader announces it as an unnamed button.
   */
  getVideoPlayLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'تشغيل الفيديو: ' + this.getVideoTitle(),
      en: 'Play video: ' + this.getVideoTitle(),
      fr: 'Lire la vidéo : ' + this.getVideoTitle(),
    };
    return labels[currentLang as keyof typeof labels];
  }

  // NOTE: getVideoDuration() ('2:30') and getBadgeText() ('حصري' / 'Exclusive' /
  // 'Exclusif') were removed with the fake video player. The Arabic badge text is
  // the one remark 2 asks to be taken off picture/video placeholders.

  // Mission & Vision
  getMissionTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'مهمتنا',
      en: 'Our Mission',
      fr: 'Notre Mission'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getMissionDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'تقديم حلول إعلامية وإعلانية متكاملة لا تقتصر على الترويج، بل تسهم في بناء صورة متماسكة وراسخة لشركائها في فضاء الإعلام الجديد.',
      en: 'Providing comprehensive media and advertising solutions that go beyond promotion to contribute to building a cohesive and solid image for our partners in the new media space.',
      fr: 'Fournir des solutions médias et publicitaires complètes qui vont au-delà de la promotion pour contribuer à construire une image cohérente et solide pour nos partenaires dans le nouvel espace médiatique.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getVisionTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'رؤيتنا',
      en: 'Our Vision',
      fr: 'Notre Vision'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getVisionDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'أن نكون الشريك الأول والموثوق في المجال الإعلامي والإعلاني في موريتانيا والمنطقة، معروفين بإبداعنا وجودتنا والتزامنا بنجاح شركائنا.',
      en: 'To be the first and trusted partner in the media and advertising field in Mauritania and the region, known for our creativity, quality, and commitment to our partners\' success.',
      fr: 'Être le partenaire de premier plan et de confiance dans le domaine des médias et de la publicité en Mauritanie et dans la région, reconnus pour notre créativité, notre qualité et notre engagement envers le succès de nos partenaires.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  // CTA methods
  getCtaTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'مستعد للبدء؟',
      en: 'Ready to Get Started?',
      fr: 'Prêt à Commencer ?'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'دعنا نتعاون لتحويل أفكارك إلى محتوى إعلامي مؤثر يحقق أهدافك ويترك أثرًا إيجابيًا.',
      en: 'Let\'s collaborate to transform your ideas into impactful media content that achieves your goals and leaves a positive impact.',
      fr: 'Collaborons pour transformer vos idées en contenu médiatique percutant qui atteint vos objectifs et laisse un impact positif.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getPrimaryCtaText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'تواصل معنا',
      en: 'Contact us',
      fr: 'Nous contacter'
    };
    return texts[currentLang as keyof typeof texts];
  }

  getSecondaryCtaText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'اكتشف خدماتنا',
      en: 'Discover our services',
      fr: 'Découvrir nos services'
    };
    return texts[currentLang as keyof typeof texts];
  }

  getValuesTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قيمنا',
      en: 'Our Values',
      fr: 'Nos Valeurs'
    };
    return titles[currentLang as keyof typeof titles];
  }

  // NOTE: getVideoLabel() and getPlayButtonLabel() were removed with the fake
  // video player. The card is now a <figure> and needs no interactive label.

  // Accessibility labels
  getPrimaryCtaLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'الانتقال إلى صفحة التواصل',
      en: 'Go to contact page',
      fr: 'Aller à la page de contact'
    };
    return labels[currentLang as keyof typeof labels];
  }

  getSecondaryCtaLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'الانتقال إلى صفحة الخدمات',
      en: 'Go to services page',
      fr: 'Aller à la page des services'
    };
    return labels[currentLang as keyof typeof labels];
  }

  // NOTE: playVideo() was removed. It only console.log'd, so the card advertised
  // a video and then did nothing when clicked.

  scrollToContact(): void {
    const element = document.getElementById('contact');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: scrollBehavior()
      });
    }
  }

  scrollToServices(): void {
    const element = document.getElementById('services');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: scrollBehavior()
      });
    }
  }

  // Tracking functions
  trackByStat(index: number, stat: CompanyStat): string {
    return stat.label;
  }

  trackByValue(index: number, value: CompanyValue): string {
    return value.title;
  }
}