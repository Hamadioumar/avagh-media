import { Department, TeamMember } from '../models/team';

/**
 * Team content (client remark 5).
 *
 * WHY THIS FILE EXISTS
 * This data used to live in four getters, each returning `{ ar: [...], en: [...],
 * fr: [...] }` — so every person was written out three times, ~390 lines in total.
 * That is not just verbose, it drifted: **Mohamed Mohamed Cheibani (id 7) was
 * present in the Arabic and English arrays but missing from the French one**, so
 * French visitors simply did not see him. Writing each person once makes that class
 * of bug impossible.
 *
 * Photos are derived from the name (`/assets/images/team/<slug>.jpg`) unless a
 * `photo` path is given. Missing photos fall back to a CSS initials avatar — there
 * is no placeholder image to ship.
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
  {
    id: 2,
    name: 'Aziza Hassana',
    department: 'leadership',
    isFeatured: true,
    position: {
      ar: 'مدير العمليات',
      en: 'Chief Operations Officer',
      fr: 'Directrice des Opérations',
    },
  },
  // {
  //   id: 3,
  //   name: 'Tijani Mohamed Vall',
  //   department: 'leadership',
  //   isFeatured: true,
  //   position: { ar: 'المدير المالي', en: 'Chief Financial Officer', fr: 'Directeur Financier' },
  // },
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
  {
    id: 5,
    name: 'Mouhamdi Moussa',
    department: 'editorial',
    position: {
      ar: 'مدير المحتوى / مدير التحرير',
      en: 'Head of Content / Editorial Director',
      fr: 'Chef du Contenu / Directeur Éditorial',
    },
  },
  {
    id: 6,
    name: 'Houcein Tourad',
    department: 'editorial',
    position: {
      ar: 'منتج تلفزيوني / منتج أول',
      en: 'TV Producer / Senior Producer',
      fr: 'Producteur TV / Producteur Senior',
    },
  },
  {
    // This is the entry that was missing from the French array entirely.
    // The French title is a direct translation of the existing ar/en ones, not a
    // new job title — TODO: have the client confirm the exact wording.
    id: 7,
    name: 'Mohamed Mohamed Cheibani',
    department: 'editorial',
    position: {
      ar: 'محرر أخبار',
      en: 'News Editor',
      fr: 'Rédacteur d’actualités',
    },
  },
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
  // {
  //   id: 8,
  //   name: 'Maya Ag Ghali',
  //   department: 'editorial',
  //   // The file on disk is mariem-aghali.jpg, which does not match this name —
  //   // hence the explicit override. That mismatch is why that image currently
  //   // sits unused in public/assets/images/team/.
  //   photo: '/assets/images/team/mariem-aghali.jpg',
  //   position: { ar: '…', en: '…', fr: '…' },
  // },

  // ── Marketing & public relations ───────────────────────────────────────────
  {
    id: 13,
    name: 'Mariem Towmy',
    department: 'marketing',
    position: {
      ar: 'مسؤول العلاقات العامة',
      en: 'Public Relations Officer',
      fr: 'Chargée de Relations Publiques',
    },
  },
  {
    id: 14,
    name: 'Ahmed',
    department: 'marketing',
    position: {
      ar: 'استراتيجي رقمي / متخصص SEO',
      en: 'Digital Strategist / SEO Specialist',
      fr: 'Stratège Digital / Spécialiste SEO',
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
    id: 16,
    name: 'Satugue Mohamed',
    department: 'technical',
    position: {
      ar: 'مسؤول القسم الفني والتقني',
      en: 'Head of Technical Department',
      fr: 'Chef du Département Technique',
    },
  },
];
