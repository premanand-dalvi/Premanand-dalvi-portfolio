import { useEffect, useRef } from 'react';

const SPARKLES = [
  { size: 'w-3.5 h-3.5', pos: 'top-[14%] left-[12%]', duration: '3.6s', delay: '0s' },
  { size: 'w-2.5 h-2.5', pos: 'top-[22%] right-[16%]', duration: '4.4s', delay: '1.1s' },
  { size: 'w-4 h-4', pos: 'top-[46%] right-[7%]', duration: '3.8s', delay: '0.6s' },
  { size: 'w-3 h-3', pos: 'top-[64%] left-[9%]', duration: '4.8s', delay: '1.9s' },
  { size: 'w-2.5 h-2.5', pos: 'top-[80%] right-[24%]', duration: '4.1s', delay: '0.3s' },
  { size: 'w-3.5 h-3.5', pos: 'top-[33%] left-[44%]', duration: '5.1s', delay: '2.4s' },
];

export function ShinyBackdrop({ enabled }: { enabled: boolean }) {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let rafId = 0;
    let latestX = 0;
    let latestY = 0;

    // On-demand rAF only when pointer moves — zero idle CPU/GPU cost
    const handleMove = (e: PointerEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        el.style.transform = `translate3d(${latestX - 240}px, ${latestY - 240}px, 0)`;
        rafId = 0;
      });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Subtle Masked Golden Dot Grid */}
      <div className="shiny-grid absolute inset-0" />

      {/* Dual GPU-Friendly Pure Radial Aurora Layers (full glow look, zero blur convolution stall) */}
      <div
        className="aurora-layer absolute -inset-[12%]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 46% 36% at 84% 12%, rgba(251, 191, 36, 0.36) 0%, rgba(251, 191, 36, 0) 70%), radial-gradient(ellipse 44% 38% at 10% 34%, rgba(249, 115, 22, 0.28) 0%, rgba(249, 115, 22, 0) 70%), radial-gradient(ellipse 48% 36% at 82% 84%, rgba(253, 224, 71, 0.34) 0%, rgba(253, 224, 71, 0) 70%)',
        }}
      />
      <div
        className="aurora-layer absolute -inset-[12%]"
        style={{
          animationDelay: '-9s',
          animationDuration: '22s',
          backgroundImage:
            'radial-gradient(ellipse 42% 32% at 48% 18%, rgba(254, 240, 138, 0.34) 0%, rgba(254, 240, 138, 0) 72%), radial-gradient(ellipse 38% 34% at 24% 78%, rgba(251, 146, 60, 0.26) 0%, rgba(251, 146, 60, 0) 70%), radial-gradient(ellipse 40% 32% at 76% 52%, rgba(253, 186, 116, 0.28) 0%, rgba(253, 186, 116, 0) 72%)',
        }}
      />

      {/* Cursor-Tracking Luminous Spotlight (desktop pointer only) */}
      <div
        ref={glowRef}
        className="hidden md:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,rgba(249,115,22,0.12)_35%,transparent_70%)] transition-transform duration-150 ease-out"
        style={{ transform: 'translate3d(-999px, -999px, 0)' }}
      />

      {/* All 6 Twinkling Diamond Sparkle Glints */}
      {enabled &&
        SPARKLES.map((s, idx) => (
          <span
            key={idx}
            className={`sparkle-star ${s.size} ${s.pos}`}
            style={{
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}
    </div>
  );
}
