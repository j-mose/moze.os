'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function Pulse({ phase }: { phase: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = ((state.clock.elapsedTime + phase) % 2.5) / 2.5;
    ref.current.scale.setScalar(0.3 + t * 2.6);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = (1 - t) * 0.8;
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.28, 0.34, 48]} />
      {/* TODO(theme): Three's Color parser does not resolve CSS var(); using hardcoded hex until a theme bridge is added. */}
      <meshStandardMaterial color="#fafafa" transparent opacity={0.6} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Center() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 3) * 0.08);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.25, 32, 32]} />
      {/* TODO(theme): Three's Color parser does not resolve CSS var(); using hardcoded hex until a theme bridge is added. */}
      <meshStandardMaterial color="#76b900" emissive="#76b900" emissiveIntensity={0.8} />
    </mesh>
  );
}

export function AlertPulseMotif() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <Center />
      <Pulse phase={0} />
      <Pulse phase={0.83} />
      <Pulse phase={1.66} />
    </Canvas>
  );
}

export function AlertPulseMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Alert pulse rings emanating from a central node">
      <circle cx="160" cy="90" r="14" fill="var(--primary)" opacity="0.9" />
      <circle cx="160" cy="90" r="36" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.5" />
      <circle cx="160" cy="90" r="58" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.3" />
      <circle cx="160" cy="90" r="80" fill="none" stroke="var(--secondary)" strokeWidth="2" opacity="0.15" />
    </svg>
  );
}
