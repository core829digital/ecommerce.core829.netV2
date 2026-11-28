import { problem } from "@/lib/content";
import { Section, SectionHead } from "./Section";
import { Reveal, RevealItem } from "./Reveal";

export default function Problem() {
  return (
    <Section id="problema" tone="background">
      <SectionHead kicker={problem.kicker} title={problem.title} />
      <Reveal as="ul" className="grid w-full max-w-6xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5 2xl:max-w-7xl">
        {problem.items.map((p, i) => (
          <RevealItem as="li" key={p.title} className="card-lift border border-border bg-background p-5 sm:p-8 xl:p-12">
            <span className="font-mono text-sm tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-3 font-display text-lg leading-snug tracking-tight sm:mt-6 sm:text-2xl sm:leading-8 xl:mt-10 xl:text-3xl xl:leading-9">{p.title}</p>
            <span className="sr-only">{p.body}</span>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
