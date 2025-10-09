import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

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
              
              <div class="service-metrics" *ngIf="service.metrics">
                <div 
                  class="metric-item" 
                  *ngFor="let metric of service.metrics; trackBy: trackByMetric">
                  <span class="metric-value">{{ metric.value }}</span>
                  <span class="metric-label">{{ metric.label }}</span>
                </div>
              </div>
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
          title: 'تصميم الهويات البصرية',
          description: 'ابتكار هوية متكاملة تشمل بطاقات الأعمال، المراسلات الرسمية، الأظرف، البوسترات، وسائر المطبوعات المؤسسية.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'تصميم الشعارات',
            'بطاقات الأعمال',
            'الترويسة والمراسلات',
            'المطبوعات المؤسسية'
          ],
          metrics: [
            { value: '200+', label: 'هوية مصممة' },
            { value: '98%', label: 'رضا العملاء' }
          ]
        },
        {
          id: 2,
          title: 'المحتوى الرقمي',
          description: 'إعداد قوالب ومنشورات عصرية تواكب توجهات المنصات الاجتماعية وتُبرز هوية العلامة.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'تصميم منشورات السوشيال ميديا',
            'استراتيجيات النشر',
            'إدارة المحتوى',
            'تعزيز التفاعل'
          ],
          metrics: [
            { value: '500+', label: 'محتوى منشور' },
            { value: '150K+', label: 'متابع' }
          ]
        },
        {
          id: 3,
          title: 'التصميم الغرافيكي والفيديو',
          description: 'إنتاج مواد بصرية متميزة من نصوص وصور وفيديوهات تُجسّد هوية العلامة وتوصل رسالتها بفعالية.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'تصميم جرافيكي احترافي',
            'فيديو غرافيك',
            'رسوم متحركة',
            'مواد دعائية'
          ],
          metrics: [
            { value: '300+', label: 'فيديو منتج' },
            { value: '50+', label: 'حملة إعلانية' }
          ]
        },
        {
          id: 4,
          title: 'الإنتاج الإعلامي',
          description: 'إعداد وإنتاج تقارير ومواد إخبارية مهنية، محتويات تسويقية، ومواد دعائية سياسية وانتخابية مصممة بإبداع.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'تقارير إخبارية',
            'محتويات تسويقية',
            'مواد دعائية سياسية',
            'تغطية احترافية'
          ],
          metrics: [
            { value: '100+', label: 'تقرير إعلامي' },
            { value: '30+', label: 'حملة انتخابية' }
          ]
        },
        {
          id: 5,
          title: 'الاستشارات الإعلامية',
          description: 'تصميم استراتيجيات إعلامية، إدارة العلاقات العامة، تنظيم الفعاليات، وإجراء استطلاعات الرأي.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'استراتيجيات إعلامية',
            'إدارة العلاقات العامة',
            'تنظيم الفعاليات',
            'استطلاعات الرأي'
          ],
          metrics: [
            { value: '50+', label: 'فعالية منظمة' },
            { value: '20+', label: 'استشارة استراتيجية' }
          ]
        }
      ],
      en: [
        {
          id: 1,
          title: 'Visual Identity Design',
          description: 'Creating comprehensive identity including business cards, official correspondence, envelopes, posters, and all corporate prints.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'Logo Design',
            'Business Cards',
            'Letterhead & Correspondence',
            'Corporate Prints'
          ],
          metrics: [
            { value: '200+', label: 'Identities Designed' },
            { value: '98%', label: 'Client Satisfaction' }
          ]
        },
        {
          id: 2,
          title: 'Digital Content',
          description: 'Creating modern templates and posts that align with social media trends and highlight brand identity.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'Social Media Post Design',
            'Publishing Strategies',
            'Content Management',
            'Engagement Enhancement'
          ],
          metrics: [
            { value: '500+', label: 'Content Published' },
            { value: '150K+', label: 'Followers' }
          ]
        },
        {
          id: 3,
          title: 'Graphic & Video Design',
          description: 'Producing distinctive visual materials from texts, images, and videos that embody brand identity and effectively convey messages.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'Professional Graphic Design',
            'Video Graphics',
            'Motion Graphics',
            'Promotional Materials'
          ],
          metrics: [
            { value: '300+', label: 'Videos Produced' },
            { value: '50+', label: 'Ad Campaigns' }
          ]
        },
        {
          id: 4,
          title: 'Media Production',
          description: 'Preparing and producing professional reports and news materials, marketing content, and creatively designed political and electoral promotional materials.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'News Reports',
            'Marketing Content',
            'Political Promotional Materials',
            'Professional Coverage'
          ],
          metrics: [
            { value: '100+', label: 'Media Reports' },
            { value: '30+', label: 'Electoral Campaigns' }
          ]
        },
        {
          id: 5,
          title: 'Media Consulting',
          description: 'Designing media strategies, managing public relations, organizing events, and conducting opinion polls.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'Media Strategies',
            'Public Relations Management',
            'Event Organization',
            'Opinion Polls'
          ],
          metrics: [
            { value: '50+', label: 'Events Organized' },
            { value: '20+', label: 'Strategic Consultations' }
          ]
        }
      ],
      fr: [
        {
          id: 1,
          title: 'Design d\'Identité Visuelle',
          description: 'Création d\'une identité complète incluant cartes de visite, correspondance officielle, enveloppes, affiches et toutes publications corporatives.',
          icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01',
          features: [
            'Design de Logo',
            'Cartes de Visite',
            'En-tête & Correspondance',
            'Publications Corporatives'
          ],
          metrics: [
            { value: '200+', label: 'Identités Conçues' },
            { value: '98%', label: 'Satisfaction Clients' }
          ]
        },
        {
          id: 2,
          title: 'Contenu Numérique',
          description: 'Création de modèles et publications modernes alignés sur les tendances des réseaux sociaux et mettant en valeur l\'identité de marque.',
          icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
          features: [
            'Design Publications Réseaux Sociaux',
            'Stratégies de Publication',
            'Gestion de Contenu',
            'Amélioration Engagement'
          ],
          metrics: [
            { value: '500+', label: 'Contenus Publiés' },
            { value: '150K+', label: 'Abonnés' }
          ]
        },
        {
          id: 3,
          title: 'Design Graphique & Vidéo',
          description: 'Production de matériaux visuels distinctifs à partir de textes, images et vidéos incarnant l\'identité de marque et transmettant efficacement les messages.',
          icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
          features: [
            'Design Graphique Professionnel',
            'Motion Graphics',
            'Animations',
            'Matériel Promotionnel'
          ],
          metrics: [
            { value: '300+', label: 'Vidéos Produites' },
            { value: '50+', label: 'Campagnes Publicitaires' }
          ]
        },
        {
          id: 4,
          title: 'Production Médiatique',
          description: 'Préparation et production de rapports et matériaux d\'actualité professionnels, contenus marketing et matériel promotionnel politique et électoral créatif.',
          icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z',
          features: [
            'Reportages',
            'Contenu Marketing',
            'Matériel Promotionnel Politique',
            'Couverture Professionnelle'
          ],
          metrics: [
            { value: '100+', label: 'Reportages Médias' },
            { value: '30+', label: 'Campagnes Électorales' }
          ]
        },
        {
          id: 5,
          title: 'Conseil en Communication',
          description: 'Conception de stratégies médiatiques, gestion des relations publiques, organisation d\'événements et réalisation de sondages d\'opinion.',
          icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
          features: [
            'Stratégies Médiatiques',
            'Gestion Relations Publiques',
            'Organisation Événements',
            'Sondages d\'Opinion'
          ],
          metrics: [
            { value: '50+', label: 'Événements Organisés' },
            { value: '20+', label: 'Consultations Stratégiques' }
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
      en: 'Learn More',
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
      ar: 'تحدث معنا',
      en: 'Talk to Us',
      fr: 'Parlons-en'
    };
    return texts[currentLang as keyof typeof texts];
  }

  getIconClass(serviceId: number): string {
    const classes = {
      1: 'identity-icon',
      2: 'digital-icon',
      3: 'graphic-icon',
      4: 'media-icon',
      5: 'consulting-icon'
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
        behavior: 'smooth'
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

  trackByMetric(index: number, metric: any): string {
    return metric.label;
  }
}