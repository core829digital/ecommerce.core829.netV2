/**
 * Logo ufficiale CORE829 (simbolo da core829.net/brand/symbol-*.svg).
 * Inline, con fill = currentColor, così segue il colore del contesto.
 */
const SYMBOL_PATHS = [
  "M464.805 29.531A331 346 0 1 0 629.059 195.526A14 14 0 0 0 609.015 189.485A166 180 0 0 0 525 346A194 208 0 1 1 377.278 144.005A14 14 0 0 0 392.621 138.032A359 374 0 0 1 467.853 53.027A14 14 0 0 0 464.805 29.531Z",
  "M557.195 662.469A331 346 0 1 0 392.941 496.474A14 14 0 0 0 412.985 502.515A166 180 0 0 0 497 346A194 208 0 1 1 644.722 547.995A14 14 0 0 0 629.379 553.968A359 374 0 0 1 554.147 638.973A14 14 0 0 0 557.195 662.469Z",
];

export function LogoSymbol({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 1022 692" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {SYMBOL_PATHS.map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

/** Icona app: quadrato Racing Red con simbolo Ink (da /brand/app-icon.svg). */
export function AppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1080 1080" className={className} role="img" aria-label="CORE829">
      <rect width="1080" height="1080" fill="#FF2743" />
      <g transform="translate(223.18 325.48) scale(0.62)">
        {SYMBOL_PATHS.map((d) => (
          <path key={d} d={d} fill="#141416" />
        ))}
      </g>
    </svg>
  );
}

export default LogoSymbol;
