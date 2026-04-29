'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { polyhedronFaces } from '@/lib/content/stack';

function Dodec() {
  const groupRef = useRef<THREE.Group>(null);
  const { geometry, faceCenters } = useMemo(() => {
    const geom = new THREE.DodecahedronGeometry(1.2);
    const pos = geom.getAttribute('position');
    const triCenters: THREE.Vector3[] = [];
    for (let i = 0; i < pos.count; i += 3) {
      const a = new THREE.Vector3().fromBufferAttribute(pos, i);
      const b = new THREE.Vector3().fromBufferAttribute(pos, i + 1);
      const c = new THREE.Vector3().fromBufferAttribute(pos, i + 2);
      triCenters.push(a.add(b).add(c).divideScalar(3));
    }
    const out: THREE.Vector3[] = [];
    for (let i = 0; i < triCenters.length; i += 3) {
      const v = new THREE.Vector3()
        .add(triCenters[i])
        .add(triCenters[i + 1] ?? triCenters[i])
        .add(triCenters[i + 2] ?? triCenters[i])
        .divideScalar(3);
      out.push(v.normalize().multiplyScalar(1.35));
      if (out.length >= 12) break;
    }
    while (out.length < 12) out.push(new THREE.Vector3(0, 0, 1.35));
    return { geometry: geom, faceCenters: out };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x += delta * 0.18;
    groupRef.current.rotation.y += delta * 0.22;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        {/* TODO(theme): emissive hardcoded NVIDIA green; bridge to --primary on theme change. */}
        <meshStandardMaterial
          color="#11111a"
          wireframe
          emissive="#76b900"
          emissiveIntensity={0.15}
        />
      </mesh>
      <Suspense fallback={null}>
        {polyhedronFaces.slice(0, 12).map((f, i) => {
          const p = faceCenters[i];
          return (
            <Text
              key={f.label}
              position={[p.x, p.y, p.z]}
              fontSize={0.16}
              color={f.kind === 'real' ? '#76b900' : '#a1a1aa'}
              anchorX="center"
              anchorY="middle"
              font="/fonts/JetBrainsMono-Regular.ttf"
            >
              {f.label}
            </Text>
          );
        })}
      </Suspense>
    </group>
  );
}

export function ToolPolyhedron() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={0.7} />
      <Dodec />
    </Canvas>
  );
}

export function ToolPolyhedronFallback() {
  return (
    <div className="grid grid-cols-3 gap-2 font-mono text-xs">
      {polyhedronFaces.map((f) => (
        <span
          key={f.label}
          className={`px-3 py-1.5 rounded-full border text-center ${
            f.kind === 'real'
              ? 'border-[var(--primary)]/40 text-[var(--text)]'
              : 'border-[var(--border)] text-[var(--text-secondary)] opacity-60'
          }`}
        >
          {f.label}
        </span>
      ))}
    </div>
  );
}
