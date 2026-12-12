export const CATEGORIES = [
  {
    id: 'electricien',
    name: 'Électricien',
    shortDesc: 'Pannes, tableaux, prises & éclairage',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Type de panne ou installation', 'Urgence (Aujourd’hui ou planifié)'],
  },
  {
    id: 'plombier',
    name: 'Plombier',
    shortDesc: 'Fuites, chauffe-eau, robinetterie & canalisation',
    image:
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Fuite active ou installation', 'Étage / accès au compteur'],
  },
  {
    id: 'pool-cleaner',
    name: 'Entretien Piscine',
    shortDesc: 'Nettoyage bassin, filtration & traitement eau',
    image:
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Taille approximative du bassin', 'Nettoyage ponctuel ou abonnement'],
  },
  {
    id: 'dj-sonorisation',
    name: 'DJ & Sonorisation',
    shortDesc: 'Soirées, anniversaires, événements & pack sono',
    image:
      'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Date & durée estimée', 'Nombre d’invités / espace'],
  },
  {
    id: 'video-mariage',
    name: 'Vidéo & Photo Mariage',
    shortDesc: 'Mariage, fiançailles, clip & reportage complet',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Date de l’événement', 'Photo, vidéo ou pack complet'],
  },
  {
    id: 'nettoyage-maison',
    name: 'Nettoyage Maison',
    shortDesc: 'Ménage complet, après travaux, appartements & villas',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Surface ou nombre de pièces', 'Ménage standard ou après travaux'],
  },
  {
    id: 'peinture-maison',
    name: 'Peinture Maison',
    shortDesc: 'Enduit, peinture intérieure, façade & finitions',
    image:
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Pièces ou façade à peindre', 'Fourniture peinture incluse ou main d’œuvre'],
  },
  {
    id: 'transport-marchandises',
    name: 'Transport & Marchandises',
    shortDesc: 'Déménagement, meubles, matériel & colis lourds',
    image:
      'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Point de départ & arrivée', 'Volume / besoin d’aide au chargement'],
  },
  {
    id: 'personal-trainer',
    name: 'Personal Trainer',
    shortDesc: 'Coaching à domicile, perte de poids, remise en forme',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    triageQuestions: ['Objectif (forme, perte de poids, renforcement)', 'À domicile ou en extérieur'],
  },
];

export const ZONES = [
  'Toutes les zones',
  'Sfax Centre & Route de Mahdia',
  'Sfax Sakiet Ezzit & Gremda',
  'Nabeul & Hammamet',
  'Tunis Centre, Marsa & Ariana',
  'Sousse & Monastir',
];

export const INITIAL_PROVIDERS = [
  {
    id: 'pro-1',
    name: 'Karim Mansouri',
    categoryId: 'electricien',
    categoryLabel: 'Électricien',
    cityZone: 'Sfax Centre & Route de Mahdia',
    isDispo: true,
    verified: true,
    yearsExp: 8,
    startingPrice: 35,
    walletBalance: 24,
    rating: 4.9,
    reviewCount: 38,
    completedJobs: 112,
    phone: '+216 24 512 890',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    bio: 'Électricien bâtiment et dépannage rapide : tableaux électriques, disjoncteurs, courts-circuits et éclairage LED.',
    portfolio: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=600&q=80',
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Amira B.',
        rating: 5,
        comment: 'Venu en moins de 45 min, panne du disjoncteur réglée proprement.',
        date: 'Il y a 2 jours',
      },
    ],
  },
  {
    id: 'pro-2',
    name: 'Youssef Trabelsi',
    categoryId: 'plombier',
    categoryLabel: 'Plombier',
    cityZone: 'Nabeul & Hammamet',
    isDispo: true,
    verified: true,
    yearsExp: 10,
    startingPrice: 40,
    walletBalance: 18,
    rating: 4.8,
    reviewCount: 29,
    completedJobs: 94,
    phone: '+216 52 889 410',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    bio: 'Plomberie générale, recherche de fuites, installation chauffe-eau solaire/électrique et débouchage.',
    portfolio: [
      'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80',
    ],
    reviews: [
      {
        id: 'rev-2',
        author: 'Mahmoud K.',
        rating: 5,
        comment: 'Travail sérieux et prix clair dès le début. Je recommande.',
        date: 'Il y a 5 jours',
      },
    ],
  },
  {
    id: 'pro-3',
    name: 'AquaClear Pro — Mehdi',
    categoryId: 'pool-cleaner',
    categoryLabel: 'Entretien Piscine',
    cityZone: 'Nabeul & Hammamet',
    isDispo: true,
    verified: true,
    yearsExp: 6,
    startingPrice: 70,
    walletBalance: 30,
    rating: 5.0,
    reviewCount: 19,
    completedJobs: 64,
    phone: '+216 98 310 774',
    avatar:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    bio: 'Entretien régulier de piscines, équilibre pH/chlore, nettoyage paroi et vérification pompes & filtres.',
    portfolio: [
      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=600&q=80',
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Sonia G.',
        rating: 5,
        comment: 'Eau cristalline en une intervention à Hammamet.',
        date: 'Il y a 1 semaine',
      },
    ],
  },
  {
    id: 'pro-4',
    name: 'DJ Rayen Sound',
    categoryId: 'dj-sonorisation',
    categoryLabel: 'DJ & Sonorisation',
    cityZone: 'Sousse & Monastir',
    isDispo: false,
    verified: true,
    yearsExp: 7,
    startingPrice: 250,
    walletBalance: 21,
    rating: 4.9,
    reviewCount: 44,
    completedJobs: 88,
    phone: '+216 29 401 662',
    avatar:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    bio: 'Ambiance généraliste, électro, oriental et hip-hop avec système son et jeux de lumière complets.',
    portfolio: [
      'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?auto=format&fit=crop&w=600&q=80',
    ],
    reviews: [],
  },
  {
    id: 'pro-5',
    name: 'LensCraft Studio — Salma',
    categoryId: 'video-mariage',
    categoryLabel: 'Vidéo & Photo Mariage',
    cityZone: 'Tunis Centre, Marsa & Ariana',
    isDispo: true,
    verified: true,
    yearsExp: 5,
    startingPrice: 450,
    walletBalance: 15,
    rating: 4.9,
    reviewCount: 31,
    completedJobs: 52,
    phone: '+216 55 120 933',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    bio: 'Captation vidéo 4K, montage émotionnel et photos naturelles pour mariages, fiançailles et événements.',
    portfolio: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
    ],
    reviews: [],
  },
];

export const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    clientName: 'Ines Chaabane',
    categoryId: 'electricien',
    categoryLabel: 'Électricien',
    zone: 'Sfax Centre & Route de Mahdia',
    title: 'Disjoncteur qui saute quand on allume le chauffe-eau',
    description: 'Besoin d’un diagnostic rapide et du remplacement éventuel du disjoncteur ou de la prise.',
    targetProviderId: null,
    status: 'open',
    createdAt: 'Aujourd’hui',
    photoUrl:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
    bookedQuoteId: null,
    paymentMethod: null,
  },
];

export const INITIAL_QUOTES = [
  {
    id: 'q-201',
    requestId: 'req-101',
    providerId: 'pro-1',
    providerName: 'Karim Mansouri',
    priceAmount: 45,
    priceType: 'Tout compris',
    note: 'Disponible dans 30 min sur Sfax Centre avec pièces de rechange.',
    status: 'pending',
  },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: 'tx-1',
    providerId: 'pro-1',
    type: 'bonus',
    label: 'Bonus bienvenue AlloFix.tn',
    amount: 24,
    date: 'Démo',
  },
];