'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Suspense, useRef, type PointerEvent, type RefObject } from 'react';
import * as THREE from 'three';

const GPU_LABEL = 'NVIDIA H100 GPU module';

function H100Mesh({ mouseRef }: { mouseRef: RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/models/h100.glb');
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.18;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouseRef.current.y * 0.3,
      0.05,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      mouseRef.current.x * 0.15,
      0.05,
    );
  });
  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  );
}

export function GPUModel() {
  const mouseRef = useRef({ x: 0, y: 0 });
  function onPointer(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }
  return (
    <div onPointerMove={onPointer} className="w-full h-full" role="img" aria-label={GPU_LABEL}>
      <Canvas camera={{ position: [0, 0.4, 4.2], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.45} />
        <pointLight position={[3, 4, 3]} intensity={0.9} />
        <pointLight position={[-3, -2, 2]} intensity={0.4} color="#76b900" />
        <Suspense fallback={null}>
          <H100Mesh mouseRef={mouseRef} />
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
