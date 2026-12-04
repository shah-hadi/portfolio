import { useCallback, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&*+=';

interface ScrambleTextProps {
  phrases: string[];
  className?: string;
}

export function ScrambleText({ phrases, className = '' }: ScrambleTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayText, setDisplayText] = useState(phrases[0]);

  const scrambleTo = useCallback(
    (target: string) => {
      if (prefersReducedMotion) {
        setDisplayText(target);
        return () => {};
      }

      let frame = 0;
      const totalFrames = Math.max(18, target.length);
      let rafId = 0;

      const tick = () => {
        frame += 0.65;
        const resolvedCount = Math.floor((frame / totalFrames) * target.length);
        const next = target
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < resolvedCount) return ch;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('');

        setDisplayText(next);

        if (resolvedCount < target.length) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplayText(target);
        }
      };

      rafId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(rafId);
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const cancelScramble = scrambleTo(phrases[phraseIdx]);
    return cancelScramble;
  }, [phraseIdx, phrases, scrambleTo]);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length <= 1) return;
    const interval = window.setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }, 4600);
    return () => window.clearInterval(interval);
  }, [phrases.length, prefersReducedMotion]);

  const words = displayText.split(' ');

  return (
    <span
      onClick={() => scrambleTo(phrases[phraseIdx])}
      title="Click to replay scramble"
      className={`inline-block cursor-pointer ${className}`}
    >
      {words.map((word, wIdx) => (
        <span key={`${wIdx}-${word.length}`} className="inline-block whitespace-nowrap">
          {word.split('').map((char, cIdx) => (
            <span key={cIdx} className="inline-block">
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
