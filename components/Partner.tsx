import clsx from "clsx";
import { partner } from "@/lib/content";
import { Section, SectionHead } from "./Section";
import { Reveal, RevealItem } from "./Reveal";

type Logo = (typeof partner.logos)[number];

function LogoItem({ l, hidden }: { l: Logo; hidden?: boolean }) {
  const label = (
    <span className="font-display text-lg whitespace-nowrap tracking-tight text-foreground-muted transition-colors duration-300 group-hover:text-foreground">{l.name}</span>
  );
  const cls = "group flex min-h-11 shrink-0 items-center gap-3 px-8 sm:px-12";
  if (!l.href || !l.src) return <span className={cls}>{label}</span>;
  return (
    <a href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.name} tabIndex={hidden ? -1 : undefined} className={cls}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={l.src}
        alt=""
        width={l.w}
        height={36}
        draggable={false}
        className={clsx("block shrink-0 object-contain opacity-70 transition duration-300 group-hover:opacity-100", l.grayscale && "grayscale group-hover:grayscale-0")}
        style={{ width: l.w, height: 36 }}
      />
      {l.label && label}
    </a>
  );
}

function Row({ reverse, duration }: { reverse?: boolean; duration: string }) {
  const list = reverse ? [...partner.logos].reverse() : partner.logos;
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]">
      <div className={clsx("marquee-track", reverse && "marquee-track-reverse")} style={{ ["--marquee-duration" as string]: duration }}>
        {[false, true].map((hidden) => (
          <div key={String(hidden)} aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
            {list.map((l) => (
              <LogoItem key={l.name} l={l} hidden={hidden} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** "Con chi abbiamo lavorato": due nastri di loghi in direzioni opposte + numeri. */
export default function Partner() {
  return (
    <Section id="partner" tone="surface">
      <SectionHead title={partner.title} />
      <div className="w-screen max-w-none">
        <div className="space-y-3 sm:space-y-5">
          <Row duration="42s" />
          <Row reverse duration="48s" />
        </div>
      </div>
      <Reveal className="grid w-full max-w-5xl grid-cols-3 gap-3 sm:gap-8 xl:max-w-6xl">
        {partner.stats.map((s) => (
          <RevealItem key={s.label} className="border-l border-border pl-3 sm:pl-6">
            <p className="font-display text-3xl font-medium tracking-tight sm:text-5xl xl:text-6xl">
              <span className="tabular-nums">{s.value}</span>
            </p>
            <p className="mt-1.5 text-xs leading-snug text-foreground-muted sm:text-sm xl:text-base">{s.label}</p>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}
