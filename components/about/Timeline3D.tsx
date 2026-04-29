'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { about } from '@/lib/content/about';
import { Html } from '@react-three/drei';

function Node({ position, label, current, scrollProgress }: { position: [number, number, number]; label: string; current: boolean; scrollProgress: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    const t = (scrollProgress - position[1] / 4 - 0.4) * 4;
    const reveal = Math.max(0, Math.min(1, t));
    ref.current.scale.setScalar(0.2 + reveal * 1.2);
  });
  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial color={current ? '#76b900' : '#fafafa'} emissive={current ? '#76b900' : '#000'} emissiveIntensity={current ? 0.6 : 0} />
        {/* TODO(theme): hardcoded NVIDIA-green (#76b900) for current node — use theme token */}
      </mesh>
      <Html distanceFactor={6} style={{ pointerEvents: 'none' }}>
        <div className="font-mono text-[10px] whitespace-nowrap text-[var(--text)] -translate-x-1/2 mt-3">{label}</div>
      </Html>
    </group>
  );
}

const TIMELINE_LABEL = `Career timeline: ${about.timeline.map((t) => `${t.year} ${t.org}`).join(', ')}`;

export function Timeline3D() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let pending = false;
    function onScroll() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        pending = false;
        const el = document.getElementById('origin');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = rect.height + window.innerHeight;
        const seen = window.innerHeight - rect.top;
        setProgress(Math.max(0, Math.min(1, seen / total)));
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="w-full h-full" aria-label={TIMELINE_LABEL}>
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[2, 2, 4]} intensity={0.8} />
        {about.timeline.map((t, i) => (
          <Node
            key={t.year}
            position={[0, 0.8 - i * 0.8, 0]}
            label={`${t.year} · ${t.org}`}
            current={t.kind === 'current'}
            scrollProgress={progress}
          />
        ))}
        {/* connecting line — TODO(theme): hardcoded slate; switch to theme token once R3F theme bridge lands */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[0.02, 2, 0.02]} />
          <meshBasicMaterial color="#52525b" />
        </mesh>
      </Canvas>
    </div>
  );
}

export function Timeline3DFallback() {
  return (
    <ul className="font-mono text-xs space-y-3" aria-label="Career timeline">
      {about.timeline.map((t) => (
        <li key={t.year} className="flex items-center gap-3">
          <span className={`w-2 h-2 rounded-full ${t.kind === 'current' ? 'bg-[var(--primary)] shadow-[0_0_8px_var(--primary)]' : 'bg-[var(--text-secondary)]'}`} />
          <span className="text-[var(--text)]">{t.year} · {t.org}</span>
          <span className="text-[var(--text-secondary)]">· {t.role}</span>
        </li>
      ))}
    </ul>
  );
}
