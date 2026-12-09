// Index de la recherche du site (ex-secondary-pages.js).
export const SEARCH_INDEX = [
  { key: 'home',          url: 'index.html',                            icon: 'fa-house' },
  { key: 'foundation',    url: 'fondation.html',                        icon: 'fa-landmark' },
  { key: 'minister',      url: 'la-fondation/mot-du-ministre/index.html',           icon: 'fa-user-tie', parent: 'foundation' },
  { key: 'president',     url: 'la-fondation/mot-du-president/index.html',          icon: 'fa-user-tie', parent: 'foundation' },
  { key: 'history',       url: 'histoire-mission-valeurs.html',         icon: 'fa-clock-rotate-left', parent: 'foundation' },
  { key: 'values',        url: 'nos-valeurs.html',                      icon: 'fa-gem', parent: 'foundation' },
  { key: 'governance',    url: 'la-fondation/gouvernance/index.html',   icon: 'fa-scale-balanced', parent: 'foundation' },
  { key: 'adhesion',      url: 'adhesion.html',                         icon: 'fa-id-card' },
  { key: 'adherents',     url: 'adhesion/adherents-beneficiaires.html', icon: 'fa-users', parent: 'adhesion' },
  { key: 'procedure',     url: 'adhesion/procedure-adhesion.html',      icon: 'fa-file-signature', parent: 'adhesion' },
  { key: 'cotisations',   url: 'adhesion/cotisations.html',             icon: 'fa-coins', parent: 'adhesion' },
  { key: 'services',      url: 'prestations.html',                      icon: 'fa-hand-holding-heart' },
  { key: 'prevoyance',    url: 'services/prevoyance.html',              icon: 'fa-heart-pulse', parent: 'services' },
  { key: 'culture',       url: 'services/culture-loisirs-voyages.html', icon: 'fa-plane', parent: 'services' },
  { key: 'scolarisation', url: 'services/formation-scolarisation.html', icon: 'fa-graduation-cap', parent: 'services' },
  { key: 'logement',      url: 'services/acces-logement.html',          icon: 'fa-house-chimney', parent: 'services' },
  { key: 'projets',       url: 'services/projets-personnels.html',      icon: 'fa-lightbulb', parent: 'services' },
  { key: 'quotidien',     url: 'services/services-quotidien.html',      icon: 'fa-utensils', parent: 'services' },
  { key: 'docSpace',      url: 'espace-documentaire.html',              icon: 'fa-folder-open' },
  { key: 'mediatheque',   url: 'mediatheque.html',                      icon: 'fa-photo-film' },
  { key: 'media2017',     url: 'mediatheque.html#galerie-2017',         icon: 'fa-images', parent: 'mediatheque' },
  { key: 'media2018',     url: 'mediatheque.html#galerie-2018',         icon: 'fa-images', parent: 'mediatheque' },
  { key: 'media2019',     url: 'mediatheque.html#galerie-2019',         icon: 'fa-images', parent: 'mediatheque' },
  { key: 'media2020',     url: 'mediatheque.html#galerie-2020',         icon: 'fa-images', parent: 'mediatheque' },
  { key: 'news',          url: 'actualites.html',                       icon: 'fa-newspaper' },
  { key: 'events',        url: 'agenda-solidaire.html',                 icon: 'fa-calendar-days' },
  { key: 'contact',       url: 'contact.html',                          icon: 'fa-envelope' },
  { key: 'coordinates',   url: 'contact.html#coordonnees',              icon: 'fa-map-location-dot', parent: 'contact' },
  { key: 'regional',      url: 'contact.html#relais-regionaux',         icon: 'fa-map-pin', parent: 'contact' },
  { key: 'social',        url: 'contact.html#reseaux-sociaux',          icon: 'fa-share-nodes', parent: 'contact' },
  { key: 'member',        url: 'espace-adherent.html',                  icon: 'fa-user-shield' },
  { key: 'recruit',       url: 'recrutement-carrieres.html',            icon: 'fa-briefcase' }
];

export const SEARCH_KEYWORDS = {
  home: 'accueil home fos agri fondation oeuvres sociales ministere agriculture',
  foundation: 'fondation mission valeurs gouvernance histoire organisation ministre president',
  minister: 'ministre mot message institutionnel vision sociale fondation',
  president: 'president mot message gouvernance proximite services fondation',
  history: 'histoire mission valeurs etapes chronologie solidarite proximite equite inclusion fondation',
  values: 'valeurs equite proximite service inclusion solidarite fondation engagements principes',
  governance: 'gouvernance comite directeur executif conseil gestion controle instances organigramme',
  adhesion: 'adhesion adherents beneficiaires cotisations procedure documents inscription',
  adherents: 'adherents beneficiaires actifs retraites famille ayants droit adherents adherentes beneficiaires actifs retraites detaches organismes sous tutelle المنخرطون والمنخرطات المستفيدون المتقاعدون الملحقون ⵉⵎⵓⵏⵏ ⴷ ⵜⵎⵓⵏⵉⵏ ⵉⵎⵙⵜⴼⴰⴷⵏ',
  procedure: 'procedure adhesion inscription pieces dossier documents formulaire',
  cotisations: 'cotisations contribution paiement adhesion adherent cotisations cotisation detaches retraites actifs contribution الاشتراكات الملحقون المتقاعدون العاملون ⵜⵉⵡⵙⵉⵡⵉⵏ ⵉⵎⴷⴽⴽⵯⴰⵍⵏ',
  services: 'prestations services sociaux prevoyance logement culture scolarisation projets adhesion',
  prevoyance: 'prevoyance medico sociale medical assurance assistance sante transport sanitaire centre medical amc amts assurance maladie complementaire assistance medicale transport sanitaire centre medico social medico-social sanlam wafa ima التأمين الصحي التكميلي المساعدة الطبية والنقل الصحي المركز الطبي الاجتماعي الاحتياط ⴰⵙⵙⵓⵔⴰⵏⵙ ⴰⴷⵓⵙⴰⵏ ⴰⵎⵔⵏⴰⵡ ⵜⴰⵍⵍⴰⵍⵜ ⵜⴰⴷⵓⵙⴰⵏⵜ ⴰⵙⵉⵡⴹ ⴰⴷⵓⵙⴰⵏ',
  culture: 'culture loisirs voyages colonies omra pelerinage ceremonies conventions colonies colonie de vacances sejours culturels sejour culturel omra pelerinage hajj excursions camps celebrations partenariats assurance voyage wafa ima مخيمات إقامات ثقافية العمرة الحج رحلات تأمين السفر الشراكات ⵜⵉⵎⵥⵥⵉⵢⵏ ⵜⵉⵖⵔⵎⵉⵏ ⵜⵉⴷⵍⵙⴰⵏⵉⵏ ⵄⵓⵎⵔⴰ ⵓⵃⵊⵊ ⵜⴰⵏⴰⵎⵎⴰⵍⵜ ⵏ ⵓⵙⵉⴽⵍ',
  scolarisation: 'scolarisation formation coaching scolaire bourses excellence rentree education bourse d excellence bourse sociale prime de rentree scolaire coaching scolaire parental conventions educatives baccalaureat منحة التميز المنحة الاجتماعية منحة الدخول المدرسي المواكبة الدراسية الاتفاقيات التربوية ⵜⴰⵎⵓⴷⴰ ⵏ ⵜⵎⵥⵉ ⵜⴰⵎⵓⴷⴰ ⵜⴰⵏⴰⵎⵓⵏⵜ ⴰⵎⵓⴷⴷⵓ ⴰⵙⵍⵎⴰⴷ',
  logement: 'logement habitat appui logement aide credit banque promoteur immobilier promoteurs promoteur immobilier credit immobilier banque al omrane cgi appui au logement المنعشون العقاريون القروض العقارية دعم السكن ⴰⵎⵓⴷⴷⵓ ⵏ ⵓⵙⵖⵉⵎ',
  projets: 'projets personnels credits sociaux financement partenariat tarifs preferentiels credits sociaux credit social credit consommation promoteurs assurance automobile mamda sntl ameublement kitea transport oncf supratours القروض الاجتماعية قروض الاستهلاك تأمين السيارات مؤسسات التأثيث مؤسسات النقل ⵉⵔⴹⴰⵍⵏ ⵉⵏⵎⴰⵍⴰⵏ ⵜⴰⵏⴰⵎⵎⴰⵍⵜ ⵏ ⵜⵓⵎⴱⵉⵍⵜ ⵜⵉⵎⴳⵓⵔⵉⵡⵉⵏ ⵏ ⵓⵣⵣⵓⵖⵔ',
  quotidien: 'services du quotidien restauration collective restaurant cantine transport du personnel bus restauration collective restaurant cantine transport du personnel bus الإطعام الجماعي نقل الموظفين ⴰⵙⵓⵎⵎⵓ ⴰⵎⵓⵏ ⴰⵙⵙⵉⵡⴹ ⵏ ⵉⵎⵙⵡⵓⵔⵉⵢⵏ',
  docSpace: 'espace documentaire documents telechargement fichiers ressources',
  education: 'education culture formation scolarisation enfants ecole',
  mediatheque: 'mediatheque galerie photos videos images media albums',
  media2017: 'galerie 2017 photos images mediatheque',
  media2018: 'galerie 2018 photos images mediatheque',
  media2019: 'galerie 2019 photos images mediatheque',
  media2020: 'galerie 2020 photos images mediatheque',
  news: 'actualites annonces nouvelles communiques conventions campagnes programmes appel d offres appels d offres annonces communiques طلبات العروض البلاغات ⵉⵙⵙⵓⵜⵔⵏ ⵏ ⵓⴼⴰⵔⵙ',
  events: 'agenda solidaire calendrier evenements operations campagnes echeances',
  contact: 'contact coordonnees adresse telephone email localisation relais regionaux reseaux sociaux',
  coordinates: 'coordonnees contact adresse telephone email localisation carte',
  regional: 'relais regionaux regions coordination proximite contact',
  social: 'reseaux sociaux facebook instagram youtube partage contact',
  member: 'espace adherent portail agent compte services accompagnement suivi',
  recruit: 'recrutement carrieres emploi candidature offre avis concours poste metier rh ressources humaines appel d offres appels التوظيف المسارات المهنية الترشيح طلبات العروض ⴰⵙⴽⵛⵎ ⵖⵔ ⵜⵡⵓⵔⵉ ⵉⴱⵔⵉⴷⵏ ⵏ'
};

// La page de recherche indexe aussi « blog / article » pour les actualités.
export const SEARCH_PAGE_KEYWORDS = {
  ...SEARCH_KEYWORDS,
  news: 'actualites annonces nouvelles communiques conventions campagnes programmes blog article articles'
};

// L'accueil propose aussi l'ancienne page « Éducation et culture ».
export const HOME_SEARCH_INDEX = SEARCH_INDEX.flatMap((entry) => (
  entry.key === 'docSpace' ? [entry, { key: 'education', url: 'services/education-culture.html', icon: 'fa-book-open', parent: 'docSpace' }] : [entry]
));
