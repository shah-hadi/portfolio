import { type ReactNode, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  beam?: boolean;
  as?: 'div' | 'article' | 'section';
}

export function SpotlightCard({
  children,
  className = '',
  beam = false,
  as: Component = 'div',
}: SpotlightCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <Component
      ref={containerRef as never}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-colors duration-200 hover:border-[var(--border-strong)] ${className}`}
    >
      {beam && <div className="border-beam-ring" aria-hidden="true" />}

      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(223, 185, 110, 0.09), transparent 65%)`,
          }}
        />
      )}

      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
