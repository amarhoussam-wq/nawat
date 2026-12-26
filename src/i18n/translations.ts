import type { Locale, InitiativeStatus, SubmissionCategory, SubmissionStatus } from '../lib/types';

export function getDirection(locale: Locale): 'rtl' | 'ltr' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export function getLocalePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'ar') return clean;
  if (clean === '/') return `/${locale}`;
  return `/${locale}${clean}`;
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
  let base = currentPathname.replace(/^\/(fr|en)(?=\/|$)/, '');
  if (!base || base === '') base = '/';
  return getLocalePath(targetLocale, base);
}

export function pickLocalized<T extends object>(
  item: T,
  fieldPrefix: string,
  locale: Locale
): string {
  const record = item as Record<string, unknown>;
  const val = record[`${fieldPrefix}_${locale}`] ?? record[`${fieldPrefix}_ar`] ?? '';
  return typeof val === 'string' ? val : '';
}

export const translations = {
  ar: {
    brand: 'NAWAT',
    location: 'المنيعة، الجزائر',
    tagline: 'المستقبل مشروع.',
    nav: {
      home: 'الرئيسية',
      vision: 'رؤيتنا',
      programs: 'برامجنا',
      initiatives: 'المبادرات والمشاريع',
      library: 'المكتبة',
      voice: 'صوت الشباب',
      about: 'عن المؤسس',
      contact: 'تواصل معنا',
    },
    hero: {
      badge: 'منصة رقمية شبابية • المنيعة، الجزائر',
      mainSlogan: 'المستقبل لا ينتظر أحداً، نحن نصنعه معاً.',
      secondarySlogan: 'أفكار اليوم، مشاريع الغد.',
      intro:
        'منصة رقمية مستقلة مخصصة لتمكين الشباب في ولاية المنيعة عبر الابتكار، التحول الرقمي، تطوير المهارات، وتحويل الأفكار الجادة إلى مبادرات مجتمعية ذات أثر حقيقي.',
      ctaVision: 'اكتشف رؤيتنا',
      ctaVoice: 'شارك بفكرتك',
    },
    home: {
      programsSubtitle: 'محاور العمل',
      programsTitle: 'خمسة مسارات لصناعة الأثر',
      programsDesc:
        'تعمل منصة NAWAT وفق منظومة برامج متكاملة تجمع بين التكنولوجيا، ريادة الأعمال، العمل المدني، واكتشاف المواهب.',
      explorePrograms: 'استكشف جميع البرامج',
      initiativesSubtitle: 'المبادرات والمشاريع',
      initiativesTitle: 'من الفكرة إلى التنفيذ',
      initiativesDesc:
        'نعرض مشاريعنا بشفافية تامة: نميّز بوضوح بين المبادرات المقترحة مستقبلاً، المشاريع قيد التطوير، والمشاريع المنجزة.',
      viewAllInitiatives: 'عرض كل المبادرات',
      activitiesSubtitle: 'الأنشطة والفعاليات',
      activitiesTitle: 'أحدث الأنشطة',
      activitiesEmpty: 'لا توجد أنشطة منشورة حالياً. تابع التحديثات القادمة.',
      voiceSubtitle: 'المشاركة الشبابية',
      voiceTitle: 'فكرتك قد تكون مشروع الغد',
      voiceDesc:
        'هل لديك انشغال محلي، مبادرة، أو فكرة مشروع؟ مساحة صوت الشباب تتيح لك طرح مقترحك بسرية واحترام كامل للخصوصية.',
      voiceCta: 'شارك عبر صوت الشباب',
    },
    vision: {
      subtitle: 'الرؤية والرسالة',
      title: 'نحو جيل يصنع الحلول ولا يكتفي بالانتظار',
      intro:
        'تأسست NAWAT في المنيعة على قناعة راسخة: طاقات الشباب تحتاج إلى بيئة منظمة، أدوات رقمية حديثة، ومساحة موثوقة تحوّل الطموح إلى مشاريع قابلة للحياة.',
      missionTitle: 'رسالتنا',
      missionDesc:
        'بناء جسر عملي بين أفكار الشباب واحتياجات المجتمع المحلي عبر التكوين التقني، مرافقة المشاريع، وتعزيز ثقافة المبادرة المسؤولة.',
      pillars: [
        {
          title: 'المشاركة الشبابية الفاعلة',
          desc: 'إشراك الشباب في تشخيص التحديات المحلية واقتراح حلول واقعية بعيداً عن الخطابات النظرية.',
        },
        {
          title: 'التحول الرقمي',
          desc: 'نشر الثقافة الرقمية وتوظيف البرمجة والذكاء الاصطناعي في خدمة التعليم والخدمات المحلية.',
        },
        {
          title: 'الابتكار وريادة الأعمال',
          desc: 'دعم التفكير الإبداعي ومرافقة أصحاب الأفكار لبناء نماذج أولية ومشاريع ناشئة.',
        },
        {
          title: 'تطوير المهارات',
          desc: 'تأهيل الشباب بمهارات عملية مطلوبة في سوق العمل الحديث والعمل الحر.',
        },
        {
          title: 'التنمية المجتمعية',
          desc: 'إطلاق مبادرات تطوعية ومدنية منظمة تعزز التماسك والوعي في ولاية المنيعة.',
        },
        {
          title: 'دعم أفكار الشباب',
          desc: 'استقبال المقترحات، دراستها بجدية، وتوجيهها نحو التنفيذ الفعلي بشفافية.',
        },
      ],
    },
    programs: {
      subtitle: 'برامجنا',
      title: 'منظومة برامج NAWAT',
      intro:
        'خمسة برامج متخصصة مصممة لبناء الكفاءات الرقمية، تحفيز الابتكار، وإعطاء الشباب مساحة حقيقية للمشاركة والقيادة.',
      detailsHeading: 'تفاصيل المسار وأهدافه',
      participateCta: 'اقترح مبادرة ضمن هذا البرنامج',
    },
    initiatives: {
      subtitle: 'المبادرات والمشاريع',
      title: 'خارطة المبادرات في المنيعة',
      intro:
        'نلتزم بالشفافية الكاملة: كل مشروع يحمل حالته الحقيقية دون مبالغة أو وعود وهمية.',
      filters: {
        all: 'الكل',
        proposed: 'مبادرات مقترحة مستقبلاً',
        in_progress: 'قيد التطوير حالياً',
        completed: 'مشاريع منجزة',
      },
      statusLabels: {
        proposed: 'مبادرة مقترحة',
        in_progress: 'قيد التطوير',
        completed: 'منجز',
      } as Record<InitiativeStatus, string>,
      emptyCategory: 'لا توجد مشاريع في هذا التصنيف حالياً.',
      activitiesHeading: 'الأنشطة والفعاليات',
      upcomingBadge: 'قادم',
      completedBadge: 'منجز',
    },
    voice: {
      subtitle: 'صوت الشباب',
      title: 'شارك بفكرتك أو انشغالك',
      intro:
        'مساحة آمنة ومنظمة لشباب المنيعة لتقديم الانشغالات المحلية، اقتراح المبادرات، أو التعبير عن الرغبة في المشاركة. جميع البيانات الخاصة محمية ولا تُنشر للعموم.',
      privacyTitle: 'التزام الخصوصية والأمان',
      privacyDesc:
        'لا يتم عرض أي معلومات شخصية للزوار. يمكنك اختيار الإرسال بهوية مجهولة، وتخضع جميع المشاركات لمراجعة فريق الإدارة فقط.',
      form: {
        categoryLabel: 'نوع المشاركة',
        titleLabel: 'عنوان الفكرة أو الانشغال',
        titlePlaceholder: 'مثال: ورشة تكوين في الأمن السيبراني لطلبة الثانويات',
        descriptionLabel: 'التفاصيل والوصف',
        descriptionPlaceholder: 'اشرح الفكرة، المشكلة المحلية، أو المقترح بوضوح...',
        anonymousLabel: 'إرسال بشكل مجهول (إخفاء الاسم ومعلومات الاتصال)',
        nameLabel: 'الاسم الكامل (اختياري)',
        emailLabel: 'البريد الإلكتروني (اختياري للمتابعة)',
        phoneLabel: 'رقم الهاتف (اختياري)',
        submitBtn: 'إرسال المشاركة',
        submitting: 'جاري الإرسال...',
        successTitle: 'تم استلام مشاركتك بنجاح',
        successDesc:
          'شكراً لمساهمتك. ستُدرج مشاركتك ضمن قائمة المراجعة ("جديد") وستتم دراستها بجدية.',
        errorGeneric: 'تعذر إرسال المشاركة. يرجى التحقق من البيانات والمحاولة مجدداً.',
      },
      categories: {
        concern: 'انشغال محلي',
        initiative: 'اقتراح مبادرة',
        activity: 'اقتراح نشاط أو فعالية',
        idea: 'فكرة مبتكرة',
        participation: 'الرغبة في المشاركة والتطوع',
      } as Record<SubmissionCategory, string>,
    },
    about: {
      subtitle: 'عن المؤسس',
      title: 'القيادة والرؤية وراء NAWAT',
      editableNote:
        'ملاحظة: هذه المساحات مهيأة للتعديل المباشر من لوحة التحكم دون اختلاق أي معلومات أو إنجازات غير موثقة.',
      sections: {
        education: 'المسار الأكاديمي والتعليم',
        professional_background: 'الخبرة المهنية',
        digital_innovation: 'الخبرة في الابتكار الرقمي',
        projects_achievements: 'المشاريع والإنجازات',
        community_activities: 'الأنشطة المجتمعية',
        youth_vision: 'الرؤية لتطوير الشباب',
      },
    },
    contact: {
      subtitle: 'تواصل معنا',
      title: 'لنبني جسور التعاون',
      intro:
        'للاستفسارات الرسمية، الشراكات الجادة، أو التواصل المباشر مع إدارة منصة NAWAT في المنيعة.',
      emailLabel: 'البريد الإلكتروني الرسمي',
      locationLabel: 'المقر والموقع',
      socialLabel: 'المنصات الرسمية',
      socialPending: 'سيتم ربط الحسابات الرسمية فور تفعيلها.',
      form: {
        name: 'الاسم الكامل',
        email: 'البريد الإلكتروني',
        subject: 'الموضوع',
        message: 'الرسالة',
        submit: 'إرسال الرسالة',
        sending: 'جاري الإرسال...',
        successTitle: 'تم إرسال رسالتك بنجاح',
        successDesc: 'شكراً لتواصلك مع منصة NAWAT. سنرد عليك في أقرب وقت ممكن.',
      },
    },
    footer: {
      description:
        'منصة رقمية شبابية في ولاية المنيعة، الجزائر — مخصصة للابتكار، المهارات الرقمية، والمبادرات المجتمعية.',
      platformCol: 'المنصة',
      programsCol: 'البرامج',
      connectCol: 'المشاركة والتواصل',
      rights: '© 2026 منصة NAWAT — المنيعة، الجزائر. جميع الحقوق محفوظة.',
      adminLink: 'لوحة الإدارة',
    },
    submissionStatuses: {
      New: 'جديد',
      'Under Review': 'قيد المراجعة',
      'Accepted for Further Study': 'مقبول للدراسة',
      Completed: 'مكتمل',
      Rejected: 'مرفوض',
    } as Record<SubmissionStatus, string>,
  },

  fr: {
    brand: 'NAWAT',
    location: 'El Menia, Algérie',
    tagline: "L'avenir est un projet.",
    nav: {
      home: 'Accueil',
      vision: 'Notre Vision',
      programs: 'Programmes',
      initiatives: 'Initiatives & Projets',
      library: 'Bibliothèque',
      voice: 'Voix des Jeunes',
      about: 'À propos',
      contact: 'Contact',
    },
    hero: {
      badge: 'Plateforme Jeunesse Numérique • El Menia, Algérie',
      mainSlogan: 'المستقبل لا ينتظر أحداً، نحن نصنعه معاً.',
      secondarySlogan: "L'avenir n'attend personne — nous le construisons ensemble.",
      intro:
        "Une plateforme numérique indépendante dédiée à l'autonomisation des jeunes d'El Menia par l'innovation, la transformation numérique, le développement des compétences et l'action communautaire.",
      ctaVision: 'Découvrir notre vision',
      ctaVoice: 'Partager votre idée',
    },
    home: {
      programsSubtitle: 'Nos Piliers',
      programsTitle: "Cinq axes pour créer l'impact",
      programsDesc:
        "NAWAT s'articule autour de cinq programmes structurés alliant technologie, entrepreneuriat, engagement civique et talents créatifs.",
      explorePrograms: 'Explorer les programmes',
      initiativesSubtitle: 'Initiatives & Projets',
      initiativesTitle: "De l'idée à la réalisation",
      initiativesDesc:
        'Nous distinguons avec transparence les propositions futures, les projets en cours de développement et les réalisations achevées.',
      viewAllInitiatives: 'Voir toutes les initiatives',
      activitiesSubtitle: 'Activités & Événements',
      activitiesTitle: 'Dernières activités',
      activitiesEmpty: 'Aucune activité publiée pour le moment.',
      voiceSubtitle: 'Participation des Jeunes',
      voiceTitle: 'Votre idée peut devenir le projet de demain',
      voiceDesc:
        'Partagez une préoccupation locale, proposez une initiative ou exprimez votre souhait de participer en toute confidentialité.',
      voiceCta: 'Accéder à Voix des Jeunes',
    },
    vision: {
      subtitle: 'Vision & Mission',
      title: 'Former une génération qui bâtit des solutions',
      intro:
        "NAWAT est née à El Menia d'une conviction claire : le potentiel des jeunes mérite un cadre structuré, des outils modernes et un espace crédible.",
      missionTitle: 'Notre Mission',
      missionDesc:
        "Créer un pont concret entre les idées des jeunes et les besoins locaux grâce à la formation technique, l'incubation et l'action civique.",
      pillars: [
        {
          title: 'Participation des jeunes',
          desc: 'Impliquer les jeunes dans le diagnostic des défis locaux et la formulation de solutions pratiques.',
        },
        {
          title: 'Transformation numérique',
          desc: "Diffuser la culture numérique, la programmation et l'IA au service du développement local.",
        },
        {
          title: 'Innovation & Entrepreneuriat',
          desc: 'Accompagner les idées prometteuses vers des prototypes et projets viables.',
        },
        {
          title: 'Développement des compétences',
          desc: 'Renforcer les aptitudes techniques, créatives et de leadership.',
        },
        {
          title: 'Développement communautaire',
          desc: 'Promouvoir le bénévolat organisé et les initiatives sociales à El Menia.',
        },
        {
          title: 'Soutien aux idées jeunes',
          desc: 'Étudier chaque proposition avec sérieux et confidentialité.',
        },
      ],
    },
    programs: {
      subtitle: 'Nos Programmes',
      title: 'Les 5 Piliers de NAWAT',
      intro:
        "Cinq axes complémentaires conçus pour développer les compétences numériques, stimuler l'innovation et amplifier la voix des jeunes.",
      detailsHeading: 'Objectifs & Axes Clés',
      participateCta: 'Proposer une initiative dans ce programme',
    },
    initiatives: {
      subtitle: 'Initiatives & Projets',
      title: "Carte des initiatives à El Menia",
      intro:
        'Transparence totale : chaque projet affiche son statut réel sans exagération.',
      filters: {
        all: 'Tout',
        proposed: 'Propositions futures',
        in_progress: 'En développement',
        completed: 'Projets achevés',
      },
      statusLabels: {
        proposed: 'Proposition future',
        in_progress: 'En développement',
        completed: 'Achevé',
      } as Record<InitiativeStatus, string>,
      emptyCategory: 'Aucun projet dans cette catégorie pour le moment.',
      activitiesHeading: 'Activités & Événements',
      upcomingBadge: 'À venir',
      completedBadge: 'Terminé',
    },
    voice: {
      subtitle: 'Voix des Jeunes',
      title: 'Partagez votre idée ou préoccupation',
      intro:
        "Un espace sûr et structuré pour les jeunes d'El Menia. Vos données privées restent strictement confidentielles.",
      privacyTitle: 'Protection de la vie privée',
      privacyDesc:
        'Aucune donnée personnelle n’est exposée publiquement. Vous pouvez soumettre de manière anonyme.',
      form: {
        categoryLabel: 'Catégorie',
        titleLabel: 'Titre',
        titlePlaceholder: 'Ex : Atelier de cybersécurité pour les lycéens',
        descriptionLabel: 'Description détaillée',
        descriptionPlaceholder: 'Décrivez votre idée, préoccupation ou proposition...',
        anonymousLabel: 'Soumettre de manière anonyme',
        nameLabel: 'Nom complet (optionnel)',
        emailLabel: 'E-mail (optionnel)',
        phoneLabel: 'Téléphone (optionnel)',
        submitBtn: 'Envoyer la contribution',
        submitting: 'Envoi en cours...',
        successTitle: 'Contribution enregistrée',
        successDesc: 'Merci. Votre soumission a été enregistrée avec le statut « Nouveau ».',
        errorGeneric: 'Erreur lors de l’envoi. Veuillez vérifier les champs.',
      },
      categories: {
        concern: 'Préoccupation locale',
        initiative: 'Suggestion d’initiative',
        activity: 'Proposition d’activité',
        idea: 'Idée innovante',
        participation: 'Souhait de participation',
      } as Record<SubmissionCategory, string>,
    },
    about: {
      subtitle: 'À propos',
      title: 'Le fondateur derrière NAWAT',
      editableNote:
        'Note : Ces sections sont modifiables depuis le tableau de bord administrateur sans aucune information inventée.',
      sections: {
        education: 'Formation académique',
        professional_background: 'Parcours professionnel',
        digital_innovation: 'Expérience en innovation numérique',
        projects_achievements: 'Projets & Réalisations',
        community_activities: 'Activités communautaires',
        youth_vision: 'Vision pour la jeunesse',
      },
    },
    contact: {
      subtitle: 'Contact',
      title: 'Entrer en contact',
      intro:
        "Pour toute demande officielle, collaboration ou question concernant la plateforme NAWAT à El Menia.",
      emailLabel: 'E-mail officiel',
      locationLabel: 'Localisation',
      socialLabel: 'Réseaux officiels',
      socialPending: 'Les liens officiels seront publiés dès leur activation.',
      form: {
        name: 'Nom complet',
        email: 'Adresse e-mail',
        subject: 'Objet',
        message: 'Message',
        submit: 'Envoyer le message',
        sending: 'Envoi...',
        successTitle: 'Message envoyé',
        successDesc: 'Merci de nous avoir contactés. Nous vous répondrons rapidement.',
      },
    },
    footer: {
      description:
        "Plateforme numérique jeunesse à El Menia, Algérie — dédiée à l'innovation, aux compétences et aux initiatives communautaires.",
      platformCol: 'Plateforme',
      programsCol: 'Programmes',
      connectCol: 'Participation',
      rights: '© 2026 NAWAT — El Menia, Algérie. Tous droits réservés.',
      adminLink: 'Administration',
    },
    submissionStatuses: {
      New: 'Nouveau',
      'Under Review': 'En révision',
      'Accepted for Further Study': 'Accepté pour étude',
      Completed: 'Terminé',
      Rejected: 'Rejeté',
    } as Record<SubmissionStatus, string>,
  },

  en: {
    brand: 'NAWAT',
    location: 'El Menia, Algeria',
    tagline: 'The future is a project.',
    nav: {
      home: 'Home',
      vision: 'Our Vision',
      programs: 'Our Program',
      initiatives: 'Initiatives & Projects',
      library: 'Library',
      voice: 'Youth Voice',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      badge: 'Youth Digital Platform • El Menia, Algeria',
      mainSlogan: 'المستقبل لا ينتظر أحداً، نحن نصنعه معاً.',
      secondarySlogan: "The future waits for no one — we build it together.",
      intro:
        'An independent digital platform empowering youth in El Menia through innovation, digital transformation, skills development, and purposeful community initiatives.',
      ctaVision: 'Explore Our Vision',
      ctaVoice: 'Share Your Idea',
    },
    home: {
      programsSubtitle: 'Program Pillars',
      programsTitle: 'Five Tracks Building Impact',
      programsDesc:
        'NAWAT operates through five structured pillars uniting technology, entrepreneurship, civic participation, and creative talent.',
      explorePrograms: 'Explore All Programs',
      initiativesSubtitle: 'Initiatives & Projects',
      initiativesTitle: 'From Concept to Execution',
      initiativesDesc:
        'We present every initiative transparently—clearly separating future proposals, active developments, and completed projects.',
      viewAllInitiatives: 'View All Initiatives',
      activitiesSubtitle: 'Activities & Events',
      activitiesTitle: 'Latest Activities',
      activitiesEmpty: 'No published activities yet. Stay tuned for upcoming updates.',
      voiceSubtitle: 'Youth Participation',
      voiceTitle: "Today's Ideas, Tomorrow's Projects",
      voiceDesc:
        'Have a local concern, initiative proposal, or innovative idea? Youth Voice lets you submit securely with full privacy protection.',
      voiceCta: 'Open Youth Voice',
    },
    vision: {
      subtitle: 'Our Vision & Mission',
      title: 'Empowering a Generation That Builds Solutions',
      intro:
        'NAWAT was founded in El Menia on a clear principle: young talent needs structured direction, modern digital tools, and a credible space to turn ambition into real projects.',
      missionTitle: 'Our Mission',
      missionDesc:
        'Bridging youth ideas and local community needs through technical training, project incubation, and organized civic action.',
      pillars: [
        {
          title: 'Youth Participation',
          desc: 'Engaging young people in diagnosing local challenges and crafting realistic solutions.',
        },
        {
          title: 'Digital Transformation',
          desc: 'Advancing programming, AI literacy, and modern digital capabilities across El Menia.',
        },
        {
          title: 'Innovation & Entrepreneurship',
          desc: 'Guiding promising ideas from early concepts to viable prototypes and startups.',
        },
        {
          title: 'Skills Development',
          desc: 'Equipping youth with practical technical, creative, and leadership competencies.',
        },
        {
          title: 'Community Development',
          desc: 'Organizing purposeful volunteering and civic initiatives with lasting local value.',
        },
        {
          title: 'Supporting Young Ideas',
          desc: 'Reviewing every submission seriously and confidentially for real-world follow-through.',
        },
      ],
    },
    programs: {
      subtitle: 'Our Program',
      title: 'The Five Pillars of NAWAT',
      intro:
        'Five dedicated tracks designed to cultivate digital mastery, spark entrepreneurship, and amplify youth participation.',
      detailsHeading: 'Track Scope & Objectives',
      participateCta: 'Propose an initiative for this track',
    },
    initiatives: {
      subtitle: 'Initiatives & Projects',
      title: 'Initiatives Roadmap in El Menia',
      intro:
        'Full transparency: every initiative displays its real status without inflated claims.',
      filters: {
        all: 'All',
        proposed: 'Proposed Future Initiatives',
        in_progress: 'Under Development',
        completed: 'Completed Projects',
      },
      statusLabels: {
        proposed: 'Proposed Future',
        in_progress: 'Under Development',
        completed: 'Completed',
      } as Record<InitiativeStatus, string>,
      emptyCategory: 'No projects in this status yet.',
      activitiesHeading: 'Activities & Events',
      upcomingBadge: 'Upcoming',
      completedBadge: 'Completed',
    },
    voice: {
      subtitle: 'Youth Voice',
      title: 'Share Your Idea or Local Concern',
      intro:
        'A secure, structured channel for El Menia youth to submit local concerns, propose initiatives, or volunteer. Private contact details are never exposed publicly.',
      privacyTitle: 'Privacy & Data Protection',
      privacyDesc:
        'Submitted personal details are strictly private and visible only to authorized NAWAT administrators. Anonymous submissions are supported.',
      form: {
        categoryLabel: 'Submission Type',
        titleLabel: 'Title',
        titlePlaceholder: 'e.g. Cybersecurity fundamentals workshop for high school students',
        descriptionLabel: 'Detailed Description',
        descriptionPlaceholder: 'Describe your idea, local challenge, or proposal clearly...',
        anonymousLabel: 'Submit anonymously (hide name and contact info)',
        nameLabel: 'Full Name (optional)',
        emailLabel: 'Email Address (optional for follow-up)',
        phoneLabel: 'Phone Number (optional)',
        submitBtn: 'Submit to Youth Voice',
        submitting: 'Submitting...',
        successTitle: 'Submission Received',
        successDesc:
          'Thank you for contributing. Your submission has been logged as "New" for review.',
        errorGeneric: 'Unable to submit. Please check your inputs and try again.',
      },
      categories: {
        concern: 'Local Concern',
        initiative: 'Initiative Suggestion',
        activity: 'Activity Proposal',
        idea: 'Innovative Idea',
        participation: 'Interest in Participating',
      } as Record<SubmissionCategory, string>,
    },
    about: {
      subtitle: 'About',
      title: 'The Founder & Vision Behind NAWAT',
      editableNote:
        'Note: These sections are editable placeholders managed from the Admin Dashboard—no unverified information is invented.',
      sections: {
        education: 'Education',
        professional_background: 'Professional Background',
        digital_innovation: 'Digital Innovation Experience',
        projects_achievements: 'Projects & Achievements',
        community_activities: 'Community Activities',
        youth_vision: 'Vision for Youth Development',
      },
    },
    contact: {
      subtitle: 'Contact',
      title: 'Connect With NAWAT',
      intro:
        'For official inquiries, collaborations, or direct communication with the NAWAT team in El Menia.',
      emailLabel: 'Official Email',
      locationLabel: 'Location',
      socialLabel: 'Official Channels',
      socialPending: 'Official social links will appear here once activated.',
      form: {
        name: 'Full Name',
        email: 'Email Address',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Message',
        sending: 'Sending...',
        successTitle: 'Message Sent',
        successDesc: 'Thank you for reaching out to NAWAT. We will respond shortly.',
      },
    },
    footer: {
      description:
        'A youth digital platform in El Menia, Algeria — dedicated to innovation, digital skills, and community initiatives.',
      platformCol: 'Platform',
      programsCol: 'Programs',
      connectCol: 'Participate',
      rights: '© 2026 NAWAT — El Menia, Algeria. All rights reserved.',
      adminLink: 'Admin Dashboard',
    },
    submissionStatuses: {
      New: 'New',
      'Under Review': 'Under Review',
      'Accepted for Further Study': 'Accepted for Further Study',
      Completed: 'Completed',
      Rejected: 'Rejected',
    } as Record<SubmissionStatus, string>,
  },
} as const;
