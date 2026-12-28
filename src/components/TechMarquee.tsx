import { MARQUEE_ITEMS } from '../data/portfolio';

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-shell relative w-full overflow-hidden border-y border-white/85 bg-white/45 backdrop-blur-xl py-3.5 select-none"
      aria-label="Core technologies marquee"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white/95 to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white/95 to-transparent z-10"
      />
      <div className="marquee-track items-center gap-8">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-8 font-mono text-xs sm:text-sm font-semibold text-ink-muted whitespace-nowrap"
          >
            <span className={idx % 2 === 0 ? 'text-orange-deep' : 'text-gold-deep'}>{item}</span>
            <span aria-hidden="true" className="text-amber-400">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
