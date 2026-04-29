'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

const GPU_LABEL = 'NVIDIA H100 GPU module';

function H100Mesh() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/h100.glb');
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.4;
  });
  // Outer group spins on Y. Inner rotation lays the card so the long axis
  // is horizontal (across the screen) AND the broad rectangular face
  // points toward the camera at the neutral phase of the spin.
  return (
    <group ref={groupRef} scale={11} position={[0, 0, 0]}>
      <group rotation={[0, Math.PI / 2, 0]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export function GPUModel() {
  return (
    <div className="w-full h-full" role="img" aria-label={GPU_LABEL}>
      <Canvas camera={{ position: [0, 0.6, 3.4], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 5, 4]} intensity={1.6} />
        <directionalLight position={[-4, -2, 3]} intensity={0.8} color="#76b900" />
        <pointLight position={[2, 2, 4]} intensity={0.6} />
        <Suspense fallback={null}>
          <H100Mesh />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload('/models/h100.glb');

export function GPUModelFallback() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" role="img" aria-label={GPU_LABEL}>
      <rect x="10" y="10" width="220" height="120" rx="8" fill="#0f0f17" stroke="var(--primary)" strokeOpacity="0.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 26} y="22" width="20" height="8" fill="var(--primary)" fillOpacity={0.6 - i * 0.04} />
      ))}
      <text x="20" y="118" fill="var(--primary)" fontFamily="monospace" fontSize="11">
        NVIDIA · H100
      </text>
    </svg>
  );
}
