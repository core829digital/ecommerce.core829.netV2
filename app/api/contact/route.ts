/**
 * POST /api/contact: riceve il modulo della landing e lo inoltra, da server a server,
 * alla pipeline contatti di core829.net (la stessa usata dal modulo /contatti del sito
 * principale, che alimenta il CRM del portale clienti).
 *
 * Perché un inoltro lato server: core829.net/api/contact non invia intestazioni CORS,
 * quindi il browser bloccherebbe una chiamata diretta da ecommerce.core829.net.
 *
 * Configurazione (variabili d'ambiente, vedi .env.example):
 *   CRM_CONTACT_URL  endpoint di destinazione (default: https://core829.net/api/contact)
 *   CRM_API_KEY      opzionale: se impostata viene inviata come "Authorization: Bearer …"
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPSTREAM = process.env.CRM_CONTACT_URL || "https://core829.net/api/contact";
const SOURCE = "ecommerce.core829.net";

type Incoming = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  site?: unknown;
  budget?: unknown;
  message?: unknown;
  consent?: unknown;
  hp?: unknown; // campo trappola anti-bot (nascosto agli utenti)
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Limite leggero per IP (in memoria: protegge da invii ripetuti, non sostituisce un rate-limit di rete).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  let data: Incoming;
  try {
    data = (await req.json()) as Incoming;
  } catch {
    return json(400, { ok: false, error: "invalid_body" });
  }

  // Bot: rispondiamo "ok" senza inoltrare nulla, così non capisce di essere stato filtrato.
  if (str(data.hp, 200)) return json(200, { ok: true });

  const name = str(data.name, 120);
  const email = str(data.email, 200);
  const company = str(data.company, 160);
  const site = str(data.site, 300);
  const budget = str(data.budget, 120);
  const message = str(data.message, 5000);
  const consent = data.consent === true;

  const fields: string[] = [];
  if (name.length < 2) fields.push("name");
  if (!EMAIL.test(email)) fields.push("email");
  if (message.length < 10) fields.push("message");
  if (!consent) fields.push("consent");
  if (fields.length) return json(422, { ok: false, error: "validation", fields });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json(429, { ok: false, error: "rate_limited" });

  // Stesso formato del modulo di core829.net/contatti.
  // - service "": il CRM non prevede ancora "E-commerce" tra i valori ammessi → "Non ancora deciso";
  //   provenienza e servizio sono indicati in testa al messaggio.
  // - website "": su core829.net "website" è il campo trappola anti-bot, va lasciato vuoto.
  const intro = [`[Richiesta da ${SOURCE} · Servizio: E-commerce]`];
  if (site) intro.push(`Sito attuale: ${site}`);

  const payload = {
    name,
    email,
    company,
    service: "",
    budget,
    message: `${intro.join("\n")}\n\n${message}`,
    consent: true,
    website: "",
  };

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.CRM_API_KEY) headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;

  try {
    const res = await fetch(UPSTREAM, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`[contact] upstream ${res.status}`);
      return json(502, { ok: false, error: "upstream" });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error("[contact] upstream unreachable", err instanceof Error ? err.message : err);
    return json(502, { ok: false, error: "upstream" });
  }
}
