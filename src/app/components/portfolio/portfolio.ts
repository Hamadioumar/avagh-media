import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface PortfolioItem {
  id: number;
  type: 'campaign' | 'video' | 'brand';
  title: {
    ar: string;
    en: string;
    fr: string;
  };
  description: {
    ar: string;
    en: string;
    fr: string;
  };
  category: {
    ar: string;
    en: string;
    fr: string;
  };
  image: string;
  videoUrl?: string;
  clientLogo?: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="portfolio" class="portfolio-section">
      <div class="container">
        <div class="section-header" data-aos="fade-up">
          <h2 class="section-title">{{ translate('portfolio.title') }}</h2>
          <p class="section-subtitle">{{ translate('portfolio.subtitle') }}</p>
        </div>

        <!-- Filter Tabs -->
        <div class="portfolio-filters" data-aos="fade-up" data-aos-delay="100">
          <button
            *ngFor="let filter of filters"
            class="filter-btn"
            [class.active]="activeFilter === filter.value"
            (click)="setFilter(filter.value)"
            type="button"
          >
            {{ getFilterLabel(filter.value) }}
          </button>
        </div>

        <!-- Portfolio Grid -->
        <div class="portfolio-grid" data-aos="fade-up" data-aos-delay="200">
          <div
            *ngFor="let item of filteredItems(); trackBy: trackByItem"
            class="portfolio-item"
            [attr.data-type]="item.type"
          >
            <div class="item-card">
              <div class="item-image">
                <img [src]="item.image" [alt]="getItemTitle(item)" loading="lazy" />
                <div class="item-overlay">
                  <div class="overlay-content">
                    <span class="item-category">{{ getItemCategory(item) }}</span>
                    <h3 class="item-title">{{ getItemTitle(item) }}</h3>
                    <p class="item-description">{{ getItemDescription(item) }}</p>
                    <button class="view-btn" type="button">
                      <span>{{ translate('portfolio.viewProject') }}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                      </svg>
                    </button>
                  </div>
                </div>
                <div *ngIf="item.type === 'video'" class="play-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
              <div class="item-footer">
                <img *ngIf="item.clientLogo" [src]="item.clientLogo" [alt]="getItemTitle(item)" class="client-logo" />
                <span class="item-type-badge">{{ getTypeLabel(item.type) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Load More Button -->
        <div class="portfolio-footer" data-aos="fade-up" data-aos-delay="300">
          <button class="load-more-btn" type="button">
            <span>{{ translate('portfolio.loadMore') }}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./portfolio.scss']
})
export class PortfolioComponent {
  activeFilter: string = 'all';

  filters = [
    { value: 'all' },
    { value: 'campaign' },
    { value: 'video' },
    { value: 'brand' }
  ];

  portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      type: 'campaign',
      title: {
        ar: 'حملة موريتانيا 2030',
        en: 'Mauritania 2030 Campaign',
        fr: 'Campagne Mauritanie 2030'
      },
      description: {
        ar: 'حملة وطنية شاملة لترويج رؤية موريتانيا 2030',
        en: 'Comprehensive national campaign promoting Mauritania\'s 2030 vision',
        fr: 'Campagne nationale complète promouvant la vision Mauritanie 2030'
      },
      category: {
        ar: 'حملات وطنية',
        en: 'National Campaigns',
        fr: 'Campagnes Nationales'
      },
      image: '/assets/images/portfolio/campaign-1.jpg'
    },
    {
      id: 2,
      type: 'video',
      title: {
        ar: 'فيلم وثائقي: الصحراء الموريتانية',
        en: 'Documentary: The Mauritanian Desert',
        fr: 'Documentaire: Le Désert Mauritanien'
      },
      description: {
        ar: 'فيلم وثائقي يستكشف جمال وثقافة الصحراء الموريتانية',
        en: 'Documentary exploring the beauty and culture of the Mauritanian desert',
        fr: 'Documentaire explorant la beauté et la culture du désert mauritanien'
      },
      category: {
        ar: 'أفلام وثائقية',
        en: 'Documentaries',
        fr: 'Documentaires'
      },
      image: '/assets/images/portfolio/video-1.jpg',
      videoUrl: 'https://example.com/video1'
    },
    {
      id: 3,
      type: 'brand',
      title: {
        ar: 'هوية بصرية لشركة الأمل',
        en: 'Brand Identity for Al-Amal Corporation',
        fr: 'Identité de Marque pour Al-Amal'
      },
      description: {
        ar: 'تصميم هوية بصرية شاملة تعكس قيم الابتكار والتميز',
        en: 'Comprehensive brand identity design reflecting innovation and excellence',
        fr: 'Conception d\'identité de marque complète reflétant l\'innovation et l\'excellence'
      },
      category: {
        ar: 'هوية بصرية',
        en: 'Brand Identity',
        fr: 'Identité de Marque'
      },
      image: '/assets/images/portfolio/brand-1.jpg',
      clientLogo: '/assets/images/partners/partner-1.png'
    },
    {
      id: 4,
      type: 'video',
      title: {
        ar: 'إعلان تجاري: بنك موريتانيا',
        en: 'Commercial: Bank of Mauritania',
        fr: 'Publicité: Banque de Mauritanie'
      },
      description: {
        ar: 'إعلان تلفزيوني احترافي يعرض خدمات البنك المتطورة',
        en: 'Professional TV commercial showcasing advanced banking services',
        fr: 'Publicité TV professionnelle présentant des services bancaires avancés'
      },
      category: {
        ar: 'إعلانات تجارية',
        en: 'TV Commercials',
        fr: 'Publicités TV'
      },
      image: '/assets/images/portfolio/video-2.jpg',
      videoUrl: 'https://example.com/video2',
      clientLogo: '/assets/images/partners/partner-2.png'
    },
    {
      id: 5,
      type: 'campaign',
      title: {
        ar: 'حملة السياحة الموريتانية',
        en: 'Mauritanian Tourism Campaign',
        fr: 'Campagne Tourisme Mauritanien'
      },
      description: {
        ar: 'حملة رقمية شاملة لترويج السياحة في موريتانيا',
        en: 'Comprehensive digital campaign promoting tourism in Mauritania',
        fr: 'Campagne numérique complète promouvant le tourisme en Mauritanie'
      },
      category: {
        ar: 'حملات رقمية',
        en: 'Digital Campaigns',
        fr: 'Campagnes Numériques'
      },
      image: '/assets/images/portfolio/campaign-2.jpg'
    },
    {
      id: 6,
      type: 'brand',
      title: {
        ar: 'تصميم شعار لمجموعة الواحة',
        en: 'Logo Design for Oasis Group',
        fr: 'Conception de Logo pour Groupe Oasis'
      },
      description: {
        ar: 'شعار حديث يجمع بين الأصالة والمعاصرة',
        en: 'Modern logo combining authenticity and contemporary design',
        fr: 'Logo moderne combinant authenticité et design contemporain'
      },
      category: {
        ar: 'تصميم شعارات',
        en: 'Logo Design',
        fr: 'Conception de Logo'
      },
      image: '/assets/images/portfolio/brand-2.jpg',
      clientLogo: '/assets/images/partners/partner-3.png'
    }
  ];

  constructor(private languageService: LanguageService) {}

  setFilter(filter: string) {
    this.activeFilter = filter;
  }

  filteredItems() {
    if (this.activeFilter === 'all') {
      return this.portfolioItems;
    }
    return this.portfolioItems.filter(item => item.type === this.activeFilter);
  }

  getFilterLabel(filter: string): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels: any = {
      all: { ar: 'الكل', en: 'All', fr: 'Tout' },
      campaign: { ar: 'حملات', en: 'Campaigns', fr: 'Campagnes' },
      video: { ar: 'فيديوهات', en: 'Videos', fr: 'Vidéos' },
      brand: { ar: 'علامات تجارية', en: 'Brands', fr: 'Marques' }
    };
    return labels[filter][currentLang];
  }

  getTypeLabel(type: string): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels: any = {
      campaign: { ar: 'حملة', en: 'Campaign', fr: 'Campagne' },
      video: { ar: 'فيديو', en: 'Video', fr: 'Vidéo' },
      brand: { ar: 'علامة تجارية', en: 'Brand', fr: 'Marque' }
    };
    return labels[type][currentLang];
  }

  getItemTitle(item: PortfolioItem): string {
    const currentLang = this.languageService.getCurrentLanguage();
    return item.title[currentLang as keyof typeof item.title];
  }

  getItemDescription(item: PortfolioItem): string {
    const currentLang = this.languageService.getCurrentLanguage();
    return item.description[currentLang as keyof typeof item.description];
  }

  getItemCategory(item: PortfolioItem): string {
    const currentLang = this.languageService.getCurrentLanguage();
    return item.category[currentLang as keyof typeof item.category];
  }

  translate(key: string): string {
    return this.languageService.translate(key);
  }

  trackByItem(index: number, item: PortfolioItem): number {
    return item.id;
  }
}
