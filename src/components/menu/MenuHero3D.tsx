'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface MenuHero3DProps {
  activeCategory: string;
}

const CATEGORY_ACCENTS: Record<string, { liquid: string; glow: string; label: string }> = {
  all: { liquid: '#4a2511', glow: '#d97706', label: 'Signature House Roast' },
  'cat-espresso': { liquid: '#3b1c0a', glow: '#f59e0b', label: 'Velvet Crema Extraction' },
  'cat-filter': { liquid: '#78350f', glow: '#fbbf24', label: 'Single-Origin Pour-Over' },
  'cat-cold': { liquid: '#1c1917', glow: '#38bdf8', label: '18-Hour Chilled Steep' },
  'cat-chai': { liquid: '#6b4226', glow: '#34d399', label: 'Cardamom & Mountain Botanicals' },
  'cat-bakery': { liquid: '#854d0e', glow: '#fb923c', label: 'Morning Hearth & Pastry' },
};

function ProceduralCup({ liquidColor }: { liquidColor: string }) {
  const cupGroup = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!cupGroup.current) return;
    cupGroup.current.rotation.y += delta * 0.45;
    cupGroup.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.8) * 0.08 + 0.22;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.6}>
      <group ref={cupGroup} position={[0, -0.15, 0]}>
        {/* Saucer */}
        <mesh position={[0, -0.78, 0]} receiveShadow>
          <cylinderGeometry args={[1.35, 0.95, 0.1, 48]} />
          <meshStandardMaterial color="#1c1917" roughness={0.28} metalness={0.35} />
        </mesh>

        {/* Outer Ceramic Cup Body */}
        <mesh position={[0, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.88, 0.62, 1.25, 48, 1, true]} />
          <meshStandardMaterial
            color="#292524"
            roughness={0.22}
            metalness={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Cup Bottom */}
        <mesh position={[0, -0.72, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.08, 48]} />
          <meshStandardMaterial color="#1c1917" roughness={0.3} />
        </mesh>

        {/* Golden Rim */}
        <mesh position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.88, 0.025, 16, 48]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.85} />
        </mesh>

        {/* Cup Handle */}
        <mesh position={[0.92, -0.05, 0]} rotation={[0, 0, -0.15]}>
          <torusGeometry args={[0.36, 0.065, 16, 32, Math.PI * 1.15]} />
          <meshStandardMaterial color="#292524" roughness={0.22} metalness={0.3} />
        </mesh>

        {/* Coffee Liquid Surface */}
        <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.83, 48]} />
          <meshStandardMaterial color={liquidColor} roughness={0.12} metalness={0.1} />
        </mesh>

        {/* Crema Ring */}
        <mesh position={[0, 0.365, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.68, 0.11, 16, 48]} />
          <meshStandardMaterial color="#b45309" roughness={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function OrbitingBeans() {
  const beansRef = useRef<THREE.Group>(null);

  const beanPositions = useMemo(
    () => [
      { pos: [-1.85, 0.55, -0.4] as [number, number, number], rot: [0.5, 0.2, 0.8] as [number, number, number], scale: 0.16 },
      { pos: [1.9, 0.35, 0.3] as [number, number, number], rot: [1.1, 0.6, -0.4] as [number, number, number], scale: 0.14 },
      { pos: [-1.45, -0.55, 0.65] as [number, number, number], rot: [-0.4, 1.2, 0.3] as [number, number, number], scale: 0.13 },
      { pos: [1.55, -0.65, -0.5] as [number, number, number], rot: [0.8, -0.5, 1.0] as [number, number, number], scale: 0.15 },
      { pos: [0.3, 1.15, -0.8] as [number, number, number], rot: [0.2, 0.9, -0.7] as [number, number, number], scale: 0.12 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (beansRef.current) {
      beansRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <group ref={beansRef}>
      {beanPositions.map((bean, idx) => (
        <Float key={idx} speed={1.8 + idx * 0.2} floatIntensity={0.5}>
          <mesh position={bean.pos} rotation={bean.rot} scale={[bean.scale, bean.scale * 1.45, bean.scale * 0.85]}>
            <sphereGeometry args={[1, 20, 20]} />
            <meshStandardMaterial color="#3c1e0e" roughness={0.35} metalness={0.15} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function MenuHero3D({ activeCategory }: MenuHero3DProps) {
  const accent = CATEGORY_ACCENTS[activeCategory] ?? CATEGORY_ACCENTS.all;

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-3xl border border-stone-800/90 bg-gradient-to-br from-stone-900 via-stone-950 to-amber-950/30 shadow-2xl sm:h-64">
      {/* Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute -top-20 right-10 h-64 w-64 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: accent.glow }}
      />

      {/* Left Editorial Overlay */}
      <div className="pointer-events-none relative z-10 flex h-full max-w-md flex-col justify-between p-6 sm:p-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            {accent.label}
          </span>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-stone-100 sm:text-2xl">
            Roasted at Altitude. Brewed to Order.
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-400 sm:text-sm">
            Pick your drinks &amp; bakes, then hold your favorite cafe zone before you arrive.
          </p>
        </div>

        <p className="text-[11px] font-medium text-stone-500">
          Interactive 3D Roast Stage • Switch categories below
        </p>
      </div>

      {/* Right 3D WebGL Canvas */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-3/5">
        <Canvas camera={{ position: [0, 0.8, 3.6], fov: 38 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.65} />
          <spotLight position={[4, 6, 4]} angle={0.35} penumbra={0.8} intensity={2.2} color="#fef3c7" />
          <pointLight position={[-3, 2, -2]} intensity={1.4} color={accent.glow} />

          <ProceduralCup liquidColor={accent.liquid} />
          <OrbitingBeans />
          <Sparkles count={24} scale={4} size={1.6} speed={0.3} color="#fbbf24" opacity={0.45} />
          <Environment preset="studio" />
        </Canvas>
      </div>
    </div>
  );
}