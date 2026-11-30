// Données du site (ex-assets/data.js). Les actualités sont fournies par ./news.js.
export const siteData = {
  // Hero media can be switched to "video", "images", or "both" by the future CMS.
  heroMedia: {
    displayMode: "video",
    slides: [
      { id: "hero-video", type: "video", src: "Fos-Agri.mp4", mimeType: "video/mp4" },
      { id: "hero-image-1", type: "image", src: "assets/images/hero-1.jpg" },
      { id: "hero-image-2", type: "image", src: "assets/images/hero-2.jpg" },
      { id: "hero-image-3", type: "image", src: "assets/images/hero-3.webp" },
      { id: "hero-image-4", type: "image", src: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  translations: {
    fr: {
      nav: {
        home: "Accueil",
        foundation: "La Fondation",
        about: "La Fondation",
        services: "Prestations",
        news: "Actualités",
        events: "Agenda solidaire",
        contact: "Contact",
        member: "Espace adhérent",
        memberSpace: "Espace adhérent"
      },
      hero: {
        eyebrow: "Solidaires par nature",
        title: "L'engagement au service de celles et ceux qui cultivent l'avenir.",
        description: "Chaque prestation, chaque initiative et chaque partenariat reflètent notre ambition de bâtir une action sociale d'excellence, innovante, inclusive et durable, au service des adhérents et de leurs familles.",
        ctaPrincipal: "Découvrir nos prestations",
        ctaSecondary: "Actualité FOS",
        ctaServices: "Découvrir les services",
        ctaContact: "Nous contacter"
      },
      about: {
        tag: "La Fondation",
        title: "Un accompagnement social structuré, proche et national",
        body: "La Fondation pour la promotion des œuvres sociales du personnel du ministère de l'Agriculture centralise des prestations, des conventions et des programmes solidaires de FOS-Agri.",
        missionTitle: "Mission",
        missionBody: "Améliorer les conditions de vie et de travail du personnel de Département de l'Agriculture et de favoriser leur épanouissement.",
        scopeTitle: "Périmètre",
        scope1: "Prévoyance médico-sociale",
        scope2: "Culture, loisirs et voyages",
        scope3: "Appui à la scolarisation et à la formation",
        scope4: "Accès au logement",
        scope5: "Appui aux projets personnels",
        scope6: "Services du quotidien",
        promiseTitle: "Promesse",
        promiseBody: "Donner un nouvel élan aux œuvres sociales et permettre au Département de marquer un saut qualitatif dans le développement de l'action sociale tout en favorisant les meilleures conditions pour l'épanouissement du personnel."
      },
      wafaIma: {
        title: "Contactez Wafa IMA :"
      },
      services: {
        tag: "Prestations",
        title: "Tout un écosystème de soutien",
        link: "Accéder à l'espace adhérent"
      },
      news: {
        tag: "Actualités",
        title: "Les infos FOS-Agri",
        more: "Plus d'actualités"
      },
      events: {
        tag: "Agenda solidaire",
        title: "Campagnes, rencontres et évènements phares",
        subtitle: "Sélection d'événements et d'initiatives de FOS-Agri.",
        viewAllLink: "Voir tout l'agenda",
        calendar: "Calendrier",
        legendUpcoming: "Événements à venir",
        legendImportant: "Événements importants",
        legendPast: "Passé",
        hint: "Cliquez sur une date pour voir les événements prévus pour ce jour.",
        tabUpcoming: "À venir",
        tabPast: "Historique",
        viewAll: "Voir tous les événements à venir"
      },
      testimonials: {
        tag: "Témoignages",
        previous: "Témoignage précédent",
        next: "Témoignage suivant",
        pagination: "Choisir un témoignage"
      },
      map: {
        tag: "Présence nationale",
        title: "Une couverture territoriale assurant une représentation de proximité",
        subtitle: "Sélectionnez une région pour prendre connaissance de notre représentant"
      },
      region: {
        contact: "Contacter la délégation",
        relay: "Relais régional",
        relayPending: "en cours de désignation",
        relayCall: "Appeler le relais régional",
        contactShort: "Contacter",
        call: "Appeler",
        close: "Fermer"
      },
      member: {
        memberTag: "Espace adhérent",
        memberTitle: "Consulter l'extranet et les services personnalisés",
        memberBody: "Retrouvez les prestations, conventions et informations pratiques de l'espace adhérent FOS-Agri.",
        memberCta: "Accéder à l'extranet",
        clubTag: "Club Agri",
        clubTitle: "Découvrir les avantages et les partenariats",
        clubBody: "Explorez les conventions, avantages et opportunités liés au Club Agri et aux partenaires.",
        clubCta: "Accéder au Club AGRI"
      },
      partners: {
        tag: "Partenaires",
        title: "Un réseau solide, qui renforce l'impact de nos programmes"
      },
      contact: {
        tag: "Contact",
        phone1: "+212 5 37 77 47 48",
        address: "461 Avenue Hassan II, Agdal - Rabat"
      },
      stats: {
        tag: "Chiffres clés",
        title: "Une fondation dynamique et engagée",
        members: "Adhérents actifs",
        conventions: "Conventions signées",
        coverage: "Couverture nationale",
        budget: "Budget investi",
        school: {
          label: "Bourses et aides scolaires"
        }
      },
      footer: {
        about: "Fondation pour la Promotion des Œuvres Sociales du Personnel du Ministère de l'Agriculture et de la Pêche Maritime - Département de l'Agriculture",
        usefulTitle: "Liens utiles",
        useful1: "Appels d'offres",
        useful4: "Recrutement et carrières",
        useful2: "FAQ",
        useful3: "Newsletter",
        quickTitle: "Accès rapide",
        quick1: "Espace adhérent",
        quick2: "Prestations",
        quick3: "Espace documentaire",
        callAria: "Appeler la Fondation",
        contactTitle: "Coordonnées",
        copy: "© 2026 FOS-Agri - Ministère de l'Agriculture",
        credit: "Powered by <a href='https://neonovia.com/' target='_blank' rel='noopener noreferrer'>NEONOVIA</a>",
        legal: "© 2025 FOS-Agri. Tous droits réservés.",
        privacy: "Confidentialité",
        terms: "Mentions légales"
      },
      pages: {
        adherent: {
          kicker: "Espace adhérent",
          title: "Un espace d'information et d'orientation pour les adhérents",
          intro: "Retrouvez ici les repères utiles pour accéder aux prestations, suivre les conventions et prendre contact avec FOS-Agri.",
          cta: "Contacter FOS-Agri",
          card1Title: "Accéder aux prestations",
          card1Body: "Identifiez rapidement les services, les aides et les conventions adaptés à votre situation et à celle de votre famille.",
          card2Title: "Suivre les conventions",
          card2Body: "Consultez les dispositifs en cours, les partenaires disponibles et les informations pratiques utiles à vos démarches.",
          card3Title: "Obtenir un accompagnement",
          card3Body: "Les équipes FOS-Agri restent à votre écoute pour vous orienter, vous informer et faciliter vos demandes."
        },
        club: {
          kicker: "Club Agri",
          title: "Des avantages négociés avec nos partenaires",
          intro: "Le Club Agri rassemble des conventions, des offres préférentielles et des opportunités utiles aux adhérents de FOS-Agri.",
          cta: "Accéder au Club AGRI",
          card1Title: "Offres partenaires",
          card1Body: "Retrouvez des services, des remises et des avantages négociés auprès d'un réseau de partenaires fiables.",
          card2Title: "Avantages négociés",
          card2Body: "Profitez d'accords préférentiels pensés pour les adhérents, leurs familles et leurs besoins du quotidien.",
          card3Title: "Un réseau utile au quotidien",
          card3Body: "Le Club Agri rapproche les adhérents d'un écosystème de partenaires publics et privés mobilisés à leurs côtés."
        }
      },
      formNotice: "Votre message a bien été envoyé. Nous vous recontacterons rapidement."
    },
    ar: {
      nav: {
        home: "الرئيسية",
        foundation: "المؤسسة",
        about: "المؤسسة",
        services: "الخدمات",
        news: "المستجدات",
        events: "الأجندة التضامنية",
        contact: "اتصل بنا",
        member: "فضاء المنخرط",
        memberSpace: "فضاء المنخرط"
      },
      hero: {
        eyebrow: "متضامنون بالفطرة",
        title: "التزام في خدمة من يزرعون المستقبل.",
        description: "تعكس كل خدمة وكل مبادرة وكل شراكة طموحنا في بناء عمل اجتماعي متميز، مبتكر، شامل ومستدام، في خدمة المنخرطين وأسرهم.",
        ctaPrincipal: "اكتشف خدماتنا",
        ctaSecondary: "أخبار المؤسسة",
        ctaServices: "اكتشف الخدمات",
        ctaContact: "تواصل معنا"
      },
      about: {
        tag: "المؤسسة",
        title: "مواكبة اجتماعية منظمة وقريبة وعلى الصعيد الوطني",
        body: "تجمع مؤسسة النهوض بالأعمال الاجتماعية لموظفي وزارة الفلاحة مختلف الخدمات والاتفاقيات والبرامج التضامنية لمؤسسة فوس-أكري.",
        missionTitle: "المهمة",
        missionBody: "تحسين ظروف عيش وعمل موظفي قطاع الفلاحة والعمل على تحقيق ازدهارهم.",
        scopeTitle: "مجالات التدخل",
        scope1: "الوقاية الطبية والاجتماعية",
        scope2: "الثقافة والترفيه والأسفار",
        scope3: "دعم التمدرس والتكوين",
        scope4: "الولوج إلى السكن",
        scope5: "دعم المشاريع الشخصية",
        scope6: "خدمات الحياة اليومية",
        promiseTitle: "وعدنا",
        promiseBody: "إعطاء نفس جديد للأعمال الاجتماعية وتمكين القطاع من تحقيق نقلة نوعية في تطوير العمل الاجتماعي، مع توفير أفضل الظروف لازدهار الموظفين."
      },
      wafaIma: {
        title: "اتصلوا بـ Wafa IMA:"
      },
      services: {
        tag: "الخدمات",
        title: "منظومة متكاملة للدعم",
        link: "الدخول إلى فضاء المنخرط"
      },
      news: {
        tag: "المستجدات",
        title: "أخبار فوس-أكري",
        more: "المزيد من الأخبار"
      },
      events: {
        tag: "الأجندة التضامنية",
        title: "حملات ولقاءات وأحداث بارزة",
        subtitle: "مجموعة من الأحداث والمبادرات الميدانية لمؤسسة فوس-أكري.",
        viewAllLink: "عرض الأجندة كاملة",
        calendar: "المفكرة",
        legendUpcoming: "أحداث قادمة",
        legendImportant: "أحداث هامة",
        legendPast: "أحداث سابقة",
        hint: "انقر على تاريخ لعرض الأحداث المقررة في ذلك اليوم.",
        tabUpcoming: "قادمة",
        tabPast: "الأرشيف",
        viewAll: "عرض جميع الأحداث القادمة"
      },
      testimonials: {
        tag: "شهادات",
        previous: "الشهادة السابقة",
        next: "الشهادة التالية",
        pagination: "اختيار شهادة"
      },
      map: {
        tag: "الحضور الوطني",
        title: "تغطية ترابية تضمن تمثيلية القرب",
        subtitle: "اختر جهة للتعرف على ممثلنا"
      },
      region: {
        contact: "اتصل بالمندوبية",
        relay: "المنسق الجهوي",
        relayPending: "قيد التعيين",
        relayCall: "الاتصال بالمنسق الجهوي",
        contactShort: "اتصل",
        call: "اتصل هاتفيا",
        close: "إغلاق"
      },
      member: {
        memberTag: "فضاء المنخرط",
        memberTitle: "الاطلاع على الإكسترانت والخدمات المخصصة",
        memberBody: "اعثر على الخدمات والاتفاقيات والمعلومات العملية داخل فضاء المنخرط فوس-أكري.",
        memberCta: "الدخول إلى الإكسترانت",
        clubTag: "كلوب أكري",
        clubTitle: "اكتشف الامتيازات والشراكات",
        clubBody: "استكشف الاتفاقيات والامتيازات والفرص المرتبطة بكلوب أكري والشركاء.",
        clubCta: "عرض الشركاء"
      },
      partners: {
        tag: "الشركاء",
        title: "شبكة متينة تعزز أثر برامجنا"
      },
      contact: {
        tag: "اتصل بنا",
        phone1: "+212 5 37 77 47 48",
        address: "461 شارع الحسن الثاني، أكدال - الرباط"
      },
      stats: {
        tag: "أرقام رئيسية",
        title: "مؤسسة ديناميكية وملتزمة",
        members: "منخرط نشط",
        conventions: "اتفاقية موقعة",
        coverage: "تغطية وطنية",
        budget: "ميزانية مستثمرة",
        school: {
          label: "المنح والمساعدات المدرسية"
        }
      },
      footer: {
        about: "مؤسسة النهوض بالأعمال الاجتماعية لموظفي وزارة الفلاحة والصيد البحري - قطاع الفلاحة",
        usefulTitle: "روابط مفيدة",
        useful1: "طلبات العروض",
        useful4: "التوظيف والمسارات المهنية",
        useful2: "الأسئلة الشائعة",
        useful3: "النشرة الإخبارية",
        quickTitle: "ولوج سريع",
        quick1: "فضاء المنخرط",
        quick2: "الخدمات",
        quick3: "الفضاء الوثائقي",
        callAria: "اتصل بالمؤسسة",
        contactTitle: "بيانات الاتصال",
        copy: "© 2026 فوس-أكري - وزارة الفلاحة",
        credit: "Powered by <a href='https://neonovia.com/' target='_blank' rel='noopener noreferrer'>NEONOVIA</a>",
        legal: "© 2025 فوس-أكري. جميع الحقوق محفوظة.",
        privacy: "الخصوصية",
        terms: "إشعار قانوني"
      },
      pages: {
        adherent: {
          kicker: "فضاء المنخرط",
          title: "فضاء للإعلام والتوجيه لفائدة المنخرطين",
          intro: "اعثروا هنا على المعالم الأساسية للولوج إلى الخدمات وتتبع الاتفاقيات وأخذ الاتصال بمؤسسة فوس-أكري.",
          cta: "الاتصال بفوس-أكري",
          card1Title: "الولوج إلى الخدمات",
          card1Body: "تعرفوا بسرعة على الخدمات والمساعدات والاتفاقيات الملائمة لوضعيتكم ووضعية أسركم.",
          card2Title: "تتبع الاتفاقيات",
          card2Body: "اطلعوا على الأجهزة الجارية والشركاء المتاحين والمعطيات العملية المفيدة لمساطركم.",
          card3Title: "الحصول على المواكبة",
          card3Body: "تبقى فرق فوس-أكري رهن إشارتكم للتوجيه والإخبار وتسهيل معالجة طلباتكم."
        },
        club: {
          kicker: "كلوب أكري",
          title: "امتيازات تم التفاوض بشأنها مع شركائنا",
          intro: "يجمع كلوب أكري اتفاقيات وعروضا تفضيلية وفرصا عملية مفيدة لمنخرطي فوس-أكري.",
          cta: "عرض الشركاء",
          card1Title: "عروض الشركاء",
          card1Body: "اكتشفوا خدمات وتخفيضات وامتيازات تم التفاوض بشأنها مع شبكة من الشركاء الموثوقين.",
          card2Title: "امتيازات تفاوضية",
          card2Body: "استفيدوا من اتفاقيات تفضيلية موجهة للمنخرطين وأسرهم واحتياجاتهم اليومية.",
          card3Title: "شبكة مفيدة يوميا",
          card3Body: "يقرب كلوب أكري المنخرطين من منظومة من الشركاء العموميين والخواص المجندين إلى جانبهم."
        }
      },
      formNotice: "تم إرسال رسالتكم بنجاح. سنتواصل معكم في أقرب وقت."
    },
    zgh: {
      nav: {
        home: "ⴰⵙⵏⵓⴱⴳ",
        foundation: "ⵜⴰⴷⵓⵙⵉ",
        about: "ⵜⴰⴷⵓⵙⵉ",
        services: "ⵉⵎⴰⵍⴰⵙⵙⵏ",
        news: "ⵉⵎⵉⵏⵉⴷⵏ",
        events: "ⴰⵎⵙⴰⵔⵓ ⵏ ⵜⵎⵙⵙⵉ",
        contact: "ⴰⵎⵢⴰⵡⴰⴹ",
        member: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ",
        memberSpace: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ"
      },
      hero: {
        eyebrow: "ⵏⴻⵜⵜⵎⵓⵏ ⵙ ⵜⴰⴱⵉⵄⵜ",
        title: "ⴰⵣⴷⴰⵢ ⴳ ⵓⵙⵙⴼⵍⴷ ⵏ ⵡⵉⵏⵏⴰ ⴷ ⵜⵉⵏⵏⴰ ⵉⵙⵙⴽⵔⵏ ⴰⵣⴰⵍ ⵏ ⵉⵎⴰⵍ.",
        description: "ⴽⵓ ⴰⵎⴰⵍⴰⵙ, ⴽⵓ ⵜⴰⵙⵓⵜⵔⵜ ⴷ ⴽⵓ ⴰⵎⵛⵉⵡⵔ ⵉⵙⴽⴰⵏⴰⵢ ⴰⵎⵓⵔ ⵏⵏⵖ ⵉ ⵓⴱⵏⵉ ⵏ ⵓⵎⵓⵔⵙ ⴰⵏⴰⵎⵓⵏ ⵏ ⵜⴼⵓⵍⴽⵉ, ⴰⵎⴰⵢⵏⵓ, ⴰⵎⴰⵙⴰⵢ ⴷ ⴰⵎⵙⴷⵓⵙ, ⴳ ⵓⵙⵙⴼⵍⴷ ⵏ ⵉⵎⵓⵏⵏ ⴷ ⵜⵡⴰⵛⵓⵍⵉⵏ ⵏⵏⵙⵏ.",
        ctaPrincipal: "ⵙⵙⵏ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵏⵏⵖ",
        ctaSecondary: "ⵉⵎⵉⵏⵉⴷⵏ ⵏ FOS-Agri",
        ctaServices: "ⵙⵙⵏ ⵉⵎⴰⵍⴰⵙⵙⵏ",
        ctaContact: "ⴰⵎⵢⴰⵡⴰⴹ ⴷ ⵏⴽⴽⵏⵉ"
      },
      about: {
        tag: "ⵜⴰⴷⵓⵙⵉ",
        title: "ⴰⵎⵎⴰⵏ ⴰⵏⵎⴰⵍⴰⵏ ⵉⵍⵍⴰⵏ ⵉⵣⴷⵉ ⴷ ⴰⵎⵓⵔⴰⵏ",
        body: "ⵜⴰⴷⵓⵙⵉ ⵏ ⵓⵙⵙⴼⵍⴷ ⵏ ⵉⴳⵓⵍⵏ ⵉⵏⵎⴰⵍⴰⵏ ⵏ ⵓⵎⴷⴰⵏ ⵏ ⵜⴰⵎⴰⵣⵔⵜ ⵏ ⵜⴼⵍⴰⵃⵜ ⵜⵙⵎⵓⵏ ⵉⵎⴰⵍⴰⵙⵙⵏ, ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⴷ ⵉⵙⵏⴰⵎⴰⵍⵏ ⵏ FOS-Agri.",
        missionTitle: "ⵜⴰⵡⵓⵔⵉ",
        missionBody: "ⴰⵙⵖⵓⴷⵓ ⵏ ⵜⵙⴰⴳⴰⵡⵉⵏ ⵏ ⵜⵓⴷⵔⵜ ⴷ ⵜⵡⵓⵔⵉ ⵏ ⵉⵎⵙⵡⵓⵔⵉⵢⵏ ⵏ ⵓⴳⵣⵣⵓⵎ ⵏ ⵜⴼⵍⴰⵃⵜ ⴷ ⵓⵙⵎⵖⵓⵔ ⵏ ⵓⴼⵓⵍⴽⵉ ⵏⵏⵙⵏ.",
        scopeTitle: "ⵜⴰⵙⵉⵔⵜ",
        scope1: "ⵜⴰⴼⵔⴰⵙⵜ ⵜⴰⴷⴰⵡⵙⴰⵏⵜ",
        scope2: "ⵜⴰⴷⵍⵙⴰ, ⴰⵙⴰⵢⵔⴰⵔ ⴷ ⵉⵙⵉⴽⵍⵏ",
        scope3: "ⴰⵙⴳⵎⵉ ⴷ ⵜⵙⴳⵎⵉ",
        scope4: "ⴰⴽⵛⵓⵎ ⵖⵔ ⵜⴰⴷⴷⴰⵔⵜ",
        scope5: "ⵉⵙⵏⴼⴰⵔⵏ ⵉⵎⴰⵏⴰⵡⵏ",
        scope6: "ⵉⵎⴰⵍⴰⵙⵙⵏ ⵏ ⵓⵙⵙ ⵙ ⵡⴰⵙⵙ",
        promiseTitle: "ⴰⵍⵍⴰⵍ ⵏⵏⵖ",
        promiseBody: "ⴰⴼⴽⴰ ⵏ ⵜⵓⴷⵔⵜ ⵜⴰⵎⴰⵢⵏⵓⵜ ⵉ ⵉⴳⵓⵍⵏ ⵉⵏⵎⴰⵍⴰⵏ ⴷ ⵓⵙⵙⵓⴷⵓ ⵏ ⵓⴳⵣⵣⵓⵎ ⴰⴷ ⵉⵙⴽⵔ ⴰⵙⵓⵔⴼ ⴰⵎⵇⵇⵔⴰⵏ ⴳ ⵓⵙⵏⴼⵍⵓⵍ ⵏ ⵜⵡⵓⵔⵉ ⵜⴰⵏⵎⴰⵍⴰⵏⵜ, ⵙ ⵓⵙⵡⵊⴷ ⵏ ⵜⵙⴰⴳⴰⵡⵉⵏ ⵉⴼⵓⵍⴽⵉⵏ ⵉ ⵓⵙⵎⵖⵓⵔ ⵏ ⵉⵎⵙⵡⵓⵔⵉⵢⵏ."
      },
      wafaIma: {
        title: "ⵎⵢⴰⵡⴰⵍⴰⵜ ⴷ Wafa IMA :"
      },
      services: {
        tag: "ⵉⵎⴰⵍⴰⵙⵙⵏ",
        title: "ⴰⴽⴽⵯ ⴰⵏⴰⵎⵎⴰⵙ ⵏ ⵓⵎⵎⴰⵏ",
        link: "ⴽⵛⵎ ⵖⵔ ⵓⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ"
      },
      news: {
        tag: "ⵉⵎⵉⵏⵉⴷⵏ",
        title: "ⵉⵏⴼⵓⵙⵏ ⵏ FOS-Agri",
        more: "ⵓⴳⴳⴰⵔ ⵏ ⵉⵎⵉⵏⵉⴷⵏ"
      },
      events: {
        tag: "ⴰⵎⵙⴰⵔⵓ ⵏ ⵜⵎⵙⵙⵉ",
        title: "ⵜⵉⵎⵙⵙⵓⵔⴰ, ⵉⵎⵙⵉⵡⵏ ⴷ ⵜⵎⵙⴽⵔⵉⵏ ⵜⵉⵎⵇⵇⵔⴰⵏⵉⵏ",
        subtitle: "ⴰⴼⵔⴰⵏ ⵏ ⵉⵙⴳⵔⴰⵡⵏ ⴷ ⵉⵙⵏⴽⴻⵔⵏ ⵏ FOS-Agri.",
        viewAllLink: "ⵙⵙⵏ ⴰⵎⵙⴰⵔⵓ ⴽⵓⵍⵍⵓ",
        calendar: "ⴰⵡⵉⵏⴰⵙ",
        legendUpcoming: "ⵉⵙⴳⵔⴰⵡⵏ ⵉⴷ ⴷⴷⵓⵏ",
        legendImportant: "ⵉⵙⴳⵔⴰⵡⵏ ⵉⵅⴰⵜⴰⵔⵏ",
        legendPast: "ⵉⵣⵔⵉ",
        hint: "ⴽⴽⵉ ⵅⴼ ⵓⵙⴰⴽⵓⴷ ⴰⴷ ⵜⵥⵕⵜ ⵉⵙⴳⵔⴰⵡⵏ ⵏ ⵡⴰⵙⵙ.",
        tabUpcoming: "ⵉⴷ ⴷⴷⵓⵏ",
        tabPast: "ⴰⵎⴰⵣⵔⴰⵢ",
        viewAll: "ⵙⵙⵏ ⴽⵓⵍⵍⵓ ⵉⵙⴳⵔⴰⵡⵏ ⵉⴷ ⴷⴷⵓⵏ"
      },
      testimonials: {
        tag: "ⵜⵉⵏⴰⵢⵉⵏ",
        previous: "ⵜⴰⵏⴰⵢⵜ ⵜⴰⵣⵔⴰⵢⵜ",
        next: "ⵜⴰⵏⴰⵢⵜ ⵜⴰⴹⴼⵉⵕⵜ",
        pagination: "ⴼⵔⵏ ⵜⴰⵏⴰⵢⵜ"
      },
      map: {
        tag: "ⴰⵙⵉⵍⵉ ⴰⵏⴰⵎⵓⵔ",
        title: "ⴰⵙⴷⵓⵍ ⴰⵎⵏⴰⴹ ⵉⵜⵜⴰⵡⵙⵏ ⴰⵙⴽⴰⵏ ⵏ ⵓⵣⴷⵉ",
        subtitle: "ⴼⵔⵏ ⵜⴰⵎⵏⴰⴹⵜ ⴰⴷ ⵜⵙⵙⵏⴷ ⴰⵎⵙⵏⴰⵡ ⵏⵏⵖ"
      },
      region: {
        contact: "ⴰⵎⵢⴰⵡⴰⴹ ⴷ ⵜⵎⵏⵉⴹⵜ",
        relay: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵜⵎⵏⴰⴹⵜ",
        relayPending: "ⴳ ⵓⵙⵏⴼⵍ",
        relayCall: "ⵖⵔ ⵉ ⵓⵎⵙⵏⴰⵡ ⵏ ⵜⵎⵏⴰⴹⵜ",
        contactShort: "ⵎⵢⴰⵡⴰⵍ",
        call: "ⵖⵔ ⵙ ⵜⵉⵍⵉⴼⵓⵏ",
        close: "ⵙⵏⵙ"
      },
      member: {
        memberTag: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ",
        memberTitle: "ⵥⵕ ⴰⴽⵙⵜⵔⴰⵏⴰⵜ ⴷ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵉⵜⵜⵓⵙⵜⴰⵢⵏ",
        memberBody: "ⴰⴼ ⵉⵎⴰⵍⴰⵙⵙⵏ, ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⴷ ⵉⵙⴰⵍⵏ ⵉⵏⴼⴰⵏ ⴳ ⵓⵙⴰⵢⵍⴰ ⵏ FOS-Agri.",
        memberCta: "ⴽⵛⵎ ⵖⵔ ⵓⵍⴽⵙⵜⵔⴰⵏⴰⵜ",
        clubTag: "ⴽⵍⵓⴱ Agri",
        clubTitle: "ⵙⵙⵏ ⵉⵎⵏⴼⴰⵄ ⴷ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ",
        clubBody: "ⵙⵙⵏ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ, ⵉⵎⵏⴼⴰⵄⵏ ⴷ ⵉⴼⴳⴰⵏ ⵉⵜⵜⵓⵣⴷⵉⵏ ⴷ ⴽⵍⵓⴱ Agri ⴷ ⵉⵎⵎⴷⴷⴰⵏ.",
        clubCta: "ⵙⵙⵏ ⵉⵎⵎⴷⴷⴰⵏ"
      },
      partners: {
        tag: "ⵉⵎⵎⴷⴷⴰⵏ",
        title: "ⴰⵥⵟⵟⴰ ⵉⴷⵓⵙⵏ ⵉⵙⵙⵉⵊⵀⴷⵏ ⵜⴰⵎⵙⵙⵓⵔⵜ ⵏ ⵉⵙⵏⴰⵎⴰⵍⵏ ⵏⵏⵖ"
      },
      contact: {
        tag: "ⴰⵎⵢⴰⵡⴰⴹ",
        phone1: "+212 5 37 77 47 48",
        address: "461 Avenue Hassan II, Agdal - Rabat"
      },
      stats: {
        tag: "ⵉⵎⴹⴰⵏⵏ ⵉⵅⴰⵜⴰⵔⵏ",
        title: "ⵜⴰⴷⵓⵙⵉⵜ ⵜⵉⵏⴰⵎⵉⴽⵜ ⴷ ⵢⵉⵣⴷⵉⵏ",
        members: "ⵉⵎⵣⵔⴰⵢⵏ ⵉⵔⵎⵉⵏ",
        conventions: "ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵉⵜⵜⵓⵣⵎⵎⴻⵎⵏ",
        coverage: "ⴰⵙⵙⴱⵓⵖⵍ ⴰⵏⴰⵎⵓⵔ",
        budget: "ⴰⵙⵎⵉⵍ",
        school: {
          label: "ⵜⵉⵎⵏⴰⵢ ⴷ ⵜⵉⵡⵉⵙⵉ ⵏ ⵓⵙⴽⵯⵍ"
        }
      },
      footer: {
        about: "ⵜⴰⵙⴷⴰⵡⵉⵜ ⵏ ⵓⵙⵙⵓⴷⵓ ⵏ ⵉⴳⵓⵍⵏ ⵉⵏⵎⴰⵍⴰⵏ ⵏ ⵉⵎⵙⵡⵓⵔⵉⵢⵏ ⵏ ⵜⵎⴰⵡⴰⵙⵜ ⵏ ⵜⴼⵍⴰⵃⵜ ⴷ ⵓⵙⴳⵓⵔ ⵏ ⵢⵉⵍⵍ - ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⴼⵍⴰⵃⵜ",
        usefulTitle: "ⵉⵙⵖⵡⴰⵏ ⵉⵏⴼⴰⵏ",
        useful1: "ⵜⵉⵙⵓⵜⵔⴰ ⵏ ⵜⵉⵙⵎⵙⴽⴰⵍ",
        useful4: "ⴰⵙⴽⵛⵎ ⵖⵔ ⵜⵡⵓⵔⵉ ⴷ ⵉⴱⵔⵉⴷⵏ ⵏ ⵜⵡⵓⵔⵉ",
        useful2: "FAQ",
        useful3: "ⴰⵙⴳⴳⵯⴰⵙ ⵏ ⵓⵎⵉⵏⵉⴷ",
        quickTitle: "ⴰⴽⵛⵛⵓⵎ ⴰⵣⵔⴰⵡ",
        quick1: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ",
        quick2: "ⵉⵎⴰⵍⴰⵙⵙⵏ",
        quick3: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵜⵉⴼⵔⴽⵉⵡⵉⵏ",
        callAria: "ⵎⵢⴰⵡⴰⵍ ⴷ ⵜⵙⴷⴰⵡⵉⵜ",
        contactTitle: "ⵉⵙⴰⵍⵏ ⵏ ⵓⵎⵢⴰⵡⴰⴹ",
        copy: "© 2026 FOS-Agri - ⵜⴰⵎⴰⵣⵔⵜ ⵏ ⵜⴼⵍⴰⵃⵜ",
        credit: "Powered by <a href='https://neonovia.com/' target='_blank' rel='noopener noreferrer'>NEONOVIA</a>",
        legal: "© 2025 FOS-Agri. ⴽⵓⵍⵍⵓ ⵉⵣⵔⴼⴰⵏ ⵎⵎⴰⵍⵏ.",
        privacy: "ⵜⴰⵙⵓⵜⵔⵜ",
        terms: "ⵜⵉⵍⴰⵍ ⵜⴰⵏⴰⵎⵓⵔⴰⵏⵜ"
      },
      pages: {
        adherent: {
          kicker: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ",
          title: "ⴰⵙⴰⵢⵍⴰ ⵏ ⵓⵎⵣⵔⴰⵢ ⵉ ⵓⵙⵏⵎⵍ",
          intro: "ⴷⴰ ⴰⴷ ⵜⴰⴼⴷ ⵉⵎⵙⴽⴰⵔⵏ ⵉⵅⴰⵜⴰⵔⵏ ⵉ ⵜⴽⵛⵎⵜ ⵖⵔ ⵉⵎⴰⵍⴰⵙⵙⵏ, ⵜⵜⴰⴱⴰⵄⵜ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⴷ ⴰⵎⵢⴰⵡⴰⴹ ⴷ FOS-Agri.",
          cta: "ⴰⵎⵢⴰⵡⴰⴹ ⴷ FOS-Agri",
          card1Title: "ⴽⵛⵎ ⵖⵔ ⵉⵎⴰⵍⴰⵙⵙⵏ",
          card1Body: "ⵙⵙⵏ ⵙ ⵓⵣⵔⴰⵡ ⵎⴰⵏ ⵉⵎⴰⵍⴰⵙⵙⵏ, ⵜⵉⵡⵉⵙⵉⵏ ⴷ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵉⵔⴰⵏ ⵉ ⵏⴽⴽⵏⵉ ⴷ ⵜⵡⴰⵛⵓⵍⵜ ⵏⵏⵓⵏ.",
          card2Title: "ⵜⵜⴰⴱⴰⵄ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ",
          card2Body: "ⵥⵕ ⵉⴳⴰⵎⴰⵏ ⵉⵍⵍⴰⵏ, ⵉⵎⵎⴷⴷⴰⵏ ⴷ ⵉⵙⴰⵍⵏ ⵉⵏⴼⴰⵏ ⵉⵜⵜⵓⵙⵎⵔⵙⵏ ⵉ ⵜⵙⵓⵜⵔⴰⵏ.",
          card3Title: "ⴰⵡⵉ ⴰⵎⵎⴰⵏ",
          card3Body: "ⵜⵉⵔⵎⵜ ⵏ FOS-Agri ⵜⵃⴰⴹⵕ ⴰⴷ ⵜⴼⴽ ⵜⴰⵔⴰⵔⴰ, ⴰⵙⵏⵎⵍ ⴷ ⵓⵎⵎⴰⵏ ⵅⴼ ⵜⵙⵓⵜⵔⴰⵏ."
        },
        club: {
          kicker: "ⴽⵍⵓⴱ Agri",
          title: "ⵉⵎⵏⴼⴰⵄ ⵉⵜⵜⵓⵎⵙⴰⵙⴽⴰⵏ ⴷ ⵉⵎⵎⴷⴷⴰⵏ",
          intro: "ⴽⵍⵓⴱ Agri ⵉⵙⵎⵓⵏ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ, ⵉⵙⵓⴼⴰⵖⵏ ⵉⵜⵜⵓⴼⴽⴰⵏ ⴷ ⵉⴼⴳⴰⵏ ⵉⵏⴼⴰⵏ ⵉ ⵉⵎⵣⵔⴰⵢⵏ.",
          cta: "ⵙⵙⵏ ⵉⵎⵎⴷⴷⴰⵏ",
          card1Title: "ⵉⵙⵓⴼⴰⵖ ⵏ ⵉⵎⵎⴷⴷⴰⵏ",
          card1Body: "ⵙⵙⵏ ⵉⵙⵓⴼⴰⵖⵏ, ⵜⵉⵅⴼⵉⴹⵉⵏ ⴷ ⵉⵎⵏⴼⴰⵄⵏ ⵉⵜⵜⵓⴼⴽⴰⵏ ⵙ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ.",
          card2Title: "ⵉⵎⵏⴼⴰⵄ ⵉⵜⵜⵓⵎⵙⴰⵙⴽⴰⵏ",
          card2Body: "ⵙⵙⵏ ⴰⵎⴰⵔⵣⵓ, ⵉⵅⴼⵉⴹⵏ ⴷ ⵜⵉⵎⵎⵓⵔⴰ ⵏ ⴽⵍⵓⴱ Agri.",
          card3Title: "ⴰⵥⴰⵡⴰⵏ ⵉⵏⴼⴰⵏ",
          card3Body: "ⴽⵍⵓⴱ Agri ⵉⵙⵙⵉⵡⴹ ⵉⵎⵣⵔⴰⵢⵏ ⵖⵔ ⵓⵏⴰⵎⵎⴰⵙ ⵏ ⵉⵎⵎⴷⴷⴰⵏ ⵏ ⵓⵎⴰⵜⴰⵢ ⴷ ⵓⵙⵍⵉⴳ."
        }
      },
      formNotice: "ⵜⵜⵓⵣⵏ ⵜⵉⵣⵎⵎⴰⵔⵜ ⵏⵏⵓⵏ. ⴰⵏⵎⵎⴰⵍ ⴷⴰⵔⵙ ⴷⴰⵔⵓⵏ."
    }
  },
  testimonials: [
    {
      id: "health-insurance",
      fr: {
        category: "Santé – Assurance maladie",
        quote: "Après une opération complexe en 2019, j’ai bénéficié d’une prise en charge complète grâce à la mutuelle et à l’assurance partenaire de la Fondation. Un soutien précieux.",
        author: "Madame Lalla Aïcha Sebbani",
        role: "Direction centrale"
      },
      ar: {
        category: "الصحة – التأمين الصحي",
        quote: "بعد عملية جراحية معقدة سنة 2019، استفدت من تغطية كاملة بفضل التعاضدية وشركة التأمين الشريكة للمؤسسة. كان دعماً ثميناً.",
        author: "السيدة للا عائشة السباني",
        role: "الإدارة المركزية"
      },
      zgh: {
        category: "ⵜⴰⴷⵓⵙⵉ – ⴰⵙⵉⴹⵏ ⵏ ⵜⴷⵓⵙⵉ",
        quote: "ⴷⴼⴼⵉⵔ ⵏ ⵢⴰⵜ ⵜⵎⵀⵍⵜ ⵜⴰⵎⵔⴰⵔⵜ ⴳ 2019، ⵙⵜⴼⴰⴷⵖ ⵙⴳ ⵓⵎⵎⴰⵏ ⵓⵎⵎⵉⴷ ⵙ ⵓⴼⵓⵙ ⵏ ⵜⵎⵓⵜⵓⵍⵉⵜ ⴷ ⵓⵙⵉⴹⵏ ⴰⵎⵎⴷⴷⴰⴽⵯⵍ ⵏ ⵜⴷⵓⵙⵉ. ⵜⴰⵡⵉⵙⵉ ⵜⴰⵖⵓⴷⴰⵏⵜ.",
        author: "ⵎⴰⴷⴰⵎ ⵍⴰⵍⵍⴰ ⵄⴰⵢⵛⴰ ⵙⴱⴱⴰⵏⵉ",
        role: "ⵜⴰⵏⴰⴷⴷⴰⵜ ⵜⴰⵎⵎⴰⵙⵜ"
      }
    },
    {
      id: "medical-transport",
      fr: {
        category: "Santé – Transport sanitaire",
        quote: "En 2018, la Fondation a pris en charge en urgence le transfert médical de mon épouse de Laâyoune à Rabat. Une intervention rapide qui nous a été d’une aide précieuse.",
        author: "Monsieur Sidi Ahmed Ayla Sidi",
        role: "Direction régionale de l’Agriculture – Laâyoune-Sakia El Hamra"
      },
      ar: {
        category: "الصحة – النقل الصحي",
        quote: "سنة 2018، تكفلت المؤسسة بشكل استعجالي بالنقل الطبي لزوجتي من العيون إلى الرباط. تدخل سريع قدم لنا مساعدة ثمينة.",
        author: "السيد سيدي أحمد أيلا سيدي",
        role: "المديرية الجهوية للفلاحة – العيون الساقية الحمراء"
      },
      zgh: {
        category: "ⵜⴰⴷⵓⵙⵉ – ⴰⵙⵙⵉⵡⴹ ⴰⵎⴰⴹⴰⵏ",
        quote: "ⴳ 2018، ⵜⴽⴼⵍ ⵜⴷⵓⵙⵉ ⵙ ⵓⵙⵙⵉⵡⴹ ⴰⵎⴰⴹⴰⵏ ⴰⵎⵢⴰⵡ ⵏ ⵜⵎⵖⴰⵔⵜ ⵉⵏⵓ ⵙⴳ ⵍⵄⵢⵓⵏ ⵖⵔ ⵕⵕⴱⴰⵟ. ⵜⴰⵡⵓⵔⵉ ⵜⴰⵣⵔⴱⵜ ⵉⵍⵍⴰⵏ ⴷ ⵜⴰⵡⵉⵙⵉ ⵜⴰⵖⵓⴷⴰⵏⵜ ⵉ ⵏⵖ.",
        author: "ⵎⴰⵙⵙ ⵙⵉⴷⵉ ⴰⵃⵎⴷ ⴰⵢⵍⴰ ⵙⵉⴷⵉ",
        role: "ⵜⴰⵏⴰⴷⴷⴰⵜ ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵜⴼⵍⴰⵃⵜ – ⵍⵄⵢⵓⵏ ⵙⵙⴰⵇⵉⵢⴰ ⵍⵃⴰⵎⵔⴰ"
      }
    },
    {
      id: "school-coaching",
      fr: {
        category: "Éducation – Coaching scolaire",
        quote: "Le coaching scolaire de la Fondation a aidé ma fille à mieux s’organiser, à gérer son stress et à reprendre confiance jusqu’à l’obtention de son baccalauréat.",
        author: "Monsieur Mustapha El Khoufi",
        role: "Direction régionale de l’Agriculture – Région Marrakech-Safi"
      },
      ar: {
        category: "التربية – المواكبة المدرسية",
        quote: "ساعدت المواكبة المدرسية التي تقدمها المؤسسة ابنتي على تحسين تنظيمها وتدبير توترها واستعادة ثقتها بنفسها إلى أن حصلت على شهادة البكالوريا.",
        author: "السيد مصطفى الخوفي",
        role: "المديرية الجهوية للفلاحة – جهة مراكش آسفي"
      },
      zgh: {
        category: "ⴰⵙⴳⵎⵉ – ⴰⵎⵎⴰⵏ ⴰⵙⴽⵯⴰⵍ",
        quote: "ⵉⵡⵙ ⵓⵎⵎⴰⵏ ⴰⵙⴽⵯⴰⵍ ⵏ ⵜⴷⵓⵙⵉ ⵢⴰⵍⵍⵉ ⴰⴷ ⵜⵙⵓⴷⵙ ⵜⴰⵡⵓⵔⵉ ⵏⵏⵙ، ⴰⴷ ⵜⵙⵙⵓⴷⵙ ⴰⵣⵡⴰⵖ ⵏⵏⵙ ⴷ ⴰⴷ ⵜⴰⵡⵉ ⵜⴰⴼⵍⵙⵜ ⴰⵔ ⵜⴰⵡⵉ ⵜⴰⴱⴰⴽⴰⵍⵓⵔⵢⴰ.",
        author: "ⵎⴰⵙⵙ ⵎⵓⵚⵟⴰⴼⴰ ⵍⵅⵓⴼⵉ",
        role: "ⵜⴰⵏⴰⴷⴷⴰⵜ ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵜⴼⵍⴰⵃⵜ – ⵎⵕⵕⴰⴽⵛ ⴰⵙⴼⵉ"
      }
    },
    {
      id: "omra",
      fr: {
        category: "Omra",
        quote: "Grâce à la Fondation, j’ai pu accomplir la Omra dans d’excellentes conditions. Tout était bien organisé, me permettant de vivre cette expérience en toute sérénité.",
        author: "Madame Hafida Zankour",
        role: "Direction régionale de l’Agriculture – Région Béni Mellal-Khénifra"
      },
      ar: {
        category: "العمرة",
        quote: "بفضل المؤسسة، تمكنت من أداء العمرة في ظروف ممتازة. كان كل شيء منظماً بشكل جيد، مما أتاح لي عيش هذه التجربة بكل طمأنينة.",
        author: "السيدة حفيظة زنكور",
        role: "المديرية الجهوية للفلاحة – جهة بني ملال خنيفرة"
      },
      zgh: {
        category: "ⵄⵓⵎⵔⴰ",
        quote: "ⵙ ⵓⴼⵓⵙ ⵏ ⵜⴷⵓⵙⵉ، ⵣⵎⵔⵖ ⴰⴷ ⵙⴽⵔⵖ ⵄⵓⵎⵔⴰ ⴳ ⵉⵎⵏⵣⴰⵢⵏ ⵉⴼⵓⵍⴽⵉⵏ. ⴽⵓⵍⵍⵓ ⵉⵍⵍⴰ ⵉⵜⵜⵓⵙⵓⴷⵙ ⵎⵍⵉⵃ، ⵉⵙⵙⵓⵔⴼ ⵉⵢⵉ ⴰⴷ ⵙⵙⵓⵔⵙⵖ ⵜⴰⵔⵎⵉⵜ ⴰⴷ ⵙ ⵜⴰⵍⵡⵉⵜ.",
        author: "ⵎⴰⴷⴰⵎ ⵃⴰⴼⵉⴹⴰ ⵣⴰⵏⴽⵓⵔ",
        role: "ⵜⴰⵏⴰⴷⴷⴰⵜ ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵜⴼⵍⴰⵃⵜ – ⴱⵏⵉ ⵎⵍⵍⴰⵍ ⵅⵏⵉⴼⵕⴰ"
      }
    },
    {
      id: "summer-camp",
      fr: {
        category: "Colonie de vacances",
        quote: "Mon fils a participé à une colonie de vacances à Agadir. Nous avons été ravis par la qualité des activités, l’encadrement et l’attention accordée aux enfants.",
        author: "Madame Mbirika Abaliat",
        role: "Direction régionale de l’Agriculture – Région Souss-Massa"
      },
      ar: {
        category: "مخيم العطلة الصيفية",
        quote: "شارك ابني في مخيم صيفي بأكادير. لقد سعدنا بجودة الأنشطة والتأطير والعناية التي حظي بها الأطفال.",
        author: "السيدة مبيريكا أباليات",
        role: "المديرية الجهوية للفلاحة – جهة سوس ماسة"
      },
      zgh: {
        category: "ⵜⴰⵎⵥⵥⵉⵜ ⵏ ⵓⵙⴳⵓⵏⴼⵓ ⵏ ⵓⵏⴱⴷⵓ",
        quote: "ⵉⵎⵓⵏ ⵓⵔⴱⴰ ⵉⵏⵓ ⴳ ⵢⴰⵜ ⵜⵎⵥⵥⵉⵜ ⵏ ⵓⵙⴳⵓⵏⴼⵓ ⴳ ⴰⴳⴰⴷⵉⵔ. ⵏⴼⵔⵃ ⵙ ⵜⵖⵓⴷⵉ ⵏ ⵉⵎⵓⵔⵙⵏ، ⵓⵙⵏⵎⵍ ⴷ ⵓⵎⵎⴰⵏ ⵉⵜⵜⵓⴼⴽⴰⵏ ⵉ ⵜⴰⵔⵡⴰ.",
        author: "ⵎⴰⴷⴰⵎ ⵎⴱⵉⵔⵉⴽⴰ ⴰⴱⴰⵍⵢⴰⵜ",
        role: "ⵜⴰⵏⴰⴷⴷⴰⵜ ⵜⴰⵎⵏⴰⴹⵜ ⵏ ⵜⴼⵍⴰⵃⵜ – ⵙⵓⵙ ⵎⴰⵙⵙⴰ"
      }
    }
  ],
  services: [
    {
      key: "projets-personnels",
      id: "personal-projects",
      href: "services/projets-personnels.html",
      icon: "fa-house-chimney",
      fr: {
        title: "Projets Personnels",
        excerpt: "Accompagnement dans vos projets d'acquisition ou de construction de logement.",
        detail: "Accompagnement administratif et orientation pour vos projets personnels et demandes de financement."
      },
      ar: {
        title: "مشاريع شخصية",
        excerpt: "مواكبة في مشاريعكم لاقتناء أو بناء السكن.",
        detail: "مواكبة إدارية وتوجيه من أجل مشاريعكم الشخصية وطلبات التمويل."
      },
      zgh: {
        title: "ⵉⵙⵏⴼⴰⵔⵏ ⵉⵎⴰⵏⵙⴰⵏ",
        excerpt: "ⴰⵎⵎⴰⵏ ⴳ ⵉⵙⵏⴼⴰⵔⵏ ⵏⵏⵓⵏ ⵏ ⵓⵙⵖⵣⵏ ⵏⵖ ⵓⵙⴱⴷⴷ ⵏ ⵓⵙⴽⵯⵍ.",
        detail: "ⴰⵎⵎⴰⵏ ⴰⴷⵎⵉⵏⵉⵙⵜⵔⴰⵜⵉⴼ ⴷ ⵓⵙⵏⵎⵍ ⵉ ⵉⵙⵏⴼⴰⵔⵏ ⵉⵎⴰⵏⵙⴰⵏ ⴷ ⵜⵉⵙⵓⵜⵔⴰ ⵏ ⵓⵙⵎⵉⵍ."
      }
    },
    {
      key: "prevoyance",
      id: "health",
      href: "services/prevoyance.html",
      icon: "fa-heart-pulse",
      fr: {
        title: "Santé & Prévoyance",
        excerpt: "Couverture médicale complémentaire et assistance pour vous et votre famille.",
        detail: "Prestations de santé, conventions médicales et accompagnement des adhérents et de leurs ayants droit."
      },
      ar: {
        title: "الصحة والاحتياط",
        excerpt: "تغطية صحية تكميلية ومساعدة لكم ولعائلاتكم.",
        detail: "خدمات صحية واتفاقيات طبية ومواكبة للمنخرطين وذوي الحقوق."
      },
      zgh: {
        title: "ⵜⴰⴷⵓⵙⵉⵜ ⴷ ⵓⵃⵟⵟⵓ",
        excerpt: "ⴰⵙⴻⴱⴳⵔ ⴰⵎⴰⴹⴰⵏ ⴰⵙⵎⴰⴷⴰⵢ ⴷ ⵜⴰⵡⵉⵙⵉ ⵉ ⵏⴽⴽⵏⵉ ⴷ ⵜⵡⴰⵛⵓⵍⵜ ⵏⵏⵓⵏ.",
        detail: "ⵉⵎⴰⵍⴰⵙⵙⵏ ⵏ ⵜⴷⵓⵙⵉ, ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵏ ⵜⴷⵓⵙⵉ ⴷ ⵓⵎⵎⴰⵏ ⵏ ⵉⵎⵣⵔⴰⵢⵏ ⴷ ⵡⵉⴷ ⵉⵙ ⵉⵍⴰ ⵓⵣⵔⴼ."
      }
    },
    {
      key: "aides-sociales",
      id: "social-aid",
      href: "services/prevoyance.html#subrubrique-5",
      icon: "fa-hand-holding-heart",
      fr: {
        title: "Aides Sociales",
        excerpt: "Soutien financier pour les grands événements de la vie.",
        detail: "Soutiens exceptionnels et aides ciblées pour accompagner les moments importants de la vie."
      },
      ar: {
        title: "المساعدات الاجتماعية",
        excerpt: "دعم مالي لمواكبة الأحداث الكبرى في الحياة.",
        detail: "دعم استثنائي ومساعدات موجهة لمواكبة المحطات الكبرى في الحياة."
      },
      zgh: {
        title: "ⵜⵉⵡⵉⵙⵉ ⵜⵉⵏⵎⴰⵍⵉⵏ",
        excerpt: "ⴰⵎⵎⴰⵏ ⵏ ⵓⵙⵎⵉⵍ ⵉ ⵜⵉⵎⵙⴽⵔⵉⵏ ⵉⵎⵇⵇⵓⵔⵏ ⵏ ⵜⵎⵓⴷⵔⵜ.",
        detail: "ⵉⵎⵎⴰⵏ ⵉⵖⵔⵉⴱⵏ ⴷ ⵜⵉⵡⵉⵙⵉ ⵉⵜⵜⵓⵙⵙⵖⵣⵏ ⵉ ⵓⵎⵎⴰⵏ ⵏ ⵜⵉⵣⵎⵔⵉⵏ ⵉⵅⴰⵜⴰⵔⵏ."
      }
    },
    {
      key: "formation-scolarisation",
      id: "education",
      href: "services/formation-scolarisation.html",
      icon: "fa-graduation-cap",
      fr: {
        title: "Éducation & Formation",
        excerpt: "Bourse d'excellence et aides scolaires pour la réussite de vos enfants.",
        detail: "Bourses, appui à la scolarisation et accompagnement des parcours de formation."
      },
      ar: {
        title: "التربية والتكوين",
        excerpt: "منحة التميز ومساعدات مدرسية لضمان نجاح أبنائكم.",
        detail: "منح ومواكبة للتمدرس ودعم لمسارات التكوين."
      },
      zgh: {
        title: "ⴰⵙⵍⵎⴷ ⴷ ⵓⵙⴳⵎⵉ",
        excerpt: "ⵜⴰⵎⵓⴷⴰ ⵏ ⵜⵎⵥⵉ ⴷ ⵜⵉⵡⵉⵙⵉ ⵏ ⵓⵙⴽⵯⵍ ⵉ ⵓⵙⵙⴳⵎⴹ ⵏ ⵜⴰⵔⵡⴰ ⵏⵏⵓⵏ.",
        detail: "ⵜⵉⵎⵏⴰⵢ, ⴰⵎⵎⴰⵏ ⵏ ⵓⵙⴽⵯⵍ ⴷ ⵓⵎⵎⴰⵏ ⵏ ⵉⴱⵔⵉⴷⵏ ⵏ ⵓⵙⴳⵎⵉ."
      }
    },
    {
      key: "culture-loisirs-voyages",
      id: "leisure",
      href: "services/culture-loisirs-voyages.html",
      icon: "fa-umbrella-beach",
      fr: {
        title: "Vacances, loisirs & services du quotidien",
        excerpt: "Centres d'estivage, voyages organisés et conventions de transport.",
        detail: "Programmes de vacances, loisirs familiaux et offres partenaires à tarifs préférentiels."
      },
      ar: {
        title: "العطل والترفيه وخدمات الحياة اليومية",
        excerpt: "مراكز الاصطياف، رحلات منظمة واتفاقيات للنقل.",
        detail: "برامج الاصطياف والترفيه العائلي وعروض الشركاء بأسعار تفضيلية."
      },
      zgh: {
        title: "ⵉⵡⵙⵙⴰⵏ ⵏ ⵓⵙⵔⴼ, ⴰⵔⴰⵔ ⴷ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵏ ⵓⵙⵙ ⵙ ⵡⴰⵙⵙ",
        excerpt: "ⵉⵎⵔⴽⴰⵣ ⵏ ⵓⵙⵔⴼ, ⵉⵏⵉⴳⵏ ⵉⵜⵜⵓⵙⵏⵜⵍⵏ ⴷ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵏ ⵓⵙⵙⵉⵡⴹ.",
        detail: "ⵉⵙⵏⴰⵎⴰⵍⵏ ⵏ ⵓⵙⵔⴼ, ⴰⵔⴰⵔ ⵏ ⵜⵡⴰⵛⵓⵍⵜ ⴷ ⵉⵙⵓⴼⴰⵖⵏ ⵏ ⵉⵎⵎⴷⴷⴰⵏ ⵙ ⵜⵉⵖⴼⵉⴹⵉⵏ."
      }
    },
    {
      key: "education-culture",
      id: "conventions",
      href: "services/formation-scolarisation.html",
      icon: "fa-file-signature",
      fr: {
        title: "Conventions",
        excerpt: "Large réseau de partenaires offrant des tarifs préférentiels.",
        detail: "Conventions et partenariats pour faciliter l'accès à des services utiles aux adhérents."
      },
      ar: {
        title: "الاتفاقيات",
        excerpt: "شبكة واسعة من الشركاء تقدم أسعاراً تفضيلية.",
        detail: "اتفاقيات وشراكات لتسهيل الولوج إلى خدمات مفيدة للمنخرطين."
      },
      zgh: {
        title: "ⵜⵉⵎⵙⴰⵙⴽⴰⵏ",
        excerpt: "ⴰⵥⴰⵡⴰⵏ ⴰⵎⵇⵇⵓⵔ ⵏ ⵉⵎⵎⴷⴷⴰⵏ ⵉⵜⵜⴼⴽⴰⵏ ⵜⵉⵖⴼⵉⴹⵉⵏ.",
        detail: "ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⴷ ⵜⵉⵎⵙⴷⵓⴽⴽⴰⵍ ⵉ ⵓⵙⴻⵀⵀⴻⵍ ⵏ ⵓⴽⵛⵛⵓⵎ ⵖⵔ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵉⵏⴼⴰⵏ."
      }
    }
  ],
  news: [],
  events: [
    {
      date: "14/03/2026",
      time: "09:30 - 12:30",
      location: "Rabat",
      locationAr: "الرباط",
      locationZgh: "ⵕⵕⴱⴰⵟ",
      type: "Rencontre",
      typeAr: "لقاء",
      typeZgh: "ⴰⵎⵍⴰⵍ",
      typeColor: "#d4a017",
      icon: "fa-handshake",
      fr: {
        title: "Rencontre régionale des adhérents",
        excerpt: "Session d'information et d'écoute autour des prestations sociales et des besoins exprimés."
      },
      ar: {
        title: "لقاء جهوي للمنخرطين",
        excerpt: "جلسة إخبارية وإنصات حول الخدمات الاجتماعية والحاجيات المعبر عنها."
      },
      zgh: {
        title: "ⴰⵎⵍⴰⵍ ⴰⵎⵏⴰⴹ ⵏ ⵉⵎⵣⵔⴰⵢⵏ",
        excerpt: "ⵜⴰⵎⵙⴽⵔⵜ ⵏ ⵓⵙⵉⵏⴼⵓ ⴷ ⵓⵙⵍⵍⵍⵉ ⵅⴼ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵉⵏⵎⴰⵍⴰⵏ ⴷ ⵉⵙⵔⵙⴰⵏ ⵉⵜⵜⵓⵙⵙⵏⵎⵍⵏ."
      }
    },
    {
      date: "05/04/2026",
      time: "08:45 - 13:00",
      location: "Casablanca",
      locationAr: "الدار البيضاء",
      locationZgh: "ⴽⴰⵣⴰⴱⵍⴰⵏⴽⴰ",
      type: "Action Terrain",
      typeAr: "عمل ميداني",
      typeZgh: "ⴰⵙⵏⴽⴻⵔ ⵏ ⵓⴽⴰⵍ",
      typeColor: "#1f6a43",
      icon: "fa-leaf",
      fr: {
        title: "Campagne d'accompagnement social",
        excerpt: "Déplacement de proximité pour orienter les agents et présenter les conventions en cours."
      },
      ar: {
        title: "حملة للمواكبة الاجتماعية",
        excerpt: "تنقل ميداني لتوجيه الموظفين وتقديم الاتفاقيات الجارية."
      },
      zgh: {
        title: "ⵜⴰⴽⵎⵉⵜ ⵏ ⵓⵎⵎⴰⵏ ⴰⵏⵎⴰⵍⴰⵏ",
        excerpt: "ⴰⵎⵓⴷⴷⵓ ⵏ ⵓⵣⴷⵉ ⵉ ⵓⵙⵏⵎⵍ ⵏ ⵉⵎⵙⴽⴰⵔⵏ ⴷ ⵓⵙⵙⴽⵏ ⵏ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵉⵍⵍⴰⵏ."
      }
    },
    {
      date: "02/05/2026",
      time: "09:00 - 16:00",
      location: "Marrakech",
      locationAr: "مراكش",
      locationZgh: "ⵎⵕⵕⴰⴽⵯⵛ",
      type: "Formation",
      typeAr: "تكوين",
      typeZgh: "ⴰⵙⴳⵎⵉ",
      typeColor: "#1f6a43",
      icon: "fa-seedling",
      fr: {
        title: "Formation : Irrigation durable",
        excerpt: "Session dédiée aux techniques modernes d'irrigation pour une agriculture durable."
      },
      ar: {
        title: "تكوين : الري المستدام",
        excerpt: "دورة مخصصة للتقنيات الحديثة في الري من أجل فلاحة مستدامة."
      },
      zgh: {
        title: "ⴰⵙⴳⵎⵉ : ⴰⵙⵙⵡⵓ ⴰⵎⴻⵣⴳⵓ",
        excerpt: "ⵜⴰⵎⵙⴽⵔⵜ ⵉⵜⵜⵓⵙⵙⵖⵣⵏ ⵉ ⵜⴻⴽⵏⵉⴽⵉⵏ ⵜⵉⵎⴰⵢⵏⵓⵜⵉⵏ ⵏ ⵓⵙⵙⵡⵓ."
      }
    },
    {
      date: "17/05/2026",
      time: "10:00 - 15:00",
      location: "Fès",
      locationAr: "فاس",
      locationZgh: "ⴼⴰⵙ",
      type: "Rencontre",
      typeAr: "لقاء",
      typeZgh: "ⴰⵎⵍⴰⵍ",
      typeColor: "#d4a017",
      icon: "fa-users",
      fr: {
        title: "Rencontre des coopératives agricoles",
        excerpt: "Échange d'expériences et de bonnes pratiques entre coopératives partenaires."
      },
      ar: {
        title: "لقاء التعاونيات الفلاحية",
        excerpt: "تبادل الخبرات والممارسات الجيدة بين التعاونيات الشريكة."
      },
      zgh: {
        title: "ⴰⵎⵍⴰⵍ ⵏ ⵜⵉⵎⵙⵎⵓⵏⵉⵏ ⵜⵉⴼⵍⴰⵃⵉⵏ",
        excerpt: "ⴰⵎⵢⴰⴳⴳⵉ ⵏ ⵜⵉⵔⵎⵉⵜⵉⵏ ⴷ ⵜⵎⵙⵙⴱⵓⵔⵉⵏ ⵉⵍⵀⴰⵏ ⴳⵔ ⵜⵉⵎⵙⵎⵓⵏⵉⵏ."
      }
    },
    {
      date: "28/05/2026",
      time: "08:30 - 13:00",
      location: "Meknès",
      locationAr: "مكناس",
      locationZgh: "ⵎⴽⵏⴰⵙ",
      type: "Action Terrain",
      typeAr: "عمل ميداني",
      typeZgh: "ⴰⵙⵏⴽⴻⵔ ⵏ ⵓⴽⴰⵍ",
      typeColor: "#1f6a43",
      icon: "fa-tree",
      fr: {
        title: "Campagne de plantation d'oliviers",
        excerpt: "Action de terrain consacrée au reboisement et à la valorisation des filières oléicoles."
      },
      ar: {
        title: "حملة غرس أشجار الزيتون",
        excerpt: "عمل ميداني لإعادة التشجير وتثمين سلاسل إنتاج الزيتون."
      },
      zgh: {
        title: "ⵜⴰⴽⵎⵉⵜ ⵏ ⵓⵖⵔⵙ ⵏ ⵉⵣⵎⵔⴰⵏ",
        excerpt: "ⴰⵙⵏⴽⴻⵔ ⵏ ⵓⴽⴰⵍ ⵉ ⵓⵙⵍⴰⵍⵉ ⴷ ⵓⵙⵎⵖⵔ ⵏ ⵉⴼⵔⵓⵖⵏ ⵏ ⵓⵣⵎⵔ."
      }
    },
    /* Évènements phares (important: true → légende dorée du calendrier) */
    {
      date: "01/01/2026",
      time: "",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Nouvel an", excerpt: "" },
      ar: { title: "رأس السنة الميلادية", excerpt: "" },
      zgh: { title: "ⵉⵅⴼ ⵏ ⵓⵙⴳⴳⵯⴰⵙ ⴰⵎⵉⵍⴰⴷⵉ", excerpt: "" }
    },
    {
      date: "13/01/2026",
      time: "",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Nouvel an Amazigh", excerpt: "" },
      ar: { title: "رأس السنة الأمازيغية", excerpt: "" },
      zgh: { title: "ⵉⵅⴼ ⵏ ⵓⵙⴳⴳⵯⴰⵙ ⴰⵎⴰⵣⵉⵖ (ⵢⵉⵏⵏⴰⵢⵔ)", excerpt: "" }
    },
    {
      date: "08/03/2026",
      time: "",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Journée internationale des droits des femmes", excerpt: "" },
      ar: { title: "اليوم العالمي لحقوق المرأة", excerpt: "" },
      zgh: { title: "ⴰⵙⵙ ⴰⵎⴰⴹⵍⴰⵏ ⵏ ⵉⵣⵔⴼⴰⵏ ⵏ ⵜⵎⵖⴰⵔⵉⵏ", excerpt: "" }
    },
    {
      date: "20/04/2026",
      time: "Du 20 au 28 avril 2026",
      timeAr: "من 20 إلى 28 أبريل 2026",
      timeZgh: "ⵙⴳ 20 ⴰⵔ 28 ⴱⵕⵉⵔ 2026",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Salon International de l'Agriculture au Maroc", excerpt: "" },
      ar: { title: "المعرض الدولي للفلاحة بالمغرب", excerpt: "" },
      zgh: { title: "ⴰⵙⵎⵓⵖⵍⵓ ⴰⵎⴰⴹⵍⴰⵏ ⵏ ⵜⴼⵍⴰⵃⵜ ⴳ ⵍⵎⵖⵔⵉⴱ", excerpt: "" }
    },
    {
      date: "21/06/2026",
      time: "",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Lancement de la saison estivale 2026 au niveau du Club de l'Agriculture", excerpt: "" },
      ar: { title: "انطلاق الموسم الصيفي 2026 بنادي الفلاحة", excerpt: "" },
      zgh: { title: "ⴰⵙⵏⵜⵉ ⵏ ⵜⵙⴳⴰ ⵏ ⵓⵏⴱⴷⵓ 2026 ⴳ ⴽⵍⵓⴱ ⵏ ⵜⴼⵍⴰⵃⵜ", excerpt: "" }
    },
    {
      date: "23/06/2026",
      time: "",
      location: "",
      locationAr: "",
      locationZgh: "",
      type: "",
      typeAr: "",
      typeZgh: "",
      typeColor: "#c8a44d",
      icon: "fa-star",
      important: true,
      fr: { title: "Journée des Nations Unies pour la fonction publique", excerpt: "" },
      ar: { title: "يوم الأمم المتحدة للخدمة العامة", excerpt: "" },
      zgh: { title: "ⴰⵙⵙ ⵏ ⵜⴳⴷⵓⴷⵉⵏ ⵜⵉⵎⵓⵏⵏⵉⵏ ⵉ ⵜⵎⵙⵙⵓⵔⵜ ⵜⴰⵎⵜⵜⵉⵡⵜ", excerpt: "" }
    }
  ],
  stats: [
    { value: "+30", icon: "fa-hand-holding-heart", fr: "Prestations sociales", ar: "خدمات اجتماعية", zgh: "ⵉⵎⴰⵍⴰⵙⵙⵏ ⵉⵏⴰⵎⵓⵏⵏ" },
    { value: "+8 000", icon: "fa-users", fr: "Adhérents accompagnés", ar: "منخرطون مستفيدون", zgh: "ⵉⵎⵣⵔⴰⵢⵏ ⵉⵎⵙⵜⴼⴰⴷⵏ" },
    { value: "+20 000", icon: "fa-people-group", fr: "Ayants droit soutenus", ar: "ذوو الحقوق المستفيدون", zgh: "ⵡⵉⴷ ⵉⵍⴰⵏ ⴰⵣⵔⴼ" },
    { value: "+90", icon: "fa-handshake", fr: "Conventions actives", ar: "اتفاقيات نشطة", zgh: "ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵜⵉⵔⵎⵉⵏ" }
  ],
  regions: [
    {
      key: "rabat-sale-kenitra",
      color: "#c8a44d",
      target: { x: 388, y: 118 },
      fr: {
        name: "Casablanca-Settat",
        delegate: "Siège",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "الدار البيضاء - سطات",
        delegate: "المقر",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴽⴰⵣⴰⴱⵍⴰⵏⴽⴰ-ⵙⵟⴰⵜ",
        delegate: "ⴰⵎⵇⵇⴰⵔ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "casablanca-settat",
      color: "#c8a44d",
      target: { x: 350, y: 180 },
      fr: {
        name: "Marrakech-Safi",
        delegate: "Relais régional",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "مراكش - آسفي",
        delegate: "صلة جهوية",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⵎⵕⵕⴰⴽⵯⵛ-ⴰⵙⴼⵉ",
        delegate: "ⴰⵣⴷⵉ ⴰⵎⵏⴰⴹ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "fes-meknes",
      color: "#c8a44d",
      target: { x: 505, y: 165 },
      fr: {
        name: "Béni Mellal-Khénifra",
        delegate: "Présence territoriale",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "بني ملال - خنيفرة",
        delegate: "حضور ترابي",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴱⵏⵉ ⵎⵍⵍⴰⵍ-ⵅⵏⵉⴼⵔⴰ",
        delegate: "ⴰⵙⵉⵍⵉ ⴰⴽⴰⵍⴰⵏ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "tanger-tetouan-al-hoceima",
      color: "#c8a44d",
      target: { x: 455, y: 70 },
      fr: {
        name: "Rabat-Salé-Kénitra",
        delegate: "Relais du nord",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "الرباط - سلا - القنيطرة",
        delegate: "صلة الشمال",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⵕⵕⴱⴰⵟ-ⵙⵍⴰ-ⵇⵏⵉⵟⵕⴰ",
        delegate: "ⴰⵣⴷⵉ ⵏ ⵓⵏⴰⵎⵎⴰⵙ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "beni-mellal-khenifra",
      color: "#c8a44d",
      target: { x: 450, y: 250 },
      fr: {
        name: "Drâa-Tafilalet",
        delegate: "Relais de proximité",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "درعة - تافيلالت",
        delegate: "صلة القرب",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴷⵔⴰⵄ-ⵜⴰⴼⵉⵍⴰⵍⵜ",
        delegate: "ⴰⵣⴷⵉ ⵏ ⵓⵣⴷⵉ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "draa-tafilalet",
      color: "#c8a44d",
      target: { x: 515, y: 305 },
      fr: {
        name: "Fès-Meknès",
        delegate: "Relais de proximité",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "فاس - مكناس",
        delegate: "صلة القرب",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴼⴰⵙ-ⵎⴽⵏⴰⵙ",
        delegate: "ⴰⵣⴷⵉ ⵏ ⵓⵣⴷⵉ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "marrakech-safi",
      color: "#c8a44d",
      target: { x: 390, y: 295 },
      fr: {
        name: "Souss-Massa",
        delegate: "Point d'écoute",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "سوس - ماسة",
        delegate: "فضاء استقبال",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⵙⵓⵙ-ⵎⴰⵙⵙⴰ",
        delegate: "ⴰⵎⴽⴰⵏ ⵏ ⵓⵙⵍⵍⵉ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "souss-massa",
      color: "#c8a44d",
      target: { x: 340, y: 360 },
      fr: {
        name: "Guelmim-Oued Noun",
        delegate: "Relais d'information",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "كلميم - واد نون",
        delegate: "صلة الاعلام",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴳⵯⵍⵎⵉⵎ-ⵡⴰⴷ ⵏⵓⵏ",
        delegate: "ⴰⵣⴷⵉ ⵏ ⵓⵙⵉⵏⴼⵓ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "guelmim-oued-noun",
      color: "#c8a44d",
      target: { x: 275, y: 430 },
      fr: {
        name: "Laâyoune-Sakia El Hamra",
        delegate: "Relais d'information",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "العيون - الساقية الحمراء",
        delegate: "صلة الاعلام",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⵍⵄⵢⵓⵏ-ⵙⴰⴽⵢⴰ ⵍⵃⵎⵔⴰ",
        delegate: "ⴰⵣⴷⵉ ⵏ ⵓⵙⵉⵏⴼⵓ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "laayoune-sakia-el-hamra",
      color: "#c8a44d",
      target: { x: 220, y: 505 },
      fr: {
        name: "Tanger-Tétouan-Al Hoceïma",
        delegate: "Présence locale",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "طنجة - تطوان - الحسيمة",
        delegate: "حضور محلي",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⵟⵏⵊⴰ-ⵜⵉⵟⵡⴰⵏ-ⴰⵍ ⵃⵓⵙⵉⵎⴰ",
        delegate: "ⴰⵙⵉⵍⵉ ⴰⴷⴰⵖⴰⵔ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "dakhla-oued-ed-dahab",
      color: "#c8a44d",
      target: { x: 123.7455, y: 609.5922 },
      fr: {
        name: "Dakhla-Oued Ed-Dahab",
        delegate: "Relais local",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "الداخلة - وادي الذهب",
        delegate: "صلة محلية",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴷⴷⴰⵅⵍⴰ-ⵡⴰⴷⵉ ⴷⴷⴰⵀⴰⴱ",
        delegate: "ⴰⵣⴷⵉ ⴰⴷⴰⵖⴰⵔ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    },
    {
      key: "oriental",
      color: "#c8a44d",
      target: { x: 585, y: 175 },
      fr: {
        name: "L'Oriental",
        delegate: "Antenne territoriale",
        details: "Relais de proximité assurant le lien entre l'adhérent(e) et la Fondation"
      },
      ar: {
        name: "الشرق",
        delegate: "هوائي ترابي",
        details: "صلة وصل للقرب تربط بين المنخرط(ة) والمؤسسة"
      },
      zgh: {
        name: "ⴰⵛⵛⵔⵇ",
        delegate: "ⴰⵙⵉⵍⵉ ⴰⴽⴰⵍⴰⵏ",
        details: "ⴰⵎⵙⵏⴰⵡ ⵏ ⵓⵣⴷⵉ ⵉⵙⵙⵓⴷⵓⵏ ⴰⵎⵣⵔⴰⵢ/ⵜⴰⵎⵣⵔⴰⵢⵜ ⴷ ⵜⵙⴷⴰⵡⵉⵜ"
      }
    }
  ],
  cities: [
    {
      key: "rabat",
      color: "#1f6a43",
      fr: { name: "Rabat", text: "Siège de FOS-Agri et point de coordination des conventions et services sociaux." },
      ar: { name: "الرباط", text: "المقر الرئيسي لفوس-أكري ونقطة تنسيق الاتفاقيات والخدمات الاجتماعية." },
      zgh: { name: "ⵕⵕⴱⴰⵟ", text: "ⴰⵎⵇⵇⴰⵔ ⴰⵎⵇⵇⵔⴰⵏ ⵏ FOS-Agri ⴷ ⵜⴰⵎⵙⴽⴰⵔⵜ ⵏ ⵓⵙⵙⵎⴷ ⵏ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⴷ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵉⵏⵎⴰⵍⴰⵏ." }
    },
    {
      key: "casa",
      color: "#c8a44d",
      fr: { name: "Casablanca", text: "Relais partenarial pour les avantages et l'orientation des adhérents." },
      ar: { name: "الدار البيضاء", text: "صلة بالشركاء لتقريب الامتيازات وتوجيه المنخرطين." },
      zgh: { name: "ⴽⴰⵣⴰⴱⵍⴰⵏⴽⴰ", text: "ⴰⵣⴷⵉ ⵏ ⵉⵎⵎⴷⴷⴰⵏ ⵉ ⵉⵎⵏⴼⴰⵄⵏ ⴷ ⵓⵙⵏⵎⵍ ⵏ ⵉⵎⵣⵔⴰⵢⵏ." }
    },
    {
      key: "fes",
      color: "#1f6a43",
      fr: { name: "Fès", text: "Point de proximité autour de la scolarisation, de l'information et des conventions." },
      ar: { name: "فاس", text: "نقطة قرب حول التمدرس والمعلومة والاتفاقيات." },
      zgh: { name: "ⴼⴰⵙ", text: "ⴰⵎⴽⴰⵏ ⵏ ⵓⵣⴷⵉ ⵅⴼ ⵓⵙⴽⵯⵍ, ⵓⵙⵉⵏⴼⵓ ⴷ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ." }
    },
    {
      key: "marrakech",
      color: "#c8a44d",
      fr: { name: "Marrakech", text: "Relais des programmes sociaux, des campagnes et des actions terrain." },
      ar: { name: "مراكش", text: "صلة ببرامج الدعم والحملات والمبادرات الميدانية." },
      zgh: { name: "ⵎⵕⵕⴰⴽⵯⵛ", text: "ⴰⵣⴷⵉ ⵏ ⵉⵙⵏⴰⵎⴰⵍⵏ ⵉⵏⵎⴰⵍⴰⵏ, ⵜⵉⴽⵎⵉⵏ ⴷ ⵉⵙⵏⴽⴻⵔⵏ ⵏ ⵓⴽⴰⵍ." }
    },
    {
      key: "agadir",
      color: "#1f6a43",
      fr: { name: "Agadir", text: "Suivi local des conventions de santé et des avantages pour les familles." },
      ar: { name: "أكادير", text: "تتبع محلي للاتفاقيات الصحية والامتيازات الموجهة للأسر." },
      zgh: { name: "ⴰⴳⴰⴷⵉⵔ", text: "ⵜⵜⴰⴱⴰⵄ ⴰⴷⴰⵖⴰⵔ ⵏ ⵜⵉⵎⵙⴰⵙⴽⴰⵏ ⵏ ⵜⴷⵓⵙⵉ ⴷ ⵉⵎⵏⴼⴰⵄⵏ ⵉ ⵜⵡⴰⵛⵓⵍⵉⵏ." }
    },
    {
      key: "tanger",
      color: "#c8a44d",
      fr: { name: "Tanger", text: "Présence dans le nord pour l'information, les partenariats et l'accompagnement des adhérents." },
      ar: { name: "طنجة", text: "حضور بالشمال للمعلومة والشراكات ومواكبة المنخرطين." },
      zgh: { name: "ⵟⵏⵊⴰ", text: "ⴰⵙⵉⵍⵉ ⴳ ⵓⵏⴰⵎⵎⴰⵙ ⵉ ⵓⵙⵉⵏⴼⵓ, ⵜⵉⵎⵙⴷⵓⴽⴽⴰⵍ ⴷ ⵓⵎⵎⴰⵏ ⵏ ⵉⵎⵣⵔⴰⵢⵏ." }
    },
    {
      key: "oujda",
      color: "#1f6a43",
      fr: { name: "Oujda", text: "Point d'écoute pour les services de proximité dans l'Oriental." },
      ar: { name: "وجدة", text: "نقطة استقبال لخدمات القرب بجهة الشرق." },
      zgh: { name: "ⵡⵓⵊⴷⴰ", text: "ⴰⵎⴽⴰⵏ ⵏ ⵓⵙⵍⵍⵉ ⵉ ⵉⵎⴰⵍⴰⵙⵙⵏ ⵏ ⵓⵣⴷⵉ ⴳ ⵓⵛⵛⵔⵇ." }
    }
  ],
  partners: [
    { name: "Banque Populaire", logo: "assets/images/banks/Banque%20Populaire.png" },
    { name: "Wafa Immobilier", logo: "assets/images/banks/Wafa%20Immobilier.png" },
    { name: "BMCI", logo: "assets/partenaires/bmci.png" },
    { name: "Kitea", logo: "assets/images/Partenariats/Kitea.png" },
    { name: "SNTL", logo: "assets/partenaires/sntl.png" },
    { name: "Wafa Assurance", logo: "assets/partenaires/wafa.png" },
    { name: "Saham Assurance", logo: "assets/partenaires/saham-assurance.png" },
    { name: "Wafa IMA Assistance", logo: "assets/partenaires/wafainjad.png" },
    { name: "Salafin", logo: "assets/partenaires/salafin.png" }
  ]
};


import { news } from "./news.js";
siteData.news = news;
