import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface Partner {
  id: number;
  nameEn: string;
  nameFr: string;
  nameAr: string;
  logo: string;
  descriptionEn: string;
  descriptionFr: string;
  descriptionAr: string;
  tagsEn: string[];
  tagsFr: string[];
  tagsAr: string[];
  website?: string;
}

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="partners" class="partners" role="region" [attr.aria-labelledby]="'partners-title'">
      <!-- Background Elements -->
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

        <!-- Partners Grid -->
        <div class="partners-grid" role="list">
          <article
            class="partner-card"
            *ngFor="let partner of getLocalizedPartners(); trackBy: trackByPartner; index as i"
            [attr.data-aos]="'fade-up'"
            [attr.data-aos-delay]="i * 150"
            role="listitem"
          >
            <div class="partner-logo">
              <img
                [src]="getPartnerImagePath(partner.nameEn)"
                [alt]="getCurrentName(partner)"
                loading="lazy"
              />
            </div>

            <h3 class="partner-name">{{ getCurrentName(partner) }}</h3>
            <p class="partner-description">{{ getCurrentDescription(partner) }}</p>

            <div class="partner-tags">
              <span class="tag" *ngFor="let tag of getCurrentTags(partner); trackBy: trackByTag">
                {{ tag }}
              </span>
            </div>
          </article>
        </div>

        <!-- Partners Logos Marquee -->
        <div class="partners-marquee" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'400'">
          <div class="marquee-container">
            <div class="logos-scroll" [attr.aria-label]="getMarqueeLabel()">
              <div
                class="logo-item"
                *ngFor="
                  let partner of getLocalizedPartners();
                  trackBy: trackByPartner;
                  let i = index
                "
                [attr.data-index]="i"
              >
                <img
                  [src]="getPartnerImagePath(partner.nameEn)"
                  [alt]="getCurrentName(partner)"
                  loading="lazy"
                />
              </div>
              <!-- Duplicate for seamless loop -->
              <div
                class="logo-item"
                *ngFor="
                  let partner of getLocalizedPartners();
                  trackBy: trackByPartner;
                  let i = index
                "
                [attr.data-index]="i"
              >
                <img
                  [src]="getPartnerImagePath(partner.nameEn)"
                  [alt]="getCurrentName(partner)"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Partners CTA -->
        <div class="partners-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <h3 class="cta-title">{{ getCtaTitle() }}</h3>
          <p class="cta-description">{{ getCtaDescription() }}</p>
          <button
            class="cta-button"
            type="button"
            (click)="scrollToContact()"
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
  `,
  styleUrls: ['./partners.scss'],
})
export class PartnersComponent implements OnInit {
  floatingElements = Array(8)
    .fill(0)
    .map((_, i) => ({ id: i }));

  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    // Initialize component
  }

  /**
   * Generates image path based on partner name
   * Converts name to filename format (e.g., "Initiative pour l'irrigation au Sahel" -> "initiative-pour-lirrigation-au-sahel.jpg")
   */
  getPartnerImagePath(name: string): string {
    // Manual mapping for problematic names
    const manualMappings: { [key: string]: string } = {
      "CNASS – Caisse Nationale d'Assurance en Santé":
        'cnass--caisse-nationale-dassurance-en-sante',
      'FFRIM – Fédération de Football de la République Islamique de Mauritanie':
        'ffrim--federation-de-football-de-la-republique-islamique-de-mauritanie',
    };

    // Check if there's a manual mapping
    if (manualMappings[name]) {
      return `/assets/images/partners/${manualMappings[name]}.PNG`;
    }

    // Otherwise generate filename
    const filename = name
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/['']/g, '')
      .replace(/[–—]/g, '--')
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9\-]/g, '');

    const path = `/assets/images/partners/${filename}.PNG`;
    console.log('Partner:', name, '→ Generated:', filename);
    return path;
  }
  getCurrentLang(): string {
    return this.languageService.getCurrentLanguage();
  }

  getCurrentName(partner: Partner): string {
    const lang = this.getCurrentLang();
    if (lang === 'ar') return partner.nameAr;
    if (lang === 'fr') return partner.nameFr;
    return partner.nameEn;
  }

  getCurrentDescription(partner: Partner): string {
    const lang = this.getCurrentLang();
    if (lang === 'ar') return partner.descriptionAr;
    if (lang === 'fr') return partner.descriptionFr;
    return partner.descriptionEn;
  }

  getCurrentTags(partner: Partner): string[] {
    const lang = this.getCurrentLang();
    if (lang === 'ar') return partner.tagsAr;
    if (lang === 'fr') return partner.tagsFr;
    return partner.tagsEn;
  }

  getSectionTitle(): string {
    const currentLang = this.getCurrentLang();
    const titles = {
      ar: 'شركاؤنا',
      en: 'Our Partners',
      fr: 'Nos Partenaires',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getSectionSubtitle(): string {
    const currentLang = this.getCurrentLang();
    const subtitles = {
      ar: 'نفتخر بالعمل مع أفضل الشركات والمؤسسات',
      en: 'We are proud to work with the best companies and institutions',
      fr: 'Nous sommes fiers de travailler avec les meilleures entreprises et institutions',
    };
    return subtitles[currentLang as keyof typeof subtitles];
  }

  getMarqueeLabel(): string {
    const currentLang = this.getCurrentLang();
    const labels = {
      ar: 'قائمة شركائنا',
      en: 'Our partners list',
      fr: 'Liste de nos partenaires',
    };
    return labels[currentLang as keyof typeof labels];
  }

  getCtaTitle(): string {
    const currentLang = this.getCurrentLang();
    const titles = {
      ar: 'كن شريكنا القادم',
      en: 'Become Our Next Partner',
      fr: 'Devenez Notre Prochain Partenaire',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.getCurrentLang();
    const descriptions = {
      ar: 'انضم إلى شبكة شركائنا المتميزين وابنِ معنا شراكة ناجحة',
      en: 'Join our network of distinguished partners and build a successful partnership with us',
      fr: 'Rejoignez notre réseau de partenaires distingués et construisez un partenariat réussi avec nous',
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getCtaButtonText(): string {
    const currentLang = this.getCurrentLang();
    const texts = {
      ar: 'تواصل معنا',
      en: 'Contact Us',
      fr: 'Contactez-Nous',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getCtaButtonLabel(): string {
    const currentLang = this.getCurrentLang();
    const labels = {
      ar: 'الانتقال إلى صفحة التواصل',
      en: 'Go to contact page',
      fr: 'Aller à la page de contact',
    };
    return labels[currentLang as keyof typeof labels];
  }

  getLocalizedPartners(): Partner[] {
    return [
      {
        id: 1,
        nameEn: "Initiative pour l'irrigation au Sahel",
        nameFr: "Initiative pour l'irrigation au Sahel",
        nameAr: 'مبادرة الري في الساحل',
        logo: '',
        descriptionEn: 'Partnership in agricultural development and irrigation projects',
        descriptionFr: "Partenariat dans le développement agricole et les projets d'irrigation",
        descriptionAr: 'شراكة في التطوير الزراعي ومشاريع الري',
        tagsEn: ['Agriculture', 'Development', 'Irrigation'],
        tagsFr: ['Agriculture', 'Développement', 'Irrigation'],
        tagsAr: ['زراعة', 'تطوير', 'ري'],
      },
      {
        id: 2,
        nameEn: 'CSA',
        nameFr: 'CSA',
        nameAr: 'CSA',
        logo: '',
        descriptionEn: 'Strategic partnership in media and institutional development',
        descriptionFr: 'Partenariat stratégique dans les médias et le développement institutionnel',
        descriptionAr: 'شراكة استراتيجية في الإعلام والتطوير المؤسسي',
        tagsEn: ['Media', 'Development', 'Strategy'],
        tagsFr: ['Médias', 'Développement', 'Stratégie'],
        tagsAr: ['إعلام', 'تطوير', 'استراتيجية'],
      },
      {
        id: 3,
        nameEn: 'SNIM',
        nameFr: 'SNIM',
        nameAr: 'SNIM',
        logo: '',
        descriptionEn: 'Partnership in mining and economic development projects',
        descriptionFr: 'Partenariat dans les projets miniers et de développement économique',
        descriptionAr: 'شراكة في مشاريع التعدين والتطوير الاقتصادي',
        tagsEn: ['Mining', 'Economy', 'Development'],
        tagsFr: ['Mines', 'Économie', 'Développement'],
        tagsAr: ['تعدين', 'اقتصاد', 'تطوير'],
      },
      {
        id: 4,
        nameEn: "CNASS – Caisse Nationale d'Assurance en Santé",
        nameFr: "CNASS – Caisse Nationale d'Assurance en Santé",
        nameAr: 'CNASS – الصندوق الوطني للتأمين الصحي',
        logo: '/assets/images/partners/cnass--caisse-nationale-dassurance-en-sante.PNG',
        descriptionEn: 'Collaboration in healthcare insurance and public health initiatives',
        descriptionFr:
          'Collaboration dans les assurances santé et les initiatives de santé publique',
        descriptionAr: 'تعاون في التأمين الصحي ومبادرات الصحة العامة',
        tagsEn: ['Healthcare', 'Insurance', 'Public Health'],
        tagsFr: ['Santé', 'Assurance', 'Santé Publique'],
        tagsAr: ['صحة', 'تأمين', 'صحة عامة'],
      },
      {
        id: 5,
        nameEn: 'Ministry of Health',
        nameFr: 'Ministère de la Santé',
        nameAr: 'وزارة الصحة',
        logo: '',
        descriptionEn: 'Partnership in health awareness and public health campaigns',
        descriptionFr:
          'Partenariat dans la sensibilisation à la santé et les campagnes de santé publique',
        descriptionAr: 'شراكة في التوعية الصحية وحملات الصحة العامة',
        tagsEn: ['Health', 'Awareness', 'Public'],
        tagsFr: ['Santé', 'Sensibilisation', 'Public'],
        tagsAr: ['صحة', 'توعية', 'عام'],
      },
      {
        id: 6,
        nameEn: 'MAADEN Mauritania',
        nameFr: 'MAADEN Mauritanie',
        nameAr: 'MAADEN موريتانيا',
        logo: '',
        descriptionEn: 'Partnership in mining development and economic consulting',
        descriptionFr: 'Partenariat dans le développement minier et les conseils économiques',
        descriptionAr: 'شراكة في تطوير التعدين والاستشارات الاقتصادية',
        tagsEn: ['Mining', 'Consulting', 'Development'],
        tagsFr: ['Mines', 'Conseil', 'Développement'],
        tagsAr: ['تعدين', 'استشارات', 'تطوير'],
      },
      {
        id: 7,
        nameEn: 'FFRIM – Fédération de Football de la République Islamique de Mauritanie',
        nameFr: 'FFRIM – Fédération de Football de la République Islamique de Mauritanie',
        nameAr: 'FFRIM – الاتحاد الموريتاني لكرة القدم',
        logo: '',
        descriptionEn: 'Partnership in sports media coverage and event broadcasting',
        descriptionFr:
          "Partenariat dans la couverture médiatique du sport et la diffusion d'événements",
        descriptionAr: 'شراكة في تغطية الرياضة الإعلامية وبث الأحداث',
        tagsEn: ['Sports', 'Media', 'Broadcasting'],
        tagsFr: ['Sports', 'Médias', 'Diffusion'],
        tagsAr: ['رياضة', 'إعلام', 'بث'],
      },
      {
        id: 8,
        nameEn: 'Port Autonome de Nouakchott',
        nameFr: 'Port Autonome de Nouakchott',
        nameAr: 'الميناء المستقل لنواكشوط',
        logo: '',
        descriptionEn: 'Partnership in port operations media and logistics coverage',
        descriptionFr:
          'Partenariat dans les médias des opérations portuaires et la couverture logistique',
        descriptionAr: 'شراكة في إعلام العمليات الميناوية وتغطية اللوجستيات',
        tagsEn: ['Port', 'Logistics', 'Media'],
        tagsFr: ['Port', 'Logistique', 'Médias'],
        tagsAr: ['ميناء', 'لوجستيات', 'إعلام'],
      },
      // {
      //   id: 9,
      //   nameEn: 'Paniss Project',
      //   nameFr: 'Projet Paniss',
      //   nameAr: 'مشروع باني',
      //   logo: '',
      //   descriptionEn: 'Collaboration in social development and community projects',
      //   descriptionFr: 'Collaboration dans les projets de développement social et communautaire',
      //   descriptionAr: 'تعاون في مشاريع التطوير الاجتماعي والمجتمعي',
      //   tagsEn: ['Social', 'Community', 'Development'],
      //   tagsFr: ['Social', 'Communauté', 'Développement'],
      //   tagsAr: ['اجتماعي', 'مجتمع', 'تطوير'],
      // },
      // {
      //   id: 10,
      //   nameEn: 'Secure Documents',
      //   nameFr: 'Documents Sécurisés',
      //   nameAr: 'المستندات الآمنة',
      //   logo: '',
      //   descriptionEn: 'Partnership in document security and digital archiving services',
      //   descriptionFr:
      //     "Partenariat dans la sécurité documentaire et les services d'archivage numérique",
      //   descriptionAr: 'شراكة في أمن المستندات وخدمات الحفظ الرقمي',
      //   tagsEn: ['Security', 'Digital', 'Archive'],
      //   tagsFr: ['Sécurité', 'Numérique', 'Archive'],
      //   tagsAr: ['أمان', 'رقمي', 'حفظ'],
      // },
      {
        id: 11,
        nameEn: 'Nouakchott Independent Port',
        nameFr: 'Port Indépendant de Nouakchott',
        nameAr: 'الميناء المستقل بنواكشوط',
        logo: '',
        descriptionEn: 'Collaboration in port media communications and operational coverage',
        descriptionFr:
          'Collaboration dans les communications médiatiques portuaires et la couverture opérationnelle',
        descriptionAr: 'تعاون في الاتصالات الإعلامية الميناوية والتغطية التشغيلية',
        tagsEn: ['Port', 'Communications', 'Media'],
        tagsFr: ['Port', 'Communications', 'Médias'],
        tagsAr: ['ميناء', 'اتصالات', 'إعلام'],
      },
      {
        id: 12,
        nameEn: 'Houwiyeti',
        nameFr: 'Houwiyeti',
        nameAr: 'هويتي',
        logo: '',
        descriptionEn:
          'Helps you manage and share your official documents like ID, passport, and degrees securely',
        descriptionFr:
          'Vous aide à gérer et partager vos documents officiels comme la carte d’identité, le passeport et les diplômes en toute sécurité',
        descriptionAr:
          'يساعدك على إدارة ومشاركة مستنداتك الرسمية مثل الهوية وجواز السفر والشهادات بأمان',
        tagsEn: ['Documents', 'ID', 'Passport', 'Degrees', 'Secure'],
        tagsFr: ['Documents', 'ID', 'Passeport', 'Diplômes', 'Sécurisé'],
        tagsAr: ['مستندات', 'هوية', 'جواز سفر', 'شهادات', 'آمن'],
      },

      {
        id: 13,
        nameEn: 'Teazour',
        nameFr: 'Teazour',
        nameAr: 'تيزور',
        logo: '',
        descriptionEn: 'Collaboration in tourism promotion and travel media content',
        descriptionFr:
          'Collaboration dans la promotion du tourisme et le contenu médiatique de voyage',
        descriptionAr: 'تعاون في تعزيز السياحة والمحتوى الإعلامي للسفر',
        tagsEn: ['Tourism', 'Travel', 'Media'],
        tagsFr: ['Tourisme', 'Voyage', 'Médias'],
        tagsAr: ['سياحة', 'سفر', 'إعلام'],
      },
    ];
  }

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  }

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByPartner(index: number, partner: Partner): number {
    return partner.id;
  }

  trackByTag(index: number, tag: string): string {
    return tag;
  }
}
