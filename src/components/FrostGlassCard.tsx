import React, { useRef } from 'react';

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      ref.current.style.setProperty('--mx', `${px.toFixed(1)}px`);
      ref.current.style.setProperty('--my', `${py.toFixed(1)}px`);
      if (tilt) {
        const x = px / rect.width - 0.5;
        const y = py / rect.height - 0.5;
        ref.current.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-6px)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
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
