import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';
import { scrollToSection } from '../../services/motion';
import { DEPARTMENTS, TEAM } from '../../data/team.data';
import { Department, TeamMember } from '../../models/team';

interface DepartmentGroup {
  dept: Department;
  members: TeamMember[];
}

/**
 * Team section (client remark 5): the company structure, each member with a name,
 * a role and a small rounded photo.
 *
 * The four near-identical template blocks are now one loop over DEPARTMENTS, and
 * the four getters that each returned {ar,en,fr} arrays are one TEAM constant --
 * see team.data.ts for why that mattered (a member had gone missing from the
 * French list entirely).
 */
@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="teams" class="teams" role="region" [attr.aria-labelledby]="'teams-title'">
      <div class="container">
        <header class="section-header" [attr.data-aos]="'fade-up'">
          <h2 id="teams-title" class="section-title">{{ getOurTeamsText() }}</h2>
          <p class="section-subtitle">{{ translate('team.orgStructure') }}</p>
        </header>

        <!--
          One block per department, in DEPARTMENTS order, so the section reads as
          levels of a single organisation rather than four unrelated grids.
        -->
        <div
          class="department-section"
          *ngFor="let group of groups; trackBy: trackByGroup"
          [class.leadership-section]="group.dept.id === 'leadership'"
          [attr.data-aos]="'fade-up'"
        >
          <h3 class="department-title">{{ lang.t(group.dept.title) }}</h3>

          <div
            class="team-grid"
            [class.leadership-grid]="group.dept.id === 'leadership'"
            role="list"
          >
            <article
              class="team-member"
              [class.featured]="group.dept.id === 'leadership'"
              *ngFor="let member of group.members; trackBy: trackByMember; index as i"
              [attr.data-aos]="'fade-up'"
              [attr.data-aos-delay]="i * 120"
              role="listitem"
            >
              <div class="member-card">
                <!--
                  The container must NOT clip: .member-badge is positioned outside
                  its bounds. The circle that clips is .member-avatar inside it.
                -->
                <div class="member-image-container">
                  <div class="member-avatar">
                    <img
                      *ngIf="hasPhoto(member)"
                      [src]="photoPath(member)"
                      [alt]="member.name"
                      class="member-image"
                      width="150"
                      height="150"
                      loading="lazy"
                      decoding="async"
                      (error)="onPhotoError(member)"
                    />
                    <!--
                      Initials fallback. The old code swapped in
                      /assets/images/team/placeholder.jpg, which does not exist, so
                      a broken image was replaced by another broken image. Drawn in
                      CSS, so there is no placeholder file to ship. aria-hidden
                      because .member-name already carries the accessible name.
                    -->
                    <span
                      *ngIf="!hasPhoto(member)"
                      class="member-initials"
                      aria-hidden="true"
                      >{{ initials(member.name) }}</span
                    >
                  </div>

                  <div
                    class="member-badge"
                    *ngIf="group.dept.id === 'leadership'"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path
                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      />
                    </svg>
                  </div>
                </div>

                <div class="member-info">
                  <h4 class="member-name">{{ member.name }}</h4>
                  <p class="member-position">{{ lang.t(member.position) }}</p>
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
                (click)="goTo('contact')"
                [attr.aria-label]="getJoinButtonLabel()"
              >
                <span>{{ getJoinButtonText() }}</span>
              </button>

              <button
                class="learn-more-btn"
                type="button"
                (click)="goTo('about')"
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
export class TeamsComponent {
  readonly lang = inject(LanguageService);

  /**
   * Grouped once at construction. The previous code rebuilt per-language arrays
   * on every change-detection tick. Departments with no members are dropped, so
   * an empty heading can never render.
   */
  readonly groups: readonly DepartmentGroup[] = DEPARTMENTS.map((dept) => ({
    dept,
    members: TEAM.filter((m) => m.department === dept.id),
  })).filter((g) => g.members.length > 0);

  /**
   * Ids whose photo failed to load. A plain Set is fine under default change
   * detection; if this component is ever switched to OnPush, make it a signal.
   */
  private readonly brokenPhotos = new Set<number>();

  photoPath(member: TeamMember): string {
    if (member.photo) return member.photo;
    const slug = member.name
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9\-]/g, '');
    return `/assets/images/team/${slug}.jpg`;
  }

  hasPhoto(member: TeamMember): boolean {
    return !this.brokenPhotos.has(member.id);
  }

  onPhotoError(member: TeamMember): void {
    this.brokenPhotos.add(member.id);
  }

  /** First letters of the first two words, e.g. "Hanevy Dahah" -> "HD". */
  initials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] ?? '')
      .join('')
      .toUpperCase();
  }

  getOurTeamsText(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const texts = {
      ar: 'فرقنا',
      en: 'Our Teams',
      fr: 'Nos équipes',
    };
    return texts[currentLang as keyof typeof texts];
  }

  translate(key: string): string {
    return this.lang.translate(key);
  }

  getTeamStats() {
    const currentLang = this.lang.getCurrentLanguage();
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

  getCtaTitle(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const titles = {
      ar: 'انضم إلى فريقنا',
      en: 'Join Our Team',
      fr: 'Rejoignez Notre Équipe',
    };
    return titles[currentLang as keyof typeof titles];
  }

  getCtaDescription(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const descriptions = {
      ar: 'كن جزءًا من فريقنا المبدع وساهم في صنع محتوى إعلامي مؤثر يلامس قلوب الجمهور.',
      en: 'Be part of our creative team and contribute to making impactful media content that touches audiences.',
      fr: 'Faites partie de notre équipe créative et contribuez à créer un contenu médiatique percutant qui touche le public.',
    };
    return descriptions[currentLang as keyof typeof descriptions];
  }

  getJoinButtonText(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const texts = {
      ar: 'انضم إلينا',
      en: 'Join Us',
      fr: 'Nous Rejoindre',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getLearnMoreText(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const texts = {
      ar: 'اعرف المزيد',
      en: 'Learn More',
      fr: 'En savoir plus',
    };
    return texts[currentLang as keyof typeof texts];
  }

  getJoinButtonLabel(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const labels = {
      ar: 'الانتقال إلى صفحة التوظيف',
      en: 'Go to careers page',
      fr: 'Aller à la page des carrières',
    };
    return labels[currentLang as keyof typeof labels];
  }

  getLearnMoreLabel(): string {
    const currentLang = this.lang.getCurrentLanguage();
    const labels = {
      ar: 'معرفة المزيد عن الفريق',
      en: 'Learn more about our team',
      fr: 'En savoir plus sur notre équipe',
    };
    return labels[currentLang as keyof typeof labels];
  }

  // NOTE: scrollToContact() and scrollToAbout() lived here. Both hardcoded an
  // 80px header offset and duplicated the same six lines; goTo() delegates to the
  // shared helper, which measures the real header height and honours
  // prefers-reduced-motion.
  goTo(sectionId: string): void {
    scrollToSection(sectionId);
  }

  trackByGroup(_: number, group: DepartmentGroup): string {
    return group.dept.id;
  }

  trackByMember(_: number, member: TeamMember): number {
    return member.id;
  }

  trackByStat(_: number, stat: any): string {
    return stat.label;
  }
}
