"use client";

import { motion, type Variants } from "framer-motion";
import type { ComponentProps, ReactNode } from "react";

/**
 * Comparsa allo scroll come su core829.net: opacità 0 → 1 e salita di 40px,
 * 0,9 s con curva "power3.out", 0,08 s tra un elemento e l'altro, una sola volta,
 * quando il blocco entra all'80% del viewport.
 */
const EASE = [0.215, 0.61, 0.355, 1] as const;

const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -20% 0px" } } as const;

/** Contenitore: fa comparire in sequenza i suoi <RevealItem>. */
export function Reveal({ as = "div", children, ...rest }: { as?: "div" | "ul" | "ol"; children: ReactNode } & ComponentProps<"div">) {
  const M = motion[as] as typeof motion.div;
  return (
    <M variants={group} {...inView} {...(rest as object)}>
      {children}
    </M>
  );
}

/** Elemento che compare (div o li). */
export function RevealItem({ as = "div", children, ...rest }: { as?: "div" | "li"; children: ReactNode } & ComponentProps<"div">) {
  const M = motion[as] as typeof motion.div;
  return (
    <M variants={item} {...(rest as object)}>
      {children}
    </M>
  );
}
