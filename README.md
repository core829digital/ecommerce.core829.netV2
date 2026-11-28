# CORE829 E-commerce — V2 (versione semplice)

Landing page del servizio e-commerce di CORE829 SRL, **versione semplice**: stessa
impaginazione, componenti e stile della "Versione semplice" di [core829.net](https://core829.net/it),
declinata per il reparto e-commerce. È l'alternativa leggera alla V1
([ecommerce.core829.net](https://github.com/core829digital/ecommerce.core829.net), esperienza 3D).

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · lucide-react

## Sezioni

Hero (sfondo "neural noise" di core829.net) → Con chi abbiamo lavorato (loghi + numeri) →
Il problema → La soluzione → Il Framework CORE → Progetti reali → FAQ → Contatti (modulo → CRM) → Footer.

## Allineamento a core829.net

- Token, pulsanti (`.btn-*`), card (`.card-lift`), kicker, tipografia e spaziature trascritti
  dal foglio di stile di core829.net (`app/globals.css`).
- Header a pillola: scuro sopra la hero, chiaro sulle sezioni chiare (logica `data-dark`).
- Hero: stesso shader WebGL e stessi parametri; si ferma fuori schermo, rispetta "riduci animazioni".
- Loghi e schermate dei progetti: file ufficiali di core829.net (`public/logos`, `public/clients`).
- Footer: stessa struttura e stessi dati societari del sito principale.

## Comandi

```bash
npm install
npm run dev
npm run build
```

## Testi

Tutti in `lib/content.ts`.

## Modulo contatti → CRM

`POST /api/contact` (`app/api/contact/route.ts`), identico alla V1: valida i dati, filtra i bot,
limita gli invii e inoltra server-to-server a `CRM_CONTACT_URL`
(default `https://core829.net/api/contact`, la pipeline del CRM verificata con un invio reale).
Nessuna variabile d'ambiente obbligatoria; vedi `.env.example`.

## Deploy su Vercel

Configurazione inclusa (`vercel.json`, intestazioni di sicurezza in `next.config.ts`, Node 22.x).
Importare il repository su Vercel, premere Deploy, poi collegare il dominio scelto
da Settings → Domains con il record CNAME indicato da Vercel.
