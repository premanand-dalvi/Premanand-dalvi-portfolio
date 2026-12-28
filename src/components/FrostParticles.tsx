const FLAKES = [
  { size: 'w-2 h-2', left: 'left-[6%]', duration: '9s', delay: '0s' },
  { size: 'w-1.5 h-1.5', left: 'left-[18%]', duration: '12s', delay: '2s' },
  { size: 'w-2.5 h-2.5', left: 'left-[31%]', duration: '10s', delay: '1s' },
  { size: 'w-1.5 h-1.5', left: 'left-[46%]', duration: '13s', delay: '3.5s' },
  { size: 'w-2 h-2', left: 'left-[62%]', duration: '9.5s', delay: '0.5s' },
  { size: 'w-2.5 h-2.5', left: 'left-[77%]', duration: '11.5s', delay: '2.5s' },
  { size: 'w-1.5 h-1.5', left: 'left-[91%]', duration: '10.5s', delay: '1.5s' },
];

export function FrostParticles({ enabled }: { enabled: boolean }) {
  if (!enabled) return null;

  return (
    <div id="frost-layer" aria-hidden="true">
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`frost-flake ${flake.size} ${flake.left}`}
          style={{
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        />
      ))}
    </div>
  );
}
