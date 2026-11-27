'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry32, type DeviceTier } from '@/lib/deviceTier';
import type { StoryProgressState } from '@/lib/storyProgress';

interface ParticlesProps {
  progressRef: MutableRefObject<StoryProgressState>;
  tier: DeviceTier;
}

const BOKEH_COLOR = new THREE.Color('#f2a43a');
const EMBER_COLOR = new THREE.Color('#ff7b29');
const POWDER_COLOR = new THREE.Color('#4a2815');

export function Particles({ progressRef, tier }: ParticlesProps) {
  const count = tier === 'high' ? 240 : 120; // strictly < 400
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);

  const { positions, seeds } = useMemo(() => {
    const rand = mulberry32(99173);
    const pos = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 9.0;
      pos[i * 3 + 1] = (rand() - 0.5) * 6.0;
      pos[i * 3 + 2] = -2.5 + rand() * 3.5;
      s[i] = rand();
    }
    return { positions: pos, seeds: s };
  }, [count]);

  const basePositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame((state) => {
    const pts = pointsRef.current;
    const mat = matRef.current;
    if (!pts || !mat) return;

    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    const attr = pts.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;

    if (p.activeChapter === 2) {
      mat.color.copy(EMBER_COLOR);
      mat.opacity = 0.55;
    } else if (p.activeChapter === 3) {
      mat.color.copy(POWDER_COLOR);
      mat.opacity = 0.65;
    } else {
      mat.color.copy(BOKEH_COLOR);
      mat.opacity = 0.32;
    }

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const seed = seeds[i];
      if (p.activeChapter === 2) {
        // Embers rise
        arr[idx] = basePositions[idx] * 0.7 + Math.sin(t + seed * 10) * 0.2;
        arr[idx + 1] = ((basePositions[idx + 1] + t * (0.6 + seed * 0.8) + 3) % 6) - 3;
      } else if (p.activeChapter === 3) {
        // Powder burst outward from center
        const burst = THREE.MathUtils.clamp(p.ch3 * 1.6, 0, 1);
        arr[idx] = basePositions[idx] * 0.35 * (0.2 + burst * 1.4);
        arr[idx + 1] = basePositions[idx + 1] * 0.35 * (0.2 + burst * 1.4) - burst * 0.4;
      } else {
        // Gentle bokeh drift
        arr[idx] = basePositions[idx] + Math.sin(t * 0.3 + seed * 6) * 0.15;
        arr[idx + 1] = basePositions[idx + 1] + Math.cos(t * 0.25 + seed * 6) * 0.15;
      }
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.055}
        color="#f2a43a"
        transparent
        opacity={0.32}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
