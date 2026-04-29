'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

export type PointCloudVariant =
  | 'sphere'           // skills page — wants to be a polyhedron
  | 'scattered'        // about/me
  | 'horizontal-drift' // about/story
  | 'cluster'          // projects/*
  | 'mirror'           // contact
  | 'pulse';           // now

type Props = {
  variant: PointCloudVariant;
  className?: string;
};

type Point = { x: number; y: number; z: number; vx: number; vy: number; vz: number };

const VARIANT_COUNT: Record<PointCloudVariant, number> = {
  sphere: 80,
  scattered: 40,
  'horizontal-drift': 50,
  cluster: 30,
  mirror: 60,
  pulse: 40,
};

function initPoints(variant: PointCloudVariant, w: number, h: number): Point[] {
  const n = VARIANT_COUNT[variant];
  const cx = w / 2, cy = h / 2;
  const points: Point[] = [];
  if (variant === 'sphere') {
    const radius = Math.min(w, h) * 0.32;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({
        x: cx + radius * Math.sin(phi) * Math.cos(theta),
        y: cy + radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: (Math.random() - 0.5) * 0.2,
      });
    }
  } else if (variant === 'horizontal-drift') {
    for (let i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w,
        y: cy + (Math.random() - 0.5) * h * 0.4,
        z: 0,
        vx: 0.3 + Math.random() * 0.3,
        vy: (Math.random() - 0.5) * 0.1,
        vz: 0,
      });
    }
  } else if (variant === 'mirror') {
    for (let i = 0; i < n; i++) {
      const left = i < n / 2;
      points.push({
        x: (left ? cx * 0.6 : cx * 1.4) + (Math.random() - 0.5) * cx * 0.4,
        y: cy + (Math.random() - 0.5) * h * 0.4,
        z: 0,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: 0,
      });
    }
  } else if (variant === 'cluster') {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * Math.min(w, h) * 0.18;
      points.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        z: 0,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        vz: 0,
      });
    }
  } else {
    // scattered + pulse share base layout
    for (let i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        vz: 0,
      });
    }
  }
  return points;
}

export function PointCloud({ variant, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let points: Point[] = [];
    let primary = '#76b900';
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      if (!canvas) return;
      const { clientWidth: w, clientHeight: h } = canvas;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx!.scale(dpr, dpr);
      points = initPoints(variant, w, h);
    }

    function readPrimary() {
      const root = document.documentElement;
      primary = getComputedStyle(root).getPropertyValue('--primary').trim() || '#76b900';
    }

    function frame(time: number) {
      if (!canvas) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx!.clearRect(0, 0, w, h);

      // Draw lines first (behind points)
      ctx!.strokeStyle = primary;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const d = Math.hypot(dx, dy);
          if (d < 90) {
            const phase = Math.sin(time * 0.0004 + (i + j) * 0.7);
            const lineAlpha = (1 - d / 90) * 0.18 * (0.6 + 0.4 * phase);
            if (lineAlpha > 0.005) {
              ctx!.globalAlpha = lineAlpha;
              ctx!.beginPath();
              ctx!.moveTo(points[i].x, points[i].y);
              ctx!.lineTo(points[j].x, points[j].y);
              ctx!.stroke();
            }
          }
        }
      }

      // Draw points
      ctx!.fillStyle = primary;
      ctx!.globalAlpha = 0.7;
      for (const p of points) {
        let scale = 1;
        if (variant === 'pulse') scale = 1 + 0.5 * Math.sin(time * 0.001);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 1.3 * scale, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Step physics (skip if reduced motion)
      if (!reduced) {
        for (const p of points) {
          p.x += p.vx;
          p.y += p.vy;
          if (variant === 'sphere') {
            const cx = w / 2, cy = h / 2;
            const radius = Math.min(w, h) * 0.32;
            const dx = p.x - cx, dy = p.y - cy;
            const dist = Math.hypot(dx, dy);
            if (dist > radius) {
              p.x = cx + dx / dist * radius;
              p.y = cy + dy / dist * radius;
              p.vx *= -0.6;
              p.vy *= -0.6;
            }
          } else {
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;
          }
        }
        if (variant === 'horizontal-drift') {
          for (const p of points) if (p.x > w + 5) p.x = -5;
        }
      }

      raf = requestAnimationFrame(frame);
    }

    resize();
    readPrimary();
    raf = requestAnimationFrame(frame);

    const obs = new ResizeObserver(resize);
    obs.observe(canvas);
    const themeObs = new MutationObserver(readPrimary);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    return () => {
      cancelAnimationFrame(raf);
      obs.disconnect();
      themeObs.disconnect();
    };
  }, [variant, reduced]);

  return (
    <canvas
      ref={ref}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
    />
  );
}
