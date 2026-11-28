import { method } from "@/lib/content";
import { Section, SectionHead } from "./Section";
import { Reveal, RevealItem } from "./Reveal";

/** Il Framework CORE nel componente "Come lavoriamo" di core829.net (passi con quadrati rossi). */
export default function Method() {
  return (
    <Section id="metodo" tone="background">
      <SectionHead kicker={method.kicker} title={method.title} />
      <Reveal as="ol" className="relative grid w-full max-w-6xl grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-6 2xl:max-w-7xl">
        <span aria-hidden className="absolute top-[1.15rem] right-0 left-0 hidden h-px bg-border sm:block xl:top-6" />
        {method.steps.map((s) => (
          <RevealItem as="li" key={s.letter} className="relative">
            <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-mono text-sm text-white xl:h-12 xl:w-12 xl:text-base">
              {s.letter}
            </span>
            <p className="mt-4 font-display text-lg leading-tight tracking-tight sm:mt-6 sm:text-2xl sm:leading-8 xl:text-3xl xl:leading-9">{s.title}</p>
            <p className="mt-1 text-sm leading-snug text-foreground-muted">{s.sub}</p>
            <span className="sr-only">{s.body}</span>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
