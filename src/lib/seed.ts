import type {
  Activity,
  FounderProfile,
  Initiative,
  Program,
  SiteContactInfo,
} from './types';

export const SEED_PROGRAMS: Program[] = [
  {
    id: 'prog-NAWAT-digital',
    slug: 'NAWAT-digital',
    order_index: 1,
    title_ar: 'NAWAT DIGITAL',
    title_fr: 'NAWAT DIGITAL',
    title_en: 'NAWAT DIGITAL',
    subtitle_ar: 'الذكاء الاصطناعي، البرمجة، وتكنولوجيا المعلومات',
    subtitle_fr: 'Intelligence artificielle, programmation et cybersécurité',
    subtitle_en: 'Artificial Intelligence, Programming & Cybersecurity',
    description_ar:
      'مسار تقني متكامل يهدف إلى تأهيل شباب المنيعة في مجالات البرمجة الحديثة، الذكاء الاصطناعي، والأمن السيبراني عبر ورشات تطبيقية وتحديات برمجية حقيقية.',
    description_fr:
      "Un parcours technique dédié à la formation des jeunes d'El Menia en programmation moderne, intelligence artificielle et cybersécurité à travers des ateliers pratiques.",
    description_en:
      'A technical track dedicated to equipping youth in El Menia with modern programming, artificial intelligence, and cybersecurity skills through hands-on labs.',
    details_ar: [
      'مسارات تطبيقية في تطوير الويب والأنظمة الرقمية',
      'مدخل عملي للذكاء الاصطناعي وأدوات الأتمتة الحديثة',
      'أساسيات الأمن السيبراني وحماية البيانات',
      'بناء مشاريع تقنية تخدم الاحتياجات المحلية',
    ],
    details_fr: [
      'Parcours pratiques en développement web et systèmes numériques',
      "Introduction appliquée à l'IA et aux outils d'automatisation",
      'Fondamentaux de la cybersécurité et protection des données',
      'Création de solutions numériques adaptées aux besoins locaux',
    ],
    details_en: [
      'Hands-on tracks in web development and digital systems',
      'Applied introduction to AI and modern automation tools',
      'Cybersecurity fundamentals and data protection',
      'Building technical solutions for local community needs',
    ],
    icon: 'cpu',
    is_active: true,
  },
  {
    id: 'prog-NAWAT-innovation',
    slug: 'NAWAT-innovation',
    order_index: 2,
    title_ar: 'NAWAT INNOVATION',
    title_fr: 'NAWAT INNOVATION',
    title_en: 'NAWAT INNOVATION',
    subtitle_ar: 'الابتكار، ريادة الأعمال، وتطوير المشاريع',
    subtitle_fr: 'Innovation, entrepreneuriat et développement de projets',
    subtitle_en: 'Innovation, Entrepreneurship & Project Development',
    description_ar:
      'حاضنة أفكار شبابية لتحويل الأفكار الأولية إلى نماذج مشاريع قابلة للتنفيذ، مع مرافقة في تصميم نماذج العمل وإطلاق الشركات الناشئة.',
    description_fr:
      "Un espace d'idéation pour transformer les concepts initiaux en projets viables, avec un accompagnement en modélisation et création de startups.",
    description_en:
      'An ideation lab transforming early-stage ideas into viable project prototypes, with guidance on business modeling and startup readiness.',
    details_ar: [
      'ورشات التفكير التصميمي وحل المشكلات',
      'بناء نموذج العمل التجاري (Business Model) ودراسة الجدوى',
      'تطوير النماذج الأولية (MVP) للمشاريع الشبابية',
      'التحضير لعرض المشاريع أمام الجهات الداعمة',
    ],
    details_fr: [
      'Ateliers de design thinking et résolution de problèmes',
      'Structuration du modèle économique et étude de faisabilité',
      'Développement de prototypes (MVP) pour les projets jeunes',
      'Préparation au pitch devant les partenaires et incubateurs',
    ],
    details_en: [
      'Design thinking and structured problem-solving workshops',
      'Business model structuring and feasibility analysis',
      'Minimum Viable Product (MVP) prototyping for youth projects',
      'Pitch preparation for incubators and support institutions',
    ],
    icon: 'sparkles',
    is_active: true,
  },
  {
    id: 'prog-NAWAT-voice',
    slug: 'NAWAT-voice',
    order_index: 3,
    title_ar: 'NAWAT VOICE',
    title_fr: 'NAWAT VOICE',
    title_en: 'NAWAT VOICE',
    subtitle_ar: 'انشغالات الشباب، المقترحات، والمشاركة المحلية',
    subtitle_fr: 'Préoccupations des jeunes, propositions et participation',
    subtitle_en: 'Youth Concerns, Proposals & Local Participation',
    description_ar:
      'قناة منظمة ومسؤولة تتيح للشباب طرح انشغالاتهم اليومية، اقتراح حلول عملية للتحديات المحلية، والمشاركة في صياغة مبادرات ذات أثر ملموس.',
    description_fr:
      'Un canal structuré permettant aux jeunes de partager leurs préoccupations, proposer des solutions locales et participer aux initiatives citoyennes.',
    description_en:
      'A structured channel enabling youth to voice local challenges, propose practical solutions, and participate in shaping community initiatives.',
    details_ar: [
      'رصد الانشغالات الشبابية والمحلية بطريقة منظمة وسرية',
      'تحويل المقترحات الجادة إلى ملفات قابلة للدراسة والمتابعة',
      'حماية خصوصية المشاركين وإمكانية الإرسال دون كشف الهوية',
      'ربط الأفكار بالمسارات المناسبة داخل المنصة',
    ],
    details_fr: [
      'Collecte structurée et confidentielle des préoccupations locales',
      'Transformation des propositions sérieuses en dossiers étudiés',
      'Protection de la vie privée avec option de soumission anonyme',
      'Orientation des idées vers les programmes adaptés',
    ],
    details_en: [
      'Structured and confidential collection of local youth concerns',
      'Turning serious proposals into actionable study dossiers',
      'Privacy-first design with optional anonymous submission',
      'Routing ideas to the appropriate NAWAT program tracks',
    ],
    icon: 'message',
    is_active: true,
  },
  {
    id: 'prog-NAWAT-community',
    slug: 'NAWAT-community',
    order_index: 4,
    title_ar: 'NAWAT COMMUNITY',
    title_fr: 'NAWAT COMMUNITY',
    title_en: 'NAWAT COMMUNITY',
    subtitle_ar: 'التطوع، المبادرات الاجتماعية، والعمل الميداني',
    subtitle_fr: 'Bénévolat, initiatives sociales et projets communautaires',
    subtitle_en: 'Volunteering, Social Initiatives & Community Projects',
    description_ar:
      'تعزيز ثقافة المبادرة المدنية والعمل التطوعي المنظم في المنيعة عبر مشاريع مجتمعية مستدامة تجمع بين الكفاءات الشابة والاحتياج الميداني.',
    description_fr:
      'Renforcer la culture du volontariat organisé à El Menia grâce à des projets communautaires durables portés par les jeunes.',
    description_en:
      'Strengthening organized volunteering and civic initiative in El Menia through sustainable community projects led by youth.',
    details_ar: [
      'تنظيم حملات تطوعية ومبادرات تضامنية محلية',
      'مبادرات التوجيه المدرسي والجامعي للشباب',
      'مشاريع تحسين الفضاءات المشتركة والبيئة المحلية',
      'تأطير الفرق التطوعية بمنهجية عمل واضحة',
    ],
    details_fr: [
      'Organisation de campagnes de bénévolat et de solidarité locale',
      'Actions de mentorat scolaire et universitaire',
      "Projets d'amélioration des espaces communs et de l'environnement",
      'Encadrement méthodique des équipes bénévoles',
    ],
    details_en: [
      'Organizing local volunteering and solidarity campaigns',
      'Academic and university peer mentorship initiatives',
      'Projects enhancing shared public spaces and local environment',
      'Structured coordination and methodology for volunteer teams',
    ],
    icon: 'users',
    is_active: true,
  },
  {
    id: 'prog-NAWAT-talent',
    slug: 'NAWAT-talent',
    order_index: 5,
    title_ar: 'NAWAT TALENT',
    title_fr: 'NAWAT TALENT',
    title_en: 'NAWAT TALENT',
    subtitle_ar: 'اكتشاف وتطوير المواهب والمهارات الإبداعية',
    subtitle_fr: 'Découverte et développement des talents créatifs',
    subtitle_en: 'Discovering & Developing Youth Talents',
    description_ar:
      'مساحة لاكتشاف وصقل المواهب الشابة في التصميم، صناعة المحتوى الهادف، الخطابة، والمهارات القيادية والشخصية.',
    description_fr:
      'Un espace pour découvrir et perfectionner les talents des jeunes en design, création de contenu, prise de parole et leadership.',
    description_en:
      'A dedicated space to discover and refine youth talents in design, purposeful content creation, public speaking, and leadership.',
    details_ar: [
      'تطوير مهارات التصميم الجرافيكي والهوية البصرية',
      'صناعة المحتوى الرقمي المعرفي والهادف',
      'التدريب على الإلقاء، التواصل، والقيادة الشبابية',
      'ربط المواهب بفرص الإنتاج والمشاريع الفعلية',
    ],
    details_fr: [
      'Développement des compétences en design graphique et identité visuelle',
      'Création de contenu numérique éducatif et structuré',
      'Formation à la prise de parole, communication et leadership',
      'Connexion des talents aux projets réels de la plateforme',
    ],
    details_en: [
      'Developing graphic design and visual identity skills',
      'Purposeful educational digital content creation',
      'Training in public speaking, communication, and leadership',
      'Connecting emerging talents with real platform projects',
    ],
    icon: 'compass',
    is_active: true,
  },
];

export const SEED_INITIATIVES: Initiative[] = [
  {
    id: 'init-digital-portal',
    slug: 'NAWAT-digital-portal',
    status: 'in_progress',
    program_slug: 'NAWAT-digital',
    title_ar: 'إطلاق البوابة الرقمية لمنصة NAWAT',
    title_fr: 'Lancement du portail numérique NAWAT',
    title_en: 'Launch of the NAWAT Digital Platform',
    summary_ar:
      'تطوير المنصة الرقمية الموحدة لاستقبال أفكار الشباب، توثيق المبادرات، وتسهيل المشاركة المجتمعية في المنيعة.',
    summary_fr:
      "Développement de la plateforme unifiée pour recueillir les idées des jeunes et structurer les initiatives à El Menia.",
    summary_en:
      'Building the unified digital platform to gather youth ideas, document initiatives, and structure participation in El Menia.',
    description_ar:
      'مشروع قيد التطوير يهدف إلى بناء بنية رقمية موثوقة باللغات الثلاث (العربية، الفرنسية، والإنجليزية) تتيح للشباب متابعة البرامج وتقديم المقترحات بخصوصية تامة.',
    description_fr:
      'Projet en cours visant à établir une infrastructure numérique trilingue fiable permettant aux jeunes de suivre les programmes et soumettre leurs propositions en toute confidentialité.',
    description_en:
      'An ongoing project establishing a reliable trilingual digital infrastructure enabling youth to follow programs and submit proposals with full privacy.',
    image_url: null,
    location: 'El Menia, Algeria',
    target_date: '2026',
    is_featured: true,
    created_at: '2026-12-01T09:00:00.000Z',
    updated_at: '2026-12-15T09:00:00.000Z',
  },
  {
    id: 'init-youth-labs',
    slug: 'el-menia-digital-labs',
    status: 'proposed',
    program_slug: 'NAWAT-digital',
    title_ar: 'مختبرات المهارات الرقمية للشباب',
    title_fr: 'Laboratoires de compétences numériques',
    title_en: 'Youth Digital Skills Labs',
    summary_ar:
      'مبادرة مقترحة لتنظيم سلسلة ورشات تطبيقية في البرمجة وأساسيات الذكاء الاصطناعي لطلبة وشباب الولاية.',
    summary_fr:
      'Initiative proposée pour organiser des ateliers pratiques en programmation et bases de l’IA pour les jeunes de la wilaya.',
    summary_en:
      'A proposed initiative to host practical workshops in programming and AI fundamentals for students and youth across El Menia.',
    description_ar:
      'مقترح مستقبلي قيد الدراسة والتنسيق اللوجستي، يركز على تقديم تكوينات قصيرة مكثفة وعملية في تطوير الويب والأمن الرقمي.',
    description_fr:
      'Proposition future en cours de préparation logistique, axée sur des formations courtes et pratiques en développement web et sécurité numérique.',
    description_en:
      'A future proposal under logistical preparation, focused on intensive practical training in web development and digital security.',
    image_url: null,
    location: 'El Menia, Algeria',
    target_date: '2027',
    is_featured: true,
    created_at: '2026-12-05T09:00:00.000Z',
    updated_at: '2026-12-15T09:00:00.000Z',
  },
  {
    id: 'init-innovation-challenge',
    slug: 'el-menia-innovation-challenge',
    status: 'proposed',
    program_slug: 'NAWAT-innovation',
    title_ar: 'تحدي المنيعة للابتكار المحلي',
    title_fr: 'Défi d’innovation locale d’El Menia',
    title_en: 'El Menia Local Innovation Challenge',
    summary_ar:
      'مقترح لمسابقة شبابية لاقتراح حلول تقنية وتنظيمية للتحديات المحلية في البيئة، الخدمات، والتعليم.',
    summary_fr:
      'Proposition de concours pour concevoir des solutions technologiques aux défis locaux de l’éducation et des services.',
    summary_en:
      'A proposed youth challenge to design practical tech and civic solutions for local needs in education, services, and sustainability.',
    description_ar:
      'مبادرة مستقبلية تهدف إلى جمع فرق شبابية متعددة التخصصات لتطوير نماذج أولية لحلول واقعية قابلة للتطبيق محلياً.',
    description_fr:
      'Initiative future visant à réunir des équipes pluridisciplinaires de jeunes pour prototyper des solutions concrètes.',
    description_en:
      'A future initiative bringing together multidisciplinary youth teams to prototype realistic, locally applicable solutions.',
    image_url: null,
    location: 'El Menia, Algeria',
    target_date: '2027',
    is_featured: true,
    created_at: '2026-12-10T09:00:00.000Z',
    updated_at: '2026-12-15T09:00:00.000Z',
  },
];

export const SEED_ACTIVITIES: Activity[] = [
  {
    id: 'act-platform-structuring',
    title_ar: 'استقبال مقترحات التأسيس والمبادرات الأولى',
    title_fr: 'Ouverture de la collecte des premières idées',
    title_en: 'Opening Call for Founding Youth Proposals',
    description_ar:
      'تفتح منصة NAWAT المجال أمام شباب المنيعة لتقديم أفكارهم ومقترحاتهم الأولية عبر مساحة "صوت الشباب" لتحديد أولويات المرحلة القادمة.',
    description_fr:
      "NAWAT invite les jeunes d'El Menia à soumettre leurs premières idées via l'espace Voix des Jeunes pour définir les priorités.",
    description_en:
      'NAWAT opens its Youth Voice channel for young people in El Menia to submit ideas and help shape the first phase of programs.',
    event_date: '2026-12',
    location: 'El Menia, Algeria',
    image_url: null,
    status: 'upcoming',
    created_at: '2026-12-15T09:00:00.000Z',
    updated_at: '2026-12-15T09:00:00.000Z',
  },
];

export const SEED_FOUNDER: FounderProfile = {
  name: {
    ar: '[اسم المؤسس — قابل للتعديل من لوحة التحكم]',
    fr: '[Nom du fondateur — modifiable depuis le tableau de bord]',
    en: '[Founder Name — Editable from Admin Dashboard]',
  },
  role: {
    ar: 'مؤسس منصة NAWAT',
    fr: 'Fondateur de la plateforme NAWAT',
    en: 'Founder of NAWAT Platform',
  },
  location: {
    ar: 'المنيعة، الجزائر',
    fr: 'El Menia, Algérie',
    en: 'El Menia, Algeria',
  },
  bio: {
    ar: 'مساحة مخصصة لتقديم مؤسس منصة NAWAT ورؤيته الشخصية حول تمكين الشباب وبناء مبادرات رقمية ومجتمعية جادة في ولاية المنيعة.',
    fr: "Espace dédié à la présentation du fondateur de NAWAT et de sa vision pour l'autonomisation des jeunes à El Menia.",
    en: 'Dedicated profile introducing the founder of NAWAT and the personal mission behind empowering youth initiatives in El Menia.',
  },
  education: {
    ar: '[أضف هنا المسار الأكاديمي والشهادات العلمية — قابل للتعديل من لوحة التحكم]',
    fr: '[Ajoutez ici le parcours académique et les diplômes — modifiable dans Admin]',
    en: '[Add academic background, degrees, and certifications here — editable in Admin]',
  },
  professional_background: {
    ar: '[أضف هنا الخبرة المهنية والمسار العملي — قابل للتعديل من لوحة التحكم]',
    fr: "[Ajoutez ici l'expérience professionnelle — modifiable dans Admin]",
    en: '[Add professional background and career experience here — editable in Admin]',
  },
  digital_innovation: {
    ar: '[أضف هنا الخبرة في الابتكار الرقمي والتكنولوجيا — قابل للتعديل من لوحة التحكم]',
    fr: "[Ajoutez ici l'expérience en innovation numérique — modifiable dans Admin]",
    en: '[Add digital innovation and technology experience here — editable in Admin]',
  },
  projects_achievements: {
    ar: '[أضف هنا المشاريع والإنجازات الموثقة — قابل للتعديل من لوحة التحكم]',
    fr: '[Ajoutez ici les projets et réalisations vérifiés — modifiable dans Admin]',
    en: '[Add verified projects and achievements here — editable in Admin]',
  },
  community_activities: {
    ar: '[أضف هنا الأنشطة الجمعوية والمجتمعية — قابل للتعديل من لوحة التحكم]',
    fr: '[Ajoutez ici les activités communautaires et associatives — modifiable dans Admin]',
    en: '[Add community and civic activities here — editable in Admin]',
  },
  youth_vision: {
    ar: 'بناء فضاء رقمي وميداني منظم يمنح شباب المنيعة الثقة والأدوات اللازمة لتحويل أفكارهم إلى مشاريع حقيقية تخدم المجتمع.',
    fr: 'Construire un espace numérique et civique structuré offrant aux jeunes d’El Menia les outils pour transformer leurs idées en projets concrets.',
    en: 'Building a structured digital and civic ecosystem that equips El Menia youth with the confidence and tools to turn ideas into real projects.',
  },
};

export const SEED_CONTACT_INFO: SiteContactInfo = {
  email: 'contact@NAWAT-elmenia.dz',
  location_ar: 'المنيعة، الجزائر',
  location_fr: 'El Menia, Algérie',
  location_en: 'El Menia, Algeria',
  facebook_url: '',
  instagram_url: '',
  linkedin_url: '',
  x_url: '',
};
