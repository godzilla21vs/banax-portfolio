/* ==========================================================================
   BanaX — Interactions
   Bilingue FR / EN, thème clair / sombre, menu mobile, FAQ, révélations.
   Aucune dépendance. Aucun traceur.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_THEME = "banax-theme";
  var STORAGE_LANG = "banax-lang";
  var STORAGE_BANNER = "banax-banner";
  var PHONE = "237670122216";
  var EMAIL = "jordanbana216@gmail.com";

  var root = document.documentElement;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* mode privé */ }
  }

  var I18N = {
    fr: {
      "meta.title": "BanaX — Produits digitaux & services web | Bana Taghue Evrard Jordan",
      "meta.description": "BanaX, par Bana Taghue Evrard Jordan : produits digitaux sur Maketou et Chariow, sites web, visuels produits, publicité vidéo et automatisation. L'innovation à portée de main.",
      "skip": "Aller au contenu",
      "banner.text": "Nouveau : la boutique Xenesis est en ligne.",
      "banner.link": "Découvrir les produits",
      "banner.close": "Fermer le bandeau",
      "nav.label": "Navigation principale",
      "nav.labelMobile": "Navigation mobile",
      "nav.about": "À propos",
      "nav.services": "Services",
      "nav.shops": "Boutiques",
      "nav.process": "Méthode",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.cta": "Me contacter",
      "nav.menuOpen": "Ouvrir le menu",
      "nav.menuClose": "Fermer le menu",
      "lang.label": "Langue",
      "social.facebook": "Facebook",
      "social.tiktok": "TikTok",
      "social.maketou": "Maketou — Xenesis",
      "social.whatsapp": "WhatsApp",
      "social.email": "E-mail",
      "social.whatsappCta": "Discuter sur WhatsApp",
      "theme.toLight": "Activer le mode clair",
      "theme.toDark": "Activer le mode sombre",

      "hero.eyebrow": "Bana Taghue Evrard Jordan · Entrepreneur digital",
      "hero.title": "Des outils digitaux qui font <span class=\"grad\">avancer ton business</span>.",
      "hero.lead": "Produits digitaux, sites web, visuels et publicité vidéo. BanaX réunit tout ce qu'il faut pour lancer, vendre et faire grandir ton projet — avec un accompagnement clair, du premier message à la livraison.",
      "hero.cta1": "Explorer mes produits",
      "hero.cta2": "Discuter sur WhatsApp",
      "hero.note": "Réponse sous 24 h · Devis gratuit · FR / EN",
      "hero.available": "Disponible pour missions",
      "hero.role": "Master en SI & génie logiciel",
      "portrait.alt": "Portrait de Bana Taghue Evrard Jordan, fondateur de BanaX",
      "stats.1": "ans d'expérience digitale",
      "stats.2": "boutiques en ligne",
      "stats.3": "projets sur mesure",

      "about.eyebrow": "À propos",
      "about.title": "Derrière BanaX,<br /> il y a <span class=\"grad\">Jordan</span>.",
      "about.quote": "Bana + X, symbole d'innovation : le X de ce qu'on ose créer, et de ce qu'on explore ensemble.",
      "about.lead": "Je m'appelle Bana Taghue Evrard Jordan. Master en systèmes d'information et génie logiciel, je transforme des idées en outils concrets : un site qui présente clairement ton activité, un visuel qui arrête le scroll, une vidéo qui donne envie, un produit digital qui se vend.",
      "about.text": "Mon approche est simple : comprendre ton besoin, proposer un plan clair, livrer un résultat dont tu es fier. Pas de jargon inutile, pas de promesses en l'air — du travail soigné et un accompagnement humain, en français comme en anglais.",
      "about.f1label": "Formation",
      "about.f1value": "Master en systèmes d'information & génie logiciel",
      "about.f2label": "Expérience",
      "about.f2value": "5 ans à créer pour le digital",
      "about.f3label": "Approche",
      "about.f3value": "Claire, directe, sans jargon",
      "about.signature": "Fondateur de BanaX",

      "services.eyebrow": "Services",
      "services.title": "Ce que je peux<br /> construire pour toi.",
      "services.lead": "Des prestations pensées pour les entrepreneurs qui veulent aller vite, sans sacrifier la qualité.",
      "services.link": "Un projet ? Parlons-en",
      "services.s1title": "Sites web & pages de vente",
      "services.s1desc": "Un site rapide, responsive et pensé pour convertir. Portfolio, vitrine ou landing page : je structure, je rédige et je développe.",
      "services.s1tag1": "Site vitrine",
      "services.s1tag2": "Landing page",
      "services.s1tag3": "Responsive",
      "services.s1time": "3 à 7 jours",
      "services.s1aria": "Demander un devis pour un site web",
      "services.s2title": "Identité & visuels produits",
      "services.s2desc": "Des visuels qui donnent envie de cliquer. Logos, couvertures, mockups, fiches produits et déclinaisons pour les réseaux sociaux.",
      "services.s2tag1": "Logo",
      "services.s2tag2": "Covers",
      "services.s2tag3": "Mockups",
      "services.s2time": "2 à 4 jours",
      "services.s2aria": "Demander un devis pour des visuels",
      "services.s3title": "Publicité vidéo & contenu court",
      "services.s3desc": "Des vidéos courtes qui captent l'attention : script, montage, sous-titres et formats verticaux prêts à publier.",
      "services.s3tag1": "Reels",
      "services.s3tag2": "TikTok",
      "services.s3tag3": "YouTube",
      "services.s3time": "3 à 5 jours",
      "services.s3aria": "Demander un devis pour une vidéo",
      "services.s4title": "Automatisation & IA",
      "services.s4desc": "Des workflows qui t'enlèvent les tâches répétitives : réponses, contenus, organisation, assistants et agents sur mesure.",
      "services.s4tag1": "Workflows",
      "services.s4tag2": "Assistants IA",
      "services.s4tag3": "Productivité",
      "services.s4time": "Sur devis",
      "services.s4aria": "Demander un devis pour une automatisation",

      "shops.eyebrow": "Boutiques en ligne",
      "shops.title": "Des produits à télécharger,<br /> prêts à t'aider à avancer.",
      "shops.lead": "Ebooks, guides et packs : achète en quelques clics sur Maketou ou Chariow, et reçois ton fichier immédiatement.",
      "shops.note": "Paiement sécurisé<br />Accès immédiat",
      "shops.s1platform": "Maketou · Xenesis",
      "shops.s1title": "Xenesis",
      "shops.s1desc": "Le catalogue principal de BanaX : ebooks, guides pratiques et ressources numériques pour créer, vendre et progresser.",
      "shops.s1f1": "Ebooks et guides actionnables",
      "shops.s1f2": "Accès immédiat après paiement",
      "shops.s1f3": "Fichiers à garder pour toujours",
      "shops.s1cta": "Découvrir Xenesis",
      "shops.badge": "Boutique principale",
      "shops.s2platform": "Chariow · Offres",
      "shops.s2title": "Chariow",
      "shops.s2desc": "Des offres complémentaires et des packs à prix malin pour aller plus vite, sans acheter chaque ressource séparément.",
      "shops.s2f1": "Packs et offres exclusives",
      "shops.s2f2": "Mobile Money et carte bancaire",
      "shops.s2f3": "Support direct sur WhatsApp",
      "shops.s2cta": "Voir la boutique Chariow",
      "shops.a1": "Paiement sécurisé",
      "shops.a2": "Téléchargement immédiat",
      "shops.a3": "Support par WhatsApp",

      "process.eyebrow": "Méthode",
      "process.title": "Simple, clair,<br /> sans mauvaise surprise.",
      "process.lead": "Trois étapes, zéro flou. Tu sais toujours où on en est.",
      "process.s1title": "Tu me dis tout",
      "process.s1desc": "Un message WhatsApp ou un e-mail : ton idée, ton besoin, ton budget. Je te réponds sous 24 h avec les bonnes questions.",
      "process.s2title": "Je propose un plan",
      "process.s2desc": "Périmètre, délais, prix fixe. Tu valides avant que je commence — pas de surprise en cours de route.",
      "process.s3title": "Je construis, tu valides",
      "process.s3desc": "Je livre, tu testes, on ajuste. Et je reste disponible après la livraison pour que tout roule.",

      "faq.eyebrow": "FAQ",
      "faq.title": "Les réponses<br /> avant de te lancer.",
      "faq.lead": "Une autre question ? Écris-moi directement, je réponds personnellement.",
      "faq.link": "Poser ma question",
      "faq.q1": "Quels services proposes-tu exactement ?",
      "faq.a1": "Sites web et pages de vente, identité visuelle et visuels produits, publicité vidéo courte, automatisation et assistants IA. Les produits digitaux (ebooks, guides, packs) sont disponibles dans mes boutiques Maketou et Chariow.",
      "faq.q2": "Comment acheter un produit digital ?",
      "faq.a2": "Choisis une boutique dans la section Boutiques. Tu arrives sur Maketou ou Chariow, tu paies par Mobile Money ou carte bancaire, et tu reçois immédiatement le lien de téléchargement.",
      "faq.q3": "Travailles-tu avec des clients à distance ?",
      "faq.a3": "Oui. Tout se fait à distance par WhatsApp, e-mail ou visioconférence, au Cameroun comme à l'international. Les paiements internationaux sont possibles via les plateformes utilisées.",
      "faq.q4": "Combien de temps pour un site web ?",
      "faq.a4": "Compte 3 à 7 jours pour une page de vente ou un site vitrine simple, une fois les textes et les visuels validés. Pour un projet plus grand, on définit un calendrier ensemble.",
      "faq.q5": "Quels moyens de paiement acceptes-tu ?",
      "faq.a5": "Mobile Money (Orange Money, MTN MoMo), carte bancaire via Maketou et Chariow, et virement selon le projet. Le mode de paiement est confirmé avant le début du travail.",
      "faq.q6": "Comment démarrer un projet ?",
      "faq.a6": "Envoie-moi un message WhatsApp avec ton besoin et ton échéance. Je te réponds avec une proposition claire et un devis gratuit sous 24 h.",

      "cta.eyebrow": "On commence ?",
      "cta.title": "Un projet en tête ?<br /><span class=\"grad-light\">Construisons-le ensemble.</span>",
      "cta.lead": "Raconte-moi ce que tu veux créer. Je te réponds avec une proposition claire et un devis gratuit.",
      "cta.primary": "Démarrer sur WhatsApp",
      "cta.secondary": "Envoyer un e-mail",
      "cta.copy": "Copier l'adresse e-mail",

      "footer.tagline": "Bana + X, symbole d'innovation. Des produits digitaux et des services pour les entrepreneurs ambitieux.",
      "footer.nav": "Navigation",
      "footer.shops": "Boutiques",
      "footer.contact": "Contact",
      "footer.available": "Disponible pour des missions au Cameroun et à l'international.",
      "footer.rights": "Tous droits réservés.",
      "footer.made": "Conçu avec soin par BanaX",
      "footer.top": "Haut de page",
      "toast.copied": "Adresse e-mail copiée.",

      "wa.general": "Bonjour Jordan, je souhaite discuter d'un projet.",
      "wa.question": "Bonjour Jordan, j'ai une question."
    },

    en: {
      "meta.title": "BanaX — Digital products & web services | Bana Taghue Evrard Jordan",
      "meta.description": "BanaX by Bana Taghue Evrard Jordan: digital products on Maketou and Chariow, websites, product visuals, video ads and automation. Innovation within reach.",
      "skip": "Skip to content",
      "banner.text": "New: the Xenesis shop is now live.",
      "banner.link": "Discover the products",
      "banner.close": "Close banner",
      "nav.label": "Main navigation",
      "nav.labelMobile": "Mobile navigation",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.shops": "Shops",
      "nav.process": "Process",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.cta": "Get in touch",
      "nav.menuOpen": "Open menu",
      "nav.menuClose": "Close menu",
      "lang.label": "Language",
      "social.facebook": "Facebook",
      "social.tiktok": "TikTok",
      "social.maketou": "Maketou — Xenesis",
      "social.whatsapp": "WhatsApp",
      "social.email": "Email",
      "social.whatsappCta": "Chat on WhatsApp",
      "theme.toLight": "Switch to light mode",
      "theme.toDark": "Switch to dark mode",

      "hero.eyebrow": "Bana Taghue Evrard Jordan · Digital entrepreneur",
      "hero.title": "Digital tools that move <span class=\"grad\">your business forward</span>.",
      "hero.lead": "Digital products, websites, visuals and video ads. BanaX brings together everything you need to launch, sell and grow your project — with clear support from the first message to delivery.",
      "hero.cta1": "Explore my products",
      "hero.cta2": "Chat on WhatsApp",
      "hero.note": "Reply within 24 h · Free quote · FR / EN",
      "hero.available": "Available for projects",
      "hero.role": "Master's in IS & software engineering",
      "portrait.alt": "Portrait of Bana Taghue Evrard Jordan, founder of BanaX",
      "stats.1": "years of digital experience",
      "stats.2": "online shops",
      "stats.3": "tailor-made projects",

      "about.eyebrow": "About",
      "about.title": "Behind BanaX,<br /> there is <span class=\"grad\">Jordan</span>.",
      "about.quote": "Bana + X, a symbol of innovation: the X of what we dare to create, and of what we explore together.",
      "about.lead": "My name is Bana Taghue Evrard Jordan. With a Master's in information systems and software engineering, I turn ideas into concrete tools: a website that presents your work clearly, a visual that stops the scroll, a video that makes people want more, a digital product that sells.",
      "about.text": "My approach is simple: understand your need, propose a clear plan, deliver work you're proud of. No unnecessary jargon, no empty promises — careful work and human support, in French or English.",
      "about.f1label": "Education",
      "about.f1value": "Master's in information systems & software engineering",
      "about.f2label": "Experience",
      "about.f2value": "5 years creating for the digital world",
      "about.f3label": "Approach",
      "about.f3value": "Clear, direct, jargon-free",
      "about.signature": "Founder of BanaX",

      "services.eyebrow": "Services",
      "services.title": "What I can<br /> build for you.",
      "services.lead": "Services designed for entrepreneurs who want to move fast without compromising on quality.",
      "services.link": "Got a project? Let's talk",
      "services.s1title": "Websites & sales pages",
      "services.s1desc": "A fast, responsive website built to convert. Portfolio, business site or landing page: I structure, write and build it.",
      "services.s1tag1": "Business site",
      "services.s1tag2": "Landing page",
      "services.s1tag3": "Responsive",
      "services.s1time": "3 to 7 days",
      "services.s1aria": "Request a quote for a website",
      "services.s2title": "Branding & product visuals",
      "services.s2desc": "Visuals that make people want to click. Logos, covers, mockups, product sheets and social media variations.",
      "services.s2tag1": "Logo",
      "services.s2tag2": "Covers",
      "services.s2tag3": "Mockups",
      "services.s2time": "2 to 4 days",
      "services.s2aria": "Request a quote for visuals",
      "services.s3title": "Video ads & short content",
      "services.s3desc": "Short videos that grab attention: script, editing, subtitles and vertical formats ready to publish.",
      "services.s3tag1": "Reels",
      "services.s3tag2": "TikTok",
      "services.s3tag3": "YouTube",
      "services.s3time": "3 to 5 days",
      "services.s3aria": "Request a quote for a video",
      "services.s4title": "Automation & AI",
      "services.s4desc": "Workflows that remove repetitive tasks: replies, content, organisation, custom assistants and agents.",
      "services.s4tag1": "Workflows",
      "services.s4tag2": "AI assistants",
      "services.s4tag3": "Productivity",
      "services.s4time": "Custom quote",
      "services.s4aria": "Request a quote for automation",

      "shops.eyebrow": "Online shops",
      "shops.title": "Digital products,<br /> ready to help you move forward.",
      "shops.lead": "Ebooks, guides and bundles: buy in a few clicks on Maketou or Chariow and get your file instantly.",
      "shops.note": "Secure payment<br />Instant access",
      "shops.s1platform": "Maketou · Xenesis",
      "shops.s1title": "Xenesis",
      "shops.s1desc": "BanaX's main catalogue: ebooks, practical guides and digital resources to create, sell and grow.",
      "shops.s1f1": "Actionable ebooks and guides",
      "shops.s1f2": "Instant access after payment",
      "shops.s1f3": "Files you keep forever",
      "shops.s1cta": "Discover Xenesis",
      "shops.badge": "Main shop",
      "shops.s2platform": "Chariow · Offers",
      "shops.s2title": "Chariow",
      "shops.s2desc": "Additional offers and smart bundles to move faster, without buying every resource separately.",
      "shops.s2f1": "Exclusive bundles and offers",
      "shops.s2f2": "Mobile Money and card payments",
      "shops.s2f3": "Direct support on WhatsApp",
      "shops.s2cta": "View the Chariow shop",
      "shops.a1": "Secure payment",
      "shops.a2": "Instant download",
      "shops.a3": "WhatsApp support",

      "process.eyebrow": "Process",
      "process.title": "Simple, clear,<br /> no nasty surprises.",
      "process.lead": "Three steps, zero confusion. You always know where we stand.",
      "process.s1title": "You tell me everything",
      "process.s1desc": "A WhatsApp message or an email: your idea, your need, your budget. I reply within 24 h with the right questions.",
      "process.s2title": "I propose a plan",
      "process.s2desc": "Scope, timeline, fixed price. You approve before I start — no surprises along the way.",
      "process.s3title": "I build, you approve",
      "process.s3desc": "I deliver, you test, we refine. And I stay available after delivery to keep things running.",

      "faq.eyebrow": "FAQ",
      "faq.title": "The answers<br /> before you start.",
      "faq.lead": "Another question? Message me directly — I answer personally.",
      "faq.link": "Ask my question",
      "faq.q1": "What exactly do you offer?",
      "faq.a1": "Websites and sales pages, branding and product visuals, short video ads, automation and AI assistants. Digital products (ebooks, guides, bundles) are available in my Maketou and Chariow shops.",
      "faq.q2": "How do I buy a digital product?",
      "faq.a2": "Choose a shop in the Shops section. You'll be taken to Maketou or Chariow, pay with Mobile Money or a card, and receive the download link immediately.",
      "faq.q3": "Do you work with remote clients?",
      "faq.a3": "Yes. Everything is done remotely via WhatsApp, email or video call, in Cameroon and internationally. International payments are available through the platforms used.",
      "faq.q4": "How long does a website take?",
      "faq.a4": "Allow 3 to 7 days for a sales page or a simple business site, once the copy and visuals are approved. For a larger project, we'll set a timeline together.",
      "faq.q5": "Which payment methods do you accept?",
      "faq.a5": "Mobile Money (Orange Money, MTN MoMo), card payments via Maketou and Chariow, and bank transfer depending on the project. The payment method is confirmed before work begins.",
      "faq.q6": "How do I start a project?",
      "faq.a6": "Send me a WhatsApp message with your need and deadline. I'll reply with a clear proposal and a free quote within 24 h.",

      "cta.eyebrow": "Shall we start?",
      "cta.title": "Got a project in mind?<br /><span class=\"grad-light\">Let's build it together.</span>",
      "cta.lead": "Tell me what you want to create. I'll reply with a clear proposal and a free quote.",
      "cta.primary": "Start on WhatsApp",
      "cta.secondary": "Send an email",
      "cta.copy": "Copy email address",

      "footer.tagline": "Bana + X, a symbol of innovation. Digital products and services for ambitious entrepreneurs.",
      "footer.nav": "Navigation",
      "footer.shops": "Shops",
      "footer.contact": "Contact",
      "footer.available": "Available for projects in Cameroon and internationally.",
      "footer.rights": "All rights reserved.",
      "footer.made": "Crafted with care by BanaX",
      "footer.top": "Back to top",
      "toast.copied": "Email address copied.",

      "wa.general": "Hello Jordan, I'd like to discuss a project.",
      "wa.question": "Hello Jordan, I have a question."
    }
  };

  var currentLang = root.getAttribute("lang") === "en" ? "en" : "fr";
  var toastTimer;

  function t(key) {
    var dict = I18N[currentLang] || I18N.fr;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.fr[key] || key);
  }

  /* ---------- Langue ---------- */
  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) { el.setAttribute("content", value); }
  }

  function applyLanguage(lang, persist) {
    if (lang !== "fr" && lang !== "en") { lang = "fr"; }
    currentLang = lang;
    root.setAttribute("lang", lang);
    if (persist !== false) { storageSet(STORAGE_LANG, lang); }

    $$("[data-i18n]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n"));
      if (typeof value === "string") { el.textContent = value; }
    });
    $$("[data-i18n-html]").forEach(function (el) {
      var value = t(el.getAttribute("data-i18n-html"));
      if (typeof value === "string") { el.innerHTML = value; }
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.title = t("meta.title");
    setMeta('meta[name="description"]', t("meta.description"));
    setMeta('meta[property="og:title"]', t("meta.title"));
    setMeta('meta[property="og:description"]', t("meta.description"));
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "fr_FR");
    setMeta('meta[name="twitter:title"]', t("meta.title"));
    setMeta('meta[name="twitter:description"]', t("meta.description"));

    $$("[data-wa]").forEach(function (link) {
      var key = link.getAttribute("data-wa");
      var message = t("wa." + key);
      link.setAttribute("href", "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message));
    });

    $$(".lang-btn").forEach(function (button) {
      var active = button.getAttribute("data-lang") === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (menuToggle && mobileMenu && mobileMenu.classList.contains("is-open")) {
      menuToggle.setAttribute("aria-label", t("nav.menuClose"));
    }

    applyTheme(root.getAttribute("data-theme") || "light", false);
  }

  $$(".lang-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      applyLanguage(button.getAttribute("data-lang"), true);
    });
  });

  /* ---------- Thème ---------- */
  var themeToggle = $("#theme-toggle");
  var themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    if (persist) { storageSet(STORAGE_THEME, theme); }
    if (themeMeta) { themeMeta.setAttribute("content", theme === "dark" ? "#050a14" : "#f4f6f9"); }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      themeToggle.setAttribute("aria-label", t(theme === "dark" ? "theme.toLight" : "theme.toDark"));
      themeToggle.setAttribute("title", t(theme === "dark" ? "theme.toLight" : "theme.toDark"));
    }
  }

  applyTheme(root.getAttribute("data-theme") || "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  if (window.matchMedia) {
    var colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    var onSchemeChange = function (event) {
      if (!storageGet(STORAGE_THEME)) { applyTheme(event.matches ? "dark" : "light", false); }
    };
    if (colorScheme.addEventListener) { colorScheme.addEventListener("change", onSchemeChange); }
    else if (colorScheme.addListener) { colorScheme.addListener(onSchemeChange); }
  }

  /* ---------- Bandeau ---------- */
  var banner = $("#banner");
  var bannerClose = $("#banner-close");
  if (banner && storageGet(STORAGE_BANNER) === "closed") { banner.classList.add("is-hidden"); }
  if (banner && bannerClose) {
    bannerClose.addEventListener("click", function () {
      banner.classList.add("is-hidden");
      storageSet(STORAGE_BANNER, "closed");
    });
  }

  /* ---------- En-tête, WhatsApp flottant ---------- */
  var header = $("#site-header");
  var waFloat = $("#wa-float");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) { header.classList.toggle("is-scrolled", y > 8); }
    if (waFloat) { waFloat.classList.toggle("is-visible", y > 480); }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var menuToggle = $("#menu-toggle");
  var mobileMenu = $("#mobile-menu");
  var menuLinks = mobileMenu ? $$("a", mobileMenu) : [];

  function setMenu(open, returnFocus) {
    if (!mobileMenu || !menuToggle) { return; }
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", open ? "false" : "true");
    mobileMenu.toggleAttribute("inert", !open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
    document.body.classList.toggle("menu-open", open);
    if (open) {
      var first = $("a", mobileMenu);
      if (first) { window.setTimeout(function () { first.focus(); }, 80); }
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  if (mobileMenu) { mobileMenu.setAttribute("inert", ""); mobileMenu.setAttribute("aria-hidden", "true"); }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      setMenu(!mobileMenu.classList.contains("is-open"), false);
    });
  }
  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false, false); });
  });

  document.addEventListener("keydown", function (event) {
    if (!mobileMenu || !mobileMenu.classList.contains("is-open")) { return; }
    if (event.key === "Escape") {
      event.preventDefault();
      setMenu(false, true);
      return;
    }
    if (event.key !== "Tab") { return; }
    var focusable = $$("a[href], button:not([disabled])", mobileMenu).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusable.length) { return; }
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980 && mobileMenu && mobileMenu.classList.contains("is-open")) {
      setMenu(false, false);
    }
  });

  /* ---------- FAQ ---------- */
  var faqItems = $$(".faq-item");

  function setFaq(item, open) {
    var button = $(".faq-q", item);
    var panel = $(".faq-a", item);
    item.classList.toggle("is-open", open);
    if (button) { button.setAttribute("aria-expanded", open ? "true" : "false"); }
    if (panel) {
      panel.toggleAttribute("inert", !open);
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  faqItems.forEach(function (item) {
    setFaq(item, item.classList.contains("is-open"));
    var button = $(".faq-q", item);
    if (!button) { return; }
    button.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      faqItems.forEach(function (other) { if (other !== item) { setFaq(other, false); } });
      setFaq(item, !isOpen);
    });
  });

  /* ---------- Révélation au défilement ---------- */
  var revealItems = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ---------- Navigation active ---------- */
  var navLinks = $$(".main-nav a");
  var sections = navLinks.map(function (link) {
    var id = link.getAttribute("href");
    return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
  }).filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        navLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) { link.setAttribute("aria-current", "location"); }
          else { link.removeAttribute("aria-current"); }
        });
      });
    }, { rootMargin: "-38% 0px -54% 0px", threshold: 0 });
    sections.forEach(function (section) { activeObserver.observe(section); });
  }

  /* ---------- Copie de l'e-mail ---------- */
  var toast = $("#toast");
  var copyButton = $("[data-copy-email]");

  function showToast(message) {
    if (!toast) { return; }
    toast.textContent = message || t("toast.copied");
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("is-visible"); }, 2600);
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var done = function () { showToast(t("toast.copied")); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done).catch(function () { done(); });
      } else {
        var field = document.createElement("textarea");
        field.value = EMAIL;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        try { document.execCommand("copy"); } catch (e) { /* ignore */ }
        document.body.removeChild(field);
        done();
      }
    });
  }

  /* ---------- Divers ---------- */
  var year = $("#year");
  if (year) { year.textContent = String(new Date().getFullYear()); }

  applyLanguage(currentLang, false);
})();
