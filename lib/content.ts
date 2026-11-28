/**
 * Testi della landing e-commerce V2 (versione semplice), in un unico punto.
 * Struttura e tono allineati alla "Versione semplice" di core829.net.
 */

export const site = {
  url: "https://ecommerce.core829.net",
  mainSite: "https://core829.net/it",
  booking: "https://bookings.core829.net/book/intro-call?lang=it",
  portal: "https://portal.core829.net",
  salesEmail: "sales@core829.net",
  projectsEmail: "projects@core829.net",
  trustpilot: "https://www.trustpilot.com/review/core829.net",
};

export const nav = {
  links: [
    { label: "Framework CORE", href: "#metodo", featured: true },
    { label: "Soluzione", href: "#soluzione" },
    { label: "Progetti", href: "#clienti" },
    { label: "FAQ", href: "#faq" },
    { label: "Contatti", href: "#contatti" },
  ],
  portal: "Area clienti",
  booking: "Prenota",
  sales: "Contatta le vendite",
};

export const hero = {
  badge: "Nuovo: e-commerce con il Framework CORE",
  department: "E-commerce",
  title: "Costruiamo e-commerce che vendono davvero.",
  cta: "Richiedi una consulenza",
};

export const partner = {
  title: "Con chi abbiamo lavorato",
  // stesso ordine e dimensioni del nastro di core829.net
  logos: [
    { name: "OneSpec", href: "https://www.onespec.eu/", src: "/logos/onespec.webp", w: 127 },
    { name: "Winex", href: "https://www.winex.ro/it", src: "/logos/winex.webp", w: 101 },
    { name: "Andromedia Web", href: "https://andromediaweb-it.vercel.app/", src: "/logos/andromedia.webp", w: 244 },
    { name: "Doctor Haus", href: "https://doctor-haus.com", src: "/logos/doctor-haus.webp", w: 90, label: true, grayscale: true },
    { name: "Revive App", href: "https://getrevive.app", src: "/logos/revive.webp", w: 46, label: true },
    { name: "Bidwyz", href: "https://bidwyz.com", src: "/logos/bidwyz.webp", w: 32, label: true },
    { name: "DBYoung", href: "https://www.dbyoung.it", src: "/logos/dbyoung.webp", w: 40, label: true, grayscale: true },
    { name: "Eventi DBYoung", href: "https://events.dbyoung.it", src: "/logos/events-dbyoung.webp", w: 36, label: true, grayscale: true },
    { name: "Dottor Canapa", href: "https://dottorcanapa.com/", src: "/logos/dottor-canapa.webp", w: 135 },
    { name: "Sara Calligrafia", href: "https://saracalligrafia.com/", src: "/logos/sara-calligrafia.webp", w: 123 },
    { name: "The Office Agency", href: "https://theofficeagency.it/", src: "/logos/the-office-agency.webp", w: 51 },
    { name: "QuartoAtto", href: "https://quartoatto.com/", src: "/logos/quartoatto.webp", w: 207 },
    { name: "C'era Una Volta", href: "https://gelateriaceraunavolta.com/", src: "/logos/cera-una-volta.webp", w: 38 },
    { name: "Recon" },
  ] as { name: string; href?: string; src?: string; w?: number; label?: boolean; grayscale?: boolean }[],
  stats: [
    { value: "12", label: "Clienti enterprise seguiti" },
    { value: "8", label: "Servizi integrati" },
    { value: "3", label: "Modelli di collaborazione" },
  ],
};

export const problem = {
  kicker: "Il problema",
  title: "Un e-commerce fatto male costa caro",
  items: [
    { title: "Template uguali a mille altri", body: "Un negozio che sembra quello di tutti non dà ai clienti un motivo per scegliere te." },
    { title: "Foto che non fanno vendere", body: "Immagini fatte col telefono o di stock non trasmettono la qualità dei tuoi prodotti." },
    { title: "Online, e poi silenzio", body: "Senza traffico, misurazione e ottimizzazione, il negozio resta una vetrina vuota." },
  ],
};

export const solution = {
  kicker: "La soluzione",
  title: "Tutto per vendere online, un unico standard di qualità",
  items: [
    { icon: "compass", title: "Strategia e-commerce", body: "Mercato, cliente ideale, offerta e obiettivi misurabili prima di iniziare.", href: "#contatti" },
    { icon: "pen-tool", title: "Design UX/UI", body: "Un negozio su misura del tuo brand, semplice da usare e pensato per convertire.", href: "https://core829.net/it/servizi/webdesign" },
    { icon: "shopping-cart", title: "Sviluppo e-commerce", body: "Negozio veloce e sicuro, con pagamenti, spedizioni e fatturazione integrati.", href: "#contatti" },
    { icon: "camera", title: "Foto prodotto", body: "Scatti professionali dal nostro studio: i tuoi prodotti, al loro meglio.", href: "#contatti" },
    { icon: "clapperboard", title: "Video e Reels", body: "Video prodotto pronti per il negozio e per i social.", href: "#contatti" },
    { icon: "trending-up", title: "SEO e-commerce", body: "Struttura, schede prodotto e performance per farti trovare su Google.", href: "https://core829.net/it/servizi/seo" },
    { icon: "megaphone", title: "Advertising Meta e Google", body: "Campagne misurate sulle vendite reali, non sui like.", href: "https://core829.net/it/servizi/marketing" },
  ],
  cta: { title: "Hai un progetto in mente?", href: "#contatti" },
};

export const method = {
  kicker: "Il Framework CORE",
  title: "Quattro fasi, dall'idea alle vendite",
  steps: [
    { letter: "C", title: "Conoscere", sub: "Studiamo te, i tuoi clienti e i concorrenti", body: "Analisi di mercato e concorrenti, profilo del cliente ideale, strategia di offerta e obiettivi misurabili." },
    { letter: "O", title: "Organizzare", sub: "Progettiamo il percorso d'acquisto", body: "Struttura del catalogo, prototipo mobile-first e testi pensati per vendere." },
    { letter: "R", title: "Realizzare", sub: "Design, foto, video e sviluppo", body: "Design su misura, sviluppo veloce e sicuro, foto e video prodotto dal nostro studio." },
    { letter: "E", title: "Espandere", sub: "Traffico, misure e ottimizzazione", body: "Campagne Meta e Google, SEO, email automatiche e report mensili chiari." },
  ],
};

export type Client = { name: string; domain: string; url: string; thumb: string; ecommerce?: boolean };

export const clients: { kicker: string; title: string; items: Client[] } = {
  kicker: "Clienti & Case Study",
  title: "Progetti reali, risultati concreti",
  // i due progetti e-commerce per primi, poi l'ordine di core829.net
  items: [
    { name: "Dottor Canapa", domain: "dottorcanapa.com", url: "https://dottorcanapa.com/", thumb: "/clients/dottorcanapa.com.webp", ecommerce: true },
    { name: "QuartoAtto", domain: "quartoatto.com", url: "https://quartoatto.com/", thumb: "/clients/quartoatto.com.webp", ecommerce: true },
    { name: "OneSpec", domain: "onespec.eu", url: "https://www.onespec.eu/", thumb: "/clients/onespec.eu.webp" },
    { name: "Winex", domain: "winex.ro", url: "https://www.winex.ro/it", thumb: "/clients/winex.ro.webp" },
    { name: "Andromedia Web", domain: "andromediaweb-it.vercel.app", url: "https://andromediaweb-it.vercel.app/", thumb: "/clients/andromediaweb-it.vercel.app.webp" },
    { name: "Doctor Haus", domain: "doctor-haus.com", url: "https://doctor-haus.com", thumb: "/clients/doctor-haus.com.webp" },
    { name: "Revive App", domain: "getrevive.app", url: "https://getrevive.app", thumb: "/clients/getrevive.app.webp" },
    { name: "Bidwyz", domain: "bidwyz.com", url: "https://bidwyz.com", thumb: "/clients/bidwyz.com.webp" },
    { name: "DBYoung", domain: "dbyoung.it", url: "https://www.dbyoung.it", thumb: "/clients/dbyoung.it.webp" },
    { name: "Eventi DBYoung", domain: "events.dbyoung.it", url: "https://events.dbyoung.it", thumb: "/clients/events.dbyoung.it.webp" },
    { name: "Giemme Doors & Service", domain: "giemmedoors.it", url: "https://core829.net/it#cliente-giemme-doors", thumb: "/clients/giemmedoors.it.webp" },
    { name: "Sara Calligrafia", domain: "saracalligrafia.com", url: "https://saracalligrafia.com/", thumb: "/clients/saracalligrafia.com.webp" },
    { name: "The Office Agency", domain: "theofficeagency.it", url: "https://theofficeagency.it/", thumb: "/clients/theofficeagency.it.webp" },
    { name: "C'era Una Volta", domain: "gelateriaceraunavolta.com", url: "https://gelateriaceraunavolta.com/", thumb: "/clients/gelateriaceraunavolta.com.webp" },
    { name: "Recon", domain: "recon", url: "https://core829.net/it#cliente-recon", thumb: "/clients/recon.webp" },
  ],
};

export const faq = {
  kicker: "FAQ",
  title: "Domande frequenti",
  items: [
    {
      q: "Quanto costa un e-commerce con CORE829?",
      a: "Dipende da quanti prodotti hai, dalle funzioni che ti servono e dai servizi che scegli, come foto, video o pubblicità. Dopo la call conoscitiva ricevi un preventivo chiaro e dettagliato, senza costi nascosti.",
    },
    {
      q: "Quanto tempo serve per andare online?",
      a: "Dipende dalla dimensione del catalogo e del progetto. Nel preventivo trovi una tabella di marcia con le date di ogni fase del Framework CORE.",
    },
    {
      q: "Non sono esperto di tecnologia. È un problema?",
      a: "No. Ci occupiamo noi della parte tecnica e ti spieghiamo ogni passaggio in modo semplice, così potrai gestire il negozio in autonomia.",
    },
    {
      q: "Ho già un e-commerce. Potete migliorarlo?",
      a: "Sì. Partiamo dalla fase Conoscere: analizziamo il negozio attuale, troviamo cosa frena le vendite e ti diciamo se conviene migliorarlo o ricostruirlo.",
    },
    {
      q: "Le foto e i video dei prodotti sono inclusi?",
      a: "Possono esserlo. Avendo un nostro studio di produzione, realizziamo foto e video dei tuoi prodotti come parte del progetto.",
    },
  ],
};

export const contact = {
  kicker: "Contatti",
  title: "Hai un progetto in mente?",
  sub: "Raccontaci il tuo e-commerce: ti rispondiamo con un piano chiaro e un preventivo trasparente.",
  primary: "Parliamo del tuo progetto",
  secondary: "Contatti",
  secondaryHref: "https://core829.net/it/contatti",
  clientNote: "Sei già un cliente attivo?",
  form: {
    label: "Inviaci un messaggio",
    intro: "Raccontaci del tuo progetto: di solito rispondiamo entro un giorno lavorativo.",
    name: "Nome",
    namePh: "Il tuo nome",
    email: "Email",
    emailPh: "tu@azienda.com",
    company: "Azienda (opzionale)",
    companyPh: "La tua azienda",
    site: "Sito attuale (opzionale)",
    sitePh: "iltuonegozio.it",
    budget: "Budget stimato (opzionale)",
    budgetPh: "es. €5.000–15.000",
    message: "Messaggio",
    messagePh: "Cosa vendi e cosa vorresti ottenere…",
    consentBefore: "Acconsento al trattamento dei miei dati come descritto nella ",
    consentLink: "Privacy Policy",
    privacyUrl: "https://core829.net/it/privacy-policy",
    submit: "Invia messaggio",
    submitting: "Invio in corso…",
    successTitle: "Messaggio inviato",
    successDesc: "Grazie! Ti ricontattiamo al più presto all'indirizzo email che ci hai lasciato.",
    errorValidation: "Controlla i campi evidenziati: nome, un'email valida, un messaggio di almeno 10 caratteri e il consenso privacy.",
    errorRate: "Hai inviato troppe richieste in poco tempo. Riprova tra qualche minuto.",
    errorGeneric: "Non siamo riusciti a inviare il messaggio. Riprova tra poco oppure scrivici a",
  },
};

/** Footer: stessi contenuti e struttura di core829.net. */
export const footer = {
  tagline: "Il reparto e-commerce di CORE829: negozi online progettati con il Framework CORE e costruiti per vendere.",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/core829.digital/" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61578645275966" },
    { name: "TikTok", href: "https://www.tiktok.com/@core829digital" },
    { name: "Threads", href: "https://www.threads.com/@core829.digital" },
    { name: "YouTube", href: "https://www.youtube.com/@core829digital" },
    { name: "GitHub", href: "https://github.com/core829digital" },
  ],
  columns: [
    {
      title: "Servizi",
      links: [
        { label: "E-commerce", href: "#top" },
        { label: "Server Personalizzati", href: "https://core829.net/it/servizi/server" },
        { label: "Automazioni B2B", href: "https://core829.net/it/servizi/automations" },
        { label: "Creazione WebDesign", href: "https://core829.net/it/servizi/webdesign" },
        { label: "Creazione WebApp", href: "https://core829.net/it/servizi/webapp" },
        { label: "Creazione Software Eseguibili", href: "https://core829.net/it/servizi/desktop" },
        { label: "Indicizzazione SEO", href: "https://core829.net/it/servizi/seo" },
        { label: "Marketing a 360 Gradi (Organico e Paid)", href: "https://core829.net/it/servizi/marketing" },
        { label: "Software su misura", href: "https://core829.net/it/software-su-misura" },
        { label: "AI per aziende", href: "https://core829.net/it/ai-per-aziende" },
        { label: "Tutti i servizi", href: "https://core829.net/it/servizi" },
        { label: "Prezzi", href: "https://core829.net/it/prezzi" },
      ],
    },
    {
      title: "Clienti",
      links: [
        ["OneSpec", "onespec"], ["Winex", "winex"], ["Andromedia Web", "andromedia"], ["Doctor Haus", "doctor-haus"],
        ["Revive App", "revive"], ["Bidwyz", "bidwyz"], ["DBYoung", "dbyoung"], ["Eventi DBYoung", "events-dbyoung"],
        ["Giemme Doors & Service", "giemme-doors"], ["Dottor Canapa", "dottor-canapa"], ["Sara Calligrafia", "sara-calligrafia"],
        ["The Office Agency", "the-office-agency"], ["QuartoAtto", "quartoatto"], ["C'era Una Volta", "cera-una-volta"], ["Recon", "recon"],
      ].map(([label, id]) => ({ label, href: `https://core829.net/it#cliente-${id}` })),
    },
    {
      title: "Azienda",
      links: [
        { label: "Home", href: "https://core829.net/it" },
        { label: "Metodo", href: "https://core829.net/it#metodo" },
        { label: "Contatti", href: "https://core829.net/it/contatti" },
        { label: "Chi siamo", href: "https://core829.net/it/chi-siamo" },
      ],
    },
  ],
  legal: {
    registry: "CORE829 SRL — Reg. Com. J2026029428009",
    cui: "CUI / CIF 54616345",
    address: "Str. Mihai Eminescu, 10, Roman, Romania",
    hours: "24/7",
  },
  phones: [
    { label: "+40 766 668 482", href: "tel:+40766668482" },
    { label: "+39 375 946 8881", href: "tel:+393759468881" },
  ],
  emails: ["hello@core829.net", "office@core829.net", "partnerships@core829.net", "sales@core829.net", "projects@core829.net"],
  founders: [
    {
      role: "Fondatore",
      name: "Stefan Serban",
      contacts: [
        { label: "+40 766 668 482", href: "tel:+40766668482", whatsapp: false },
        { label: "+39 375 946 8881", href: "tel:+393759468881", whatsapp: false },
      ],
    },
    {
      role: "Co-fondatore",
      name: "Vasile Serban",
      contacts: [
        { label: "+40 766 231 632", href: "tel:+40766231632", whatsapp: false },
        { label: "WhatsApp: +40 766 231 632", href: "https://wa.me/40766231632", whatsapp: true },
      ],
    },
  ],
  copyright: "CORE829 SRL — Tutti i diritti riservati.",
  policies: [
    { label: "Privacy Policy", href: "https://core829.net/it/privacy-policy" },
    { label: "Termini di Servizio", href: "https://core829.net/it/termini-di-servizio" },
    { label: "GDPR", href: "https://core829.net/it/gdpr" },
    { label: "Cookie Policy", href: "https://core829.net/it/cookie-policy" },
  ],
};
