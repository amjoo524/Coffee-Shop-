'use client';

import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  OrbitControls,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';

export interface Zone3DItem {
  id: string;
  name: string;
  freeSeats: number;
  noiseLevel: string;
}

interface OrderHero3DProps {
  zones: Zone3DItem[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
  heldSeats: number;
  hasItems: boolean;
  totalAmount: number;
}

const ZONE_LAYOUT: Record<
  string,
  { pos: [number, number, number]; accent: string; wood: string }
> = {
  'zone-work': { pos: [-1.65, 0, -0.55], accent: '#f59e0b', wood: '#3b1d0e' },
  'zone-social': { pos: [1.65, 0, -0.55], accent: '#fb923c', wood: '#4a2211' },
  'zone-window': { pos: [-1.45, 0, 1.35], accent: '#38bdf8', wood: '#2c1810' },
  'zone-takeaway': { pos: [1.45, 0, 1.35], accent: '#34d399', wood: '#3a2314' },
};

function SteamWisps({ color }: { color: string }) {
  const wisp1 = useRef<THREE.Mesh>(null);
  const wisp2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (wisp1.current) {
      const cycle = (t * 0.55) % 1;
      wisp1.current.position.y = 0.52 + cycle * 0.65;
      wisp1.current.scale.setScalar(0.6 + cycle * 0.7);
      (wisp1.current.material as THREE.MeshStandardMaterial).opacity =
        (1 - cycle) * 0.45;
    }
    if (wisp2.current) {
      const cycle = ((t + 0.9) * 0.55) % 1;
      wisp2.current.position.y = 0.52 + cycle * 0.65;
      wisp2.current.scale.setScalar(0.6 + cycle * 0.7);
      (wisp2.current.material as THREE.MeshStandardMaterial).opacity =
        (1 - cycle) * 0.45;
    }
  });

  return (
    <group>
      <mesh ref={wisp1} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.16, 24]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh ref={wisp2} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.08, 0.14, 24]} />
        <meshStandardMaterial
          color="#fef3c7"
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function InteractiveZonePod({
  zone,
  isSelected,
  heldSeats,
  onSelect,
}: {
  zone: Zone3DItem;
  isSelected: boolean;
  heldSeats: number;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const podRef = useRef<THREE.Group>(null);

  const layout = ZONE_LAYOUT[zone.id] ?? {
    pos: [0, 0, 0] as [number, number, number],
    accent: '#f59e0b',
    wood: '#3b1d0e',
  };

  const isFull = zone.freeSeats <= 0;
  const seatAngles = useMemo(
    () => [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2],
    []
  );

  useFrame((_, delta) => {
    if (!podRef.current) return;
    const targetScale = isSelected ? 1.14 : hovered && !isFull ? 1.06 : 0.95;
    podRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 7
    );
    if (isSelected) {
      podRef.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group
      ref={podRef}
      position={layout.pos}
      onClick={(e) => {
        e.stopPropagation();
        if (!isFull) onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!isFull) {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Floor Selection Halo */}
      <mesh position={[0, -0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.92, 1.06, 48]} />
        <meshStandardMaterial
          color={isSelected ? layout.accent : '#292524'}
          emissive={isSelected ? layout.accent : '#000000'}
          emissiveIntensity={isSelected ? 0.65 : 0}
          transparent
          opacity={isSelected ? 0.95 : 0.4}
        />
      </mesh>

      {/* Round Wooden Table */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.68, 0.68, 0.08, 40]} />
        <meshStandardMaterial
          color={isFull ? '#1c1917' : layout.wood}
          roughness={0.28}
          metalness={0.2}
        />
      </mesh>

      {/* Brass / Accent Trim */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.018, 12, 40]} />
        <meshStandardMaterial
          color={isSelected ? layout.accent : '#78716c'}
          emissive={isSelected ? layout.accent : '#000000'}
          emissiveIntensity={isSelected ? 0.4 : 0}
          roughness={0.2}
          metalness={0.85}
        />
      </mesh>

      {/* Pedestal */}
      <mesh position={[0, -0.27, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#1c1917" roughness={0.35} metalness={0.6} />
      </mesh>

      {/* Ceramic Cup + Steam when selected */}
      {isSelected && (
        <group position={[0, 0.14, 0]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.12, 0.22, 24]} />
            <meshStandardMaterial color="#fafaf9" roughness={0.2} />
          </mesh>
          <SteamWisps color={layout.accent} />
        </group>
      )}

      {/* 4 Stools around each table */}
      {seatAngles.map((angle, idx) => {
        const activeSeat = isSelected && idx < heldSeats;
        const sx = Math.cos(angle) * 0.96;
        const sz = Math.sin(angle) * 0.96;

        return (
          <group key={idx} position={[sx, -0.18, sz]}>
            <mesh>
              <cylinderGeometry args={[0.17, 0.15, 0.09, 24]} />
              <meshStandardMaterial
                color={activeSeat ? layout.accent : '#292524'}
                emissive={activeSeat ? layout.accent : '#000000'}
                emissiveIntensity={activeSeat ? 0.5 : 0}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.03, 0.035, 0.34, 12]} />
              <meshStandardMaterial color="#1c1917" />
            </mesh>
          </group>
        );
      })}

      {/* Floating 3D HTML Zone Pill */}
      <Html position={[0, 0.72, 0]} center distanceFactor={6}>
        <button
          type="button"
          onClick={onSelect}
          disabled={isFull}
          className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-bold shadow-lg backdrop-blur-md transition ${
            isSelected
              ? 'border-amber-300 bg-amber-500 text-stone-950 scale-105'
              : isFull
                ? 'border-stone-700 bg-stone-900/80 text-stone-500'
                : 'border-stone-700/90 bg-stone-900/90 text-stone-200 hover:border-amber-400'
          }`}
        >
          {zone.name} • {isFull ? 'Full' : `${zone.freeSeats} free`}
        </button>
      </Html>
    </group>
  );
}

export function OrderHero3D({
  zones,
  selectedZoneId,
  onSelectZone,
  heldSeats,
  hasItems,
  totalAmount,
}: OrderHero3DProps) {
  const activeZone = zones.find((z) => z.id === selectedZoneId) ?? zones[0];
  const activeAccent =
    ZONE_LAYOUT[activeZone?.id ?? 'zone-work']?.accent ?? '#f59e0b';

  return (
    <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-stone-800/90 bg-gradient-to-br from-stone-900 via-stone-950 to-amber-950/35 shadow-2xl sm:h-80">
      {/* Ambient Radial Spotlight */}
      <div
        className="pointer-events-none absolute -top-24 right-12 h-80 w-80 rounded-full opacity-25 blur-3xl transition-colors duration-700"
        style={{ backgroundColor: activeAccent }}
      />

      {/* Top-Left Live HUD */}
      <div className="pointer-events-none relative z-10 flex h-full max-w-md flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-amber-300">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-amber-400" />
              {hasItems
                ? `${heldSeats} ${heldSeats === 1 ? 'Seat' : 'Seats'} • ${activeZone?.name}`
                : 'Interactive 3D Floor'}
            </span>

            {hasItems && totalAmount > 0 && (
              <span className="rounded-full border border-stone-700 bg-stone-900/90 px-3 py-1 text-[11px] font-bold text-amber-300">
                Rs. {totalAmount.toLocaleString()}
              </span>
            )}
          </div>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-stone-100 sm:text-2xl">
            {hasItems
              ? 'Tap Any 3D Table to Switch Zones.'
              : 'Pick a Drink & Claim Your Table in 3D.'}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-400 sm:text-sm">
            Drag to orbit the cafe floor, click a zone table, and watch your reserved stools illuminate.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-medium text-stone-400">
          <span className="rounded-md border border-stone-800 bg-stone-900/80 px-2 py-0.5 text-amber-300">
            360° Drag
          </span>
          <span>Click any table pod to select zone</span>
        </div>
      </div>

      {/* Interactive 3D Cafe Lounge Canvas */}
      <div className="absolute inset-y-0 right-0 w-full sm:w-[62%]">
        <Canvas camera={{ position: [0, 3.1, 4.4], fov: 38 }} dpr={[1, 1.5]}>
          <ambientLight intensity={0.7} />
          <spotLight
            position={[4, 7, 4]}
            angle={0.4}
            penumbra={0.85}
            intensity={2.4}
            color="#fef3c7"
          />
          <pointLight position={[-4, 3, -2]} intensity={1.4} color={activeAccent} />

          <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.18}>
            <group position={[0, -0.15, 0]}>
              {zones.map((zone) => (
                <InteractiveZonePod
                  key={zone.id}
                  zone={zone}
                  isSelected={zone.id === selectedZoneId}
                  heldSeats={hasItems ? heldSeats : 1}
                  onSelect={() => onSelectZone(zone.id)}
                />
              ))}
            </group>
          </Float>

          <ContactShadows
            position={[0, -0.7, 0]}
            opacity={0.55}
            scale={9}
            blur={2.4}
            far={3}
          />
          <Sparkles
            count={26}
            scale={5.5}
            size={1.6}
            speed={0.3}
            color="#fbbf24"
            opacity={0.45}
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 4.5}
            maxPolarAngle={Math.PI / 2.4}
          />
          <Environment preset="studio" />
        </Canvas>
      </div>
    </div>
  );
}