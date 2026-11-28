import { ArrowUpRight, Camera, Clapperboard, Compass, Megaphone, PenTool, ShoppingCart, TrendingUp, type LucideIcon } from "lucide-react";
import { solution } from "@/lib/content";
import { Section, SectionHead } from "./Section";
import { Reveal, RevealItem } from "./Reveal";

const ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  "pen-tool": PenTool,
  "shopping-cart": ShoppingCart,
  camera: Camera,
  clapperboard: Clapperboard,
  "trending-up": TrendingUp,
  megaphone: Megaphone,
};

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** "La soluzione": griglia di servizi come su core829.net, con la card scura finale. */
export default function Solution() {
  return (
    <Section id="soluzione" tone="surface">
      <SectionHead kicker={solution.kicker} title={solution.title} />
      <Reveal as="ul" className="grid w-full max-w-6xl grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 2xl:max-w-7xl">
        {solution.items.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <RevealItem as="li" key={s.title} className="min-h-0">
              <a
                href={s.href}
                {...ext(s.href)}
                className="card-lift group flex h-full items-center gap-3 border border-border bg-background p-3 sm:flex-col sm:items-start sm:gap-5 sm:p-6 xl:gap-8 xl:p-8"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-foreground text-background transition-colors duration-300 group-hover:bg-accent sm:h-11 sm:w-11 xl:h-14 xl:w-14">
                  <Icon aria-hidden className="h-4 w-4 xl:h-5 xl:w-5" />
                </span>
                <span className="font-display text-[0.8rem] leading-snug tracking-tight sm:text-base sm:leading-6 xl:text-xl xl:leading-7">{s.title}</span>
                <span className="sr-only">{s.body}</span>
              </a>
            </RevealItem>
          );
        })}
        <RevealItem as="li">
          <a
            href={solution.cta.href}
            className="card-lift group flex h-full items-center justify-between gap-3 border border-foreground bg-foreground p-3 text-background sm:flex-col sm:items-start sm:justify-between sm:p-6 xl:p-8"
          >
            <span className="font-display text-[0.8rem] leading-snug tracking-tight sm:text-base sm:leading-6 xl:text-xl xl:leading-7">{solution.cta.title}</span>
            <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0" />
          </a>
        </RevealItem>
      </Reveal>
    </Section>
  );
}
