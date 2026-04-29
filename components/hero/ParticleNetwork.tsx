'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

type Props = { forceFrozen?: boolean; density?: number };

type Node = { x: number; y: number; vx: number; vy: number };

export function ParticleNetwork({ forceFrozen, density }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const frozen = forceFrozen ?? reduced;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas) return;
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
    }
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 768;
    const count = density ?? (isMobile ? 30 : 60);
    const nodes: Node[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.15 * dpr,
      vy: (Math.random() - 0.5) * 0.15 * dpr,
    }));

    let raf = 0;
    function frame() {
      const c = canvas;
      const cc = ctx;
      if (!c || !cc) return;
      cc.clearRect(0, 0, c.width, c.height);
      const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary') || '#76b900';
      cc.strokeStyle = primary.trim();
      cc.fillStyle = primary.trim();
      cc.globalAlpha = 0.35;

      for (const n of nodes) {
        if (!frozen) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > c.width) n.vx *= -1;
          if (n.y < 0 || n.y > c.height) n.vy *= -1;
        }
        cc.beginPath();
        cc.arc(n.x, n.y, 1.5 * dpr, 0, Math.PI * 2);
        cc.fill();
      }
      cc.globalAlpha = 0.12;
      const max = 140 * dpr;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < max) {
            cc.beginPath();
            cc.moveTo(a.x, a.y);
            cc.lineTo(b.x, b.y);
            cc.stroke();
          }
        }
      }
      if (!frozen) raf = requestAnimationFrame(frame);
    }
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [frozen, density]);

  return (
    <canvas
      ref={ref}
      data-frozen={frozen ? 'true' : 'false'}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
