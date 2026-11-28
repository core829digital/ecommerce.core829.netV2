import { ArrowRight } from "lucide-react";
import { hero, site } from "@/lib/content";
import { LogoSymbol } from "./Logo";
import NeuralNoise from "./NeuralNoise";
import { Reveal, RevealItem } from "./Reveal";

/** Hero della "Versione semplice" di core829.net, declinata per il reparto e-commerce. */
export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink text-on-ink">
      <NeuralNoise />
      <div className="container-core829 relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-[clamp(1rem,3.8svh,3.5rem)] py-24">
        <Reveal className="flex w-full flex-col items-center text-center">
          <RevealItem>
            <p className="mb-6 inline-flex max-w-full items-center gap-2 border border-white/20 bg-white/5 px-4 py-1.5 font-mono text-[11px] leading-relaxed tracking-[0.18em] text-white/80 uppercase backdrop-blur-sm sm:mb-8 sm:text-xs">
              <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {hero.badge}
            </p>
          </RevealItem>

          <RevealItem className="flex items-center justify-center gap-5 sm:gap-10">
            <LogoSymbol title="CORE829" className="h-[clamp(4.5rem,15vmin,10rem)] w-auto text-paper select-none" />
            <span aria-hidden className="h-[clamp(3.5rem,11vmin,7rem)] w-px bg-white/30" />
            {/* reparto: al posto del logo di dipartimento (come "829 Servers" su core829.net) */}
            <span className="font-display text-[clamp(1.9rem,6.4vmin,4.25rem)] leading-none font-medium tracking-[-0.04em] text-paper">
              {hero.department}
            </span>
          </RevealItem>

          <RevealItem>
            <h1 className="mt-7 max-w-[22ch] text-xl leading-tight font-medium tracking-tight text-white sm:mt-10 sm:max-w-3xl sm:text-3xl sm:leading-9">{hero.title}</h1>
          </RevealItem>

          <RevealItem>
            <div className="mt-7 sm:mt-9">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-on-dark">
                {hero.cta}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </div>
          </RevealItem>
        </Reveal>

        <div aria-hidden className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/60">
          <span className="relative block h-9 w-[22px] rounded-full border border-white/40">
            <span className="absolute top-2 left-1/2 h-1.5 w-[3px] -translate-x-1/2 animate-bounce rounded-full bg-white" />
          </span>
        </div>
      </div>
    </section>
  );
}
