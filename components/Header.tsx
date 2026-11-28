"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LogIn, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { nav, site } from "@/lib/content";
import { LogoSymbol } from "./Logo";

const link =
  "flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground-muted transition-colors duration-300 hover:text-accent";
const navBtn = "btn h-11 whitespace-nowrap px-4 font-mono text-[10px] uppercase tracking-[0.08em] 2xl:px-5";

/**
 * Header di core829.net: pillola centrata (.glass-bar), simbolo, link mono,
 * Area clienti / Prenota / Contatta le vendite. Variante scura sopra la hero.
 */
export default function Header() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const hero = document.getElementById("top");
      setDark(!!hero && hero.getBoundingClientRect().bottom > 44);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        {...(dark && !open ? { "data-dark": "" } : {})}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] text-foreground sm:px-6"
      >
        <div className="glass-bar relative flex h-14 w-full items-center justify-between gap-1 rounded-full pr-1.5 pl-4 xl:w-auto xl:justify-start xl:pl-3">
          <a href="#top" aria-label="CORE829 E-commerce" className="flex min-h-11 min-w-11 shrink-0 items-center justify-center px-2 text-foreground xl:px-4">
            <LogoSymbol className="h-7 w-auto" />
          </a>

          <nav aria-label="Principale" className="hidden items-center xl:flex">
            {nav.links.map((n) => (
              <a key={n.href} href={n.href} className={link}>
                {n.featured && <span aria-hidden className="h-1.5 w-1.5 shrink-0 bg-foreground" />}
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <div className="hidden items-center gap-1 pl-1 xl:flex">
              <a href={site.portal} className={clsx(navBtn, "btn-ghost !px-3 2xl:!px-5")}>
                <LogIn aria-hidden className="h-3.5 w-3.5" />
                <span className="sr-only 2xl:not-sr-only">{nav.portal}</span>
              </a>
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className={clsx(navBtn, "btn-secondary")}>
                {nav.booking}
              </a>
              <a href={`mailto:${site.salesEmail}`} className={clsx(navBtn, "btn-primary")}>
                {nav.sales}
              </a>
            </div>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label="Menu"
              className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground/5 hover:text-accent active:bg-foreground/10 xl:hidden"
            >
              {open ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile come su core829.net: pannello chiaro a tutto schermo, voci grandi con filetti */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            className="fixed inset-0 z-40 overflow-y-auto bg-background px-[clamp(1.25rem,0.5rem+3.6vw,7rem)] pt-28 pb-10 xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {nav.links.map((n) => (
                <li key={n.href} className="border-b border-border">
                  <a href={n.href} onClick={() => setOpen(false)} className="flex min-h-[72px] items-center text-[2rem] tracking-[-0.02em] text-foreground transition-colors hover:text-accent">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn btn-secondary h-12">
                {nav.booking}
              </a>
              <a href={`mailto:${site.salesEmail}`} className="btn btn-primary h-12">
                {nav.sales}
              </a>
              <a href={site.portal} className="btn btn-ghost h-12">
                <LogIn aria-hidden className="h-4 w-4" />
                {nav.portal}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
