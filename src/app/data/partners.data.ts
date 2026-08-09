import { Partner } from '../models/partner';

/**
 * Partners (client remarks 6 and 7).
 *
 * ─── ADDING A LOGO ─────────────────────────────────────────────────────────────
 * Drop the file at `public/assets/images/partners/<slug>.PNG` — exact slug as
 * written below, uppercase .PNG extension. No code change is needed: the tile
 * shows a branded wordmark until the file exists and swaps to the image the
 * moment it does. For any other filename or extension, set `logoFile`.
 *
 * ─── ADDING A CASE STUDY ───────────────────────────────────────────────────────
 * Add a `caseStudy` object. Every field in it is optional and the modal renders
 * only what is present, so partial content is fine and never leaves empty
 * headings. There is a copy-paste template on PANPA (id 8) below.
 *
 * ─── HONEST STATE OF THE CONTENT ───────────────────────────────────────────────
 * No partner has a case study yet. Until the client supplies per-project media,
 * every partner modal shows name + description + tags and nothing else. The stats
 * rows, galleries, media filters and testimonials that remark 6 asks for are all
 * built and waiting on content — they are deliberately not populated with invented
 * numbers.
 */
export const PARTNERS: readonly Partner[] = [
  {
    id: 1,
    slug: 'initiative-pour-lirrigation-au-sahel',
    shortName: 'SIIP',
    name: {
      ar: 'مبادرة الري في الساحل',
      en: "Initiative pour l'irrigation au Sahel",
      fr: "Initiative pour l'irrigation au Sahel",
    },
    description: {
      ar: 'شراكة في التطوير الزراعي ومشاريع الري',
      en: 'Partnership in agricultural development and irrigation projects',
      fr: "Partenariat dans le développement agricole et les projets d'irrigation",
    },
    tags: [
      { ar: 'زراعة', en: 'Agriculture', fr: 'Agriculture' },
      { ar: 'تطوير', en: 'Development', fr: 'Développement' },
      { ar: 'ري', en: 'Irrigation', fr: 'Irrigation' },
    ],
  },
  {
    id: 2,
    slug: 'csa',
    shortName: 'CSA',
    name: { ar: 'CSA', en: 'CSA', fr: 'CSA' },
    description: {
      ar: 'شراكة استراتيجية في الإعلام والتطوير المؤسسي',
      en: 'Strategic partnership in media and institutional development',
      fr: 'Partenariat stratégique dans les médias et le développement institutionnel',
    },
    tags: [
      { ar: 'إعلام', en: 'Media', fr: 'Médias' },
      { ar: 'تطوير', en: 'Development', fr: 'Développement' },
      { ar: 'استراتيجية', en: 'Strategy', fr: 'Stratégie' },
    ],
  },
  {
    id: 3,
    slug: 'snim',
    shortName: 'SNIM',
    name: { ar: 'SNIM', en: 'SNIM', fr: 'SNIM' },
    description: {
      ar: 'شراكة في مشاريع التعدين والتطوير الاقتصادي',
      en: 'Partnership in mining and economic development projects',
      fr: 'Partenariat dans les projets miniers et de développement économique',
    },
    tags: [
      { ar: 'تعدين', en: 'Mining', fr: 'Mines' },
      { ar: 'اقتصاد', en: 'Economy', fr: 'Économie' },
      { ar: 'تطوير', en: 'Development', fr: 'Développement' },
    ],
  },
  {
    id: 4,
    slug: 'cnass--caisse-nationale-dassurance-en-sante',
    shortName: 'CNASS',
    name: {
      ar: 'CNASS – الصندوق الوطني للتأمين الصحي',
      en: "CNASS – Caisse Nationale d'Assurance en Santé",
      fr: "CNASS – Caisse Nationale d'Assurance en Santé",
    },
    description: {
      ar: 'تعاون في التأمين الصحي ومبادرات الصحة العامة',
      en: 'Collaboration in healthcare insurance and public health initiatives',
      fr: 'Collaboration dans les assurances santé et les initiatives de santé publique',
    },
    tags: [
      { ar: 'صحة', en: 'Healthcare', fr: 'Santé' },
      { ar: 'تأمين', en: 'Insurance', fr: 'Assurance' },
      { ar: 'صحة عامة', en: 'Public Health', fr: 'Santé Publique' },
    ],
  },
  {
    id: 5,
    slug: 'ministry-of-health',
    name: {
      ar: 'وزارة الصحة',
      en: 'Ministry of Health',
      fr: 'Ministère de la Santé',
    },
    shortName: 'MoH',
    description: {
      ar: 'شراكة في التوعية الصحية وحملات الصحة العامة',
      en: 'Partnership in health awareness and public health campaigns',
      fr: 'Partenariat dans la sensibilisation à la santé et les campagnes de santé publique',
    },
    tags: [
      { ar: 'صحة', en: 'Health', fr: 'Santé' },
      { ar: 'توعية', en: 'Awareness', fr: 'Sensibilisation' },
      { ar: 'عام', en: 'Public', fr: 'Public' },
    ],
  },
  {
    id: 6,
    slug: 'maaden-mauritania',
    shortName: 'MAADEN',
    name: {
      ar: 'MAADEN موريتانيا',
      en: 'MAADEN Mauritania',
      fr: 'MAADEN Mauritanie',
    },
    description: {
      ar: 'شراكة في تطوير التعدين والاستشارات الاقتصادية',
      en: 'Partnership in mining development and economic consulting',
      fr: 'Partenariat dans le développement minier et les conseils économiques',
    },
    tags: [
      { ar: 'تعدين', en: 'Mining', fr: 'Mines' },
      { ar: 'استشارات', en: 'Consulting', fr: 'Conseil' },
      { ar: 'تطوير', en: 'Development', fr: 'Développement' },
    ],
  },
  {
    id: 7,
    slug: 'ffrim--federation-de-football-de-la-republique-islamique-de-mauritanie',
    shortName: 'FFRIM',
    name: {
      ar: 'FFRIM – الاتحاد الموريتاني لكرة القدم',
      en: 'FFRIM – Football Federation of the Islamic Republic of Mauritania',
      fr: 'FFRIM – Fédération de Football de la République Islamique de Mauritanie',
    },
    description: {
      ar: 'شراكة في تغطية الرياضة الإعلامية وبث الأحداث',
      en: 'Partnership in sports media coverage and event broadcasting',
      fr: "Partenariat dans la couverture médiatique du sport et la diffusion d'événements",
    },
    tags: [
      { ar: 'رياضة', en: 'Sports', fr: 'Sports' },
      { ar: 'إعلام', en: 'Media', fr: 'Médias' },
      { ar: 'بث', en: 'Broadcasting', fr: 'Diffusion' },
    ],
  },
  {
    // Remark 6: "Remove duplicate PANPA / Port of Friendship entry."
    //
    // The old data described this institution twice — id 8 "Port Autonome de
    // Nouakchott" and id 11 "Nouakchott Independent Port" / "الميناء المستقل
    // بنواكشوط" — with near-identical descriptions in all three languages. Since
    // the marquee renders the list twice, it appeared four times on screen.
    // id 11 is removed, as asked.
    //
    // IMPORTANT: opening the two logo files shows they are NOT the same
    // organisation. This one is the star-and-waves mark reading
    // "ميناء أنواكشوط المستقل الصداقة" (Port de l'Amitié) — genuinely PANPA. The
    // file attached to id 11 is the anchor-and-wheel mark reading "PORT DE TANIT",
    // a separate port complex 60km north of Nouakchott. So the DESCRIPTIONS were
    // duplicated but one of the logos was mislabelled. Rather than discard a
    // partner that is already live on the site, Tanit now has its own correct
    // entry below (id 24) and its file was renamed to match.
    id: 8,
    slug: 'port-autonome-de-nouakchott',
    shortName: 'PANPA',
    name: {
      ar: 'الميناء المستقل لنواكشوط – ميناء الصداقة',
      en: "Port Autonome de Nouakchott – Port of Friendship",
      fr: "Port Autonome de Nouakchott dit Port de l'Amitié",
    },
    description: {
      ar: 'شراكة في إعلام العمليات الميناوية وتغطية اللوجستيات',
      en: 'Partnership in port operations media and logistics coverage',
      fr: 'Partenariat dans les médias des opérations portuaires et la couverture logistique',
    },
    tags: [
      { ar: 'ميناء', en: 'Port', fr: 'Port' },
      { ar: 'لوجستيات', en: 'Logistics', fr: 'Logistique' },
      { ar: 'إعلام', en: 'Media', fr: 'Médias' },
    ],

    // ─────────────────────────────────────────────────────────────────────────
    // COPY-PASTE TEMPLATE for a real case study. Uses the client's own stat
    // wording from the brief. Uncomment and replace every value with real
    // content — the numbers below are the client's EXAMPLE figures, not this
    // partner's actual ones, which is exactly why this is commented out.
    //
    // caseStudy: {
    //   overview: { ar: '…', en: '…', fr: '…' },
    //   date: { ar: '…', en: '…', fr: '…' },
    //   services: [
    //     { ar: 'تصوير فوتوغرافي', en: 'Photography', fr: 'Photographie' },
    //     { ar: 'إنتاج وثائقي', en: 'Documentary production', fr: 'Production documentaire' },
    //   ],
    //   deliverables: [
    //     { ar: '…', en: '…', fr: '…' },
    //   ],
    //   media: [
    //     { id: 'panpa-1', kind: 'photo', src: '/assets/images/partners/panpa/photo-1.jpg',
    //       caption: { ar: '…', en: '…', fr: '…' } },
    //     { id: 'panpa-2', kind: 'drone', src: '/assets/images/partners/panpa/aerial-1.jpg' },
    //     { id: 'panpa-3', kind: 'documentary', src: '/assets/images/partners/panpa/poster.jpg',
    //       videoUrl: '/assets/videos/panpa/film.mp4' },
    //   ],
    //   stats: [
    //     { value: '3',    label: { ar: 'أفلام وثائقية',      en: 'Documentary Films',      fr: 'Films documentaires' } },
    //     { value: '24',   label: { ar: 'أيام تصوير',          en: 'Shooting Days',          fr: 'Jours de tournage' } },
    //     { value: '180+', label: { ar: 'صورة',                en: 'Photos',                 fr: 'Photos' } },
    //     { value: '15',   label: { ar: 'رحلة درون',           en: 'Drone Flights',          fr: 'Vols de drone' } },
    //     { value: '6',    label: { ar: 'حملات على الشبكات',   en: 'Social Media Campaigns', fr: 'Campagnes sur les réseaux' } },
    //   ],
    //   testimonial: {
    //     quote: { ar: '…', en: '…', fr: '…' },
    //     author: '…',
    //     role: { ar: '…', en: '…', fr: '…' },
    //   },
    //   categories: [{ ar: '…', en: '…', fr: '…' }],
    // },
    // ─────────────────────────────────────────────────────────────────────────
  },

  // ids 9 and 10 were commented out in the original data; kept that way.
  // {
  //   id: 9, slug: 'paniss-project', shortName: 'Paniss',
  //   name: { ar: 'مشروع باني', en: 'Paniss Project', fr: 'Projet Paniss' },
  //   description: { ar: 'تعاون في مشاريع التطوير الاجتماعي والمجتمعي',
  //     en: 'Collaboration in social development and community projects',
  //     fr: 'Collaboration dans les projets de développement social et communautaire' },
  //   tags: [],
  // },
  // {
  //   id: 10, slug: 'secure-documents', shortName: 'Secure Documents',
  //   name: { ar: 'المستندات الآمنة', en: 'Secure Documents', fr: 'Documents Sécurisés' },
  //   description: { ar: 'شراكة في أمن المستندات وخدمات الحفظ الرقمي',
  //     en: 'Partnership in document security and digital archiving services',
  //     fr: "Partenariat dans la sécurité documentaire et les services d'archivage numérique" },
  //   tags: [],
  // },

  // NOTE: id 11 ("Nouakchott Independent Port") was the duplicated PANPA
  // description. Removed per remark 6 — see id 8 above. Its logo file turned out
  // to be Port de Tanit's, which is why id 24 exists.

  {
    id: 12,
    slug: 'houwiyeti',
    shortName: 'Houwiyeti',
    name: { ar: 'هويتي', en: 'Houwiyeti', fr: 'Houwiyeti' },
    description: {
      ar: 'يساعدك على إدارة ومشاركة مستنداتك الرسمية مثل الهوية وجواز السفر والشهادات بأمان',
      en: 'Helps you manage and share official documents such as ID, passport and diplomas securely',
      fr: "Vous aide à gérer et partager vos documents officiels comme la carte d'identité, le passeport et les diplômes en toute sécurité",
    },
    tags: [
      { ar: 'مستندات', en: 'Documents', fr: 'Documents' },
      { ar: 'هوية', en: 'Identity', fr: 'Identité' },
      { ar: 'آمن', en: 'Secure', fr: 'Sécurisé' },
    ],
  },
  {
    id: 13,
    slug: 'teazour',
    shortName: 'Teazour',
    name: { ar: 'تيزور', en: 'Teazour', fr: 'Teazour' },
    description: {
      ar: 'تعاون في تعزيز السياحة والمحتوى الإعلامي للسفر',
      en: 'Collaboration in tourism promotion and travel media content',
      fr: 'Collaboration dans la promotion du tourisme et le contenu médiatique de voyage',
    },
    tags: [
      { ar: 'سياحة', en: 'Tourism', fr: 'Tourisme' },
      { ar: 'سفر', en: 'Travel', fr: 'Voyage' },
      { ar: 'إعلام', en: 'Media', fr: 'Médias' },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // REMARK 7: partners to add. No logo files exist for any of these, so each
  // renders as a branded wordmark tile until a PNG is dropped in.
  //
  // Descriptions state the institution's sector plus a neutral partnership line.
  // No project counts, no named deliverables, no dates — nothing invented.
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 14,
    slug: 'sonader',
    shortName: 'SONADER',
    name: {
      ar: 'سونادير – الشركة الوطنية للتنمية الريفية',
      en: 'SONADER – National Rural Development Company',
      fr: 'SONADER – Société Nationale pour le Développement Rural',
    },
    description: {
      ar: 'الشركة الوطنية للتنمية الريفية؛ شريك في التواصل الزراعي والريفي',
      en: 'The national rural development company; partner in agricultural and rural communication',
      fr: 'Société nationale pour le développement rural ; partenaire en communication agricole et rurale',
    },
    tags: [
      { ar: 'تنمية ريفية', en: 'Rural Development', fr: 'Développement rural' },
      { ar: 'زراعة', en: 'Agriculture', fr: 'Agriculture' },
      { ar: 'ري', en: 'Irrigation', fr: 'Irrigation' },
    ],
  },
  {
    id: 15,
    slug: 'primature',
    shortName: 'Primature',
    name: {
      ar: 'الوزارة الأولى',
      en: "Primature – Prime Minister's Office",
      fr: 'Primature – Cabinet du Premier Ministre',
    },
    description: {
      ar: 'مكتب الوزير الأول؛ شريك في التواصل المؤسسي وتغطية الأنشطة الرسمية',
      en: "The Prime Minister's Office; partner in institutional communication and coverage of official activities",
      fr: 'Cabinet du Premier Ministre ; partenaire en communication institutionnelle et couverture des activités officielles',
    },
    tags: [
      { ar: 'حكومي', en: 'Government', fr: 'Gouvernement' },
      { ar: 'مؤسسي', en: 'Institutional', fr: 'Institutionnel' },
      { ar: 'اتصال', en: 'Communication', fr: 'Communication' },
    ],
  },
  {
    // TODO: confirm the official name. Repeated searches found no Mauritanian
    // organisation using the acronym "MPA" (the well-known MPA ports authority is
    // Mauritius, a different country). Shown as the acronym with a neutral
    // description until the client confirms.
    id: 16,
    slug: 'mpa',
    shortName: 'MPA',
    name: { ar: 'MPA', en: 'MPA', fr: 'MPA' },
    description: {
      ar: 'شريك مؤسسي في الإعلام والتواصل',
      en: 'Institutional partner in media and communication',
      fr: 'Partenaire institutionnel en médias et communication',
    },
    tags: [
      { ar: 'مؤسسي', en: 'Institutional', fr: 'Institutionnel' },
      { ar: 'إعلام', en: 'Media', fr: 'Médias' },
    ],
  },
  {
    id: 17,
    slug: 'societe-generale-mauritanie',
    shortName: 'SGM',
    name: {
      ar: 'سوسيتيه جنرال موريتانيا',
      en: 'Société Générale Mauritanie',
      fr: 'Société Générale Mauritanie',
    },
    description: {
      ar: 'مؤسسة مصرفية؛ شريك في التواصل المؤسسي والمالي',
      en: 'Banking institution; partner in corporate and financial communication',
      fr: 'Établissement bancaire ; partenaire en communication institutionnelle et financière',
    },
    tags: [
      { ar: 'مصرفية', en: 'Banking', fr: 'Banque' },
      { ar: 'مالية', en: 'Finance', fr: 'Finance' },
      { ar: 'مؤسسي', en: 'Corporate', fr: 'Entreprise' },
    ],
  },
  {
    // RIMATEL S.A., founded 2021 in Nouakchott: a next-generation-network provider
    // of very-high-speed internet access.
    // TODO: confirm whether the client's "RIM MATEL" is the same company, and the
    // exact spelling they want displayed.
    id: 18,
    slug: 'rim-matel',
    shortName: 'RIMATEL',
    name: { ar: 'ريماتل', en: 'RIMATEL', fr: 'RIMATEL' },
    description: {
      ar: 'مزود خدمات الإنترنت فائق السرعة عبر شبكات الجيل الجديد',
      en: 'Very-high-speed internet provider over next-generation networks',
      fr: 'Fournisseur d’accès internet très haut débit sur réseaux de nouvelle génération',
    },
    tags: [
      { ar: 'اتصالات', en: 'Telecom', fr: 'Télécom' },
      { ar: 'شبكات', en: 'Networks', fr: 'Réseaux' },
      { ar: 'خدمات رقمية', en: 'Digital services', fr: 'Services numériques' },
    ],
  },
  {
    id: 19,
    slug: 'mauritel',
    shortName: 'Mauritel',
    name: { ar: 'موريتل', en: 'Mauritel', fr: 'Mauritel' },
    description: {
      ar: 'مشغل اتصالات وطني للهاتف المحمول والإنترنت',
      en: 'National telecommunications operator for mobile and internet services',
      fr: 'Opérateur national de télécommunications, mobile et internet',
    },
    tags: [
      { ar: 'اتصالات', en: 'Telecom', fr: 'Télécom' },
      { ar: 'هاتف محمول', en: 'Mobile', fr: 'Mobile' },
      { ar: 'إنترنت', en: 'Internet', fr: 'Internet' },
    ],
  },
  {
    id: 20,
    slug: 'gimtel',
    shortName: 'GIMTEL',
    name: { ar: 'جيمتل', en: 'GIMTEL', fr: 'GIMTEL' },
    description: {
      ar: 'خدمات الدفع الإلكتروني والتشغيل البيني بين المصارف',
      en: 'Electronic payment and interbank interoperability services',
      fr: 'Services de paiement électronique et d’interopérabilité interbancaire',
    },
    tags: [
      { ar: 'دفع إلكتروني', en: 'Electronic payment', fr: 'Paiement électronique' },
      { ar: 'بين المصارف', en: 'Interbank', fr: 'Interbancaire' },
      { ar: 'تقنية مالية', en: 'Fintech', fr: 'Fintech' },
    ],
  },
  {
    id: 21,
    slug: 'bankily',
    shortName: 'Bankily',
    name: { ar: 'بنكيلي', en: 'Bankily', fr: 'Bankily' },
    description: {
      ar: 'خدمة محفظة وتحويلات مالية عبر الهاتف المحمول',
      en: 'Mobile wallet and money transfer service',
      fr: 'Service de portefeuille mobile et de transfert d’argent',
    },
    tags: [
      { ar: 'محفظة إلكترونية', en: 'Mobile money', fr: 'Mobile money' },
      { ar: 'مدفوعات', en: 'Payments', fr: 'Paiements' },
      { ar: 'تقنية مالية', en: 'Fintech', fr: 'Fintech' },
    ],
  },
  {
    // Ministère de la Transformation Numérique, de l'Innovation et de la
    // Modernisation de l'Administration — created 2021; leads Mauritania's
    // national digital transformation agenda.
    // TODO: confirm the client means this ministry by "MTNIMA".
    id: 22,
    slug: 'mtnima',
    shortName: 'MTNIMA',
    name: {
      ar: 'وزارة التحول الرقمي والابتكار وعصرنة الإدارة',
      en: 'Ministry of Digital Transformation, Innovation and Modernisation of the Administration',
      fr: "Ministère de la Transformation Numérique, de l'Innovation et de la Modernisation de l'Administration",
    },
    description: {
      ar: 'الوزارة المكلفة بالتحول الرقمي وعصرنة الإدارة؛ شريك في التواصل المؤسسي',
      en: 'The ministry responsible for digital transformation and modernising the administration; partner in institutional communication',
      fr: "Ministère chargé de la transformation numérique et de la modernisation de l'administration ; partenaire en communication institutionnelle",
    },
    tags: [
      { ar: 'حكومي', en: 'Government', fr: 'Gouvernement' },
      { ar: 'تحول رقمي', en: 'Digital transformation', fr: 'Transformation numérique' },
      { ar: 'ابتكار', en: 'Innovation', fr: 'Innovation' },
    ],
  },
  {
    // Terminal à Conteneurs de Nouakchott — the container terminal at the Port of
    // Nouakchott, in service since April 2022.
    id: 23,
    slug: 'tcn',
    shortName: 'TCN',
    name: {
      ar: 'محطة حاويات نواكشوط',
      en: 'TCN – Nouakchott Container Terminal',
      fr: 'TCN – Terminal à Conteneurs de Nouakchott',
    },
    description: {
      ar: 'محطة الحاويات في ميناء نواكشوط؛ شريك في تغطية العمليات واللوجستيات',
      en: 'The container terminal at the Port of Nouakchott; partner in operations and logistics coverage',
      fr: 'Terminal à conteneurs du Port de Nouakchott ; partenaire pour la couverture des opérations et de la logistique',
    },
    tags: [
      { ar: 'ميناء', en: 'Port', fr: 'Port' },
      { ar: 'لوجستيات', en: 'Logistics', fr: 'Logistique' },
      { ar: 'حاويات', en: 'Containers', fr: 'Conteneurs' },
    ],
  },
  {
    // ⚠ TODO: CLIENT TO CONFIRM.
    //
    // This entry is not from remark 7 — it exists because of what removing the
    // "duplicate" in remark 6 uncovered. The logo file previously attached to the
    // duplicate entry ("Nouakchott Independent Port") is in fact the mark of PORT
    // DE TANIT: an anchor and ship's wheel over a fish, captioned "PORT DE TANIT"
    // and "ميناء تانيت". Tanit is a separate port complex about 60km north of
    // Nouakchott, inaugurated in December 2018, primarily a fishing port.
    //
    // That logo is ALREADY displayed on the live site (under the wrong name), so
    // deleting it outright would have quietly dropped a partner. It is kept here
    // under its correct name instead. The file was renamed
    // nouakchott-independent-port.PNG -> port-de-tanit.PNG to match.
    //
    // If Tanit is not in fact a partner, delete this whole entry — one block, no
    // other code depends on it.
    id: 24,
    slug: 'port-de-tanit',
    shortName: 'Port de Tanit',
    name: {
      ar: 'ميناء تانيت',
      en: 'Port de Tanit',
      fr: 'Port de Tanit',
    },
    description: {
      ar: 'مجمع ميناء تانيت لصيد الأسماك شمال نواكشوط؛ شريك في تغطية العمليات الميناوية',
      en: 'The Tanit fishing port complex north of Nouakchott; partner in port operations coverage',
      fr: 'Complexe portuaire de pêche de Tanit, au nord de Nouakchott ; partenaire pour la couverture des opérations portuaires',
    },
    tags: [
      { ar: 'ميناء', en: 'Port', fr: 'Port' },
      { ar: 'صيد', en: 'Fishing', fr: 'Pêche' },
      { ar: 'لوجستيات', en: 'Logistics', fr: 'Logistique' },
    ],
  },
];
