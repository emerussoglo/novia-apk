export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  badge: string;
  deviceType: string;
  description: string;
  highlights: string[];
  mockupImage: string;
  images?: string[];
  downloadFile: string;
  availableForPurchase: boolean;
  visualVariant: "capcut" | "photoshop" | "premiere" | "sound-effects" | "vypn";
  longDescription?: string;
  whyChoose?: string[];
  whatYouGet?: string[];
  targetAudience?: string[];
  technicalSpecs?: Record<string, string>;
  faq?: Array<{ question: string; answer: string }>;
};

export const products: Product[] = [
  {
    id: "capcut-pro",
    name: "CapCut Pro — Téléphone",
    price: 2000,
    category: "Montage vidéo",
    badge: "TÉLÉPHONE",
    deviceType: "Téléphone",

    description:
      "Passez au niveau supérieur sur mobile : créez des vidéos captivantes avec des effets premium, des animations, des sous-titres automatiques et des outils de montage avancés.",

    longDescription:
      "Donnez une nouvelle dimension à vos vidéos directement depuis votre téléphone. CapCut Pro vous permet de réaliser des montages plus créatifs, d'ajouter des effets visuels avancés, de travailler vos textes et animations, d'utiliser les outils de sous-titrage automatique et d'exploiter des fonctionnalités de retouche qui facilitent la création de vidéos professionnelles. Que vous créiez des TikTok, des Reels, des Shorts ou des vidéos publicitaires, profitez d'un environnement de montage plus complet pour donner vie à vos idées.",

    highlights: [
      "Export vidéo haute résolution, jusqu'à 4K selon les options disponibles.",
      "Sous-titres automatiques et personnalisation avancée des textes.",
      "Animations, transitions, filtres et effets visuels premium.",
      "Outils de suppression d'arrière-plan et de retouche selon les fonctionnalités disponibles.",
      "Création de vidéos plus professionnelles directement sur votre smartphone.",
    ],

    images: [
      "/img/mockup/CapCut.png",
    ],

    mockupImage: "/img/mockup/CapCut.png",
    downloadFile: "/img/capcut-telephone-nova.pdf",
    availableForPurchase: true,
    visualVariant: "capcut",

    whyChoose: [
      "Donnez un rendu plus professionnel à vos vidéos sans logiciel complexe.",
      "Créez des sous-titres plus rapidement grâce aux outils automatiques.",
      "Rendez vos vidéos plus dynamiques avec des animations, effets et transitions.",
      "Accédez à des outils créatifs premium pour enrichir vos montages.",
      "Montez, retouchez et exportez vos contenus directement depuis votre téléphone.",
    ],

    whatYouGet: [
      "Une offre CapCut Pro pour téléphone selon les modalités de livraison.",
      "Les instructions nécessaires pour profiter de votre offre.",
      "Un accompagnement en cas de difficulté liée à la livraison.",
    ],

    targetAudience: [
      "Créateurs TikTok, Instagram Reels et YouTube Shorts.",
      "Community managers et gestionnaires de réseaux sociaux.",
      "Entrepreneurs souhaitant réaliser leurs propres vidéos publicitaires.",
      "Influenceurs et créateurs de contenu.",
      "Débutants souhaitant améliorer rapidement la qualité de leurs montages.",
    ],

    technicalSpecs: {
      "Plateforme": "Téléphone",
      "Compatibilité": "Android ou iOS selon la version de l'application et l'offre",
      "Fonctionnalités": "Outils premium selon l'offre et la version disponible",
      "Export": "Résolution disponible selon l'appareil et les paramètres",
      "Livraison": "Instructions de livraison après confirmation",
    },

    faq: [
      {
        question: "Qu'est-ce que CapCut Pro apporte de plus ?",
        answer:
          "CapCut Pro donne accès à des outils et contenus premium qui peuvent enrichir vos montages : effets, transitions, animations, outils de retouche, sous-titrage et options d'export avancées selon l'offre disponible.",
      },
      {
        question: "Puis-je exporter mes vidéos en 4K ?",
        answer:
          "L'export en 4K est disponible lorsque l'application, l'appareil et les paramètres du projet le permettent. Les options d'export peuvent varier selon votre appareil et votre version.",
      },
      {
        question: "Puis-je créer des vidéos pour mes réseaux sociaux ?",
        answer:
          "Oui. Vous pouvez créer des vidéos pour TikTok, Instagram, Facebook, YouTube Shorts et d'autres plateformes en utilisant les outils de montage disponibles.",
      },
      {
        question: "Comment vais-je recevoir mon offre ?",
        answer:
          "Les instructions et les modalités de livraison vous sont communiquées après confirmation de votre commande.",
      },
    ],
  },

  {
    id: "capcut-pc",
    name: "CapCut Pro — Ordinateur",
    price: 2000,
    category: "Montage vidéo",
    badge: "ORDINATEUR",
    deviceType: "Ordinateur",

    description:
      "Transformez vos vidéos en contenus professionnels sur ordinateur grâce aux outils avancés de montage, d'animation, de retouche et de création.",

    longDescription:
      "Passez à un montage vidéo plus confortable et plus précis sur ordinateur. CapCut Pro Desktop vous permet de travailler vos séquences, de structurer vos montages sur une timeline, d'animer vos textes, d'ajouter des transitions, de retoucher vos images et de donner plus de rythme à vos productions. Avec ses outils créatifs, ses effets visuels, ses fonctionnalités audio et ses options avancées selon la version disponible, réalisez des vidéos adaptées aux réseaux sociaux, à la publicité, aux projets professionnels et à YouTube.",

    highlights: [
      "Montage vidéo sur une timeline pour organiser vos séquences.",
      "Animations, keyframes et effets pour enrichir vos créations.",
      "Outils de détourage, chroma key et retouche selon les fonctionnalités disponibles.",
      "Sous-titres, effets audio, transitions et outils créatifs premium.",
      "Options d'export avancées, notamment en haute résolution selon votre configuration.",
    ],

    images: [
      "/img/mockup/CapCut.png",
    ],

    mockupImage: "/img/mockup/CapCut.png",
    downloadFile: "/img/Capcut-pro-novia.pdf",
    availableForPurchase: true,
    visualVariant: "capcut",

    whyChoose: [
      "Gagnez en précision grâce au montage sur ordinateur.",
      "Travaillez vos séquences, vos textes et vos animations avec plus de confort.",
      "Donnez une dimension plus professionnelle à vos vidéos.",
      "Améliorez vos productions avec des effets, des transitions et des outils de retouche.",
      "Réalisez des vidéos publicitaires, des contenus YouTube et des projets clients.",
    ],

    whatYouGet: [
      "Une offre CapCut Pro pour ordinateur selon les modalités de livraison.",
      "Les instructions nécessaires pour profiter de votre offre.",
      "Un accompagnement en cas de difficulté liée à la livraison.",
    ],

    targetAudience: [
      "Monteurs vidéo.",
      "YouTubers et créateurs de contenu.",
      "Community managers et agences digitales.",
      "Entrepreneurs réalisant des vidéos publicitaires.",
      "Freelances et créateurs de vidéos pour leurs clients.",
    ],

    technicalSpecs: {
      "Plateforme": "Ordinateur",
      "Compatibilité": "Windows ou macOS selon la version de l'application",
      "Configuration": "Dépend de l'appareil et de la version du logiciel",
      "Fonctionnalités": "Outils premium selon l'offre et la version disponible",
      "Export": "Résolution disponible selon la configuration",
      "Livraison": "Instructions de livraison après confirmation",
    },

    faq: [
      {
        question: "Pourquoi choisir CapCut Pro sur ordinateur ?",
        answer:
          "La version ordinateur offre un environnement de montage confortable pour organiser vos séquences, travailler les animations, retoucher vos vidéos et réaliser des productions plus élaborées.",
      },
      {
        question: "Puis-je réaliser des vidéos publicitaires avec CapCut ?",
        answer:
          "Oui. Vous pouvez réaliser des vidéos promotionnelles, des présentations de produits, des vidéos d'entreprise, des contenus pour les réseaux sociaux et bien d'autres projets.",
      },
      {
        question: "Puis-je utiliser les animations et les effets ?",
        answer:
          "Vous pouvez utiliser les outils d'animation, les effets, les transitions et les autres fonctionnalités disponibles dans votre version du logiciel.",
      },
      {
        question: "Comment vais-je recevoir mon offre ?",
        answer:
          "Les instructions et les modalités de livraison vous sont communiquées après confirmation de votre commande.",
      },
    ],
  },

  {
    id: "photoshop",
    name: "Adobe Photoshop",
    price: 3000,
    category: "Design graphique",
    badge: "ORDINATEUR",
    deviceType: "Ordinateur",

    description:
      "Créez des visuels percutants, retouchez vos photos, concevez des affiches et donnez vie à vos idées avec les outils de création et de retouche de Photoshop.",

    longDescription:
      "Transformez vos idées en créations visuelles de qualité. Photoshop vous offre un environnement puissant pour retoucher des photos, supprimer des éléments indésirables, détourer des sujets, travailler vos calques, créer des affiches, concevoir des visuels publicitaires et réaliser des compositions créatives. Grâce à ses outils de sélection, ses masques, ses fonctionnalités de retouche et ses outils assistés par intelligence artificielle selon la version et l'offre disponibles, vous disposez d'un espace de création polyvalent pour vos projets personnels et professionnels.",

    highlights: [
      "Retouchez vos photos et améliorez leur rendu.",
      "Supprimez ou remplacez des éléments dans vos images.",
      "Détourez des sujets et créez des compositions visuelles.",
      "Concevez des affiches, flyers, bannières et visuels publicitaires.",
      "Exploitez les outils IA disponibles pour accélérer certaines créations.",
    ],

    images: [
      "/img/mockup/Photoshop.png",
    ],

    mockupImage: "/img/mockup/Photoshop.png",
    downloadFile: "/img/photoshop.txt",
    availableForPurchase: true,
    visualVariant: "photoshop",

    whyChoose: [
      "Transformez une photo ordinaire en visuel professionnel.",
      "Retirez les arrière-plans et isolez facilement vos sujets.",
      "Créez des affiches et des designs adaptés à vos campagnes.",
      "Travaillez avec les calques, les masques et les outils de retouche.",
      "Accélérez vos créations grâce aux outils intelligents disponibles dans Photoshop.",
    ],

    whatYouGet: [
      "Une offre Photoshop selon les modalités de livraison.",
      "Les instructions nécessaires pour profiter de votre offre.",
      "Un accompagnement en cas de difficulté liée à la livraison.",
    ],

    targetAudience: [
      "Graphistes et designers.",
      "Photographes et retoucheurs.",
      "Entrepreneurs et responsables marketing.",
      "Créateurs de contenus et community managers.",
      "Étudiants et passionnés de design graphique.",
    ],

    technicalSpecs: {
      "Plateforme": "Ordinateur",
      "Compatibilité": "Windows ou macOS selon la version",
      "Configuration": "Dépend de la version du logiciel",
      "Formats": "PSD, JPEG, PNG, TIFF et autres formats compatibles",
      "Fonctionnalités IA": "Disponibles selon la version, l'offre et les conditions Adobe",
      "Livraison": "Instructions de livraison après confirmation",
    },

    faq: [
      {
        question: "Que puis-je faire avec Photoshop ?",
        answer:
          "Photoshop permet de retoucher des photos, créer des affiches, concevoir des visuels publicitaires, détourer des images, travailler des compositions et bien plus encore.",
      },
      {
        question: "Puis-je supprimer l'arrière-plan d'une image ?",
        answer:
          "Oui. Photoshop propose des outils permettant d'isoler un sujet et de supprimer ou modifier son arrière-plan.",
      },
      {
        question: "Photoshop dispose-t-il d'outils d'intelligence artificielle ?",
        answer:
          "Oui. Photoshop propose plusieurs outils assistés par IA. Leur disponibilité et leurs conditions d'utilisation dépendent de la version et de l'offre.",
      },
      {
        question: "Comment vais-je recevoir mon offre ?",
        answer:
          "Les instructions et les modalités de livraison vous sont communiquées après confirmation de votre commande.",
      },
    ],
  },

  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro",
    price: 3000,
    category: "Montage vidéo",
    badge: "ORDINATEUR",
    deviceType: "Ordinateur",

    description:
      "Montez des vidéos de qualité professionnelle, travaillez vos séquences, améliorez votre audio et réalisez des contenus prêts à être diffusés.",

    longDescription:
      "Donnez à vos vidéos une finition plus professionnelle avec Adobe Premiere Pro. Organisez vos rushs, construisez vos séquences, travaillez vos transitions, améliorez vos couleurs, ajustez votre audio et créez des montages adaptés à vos projets. Grâce aux outils de montage avancés, aux fonctionnalités de sous-titrage, aux outils de traitement audio, à l'étalonnage et aux fonctions assistées disponibles selon la version, vous pouvez réaliser des productions pour YouTube, la publicité, les réseaux sociaux, les événements et les projets audiovisuels.",

    highlights: [
      "Organisez vos séquences et réalisez des montages structurés.",
      "Travaillez vos couleurs avec les outils d'étalonnage.",
      "Améliorez votre audio et ajustez vos pistes sonores.",
      "Créez et personnalisez des sous-titres.",
      "Produisez des vidéos pour YouTube, la publicité et les réseaux sociaux.",
    ],

    images: [
      "/img/mockup/premiere.png",
    ],

    mockupImage: "/img/mockup/premiere.png",
    downloadFile: "/img/premiere-pro-novia.pdf",
    availableForPurchase: true,
    visualVariant: "premiere",

    whyChoose: [
      "Donnez une finition plus professionnelle à vos vidéos.",
      "Organisez efficacement vos rushs et vos séquences.",
      "Améliorez le rendu visuel grâce aux outils de correction et d'étalonnage.",
      "Travaillez votre son, vos transitions et vos sous-titres.",
      "Réalisez des vidéos destinées à vos clients, à votre audience ou à votre entreprise.",
    ],

    whatYouGet: [
      "Une offre Adobe Premiere Pro selon les modalités de livraison.",
      "Les instructions nécessaires pour profiter de votre offre.",
      "Un accompagnement en cas de difficulté liée à la livraison.",
    ],

    targetAudience: [
      "Monteurs vidéo professionnels et débutants.",
      "YouTubers et créateurs de contenu.",
      "Agences de communication et de production.",
      "Entreprises réalisant des contenus audiovisuels.",
      "Freelances et vidéastes événementiels.",
    ],

    technicalSpecs: {
      "Plateforme": "Ordinateur",
      "Compatibilité": "Windows ou macOS selon la version",
      "Configuration": "Dépend de la version du logiciel et des projets",
      "Formats": "Formats vidéo et audio pris en charge par Premiere Pro",
      "Fonctionnalités IA": "Disponibles selon la version et l'offre Adobe",
      "Livraison": "Instructions de livraison après confirmation",
    },

    faq: [
      {
        question: "Que puis-je réaliser avec Premiere Pro ?",
        answer:
          "Vous pouvez réaliser des vidéos YouTube, des publicités, des vidéos événementielles, des contenus pour les réseaux sociaux, des interviews et des productions audiovisuelles.",
      },
      {
        question: "Puis-je créer des sous-titres automatiquement ?",
        answer:
          "Premiere Pro dispose d'outils de transcription et de sous-titrage. Leur disponibilité et leur fonctionnement dépendent de la version utilisée.",
      },
      {
        question: "Puis-je améliorer les couleurs de mes vidéos ?",
        answer:
          "Oui. Premiere Pro propose des outils de correction colorimétrique et d'étalonnage permettant d'améliorer et d'harmoniser le rendu de vos vidéos.",
      },
      {
        question: "Comment vais-je recevoir mon offre ?",
        answer:
          "Les instructions et les modalités de livraison vous sont communiquées après confirmation de votre commande.",
      },
    ],
  },

  {
    id: "sfx",
    name: "Sound Effects (SFX)",
    price: 3000,
    category: "Audio",
    badge: "EFFETS SONORES",
    deviceType: "Montage vidéo",

    description:
      "Donnez du rythme, de l'impact et de l'émotion à vos vidéos grâce à une bibliothèque d'effets sonores pour vos montages.",

    longDescription:
      "Un bon montage ne repose pas uniquement sur les images. Le son joue un rôle essentiel dans l'émotion, le rythme et l'impact d'une vidéo. Cette bibliothèque d'effets sonores vous permet d'enrichir vos créations avec des sons de transition, des impacts, des whoosh, des ambiances, des effets numériques, des notifications et bien d'autres éléments sonores. Gagnez du temps dans vos recherches et disposez d'une collection de sons pour dynamiser vos montages, vos publicités, vos vidéos de réseaux sociaux et vos projets créatifs.",

    highlights: [
      "Des effets sonores pour dynamiser vos montages.",
      "Des whoosh, impacts, transitions et effets numériques.",
      "Des ambiances et sons adaptés à différents types de vidéos.",
      "Une bibliothèque organisée pour retrouver rapidement le son recherché.",
      "Compatible avec de nombreux logiciels de montage et de création audio.",
    ],

    images: [
      "/img/mockup/sfx.png",
    ],

    mockupImage: "/img/mockup/sfx.png",
    downloadFile: "/img/sfx-novia.pdf",
    availableForPurchase: true,
    visualVariant: "sound-effects",

    whyChoose: [
      "Rendez vos vidéos plus dynamiques et immersives.",
      "Ajoutez du rythme à vos transitions et à vos animations.",
      "Renforcez l'impact de vos vidéos publicitaires.",
      "Gagnez du temps en évitant de rechercher vos sons un par un.",
      "Disposez d'une bibliothèque adaptée à plusieurs styles de création.",
    ],

    whatYouGet: [
      "Une bibliothèque d'effets sonores selon le contenu réel du pack.",
      "Des fichiers audio organisés par catégories si cela est prévu dans le pack.",
      "Les instructions nécessaires pour accéder à votre téléchargement.",
    ],

    targetAudience: [
      "Monteurs vidéo.",
      "Créateurs TikTok, Reels et YouTube Shorts.",
      "Motion designers et animateurs.",
      "Vidéastes publicitaires et professionnels du marketing.",
      "Podcasters et créateurs de contenus audio.",
    ],

    technicalSpecs: {
      "Type de produit": "Bibliothèque d'effets sonores",
      "Formats": "Selon les fichiers contenus dans le pack",
      "Compatibilité": "Logiciels de montage vidéo et audio compatibles avec les fichiers fournis",
      "Utilisation": "Selon les conditions de licence du pack",
      "Livraison": "Téléchargement après confirmation",
    },

    faq: [
      {
        question: "À quoi servent les effets sonores ?",
        answer:
          "Ils permettent de renforcer les transitions, les animations, les changements de scène, les actions, les introductions et les moments importants de vos vidéos.",
      },
      {
        question: "Puis-je utiliser ces sons dans mes vidéos YouTube ?",
        answer:
          "L'utilisation dépend des conditions de licence des fichiers contenus dans le pack. Vérifiez la licence fournie avant toute utilisation commerciale ou publication monétisée.",
      },
      {
        question: "Avec quels logiciels puis-je utiliser les effets sonores ?",
        answer:
          "Les fichiers audio peuvent être utilisés dans les logiciels de montage et de création audio compatibles avec les formats livrés.",
      },
      {
        question: "Comment vais-je recevoir le pack ?",
        answer:
          "Les instructions et le lien de téléchargement vous sont communiqués après confirmation de votre commande.",
      },
    ],
  },

  {
  id: "vypn",
  name: "VYPN — Accès Divertissement",
  price: 0, // À remplacer par ton prix
  category: "Streaming et divertissement",
  badge: "MULTI-ÉCRANS",
  deviceType: "Téléphone & Ordinateur",

  description:
    "Profitez d'une expérience de divertissement accessible depuis votre téléphone ou votre ordinateur. Accédez au site dédié pour découvrir les chaînes TV, programmes sportifs, séries et contenus disponibles.",

  longDescription:
    "Découvrez une nouvelle façon d'accéder à vos contenus de divertissement. Avec VYPN, utilisez une application intégrant une barre de recherche pour ouvrir directement le site geil.to. Depuis votre téléphone ou votre ordinateur compatible, vous pouvez accéder à l'interface du service et consulter les contenus qui y sont proposés, notamment des chaînes de télévision, des programmes sportifs, des séries et d'autres divertissements. Une solution pratique pour retrouver différents types de contenus depuis un même environnement, sans avoir à rechercher chaque programme séparément.",

  highlights: [
    "Accès au site geil.to directement depuis la barre de recherche intégrée à VYPN.",
    "Consultation des chaînes de télévision proposées sur le service.",
    "Accès aux programmes sportifs disponibles.",
    "Découverte de séries et de contenus de divertissement.",
    "Utilisation possible sur téléphone et ordinateur compatibles.",
    "Interface de navigation simple pour accéder au site.",
  ],

  images: [
    "/img/mockup/VYPN.png",
  ],

  mockupImage: "/img/mockup/vypn.jpeg",
  downloadFile: "/img/vypn-nova.pdf",
  availableForPurchase: true,
  visualVariant: "vypn",

  whyChoose: [
    "Retrouvez différents types de divertissements depuis un même accès.",
    "Consultez les contenus disponibles sans multiplier les recherches.",
    "Accédez au service depuis un téléphone ou un ordinateur compatible.",
    "Profitez d'une procédure d'accès expliquée étape par étape.",
    "Bénéficiez d'une solution pratique pour vos moments de détente.",
  ],

  whatYouGet: [
    "Le guide d'installation et d'utilisation de VYPN au format PDF.",
    "Le lien d'accès au site geil.to.",
    "Les instructions pour accéder au service depuis votre appareil.",
    "Un accompagnement en cas de difficulté liée à la procédure d'accès.",
  ],

  targetAudience: [
    "Personnes souhaitant consulter des chaînes TV en ligne.",
    "Amateurs de programmes sportifs.",
    "Personnes intéressées par les séries et le divertissement.",
    "Utilisateurs souhaitant accéder à leurs contenus depuis un téléphone.",
    "Utilisateurs préférant regarder leurs programmes sur ordinateur.",
  ],

  technicalSpecs: {
    "Application": "VYPN",
    "Site d'accès": "geil.to",
    "Plateforme": "Téléphone et ordinateur",
    "Compatibilité": "Selon les versions disponibles de VYPN",
    "Système": "Android, Windows ou macOS selon la version compatible",
    "Navigation": "Barre de recherche intégrée à l'application",
    "Contenus": "Selon le catalogue et les droits de diffusion du service",
    "Livraison": "Guide PDF et instructions d'accès après confirmation",
  },

  faq: [
    {
      question: "Qu'est-ce que VYPN ?",
      answer:
        "VYPN est l'application utilisée dans cette procédure pour ouvrir le site geil.to grâce à sa barre de recherche intégrée.",
    },
    {
      question: "Quels types de contenus puis-je retrouver ?",
      answer:
        "Le site peut proposer des chaînes de télévision, des programmes sportifs, des séries et d'autres contenus de divertissement. Le catalogue dépend du service et de sa disponibilité.",
    },
    {
      question: "Puis-je utiliser VYPN sur mon téléphone ?",
      answer:
        "Oui, si une version compatible est disponible pour votre appareil. Le guide explique comment installer l'application et accéder au site.",
    },
    {
      question: "Puis-je également l'utiliser sur ordinateur ?",
      answer:
        "Oui, sous réserve de disposer d'une version compatible avec Windows ou macOS. Vérifiez la disponibilité de la version avant l'installation.",
    },
    {
      question: "Comment accéder au site après l'installation ?",
      answer:
        "Ouvrez VYPN, repérez sa barre de recherche intégrée, saisissez geil.to et validez pour ouvrir le site.",
    },
    {
      question: "Vais-je recevoir un guide d'utilisation ?",
      answer:
        "Oui, un guide PDF explique les différentes étapes, de l'installation de l'application jusqu'à l'ouverture du site.",
    },
  ],
},
];

export function getOrderDelivery(productIds: string[]) {
  return {
    files: Array.from(
      new Set(
        products
          .filter((product) => productIds.includes(product.id))
          .map((product) => product.downloadFile),
      ),
    ),
  };
}

export function getProduct(productId: string) {
  return products.find((product) => product.id === productId);
}