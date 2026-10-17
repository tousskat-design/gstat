import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface IncomingMessage {
  sessionId: string;
  text: string;
  visitor?: {
    name?: string;
    phone?: string;
    email?: string;
    org?: string;
  };
}

interface AssistantReply {
  reply: string;
  intent: string;
  suggestions?: string[];
  actions?: { type: "lead_captured" | "escalate_whatsapp" | "show_link"; payload?: string }[];
  quickReplies?: string[];
}

const WHATSAPP_PHONE = "243991736654";
const whatsappLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;

const normalize = (s: string): string =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const has = (text: string, ...keywords: string[]): boolean =>
  keywords.some((k) => text.includes(normalize(k)));

/* ----------------------------- Knowledge base ----------------------------- */

const SERVICES = [
  {
    id: "informatique",
    title: "Prestations Informatiques",
    summary:
      "Logiciels sur mesure, bases de donnees, plateformes web & mobile, APIs et systemes d'information. Nous structurons vos operations.",
    bullets: [
      "Developpement de logiciels sur mesure",
      "Conception de bases de donnees",
      "Plateformes web et mobiles",
      "Systemes d'information",
    ],
    link: "/services#informatique",
    keywords: ["logiciel", "developpement", "application", "plateforme", "base de donnee", "api", "web", "mobile", "systeme d information", "informatique", "code", "programme"],
  },
  {
    id: "etudes",
    title: "Bureau d'Etudes & Evaluations",
    summary:
      "Etudes statistiques, systemes MEAL, evaluations baseline/endline, audits qualite des donnees. Des donnees qui eclairent vos decisions.",
    bullets: [
      "Etudes statistiques",
      "Systemes MEAL complets",
      "Evaluations baseline/endline",
      "Audits qualite des donnees",
    ],
    link: "/services#etudes",
    keywords: ["etude", "statistique", "meal", "suivi evaluation", "evaluation", "baseline", "endline", "audit", "qualite donnee", "enquete", "recherche"],
  },
  {
    id: "innovation",
    title: "Innovation & Transformation Digitale",
    summary:
      "Intelligence artificielle, automatisation des processus, technologies de terrain, systemes de decision. Nous accelerons votre transformation digitale.",
    bullets: [
      "Integration de l'IA",
      "Automatisation des processus",
      "Technologies de terrain",
      "Systemes de decision",
    ],
    link: "/services#innovation",
    keywords: ["ia", "intelligence artificielle", "automatisation", "automatiser", "transformation digitale", "innovation", "machine learning", "decision", "robot", "chatgpt"],
  },
  {
    id: "starlink",
    title: "Kits Starlink",
    summary:
      "Vente, livraison et installation professionnelle de kits Starlink. Internet haut debit par satellite jusqu'a 200 Mbps, meme dans les zones reculees.",
    bullets: [
      "Kits residentiels & business",
      "Installation certifiee en 24h",
      "Configuration & activation",
      "Support technique",
    ],
    link: "/services#starlink",
    keywords: ["starlink", "satellite", "internet", "connexion", "connectivite", "wifi", "reseau", "haut debit", "online"],
  },
  {
    id: "maintenance",
    title: "Maintenance Preventive & Curative",
    summary:
      "Programmes de maintenance structures pour garantir la continuite et la longevite de vos equipements technologiques.",
    bullets: [
      "Maintenance preventive planifiee",
      "Intervention curative rapide (< 4h)",
      "Contrats annuels prioritaires",
      "Support 24/7",
    ],
    link: "/services#maintenance",
    keywords: ["maintenance", "reparation", "panne", "curative", "preventive", "support", "technicien", "depannage", "reparer"],
  },
];

const OFFERS = [
  {
    id: "meal-digital",
    title: "Systeme MEAL Digital",
    summary:
      "Plateforme de collecte personnalisee (web + mobile), tableaux de bord temps reel, generation automatique de rapports, validation des donnees terrain, formation de l'equipe et 6 mois de support.",
    pillar: "IT + Etudes",
    results: ["Reporting reduit de 80%+", "Visibilite programme temps reel", "Qualite donnees > 95%"],
    popular: true,
    link: "/offres",
    keywords: ["meal", "suivi evaluation", "plateforme collecte", "rapport automatique", "tableau de bord meal"],
  },
  {
    id: "dashboard",
    title: "Tableau de Bord Decisionnel",
    summary:
      "Tableau de bord KPI personnalise, pipeline de donnees automatise, module d'analytique predictive IA, interface responsive mobile, alertes et notifications, 3 mois de support.",
    pillar: "IT + Innovation",
    results: ["Acces quotidien aux KPI critiques", "Decisions basees sur donnees en direct", "Identification de patterns strategiques"],
    link: "/offres",
    keywords: ["tableau de bord", "kpi", "dashboard", "decisionnel", "pipeline", "analytique", "alerte"],
  },
  {
    id: "evaluation",
    title: "Systeme d'Evaluation & Qualite",
    summary:
      "Methodologie d'evaluation rigoureuse, collecte baseline/endline, analyse statistique complete, audit qualite, rapports detailles et recommandations actionnables.",
    pillar: "Etudes",
    results: ["Preuves quantifiables de l'impact", "Qualite methodologique certifiee", "Conformite aux standards internationaux"],
    link: "/offres",
    keywords: ["evaluation", "baseline", "endline", "audit qualite", "impact", "methodologie"],
  },
  {
    id: "field-collection",
    title: "Collecte de Donnees Terrain",
    summary:
      "Formulaires mobiles personnalises (Android/iOS), capacite hors-ligne, capture GPS et photo temps reel, validation serveur, tableau de bord web et formation equipe terrain.",
    pillar: "IT",
    results: ["Zero formulaire papier", "Disponibilite des donnees jour-meme", "Taux d'erreur < 2%"],
    link: "/offres",
    keywords: ["collecte terrain", "formulaire mobile", "kobo", "kobotoolbox", "gps", "hors ligne", "offline"],
  },
  {
    id: "db-modernization",
    title: "Modernisation de Base de Donnees",
    summary:
      "Audit du systeme actuel, architecture moderne, migration de donnees avec validation, developpement couche API, optimisation des performances et sessions de transfert.",
    pillar: "IT",
    results: ["Performance requetes 10x plus rapide", "Evolutif pour 5+ ans", "Migration sans perte de donnees"],
    link: "/offres",
    keywords: ["modernisation", "migration", "base de donnee legacy", "api", "optimisation", "performance"],
  },
  {
    id: "custom",
    title: "Solution Personnalisee",
    summary:
      "Session de diagnostic, conception d'architecture, perimetre de developpement personnalise, feuille de route de deploiement, tarification adaptee au budget et packages de support continu.",
    pillar: "Custom",
    results: ["Solution concue pour votre contexte", "Garantie ROI mesurable", "Propriete technique complete"],
    link: "/offres",
    keywords: ["personnalise", "sur mesure", "custom", "diagnostic", "solution unique"],
  },
];

const TRAININGS = [
  {
    id: "excel",
    title: "Excel Avance pour l'Analyse de Donnees",
    level: "Intermediaire",
    duration: "3 jours",
    summary: "Tableaux croises dynamiques, formules avancees, validation de donnees et creation de tableaux de bord.",
    next: "2026-04-15",
    keywords: ["excel", "tableau croise dynamique", "tcd", "formule", "macro", "tableau de bord excel"],
  },
  {
    id: "powerbi",
    title: "Power BI: De la donnee a l'insight",
    level: "Intermediaire",
    duration: "5 jours",
    summary: "Modelisation de donnees, DAX, meilleures pratiques de visualisation et deploiement Power BI.",
    next: "2026-04-22",
    keywords: ["power bi", "powerbi", "dax", "modelisation", "visualisation", "bi"],
  },
  {
    id: "python",
    title: "Python pour l'Analyse de Donnees",
    level: "Intermediaire",
    duration: "5 jours",
    summary: "Manipulation, analyse et visualisation de donnees avec pandas et matplotlib.",
    next: "Sur demande",
    keywords: ["python", "pandas", "matplotlib", "programmation", "script", "data science"],
  },
  {
    id: "meal-design",
    title: "Conception de Systemes MEAL",
    level: "Avance",
    duration: "3 jours",
    summary: "Cadres S&E robustes, selection d'indicateurs, assurance qualite et digitalisation MEAL.",
    next: "2026-05-10",
    keywords: ["meal", "conception meal", "indicateur", "theorie du changement", "cadre logique", "s e"],
  },
  {
    id: "kobo",
    title: "KoboToolbox: Collecte Terrain Digitale",
    level: "Debutant",
    duration: "2 jours",
    summary: "Formulaires de collecte mobile, deploiement aux equipes terrain et analyse des resultats.",
    next: "Sur demande",
    keywords: ["kobo", "kobotoolbox", "collecte mobile", "formulaire", "terrain", "enquete mobile"],
  },
  {
    id: "office",
    title: "Microsoft Office Suite Maitrise",
    level: "Debutant",
    duration: "5 jours",
    summary: "Word, Excel, PowerPoint et Outlook pour la productivite professionnelle.",
    next: "2026-04-28",
    keywords: ["office", "word", "powerpoint", "outlook", "bureautique", "office suite"],
  },
  {
    id: "chatgpt",
    title: "ChatGPT pour le Travail Professionnel",
    level: "Debutant",
    duration: "1 jour",
    summary: "Utilisez ChatGPT et d'autres outils IA pour booster productivite et qualite du travail.",
    next: "2026-04-12",
    keywords: ["chatgpt", "ia", "prompt", "intelligence artificielle", "productivite", "outils ia"],
  },
  {
    id: "ai-analysis",
    title: "Analyse de Donnees par l'IA",
    level: "Avance",
    duration: "3 jours",
    summary: "IA et machine learning pour extraire des insights, predire des tendances et automatiser l'analyse.",
    next: "Sur demande",
    keywords: ["machine learning", "ml", "automl", "predictif", "modele", "analyse ia"],
  },
];

const COMPANY = {
  name: "G-Stat Lab",
  tagline: "Systemes de Decision",
  location: "Kinshasa, Republique Democratique du Congo",
  phone: "+243 991 736 654",
  email: "contact@gstatlab.com",
  hours: "Lundi - Vendredi : 8h00 - 17h00 | Samedi : 9h00 - 13h00 | Dimanche : Ferme",
  responseTime: "Sous 24 heures les jours ouvrables",
  stats: [
    "50+ systemes deployes",
    "30+ organisations accompagnees",
    "15+ pays couverts",
    "95% de taux de reussite",
  ],
  sectors: [
    "ONG internationales",
    "Agences des Nations Unies",
    "Ministeres gouvernementaux",
    "Organisations du secteur prive",
    "Institutions de recherche",
  ],
  pillars: [
    "Prestations Informatiques",
    "Bureau d'Etudes & Evaluations",
    "Innovation & Transformation Digitale",
    "Kits Starlink",
    "Maintenance Preventive & Curative",
  ],
};

const METHODOLOGY = [
  { step: "01", title: "Diagnostic", desc: "Comprendre votre defi specifique" },
  { step: "02", title: "Conception", desc: "Architecturer la solution adaptee" },
  { step: "03", title: "Deploiement", desc: "Construire avec votre equipe" },
  { step: "04", title: "Transfert", desc: "Assurer l'autonomie complete" },
];

/* --------------------------- Intent detection ----------------------------- */

type Intent =
  | "greeting"
  | "services_overview"
  | "service_detail"
  | "offers_overview"
  | "offer_detail"
  | "trainings_overview"
  | "training_detail"
  | "pricing"
  | "contact"
  | "company"
  | "methodology"
  | "starlink"
  | "maintenance"
  | "lead_start"
  | "lead_collect_name"
  | "lead_collect_phone"
  | "lead_collect_email"
  | "lead_collect_org"
  | "lead_collect_need"
  | "lead_complete"
  | "escalate"
  | "thanks"
  | "help"
  | "fallback";

const detectIntent = (text: string): Intent => {
  const t = normalize(text);

  if (has(t, "bonjour", "salut", "bonsoir", "hi", "hello", "hey", "cc", "coucou")) return "greeting";
  if (has(t, "merci", "thanks", "thank you", "impec", "parfait")) return "thanks";
  if (has(t, "aide", "help", "aidez moi", "que pouvez vous faire", "que fais tu", "qui es tu", "tu es qui", "presentation")) return "help";

  if (has(t, "methode", "methodologie", "comment vous travaillez", "processus", "demarche", "approche")) return "methodology";

  if (has(t, "contact", "joindre", "contacter", "telephone", "email", "mail", "adresse", "ou vous trouver", "localisation", "horaire", "heure")) return "contact";

  if (has(t, "entreprise", "g stat lab", "g-stat", "qui etes vous", "a propos", "apropos", "votre societe", "votre histoire", "mission")) return "company";

  if (has(t, "prix", "tarif", "cout", "combien", "budget", "devis", "combien ca coute", "chiffrage")) return "pricing";

  if (has(t, "escalade", "parler a un humain", "un conseiller", "un agent", "whatsapp", "appelez", "appeler", "urgence")) return "escalate";

  // Lead capture intent (user volunteers contact or wants to be called back)
  if (has(t, "rappeler", "rappelez moi", "contactez moi", "je veux etre contacte", "laisser mes coordonnees", "laisser mon contact", "je m appelle", "mon nom est", "je suis")) {
    return "lead_start";
  }

  // Trainings
  if (has(t, "formation", "formations", "cours", "apprendre", "se former", "competence", "certification", "session")) {
    // training detail check
    const training = TRAININGS.find((tr) => tr.keywords.some((k) => t.includes(normalize(k))));
    if (training && t.length > 12) return "training_detail";
    return "trainings_overview";
  }

  // Starlink — check before generic services
  if (has(t, "starlink", "satellite", "kit internet", "connexion internet", "internet satellite")) return "starlink";

  // Maintenance — before generic services
  if (has(t, "maintenance", "reparation", "panne", "depannage", "curative", "preventive", "technicien", "reparer")) return "maintenance";

  // Offers
  if (has(t, "offre", "offres", "package", "pack", "solution cle", "cle en main", "produit")) {
    const offer = OFFERS.find((o) => o.keywords.some((k) => t.includes(normalize(k))));
    if (offer && t.length > 12) return "offer_detail";
    return "offers_overview";
  }

  // Services — detail or overview
  if (has(t, "service", "services", "prestation", "prestations", "que faites vous", "domaine", "domaines", "pilier", "piliers")) {
    const svc = SERVICES.find((s) => s.keywords.some((k) => t.includes(normalize(k))));
    if (svc && t.length > 12) return "service_detail";
    return "services_overview";
  }

  // Keyword-based service/offer/training detection even without the word "service"
  const svc = SERVICES.find((s) => s.keywords.some((k) => t.includes(normalize(k))));
  if (svc && t.length > 6) return "service_detail";
  const offer = OFFERS.find((o) => o.keywords.some((k) => t.includes(normalize(k))));
  if (offer && t.length > 6) return "offer_detail";
  const training = TRAININGS.find((tr) => tr.keywords.some((k) => t.includes(normalize(k))));
  if (training && t.length > 6) return "training_detail";

  return "fallback";
};

/* ------------------------------ Reply builder ----------------------------- */

const buildReply = (intent: Intent, text: string): AssistantReply => {
  switch (intent) {
    case "greeting":
      return {
        reply: `Bonjour ! Je suis l'assistant intelligent de G-Stat Lab. Je peux vous renseigner sur nos 5 piliers (informatique, etudes, innovation, Starlink, maintenance), nos offres, nos formations, ou capturer vos coordonnees pour qu'un conseiller vous recontacte. Que puis-je faire pour vous ?`,
        intent,
        quickReplies: ["Voir les services", "Voir les offres", "Voir les formations", "Nous contacter"],
      };

    case "help":
      return {
        reply: `Je suis l'assistant virtuel de G-Stat Lab. Voici ce que je peux faire pour vous :\n• Presenter nos 5 piliers de services\n• Detailer une offre ou un service specifique\n• Vous renseigner sur nos formations\n• Vous indiquer nos tarifs et notre methode\n• Capturer vos coordonnees pour un rappel\n• Vous orienter vers WhatsApp pour un echange humain\n\nPosez votre question, je reponds instantanement.`,
        intent,
        quickReplies: ["Services", "Offres", "Formations", "Tarifs", "Parler a un conseiller"],
      };

    case "thanks":
      return {
        reply: `Avec plaisir ! N'hesitez pas si vous avez d'autres questions. Vous pouvez aussi laisser vos coordonnees pour etre recontacte par un conseiller.`,
        intent,
        quickReplies: ["Laisser mes coordonnees", "Parler sur WhatsApp"],
      };

    case "services_overview":
      return {
        reply: `G-Stat Lab opere a travers 5 piliers strategiques :\n\n1. Prestations Informatiques — logiciels sur mesure, bases de donnees, plateformes web & mobile\n2. Bureau d'Etudes & Evaluations — etudes statistiques, MEAL, baseline/endline\n3. Innovation & Transformation Digitale — IA, automatisation, systemes de decision\n4. Kits Starlink — internet haut debit par satellite (200 Mbps), installation en 24h\n5. Maintenance — preventive et curative, contrats annuels, support 24/7\n\nQuel pilier vous interesse ?`,
        intent,
        quickReplies: ["Informatique", "Etudes & Evaluations", "Innovation", "Starlink", "Maintenance"],
      };

    case "service_detail": {
      const t = normalize(text);
      const svc = SERVICES.find((s) => s.keywords.some((k) => t.includes(normalize(k)))) || SERVICES[0];
      return {
        reply: `${svc.title}\n\n${svc.summary}\n\nCe que nous offrons :\n${svc.bullets.map((b) => `• ${b}`).join("\n")}\n\nVoulez-vous un devis, ou voir les offres associees ?`,
        intent,
        suggestions: [svc.link],
        quickReplies: ["Demander un devis", "Voir les offres", "Parler a un conseiller"],
      };
    }

    case "offers_overview":
      return {
        reply: `Nos offres cles (packages structures avec garantie de performance) :\n\n• Systeme MEAL Digital — le plus populaire (reporting reduit de 80%+)\n• Tableau de Bord Decisionnel — KPI temps reel + IA predictive\n• Systeme d'Evaluation & Qualite — baseline/endline + audit\n• Collecte de Donnees Terrain — mobile, hors-ligne, GPS\n• Modernisation de Base de Donnees — migration sans perte\n• Solution Personnalisee — concue pour votre contexte\n\nChaque offre inclut formation, support et garantie de performance. Laquelle vous interesse ?`,
        intent,
        suggestions: ["/offres"],
        quickReplies: ["MEAL Digital", "Tableau de bord", "Collecte terrain", "Solution personnalisee"],
      };

    case "offer_detail": {
      const t = normalize(text);
      const offer = OFFERS.find((o) => o.keywords.some((k) => t.includes(normalize(k)))) || OFFERS[0];
      return {
        reply: `${offer.title} (${offer.pillar})${offer.popular ? " — Offre la plus populaire" : ""}\n\n${offer.summary}\n\nResultats attendus :\n${offer.results.map((r) => `• ${r}`).join("\n")}\n\nSouhaitez-vous un devis detaille ?`,
        intent,
        suggestions: [offer.link],
        quickReplies: ["Demander un devis", "Voir les autres offres", "Parler a un conseiller"],
      };
    }

    case "trainings_overview":
      return {
        reply: `Nos formations professionnelles (70% de pratique, max 15 participants, certification incluse) :\n\nAnalyse de donnees :\n• Excel Avance (3j) — 15/04/2026\n• Power BI (5j) — 22/04/2026\n• Python pour l'analyse (5j)\n\nMEAL :\n• Conception de Systemes MEAL (3j) — 10/05/2026\n• KoboToolbox (2j)\n\nBureautique :\n• Microsoft Office Suite (5j) — 28/04/2026\n\nIA :\n• ChatGPT pour le travail (1j) — 12/04/2026\n• Analyse de donnees par l'IA (3j)\n\nQuelle formation vous interesse ?`,
        intent,
        suggestions: ["/formations"],
        quickReplies: ["Excel", "Power BI", "MEAL", "ChatGPT", "KoboToolbox"],
      };

    case "training_detail": {
      const t = normalize(text);
      const tr = TRAININGS.find((x) => x.keywords.some((k) => t.includes(normalize(k)))) || TRAININGS[0];
      return {
        reply: `${tr.title}\n\nNiveau : ${tr.level} | Duree : ${tr.duration}\n${tr.summary}\nProchaine session : ${tr.next}\n\nPackages corporate : 10% de remise (5-10 pers.), 20% (11-20 pers.), tarif sur mesure (21+). Voulez-vous vous inscrire ?`,
        intent,
        suggestions: ["/formations"],
        quickReplies: ["S'inscrire", "Voir d'autres formations", "Parler a un conseiller"],
      };
    }

    case "pricing":
      return {
        reply: `Nos tarifs dependent du perimetre, de la complexite et de la duree du projet. Chaque offre est packagee avec garantie de performance, formation et support inclus — pas de couts caches, paiement lie aux jalons.\n\nFourchettes budgetaires typiques : de moins de 5 000 $ a plus de 50 000 $ selon le systeme.\n\nPour un devis precis, laissez-moi vos coordonnees ou parlez a un conseiller sur WhatsApp.`,
        intent,
        quickReplies: ["Laisser mes coordonnees", "Parler sur WhatsApp", "Voir les offres"],
      };

    case "methodology":
      return {
        reply: `Notre methode en 4 phases, quel que soit le pilier :\n\n01. Diagnostic — comprendre votre defi specifique\n02. Conception — architecturer la solution adaptee\n03. Deploiement — construire avec votre equipe\n04. Transfert — assurer votre autonomie complete\n\nNous transferons les connaissances : votre equipe possede le systeme, nous ne creons pas la dependance.`,
        intent,
        quickReplies: ["Demarrer un diagnostic", "Voir les services", "Parler a un conseiller"],
      };

    case "contact":
      return {
        reply: `Voici nos coordonnees :\n\nLocalisation : ${COMPANY.location}\nTelephone : ${COMPANY.phone}\nEmail : ${COMPANY.email}\nHoraires : ${COMPANY.hours}\nTemps de reponse : ${COMPANY.responseTime}\n\nVous pouvez aussi laisser vos coordonnees ici, un conseiller vous recontactera sous 24h.`,
        intent,
        suggestions: ["/contact"],
        quickReplies: ["Laisser mes coordonnees", "Parler sur WhatsApp"],
      };

    case "company":
      return {
        reply: `${COMPANY.name} — ${COMPANY.tagline}\n\nNous concevons des systemes de decision pour les organisations qui refusent de fonctionner uniquement a l'intuition. Nous eliminons l'ecart entre la disponibilite des donnees et l'action strategique.\n\nChiffres cles : ${COMPANY.stats.join(" | ")}\n\nSecteurs serves : ${COMPANY.sectors.join(", ")}\n\nNos 5 piliers : ${COMPANY.pillars.join(", ")}.`,
        intent,
        suggestions: ["/a-propos"],
        quickReplies: ["Voir les services", "Notre methode", "Nous contacter"],
      };

    case "starlink":
      return {
        reply: `Kits Starlink par G-Stat Lab\n\nInternet haut debit par satellite :\n• Jusqu'a 200 Mbps en download\n• Latence < 40ms — ideal visio, cloud, streaming\n• Couverture nationale (Kinshasa, provinces reculees, zones sans fibre)\n• Kits residentiel, business & maritime\n• Installation certifiee par nos techniciens en 24h\n• Configuration, activation et test inclus\n\nVoulez-vous commander un kit ?`,
        intent,
        suggestions: ["/services#starlink"],
        quickReplies: ["Commander un kit", "Demander un devis", "Parler a un conseiller"],
      };

    case "maintenance":
      return {
        reply: `Maintenance Preventive & Curative\n\nPreventive : inspection reguliere, mises a jour firmware, nettoyage, tests de performance, rapport mensuel — reduit de 85% les pannes imprevues.\n\nCurative : diagnostic rapide (< 4h en zone urbaine), remplacement de materiel, recuperation de donnees, support 24/7 pour pannes critiques.\n\nContrats annuels : suivi prioritaire, rapports mensuels, tarif preferentiel sur tous vos equipements (IT, reseau, Starlink).`,
        intent,
        suggestions: ["/services#maintenance"],
        quickReplies: ["Souscrire un contrat", "Demander un devis", "Parler a un conseiller"],
      };

    case "escalate":
      return {
        reply: `Je vous oriente vers un conseiller humain. Cliquez sur le bouton ci-dessous pour ouvrir WhatsApp — votre conversation sera pre-remplie et notre equipe vous repondra pendant les heures d'ouverture.`,
        intent,
        actions: [{ type: "escalate_whatsapp", payload: whatsappLink("Bonjour, j'aimerais discuter avec un conseiller de G-Stat Lab.") }],
        quickReplies: ["Laisser mes coordonnees", "Continuer ici"],
      };

    case "lead_start":
      return {
        reply: `Avec plaisir ! Pour qu'un conseiller vous recontacte, j'ai besoin de quelques informations. Quel est votre nom complet ?`,
        intent,
        quickReplies: [],
      };

    case "lead_complete":
      return {
        reply: `Merci ! Vos coordonnees ont ete transmises. Un conseiller G-Stat Lab vous recontactera sous 24h les jours ouvrables. Vous souhaitez ajouter autre chose ?`,
        intent,
        quickReplies: ["Parler sur WhatsApp maintenant", "Voir les services"],
      };

    case "fallback":
    default:
      return {
        reply: `Je n'ai pas saisi exactement votre besoin, mais je peux vous aider sur :\n• Nos 5 services (informatique, etudes, innovation, Starlink, maintenance)\n• Nos offres packages\n• Nos formations\n• Nos tarifs et notre methode\n• Capturer vos coordonnees pour un rappel\n\nReformulez votre question, ou choisissez une option ci-dessous.`,
        intent,
        quickReplies: ["Services", "Offres", "Formations", "Tarifs", "Parler a un conseiller"],
      };
  }
};

/* --------------------------- Lead capture state --------------------------- */
// The lead capture flow is driven by metadata stored on the last assistant message.
// The client sends the current lead-capture state in the `visitor` object so the
// edge function stays stateless. We detect progress by reading that state.

interface LeadState {
  collecting: boolean;
  name?: string;
  phone?: string;
  email?: string;
  org?: string;
  need?: string;
}

const extractEmail = (text: string): string | null => {
  const m = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return m ? m[0] : null;
};

const extractPhone = (text: string): string | null => {
  const cleaned = text.replace(/[\s.-]/g, "");
  const m = cleaned.match(/(\+?\d{8,15})/);
  return m ? m[1] : null;
};

const advanceLead = (text: string, state: LeadState): { reply: string; intent: string; state: LeadState; complete: boolean } => {
  const next: LeadState = { ...state, collecting: true };

  if (!state.name) {
    next.name = text.trim().slice(0, 120);
    return {
      reply: `Enchante${next.name ? ", " + next.name : ""} ! Quel est votre numero de telephone ?`,
      intent: "lead_collect_name",
      state: next,
      complete: false,
    };
  }
  if (!state.phone) {
    const phone = extractPhone(text) || text.trim().slice(0, 30);
    next.phone = phone;
    return {
      reply: `Parfait. Quelle est votre adresse email ?`,
      intent: "lead_collect_phone",
      state: next,
      complete: false,
    };
  }
  if (!state.email) {
    const email = extractEmail(text) || text.trim().slice(0, 120);
    next.email = email;
    return {
      reply: `Merci. Pour quelle organisation travaillez-vous ? (Vous pouvez repondre "aucune" si c'est personnel)`,
      intent: "lead_collect_email",
      state: next,
      complete: false,
    };
  }
  if (!state.org) {
    const org = normalize(text) === "aucune" || normalize(text) === "none" ? "" : text.trim().slice(0, 120);
    next.org = org;
    return {
      reply: `Excellent. Decrivez brievement votre besoin (le defi decisionnel ou technique que vous rencontrez) :`,
      intent: "lead_collect_org",
      state: next,
      complete: false,
    };
  }
  if (!state.need) {
    next.need = text.trim().slice(0, 2000);
    next.collecting = false;
    return {
      reply: `Merci ${state.name} ! Vos coordonnees ont ete transmises. Un conseiller G-Stat Lab vous recontactera sous 24h les jours ouvrables. Souhaitez-vous autre chose ?`,
      intent: "lead_complete",
      state: next,
      complete: true,
    };
  }
  return {
    reply: "Vos coordonnees sont deja enregistrees. Un conseiller vous recontactera sous 24h.",
    intent: "lead_complete",
    state,
    complete: false,
  };
};

/* ------------------------------ Supabase client --------------------------- */

const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

/* ------------------------------ Main handler ------------------------------ */

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = (await req.json()) as IncomingMessage & { leadState?: LeadState; history?: { role: string; content: string }[] };
    const sessionId = body.sessionId || "";
    const userText = (body.text || "").trim();

    if (!sessionId) {
      return new Response(JSON.stringify({ error: "Missing sessionId" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Upsert conversation
    const { data: conv } = await supabase
      .from("chat_conversations")
      .upsert(
        {
          session_id: sessionId,
          visitor_name: body.visitor?.name || null,
          visitor_phone: body.visitor?.phone || null,
          visitor_email: body.visitor?.email || null,
          visitor_org: body.visitor?.org || null,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "session_id" }
      )
      .select("id")
      .maybeSingle();

    const conversationId = conv?.id;

    // Persist user message
    if (conversationId && userText) {
      await supabase.from("chat_messages").insert({
        conversation_id: conversationId,
        role: "user",
        content: userText,
      });
    }

    // Lead-capture flow takes priority if we're mid-collection
    const leadState = body.leadState;
    if (leadState && leadState.collecting) {
      const result = advanceLead(userText, leadState);
      let leadId: string | null = null;

      if (result.complete && conversationId) {
        const { data: lead } = await supabase
          .from("leads")
          .insert({
            name: result.state.name || "",
            email: result.state.email || "",
            phone: result.state.phone || "",
            organization: result.state.org || null,
            need: result.state.need || "Capture via chatbox",
            source: "contact",
            status: "new",
          })
          .select("id")
          .maybeSingle();

        leadId = lead?.id || null;
        if (leadId) {
          await supabase
            .from("chat_conversations")
            .update({ lead_id: leadId, status: "escalated", visitor_name: result.state.name, visitor_phone: result.state.phone, visitor_email: result.state.email, visitor_org: result.state.org || null, updated_at: new Date().toISOString() })
            .eq("id", conversationId);
        }
      }

      const replyPayload: AssistantReply = {
        reply: result.reply,
        intent: result.intent,
        quickReplies: result.complete ? ["Parler sur WhatsApp maintenant", "Voir les services"] : [],
        actions: result.complete ? [{ type: "lead_captured" }] : undefined,
      };

      if (conversationId) {
        await supabase.from("chat_messages").insert({
          conversation_id: conversationId,
          role: "assistant",
          content: result.reply,
          intent: result.intent,
          metadata: { leadState: result.state, leadId } as unknown as object,
        });
      }

      return new Response(JSON.stringify({ ...replyPayload, leadState: result.state }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Standard intent flow
    const intent = detectIntent(userText);
    const reply = buildReply(intent, userText);

    // Auto-start lead capture when the user asks for a devis/rappel/contact
    if (
      (intent === "pricing" || intent === "service_detail" || intent === "offer_detail" || intent === "training_detail" || intent === "starlink" || intent === "maintenance") &&
      has(normalize(userText), "devis", "rappeler", "contactez moi", "inscrire", "commander", "souscrire", "demarrer", "diagnostic")
    ) {
      const leadStart = advanceLead(userText, { collecting: true });
      const replyPayload: AssistantReply = {
        reply: leadStart.reply,
        intent: leadStart.intent,
        quickReplies: [],
      };
      if (conversationId) {
        await supabase.from("chat_messages").insert({
          conversation_id: conversationId,
          role: "assistant",
          content: leadStart.reply,
          intent: leadStart.intent,
          metadata: { leadState: leadStart.state } as unknown as object,
        });
      }
      return new Response(JSON.stringify({ ...replyPayload, leadState: leadStart.state }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (intent === "lead_start") {
      const leadStart = advanceLead(userText, { collecting: true });
      const replyPayload: AssistantReply = {
        reply: leadStart.reply,
        intent: leadStart.intent,
        quickReplies: [],
      };
      if (conversationId) {
        await supabase.from("chat_messages").insert({
          conversation_id: conversationId,
          role: "assistant",
          content: leadStart.reply,
          intent: leadStart.intent,
          metadata: { leadState: leadStart.state } as unknown as object,
        });
      }
      return new Response(JSON.stringify({ ...replyPayload, leadState: leadStart.state }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (conversationId) {
      await supabase.from("chat_messages").insert({
        conversation_id: conversationId,
        role: "assistant",
        content: reply.reply,
        intent,
        metadata: { suggestions: reply.suggestions, actions: reply.actions } as unknown as object,
      });
    }

    return new Response(JSON.stringify(reply), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message || "Internal error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
