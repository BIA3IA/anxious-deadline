import { useEffect, useRef } from 'react';
import type { Phase } from '../deadlineConfig';
import { usePageVisible } from '../hooks';

type Props = { pointer: { x: number; y: number }; phase: Phase; reduced: boolean };
type Particle = { x: number; y: number; s: number; v: number; a: number; h: number };
export function Atmosphere({ pointer, phase, reduced }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef(pointer);
  pointerRef.current = pointer;
  const visible = usePageVisible();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const small = innerWidth < 700;
    const n = reduced ? 12 : small ? 34 : 76;
    const particles: Particle[] = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      s: Math.random() * 2 + 0.4,
      v: Math.random() * 0.00022 + 0.00008,
      a: Math.random() * 0.48 + 0.08,
      h: Math.random() * 60 + 260,
    }));
    let frame = 0,
      raf = 0,
      w = innerWidth,
      h = innerHeight;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const render = () => {
      const urgency =
        phase === 'final' ? 1 : phase === 'critical' ? 0.72 : phase === 'imminent' ? 0.48 : 0.25;
      ctx.clearRect(0, 0, w, h);
      const fog = ctx.createRadialGradient(
        pointerRef.current.x * w,
        pointerRef.current.y * h,
        0,
        w * 0.5,
        h * 0.53,
        w * 0.72,
      );
      fog.addColorStop(0, `rgba(91,25,134,${0.15 + urgency * 0.15})`);
      fog.addColorStop(0.45, 'rgba(29,7,48,.12)');
      fog.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);
      for (const p of particles) {
        p.y -= p.v * (1 + urgency * 2);
        p.x += Math.sin(frame * 0.002 + p.y * 12) * 0.00018;
        if (p.y < -0.03) {
          p.y = 1.03;
          p.x = Math.random();
        }
        const x = p.x * w,
          y = p.y * h;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.h},80%,75%,${p.a * (0.55 + urgency)})`;
        ctx.shadowBlur = 7;
        ctx.shadowColor = '#a64dff';
        ctx.arc(x, y, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (!reduced) {
        ctx.globalAlpha = 0.028;
        ctx.strokeStyle = '#b84cff';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#b84cff';
        for (let i = 0; i < 3; i++) {
          const y = (Math.sin(frame * 0.003 + i) * 0.5 + 0.5) * h;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.bezierCurveTo(w * 0.3, y - 80, w * 0.7, y + 100, w, y);
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
      frame++;
      if (visible) raf = requestAnimationFrame(render);
    };
    render();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [phase, reduced, visible]);
  return <canvas ref={ref} className="atmosphere" />;
}
