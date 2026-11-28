import { ArrowUpRight } from "lucide-react";
import { clients } from "@/lib/content";
import { Section, SectionHead } from "./Section";
import { Reveal, RevealItem } from "./Reveal";

/**
 * "Progetti reali": griglia di core829.net. Per restare semplice ogni card apre
 * direttamente il sito del cliente (o la sua scheda su core829.net se non è pubblico).
 */
export default function Clients() {
  return (
    <Section id="clienti" tone="surface">
      <SectionHead kicker={clients.kicker} title={clients.title} />
      <Reveal as="ul" className="grid w-full max-w-6xl grid-cols-4 gap-1.5 sm:grid-cols-5 sm:gap-3 lg:gap-4">
        {clients.items.map((c) => (
          <RevealItem as="li" key={c.name}>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.name} (si apre in una nuova scheda)`}
              className="card-lift group block w-full overflow-hidden border border-border bg-background text-left"
            >
              <span className="relative block aspect-[2/1] overflow-hidden bg-surface lg:aspect-[5/2]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.thumb} alt="" loading="lazy" draggable={false} className="h-full w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                {c.ecommerce && (
                  <span className="absolute top-2 left-2 hidden rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-ink uppercase sm:inline-block">
                    E-commerce
                  </span>
                )}
              </span>
              <span className="flex items-center justify-between gap-2 p-2 sm:p-3 lg:p-3.5">
                <span className="min-w-0">
                  <span className="line-clamp-2 block font-display text-[0.72rem] leading-tight tracking-tight sm:truncate sm:text-base sm:leading-6">{c.name}</span>
                  <span className="mt-0.5 hidden truncate font-mono text-[11px] tracking-[0.16em] text-foreground-muted uppercase sm:block">{c.domain}</span>
                </span>
                <ArrowUpRight aria-hidden className="hidden h-4 w-4 shrink-0 text-foreground-muted transition-colors group-hover:text-accent sm:block" />
              </span>
            </a>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
