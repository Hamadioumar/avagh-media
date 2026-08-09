import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  fullContent: string;
  category: string;
  date: string;
  author: string;
  image: string;
  isFeatured?: boolean;
}

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="news" class="news" role="region" [attr.aria-labelledby]="'news-title'">
      <!-- Background Elements -->
      <div class="news-background" aria-hidden="true">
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
          <h2 id="news-title" class="section-title">{{ getSectionTitle() }}</h2>
          <p class="section-subtitle">{{ getSectionSubtitle() }}</p>
        </header>

        <div class="news-grid" role="list">
          <!-- Featured News -->
          <article
            class="news-card featured single"
            *ngFor="let newsItem of getLocalizedNews(); trackBy: trackByNews"
            [attr.data-aos]="'fade-up'"
            role="listitem"
          >
            <div class="news-image">
              <img [src]="newsItem.image" [alt]="newsItem.title" loading="lazy" />
              <div class="news-category">{{ newsItem.category }}</div>
            </div>

            <div class="news-content">
              <div class="news-meta">
                <span class="news-date">{{ newsItem.date }}</span>
                <span class="news-author">{{ newsItem.author }}</span>
              </div>

              <h3 class="news-title">{{ newsItem.title }}</h3>
              <p class="news-excerpt">{{ newsItem.excerpt }}</p>

              <button
                class="read-more-btn"
                type="button"
                (click)="openNewsDetail(newsItem)"
                [attr.aria-label]="getReadMoreLabel() + ' ' + newsItem.title"
              >
                <span>{{ getReadMoreText() }}</span>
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
          </article>
        </div>
      </div>
    </section>

    <!-- News Detail Modal -->
    <div
      *ngIf="selectedNews"
      class="news-modal-overlay"
      (click)="closeNewsDetail()"
      role="dialog"
      [attr.aria-modal]="true"
      [attr.aria-labelledby]="'modal-title-' + selectedNews.id"
    >
      <div class="news-modal-dialog" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <button
            class="modal-close-btn"
            type="button"
            (click)="closeNewsDetail()"
            [attr.aria-label]="getCloseLabel()"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="modal-image-wrapper">
          <img [src]="selectedNews.image" [alt]="selectedNews.title" class="modal-image" />
          <div class="modal-category-badge">{{ selectedNews.category }}</div>
        </div>

        <div class="modal-body-content">
          <div class="modal-meta-info">
            <span class="modal-date-text">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {{ selectedNews.date }}
            </span>
            <span class="modal-author-text">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {{ selectedNews.author }}
            </span>
          </div>

          <h2 [id]="'modal-title-' + selectedNews.id" class="modal-title-text">
            {{ selectedNews.title }}
          </h2>

          <div class="modal-full-content" [innerHTML]="selectedNews.fullContent"></div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./news.scss'],
})
export class NewsComponent implements OnInit, OnDestroy {
  floatingElements = Array(6)
    .fill(0)
    .map((_, i) => ({ id: i }));
  selectedNews: NewsItem | null = null;

  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    // Initialize component
  }

  ngOnDestroy() {
    // Cleanup: restore scroll when component is destroyed
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
  }

  getSectionTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'الأخبار والبيانات',
      en: 'News & Press',
      fr: 'Actualités & Communiqués',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getSectionSubtitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const subtitles = {
      ar: 'تابع آخر أخبارنا وإنجازاتنا',
      en: 'Stay updated with our latest news and achievements',
      fr: 'Restez informés de nos dernières actualités et réalisations',
    };
    return subtitles[currentLang as keyof typeof subtitles];
  }

  getReadMoreText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'اقرأ المزيد',
      en: 'Read More',
      fr: 'Lire plus',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getReadMoreLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'قراءة الخبر الكامل',
      en: 'Read full article',
      fr: "Lire l'article complet",
    };
    return labels[currentLang as keyof typeof labels];
  }

  getCloseLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'إغلاق',
      en: 'Close',
      fr: 'Fermer',
    };
    return labels[currentLang as keyof typeof labels];
  }

  getLocalizedNews(): NewsItem[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const news = {
      ar: [
        {
          id: 1,
          title: 'آفاق ميديا تشارك في نشاط رياضي تضامني دعماً للأطفال من الأسر محدودة الدخل',
          excerpt:
            'شاركت مؤسسة آفاق ميديا في نشاط رياضي تضامني نظمته جمعية حماية الطفل والمرأة والعمل الاجتماعي، وقامت بتوزيع مجموعة من المحافظ والأدوات المدرسية على الأطفال من أبناء الأسر محدودة الدخل.',
          fullContent: `
            <p>شاركت مؤسسة آفاق ميديا في نشاط رياضي تضامني نظمته جمعية حماية الطفل والمرأة والعمل الاجتماعي، في إطار مبادراتها المجتمعية الهادفة إلى تعزيز قيم التكافل والمسؤولية الاجتماعية.</p>
            
            <p>وعلى هامش النشاط، قامت المؤسسة بتوزيع مجموعة من المحافظ والأدوات المدرسية على الأطفال من أبناء الأسر محدودة الدخل، في بادرة إنسانية ترمي إلى دعم حق التعليم وتخفيف الأعباء عن العائلات المتعففة مع بداية العام الدراسي الجديد.</p>
            
            <p>وألقت عزيزة حسنه، مديرة العمليات في آفاق ميديا، كلمة بالمناسبة أكدت فيها أن «هذه المبادرة وإن بدت بسيطة في حجمها، فهي كبيرة في معناها، إذ تعبّر عن روح التضامن والتعاضد»، مضيفة أن دعم التعليم «هو استثمار في مستقبل مشرق، فكل قلم أو دفتر هو بذرة أمل تُزرع في دروب أطفالنا».</p>
            
            <p>ويأتي هذا النشاط في سياق الجهود المستمرة التي تبذلها آفاق ميديا لترسيخ حضورها كشريك فاعل في التنمية المجتمعية وتعزيز قيم العطاء والمسؤولية الاجتماعية.</p>
          `,
          category: 'مسؤولية اجتماعية',
          date: '18 أكتوبر 2025',
          author: 'عزيزة حسنه',
          // Our own photograph of this event, not stock. This was an Unsplash
          // hotlink — a generic stock image standing in for a Mauritanian event
          // that AVAGH MEDIA itself covered and photographed, which is exactly
          // the impression remark 3 is trying to correct. It also meant the
          // article broke if Unsplash was blocked or unreachable.
          image: '/assets/images/school_charity/school-charity-1.jpeg',
          isFeatured: true,
        },
      ],
      en: [
        {
          id: 1,
          title:
            'AVAGH MEDIA participates in a solidarity sports event supporting children from low-income families',
          excerpt:
            'AVAGH MEDIA took part in a solidarity sports activity organized by the Association for the Protection of Children, Women, and Social Action, distributing school bags and supplies to children from underprivileged families.',
          fullContent: `
            <p>AVAGH MEDIA took part in a solidarity sports activity organized by the Association for the Protection of Children, Women, and Social Action, as part of its community initiatives aimed at fostering values of solidarity and social responsibility.</p>
            
            <p>On the sidelines of the event, the company distributed school bags and supplies to children from underprivileged families, in a humanitarian gesture designed to support the right to education and ease the financial burden on modest households at the start of the new school year.</p>
            
            <p>In her address, Aziza Hassana, AVAGH MEDIA's Director of Operations, stated that "although this initiative may seem modest in scale, it is profound in meaning, as it reflects the spirit of solidarity and mutual support," adding that supporting education "is an investment in a brighter future, where every pen and notebook is a seed of hope planted along the paths of our children."</p>
            
            <p>This initiative is part of AVAGH MEDIA's ongoing commitment to strengthen its role as an active partner in social development and to promote the values of generosity and social responsibility.</p>
          `,
          category: 'Social Responsibility',
          date: 'October 18, 2025',
          author: 'Aziza Hassana',
          // Our own photograph of this event, not stock. This was an Unsplash
          // hotlink — a generic stock image standing in for a Mauritanian event
          // that AVAGH MEDIA itself covered and photographed, which is exactly
          // the impression remark 3 is trying to correct. It also meant the
          // article broke if Unsplash was blocked or unreachable.
          image: '/assets/images/school_charity/school-charity-1.jpeg',
          isFeatured: true,
        },
      ],
      fr: [
        {
          id: 1,
          title:
            'AVAGH MEDIA participe à une activité sportive solidaire en faveur des enfants issus de familles à revenu modeste',
          excerpt:
            "La société AVAGH MEDIA a pris part à une activité sportive solidaire organisée par l'Association pour la Protection de l'Enfant, de la Femme et de l'Action Sociale, et a distribué des cartables et des fournitures scolaires aux enfants issus de familles modestes.",
          fullContent: `
            <p>La société AVAGH MEDIA a pris part à une activité sportive solidaire organisée par l'Association pour la Protection de l'Enfant, de la Femme et de l'Action Sociale, dans le cadre de ses initiatives communautaires visant à promouvoir les valeurs de solidarité et de responsabilité sociale.</p>
            
            <p>En marge de cet événement, l'entreprise a distribué des cartables et des fournitures scolaires aux enfants issus de familles modestes, dans un geste humanitaire destiné à soutenir le droit à l'éducation et à alléger le fardeau des parents au début de la nouvelle année scolaire.</p>
            
            <p>Dans son allocution, Aziza Hassana, directrice des opérations d'AVAGH MEDIA, a souligné que « cette initiative, bien que modeste dans sa forme, est immense par sa portée, car elle incarne l'esprit de solidarité et de fraternité », ajoutant que le soutien à l'éducation « constitue un investissement dans un avenir radieux, chaque stylo ou cahier étant une graine d'espoir semée sur le chemin de nos enfants ».</p>
            
            <p>Cette action s'inscrit dans la continuité des efforts d'AVAGH MEDIA pour affirmer son rôle en tant que partenaire actif du développement social et pour promouvoir les valeurs de générosité et de responsabilité collective.</p>
          `,
          category: 'Responsabilité Sociale',
          date: '18 octobre 2025',
          author: 'Aziza Hassana',
          // Our own photograph of this event, not stock. This was an Unsplash
          // hotlink — a generic stock image standing in for a Mauritanian event
          // that AVAGH MEDIA itself covered and photographed, which is exactly
          // the impression remark 3 is trying to correct. It also meant the
          // article broke if Unsplash was blocked or unreachable.
          image: '/assets/images/school_charity/school-charity-1.jpeg',
          isFeatured: true,
        },
      ],
    };
    return news[currentLang as keyof typeof news];
  }

  openNewsDetail(newsItem: NewsItem) {
    this.selectedNews = newsItem;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';

    // Add keyboard event listener for Escape key
    document.addEventListener('keydown', this.handleEscapeKey);
  }

  closeNewsDetail() {
    this.selectedNews = null;
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';

    // Remove keyboard event listener
    document.removeEventListener('keydown', this.handleEscapeKey);
  }

  private handleEscapeKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.selectedNews) {
      this.closeNewsDetail();
    }
  };

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByNews(index: number, newsItem: NewsItem): number {
    return newsItem.id;
  }
}
