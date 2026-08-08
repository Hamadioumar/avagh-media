import { Campaign } from '../models/campaign';

/**
 * Portfolio content (client remark 4).
 *
 * WHY THIS FILE EXISTS
 * Previously each photograph was its own portfolio entry, so one project rendered
 * as seven byte-identical tiles — same title, same description, same category,
 * differing only in the image path. The section therefore looked both generic and
 * broken, which is exactly what remark 4 describes. A campaign now owns its media,
 * which is what makes the collage and the "one dedicated presentation per project"
 * possible.
 *
 * TO ADD A CAMPAIGN
 * Append an entry below. Nothing else needs changing: the filter row, the grid and
 * the modal are all driven off this array, and the filter row only offers
 * categories that actually have entries — so it is impossible to create an empty
 * tab by editing this file.
 *
 * HONEST STATE OF THE CONTENT
 * Only the School Charity campaign has real media (the seven school_charity
 * photographs). The remaining five categories are stubbed out as comments rather
 * than filled with invented projects. Until the client supplies assets per
 * campaign, the portfolio genuinely has one project to show, and remark 4's
 * "showcase the DIVERSITY of Avagh Media's work" cannot be satisfied by code alone.
 */
export const CAMPAIGNS: readonly Campaign[] = [
  {
    id: 'school-charity',
    category: 'social',
    isFeatured: true,
    title: {
      ar: 'نشاط رياضي تضامني ودعم مدرسي',
      en: 'Solidarity Sports Event & School Supplies Drive',
      fr: 'Activité sportive solidaire et distribution de fournitures scolaires',
    },
    summary: {
      ar: 'تغطية وتنظيم مبادرة مجتمعية لدعم تعليم أطفال الأسر محدودة الدخل.',
      en: 'Coverage and delivery of a community initiative supporting education for children from low-income families.',
      fr: "Couverture et réalisation d'une initiative communautaire en faveur de l'éducation des enfants de familles modestes.",
    },
    // Condensed from the client-approved article copy already in news.ts.
    description: {
      ar:
        'شاركت مؤسسة آفاق ميديا في نشاط رياضي تضامني نظمته جمعية حماية الطفل والمرأة والعمل الاجتماعي، ' +
        'وقامت بتوزيع مجموعة من المحافظ والأدوات المدرسية على الأطفال من أبناء الأسر محدودة الدخل مع بداية ' +
        'العام الدراسي الجديد. وأكدت عزيزة حسنه، مديرة العمليات، أن هذه المبادرة «وإن بدت بسيطة في حجمها، ' +
        'فهي كبيرة في معناها، إذ تعبّر عن روح التضامن والتعاضد». تولّت آفاق ميديا التغطية الإعلامية الكاملة ' +
        'للنشاط، من التصوير الفوتوغرافي إلى إنتاج المحتوى الرقمي.',
      en:
        'AVAGH MEDIA took part in a solidarity sports activity organised by the Association for the ' +
        'Protection of Children, Women and Social Action, distributing school bags and supplies to children ' +
        'from underprivileged families at the start of the new school year. Aziza Hassana, Director of ' +
        'Operations, noted that although the initiative "may seem modest in scale, it is profound in ' +
        'meaning, as it reflects the spirit of solidarity and mutual support." AVAGH MEDIA handled the full ' +
        'media coverage of the event, from photography through to digital content production.',
      fr:
        "AVAGH MEDIA a pris part à une activité sportive solidaire organisée par l'Association pour la " +
        "Protection de l'Enfant, de la Femme et de l'Action Sociale, en distribuant des cartables et des " +
        'fournitures scolaires aux enfants issus de familles modestes au début de la nouvelle année ' +
        "scolaire. Aziza Hassana, directrice des opérations, a souligné que cette initiative « bien que " +
        "modeste dans sa forme, est immense par sa portée, car elle incarne l'esprit de solidarité et de " +
        "fraternité ». AVAGH MEDIA a assuré l'intégralité de la couverture médiatique, de la photographie " +
        'à la production de contenu numérique.',
    },
    date: {
      ar: '18 أكتوبر 2025',
      en: '18 October 2025',
      fr: '18 octobre 2025',
    },
    tags: [
      { ar: 'مسؤولية اجتماعية', en: 'Social Responsibility', fr: 'Responsabilité sociale' },
      { ar: 'تعليم', en: 'Education', fr: 'Éducation' },
      { ar: 'تغطية ميدانية', en: 'Event Coverage', fr: 'Couverture d’événement' },
    ],
    media: [
      {
        id: 'sc-1',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-1.jpeg',
        caption: {
          ar: 'توزيع المحافظ والأدوات المدرسية على الأطفال',
          en: 'Distributing school bags and supplies to the children',
          fr: 'Distribution des cartables et fournitures scolaires aux enfants',
        },
      },
      {
        id: 'sc-2',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-2.jpeg',
        caption: {
          ar: 'من فعاليات النشاط الرياضي التضامني',
          en: 'During the solidarity sports activity',
          fr: 'Pendant l’activité sportive solidaire',
        },
      },
      {
        id: 'sc-3',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-3.jpeg',
        caption: {
          ar: 'مشاركة الأطفال في النشاط',
          en: 'Children taking part in the event',
          fr: 'Les enfants participant à l’activité',
        },
      },
      {
        id: 'sc-4',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-4.jpeg',
        caption: {
          ar: 'فريق آفاق ميديا وجمعية حماية الطفل والمرأة',
          en: 'The AVAGH MEDIA team with the Association',
          fr: 'L’équipe AVAGH MEDIA avec l’Association',
        },
      },
      {
        id: 'sc-5',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-5.jpeg',
        caption: {
          ar: 'لحظات من المبادرة المجتمعية',
          en: 'Moments from the community initiative',
          fr: 'Moments de l’initiative communautaire',
        },
      },
      {
        id: 'sc-6',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-6.jpeg',
        caption: {
          ar: 'الأدوات المدرسية المقدمة للأطفال',
          en: 'The school supplies provided to the children',
          fr: 'Les fournitures scolaires offertes aux enfants',
        },
      },
      {
        id: 'sc-7',
        kind: 'photo',
        src: '/assets/images/school_charity/school-charity-7.jpeg',
        caption: {
          ar: 'ختام النشاط التضامني',
          en: 'Closing the solidarity event',
          fr: 'Clôture de l’événement solidaire',
        },
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // TEMPLATES for the remaining categories. Deliberately commented out: the
  // client has not supplied media for any of them yet, and inventing projects
  // would be worse than showing fewer. Uncomment, fill in, drop the files into
  // public/assets/images/<campaign>/ and the category appears in the filter row
  // automatically.
  //
  // {
  //   id: 'example-documentary',
  //   category: 'documentary',          // documentary | photography | drone | social | branding | events
  //   title:       { ar: '…', en: '…', fr: '…' },
  //   summary:     { ar: '…', en: '…', fr: '…' },
  //   description: { ar: '…', en: '…', fr: '…' },
  //   date:        { ar: '…', en: '…', fr: '…' },
  //   partnerId: 8,                     // optional: cross-links to PARTNERS
  //   tags: [{ ar: '…', en: '…', fr: '…' }],
  //   media: [
  //     { id: 'doc-1', kind: 'documentary',
  //       src: '/assets/images/…/poster.jpg',        // poster frame
  //       videoUrl: '/assets/videos/…/film.mp4',     // self-hosted file, OR
  //       externalUrl: 'https://…',                  // link-out (never embedded)
  //       caption: { ar: '…', en: '…', fr: '…' } },
  //     { id: 'doc-2', kind: 'drone',  src: '/assets/images/…/aerial-1.jpg' },
  //     { id: 'doc-3', kind: 'photo',  src: '/assets/images/…/still-1.jpg'  },
  //   ],
  // },
  // ───────────────────────────────────────────────────────────────────────────
];
