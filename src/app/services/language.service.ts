import { Injectable, isDevMode } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { I18nText, Lang, SUPPORTED_LANGUAGES } from '../models/i18n';

export interface TranslationData {
  [key: string]: I18nText;
}

/** localStorage key, versioned so the shape can change later without breaking. */
const LANG_STORAGE_KEY = 'avagh-lang-v1';

/**
 * Read the persisted language without instantiating the service.
 * Used by main.ts to set <html lang>/<html dir> before Angular bootstraps,
 * which is what stops the page flashing LTR before switching to RTL.
 */
export function readSavedLanguage(): Lang | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (!saved) return null;
    const data = JSON.parse(saved);
    if (data && SUPPORTED_LANGUAGES.includes(data.lang)) return data.lang;
  } catch {
    // Corrupted entry — drop it so we don't keep failing on every load.
    try {
      localStorage.removeItem(LANG_STORAGE_KEY);
    } catch {
      /* storage unavailable (private mode, quota) — nothing to do */
    }
  }
  return null;
}

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  // Seeded from storage so the choice survives a reload. Falls back to Arabic.
  private currentLanguageSubject = new BehaviorSubject<Lang>(readSavedLanguage() ?? 'ar');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();

  private translations: TranslationData = {
    // Navigation
    'nav.about': {
      ar: 'من نحن؟',
      en: 'About',
      fr: 'Profil',
    },
    'nav.services': {
      ar: 'خدماتنا',
      en: 'Services',
      fr: 'Services',
    },
    'nav.portfolio': {
      ar: 'معرض الأعمال',
      en: 'Portfolio',
      fr: 'Portfolio',
    },
    'nav.news': {
      ar: 'الأخبار والبيانات',
      en: 'News',
      fr: 'Actualités',
    },
    'nav.partners': {
      ar: 'شركاؤنا',
      en: 'Our Partners',
      fr: 'Partenaires',
    },
    'nav.voices': {
      ar: 'أصداء',
      en: 'Voices',
      fr: 'Échos',
    },
    'nav.contact': {
      ar: 'تواصل معنا',
      en: 'Get in Touch',
      fr: 'Contactez-nous',
    },
    'nav.team': {
      ar: 'الفريق',
      en: 'Team',
      fr: "L'équipe",
    },

    // Brand tagline
    'brand.tagline': {
      ar: 'مجموعة موريتانية للإنتاج الإعلامي والإعلاني',
      en: 'Mauritanian Media & Advertising Production Group',
      fr: 'Groupe Mauritanien de Production Médiatique & Publicitaire',
    },

    // Hero Section
    'hero.title': {
      ar: 'من هنا... تحلق علامتك التجارية ',
      en: 'From here... your brand takes flight',
      fr: "D'ici... votre marque prend son envol",
    },
    'hero.subtitle': {
      ar: 'AVAGH MEDIA هي عائلة كبيرة من المواهب. تنوع في المهارات في مجالات مختلفة، متحدة في السعي نحو التميز والجودة.',
      en: 'AVAGH MEDIA is a large family of talents. A diversity of skills in various fields, united by the same quest for excellence and quality.',
      fr: "AVAGH MEDIA, c'est avant tout une grande famille de talents. Une diversité de compétences dans des domaines variés, unies par la même quête d'excellence et de qualité.",
    },
    'hero.cta.primary': {
      ar: 'اكتشف خدماتنا',
      en: 'Discover our services',
      fr: 'Découvrir nos services',
    },
    'hero.cta.secondary': {
      ar: 'تواصل معنا',
      en: 'Contact us',
      fr: 'Nous contacter',
    },
    'scroll.explore': {
      ar: 'استكشف',
      en: 'Explore',
      fr: 'Explorer',
    },
    'scroll.next': {
      ar: 'التمرير للأسفل',
      en: 'Scroll down',
      fr: 'Défiler vers le bas',
    },

    // About Section
    'about.title': {
      ar: 'رؤيتنا',
      en: 'Our Vision',
      fr: 'Notre Vision',
    },
    'about.description': {
      ar: 'في AVAGH MEDIA، نؤمن بقوة الإبداع في تحويل الأفكار إلى تجارب لا تُنسى. فريقنا متعدد التخصصات يجمع بين الشغف والخبرة التقنية والرؤية الفنية لإحياء مشاريعكم.',
      en: 'At AVAGH MEDIA, we believe in the power of creativity to transform ideas into unforgettable experiences. Our multidisciplinary team combines passion, technical expertise and artistic vision to bring your projects to life.',
      fr: 'Chez AVAGH MEDIA, nous croyons en la puissance de la créativité pour transformer les idées en expériences mémorables. Notre équipe multidisciplinaire combine passion, expertise technique et vision artistique pour donner vie à vos projets.',
    },

    // Services
    'services.title': {
      ar: 'خدماتنا',
      en: 'Services',
      fr: 'Nos Services',
    },
    'services.subtitle': {
      ar: 'مجموعة شاملة من الحلول الإبداعية لتلبية جميع احتياجاتكم',
      en: 'A comprehensive range of creative solutions to meet all your needs',
      fr: 'Une gamme complète de solutions créatives pour répondre à tous vos besoins',
    },
    'services.media.title': {
      ar: 'الإعلام',
      en: 'Media',
      fr: 'Médias',
    },
    'services.media.desc': {
      ar: 'إنتاج المحتوى الإعلامي المهني، الوثائقيات، والأفلام الترويجية',
      en: 'Professional media content production, documentaries, and promotional films',
      fr: 'Production de contenu médiatique professionnel, documentaires et films promotionnels',
    },
    'services.advertising.title': {
      ar: 'الإعلان',
      en: 'Advertising',
      fr: 'Publicité',
    },
    'services.advertising.desc': {
      ar: 'استراتيجيات إعلانية رقمية وحملات تسويقية مؤثرة',
      en: 'Digital advertising strategies and impactful marketing campaigns',
      fr: 'Stratégies publicitaires digitales et campagnes marketing percutantes',
    },
    'services.pr.title': {
      ar: 'العلاقات العامة',
      en: 'Public Relations',
      fr: 'Relations Publiques',
    },
    'services.pr.desc': {
      ar: 'إدارة الصورة العامة والتواصل مع الجمهور والإعلام',
      en: 'Public image management and communication with audiences and media',
      fr: "Gestion de l'image publique et communication avec les audiences et les médias",
    },

    // Portfolio Section
    'portfolio.title': {
      ar: 'معرض أعمالنا',
      en: 'Our Portfolio',
      fr: 'Notre Portfolio',
    },
    'portfolio.subtitle': {
      ar: 'اكتشف مجموعة مختارة من مشاريعنا الناجحة وحملاتنا المميزة التي أنجزناها لعملائنا',
      en: 'Discover a selection of our successful projects and distinguished campaigns delivered for our clients',
      fr: 'Découvrez une sélection de nos projets réussis et campagnes distinguées réalisées pour nos clients',
    },
    'portfolio.viewProject': {
      ar: 'عرض المشروع',
      en: 'View Project',
      fr: 'Voir le Projet',
    },
    'portfolio.loadMore': {
      ar: 'تحميل المزيد',
      en: 'Load More',
      fr: 'Charger Plus',
    },

    // Portfolio categories (remark 4). Replaces the old all/campaign/video/brand
    // tabs with a taxonomy that reflects what a media company actually delivers.
    'portfolio.filter.all': { ar: 'الكل', en: 'All', fr: 'Tout' },
    'portfolio.category.documentary': {
      ar: 'أفلام وثائقية',
      en: 'Documentaries',
      fr: 'Documentaires',
    },
    'portfolio.category.photography': {
      ar: 'تصوير فوتوغرافي',
      en: 'Photography',
      fr: 'Photographie',
    },
    'portfolio.category.drone': { ar: 'تصوير جوي', en: 'Drone', fr: 'Drone' },
    'portfolio.category.social': {
      ar: 'حملات اجتماعية',
      en: 'Social Campaigns',
      fr: 'Campagnes sociales',
    },
    'portfolio.category.branding': {
      ar: 'الهوية البصرية',
      en: 'Branding',
      fr: 'Identité visuelle',
    },
    'portfolio.category.events': {
      ar: 'تغطية الأحداث',
      en: 'Events',
      fr: 'Événements',
    },
    'portfolio.count.photos': { ar: 'صورة', en: 'photos', fr: 'photos' },
    'portfolio.count.videos': { ar: 'فيديو', en: 'videos', fr: 'vidéos' },
    'portfolio.resultCount': {
      ar: 'مشروع معروض',
      en: 'projects shown',
      fr: 'projets affichés',
    },

    // Header & navigation chrome. These keys were referenced by header.ts and
    // app.ts but never defined, so the raw key string rendered on screen.
    'header.label': { ar: 'الترويسة الرئيسية', en: 'Main header', fr: 'En-tête principal' },
    'nav.main': { ar: 'التنقل الرئيسي', en: 'Main navigation', fr: 'Navigation principale' },
    'brand.home': {
      ar: 'آفاق ميديا — العودة إلى الأعلى',
      en: 'AVAGH MEDIA — back to top',
      fr: 'AVAGH MEDIA — retour en haut',
    },
    'nav.open': { ar: 'فتح القائمة', en: 'Open menu', fr: 'Ouvrir le menu' },
    'nav.close': { ar: 'إغلاق القائمة', en: 'Close menu', fr: 'Fermer le menu' },
    'nav.menu': { ar: 'القائمة', en: 'Menu', fr: 'Menu' },
    'nav.menu.opened': { ar: 'تم فتح القائمة', en: 'Menu opened', fr: 'Menu ouvert' },
    'nav.menu.closed': { ar: 'تم إغلاق القائمة', en: 'Menu closed', fr: 'Menu fermé' },

    // Language selector (remark 1). Note the language NAMES are deliberately not
    // here — they are endonyms and must never be translated, so that a reader of
    // only French can find "Français" while the interface is in Arabic.
    'lang.switcher': { ar: 'تغيير اللغة', en: 'Change language', fr: 'Changer de langue' },
    'lang.changed': { ar: 'تم تغيير اللغة', en: 'Language changed', fr: 'Langue modifiée' },

    // Hero CTA accessible descriptions
    'hero.cta.primary.aria': {
      ar: 'الانتقال إلى قسم الخدمات',
      en: 'Go to the services section',
      fr: 'Aller à la section services',
    },
    'hero.cta.secondary.aria': {
      ar: 'الانتقال إلى قسم التواصل',
      en: 'Go to the contact section',
      fr: 'Aller à la section contact',
    },

    // Accessibility chrome
    'accessibility.skipToContent': {
      ar: 'تجاوز إلى المحتوى الرئيسي',
      en: 'Skip to main content',
      fr: 'Aller au contenu principal',
    },
    'accessibility.scrollToTop': {
      ar: 'العودة إلى الأعلى',
      en: 'Back to top',
      fr: 'Retour en haut',
    },
    'accessibility.scrolledToTop': {
      ar: 'تم الرجوع إلى أعلى الصفحة',
      en: 'Scrolled to top of page',
      fr: 'Retour en haut de la page',
    },
    'loading.initializing': { ar: 'جارٍ التحميل…', en: 'Loading…', fr: 'Chargement…' },

    // Hero carousel controls (remark 2)
    'carousel.label': {
      ar: 'معرض أعمال آفاق ميديا',
      en: 'AVAGH MEDIA work showcase',
      fr: 'Vitrine des réalisations AVAGH MEDIA',
    },
    'carousel.slide': { ar: 'شريحة', en: 'Slide', fr: 'Diapositive' },
    'carousel.prev': {
      ar: 'الشريحة السابقة',
      en: 'Previous slide',
      fr: 'Diapositive précédente',
    },
    'carousel.next': { ar: 'الشريحة التالية', en: 'Next slide', fr: 'Diapositive suivante' },
    'carousel.pause': {
      ar: 'إيقاف العرض التلقائي',
      en: 'Pause slideshow',
      fr: 'Mettre le diaporama en pause',
    },
    'carousel.play': {
      ar: 'تشغيل العرض التلقائي',
      en: 'Play slideshow',
      fr: 'Lancer le diaporama',
    },

    // Shared UI verbs
    'common.close': { ar: 'إغلاق', en: 'Close', fr: 'Fermer' },
    'common.previous': { ar: 'السابق', en: 'Previous', fr: 'Précédent' },
    'common.next': { ar: 'التالي', en: 'Next', fr: 'Suivant' },
    'common.website': { ar: 'زيارة الموقع', en: 'Visit website', fr: 'Visiter le site' },
    'common.viewCaseStudy': {
      ar: 'عرض دراسة الحالة',
      en: 'View case study',
      fr: 'Voir l’étude de cas',
    },

    // Media gallery filters (remarks 4 and 6). Only the kinds actually present
    // in a gallery get rendered as chips, so none of these can produce an
    // empty tab.
    'media.filter.all': { ar: 'الكل', en: 'All', fr: 'Tout' },
    'media.filter.photos': { ar: 'صور', en: 'Photos', fr: 'Photos' },
    'media.filter.videos': { ar: 'فيديوهات', en: 'Videos', fr: 'Vidéos' },
    'media.filter.drone': { ar: 'تصوير جوي', en: 'Drone', fr: 'Drone' },
    'media.filter.documentaries': {
      ar: 'أفلام وثائقية',
      en: 'Documentaries',
      fr: 'Documentaires',
    },
    'media.filter.campaigns': { ar: 'حملات', en: 'Campaigns', fr: 'Campagnes' },
    'media.playVideo': { ar: 'تشغيل الفيديو', en: 'Play video', fr: 'Lire la vidéo' },
    'media.openExternal': {
      ar: 'مشاهدة على المنصة الأصلية',
      en: 'Watch on the original platform',
      fr: 'Regarder sur la plateforme d’origine',
    },

    // Partner case study sections (remark 6)
    'caseStudy.overview': { ar: 'نظرة عامة', en: 'Project overview', fr: 'Aperçu du projet' },
    'caseStudy.services': {
      ar: 'الخدمات المقدمة',
      en: 'Services provided',
      fr: 'Services fournis',
    },
    'caseStudy.deliverables': { ar: 'المخرجات', en: 'Deliverables', fr: 'Livrables' },
    'caseStudy.date': { ar: 'تاريخ المشروع', en: 'Project date', fr: 'Date du projet' },
    'caseStudy.gallery': { ar: 'المعرض', en: 'Gallery', fr: 'Galerie' },
    'caseStudy.stats': { ar: 'أرقام المشروع', en: 'Project figures', fr: 'Chiffres du projet' },
    'caseStudy.testimonial': {
      ar: 'شهادة العميل',
      en: 'Client testimonial',
      fr: 'Témoignage client',
    },
    'caseStudy.categories': { ar: 'التصنيفات', en: 'Categories', fr: 'Catégories' },
    'caseStudy.relatedProjects': {
      ar: 'مشاريع ذات صلة',
      en: 'Related projects',
      fr: 'Projets liés',
    },

    // Team (remark 5)
    'team.orgStructure': {
      ar: 'الهيكل التنظيمي',
      en: 'Organisational structure',
      fr: 'Structure organisationnelle',
    },
  };

  getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  /** Typed accessor. Prefer this over `getCurrentLanguage()` in new code. */
  get lang(): Lang {
    return this.currentLanguageSubject.value;
  }

  /** True while the active language is written right-to-left. */
  get isRTL(): boolean {
    return this.currentLanguageSubject.value === 'ar';
  }

  setLanguage(language: string): void {
    // Guard: this used to accept any string, which would then be used as an
    // index into every translation object and yield `undefined` everywhere.
    if (!SUPPORTED_LANGUAGES.includes(language as Lang)) return;
    if (language === this.currentLanguageSubject.value) return;

    this.currentLanguageSubject.next(language as Lang);
    this.saveLanguage(language as Lang);
  }

  /** Resolve a key from the central chrome map. */
  translate(key: string): string {
    const translation = this.translations[key];
    if (!translation) {
      // Surface missing keys during development instead of silently painting
      // the raw key string into the UI — which is how 15 of them shipped.
      if (isDevMode()) console.warn(`[i18n] missing translation key: ${key}`);
      return key;
    }
    return translation[this.lang] || key;
  }

  /** Resolve an inline I18nText that lives next to its content. */
  t(text: I18nText | undefined | null): string {
    return text ? text[this.lang] : '';
  }

  getTranslations(): TranslationData {
    return this.translations;
  }

  /**
   * Announce a message to screen readers via the live region that App creates.
   * Centralised here so components stop each building their own ad-hoc
   * `document.createElement('div')` announcer.
   */
  announce(message: string): void {
    if (typeof document === 'undefined') return;
    const region = document.getElementById('live-announcements');
    if (region) {
      // Clear first: re-setting identical text does not retrigger the announcement.
      region.textContent = '';
      setTimeout(() => (region.textContent = message), 50);
      return;
    }
    // Fallback for the brief window before App has rendered the live region.
    const el = document.createElement('div');
    el.setAttribute('aria-live', 'polite');
    el.className = 'sr-only';
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  private saveLanguage(lang: Lang): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, JSON.stringify({ lang, timestamp: Date.now() }));
    } catch (error) {
      console.warn('Failed to save language preference:', error);
    }
  }

  clearSavedLanguage(): void {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      localStorage.removeItem(LANG_STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear language preference:', error);
    }
  }
}
