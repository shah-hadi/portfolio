import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface InteractivePortraitProps {
  src: string;
  alt: string;
  size?: number;
}

export function InteractivePortrait({ src, alt, size = 168 }: InteractivePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean; strength: number }>({
    x: size / 2,
    y: size / 2,
    active: false,
    strength: 0,
  });
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const renderFrame = () => {
    const canvas = canvasRef.current;
    const offscreen = offscreenRef.current;
    if (!canvas || !offscreen) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const p = pointerRef.current;
    const targetStrength = p.active && !prefersReducedMotion ? 1 : 0;
    p.strength += (targetStrength - p.strength) * 0.16;

    const dpr = canvas.width / size || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2 - 2, 0, Math.PI * 2);
    ctx.clip();

    // Subtle warm charcoal underlay so separated scanline seams blend naturally
    ctx.fillStyle = '#11141c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (p.strength < 0.012 || prefersReducedMotion) {
      ctx.drawImage(offscreen, 0, 0);
    } else {
      const px = p.x * dpr;
      const py = p.y * dpr;
      const radius = 58 * dpr;
      const step = Math.max(3, Math.round(4 * dpr));

      // Gentle radial champagne-gold aura behind parted slices
      const glow = ctx.createRadialGradient(px, py, 2 * dpr, px, py, radius * 0.9);
      glow.addColorStop(0, `rgba(233, 218, 172, ${(0.18 * p.strength).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(233, 218, 172, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let sx = 0; sx < offscreen.width; sx += step) {
        const centerX = sx + step / 2;
        const distX = centerX - px;
        const absDistX = Math.abs(distX);

        if (absDistX < radius) {
          const norm = 1 - absDistX / radius;
          // Smooth bell curve peaking directly at cursor column
          const influence = norm * norm * (3 - 2 * norm) * p.strength;
          const signX = distX >= 0 ? 1 : -1;

          // Subtle horizontal wave repulsion + alternating comb offset
          const alt = ((sx / step) & 1) === 0 ? 1 : -1;
          const xOffset = signX * Math.sin(norm * Math.PI) * 5.5 * dpr * p.strength;
          const seam = influence * 1.15 * dpr;
          const drawW = Math.max(1.5, step - seam);

          // Split softly above and below pointer Y without punching a dark hole over the face
          const ySpread = influence * 11 * dpr;
          const combJitter = alt * influence * 3.5 * dpr;
          const splitY = Math.max(0, Math.min(offscreen.height, py));
          const gap = influence * 4 * dpr;

          const topH = Math.max(0, splitY - gap);
          const bottomY = Math.min(offscreen.height, splitY + gap);
          const bottomH = Math.max(0, offscreen.height - bottomY);

          if (topH > 0) {
            ctx.drawImage(
              offscreen,
              sx,
              0,
              step,
              topH,
              sx + xOffset,
              -ySpread + combJitter,
              drawW,
              topH
            );
          }
          if (bottomH > 0) {
            ctx.drawImage(
              offscreen,
              sx,
              bottomY,
              step,
              bottomH,
              sx + xOffset,
              bottomY + ySpread + combJitter,
              drawW,
              bottomH
            );
          }
        } else {
          ctx.drawImage(offscreen, sx, 0, step, offscreen.height, sx, 0, step, offscreen.height);
        }
      }
    }

    ctx.restore();
    return p.active || p.strength > 0.012;
  };

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = src;
    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;

      const offscreen = document.createElement('canvas');
      offscreen.width = size * dpr;
      offscreen.height = size * dpr;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      const scale = Math.max(offscreen.width / img.width, offscreen.height / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (offscreen.width - dw) / 2;
      octx.drawImage(img, dx, 0, dw, dh);

      offscreenRef.current = offscreen;
      setLoaded(true);
      renderFrame();
    };
    return () => {
      cancelled = true;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, size]);

  useEffect(() => {
    if (loaded) {
      renderFrame();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, loaded]);

  const startLoop = () => {
    if (prefersReducedMotion || rafRef.current !== null || !offscreenRef.current) return;
    const tick = () => {
      const keepGoing = renderFrame();
      if (keepGoing) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = window.requestAnimationFrame(tick);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    pointerRef.current.x = e.clientX - rect.left;
    pointerRef.current.y = e.clientY - rect.top;
    pointerRef.current.active = true;
    startLoop();
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    startLoop();
  };

  return (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 rounded-full border border-white/15 bg-[#111319] p-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[var(--highlight-gold)]/50"
    >
      {!loaded && (
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="h-full w-full rounded-full object-cover object-top"
        />
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ width: '100%', height: '100%' }}
        className={`block cursor-pointer rounded-full ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
