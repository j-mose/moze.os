'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Text } from '@react-three/drei';
import { Suspense, useRef, type PointerEvent, type RefObject } from 'react';
import * as THREE from 'three';

const GPU_LABEL = 'GPU module illustration';

const SHROUD_DIMS: [number, number, number] = [2.4, 0.45, 0.9];
const SHROUD_X_END = SHROUD_DIMS[0] / 2;
const NOTCH_DIMS: [number, number, number] = [0.5, 0.06, 0.4];
const FIN_COUNT = 9;
const FIN_DIMS: [number, number, number] = [0.04, 0.4, 0.82];
const FIN_REGION_WIDTH = 0.5;
const FIN_REGION_X_START = SHROUD_X_END + 0.04;
const BRACKET_DIMS: [number, number, number] = [0.06, 1.05, 0.85];
const BRACKET_X = FIN_REGION_X_START + FIN_REGION_WIDTH + 0.04;
const TAB_DIMS: [number, number, number] = [0.06, 0.18, 0.45];

/* TODO(theme): emissive is hardcoded NVIDIA green; bridge to --primary on theme change. */
const PRIMARY = '#76b900';
const SHROUD_COLOR = '#1a1a22';
const FIN_COLOR = '#0a0a0e';
const BRACKET_COLOR = '#2a2a32';

function GPUCard({ mouseRef }: { mouseRef: RefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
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

  const fins = Array.from({ length: FIN_COUNT }, (_, i) => {
    const t = i / (FIN_COUNT - 1);
    const x = FIN_REGION_X_START + t * FIN_REGION_WIDTH;
    return (
      <mesh key={i} position={[x, 0, 0]}>
        <boxGeometry args={FIN_DIMS} />
        <meshStandardMaterial
          color={FIN_COLOR}
          metalness={0.9}
          roughness={0.4}
          emissive={PRIMARY}
          emissiveIntensity={0.18}
        />
      </mesh>
    );
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={SHROUD_DIMS} />
        <meshStandardMaterial
          color={SHROUD_COLOR}
          metalness={0.85}
          roughness={0.35}
          emissive={PRIMARY}
          emissiveIntensity={0.12}
        />
        <Edges threshold={15} color={PRIMARY} />
      </mesh>

      <mesh position={[-SHROUD_DIMS[0] / 2 + NOTCH_DIMS[0] / 2 + 0.4, SHROUD_DIMS[1] / 2 - 0.005, 0]}>
        <boxGeometry args={NOTCH_DIMS} />
        <meshStandardMaterial color="#050507" metalness={0.7} roughness={0.6} />
      </mesh>

      {fins}

      <mesh position={[BRACKET_X, 0, 0]}>
        <boxGeometry args={BRACKET_DIMS} />
        <meshStandardMaterial color={BRACKET_COLOR} metalness={0.9} roughness={0.3} />
      </mesh>

      <mesh
        position={[BRACKET_X, BRACKET_DIMS[1] / 2 + TAB_DIMS[1] / 2, 0]}
      >
        <boxGeometry args={TAB_DIMS} />
        <meshStandardMaterial color={BRACKET_COLOR} metalness={0.9} roughness={0.3} />
      </mesh>

      <Suspense fallback={null}>
        <Text
          position={[-0.4, 0, SHROUD_DIMS[2] / 2 + 0.001]}
          fontSize={0.15}
          color={PRIMARY}
          anchorX="center"
          anchorY="middle"
          font="/fonts/JetBrainsMono-Regular.ttf"
        >
          MOZE / GPU
        </Text>
      </Suspense>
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
        <ambientLight intensity={0.35} />
        <pointLight position={[3, 4, 3]} intensity={0.9} />
        <pointLight position={[-3, -2, 2]} intensity={0.4} color={PRIMARY} />
        <Suspense fallback={null}>
          <GPUCard mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export function GPUModelFallback() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" role="img" aria-label={GPU_LABEL}>
      <rect x="10" y="10" width="220" height="120" rx="8" fill="#0f0f17" stroke="var(--primary)" strokeOpacity="0.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={20 + i * 26} y="22" width="20" height="8" fill="var(--primary)" fillOpacity={0.6 - i * 0.04} />
      ))}
      <text x="20" y="118" fill="var(--primary)" fontFamily="monospace" fontSize="11">
        NVIDIA · 80GB
      </text>
    </svg>
  );
}
