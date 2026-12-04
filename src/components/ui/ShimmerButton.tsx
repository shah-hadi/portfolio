import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ShimmerButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  size?: 'sm' | 'md';
  fullWidth?: boolean;
  className?: string;
}

/**
 * 21st.dev-style primary shimmer button with a spinning conic edge highlight
 * and diagonal specular sweep over a crisp high-contrast surface.
 */
export function ShimmerButton({
  children,
  href,
  onClick,
  type = 'button',
  disabled = false,
  size = 'md',
  fullWidth = false,
  className = '',
}: ShimmerButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const heightClass = size === 'sm' ? 'min-h-[38px] px-4 text-xs' : 'min-h-[44px] px-5 text-sm';
  const widthClass = fullWidth ? 'w-full' : '';

  const content = (
    <>
      {!prefersReducedMotion && (
        <span
          aria-hidden="true"
          className="shimmer-btn-gleam pointer-events-none absolute inset-0 -translate-x-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  const sharedClass = `group/shimmer relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-[var(--cta-bg)] font-semibold text-[var(--cta-ink)] shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_10px_28px_-10px_rgba(45,212,191,0.45)] ring-1 ring-white/25 transition-[background-color,box-shadow] duration-200 hover:bg-[var(--cta-hover)] hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_14px_34px_-8px_rgba(45,212,191,0.55)] disabled:cursor-not-allowed disabled:opacity-65 ${heightClass} ${widthClass} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        className={sharedClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileTap={prefersReducedMotion || disabled ? undefined : { scale: 0.96 }}
      className={sharedClass}
    >
      {content}
    </motion.button>
  );
}
