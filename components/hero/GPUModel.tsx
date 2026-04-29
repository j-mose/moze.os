'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, Suspense } from 'react';
import * as THREE from 'three';

function Slab({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.2;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouseRef.current.y * 0.4, 0.05);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, mouseRef.current.x * 0.2, 0.05);
  });
  return (
    <mesh ref={ref}>
      <boxGeometry args={[2.4, 1.2, 0.18]} />
      <meshStandardMaterial color="#0f0f17" emissive="#76b900" emissiveIntensity={0.18} metalness={0.85} roughness={0.35} />
    </mesh>
  );
}

export function GPUModel() {
  const mouseRef = useRef({ x: 0, y: 0 });
  function onPointer(e: React.PointerEvent<HTMLDivElement>) {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  }
  return (
    <div onPointerMove={onPointer} className="w-full h-full" aria-label="3D illustration of a GPU module">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[3, 3, 3]} intensity={0.7} />
        <Suspense fallback={null}>
          <Slab mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export function GPUModelFallback() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" role="img" aria-label="GPU module illustration">
      <rect x="10" y="10" width="220" height="120" rx="8" fill="#0f0f17" stroke="var(--primary)" strokeOpacity="0.5"/>
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 26} y="22" width="20" height="8" fill="var(--primary)" fillOpacity={0.6 - i * 0.04} />
      ))}
      <text x="20" y="118" fill="var(--primary)" fontFamily="monospace" fontSize="9">NVIDIA · 80GB</text>
    </svg>
  );
}
