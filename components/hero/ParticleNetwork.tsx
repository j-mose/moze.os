'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';
import { useTheme } from '@/lib/theme-provider';

type Props = { forceFrozen?: boolean; density?: number };

type Node = { x: number; y: number; vx: number; vy: number };

const CONNECTION_DISTANCE = 140;
const NODE_RADIUS = 1.5;

export function ParticleNetwork({ forceFrozen, density }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const frozen = forceFrozen ?? reduced;
  const { theme } = useTheme();
  const drawOnceRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas || !ctx) return;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 768;
    const count = density ?? (isMobile ? 30 : 60);
    const nodes: Node[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
    }));

    let raf = 0;
    function frame() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const primary =
        getComputedStyle(document.documentElement).getPropertyValue('--primary') || '#76b900';
      ctx.strokeStyle = primary.trim();
      ctx.fillStyle = primary.trim();
      ctx.globalAlpha = 0.35;

      for (const n of nodes) {
        if (!frozen) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, NODE_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 0.12;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < CONNECTION_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      if (!frozen) raf = requestAnimationFrame(frame);
    }
    drawOnceRef.current = frame;
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [frozen, density]);

  useEffect(() => {
    if (frozen) drawOnceRef.current();
  }, [theme, frozen]);

  return (
    <canvas
      ref={ref}
      data-frozen={frozen ? 'true' : 'false'}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
