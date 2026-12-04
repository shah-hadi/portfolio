import { motion, useReducedMotion } from 'motion/react';

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

interface AnimatedTabsProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  size?: 'sm' | 'md';
  surface?: 'canvas' | 'elevated';
}

/**
 * 21st.dev-style sliding pill tablist backed by Motion layout transitions.
 */
export function AnimatedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  size = 'md',
  surface = 'canvas',
}: AnimatedTabsProps<T>) {
  const prefersReducedMotion = useReducedMotion();

  const containerBg = surface === 'elevated' ? 'bg-[var(--bg-elevated)]' : 'bg-[var(--bg-surface)]';
  const pillBg = surface === 'elevated' ? 'bg-[var(--bg-well)]' : 'bg-[var(--bg-elevated)]';
  const btnSize = size === 'sm' ? 'min-h-[30px] px-3 text-xs' : 'min-h-[34px] px-3.5 text-xs';

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap gap-1 rounded-full border border-[var(--border-hairline)] ${containerBg} p-1`}
    >
      {options.map((opt) => {
        const selected = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            className={`relative cursor-pointer rounded-full font-medium transition-colors ${btnSize} ${
              selected
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 460, damping: 34 }
                }
                className={`absolute inset-0 rounded-full border border-[var(--border-strong)] ${pillBg} shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]`}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
