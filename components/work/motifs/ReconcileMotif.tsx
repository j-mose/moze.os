'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

function DBStack() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.4;
  });
  return (
    <group ref={groupRef}>
      {[1.2, 0.4, -0.4, -1.2].map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.55, 32]} />
          {/* TODO(theme): reconcile-row primary highlight is hardcoded. */}
          <meshStandardMaterial
            color="#11111a"
            emissive={i === 1 ? '#76b900' : '#000'}
            emissiveIntensity={i === 1 ? 0.4 : 0}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ReconcileMotif() {
  return (
    <Canvas camera={{ position: [3, 1.6, 3.6], fov: 38 }} dpr={[1, 2]}>
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 4, 3]} intensity={0.9} />
      <DBStack />
    </Canvas>
  );
}

export function ReconcileMotifFallback() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full" aria-label="Database stack reconciling">
      {[40, 70, 100, 130].map((y, i) => (
        <ellipse
          key={i}
          cx="160"
          cy={y}
          rx="60"
          ry="14"
          fill="#11111a"
          stroke={i === 1 ? 'var(--primary)' : 'var(--border)'}
          strokeWidth="2"
        />
      ))}
    </svg>
  );
}
