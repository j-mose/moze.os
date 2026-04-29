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
  sphere: 120,
  scattered: 150,
  'horizontal-drift': 80,
  cluster: 55,
  mirror: 90,
  pulse: 120,
};

// Distance threshold for drawing a connecting line between two points (px after projection).
const LINE_DIST = 170;
// Camera focal length used for the 2D perspective projection. Higher = flatter.
const FOCAL = 700;
// Constant z-offset applied to every point at projection time. Positive values
// push the whole cloud away from the camera so it sits clearly behind UI text
// and never feels like it's reaching out of the screen.
const Z_BASE = 360;
// Cap on per-point scale so even the nearest point can't grow large enough to
// dominate the canvas. Range below: ~0.45 (far) → 1.05 (near).
const MAX_SCALE = 1.05;

function initPoints(variant: PointCloudVariant, w: number, h: number): Point[] {
  const n = VARIANT_COUNT[variant];
  const cx = w / 2, cy = h / 2;
  const points: Point[] = [];
  if (variant === 'sphere') {
    // Hollow sphere of stars: points distributed on a 3D shell.
    const radius = Math.min(w, h) * 0.34;
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - 2 * (i + 0.5) / n);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      points.push({
        x: cx + radius * Math.sin(phi) * Math.cos(theta),
        y: cy + radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        vz: (Math.random() - 0.5) * 0.15,
      });
    }
  } else if (variant === 'horizontal-drift') {
    // Stars streaming sideways through a 3D band.
    for (let i = 0; i < n; i++) {
      points.push({
        x: Math.random() * w * 1.2 - w * 0.1,
        y: cy + (Math.random() - 0.5) * h * 0.6,
        z: (Math.random() - 0.5) * 500,
        vx: 0.3 + Math.random() * 0.3,
        vy: (Math.random() - 0.5) * 0.1,
        vz: 0,
      });
    }
  } else if (variant === 'mirror') {
    // Two echoing 3D clusters left and right.
    for (let i = 0; i < n; i++) {
      const left = i < n / 2;
      points.push({
        x: (left ? cx * 0.6 : cx * 1.4) + (Math.random() - 0.5) * cx * 0.5,
        y: cy + (Math.random() - 0.5) * h * 0.6,
        z: (Math.random() - 0.5) * 480,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        vz: 0,
      });
    }
  } else if (variant === 'cluster') {
    // 3D ball-ish cluster around the screen center.
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * Math.min(w, h) * 0.28;
      points.push({
        x: cx + Math.cos(a) * r,
        y: cy + Math.sin(a) * r,
        z: (Math.random() - 0.5) * 520,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        vz: 0,
      });
    }
  } else {
    // scattered + pulse: stars in space, distributed throughout a 3D volume
    // wider than the viewport so rotation reveals more depth.
    for (let i = 0; i < n; i++) {
      points.push({
        x: cx + (Math.random() - 0.5) * w * 1.4,
        y: cy + (Math.random() - 0.5) * h * 1.4,
        z: (Math.random() - 0.5) * 700,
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

      // Slow continuous y-axis rotation gives the cloud a 3D parallax feel.
      const rot = time * 0.00018;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const cx = w / 2;

      // Project each point through a y-rotation + 1-point perspective.
      // Z_BASE pushes the whole cloud away from the camera so it sits
      // clearly behind the UI; MAX_SCALE caps the closest-point size.
      const proj = points.map((p) => {
        const px = p.x - cx;
        const rx = px * cosR - p.z * sinR;
        const rz = px * sinR + p.z * cosR + Z_BASE;
        const denom = Math.max(FOCAL + rz, FOCAL * 0.1);
        const scale = Math.min(FOCAL / denom, MAX_SCALE);
        return {
          x: cx + rx * scale,
          y: p.y,
          scale,
          rz,
        };
      });

      // Lines first (behind points). Distance check against projected coords
      // so connections feel like edges of a 3D shape, not 2D distances.
      ctx!.strokeStyle = primary;
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].x - proj[j].x;
          const dy = proj[i].y - proj[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINE_DIST) {
            const phase = Math.sin(time * 0.0004 + (i + j) * 0.7);
            const depthAvg = (proj[i].scale + proj[j].scale) * 0.5;
            const lineAlpha = (1 - d / LINE_DIST) * 0.26 * (0.55 + 0.45 * phase) * depthAvg;
            if (lineAlpha > 0.005) {
              ctx!.globalAlpha = lineAlpha;
              ctx!.lineWidth = depthAvg * 0.8;
              ctx!.beginPath();
              ctx!.moveTo(proj[i].x, proj[i].y);
              ctx!.lineTo(proj[j].x, proj[j].y);
              ctx!.stroke();
            }
          }
        }
      }

      // Draw points (closer = bigger + brighter; farther = smaller + dimmer).
      // Alpha kept under ~0.7 so the cloud reads as background, not foreground.
      ctx!.fillStyle = primary;
      for (let i = 0; i < proj.length; i++) {
        const p = proj[i];
        let scale = p.scale;
        if (variant === 'pulse') scale *= 1 + 0.4 * Math.sin(time * 0.001);
        ctx!.globalAlpha = Math.min(0.95, 0.5 + p.scale * 0.5);
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, 1.5 * scale, 0, Math.PI * 2);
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
