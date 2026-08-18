import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { scrollBehavior } from '../../services/motion';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="services" class="services" [attr.aria-labelledby]="'services-title'">
      <div class="container">
        <header class="section-header" [attr.data-aos]="'fade-up'">
          <h2 id="services-title" class="section-title">{{ translate('services.title') }}</h2>
          <p class="section-subtitle">{{ translate('services.subtitle') }}</p>
        </header>
        
        <div class="services-grid" role="list">
          <article 
            class="service-card" 
            *ngFor="let service of getLocalizedServices(); trackBy: trackByService; index as i"
            [attr.data-aos]="'fade-up'"
            [attr.data-aos-delay]="i * 200"
            role="listitem">
            
            <header class="card-header">
              <div class="icon-wrapper" [ngClass]="getIconClass(service.id)">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="currentColor" 
                  class="icon"
                  [attr.aria-label]="service.title"
                  role="img">
                  <path [attr.d]="service.icon"/>
                </svg>
              </div>
              <h3>{{ service.title }}</h3>
            </header>
            
            <div class="card-content">
              <p class="service-description">{{ service.description }}</p>
              
              <ul class="service-features" role="list">
                <li 
                  *ngFor="let feature of service.features; trackBy: trackByFeature" 
                  role="listitem">
                  <span class="feature-check" aria-hidden="true">✓</span>
                  <span>{{ feature }}</span>
                </li>
              </ul>

              <!--
                A per-service metrics row used to sit here: "200+ identities /
                98% client satisfaction" and eleven more like it. None had a
                source, so remarks doc items 10 and 12 take them off the site.

                The markup went with them rather than staying behind an *ngIf.
                An empty row would have left every card with a gap where the
                numbers were, and a dormant template is an invitation to refill
                it with made-up figures. When the client sends real per-service
                numbers, restore 'metrics' on the service objects below and this
                row with it — the .service-metrics styles are still in
                services.scss for exactly that.
              -->
            </div>
            
            <footer class="card-footer">
              <button 
                class="service-btn"
                type="button"
                (click)="onServiceClick(service.id)"
                [attr.aria-label]="getLearnMoreText() + ' ' + service.title">
                <span>{{ getLearnMoreText() }}</span>
                <svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
            </footer>
          </article>
        </div>
        
        <!-- Call to Action Section -->
        <div class="services-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <h3 class="cta-title">{{ getCtaTitle() }}</h3>
          <p class="cta-description">{{ getCtaDescription() }}</p>
          <button 
            class="cta-button"
            type="button"
            (click)="scrollToContact()"
            [attr.aria-label]="getCtaButtonText()">
            <span>{{ getCtaButtonText() }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./services.scss']
})
export class ServicesComponent implements OnInit {
  
  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    // Initialize any component-specific logic
  }

  getLocalizedServices() {
    const currentLang = this.languageService.getCurrentLanguage();
    const services = {
      ar: [
        {
          id: 1,
          title: 'تصميم الشعارات والهويات البصرية',
          description: 'ابتكار هوية متكاملة تشمل بطاقات الأعمال (Business Cards)، المراسلات الرسمية (الترويسة)، الأظرف، البوسترات، وسائر المطبوعات المؤسسية.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'تصميم الشعارات الاحترافية',
            'بطاقات الأعمال (Business Cards)',
            'المراسلات الرسمية (الترويسة)',
            'تصميم الأظرف',
            'البوسترات الإعلانية',
            'جميع المطبوعات المؤسسية'
          ]
        },
        {
          id: 2,
          title: 'تصميم المحتوى الرقمي للمؤسسات',
          description: 'إعداد قوالب ومنشورات عصرية تواكب توجهات المنصات الاجتماعية وتُبرز هوية العلامة. بناء استراتيجيات نشر مدروسة، تعزيز التفاعل، وزيادة ولاء الجمهور.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'إعداد قوالب عصرية للسوشيال ميديا',
            'منشورات تواكب توجهات المنصات',
            'إبراز هوية العلامة التجارية',
            'بناء استراتيجيات نشر مدروسة',
            'تعزيز التفاعل مع الجمهور',
            'زيادة ولاء العملاء'
          ]
        },
        {
          id: 3,
          title: 'التصميم الغرافيكي والفيديو غرافيك',
          description: 'إنتاج مواد بصرية متميزة تخدم الحملات الإعلانية والاتصالية. نصوص، صور، وفيديوهات تُجسّد هوية العلامة وتوصل رسالتها بفعالية.',
          icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
          features: [
            'إنتاج مواد بصرية متميزة',
            'تصميم للحملات الإعلانية والاتصالية',
            'نصوص وصور احترافية',
            'فيديوهات تجسد هوية العلامة',
            'توصيل الرسالة بفعالية',
            'محتوى بصري جذاب'
          ]
        },
        {
          id: 4,
          title: 'الرسوم المتحركة (Motion Graphics)',
          description: 'من الفكرة والسيناريو والرسم والتحريك إلى المؤثرات الصوتية، نصنع محتوى تفاعليًا يجذب الانتباه ويوصل الرسالة بفعالية.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'تطوير الفكرة والسيناريو',
            'الرسم والتصميم الإبداعي',
            'التحريك الاحترافي',
            'المؤثرات الصوتية',
            'محتوى تفاعلي جذاب',
            'رسالة فعالة ومؤثرة'
          ]
        },
        {
          id: 5,
          title: 'خدمات إعلامية',
          description: 'إعداد وإنتاج مواد فيديو متكاملة: تقارير ومواد إخبارية مهنية دقيقة، محتويات تسويقية تعزز حضور العلامة التجارية، ومواد دعائية سياسية وانتخابية مصممة بإبداع.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'تقارير ومواد إخبارية مهنية دقيقة',
            'محتويات تسويقية للعلامة التجارية',
            'مواد دعائية سياسية وانتخابية',
            'إنتاج فيديو متكامل',
            'تصميم إبداعي مؤثر',
            'توصيل الرسالة للجمهور المستهدف'
          ]
        },
        {
          id: 6,
          title: 'الاستشارات الإعلامية',
          description: 'تصميم الاستراتيجيات الإعلامية، إدارة العلاقات العامة، تنظيم وإدارة الفعاليات، إدارة البرامج التلفزيونية، استطلاعات الرأي، وتنظيم المؤتمرات الصحفية.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'تصميم الاستراتيجيات الإعلامية',
            'إدارة العلاقات العامة',
            'تنظيم وإدارة الفعاليات الاحترافية',
            'إدارة البرامج التلفزيونية',
            'إجراء استطلاعات الرأي',
            'تنظيم المؤتمرات الصحفية'
          ]
        }
      ],
      en: [
        {
          id: 1,
          title: 'Logo and Visual Identity Design',
          description: 'Creating a comprehensive identity including business cards, official correspondence (letterhead), envelopes, posters, and all corporate publications.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'Professional Logo Design',
            'Business Cards',
            'Official Correspondence (Letterhead)',
            'Envelope Design',
            'Advertising Posters',
            'All Corporate Publications'
          ]
        },
        {
          id: 2,
          title: 'Digital Content Design for Organizations',
          description: 'Creating modern templates and posts that align with social media trends and highlight brand identity. Building strategic publishing plans, enhancing engagement, and increasing audience loyalty.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'Modern Social Media Templates',
            'Posts Aligned with Platform Trends',
            'Brand Identity Highlighting',
            'Strategic Publishing Plans',
            'Audience Engagement Enhancement',
            'Customer Loyalty Building'
          ]
        },
        {
          id: 3,
          title: 'Graphic Design and Video Graphics',
          description: 'Producing distinctive visual materials serving advertising and communication campaigns. Texts, images, and videos that embody brand identity and effectively convey the message.',
          icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
          features: [
            'Distinctive Visual Material Production',
            'Advertising & Communication Campaigns',
            'Professional Texts and Images',
            'Videos Embodying Brand Identity',
            'Effective Message Delivery',
            'Attractive Visual Content'
          ]
        },
        {
          id: 4,
          title: 'Motion Graphics',
          description: 'From concept and script, drawing and animation, to sound effects, we create interactive content that captures attention and effectively delivers the message.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'Concept and Script Development',
            'Creative Drawing and Design',
            'Professional Animation',
            'Sound Effects',
            'Engaging Interactive Content',
            'Effective Impactful Message'
          ]
        },
        {
          id: 5,
          title: 'Media Services',
          description: 'Comprehensive video production: accurate professional reports and news materials, marketing content enhancing brand presence, and creatively designed political and electoral promotional materials.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'Accurate Professional Reports & News',
            'Brand Marketing Content',
            'Political & Electoral Promotional Materials',
            'Comprehensive Video Production',
            'Creative Impactful Design',
            'Targeted Audience Messaging'
          ]
        },
        {
          id: 6,
          title: 'Media Consulting',
          description: 'Designing media strategies, public relations management, organizing and managing events, TV program management, opinion polls, and organizing press conferences.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'Media Strategy Design',
            'Public Relations Management',
            'Professional Event Organization',
            'TV Program Management',
            'Opinion Poll Conducting',
            'Press Conference Organization'
          ]
        }
      ],
      fr: [
        {
          id: 1,
          title: 'Design de Logo et Identité Visuelle',
          description: 'Création d\'une identité complète incluant cartes de visite, correspondance officielle (en-tête), enveloppes, affiches et toutes publications corporatives.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'Design de Logo Professionnel',
            'Cartes de Visite',
            'Correspondance Officielle (En-tête)',
            'Design d\'Enveloppes',
            'Affiches Publicitaires',
            'Toutes Publications Corporatives'
          ]
        },
        {
          id: 2,
          title: 'Design de Contenu Numérique pour Organisations',
          description: 'Création de modèles et publications modernes alignés sur les tendances des réseaux sociaux et mettant en valeur l\'identité de marque. Élaboration de stratégies de publication, amélioration de l\'engagement et fidélisation du public.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'Modèles Modernes pour Réseaux Sociaux',
            'Publications Alignées aux Tendances',
            'Mise en Valeur de l\'Identité de Marque',
            'Plans de Publication Stratégiques',
            'Amélioration de l\'Engagement',
            'Fidélisation de la Clientèle'
          ]
        },
        {
          id: 3,
          title: 'Design Graphique et Vidéo Graphics',
          description: 'Production de matériaux visuels distinctifs pour campagnes publicitaires et de communication. Textes, images et vidéos incarnant l\'identité de marque et transmettant efficacement le message.',
          icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
          features: [
            'Production de Matériaux Visuels Distinctifs',
            'Campagnes Publicitaires & Communication',
            'Textes et Images Professionnels',
            'Vidéos Incarnant l\'Identité de Marque',
            'Transmission Efficace du Message',
            'Contenu Visuel Attractif'
          ]
        },
        {
          id: 4,
          title: 'Motion Graphics',
          description: 'Du concept et scénario, dessin et animation, aux effets sonores, nous créons du contenu interactif captivant l\'attention et transmettant efficacement le message.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'Développement du Concept et Scénario',
            'Dessin et Design Créatif',
            'Animation Professionnelle',
            'Effets Sonores',
            'Contenu Interactif Engageant',
            'Message Efficace et Percutant'
          ]
        },
        {
          id: 5,
          title: 'Services Médiatiques',
          description: 'Production vidéo complète: reportages et matériaux d\'actualité professionnels précis, contenu marketing renforçant la présence de marque, et matériaux promotionnels politiques et électoraux créatifs.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'Reportages et Actualités Professionnels',
            'Contenu Marketing de Marque',
            'Matériaux Promotionnels Politiques',
            'Production Vidéo Complète',
            'Design Créatif Percutant',
            'Messagerie Ciblée pour le Public'
          ]
        },
        {
          id: 6,
          title: 'Conseil en Communication',
          description: 'Conception de stratégies médiatiques, gestion des relations publiques, organisation et gestion d\'événements, gestion de programmes TV, sondages d\'opinion et organisation de conférences de presse.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'Conception de Stratégies Médiatiques',
            'Gestion des Relations Publiques',
            'Organisation d\'Événements Professionnels',
            'Gestion de Programmes TV',
            'Réalisation de Sondages d\'Opinion',
            'Organisation de Conférences de Presse'
          ]
        }
      ]
    };
    return services[currentLang as keyof typeof services];
  }

  getLearnMoreText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'اعرف المزيد',
      en: 'Learn more',
      fr: 'En savoir plus'
    };
    return texts[currentLang as keyof typeof texts];
  }

  getCtaTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'مستعد لبدء مشروعك؟',
      en: 'Ready to start your project?',
      fr: 'Prêt à démarrer votre projet ?'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'دعنا نناقش كيف يمكننا مساعدتك في تحقيق أهدافك الإعلامية والتسويقية.',
      en: 'Let us discuss how we can help you achieve your media and marketing goals.',
      fr: 'Discutons de la façon dont nous pouvons vous aider à atteindre vos objectifs médiatiques et marketing.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getCtaButtonText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'تواصل معنا',
      en: 'Contact us',
      fr: 'Nous contacter'
    };
    return texts[currentLang as keyof typeof texts];
  }

  getIconClass(serviceId: number): string {
    const classes = {
      1: 'identity-icon',
      2: 'digital-icon',
      3: 'graphic-icon',
      4: 'motion-icon',
      5: 'media-icon',
      6: 'consulting-icon'
    };
    return classes[serviceId as keyof typeof classes] || '';
  }

  onServiceClick(serviceId: number) {
    // Handle service click - could open modal, navigate to detail page, etc.
    this.scrollToContact();
  }

  scrollToContact() {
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

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  trackByService(index: number, service: any): number {
    return service.id;
  }

  trackByFeature(index: number, feature: string): string {
    return feature;
  }

}