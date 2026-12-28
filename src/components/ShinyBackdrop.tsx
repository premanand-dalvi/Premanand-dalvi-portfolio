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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let curX = targetX;
    let curY = targetY;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      el.style.transform = `translate3d(${(curX - 240).toFixed(1)}px, ${(curY - 240).toFixed(1)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Subtle Masked Golden Dot Grid */}
      <div className="shiny-grid absolute inset-0" />

      {/* Diagonal Aurora Light Beams */}
      <div className="aurora-beam absolute -top-[20%] left-[12%] w-[60vw] h-[55vh] rounded-full bg-gradient-to-r from-amber-200/45 via-orange-200/35 to-yellow-100/40 blur-3xl" />
      <div
        className="aurora-beam absolute top-[35%] -right-[10%] w-[55vw] h-[50vh] rounded-full bg-gradient-to-l from-orange-300/35 via-amber-200/35 to-transparent blur-3xl"
        style={{ animationDelay: '-6s' }}
      />

      {/* Animated Golden-Orange Orbs */}
      <div className="orb-a absolute -top-24 right-[8%] w-96 h-96 rounded-full bg-amber-300/40 blur-3xl" />
      <div className="orb-b absolute top-[38%] -left-24 w-[28rem] h-[28rem] rounded-full bg-orange-300/35 blur-3xl" />
      <div className="orb-a absolute bottom-[6%] right-[14%] w-96 h-96 rounded-full bg-yellow-300/40 blur-3xl" />
      <div
        className="orb-b absolute bottom-[22%] left-[22%] w-72 h-72 rounded-full bg-amber-200/35 blur-3xl"
        style={{ animationDelay: '-4s' }}
      />

      {/* Cursor-Tracking Luminous Spotlight */}
      <div
        ref={glowRef}
        className="hidden md:block absolute top-0 left-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.22)_0%,rgba(249,115,22,0.12)_35%,transparent_70%)] will-change-transform"
      />

      {/* Floating Diamond Sparkle Glints */}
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
