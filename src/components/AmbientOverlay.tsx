import { useEffect, useRef } from 'react';

interface AmbientOverlayProps {
  enabled: boolean;
}

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  driftPhase: number;
  alpha: number;
  warm: boolean;
}

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
}

export function AmbientOverlay({ enabled }: AmbientOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const flakes: Flake[] = enabled
      ? Array.from({ length: 48 }, () => ({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: 1.8 + Math.random() * 3.4,
          vy: 0.28 + Math.random() * 0.52,
          vx: (Math.random() - 0.5) * 0.28,
          driftPhase: Math.random() * Math.PI * 2,
          alpha: 0.28 + Math.random() * 0.42,
          warm: Math.random() < 0.2,
        }))
      : [];

    const puffs: Puff[] = [];
    const colors = ['#D93829', '#2F6B3B', '#F4C430', '#FFFFFF'];

    const onPointerDown = (e: PointerEvent) => {
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const speed = 0.8 + Math.random() * 1.4;
        puffs.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          r: 2 + Math.random() * 2,
          alpha: 0.72,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };
    window.addEventListener('pointerdown', onPointerDown);

    let rafId = 0;
    let frame = 0;
    const render = () => {
      frame += 0.012;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(frame + f.driftPhase) * 0.34;
        if (f.y > canvas.height + 10) {
          f.y = -10;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.x < -10) f.x = canvas.width + 10;

        ctx.save();
        ctx.globalAlpha = f.alpha;
        if (f.r > 3.6 && !f.warm) {
          // Delicate hand-drawn 6-point snowflake
          ctx.translate(f.x, f.y);
          ctx.rotate(frame * 0.35 + f.driftPhase);
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 1.4;
          for (let s = 0; s < 3; s++) {
            ctx.beginPath();
            ctx.moveTo(-f.r, 0);
            ctx.lineTo(f.r, 0);
            ctx.stroke();
            ctx.rotate(Math.PI / 3);
          }
          ctx.strokeStyle = 'rgba(26, 25, 23, 0.2)';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.arc(0, 0, f.r * 0.35, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.warm ? '#F4C430' : '#FFFFFF';
          ctx.fill();
          ctx.strokeStyle = f.warm ? 'rgba(201, 138, 28, 0.35)' : 'rgba(130, 152, 170, 0.32)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
        ctx.restore();
      }

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.alpha -= 0.025;
        if (p.alpha <= 0.02) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.strokeStyle = '#1A1917';
        ctx.lineWidth = 0.6;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
