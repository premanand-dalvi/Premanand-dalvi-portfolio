import React, { useEffect, useRef } from 'react';

interface FrostGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: 'div' | 'article';
  tilt?: boolean;
}

export function FrostGlassCard({
  children,
  className = '',
  as = 'div',
  tilt = true,
  onMouseMove,
  onMouseLeave,
  ...rest
}: FrostGlassCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const px = clientX - rect.left;
          const py = clientY - rect.top;
          el.style.setProperty('--mx', `${px.toFixed(0)}px`);
          el.style.setProperty('--my', `${py.toFixed(0)}px`);
          if (tilt) {
            const x = px / rect.width - 0.5;
            const y = py / rect.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg) translate3d(0, -5px, 0)`;
          }
          rafRef.current = 0;
        });
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (tilt && ref.current) {
      ref.current.style.transform = '';
    }
    onMouseLeave?.(e);
  };

  if (as === 'article') {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`frost-glass ${className}`}
        {...rest}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`frost-glass ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
