import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Star,
  CheckCircle2,
  Phone,
  Wallet,
  Plus,
  Send,
  UserPlus,
  Briefcase,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  ZONES,
  INITIAL_PROVIDERS,
  INITIAL_REQUESTS,
  INITIAL_QUOTES,
  INITIAL_TRANSACTIONS,
} from './data/mockData';

const STORAGE_KEY = 'allofix_tn_state_v1';
const CASH_COMMISSION_DT = 3;
const PRO_STARTER_BONUS_DT = 15;

const HERO_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=85',
    alt: 'Nettoyage et entretien de maison en Tunisie',
  },
  {
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1600&q=85',
    alt: 'Dépannage électrique et installation rapide',
  },
  {
    src: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1600&q=85',
    alt: 'Entretien de piscine et services à domicile',
  },
  {
    src: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?auto=format&fit=crop&w=1600&q=85',
    alt: 'Événements, DJ et sonorisation',
  },
];

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
];

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export default function App() {
  const saved = useMemo(() => loadInitialState(), []);

  const [providers, setProviders] = useState(saved?.providers ?? INITIAL_PROVIDERS);
  const [requests, setRequests] = useState(saved?.requests ?? INITIAL_REQUESTS);
  const [quotes, setQuotes] = useState(saved?.quotes ?? INITIAL_QUOTES);
  const [transactions, setTransactions] = useState(
    saved?.transactions ?? INITIAL_TRANSACTIONS
  );

  // 'client' or 'pro'
  const [role, setRole] = useState(saved?.role ?? 'client');
  const [activeProId, setActiveProId] = useState(
    saved?.activeProId ?? INITIAL_PROVIDERS[0].id
  );

  // Hero slideshow index (rotates every 3 seconds)
  const [heroIndex, setHeroIndex] = useState(0);

  // Client filters
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedZone, setSelectedZone] = useState('Toutes les zones');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyDispo, setOnlyDispo] = useState(false);

  // Modals & drawers
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [targetProForRequest, setTargetProForRequest] = useState(null);
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const [selectedRequestId, setSelectedRequestId] = useState(
    (saved?.requests ?? INITIAL_REQUESTS)[0]?.id ?? null
  );
  const [toastMessage, setToastMessage] = useState('');

  // Client request form state
  const [reqCategory, setReqCategory] = useState('electricien');
  const [reqZone, setReqZone] = useState('Sfax Centre & Route de Mahdia');
  const [reqTitle, setReqTitle] = useState('');
  const [reqDescription, setReqDescription] = useState('');
  const [reqClientName, setReqClientName] = useState('Client AlloFix');
  const [reqPhotoUrl, setReqPhotoUrl] = useState('');

  // Pro quote form state
  const [quotePrice, setQuotePrice] = useState('');
  const [quoteType, setQuoteType] = useState('Tout compris');
  const [quoteNote, setQuoteNote] = useState('');
  const [topupAmount, setTopupAmount] = useState(20);

  // Pro sign-up wizard state (3 steps)
  const [signupStep, setSignupStep] = useState(1);
  const [proName, setProName] = useState('');
  const [proPhone, setProPhone] = useState('+216 ');
  const [proCategory, setProCategory] = useState('pool-cleaner');
  const [proZone, setProZone] = useState('Nabeul & Hammamet');
  const [proPrice, setProPrice] = useState('50');
  const [proExp, setProExp] = useState('4');
  const [proBio, setProBio] = useState('');
  const [proAvatar, setProAvatar] = useState(AVATAR_PRESETS[0]);
  const [proVerified, setProVerified] = useState(true);

  // Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState('Hachem M.');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          providers,
          requests,
          quotes,
          transactions,
          role,
          activeProId,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [providers, requests, quotes, transactions, role, activeProId]);

  const notify = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__allofixToastTimer);
    window.__allofixToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const activePro = useMemo(
    () => providers.find((p) => p.id === activeProId) ?? providers[0],
    [providers, activeProId]
  );

  const filteredProviders = useMemo(() => {
    return providers.filter((pro) => {
      const matchesCat =
        selectedCategory === 'all' || pro.categoryId === selectedCategory;
      const matchesZone =
        selectedZone === 'Toutes les zones' || pro.cityZone === selectedZone;
      const matchesDispo = !onlyDispo || pro.isDispo;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        pro.name.toLowerCase().includes(q) ||
        pro.categoryLabel.toLowerCase().includes(q) ||
        pro.cityZone.toLowerCase().includes(q) ||
        pro.bio.toLowerCase().includes(q);
      return matchesCat && matchesZone && matchesDispo && matchesQuery;
    });
  }, [providers, selectedCategory, selectedZone, onlyDispo, searchQuery]);

  const openRequestModal = (pro = null) => {
    setTargetProForRequest(pro);
    setReqCategory(
      pro ? pro.categoryId : selectedCategory === 'all' ? 'electricien' : selectedCategory
    );
    setReqZone(
      pro
        ? pro.cityZone
        : selectedZone === 'Toutes les zones'
        ? 'Sfax Centre & Route de Mahdia'
        : selectedZone
    );
    setReqTitle('');
    setReqDescription('');
    setReqPhotoUrl('');
    setRequestModalOpen(true);
  };

  const handleCreateRequest = (e) => {
    e.preventDefault();
    if (!reqTitle.trim()) return;

    const catObj = CATEGORIES.find((c) => c.id === reqCategory) ?? CATEGORIES[0];
    const newReq = {
      id: `req-${Date.now()}`,
      clientName: reqClientName.trim() || 'Client AlloFix',
      categoryId: catObj.id,
      categoryLabel: catObj.name,
      zone: reqZone,
      title: reqTitle.trim(),
      description:
        reqDescription.trim() ||
        'Besoin d’une intervention rapide et d’un devis clair en DT.',
      targetProviderId: targetProForRequest ? targetProForRequest.id : null,
      status: 'open',
      createdAt: 'À l’instant',
      photoUrl: reqPhotoUrl.trim() || catObj.image,
      bookedQuoteId: null,
      paymentMethod: null,
    };

    setRequests((prev) => [newReq, ...prev]);
    setSelectedRequestId(newReq.id);
    setRequestModalOpen(false);
    setTargetProForRequest(null);
    notify(
      targetProForRequest
        ? `Demande envoyée directement à ${targetProForRequest.name}`
        : 'Demande publiée — les pros Dispo peuvent envoyer leurs devis'
    );
  };

  const handleSendQuote = (e, requestId) => {
    e.preventDefault();
    const numericPrice = Number(quotePrice);
    if (!activePro || !numericPrice || numericPrice <= 0) return;

    const newQuote = {
      id: `q-${Date.now()}`,
      requestId,
      providerId: activePro.id,
      providerName: activePro.name,
      priceAmount: numericPrice,
      priceType: quoteType,
      note:
        quoteNote.trim() ||
        `Disponible sur ${activePro.cityZone} — contact direct après acceptation.`,
      status: 'pending',
    };

    setQuotes((prev) => [newQuote, ...prev]);
    setQuotePrice('');
    setQuoteNote('');
    notify(`Devis de ${numericPrice} DT envoyé par ${activePro.name}`);
  };

  const handleAcceptQuote = (quote, paymentMethod) => {
    const provider = providers.find((p) => p.id === quote.providerId);
    if (!provider) return;

    const isCash = paymentMethod === 'Cash à la fin';
    if (isCash && provider.walletBalance < CASH_COMMISSION_DT) {
      notify(
        `Solde insuffisant (${provider.walletBalance} DT) pour la commission ${CASH_COMMISSION_DT} DT`
      );
      return;
    }

    setQuotes((prev) =>
      prev.map((q) => {
        if (q.requestId !== quote.requestId) return q;
        return q.id === quote.id
          ? { ...q, status: 'accepted' }
          : { ...q, status: 'declined' };
      })
    );

    setRequests((prev) =>
      prev.map((r) =>
        r.id === quote.requestId
          ? {
              ...r,
              status: 'booked',
              bookedQuoteId: quote.id,
              paymentMethod,
            }
          : r
      )
    );

    if (isCash) {
      setProviders((prev) =>
        prev.map((p) =>
          p.id === provider.id
            ? {
                ...p,
                walletBalance: Math.max(0, p.walletBalance - CASH_COMMISSION_DT),
              }
            : p
        )
      );
      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          providerId: provider.id,
          type: 'commission',
          label: `Commission mission Cash (${quote.priceAmount} DT)`,
          amount: -CASH_COMMISSION_DT,
          date: 'Aujourd’hui',
        },
        ...prev,
      ]);
    }

    notify(
      `Devis accepté (${paymentMethod}) — ${
        isCash ? `-${CASH_COMMISSION_DT} DT commission prélevée` : 'Paiement en ligne confirmé'
      }`
    );
  };

  const handleCompleteAndReview = (e, request) => {
    e.preventDefault();
    const acceptedQuote = quotes.find((q) => q.id === request.bookedQuoteId);
    if (!acceptedQuote) return;

    setRequests((prev) =>
      prev.map((r) => (r.id === request.id ? { ...r, status: 'completed' } : r))
    );

    const newReview = {
      id: `rev-${Date.now()}`,
      author: reviewAuthor.trim() || 'Client vérifié',
      rating: Number(reviewRating),
      comment:
        reviewComment.trim() ||
        'Intervention sérieuse et conforme au devis convenu.',
      date: 'Aujourd’hui',
    };

    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== acceptedQuote.providerId) return p;
        const nextCount = p.reviewCount + 1;
        const nextAvg = Number(
          ((p.rating * p.reviewCount + newReview.rating) / nextCount).toFixed(1)
        );
        return {
          ...p,
          rating: nextAvg,
          reviewCount: nextCount,
          completedJobs: p.completedJobs + 1,
          reviews: [newReview, ...p.reviews],
        };
      })
    );

    setReviewComment('');
    notify('Prestation marquée terminée et Avis publié');
  };

  const handleToggleDispo = (proId) => {
    setProviders((prev) =>
      prev.map((p) => (p.id === proId ? { ...p, isDispo: !p.isDispo } : p))
    );
  };

  const handleTopupWallet = (e) => {
    e.preventDefault();
    const amt = Number(topupAmount);
    if (!activePro || !amt || amt <= 0) return;

    setProviders((prev) =>
      prev.map((p) =>
        p.id === activePro.id ? { ...p, walletBalance: p.walletBalance + amt } : p
      )
    );
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        providerId: activePro.id,
        type: 'topup',
        label: 'Recharge solde Espace Pro',
        amount: amt,
        date: 'Aujourd’hui',
      },
      ...prev,
    ]);
    notify(`+${amt} DT ajoutés au solde de ${activePro.name}`);
  };

  const handleProSignupSubmit = (e) => {
    e.preventDefault();
    if (!proName.trim()) return;

    const catObj = CATEGORIES.find((c) => c.id === proCategory) ?? CATEGORIES[0];
    const newProId = `pro-${Date.now()}`;
    const createdPro = {
      id: newProId,
      name: proName.trim(),
      categoryId: catObj.id,
      categoryLabel: catObj.name,
      cityZone: proZone,
      isDispo: true,
      verified: proVerified,
      yearsExp: Number(proExp) || 2,
      startingPrice: Number(proPrice) || 40,
      walletBalance: PRO_STARTER_BONUS_DT,
      rating: 5.0,
      reviewCount: 0,
      completedJobs: 0,
      phone: proPhone.trim() || '+216 20 000 000',
      avatar: proAvatar,
      bio:
        proBio.trim() ||
        `Prestataire ${catObj.name.toLowerCase()} disponible sur ${proZone}.`,
      portfolio: [catObj.image],
      reviews: [],
    };

    setProviders((prev) => [createdPro, ...prev]);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        providerId: newProId,
        type: 'bonus',
        label: `Bonus lancement (+${PRO_STARTER_BONUS_DT} DT offerts)`,
        amount: PRO_STARTER_BONUS_DT,
        date: 'Aujourd’hui',
      },
      ...prev,
    ]);

    setActiveProId(newProId);
    setRole('pro');
    setSignupModalOpen(false);
    setSignupStep(1);
    setProName('');
    setProBio('');
    notify(`Bienvenue ${createdPro.name} ! +${PRO_STARTER_BONUS_DT} DT offerts`);
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProviders(INITIAL_PROVIDERS);
    setRequests(INITIAL_REQUESTS);
    setQuotes(INITIAL_QUOTES);
    setTransactions(INITIAL_TRANSACTIONS);
    setRole('client');
    setActiveProId(INITIAL_PROVIDERS[0].id);
    setSelectedRequestId(INITIAL_REQUESTS[0].id);
    notify('Données démo réinitialisées');
  };

  const selectedRequest =
    requests.find((r) => r.id === selectedRequestId) ?? requests[0] ?? null;
  const requestQuotes = selectedRequest
    ? quotes.filter((q) => q.requestId === selectedRequest.id)
    : [];
  const acceptedQuote = selectedRequest?.bookedQuoteId
    ? quotes.find((q) => q.id === selectedRequest.bookedQuoteId)
    : null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-slate-900">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#EAE2D3] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 font-bold text-white shadow-sm">
              AF
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-tight text-slate-900">
                  AlloFix<span className="text-amber-500">.tn</span>
                </span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                  DISPO Live
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Services & pros en Tunisie • Paiement Cash ou En ligne
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-[#F3EDE2] p-1">
              <button
                type="button"
                onClick={() => setRole('client')}
                className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  role === 'client'
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Espace Client
              </button>
              <button
                type="button"
                onClick={() => setRole('pro')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  role === 'pro'
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Briefcase className="h-4 w-4" />
                Espace Pro
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSignupStep(1);
                setSignupModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400"
            >
              <UserPlus className="h-4 w-4" />
              Devenir Pro
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              title="Réinitialiser la démo"
              className="inline-flex items-center gap-1 rounded-xl border border-[#EAE2D3] bg-white px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </header>

      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {role === 'client' ? (
        <main className="space-y-10 pb-12">
          {/* Full-Width Hero Section with High-Opacity Rotating Background */}
          <section className="relative min-h-[460px] w-full overflow-hidden bg-slate-950 text-white shadow-md">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroIndex;
                return (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      isActive ? 'scale-105 opacity-85' : 'scale-100 opacity-0'
                    }`}
                  />
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/45 to-slate-950/30" />
            </div>

            <div className="relative z-10 mx-auto grid max-w-7xl gap-6 px-4 py-12 md:grid-cols-12 md:items-center md:py-16">
              <div className="space-y-4 md:col-span-7">
                <span className="inline-block rounded-full bg-slate-950/70 px-3.5 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/50 backdrop-blur-xs">
                  Marketplace Services • Tunisie
                </span>
                <h1 className="text-3xl font-extrabold leading-tight drop-shadow-md md:text-5xl">
                  Trouvez un pro <span className="text-amber-400">DISPO</span> ou recevez des devis en DT
                </h1>
                <p className="max-w-2xl text-sm font-medium text-slate-100 drop-shadow-xs md:text-base">
                  Électricien, plombier, entretien piscine, DJ, vidéo mariage, nettoyage, peinture, transport de marchandises et personal trainer.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openRequestModal(null)}
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-md transition hover:bg-amber-400"
                  >
                    <Plus className="h-4 w-4" />
                    Publier une demande de devis
                  </button>

                  <div className="flex items-center gap-2 rounded-full bg-slate-950/60 px-3 py-2 backdrop-blur-xs">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setHeroIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === heroIndex
                            ? 'w-7 bg-amber-400'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Search & Filter Box */}
              <div className="space-y-3 rounded-2xl border border-white/30 bg-white/95 p-4 text-slate-900 shadow-xl backdrop-blur-md md:col-span-5">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher : piscine, DJ, fuite, déménagement..."
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    <option value="all">Toutes les catégories</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    {ZONES.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex cursor-pointer items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-900">
                  <span>Afficher uniquement les pros DISPO maintenant</span>
                  <input
                    type="checkbox"
                    checked={onlyDispo}
                    onChange={(e) => setOnlyDispo(e.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                </label>
              </div>
            </div>
          </section>

          <div className="mx-auto max-w-7xl space-y-10 px-4">
            {/* Categories Strip */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Catégories de services
                </h2>
                {selectedCategory !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className="text-sm font-semibold text-blue-700 hover:underline"
                  >
                    Voir tout ({CATEGORIES.length})
                  </button>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() =>
                        setSelectedCategory((prev) =>
                          prev === cat.id ? 'all' : cat.id
                        )
                      }
                      className={`group overflow-hidden rounded-2xl border text-left transition ${
                        active
                          ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20'
                          : 'border-[#EAE2D3] bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="h-28 w-full overflow-hidden bg-slate-100">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3">
                        <div className="font-bold text-slate-900">{cat.name}</div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                          {cat.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Providers Directory */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-slate-900">
                  Prestataires disponibles ({filteredProviders.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Paiement Cash à la fin ou en ligne • Avis vérifiés
                </p>
              </div>

              {filteredProviders.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DFD5C3] bg-white p-10 text-center">
                  <p className="font-semibold text-slate-700">
                    Aucun prestataire ne correspond à ces filtres.
                  </p>
                  <button
                    type="button"
                    onClick={() => openRequestModal(null)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Publier une demande ouverte
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProviders.map((pro) => (
                    <article
                      key={pro.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-5 shadow-xs transition hover:shadow-md"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={pro.avatar}
                              alt={pro.name}
                              className="h-14 w-14 rounded-full object-cover ring-2 ring-[#F3EDE2]"
                            />
                            <div>
                              <div className="flex items-center gap-1.5">
                                <h3 className="font-bold text-slate-900">{pro.name}</h3>
                                {pro.verified && (
                                  <ShieldCheck className="h-4 w-4 text-blue-600" />
                                )}
                              </div>
                              <p className="text-xs font-semibold text-blue-700">
                                {pro.categoryLabel} • {pro.yearsExp} ans exp.
                              </p>
                              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                <MapPin className="h-3.5 w-3.5" />
                                {pro.cityZone}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                              pro.isDispo
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                pro.isDispo ? 'bg-emerald-500' : 'bg-slate-400'
                              }`}
                            />
                            {pro.isDispo ? 'DISPO' : 'Occupé'}
                          </span>
                        </div>

                        <p className="line-clamp-2 text-sm text-slate-600">{pro.bio}</p>

                        {pro.portfolio?.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {pro.portfolio.slice(0, 2).map((imgUrl, idx) => (
                              <img
                                key={idx}
                                src={imgUrl}
                                alt={`Réalisation ${pro.name}`}
                                className="h-24 w-full rounded-xl object-cover"
                              />
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                          <div className="flex items-center gap-1 font-semibold text-slate-800">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span>{pro.rating}</span>
                            <span className="text-xs font-normal text-slate-500">
                              ({pro.reviewCount} avis • {pro.completedJobs} missions)
                            </span>
                          </div>
                          <div className="font-extrabold text-slate-900">
                            Dès {pro.startingPrice} DT
                          </div>
                        </div>

                        {pro.reviews.length > 0 && (
                          <div className="rounded-xl bg-[#FAF7F2] p-2.5 text-xs text-slate-600">
                            <span className="font-semibold text-slate-800">
                              {pro.reviews[0].author}:{' '}
                            </span>
                            “{pro.reviews[0].comment}”
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => openRequestModal(pro)}
                          className="flex-1 rounded-xl bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
                        >
                          Demander un devis
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Quotes Comparator, Booking & Reviews */}
            <section className="rounded-3xl border border-[#EAE2D3] bg-white p-6 shadow-xs">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Mes demandes, devis & avis vérifiés
                  </h2>
                  <p className="text-sm text-slate-500">
                    Comparez les devis en DT, choisissez Cash ou En ligne, puis laissez un Avis.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {requests.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedRequestId(r.id)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        selectedRequest?.id === r.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-[#F3EDE2] text-slate-700 hover:bg-[#EAE2D3]'
                      }`}
                    >
                      {r.categoryLabel} • {r.status.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {selectedRequest && (
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="space-y-3 rounded-2xl bg-[#FAF7F2] p-4 lg:col-span-5">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                        {selectedRequest.categoryLabel}
                      </span>
                      <span className="text-xs text-slate-500">
                        {selectedRequest.createdAt}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {selectedRequest.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {selectedRequest.description}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5" />
                      {selectedRequest.zone}
                    </p>
                    {selectedRequest.photoUrl && (
                      <img
                        src={selectedRequest.photoUrl}
                        alt="Photo jointe"
                        className="h-36 w-full rounded-xl object-cover"
                      />
                    )}
                  </div>

                  <div className="space-y-4 lg:col-span-7">
                    <h4 className="font-bold text-slate-800">
                      Devis reçus ({requestQuotes.length})
                    </h4>

                    {requestQuotes.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-[#DFD5C3] p-6 text-sm text-slate-500">
                        Aucun devis pour l’instant. Passez en <strong>Espace Pro</strong> pour envoyer un devis sur cette demande.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {requestQuotes.map((q) => {
                          const pro = providers.find((p) => p.id === q.providerId);
                          const isAccepted = q.status === 'accepted';
                          return (
                            <div
                              key={q.id}
                              className={`rounded-2xl border p-4 ${
                                isAccepted
                                  ? 'border-emerald-300 bg-emerald-50/50'
                                  : 'border-[#EAE2D3] bg-white'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <div className="font-bold text-slate-900">
                                    {q.providerName}{' '}
                                    <span className="text-xs font-medium text-slate-500">
                                      ({q.priceType})
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-sm text-slate-600">{q.note}</p>
                                </div>
                                <div className="text-right">
                                  <div className="text-xl font-extrabold text-blue-700">
                                    {q.priceAmount} DT
                                  </div>
                                  <span className="text-xs font-semibold uppercase text-slate-500">
                                    {q.status}
                                  </span>
                                </div>
                              </div>

                              {selectedRequest.status === 'open' && q.status === 'pending' && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  <button
                                    type="button"
                                    onClick={() => handleAcceptQuote(q, 'Cash à la fin')}
                                    className="rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                                  >
                                    Accepter • Cash à la fin
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleAcceptQuote(q, 'En ligne (Flouci / Konnect)')
                                    }
                                    className="rounded-xl bg-blue-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800"
                                  >
                                    Accepter • Flouci / Konnect
                                  </button>
                                </div>
                              )}

                              {isAccepted && pro && (
                                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white p-3 text-xs ring-1 ring-emerald-200">
                                  <span className="font-semibold text-emerald-800">
                                    Réservé ({selectedRequest.paymentMethod})
                                  </span>
                                  <span className="inline-flex items-center gap-1 font-bold text-slate-900">
                                    <Phone className="h-3.5 w-3.5 text-blue-700" />
                                    {pro.phone}
                                  </span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {selectedRequest.status === 'booked' && acceptedQuote && (
                      <form
                        onSubmit={(e) => handleCompleteAndReview(e, selectedRequest)}
                        className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4"
                      >
                        <h5 className="font-bold text-slate-900">
                          Confirmer la fin & publier un Avis vérifié
                        </h5>
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            type="text"
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            placeholder="Votre prénom"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                          />
                          <select
                            value={reviewRating}
                            onChange={(e) => setReviewRating(e.target.value)}
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                          >
                            <option value={5}>5 ★ — Excellent</option>
                            <option value={4}>4 ★ — Très bien</option>
                            <option value={3}>3 ★ — Correct</option>
                          </select>
                        </div>
                        <input
                          type="text"
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          placeholder="Votre avis sur la ponctualité et la qualité..."
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400"
                        >
                          Terminer la mission & publier l’Avis
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>
        </main>
      ) : (
        /* Espace Pro */
        <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#EAE2D3] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-4">
              <img
                src={activePro.avatar}
                alt={activePro.name}
                className="h-16 w-16 rounded-full object-cover ring-2 ring-blue-100"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-900">
                    {activePro.name}
                  </h1>
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                    {activePro.categoryLabel}
                  </span>
                </div>
                <p className="text-sm text-slate-500">{activePro.cityZone}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={activePro.id}
                onChange={(e) => setActiveProId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium"
              >
                {providers.map((p) => (
                  <option key={p.id} value={p.id}>
                    Compte : {p.name} ({p.categoryLabel})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => handleToggleDispo(activePro.id)}
                className={`rounded-xl px-4 py-2 text-sm font-bold transition ${
                  activePro.isDispo
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                }`}
              >
                Statut : {activePro.isDispo ? 'DISPO' : 'OCCUPÉ'}
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Solde & Commission */}
            <div className="space-y-4 rounded-3xl border border-[#EAE2D3] bg-white p-6 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-500">
                  Solde Wallet Pro
                </span>
                <Wallet className="h-5 w-5 text-blue-700" />
              </div>
              <div className="text-3xl font-extrabold text-slate-900">
                {activePro.walletBalance} DT
              </div>
              <p className="text-xs text-slate-500">
                Commission fixe de <strong>{CASH_COMMISSION_DT} DT</strong> déduite uniquement lorsqu’un client accepte votre devis en <strong>Cash à la fin</strong>.
              </p>

              <form onSubmit={handleTopupWallet} className="flex gap-2 pt-2">
                <input
                  type="number"
                  min={5}
                  step={5}
                  value={topupAmount}
                  onChange={(e) => setTopupAmount(e.target.value)}
                  className="w-24 rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Recharger (DT)
                </button>
              </form>

              <div className="space-y-2 border-t border-slate-100 pt-4">
                <div className="text-xs font-bold uppercase text-slate-400">
                  Historique solde
                </div>
                {transactions
                  .filter((t) => t.providerId === activePro.id)
                  .slice(0, 5)
                  .map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-slate-600">{tx.label}</span>
                      <span
                        className={`font-bold ${
                          tx.amount < 0 ? 'text-rose-600' : 'text-emerald-600'
                        }`}
                      >
                        {tx.amount > 0 ? `+${tx.amount}` : tx.amount} DT
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Incoming Requests & Quote Sender */}
            <div className="space-y-4 rounded-3xl border border-[#EAE2D3] bg-white p-6 lg:col-span-8">
              <h2 className="text-lg font-bold text-slate-900">
                Demandes clients ouvertes ({requests.filter((r) => r.status === 'open').length})
              </h2>

              <div className="space-y-4">
                {requests
                  .filter((r) => r.status === 'open')
                  .map((req) => (
                    <div
                      key={req.id}
                      className="space-y-3 rounded-2xl border border-[#EAE2D3] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                          {req.categoryLabel}
                        </span>
                        <span className="text-xs text-slate-500">{req.zone}</span>
                      </div>
                      <h3 className="font-bold text-slate-900">{req.title}</h3>
                      <p className="text-sm text-slate-600">{req.description}</p>

                      <form
                        onSubmit={(e) => handleSendQuote(e, req.id)}
                        className="grid gap-2 pt-2 sm:grid-cols-12"
                      >
                        <input
                          type="number"
                          min={1}
                          required
                          value={quotePrice}
                          onChange={(e) => setQuotePrice(e.target.value)}
                          placeholder="Prix (DT)"
                          className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-3"
                        />
                        <select
                          value={quoteType}
                          onChange={(e) => setQuoteType(e.target.value)}
                          className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-3"
                        >
                          <option value="Tout compris">Tout compris</option>
                          <option value="Main d’œuvre">Main d’œuvre</option>
                          <option value="Déplacement + devis">Déplacement + devis</option>
                        </select>
                        <input
                          type="text"
                          value={quoteNote}
                          onChange={(e) => setQuoteNote(e.target.value)}
                          placeholder="Disponibilité / précision..."
                          className="rounded-xl border border-slate-200 px-3 py-2 text-sm sm:col-span-4"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-1 rounded-xl bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800 sm:col-span-2"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Devis
                        </button>
                      </form>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Request Modal */}
      {requestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {targetProForRequest
                  ? `Demander un devis à ${targetProForRequest.name}`
                  : 'Publier une demande de devis'}
              </h3>
              <button
                type="button"
                onClick={() => setRequestModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRequest} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Catégorie
                  </label>
                  <select
                    value={reqCategory}
                    onChange={(e) => setReqCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Zone / Ville
                  </label>
                  <select
                    value={reqZone}
                    onChange={(e) => setReqZone(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  >
                    {ZONES.filter((z) => z !== 'Toutes les zones').map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Titre du besoin
                </label>
                <input
                  type="text"
                  required
                  value={reqTitle}
                  onChange={(e) => setReqTitle(e.target.value)}
                  placeholder="Ex: Nettoyage piscine 8x4m ou transport canapé..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Détails
                </label>
                <textarea
                  rows={3}
                  value={reqDescription}
                  onChange={(e) => setReqDescription(e.target.value)}
                  placeholder="Précisez l’urgence, l’adresse approximative ou vos disponibilités..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Votre nom
                  </label>
                  <input
                    type="text"
                    value={reqClientName}
                    onChange={(e) => setReqClientName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Photo (URL optionnelle)
                  </label>
                  <input
                    type="url"
                    value={reqPhotoUrl}
                    onChange={(e) => setReqPhotoUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setRequestModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-bold text-white hover:bg-blue-800"
                >
                  Envoyer la demande
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3-Step Pro Sign-up Modal */}
      {signupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Créer un compte Pro — Étape {signupStep}/3
                </h3>
                <p className="text-xs font-semibold text-emerald-700">
                  +{PRO_STARTER_BONUS_DT} DT offerts dès l’inscription
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSignupModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleProSignupSubmit} className="mt-4 space-y-4">
              {signupStep === 1 && (
                <div className="space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Nom complet ou nom d’équipe
                    </label>
                    <input
                      type="text"
                      required
                      value={proName}
                      onChange={(e) => setProName(e.target.value)}
                      placeholder="Ex: Hamza Ben Ali / CleanPro Sfax"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Téléphone (+216)
                    </label>
                    <input
                      type="text"
                      required
                      value={proPhone}
                      onChange={(e) => setProPhone(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Photo de profil
                    </label>
                    <div className="flex gap-2">
                      {AVATAR_PRESETS.map((url) => (
                        <button
                          key={url}
                          type="button"
                          onClick={() => setProAvatar(url)}
                          className={`overflow-hidden rounded-full ring-2 ${
                            proAvatar === url ? 'ring-blue-600' : 'ring-transparent'
                          }`}
                        >
                          <img
                            src={url}
                            alt="Avatar"
                            className="h-12 w-12 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (proName.trim()) setSignupStep(2);
                      }}
                      className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-bold text-white"
                    >
                      Suivant
                    </button>
                  </div>
                </div>
              )}

              {signupStep === 2 && (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Métier principal
                      </label>
                      <select
                        value={proCategory}
                        onChange={(e) => setProCategory(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Zone d’intervention
                      </label>
                      <select
                        value={proZone}
                        onChange={(e) => setProZone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      >
                        {ZONES.filter((z) => z !== 'Toutes les zones').map((z) => (
                          <option key={z} value={z}>
                            {z}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Tarif de départ (DT)
                      </label>
                      <input
                        type="number"
                        min={10}
                        value={proPrice}
                        onChange={(e) => setProPrice(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-slate-600">
                        Années d’expérience
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={proExp}
                        onChange={(e) => setProExp(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-600">
                      Présentation courte
                    </label>
                    <textarea
                      rows={2}
                      value={proBio}
                      onChange={(e) => setProBio(e.target.value)}
                      placeholder="Décrivez vos prestations, équipements ou disponibilités..."
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setSignupStep(1)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                    >
                      Retour
                    </button>
                    <button
                      type="button"
                      onClick={() => setSignupStep(3)}
                      className="rounded-xl bg-blue-700 px-5 py-2 text-sm font-bold text-white"
                    >
                      Suivant
                    </button>
                  </div>
                </div>
              )}

              {signupStep === 3 && (
                <div className="space-y-4">
                  <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-200 p-3.5 text-sm">
                    <span className="font-medium text-slate-800">
                      Activer le badge Vérifié (CIN / activité)
                    </span>
                    <input
                      type="checkbox"
                      checked={proVerified}
                      onChange={(e) => setProVerified(e.target.checked)}
                      className="h-4 w-4 accent-blue-700"
                    />
                  </label>

                  <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-950">
                    Votre profil apparaîtra avec le badge <strong>DISPO</strong> et un solde initial de <strong>+{PRO_STARTER_BONUS_DT} DT</strong>.
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setSignupStep(2)}
                      className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                    >
                      Retour
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700"
                    >
                      Activer mon compte Pro
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}