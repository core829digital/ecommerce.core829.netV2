import { ArrowRight } from "lucide-react";
import { contact, site } from "@/lib/content";
import ContactForm from "./ContactForm";
import { Reveal, RevealItem } from "./Reveal";

/**
 * Contatti: CTA della home di core829.net ("Hai un progetto in mente?") con
 * l'impaginazione della pagina /contatti (testo a sinistra, modulo a destra).
 */
export default function Contact() {
  return (
    <section id="contatti" className="relative overflow-hidden bg-surface">
      <div className="container-core829 grid gap-12 py-24 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-16 lg:py-32">
        <Reveal className="lg:sticky lg:top-28">
          <RevealItem>
            <p className="kicker flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-accent" />
              {contact.kicker}
            </p>
          </RevealItem>
          <RevealItem>
            <h2 className="mt-4 text-display-sm lg:text-[clamp(2.25rem,1rem+3vw,4rem)]">{contact.title}</h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-5 max-w-md text-base leading-relaxed text-foreground-muted">{contact.sub}</p>
          </RevealItem>
          <RevealItem>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                {contact.primary}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <a href={contact.secondaryHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                {contact.secondary}
              </a>
            </div>
          </RevealItem>
          <RevealItem>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-foreground-muted">
              {contact.clientNote}{" "}
              <a href={`mailto:${site.projectsEmail}`} className="font-medium text-foreground underline decoration-accent/50 underline-offset-4 transition-colors hover:text-accent">
                {site.projectsEmail}
              </a>
            </p>
          </RevealItem>
        </Reveal>

        <Reveal>
          <RevealItem className="rounded-3xl border border-border bg-background p-6 shadow-soft sm:p-8 lg:p-10">
            <ContactForm />
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
