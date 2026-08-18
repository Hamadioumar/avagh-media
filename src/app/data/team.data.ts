import { Department, TeamMember } from '../models/team';

/**
 * Team content.
 *
 * WHY THIS FILE EXISTS
 * This data used to live in four getters, each returning `{ ar: [...], en: [...],
 * fr: [...] }` — so every person was written out three times, ~390 lines in total.
 * That is not just verbose, it drifted: Mohamed Mohamed Cheibani was present in the
 * Arabic and English arrays but missing from the French one, so French visitors
 * simply did not see him. Writing each person once makes that class of bug
 * impossible, which is what "standardize job titles in all three language
 * versions" (remarks doc item 15) requires.
 *
 * ROSTER AS OF THE THIRD REMARKS DOCUMENT (item 15)
 * Removed: Mariem Towmy, Aziza Hassana, Mouhamdi Moussa, Mohamed Mohamed Cheibani.
 * Renamed: Satugue Mohamed -> Mohamed Satigui; Ahmed -> Ahmed El Heiba Sidi Babe.
 * Retitled: Houcein Tourad -> Editorial director (the title Mouhamdi Moussa held).
 * Added: six people, listed under their departments below.
 *
 * The result is exactly 14 people, which is why the team counter reads a plain
 * "14" rather than the old unverified "14+".
 *
 * ⚠ TRANSLATIONS TO CONFIRM
 * The remarks document gave the new job titles in English only. The Arabic and
 * French below are direct translations, not titles the client wrote — each is
 * marked `TODO: confirm translation`. Please have them checked before publication.
 *
 * PHOTOS
 * Derived from the name: `/assets/images/team/<slug>.jpg`, unless `photo` overrides
 * it. The six new members have no file yet and fall back to a CSS initials tile in
 * the same frame, so the grid stays uniform. Drop a correctly-named file in and it
 * appears — no code change.
 */

export const DEPARTMENTS: readonly Department[] = [
  {
    id: 'leadership',
    title: {
      ar: 'القيادة التنفيذية',
      en: 'Executive Leadership',
      fr: 'Direction Exécutive',
    },
  },
  {
    id: 'editorial',
    title: {
      ar: 'قسم التحرير والإنتاج الإعلامي',
      en: 'Editorial & Media Production Department',
      fr: 'Département Édition & Production Médiatique',
    },
  },
  {
    id: 'marketing',
    title: {
      ar: 'قسم التسويق والعلاقات العامة',
      en: 'Marketing & Public Relations Department',
      fr: 'Département Marketing & Relations Publiques',
    },
  },
  {
    id: 'technical',
    // Note: the old data had two department strings here, 'Support' and
    // 'Technical', that already shared this single heading. Merged into one.
    title: {
      ar: 'الدعم الفني واللوجستي',
      en: 'Technical & Logistics Support',
      fr: 'Support Technique & Logistique',
    },
  },
];

export const TEAM: readonly TeamMember[] = [
  // ── Executive leadership ───────────────────────────────────────────────────
  {
    id: 1,
    name: 'Hanevy Dahah',
    department: 'leadership',
    isFeatured: true,
    position: {
      ar: 'المدير التنفيذي',
      en: 'Chief Executive Officer',
      fr: 'Directeur Général',
    },
  },
  // Aziza Hassana (Chief Operations Officer) removed per item 15.
  //
  // NOTE: she is still quoted by name in the news article (news.ts) and in the
  // School Charity campaign description (campaigns.data.ts). Those are dated,
  // published items and she did say it, so the quotes were left in place —
  // removing someone from the team page does not unpublish their past statement.
  // Tell me if the quotes should be attributed differently or dropped.
  //
  // Tijani Mohamed Vall (Chief Financial Officer) was already commented out
  // before this round; left as-is.
  {
    id: 4,
    name: 'Ibtissam Mohamed',
    department: 'leadership',
    isFeatured: true,
    position: {
      ar: 'مساعد تنفيذي / مدير المكتب',
      en: 'Executive Assistant / Office Manager',
      fr: 'Assistant Exécutif / Gestionnaire de Bureau',
    },
  },

  // ── Editorial & media production ───────────────────────────────────────────
  // Mouhamdi Moussa (Head of Content / Editorial Director) removed per item 15;
  // Houcein Tourad now carries the Editorial director title.
  {
    id: 6,
    name: 'Houcein Tourad',
    department: 'editorial',
    position: {
      ar: 'مدير التحرير',
      en: 'Editorial director',
      fr: 'Directeur éditorial',
    },
  },
  // Mohamed Mohamed Cheibani (News Editor) removed per item 15.
  {
    id: 9,
    name: 'Jibril',
    department: 'editorial',
    position: {
      ar: 'قسم اللغة الفرنسية',
      en: 'French Language Department',
      fr: 'Département Langue Française',
    },
  },
  {
    id: 10,
    name: 'Najah Dahah',
    department: 'editorial',
    position: {
      ar: 'قسم اللغة الإنجليزية',
      en: 'English Language Department',
      fr: 'Département Langue Anglaise',
    },
  },
  {
    // ⚠ Selma's title spans two departments ("Journalist & Marketing
    // specialist"). Filed under editorial because the title leads with
    // Journalist. TODO: confirm which department she belongs to.
    id: 17,
    name: 'Selma Oumar Fall',
    department: 'editorial',
    position: {
      // TODO: confirm translation
      ar: 'صحفية ومتخصصة في التسويق',
      en: 'Journalist & Marketing specialist',
      fr: 'Journaliste & spécialiste marketing',
    },
  },
  {
    id: 18,
    name: 'Abdelwedoud Dahamane',
    department: 'editorial',
    position: {
      // TODO: confirm translation
      ar: 'صحفي',
      en: 'Journalist',
      fr: 'Journaliste',
    },
  },
  {
    id: 19,
    name: 'Ahmed Yehdhih',
    department: 'editorial',
    position: {
      // TODO: confirm translation
      ar: 'صحفي',
      en: 'Journalist',
      fr: 'Journaliste',
    },
  },
  {
    id: 20,
    name: 'Mohamed Leghdhaf',
    department: 'editorial',
    position: {
      // TODO: confirm translation
      ar: 'صحفي',
      en: 'Journalist',
      fr: 'Journaliste',
    },
  },
  {
    id: 21,
    name: 'Mariem Cheikh Ghoutoub',
    department: 'editorial',
    position: {
      // TODO: confirm translation
      ar: 'صحفية',
      en: 'Journalist',
      fr: 'Journaliste',
    },
  },

  // ── Marketing & public relations ───────────────────────────────────────────
  // Mariem Towmy (Public Relations Officer) removed per item 15.
  {
    // Renamed from 'Ahmed' and retitled per item 15. The photo file is
    // ahmed.jpg, which no longer matches the name, so it is named explicitly.
    id: 14,
    name: 'Ahmed El Heiba Sidi Babe',
    department: 'marketing',
    photo: '/assets/images/team/ahmed.jpg',
    position: {
      // TODO: confirm translation
      ar: 'مدير التسويق',
      en: 'Marketing Manager',
      fr: 'Directeur marketing',
    },
  },
  {
    id: 22,
    name: 'Aicha Samba Elvoulany',
    department: 'marketing',
    position: {
      // TODO: confirm translation
      ar: 'وكيلة تسويق',
      en: 'Marketing Agent',
      fr: 'Agent marketing',
    },
  },

  // ── Technical & logistics support ──────────────────────────────────────────
  {
    id: 15,
    name: 'Mohamed Ould Ahmedou',
    department: 'technical',
    position: {
      ar: 'مسؤول الدعم اللوجستي والإداري',
      en: 'Logistics & Administrative Support Manager',
      fr: 'Responsable Support Logistique & Administratif',
    },
  },
  {
    // Renamed from 'Satugue Mohamed' per item 15. The photo file was renamed to
    // match (satugue-mohamed.jpg -> mohamed-satigui.jpg) so the derived path
    // keeps working and no override is needed.
    id: 16,
    name: 'Mohamed Satigui',
    department: 'technical',
    position: {
      ar: 'مسؤول القسم الفني والتقني',
      en: 'Head of Technical Department',
      fr: 'Chef du Département Technique',
    },
  },
];

/**
 * Verified team size, used by the team counter. Derived from the roster above
 * rather than typed as a literal, so it can never drift out of date — which is
 * how "14+" came to be published without anyone checking it.
 */
export const TEAM_SIZE = TEAM.length;
