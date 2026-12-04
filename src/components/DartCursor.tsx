import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface DartCursorProps {
  enabled: boolean;
}

export function DartCursor({ enabled }: DartCursorProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 600, damping: 36, mass: 0.35 });
  const springY = useSpring(cursorY, { stiffness: 600, damping: 36, mass: 0.35 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enabled || !isFinePointer || prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX + 12);
      cursorY.set(e.clientY + 12);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, textarea, [role="button"]'));
      setHoveringInteractive(interactive);
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY, enabled, isFinePointer, prefersReducedMotion]);

  if (!enabled || !isFinePointer || prefersReducedMotion || !visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        scale: hoveringInteractive ? 1.18 : 1,
        opacity: visible ? 0.92 : 0,
      }}
      transition={{ duration: 0.14 }}
      className="pointer-events-none fixed left-0 top-0 z-50"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className="drop-shadow-[0_2px_8px_rgba(45,212,191,0.35)]"
      >
        <path
          d="M4 4L20 11.2L12.6 13.4L10.4 20.8L4 4Z"
          fill="rgba(13, 14, 18, 0.72)"
          stroke={hoveringInteractive ? '#E9DAAC' : '#FAFAFA'}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}
