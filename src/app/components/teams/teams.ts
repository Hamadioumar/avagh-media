import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  department: string;
  gender: 'male' | 'female';
  isFeatured: boolean;
}

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="teams" class="teams" role="region" [attr.aria-labelledby]="'teams-title'">
      <!-- Background Elements -->
      <div class="teams-background" aria-hidden="true">
        <div class="gradient-mesh"></div>
        <div class="floating-elements">
          <div class="floating-element" *ngFor="let element of floatingElements; trackBy: trackByElement"></div>
        </div>
      </div>
      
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
              role="listitem">
              
              <div class="member-card">
                <div class="member-icon-container">
                  <div class="member-icon" [attr.data-gender]="member.gender">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'male'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'female'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      <circle cx="12" cy="7" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                  <div class="member-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                </div>
                
                <div class="member-content">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                  <p class="member-department">{{ member.department }}</p>
                </div>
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
              [attr.data-aos-delay]="i * 150">
              
              <div class="member-card">
                <div class="member-icon-container">
                  <div class="member-icon" [attr.data-gender]="member.gender">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'male'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'female'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      <circle cx="12" cy="7" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
                
                <div class="member-content">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                </div>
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
              [attr.data-aos-delay]="i * 150">
              
              <div class="member-card">
                <div class="member-icon-container">
                  <div class="member-icon" [attr.data-gender]="member.gender">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'male'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'female'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      <circle cx="12" cy="7" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
                
                <div class="member-content">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                </div>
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
              [attr.data-aos-delay]="i * 150">
              
              <div class="member-card">
                <div class="member-icon-container">
                  <div class="member-icon" [attr.data-gender]="member.gender">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'male'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'female'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      <circle cx="12" cy="7" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
                
                <div class="member-content">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                </div>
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
              [attr.data-aos-delay]="i * 150">
              
              <div class="member-card">
                <div class="member-icon-container">
                  <div class="member-icon" [attr.data-gender]="member.gender">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'male'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                    </svg>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" *ngIf="member.gender === 'female'">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                      <circle cx="12" cy="7" r="1" fill="currentColor"/>
                    </svg>
                  </div>
                </div>
                
                <div class="member-content">
                  <h3 class="member-name">{{ member.name }}</h3>
                  <p class="member-position">{{ member.position }}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
        
        <!-- Join Team CTA -->
        <div class="join-team-cta" [attr.data-aos]="'fade-up'" [attr.data-aos-delay]="'600'">
          <div class="cta-content">
            <h3 class="cta-title">{{ getCtaTitle() }}</h3>
            <p class="cta-description">{{ getCtaDescription() }}</p>
            
            <!-- Team Stats -->
            <div class="team-stats">
              <div class="stat-item" *ngFor="let stat of getTeamStats(); trackBy: trackByStat">
                <span class="stat-number">{{ stat.number }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
            
            <!-- CTA Actions -->
            <div class="cta-actions">
              <button 
                class="join-btn primary"
                type="button"
                (click)="scrollToContact()"
                [attr.aria-label]="getJoinButtonLabel()">
                <span>{{ getJoinButtonText() }}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </button>
              
              <button 
                class="learn-more-btn"
                type="button"
                (click)="scrollToAbout()"
                [attr.aria-label]="getLearnMoreLabel()">
                <span>{{ getLearnMoreText() }}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./teams.scss']
})
export class TeamsComponent implements OnInit {
  floatingElements = Array(4).fill(0).map((_, i) => ({ id: i }));
  
  constructor(private languageService: LanguageService) {}

  ngOnInit() {
    // Initialize component
  }
getOurTeamsText(): string {
  const currentLang = this.languageService.getCurrentLanguage();
  const texts = {
    ar: 'فرقنا',
    en: 'Our Teams',
    fr: 'Nos équipes'
  };
  return texts[currentLang as keyof typeof texts];
}

  getLeadershipTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const leadership = {
      ar: [
        {
          id: 1,
          name: 'هانيفي دهاه',
          position: 'المدير التنفيذي',
          department: 'القيادة التنفيذية',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 2,
          name: 'عزيزة حسنة',
          position: 'مدير العمليات',
          department: 'القيادة التنفيذية',
          gender: 'female' as const,
          isFeatured: true
        },
        {
          id: 3,
          name: 'تيجاني محمد فال',
          position: 'المدير المالي',
          department: 'القيادة التنفيذية',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 4,
          name: 'ابتسام محمد',
          position: 'مساعد تنفيذي / مدير المكتب',
          department: 'القيادة التنفيذية',
          gender: 'female' as const,
          isFeatured: true
        }
      ],
      en: [
        {
          id: 1,
          name: 'Hanevy Dahah',
          position: 'Chief Executive Officer',
          department: 'Executive Leadership',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 2,
          name: 'Aziza Hassana',
          position: 'Chief Operations Officer',
          department: 'Executive Leadership',
          gender: 'female' as const,
          isFeatured: true
        },
        {
          id: 3,
          name: 'Tijani Mohamed Vall',
          position: 'Chief Financial Officer',
          department: 'Executive Leadership',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 4,
          name: 'Ibtissam Mohamed',
          position: 'Executive Assistant / Office Manager',
          department: 'Executive Leadership',
          gender: 'female' as const,
          isFeatured: true
        }
      ],
      fr: [
        {
          id: 1,
          name: 'Hanevy Dahah',
          position: 'Directeur Général',
          department: 'Direction Exécutive',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 2,
          name: 'Aziza Hassana',
          position: 'Directrice des Opérations',
          department: 'Direction Exécutive',
          gender: 'female' as const,
          isFeatured: true
        },
        {
          id: 3,
          name: 'Tijani Mohamed Vall',
          position: 'Directeur Financier',
          department: 'Direction Exécutive',
          gender: 'male' as const,
          isFeatured: true
        },
        {
          id: 4,
          name: 'Ibtissam Mohamed',
          position: 'Assistant Exécutif / Gestionnaire de Bureau',
          department: 'Direction Exécutive',
          gender: 'female' as const,
          isFeatured: true
        }
      ]
    };
    return leadership[currentLang as keyof typeof leadership];
  }

  getEditorialTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const editorial = {
      ar: [
        {
          id: 5,
          name: 'محمدي موسى',
          position: 'مدير المحتوى / مدير التحرير',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 6,
          name: 'حسين تراد',
          position: 'منتج تلفزيوني / منتج أول',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 7,
          name: 'محمد محمد الشيباني',
          position: 'محرر أخبار',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 8,
          name: 'مايا أغ غالي',
          position: 'قسم اللغة الفرنسية',
          department: 'التحرير والإنتاج',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 9,
          name: 'جبريل',
          position: 'قسم اللغة الفرنسية',
          department: 'التحرير والإنتاج',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 10,
          name: 'نجاح دهاه',
          position: 'قسم اللغة الإنجليزية',
          department: 'التحرير والإنتاج',
          gender: 'female' as const,
          isFeatured: false
        }
      ],
      en: [
        {
          id: 5,
          name: 'Mouhamdi Moussa',
          position: 'Head of Content / Editorial Director',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 6,
          name: 'Houcein Tourad',
          position: 'TV Producer / Senior Producer',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 7,
          name: 'Mohamed Mohamed Cheibani',
          position: 'News Editor',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 8,
          name: 'Maya Ag Ghali',
          position: 'French Language Department',
          department: 'Editorial & Production',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 9,
          name: 'Jibril',
          position: 'French Language Department',
          department: 'Editorial & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 10,
          name: 'Najah Dahah',
          position: 'English Language Department',
          department: 'Editorial & Production',
          gender: 'female' as const,
          isFeatured: false
        }
      ],
      fr: [
        {
          id: 5,
          name: 'Mouhamdi Moussa',
          position: 'Chef du Contenu / Directeur Éditorial',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 6,
          name: 'Houcein Tourad',
          position: 'Producteur TV / Producteur Senior',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 7,
          name: 'Mohamed Mohamed Cheibani',
          position: 'Rédacteur d\'Actualités',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 8,
          name: 'Maya Ag Ghali',
          position: 'Département Langue Française',
          department: 'Édition & Production',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 9,
          name: 'Jibril',
          position: 'Département Langue Française',
          department: 'Édition & Production',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 10,
          name: 'Najah Dahah',
          position: 'Département Langue Anglaise',
          department: 'Édition & Production',
          gender: 'female' as const,
          isFeatured: false
        }
      ]
    };
    return editorial[currentLang as keyof typeof editorial];
  }

  getDesignTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const design = {
      ar: [
        {
          id: 11,
          name: 'مريم المهدي',
          position: 'مسؤول قسم التصميم والإنتاج الفني',
          department: 'التصميم',
          gender: 'female' as const,
          isFeatured: false
        }
      ],
      en: [
        {
          id: 11,
          name: 'Marieme Elmehdi',
          position: 'Head of Design & Artistic Production',
          department: 'Design',
          gender: 'female' as const,
          isFeatured: false
        }
      ],
      fr: [
        {
          id: 11,
          name: 'Marieme Elmehdi',
          position: 'Chef du Design & Production Artistique',
          department: 'Design',
          gender: 'female' as const,
          isFeatured: false
        }
      ]
    };
    return design[currentLang as keyof typeof design];
  }

  getMarketingTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const marketing = {
      ar: [
        {
          id: 12,
          name: 'حنان شيخنا',
          position: 'مدير التسويق والاتصال',
          department: 'التسويق',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 13,
          name: 'مريم تومي',
          position: 'مسؤول العلاقات العامة',
          department: 'التسويق',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 14,
          name: 'أحمد',
          position: 'استراتيجي رقمي / متخصص SEO',
          department: 'التسويق',
          gender: 'male' as const,
          isFeatured: false
        }
      ],
      en: [
        {
          id: 12,
          name: 'Hanan Cheikhne',
          position: 'Marketing & Communications Manager',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 13,
          name: 'Mariem Towmy',
          position: 'Public Relations Officer',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 14,
          name: 'Ahmed',
          position: 'Digital Strategist / SEO Specialist',
          department: 'Marketing',
          gender: 'male' as const,
          isFeatured: false
        }
      ],
      fr: [
        {
          id: 12,
          name: 'Hanan Cheikhne',
          position: 'Directrice Marketing & Communication',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 13,
          name: 'Mariem Towmy',
          position: 'Chargée de Relations Publiques',
          department: 'Marketing',
          gender: 'female' as const,
          isFeatured: false
        },
        {
          id: 14,
          name: 'Ahmed',
          position: 'Stratège Digital / Spécialiste SEO',
          department: 'Marketing',
          gender: 'male' as const,
          isFeatured: false
        }
      ]
    };
    return marketing[currentLang as keyof typeof marketing];
  }

  getTechnicalTeam(): TeamMember[] {
    const currentLang = this.languageService.getCurrentLanguage();
    const technical = {
      ar: [
        {
          id: 15,
          name: 'محمد ولد أحمدو',
          position: 'مسؤول الدعم اللوجستي والإداري',
          department: 'الدعم',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 16,
          name: 'ساتوغي محمد',
          position: 'مسؤول القسم الفني والتقني',
          department: 'التقني',
          gender: 'male' as const,
          isFeatured: false
        }
      ],
      en: [
        {
          id: 15,
          name: 'Mohamed Ould Ahmedou',
          position: 'Logistics & Administrative Support Manager',
          department: 'Support',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 16,
          name: 'Satugué Mohamed',
          position: 'Head of Technical Department',
          department: 'Technical',
          gender: 'male' as const,
          isFeatured: false
        }
      ],
      fr: [
        {
          id: 15,
          name: 'Mohamed Ould Ahmedou',
          position: 'Responsable Support Logistique & Administratif',
          department: 'Support',
          gender: 'male' as const,
          isFeatured: false
        },
        {
          id: 16,
          name: 'Satugué Mohamed',
          position: 'Chef du Département Technique',
          department: 'Technique',
          gender: 'male' as const,
          isFeatured: false
        }
      ]
    };
    return technical[currentLang as keyof typeof technical];
  }

  getTeamStats() {
    const currentLang = this.languageService.getCurrentLanguage();
    const stats = {
      ar: [
        { number: '16+', label: 'خبير محترف' },
        { number: '100+', label: 'مشروع منجز' },
        { number: '95%', label: 'رضا العملاء' }
      ],
      en: [
        { number: '16+', label: 'Professional Experts' },
        { number: '100+', label: 'Projects Completed' },
        { number: '95%', label: 'Client Satisfaction' }
      ],
      fr: [
        { number: '16+', label: 'Experts Professionnels' },
        { number: '100+', label: 'Projets Réalisés' },
        { number: '95%', label: 'Satisfaction Clients' }
      ]
    };
    return stats[currentLang as keyof typeof stats];
  }

  getLeadershipTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'القيادة التنفيذية',
      en: 'Executive Leadership',
      fr: 'Direction Exécutive'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getEditorialTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التحرير والإنتاج الإعلامي',
      en: 'Editorial & Media Production Department',
      fr: 'Département Édition & Production Médiatique'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getDesignTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التصميم والإنتاج الفني',
      en: 'Design & Artistic Production Department',
      fr: 'Département Design & Production Artistique'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getMarketingTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'قسم التسويق والعلاقات العامة',
      en: 'Marketing & Public Relations Department',
      fr: 'Département Marketing & Relations Publiques'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getTechnicalTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'الدعم الفني واللوجستي',
      en: 'Technical & Logistics Support',
      fr: 'Support Technique & Logistique'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaTitle(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const titles = {
      ar: 'انضم إلى فريقنا',
      en: 'Join Our Team',
      fr: 'Rejoignez Notre Équipe'
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const descriptions = {
      ar: 'كن جزءًا من فريقنا المبدع وساهم في صنع محتوى إعلامي مؤثر يلامس قلوب الجمهور.',
      en: 'Be part of our creative team and contribute to making impactful media content that touches audiences.',
      fr: 'Faites partie de notre équipe créative et contribuez à créer un contenu médiatique percutant qui touche le public.'
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getJoinButtonText(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const texts = {
      ar: 'انضم إلينا',
      en: 'Join Us',
      fr: 'Nous Rejoindre'
    };
    return texts[currentLang as keyof typeof texts];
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

  getJoinButtonLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'الانتقال إلى صفحة التوظيف',
      en: 'Go to careers page',
      fr: 'Aller à la page des carrières'
    };
    return labels[currentLang as keyof typeof labels];
  }

  getLearnMoreLabel(): string {
    const currentLang = this.languageService.getCurrentLanguage();
    const labels = {
      ar: 'معرفة المزيد عن الفريق',
      en: 'Learn more about our team',
      fr: 'En savoir plus sur notre équipe'
    };
    return labels[currentLang as keyof typeof labels];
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

  scrollToAbout() {
    const element = document.getElementById('about');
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

  trackByElement(index: number, element: any): number {
    return element.id;
  }

  trackByMember(index: number, member: TeamMember): number {
    return member.id;
  }

  trackByStat(index: number, stat: any): string {
    return stat.label;
  }
}