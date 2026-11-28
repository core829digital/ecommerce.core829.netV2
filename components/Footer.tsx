import { ArrowUpRight, Building2, Clock, Mail, MapPin, MessageCircle, Phone, UserRound } from "lucide-react";
import { footer as f, site } from "@/lib/content";
import { AppIcon } from "./Logo";
import { SocialIcon } from "./SocialIcon";

const link = "inline-flex min-h-11 min-w-11 items-center text-sm text-foreground-muted transition-[color,transform] duration-300 hover:translate-x-1 hover:text-accent";
const contactLink = "inline-flex min-h-11 items-center transition-colors hover:text-accent";
const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
const icon = "h-3.5 w-3.5 shrink-0 text-accent";

/** Footer di core829.net: stessa struttura, stessi dati societari e contatti. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-background">
      <div className="container-core829 grid grid-cols-1 gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-4">
            <AppIcon className="h-14 w-14 rounded-[22%]" />
            <span aria-hidden className="h-10 w-px bg-border" />
            <span className="font-display text-2xl leading-none font-medium tracking-[-0.03em]">E-commerce</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground-muted">{f.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {f.social.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="btn btn-secondary flex h-11 w-11 !px-0">
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
          <a href={site.trustpilot} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center text-foreground transition-colors hover:text-accent">
            Trustpilot
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:pl-12">
          {f.columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-foreground">{col.title}</p>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...ext(l.href)} className={link}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border bg-surface">
        <div className="container-core829 grid grid-cols-1 gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 text-sm leading-relaxed text-foreground-muted lg:col-span-3">
            <p className="flex items-start gap-2">
              <Building2 aria-hidden className={`mt-0.5 ${icon}`} />
              <span>
                {f.legal.registry}
                <br />
                {f.legal.cui}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin aria-hidden className={`mt-0.5 ${icon}`} />
              <span>{f.legal.address}</span>
            </p>
            <p className="flex items-start gap-2">
              <Clock aria-hidden className={`mt-0.5 ${icon}`} />
              <span>{f.legal.hours}</span>
            </p>
          </div>

          <div className="text-sm leading-relaxed text-foreground-muted lg:col-span-3">
            <p className="flex items-center gap-2">
              <Phone aria-hidden className={icon} />
              <span className="flex flex-wrap items-center gap-x-1.5">
                {f.phones.map((p, i) => (
                  <span key={p.href} className="flex items-center gap-x-1.5">
                    {i > 0 && <span aria-hidden>·</span>}
                    <a href={p.href} className={contactLink}>{p.label}</a>
                  </span>
                ))}
              </span>
            </p>
            {f.emails.map((e, i) => {
              const Ico = i === 0 ? Mail : ArrowUpRight;
              return (
                <p key={e} className="flex items-center gap-2">
                  <Ico aria-hidden className={icon} />
                  <a href={`mailto:${e}`} className={`${contactLink} break-all`}>{e}</a>
                </p>
              );
            })}
          </div>

          <div className="md:col-span-2 lg:col-span-6">
            <p className="text-sm font-semibold text-foreground">Founders</p>
            <ul className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {f.founders.map((p) => (
                <li key={p.name} className="border-l border-border pl-4">
                  <p className="flex items-center gap-2">
                    <UserRound aria-hidden className={icon} />
                    <span className="text-sm text-foreground-muted">{p.role}</span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">{p.name}</p>
                  <ul className="mt-1.5 space-y-1">
                    {p.contacts.map((c) => {
                      const Ico = c.whatsapp ? MessageCircle : Phone;
                      return (
                        <li key={c.href}>
                          <a href={c.href} {...ext(c.href)} className={`${contactLink} gap-2 text-sm text-foreground-muted`}>
                            <Ico aria-hidden className="h-3.5 w-3.5 shrink-0" />
                            {c.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-core829 flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
          <p className="text-xs text-foreground-muted">
            © {year} {f.copyright}
          </p>
          <div className="flex flex-wrap items-center gap-x-6">
            {f.policies.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center justify-center text-xs text-foreground-muted transition-colors hover:text-accent">
                {p.label}
              </a>
            ))}
            <a href={site.mainSite} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-xs text-foreground-muted transition-colors hover:text-accent">
              core829.net ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
