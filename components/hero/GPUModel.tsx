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
    groupRef.current.rotation.y += delta * 0.35;
  });
  return (
    <group ref={groupRef} scale={2.6} position={[0, -0.2, 0]}>
      <primitive object={scene} />
    </group>
  );
}

export function GPUModel() {
  return (
    <div className="w-full h-full" role="img" aria-label={GPU_LABEL}>
      <Canvas camera={{ position: [0, 0.3, 4.5], fov: 38 }} dpr={[1, 2]}>
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 4, 3]} intensity={1.0} />
        <pointLight position={[-3, -2, 2]} intensity={0.5} color="#76b900" />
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
