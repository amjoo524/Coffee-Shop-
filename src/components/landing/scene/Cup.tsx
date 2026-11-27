'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { StoryProgressState } from '@/lib/storyProgress';

interface CupProps {
  progressRef: MutableRefObject<StoryProgressState>;
}

export function Cup({ progressRef }: CupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const streamRef = useRef<THREE.Mesh>(null);
  const cremaRef = useRef<THREE.Mesh>(null);

  const cupGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.48, 0.08),
      new THREE.Vector2(0.62, 0.55),
      new THREE.Vector2(0.66, 0.92),
      new THREE.Vector2(0.61, 0.94),
      new THREE.Vector2(0.57, 0.88),
      new THREE.Vector2(0.45, 0.14),
      new THREE.Vector2(0.0, 0.12),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  const saucerGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.04),
      new THREE.Vector2(0.52, -0.04),
      new THREE.Vector2(0.95, 0.04),
      new THREE.Vector2(0.96, 0.07),
      new THREE.Vector2(0.5, 0.0),
      new THREE.Vector2(0.0, 0.0),
    ];
    return new THREE.LatheGeometry(pts, 40);
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const stream = streamRef.current;
    const crema = cremaRef.current;
    if (!group || !stream || !crema) return;

    const p = progressRef.current;
    const isCh3 = p.activeChapter === 3;
    const isCh4Fade = p.activeChapter === 4 && p.ch4 < 0.25;

    const fadeIn = isCh3 ? THREE.MathUtils.clamp((p.ch3 - 0.15) * 3.5, 0, 1) : 0;
    const fadeOut = isCh4Fade ? 1 - THREE.MathUtils.clamp(p.ch4 * 4, 0, 1) : p.activeChapter === 4 ? 0 : 1;
    const vis = isCh3 ? fadeIn : isCh4Fade ? fadeOut : 0;

    group.visible = vis > 0.02;
    if (!group.visible) return;

    group.scale.setScalar(THREE.MathUtils.damp(group.scale.x, 0.85 * vis, 7, delta));
    group.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;

    // Espresso stream pours between ch3 0.35 and 0.85
    const pour = isCh3
      ? THREE.MathUtils.clamp((p.ch3 - 0.35) * 4, 0, 1) *
        (1 - THREE.MathUtils.clamp((p.ch3 - 0.82) * 5, 0, 1))
      : 0;
    stream.visible = pour > 0.02;
    stream.scale.set(1, Math.max(0.01, pour), 1);

    // Crema disc rises inside cup
    const fill = isCh3 ? THREE.MathUtils.clamp((p.ch3 - 0.35) * 1.9, 0, 1) : 1;
    crema.position.y = 0.16 + fill * 0.62;
    const rScale = 0.72 + fill * 0.28;
    crema.scale.set(rScale, 1, rScale);
  });

  return (
    <group ref={groupRef} position={[0, -0.55, 0.2]} visible={false}>
      {/* Ceramic cup */}
      <mesh geometry={cupGeometry}>
        <meshStandardMaterial color="#f5efe6" roughness={0.22} metalness={0.05} />
      </mesh>
      {/* Saucer */}
      <mesh geometry={saucerGeometry}>
        <meshStandardMaterial color="#ebe2d3" roughness={0.28} metalness={0.04} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.64, 0.52, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.2, 0.045, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#f5efe6" roughness={0.22} />
      </mesh>
      {/* Espresso stream */}
      <mesh ref={streamRef} position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.025, 0.032, 1.3, 12]} />
        <meshStandardMaterial color="#3b1b0a" roughness={0.18} />
      </mesh>
      {/* Crema disc */}
      <mesh ref={cremaRef} position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.56, 32]} />
        <meshStandardMaterial color="#c68642" roughness={0.45} />
      </mesh>
    </group>
  );
}
