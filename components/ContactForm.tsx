"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { contact, site } from "@/lib/content";

const f = contact.form;
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// campi come su core829.net/contatti
const label = "text-xs font-semibold uppercase tracking-widest text-foreground-muted";
const control =
  "mt-2 w-full rounded-2xl border bg-background px-4 py-3 text-sm text-foreground placeholder:text-foreground-muted/60 transition-colors duration-300 focus:border-accent focus:outline-none";

type Status = "idle" | "submitting" | "success" | "validation" | "rate" | "error";

/**
 * Modulo contatti → POST /api/contact → CRM (stessa pipeline di core829.net/contatti).
 * Validazione uguale a quella del server, campo trappola anti-bot, stati chiari.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState<string[]>([]);
  const bad = (k: string) => invalid.includes(k);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const data = {
      name: get("name"),
      email: get("email"),
      company: get("company"),
      site: get("site"),
      budget: get("budget"),
      message: get("message"),
      consent: fd.get("consent") === "on",
      hp: get("hp_website"),
    };
    const wrong: string[] = [];
    if (data.name.length < 2) wrong.push("name");
    if (!EMAIL.test(data.email)) wrong.push("email");
    if (data.message.length < 10) wrong.push("message");
    if (!data.consent) wrong.push("consent");
    setInvalid(wrong);
    if (wrong.length) return setStatus("validation");

    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) return setStatus("success");
      const body = (await res.json().catch(() => ({}))) as { fields?: string[] };
      if (res.status === 422 && body.fields) {
        setInvalid(body.fields);
        return setStatus("validation");
      }
      setStatus(res.status === 429 ? "rate" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex items-start gap-4 rounded-3xl border border-border bg-surface p-8">
        <CircleCheck aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
        <div>
          <p className="text-lg font-semibold tracking-tight text-foreground">{f.successTitle}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{f.successDesc}</p>
        </div>
      </div>
    );
  }

  const error =
    status === "validation" ? f.errorValidation : status === "rate" ? f.errorRate : status === "error" ? f.errorGeneric : null;

  return (
    <form noValidate onSubmit={onSubmit} className="relative">
      <p className="tech-label">{f.label}</p>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-foreground-muted">{f.intro}</p>

      {/* campo trappola anti-bot, invisibile */}
      <div aria-hidden className="absolute top-auto left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="hp_website">Website</label>
        <input id="hp_website" type="text" name="hp_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>{f.name}</label>
          <input id="name" name="name" type="text" required maxLength={200} autoComplete="name" placeholder={f.namePh} aria-invalid={bad("name") || undefined} className={clsx(control, bad("name") ? "border-accent" : "border-border")} />
        </div>
        <div>
          <label htmlFor="email" className={label}>{f.email}</label>
          <input id="email" name="email" type="email" required maxLength={320} autoComplete="email" placeholder={f.emailPh} aria-invalid={bad("email") || undefined} className={clsx(control, bad("email") ? "border-accent" : "border-border")} />
        </div>
        <div>
          <label htmlFor="company" className={label}>{f.company}</label>
          <input id="company" name="company" type="text" maxLength={200} autoComplete="organization" placeholder={f.companyPh} className={clsx(control, "border-border")} />
        </div>
        <div>
          <label htmlFor="site" className={label}>{f.site}</label>
          <input id="site" name="site" type="text" inputMode="url" maxLength={300} autoComplete="url" placeholder={f.sitePh} className={clsx(control, "border-border")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="budget" className={label}>{f.budget}</label>
          <input id="budget" name="budget" type="text" maxLength={100} placeholder={f.budgetPh} className={clsx(control, "border-border")} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={label}>{f.message}</label>
          <textarea id="message" name="message" required maxLength={5000} rows={5} placeholder={f.messagePh} aria-invalid={bad("message") || undefined} className={clsx(control, "resize-none", bad("message") ? "border-accent" : "border-border")} />
        </div>
      </div>

      <label htmlFor="consent" className="mt-6 flex cursor-pointer items-start gap-3">
        <input id="consent" name="consent" type="checkbox" required aria-invalid={bad("consent") || undefined} className="mt-0.5 h-4 w-4 shrink-0 rounded-[0.3rem] border border-border accent-accent" />
        <span className={clsx("text-sm leading-relaxed", bad("consent") ? "text-accent-text" : "text-foreground-muted")}>
          {f.consentBefore}
          <a href={f.privacyUrl} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent">
            {f.consentLink}
          </a>
          .
        </span>
      </label>

      <div aria-live="polite">
        {error && (
          <p role="alert" className="mt-5 rounded-2xl border border-accent/40 bg-accent/[0.06] px-4 py-3 text-sm leading-relaxed text-foreground">
            {error}
            {status === "error" && (
              <>
                {" "}
                <span className="font-medium text-accent-text select-all">{site.salesEmail}</span>.
              </>
            )}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === "submitting"} aria-busy={status === "submitting"} className="btn btn-primary mt-6">
        {status === "submitting" ? f.submitting : f.submit}
      </button>
    </form>
  );
}
