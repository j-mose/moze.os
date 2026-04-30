'use client';
import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/reduced-motion';

export type PointCloudVariant =
  | 'sphere'           // skills page — wants to be a polyhedron
  | 'scattered'        // about
  | 'horizontal-drift' // (unused — kept for future per-page variants)
  | 'cluster'          // projects/*
  | 'mirror'           // contact
  | 'pulse';           // now

type Props = {
  variant: PointCloudVariant;
  className?: string;
  /** Whenever this changes, the cloud kicks off a brief randomized pulse. */
  pulseKey?: string | number | null;
};

// ---- Pulse parameters ------------------------------------------------------
// Pulse: when pulseKey changes, the cloud spins around a random axis by a
// random amount in a random direction, and zooms toward the camera by a
// random distance. Curve & duration stay fixed; the *parameters* are drawn
// fresh each pulse so successive page changes feel different.
const PULSE_MS = 1500;
// Rotation amount drawn uniformly in [PULSE_ANGLE_MIN, PULSE_ANGLE_MAX] radians.
const PULSE_ANGLE_MIN = Math.PI * 0.9;   // ~162°
const PULSE_ANGLE_MAX = Math.PI * 2.4;   // ~432° (just over one full turn)
// Camera pull (px) drawn uniformly in [PULSE_Z_PULL_MIN, PULSE_Z_PULL_MAX].
const PULSE_Z_PULL_MIN = 180;
const PULSE_Z_PULL_MAX = 380;

type Mat3 = [number, number, number, number, number, number, number, number, number];
const IDENTITY: Mat3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];

function multiply(a: Mat3, b: Mat3): Mat3 {
  return [
    a[0] * b[0] + a[1] * b[3] + a[2] * b[6],
    a[0] * b[1] + a[1] * b[4] + a[2] * b[7],
    a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
    a[3] * b[0] + a[4] * b[3] + a[5] * b[6],
    a[3] * b[1] + a[4] * b[4] + a[5] * b[7],
    a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
    a[6] * b[0] + a[7] * b[3] + a[8] * b[6],
    a[6] * b[1] + a[7] * b[4] + a[8] * b[7],
    a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
  ];
}

// Rodrigues' rotation matrix for unit-length axis (x,y,z) and angle (radians).
function axisAngle(x: number, y: number, z: number, angle: number): Mat3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    t * x * x + c,     t * x * y - s * z, t * x * z + s * y,
    t * x * y + s * z, t * y * y + c,     t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c,
  ];
}

// Marsaglia-style random unit vector — uniform on the sphere.
function randomUnitAxis(): [number, number, number] {
  for (;;) {
    const u = Math.random() * 2 - 1;
    const v = Math.random() * 2 - 1;
    const s = u * u + v * v;
    if (s >= 1 || s === 0) continue;
    const f = 2 * Math.sqrt(1 - s);
    return [u * f, v * f, 1 - 2 * s];
  }
}

// ---- Cloud geometry --------------------------------------------------------
type Point = { x: number; y: number; z: number; vx: number; vy: number; vz: number };

const VARIANT_COUNT: Record<PointCloudVariant, number> = {
  sphere: 120,
  scattered: 150,
  'horizontal-drift': 80,
  cluster: 55,
  mirror: 90,
  pulse: 120,
};

const LINE_DIST = 170;
const FOCAL = 700;
const Z_BASE = 180;
const MAX_SCALE = 2.2;

function initPoints(variant: PointCloudVariant, w: number, h: number): Point[] {
  const n = VARIANT_COUNT[variant];
  const cx = w / 2, cy = h / 2;
  const points: Point[] = [];
  if (variant === 'sphere') {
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

type PulseParams = {
  axis: [number, number, number];
  direction: 1 | -1;
  angleTotal: number; // radians, always positive; sign comes from direction
  zoomPull: number;
};

export function PointCloud({ variant, className, pulseKey }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  const pulseStartRef = useRef<number>(Number.NEGATIVE_INFINITY);
  const pulseParamsRef = useRef<PulseParams | null>(null);
  const isFirstPulseRef = useRef(true);
  // Persistent cloud orientation between pulses. Each completed pulse bakes
  // its full rotation into this matrix so successive pulses around different
  // axes compose correctly.
  const poseRef = useRef<Mat3>(IDENTITY);

  // Trigger a randomized pulse whenever pulseKey changes (skip initial mount).
  useEffect(() => {
    if (pulseKey === undefined) return;
    if (isFirstPulseRef.current) {
      isFirstPulseRef.current = false;
      return;
    }
    if (reduced) return;
    pulseStartRef.current = performance.now();
    const angle =
      PULSE_ANGLE_MIN + Math.random() * (PULSE_ANGLE_MAX - PULSE_ANGLE_MIN);
    const zoomPull =
      PULSE_Z_PULL_MIN + Math.random() * (PULSE_Z_PULL_MAX - PULSE_Z_PULL_MIN);
    pulseParamsRef.current = {
      axis: randomUnitAxis(),
      direction: Math.random() < 0.5 ? -1 : 1,
      angleTotal: angle,
      zoomPull,
    };
  }, [pulseKey, reduced]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let points: Point[] = [];
    let primary = '#76b900';
    let lastT = performance.now();
    const BASE_ROT_PER_MS = 0.00018; // slow always-on Y drift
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
      const cx = w / 2;
      const cy = h / 2;
      ctx!.clearRect(0, 0, w, h);

      const dt = Math.min(time - lastT, 50);
      lastT = time;

      // Always-on slow Y drift folded into the persistent pose.
      poseRef.current = multiply(axisAngle(0, 1, 0, BASE_ROT_PER_MS * dt), poseRef.current);

      // Pulse evaluation. `progress` is the integral of sin²(πt) normalized to
      // [0,1], giving an angle curve with ZERO derivative at both endpoints —
      // that's the smoothness fix from the previous iteration. `intensity` is
      // sin²(πt) itself, used for the zoom envelope (returns to 0 at the end).
      const params = pulseParamsRef.current;
      const pulseElapsed = time - pulseStartRef.current;
      let M: Mat3 = poseRef.current;
      let zoomMod = 0;

      if (params) {
        if (pulseElapsed >= 0 && pulseElapsed <= PULSE_MS) {
          const t = pulseElapsed / PULSE_MS;
          const progress = t - Math.sin(2 * Math.PI * t) / (2 * Math.PI);
          const intensity = (1 - Math.cos(2 * Math.PI * t)) / 2;
          const angle = params.direction * params.angleTotal * progress;
          const R = axisAngle(params.axis[0], params.axis[1], params.axis[2], angle);
          M = multiply(R, poseRef.current);
          zoomMod = params.zoomPull * intensity;
        } else if (pulseElapsed > PULSE_MS) {
          // Pulse finished — bake the full rotation into the persistent pose
          // so the cloud holds its new orientation between pulses.
          const finalAngle = params.direction * params.angleTotal;
          const R = axisAngle(params.axis[0], params.axis[1], params.axis[2], finalAngle);
          poseRef.current = multiply(R, poseRef.current);
          pulseParamsRef.current = null;
          M = poseRef.current;
        }
      }

      const zBase = Z_BASE - zoomMod;

      // Full 3D projection: rotate centered (px, py, pz) through M, add zBase
      // to z, then perspective-divide both x and y around screen center.
      const proj = points.map((p) => {
        const px = p.x - cx;
        const py = p.y - cy;
        const pz = p.z;
        const rx = M[0] * px + M[1] * py + M[2] * pz;
        const ry = M[3] * px + M[4] * py + M[5] * pz;
        const rz = M[6] * px + M[7] * py + M[8] * pz + zBase;
        const denom = Math.max(FOCAL + rz, FOCAL * 0.1);
        const scale = Math.min(FOCAL / denom, MAX_SCALE);
        return {
          x: cx + rx * scale,
          y: cy + ry * scale,
          scale,
          rz,
        };
      });

      // Connecting lines (drawn first so points sit on top).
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
