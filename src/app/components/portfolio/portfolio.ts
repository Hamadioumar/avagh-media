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
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-1.jpeg'
    },
    {
      id: 2,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-2.jpeg'
    },
    {
      id: 3,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-3.jpeg'
    },
    {
      id: 4,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-4.jpeg'
    },
    {
      id: 5,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-5.jpeg'
    },
    {
      id: 6,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-6.jpeg'
    },
    {
      id: 7,
      type: 'campaign',
      title: {
        ar: 'مشروع خيري مدرسي',
        en: 'School Charity Project',
        fr: 'Projet Caritatif Scolaire'
      },
      description: {
        ar: 'مبادرة خيرية تهدف إلى دعم التعليم وتحسين البيئة المدرسية',
        en: 'Charitable initiative aimed at supporting education and improving school environment',
        fr: 'Initiative caritative visant à soutenir l\'éducation et améliorer l\'environnement scolaire'
      },
      category: {
        ar: 'حملات خيرية',
        en: 'Charity Campaigns',
        fr: 'Campagnes Caritatives'
      },
      image: '/assets/images/school_charity/school-charity-7.jpeg'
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
