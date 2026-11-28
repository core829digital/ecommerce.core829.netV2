"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { faq } from "@/lib/content";
import { Section, SectionHead } from "./Section";

/** FAQ come su core829.net: titolo a sinistra su desktop, fisarmonica numerata a destra. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="faq" tone="background" inner="lg:flex-row lg:items-center lg:gap-20">
      <div className="lg:w-[34%] lg:shrink-0">
        <SectionHead kicker={faq.kicker} title={faq.title} align="left-lg" />
      </div>
      <div className="w-full max-w-3xl">
        {faq.items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={it.q} className="border-b border-border">
              <button
                type="button"
                id={`faq-button-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-11 w-full items-center justify-between gap-6 py-[clamp(0.8rem,2.6svh,1.5rem)] text-left"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs tracking-widest text-accent uppercase">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg font-medium tracking-tight text-foreground">{it.q}</span>
                </span>
                <Plus aria-hidden className={clsx("h-5 w-5 shrink-0 text-foreground transition-transform duration-300", isOpen && "rotate-45")} />
              </button>
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                aria-hidden={!isOpen}
                className={clsx("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
              >
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-5 pl-9 text-foreground-muted">{it.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
