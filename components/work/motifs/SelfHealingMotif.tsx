'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function FailureNode() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = -1.4;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.3, 24, 24]} />
      <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.6} />
    </mesh>
  );
}

function CleanupPulse() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = 0;
    const t = (state.clock.elapsedTime % 2) / 2;
    ref.current.scale.setScalar(0.2 + t * 1.6);
    (ref.current.material as THREE.MeshStandardMaterial).opacity = 1 - t;
  });
  return (
    <mesh ref={ref}>
      <ringGeometry args={[0.25, 0.32, 32]} />
      <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.6} transparent opacity={0.7} />
    </mesh>
  );
}

function RetrySuccess() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = 1.4;
    ref.current.rotation.y += 0.01;
    ref.current.scale.setScalar(0.7 + Math.sin(state.clock.elapsedTime * 1.5) * 0.04);
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[0.3, 0.1, 16, 32]} />
      {/* TODO(theme): Three's Color parser does not resolve CSS var(); using hardcoded hex until a theme bridge is added. */}
      <meshStandardMaterial color="#76b900" emissive="#76b900" emissiveIntensity={0.7} />
    </mesh>
  );
}

export function SelfHealingMotif() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 2, 3]} intensity={0.7} />
      <FailureNode />
      <CleanupPulse />
      <RetrySuccess />
    </Canvas>
  );
}

export function SelfHealingMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Self-healing flow: failure, cleanup, retry">
      <circle cx="60" cy="90" r="20" fill="#ef4444" opacity="0.85" />
      <circle cx="160" cy="90" r="22" fill="none" stroke="#facc15" strokeWidth="3" opacity="0.7" />
      <circle cx="260" cy="90" r="20" fill="var(--primary)" opacity="0.85" />
      <line x1="80" y1="90" x2="138" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" strokeDasharray="3 3" />
      <line x1="182" y1="90" x2="240" y2="90" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" strokeDasharray="3 3" />
    </svg>
  );
}
