import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal, RevealItem } from "./Reveal";

/**
 * Guscio di sezione della "Versione semplice" di core829.net:
 * altezza minima di uno schermo, contenuto centrato, sfondo alternato.
 */
export function Section({ id, tone, children, className, inner }: { id: string; tone: "background" | "surface"; children: ReactNode; className?: string; inner?: string }) {
  return (
    <section
      id={id}
      className={clsx(
        "relative flex min-h-[100svh] scroll-mt-0 flex-col items-center justify-center overflow-hidden",
        tone === "surface" ? "bg-surface" : "bg-background",
        className,
      )}
    >
      <div className={clsx("container-core829 relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-[clamp(1rem,3.8svh,3.5rem)] py-24", inner)}>
        {children}
      </div>
    </section>
  );
}

/** Kicker con filetti rossi + titolo di sezione, centrati. */
export function SectionHead({ kicker, title, align = "center", titleClass }: { kicker?: string; title: string; align?: "center" | "left-lg"; titleClass?: string }) {
  return (
    <Reveal className={clsx("max-w-4xl text-center", align === "left-lg" && "lg:text-left")}>
      {kicker && (
        <RevealItem>
          <p className={clsx("kicker mb-3 flex items-center justify-center gap-3 sm:mb-4", align === "left-lg" && "lg:justify-start")}>
            <span aria-hidden className="h-px w-6 bg-accent sm:w-8" />
            {kicker}
            <span aria-hidden className={clsx("h-px w-6 bg-accent sm:w-8", align === "left-lg" && "lg:hidden")} />
          </p>
        </RevealItem>
      )}
      <RevealItem>
        <h2 className={titleClass ?? "text-section-title"}>{title}</h2>
      </RevealItem>
    </Reveal>
  );
}
