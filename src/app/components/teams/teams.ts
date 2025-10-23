import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { MatIconModule, MatIcon } from '@angular/material/icon';
interface TeamMember {
  id: number;
  name: string;
  position: string;
  department: string;
  gender: 'male' | 'female';
  isFeatured: boolean;
  image?: string;
  socials?: Array<{ icon: string; url: string }>;
  bio?: string;
  skills?: string[];
}

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, MatIcon],
  template: `
    <section id="teams" class="teams" role="region" [attr.aria-labelledby]="'teams-title'">
      <div class="container">
        <header class="section-header" [attr.data-aos]="'fade-up'">
          <h2 id="teams-title" class="section-title">{{ getOurTeamsText() }}</h2>
        </header>

        <!-- Leadership Section -->
        <div class="leadership-section" [attr.data-aos]="'fade-up'">
          <h3 class="department-title">{{ getLeadershipTitle() }}</h3>
          <div class="team-grid leadership-grid">
            <article
              class="team-member featured"
              *ngFor="let member of getLeadershipTeam(); trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 200"
              role="listitem"
            >
              <div class="member-image-container">
                <ng-container
                  *ngIf="!getImagePath(member.name).includes('female'); else femaleIcon"
                >
                  <img
                    [src]="getImagePath(member.name)"
                    [alt]="member.name"
                    class="member-image"
                    (error)="fallbackImage($event)"
                  />
                </ng-container>
                <ng-template #femaleIcon>
                  <mat-icon class="member-icon female-icon">female</mat-icon>
                </ng-template>

                <div class="member-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
              </div>

              <div class="member-info">
                <h3 class="member-name">{{ member.name }}</h3>
                <p class="member-position">{{ member.position }}</p>
                <p class="member-department">{{ member.department }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- Editorial & Production Section -->
        <div class="department-section" [attr.data-aos]="'fade-up'">
          <h3 class="department-title">{{ getEditorialTitle() }}</h3>
          <div class="team-grid">
            <article
              class="team-member"
              *ngFor="let member of getEditorialTeam(); trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 150"
            >
              <div class="member-image-container">
                <ng-container
                  *ngIf="!getImagePath(member.name).includes('female'); else femaleIcon"
                >
                  <img
                    [src]="getImagePath(member.name)"
                    [alt]="member.name"
                    class="member-image"
                    (error)="fallbackImage($event)"
                  />
                </ng-container>
                <ng-template #femaleIcon>
                  <mat-icon class="member-icon female-icon">female</mat-icon>
                </ng-template>
              </div>

              <div class="member-info">
                <h3 class="member-name">{{ member.name }}</h3>
                <p class="member-position">{{ member.position }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- Design & Production Section -->
        <div class="department-section" [attr.data-aos]="'fade-up'">
          <h3 class="department-title">{{ getDesignTitle() }}</h3>
          <div class="team-grid">
            <article
              class="team-member"
              *ngFor="let member of getDesignTeam(); trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 150"
            >
              <div class="member-image-container">
                <ng-container
                  *ngIf="!getImagePath(member.name).includes('female'); else femaleIcon"
                >
                  <img
                    [src]="getImagePath(member.name)"
                    [alt]="member.name"
                    class="member-image"
                    (error)="fallbackImage($event)"
                  />
                </ng-container>
                <ng-template #femaleIcon>
                  <mat-icon class="member-icon female-icon">female</mat-icon>
                </ng-template>
              </div>

              <div class="member-info">
                <h3 class="member-name">{{ member.name }}</h3>
                <p class="member-position">{{ member.position }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- Marketing & PR Section -->
        <div class="department-section" [attr.data-aos]="'fade-up'">
          <h3 class="department-title">{{ getMarketingTitle() }}</h3>
          <div class="team-grid">
            <article
              class="team-member"
              *ngFor="let member of getMarketingTeam(); trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 150"
            >
              <div class="member-image-container">
                <ng-container
                  *ngIf="!getImagePath(member.name).includes('female'); else femaleIcon"
                >
                  <img
                    [src]="getImagePath(member.name)"
                    [alt]="member.name"
                    class="member-image"
                    (error)="fallbackImage($event)"
                  />
                </ng-container>
                <ng-template #femaleIcon>
                  <mat-icon class="member-icon female-icon">female</mat-icon>
                </ng-template>
              </div>

              <div class="member-info">
                <h3 class="member-name">{{ member.name }}</h3>
                <p class="member-position">{{ member.position }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- Technical & Support Section -->
        <div class="department-section" [attr.data-aos]="'fade-up'">
          <h3 class="department-title">{{ getTechnicalTitle() }}</h3>
          <div class="team-grid">
            <article
              class="team-member"
              *ngFor="let member of getTechnicalTeam(); trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 150"
            >
              <div class="member-image-container">
                <ng-container
                  *ngIf="!getImagePath(member.name).includes('female'); else femaleIcon"
                >
                  <img
                    [src]="getImagePath(member.name)"
                    [alt]="member.name"
                    class="member-image"
                    (error)="fallbackImage($event)"
                  />
                </ng-container>
                <ng-template #femaleIcon>
                  <mat-icon class="member-icon female-icon">female</mat-icon>
                </ng-template>
              </div>

              <div class="member-info">
                <h3 class="member-name">{{ member.name }}</h3>
                <p class="member-position">{{ member.position }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- Join Team CTA -->
        <div class="join-team-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <div class="cta-content">
            <h3 class="cta-title">{{ getCtaTitle() }}</h3>
            <p class="cta-description">{{ getCtaDescription() }}</p>

            <div class="team-stats">
              <div class="stat-item" *ngFor="let stat of getTeamStats(); trackBy: trackByStat">
                <span class="stat-number">{{ stat.number }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>

            <div class="cta-actions">
              <button
                class="join-btn primary"
                type="button"
                (click)="scrollToContact()"
                [attr.aria-label]="getJoinButtonLabel()"
              >
                <span>{{ getJoinButtonText() }}</span>
              </button>

              <button
                class="learn-more-btn"
                type="button"
                (click)="scrollToAbout()"
                [attr.aria-label]="getLearnMoreLabel()"
              >
                <span>{{ getLearnMoreText() }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./teams.scss'],
})
export class TeamsComponent implements OnInit {
  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    // Initialize component
  }

  /**
   * Generates image path based on team member name
   * Converts name to filename format (e.g., "Hanevy Dahah" -> "hanevy-dahah.jpg")
   */

  getImagePath(name: string): string {
    const formattedName = name.trim().toLowerCase();

    // ✅ Special case for Marieme Elmehdi
    if (formattedName === 'marieme elmehdi') {
      return 'female'; // Material icon name
    }

    const filename = formattedName.replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');

    return `/assets/images/team/${filename}.jpg`;
  }

  fallbackImage(event: any) {
    event.target.src = '/assets/images/team/placeholder.jpg';
    event.target.classList.add('image-error');
  }

  getOurTeamsText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'فرقنا',
      en: 'Our Teams',
      fr: 'Nos équipes',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getLeadershipTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const leadership = {
      ar: [
        {
          id: 1,
          name: 'Hanevy Dahah',
          position: 'المدير التنفيذي',
          department: 'القيادة التنفيذية',
          gender: 'male' as const,
          isFeatured: true,
        },
        {
          id: 2,
          name: 'Aziza Hassana',
          position: 'مدير العمليات',
          department: 'القيادة التنفيذية',
          gender: 'female' as const,
          isFeatured: true,
        },
        // {
        //   id: 3,
        //   name: 'Tijani Mohamed Vall',
        //   position: 'المدير المالي',
        //   department: 'القيادة التنفيذية',
        //   gender: 'male' as const,
        //   isFeatured: true,
        // },
        {
          id: 4,
          name: 'Ibtissam Mohamed',
          position: 'مساعد تنفيذي / مدير المكتب',
          department: 'القيادة التنفيذية',
          gender: 'female' as const,
          isFeatured: true,
        },
      ],
      en: [
        {
          id: 1,
          name: 'Hanevy Dahah',
          position: 'Chief Executive Officer',
          department: 'Executive Leadership',
          gender: 'male' as const,
          isFeatured: true,
        },
        {
          id: 2,
          name: 'Aziza Hassana',
          position: 'Chief Operations Officer',
          department: 'Executive Leadership',
          gender: 'female' as const,
          isFeatured: true,
        },
        // {
        //   id: 3,
        //   name: 'Tijani Mohamed Vall',
        //   position: 'Chief Financial Officer',
        //   department: 'Executive Leadership',
        //   gender: 'male' as const,
        //   isFeatured: true,
        // },
        {
          id: 4,
          name: 'Ibtissam Mohamed',
          position: 'Executive Assistant / Office Manager',
          department: 'Executive Leadership',
          gender: 'female' as const,
          isFeatured: true,
        },
      ],
      fr: [
        {
          id: 1,
          name: 'Hanevy Dahah',
          position: 'Directeur Général',
          department: 'Direction Exécutive',
          gender: 'male' as const,
          isFeatured: true,
        },
        {
          id: 2,
          name: 'Aziza Hassana',
          position: 'Directrice des Opérations',
          department: 'Direction Exécutive',
          gender: 'female' as const,
          isFeatured: true,
        },
        // {
        //   id: 3,
        //   name: 'Tijani Mohamed Vall',
        //   position: 'Directeur Financier',
        //   department: 'Direction Exécutive',
        //   gender: 'male' as const,
        //   isFeatured: true,
        // },
        {
          id: 4,
          name: 'Ibtissam Mohamed',
          position: 'Assistant Exécutif / Gestionnaire de Bureau',
          department: 'Direction Exécutive',
          gender: 'female' as const,
          isFeatured: true,
        },
      ],
    };
    return leadership[currentLang as keyof typeof leadership];
  }

  getEditorialTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const editorial = {
      ar: [
        {
          id: 5,
          name: 'Mouhamdi Moussa',
          position: 'مدير المحتوى / مدير التحرير',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 6,
          name: 'Houcein Tourad',
          position: 'منتج تلفزيوني / منتج أول',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 7,
          name: 'Mohamed Mohamed Cheibani',
          position: 'محرر أخبار',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false,
        },
        // {
        //   id: 8,
        //   name: 'Maya Ag Ghali',
        //   position: 'قسم اللغة الفرنسية',
        //   department: 'التحرير والإنتاج',
        //   gender: 'female' as const,
        //   isFeatured: false,
        // },
        {
          id: 9,
          name: 'Jibril',
          position: 'قسم اللغة الفرنسية',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 10,
          name: 'Najah Dahah',
          position: 'قسم اللغة الإنجليزية',
          department: 'التحرير والإنتاج',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
      en: [
        {
          id: 5,
          name: 'Mouhamdi Moussa',
          position: 'Head of Content / Editorial Director',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 6,
          name: 'Houcein Tourad',
          position: 'TV Producer / Senior Producer',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 7,
          name: 'Mohamed Mohamed Cheibani',
          position: 'News Editor',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        // {
        //   id: 8,
        //   name: 'Maya Ag Ghali',
        //   position: 'French Language Department',
        //   department: 'Editorial & Production',
        //   gender: 'female' as const,
        //   isFeatured: false,
        // },
        {
          id: 9,
          name: 'Jibril',
          position: 'French Language Department',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 10,
          name: 'Najah Dahah',
          position: 'English Language Department',
          department: 'Editorial & Production',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
      fr: [
        {
          id: 5,
          name: 'Mouhamdi Moussa',
          position: 'Chef du Contenu / Directeur Éditorial',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 6,
          name: 'Houcein Tourad',
          position: 'Producteur TV / Producteur Senior',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 7,
          name: 'Mohamed Mohamed Cheibani',
          position: "Rédacteur d'Actualités",
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        // {
        //   id: 8,
        //   name: 'Maya Ag Ghali',
        //   position: 'Département Langue Française',
        //   department: 'Édition & Production',
        //   gender: 'female' as const,
        //   isFeatured: false,
        // },
        {
          id: 9,
          name: 'Jibril',
          position: 'Département Langue Française',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 10,
          name: 'Najah Dahah',
          position: 'Département Langue Anglaise',
          department: 'Édition & Production',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
    };
    return editorial[currentLang as keyof typeof editorial];
  }

  getDesignTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const design = {
      ar: [
        {
          id: 11,
          name: 'Marieme Elmehdi',
          position: 'مسؤول قسم التصميم والإنتاج الفني',
          department: 'التصميم',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
      en: [
        {
          id: 11,
          name: 'Marieme Elmehdi',
          position: 'Head of Design & Artistic Production',
          department: 'Design',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
      fr: [
        {
          id: 11,
          name: 'Marieme Elmehdi',
          position: 'Chef du Design & Production Artistique',
          department: 'Design',
          gender: 'female' as const,
          isFeatured: false,
        },
      ],
    };
    return design[currentLang as keyof typeof design];
  }

  getMarketingTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const marketing = {
      ar: [
        {
          id: 12,
          name: 'Hanan Cheikhne',
          position: 'مدير التسويق والاتصال',
          department: 'التسويق',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 13,
          name: 'Mariem Towmy',
          position: 'مسؤول العلاقات العامة',
          department: 'التسويق',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 14,
          name: 'Ahmed',
          position: 'استراتيجي رقمي / متخصص SEO',
          department: 'التسويق',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
      en: [
        {
          id: 12,
          name: 'Hanan Cheikhne',
          position: 'Marketing & Communications Manager',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 13,
          name: 'Mariem Towmy',
          position: 'Public Relations Officer',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 14,
          name: 'Ahmed',
          position: 'Digital Strategist / SEO Specialist',
          department: 'Marketing',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
      fr: [
        {
          id: 12,
          name: 'Hanan Cheikhne',
          position: 'Directrice Marketing & Communication',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 13,
          name: 'Mariem Towmy',
          position: 'Chargée de Relations Publiques',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false,
        },
        {
          id: 14,
          name: 'Ahmed',
          position: 'Stratège Digital / Spécialiste SEO',
          department: 'Marketing',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
    };
    return marketing[currentLang as keyof typeof marketing];
  }

  getTechnicalTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const technical = {
      ar: [
        {
          id: 15,
          name: 'Mohamed Ould Ahmedou',
          position: 'مسؤول الدعم اللوجستي والإداري',
          department: 'الدعم',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 16,
          name: 'Satugue Mohamed',
          position: 'مسؤول القسم الفني والتقني',
          department: 'التقني',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
      en: [
        {
          id: 15,
          name: 'Mohamed Ould Ahmedou',
          position: 'Logistics & Administrative Support Manager',
          department: 'Support',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 16,
          name: 'Satugue Mohamed',
          position: 'Head of Technical Department',
          department: 'Technical',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
      fr: [
        {
          id: 15,
          name: 'Mohamed Ould Ahmedou',
          position: 'Responsable Support Logistique & Administratif',
          department: 'Support',
          gender: 'male' as const,
          isFeatured: false,
        },
        {
          id: 16,
          name: 'Satugue Mohamed',
          position: 'Chef du Département Technique',
          department: 'Technique',
          gender: 'male' as const,
          isFeatured: false,
        },
      ],
    };
    return technical[currentLang as keyof typeof technical];
  }

  getTeamStats() {
    const currentLang = this.languageService.getCurrentLanguage();
    const stats = {
      ar: [
        { number: '14+', label: 'خبير محترف' },
        { number: '100+', label: 'مشروع منجز' },
        { number: '95%', label: 'رضا العملاء' },
      ],
      en: [
        { number: '14+', label: 'Professional Experts' },
        { number: '100+', label: 'Projects Completed' },
        { number: '95%', label: 'Client Satisfaction' },
      ],
      fr: [
        { number: '14+', label: 'Experts Professionnels' },
        { number: '100+', label: 'Projets Réalisés' },
        { number: '95%', label: 'Satisfaction Clients' },
      ],
    };
    return stats[currentLang as keyof typeof stats];
  }

  getLeadershipTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'القيادة التنفيذية',
      en: 'Executive Leadership',
      fr: 'Direction Exécutive',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getEditorialTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التحرير والإنتاج الإعلامي',
      en: 'Editorial & Media Production Department',
      fr: 'Département Édition & Production Médiatique',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getDesignTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التصميم والإنتاج الفني',
      en: 'Design & Artistic Production Department',
      fr: 'Département Design & Production Artistique',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getMarketingTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التسويق والعلاقات العامة',
      en: 'Marketing & Public Relations Department',
      fr: 'Département Marketing & Relations Publiques',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getTechnicalTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'الدعم الفني واللوجستي',
      en: 'Technical & Logistics Support',
      fr: 'Support Technique & Logistique',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'انضم إلى فريقنا',
      en: 'Join Our Team',
      fr: 'Rejoignez Notre Équipe',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'كن جزءًا من فريقنا المبدع وساهم في صنع محتوى إعلامي مؤثر يلامس قلوب الجمهور.',
      en: 'Be part of our creative team and contribute to making impactful media content that touches audiences.',
      fr: 'Faites partie de notre équipe créative et contribuez à créer un contenu médiatique percutant qui touche le public.',
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getJoinButtonText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'انضم إلينا',
      en: 'Join Us',
      fr: 'Nous Rejoindre',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getLearnMoreText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'اعرف المزيد',
      en: 'Learn More',
      fr: 'En savoir plus',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getJoinButtonLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'الانتقال إلى صفحة التوظيف',
      en: 'Go to careers page',
      fr: 'Aller à la page des carrières',
    };
    return labels[currentLang as keyof typeof labels];
  }

  getLearnMoreLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'معرفة المزيد عن الفريق',
      en: 'Learn more about our team',
      fr: 'En savoir plus sur notre équipe',
    };
    return labels[currentLang as keyof typeof labels];
  }

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  }

  scrollToAbout() {
    const element = document.getElementById('about');
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({ top: elementPosition, behavior: 'smooth' });
    }
  }

  trackByMember(index: number, member: TeamMember): number {
    return member.id;
  }

  trackByStat(index: number, stat: any): string {
    return stat.label;
  }
}
