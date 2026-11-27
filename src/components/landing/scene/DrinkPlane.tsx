'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { HERO_DRINKS, type StoryProgressState } from '@/lib/storyProgress';

interface DrinkPlaneProps {
  progressRef: MutableRefObject<StoryProgressState>;
  activeDrinkIndex: number;
}

function createSoftRoundedMask(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 86, 128, 128, 126);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.82, '#ffffff');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function DrinkPlane({ progressRef, activeDrinkIndex }: DrinkPlaneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const drink = HERO_DRINKS[activeDrinkIndex] ?? HERO_DRINKS[0];
  const src = drink.hasCutout ? drink.cutoutSrc : drink.photoSrc;

  const texture = useLoader(THREE.TextureLoader, src);
  texture.colorSpace = THREE.SRGBColorSpace;

  const alphaMask = useMemo(() => createSoftRoundedMask(), []);
  const shadowTex = useMemo(() => createShadowTexture(), []);

  const swapAnimRef = useRef(0);
  const lastIndexRef = useRef(activeDrinkIndex);

  useEffect(() => {
    if (lastIndexRef.current !== activeDrinkIndex) {
      lastIndexRef.current = activeDrinkIndex;
      swapAnimRef.current = 1;
    }
  }, [activeDrinkIndex]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const p = progressRef.current;
    const t = state.clock.elapsedTime;

    swapAnimRef.current = THREE.MathUtils.damp(swapAnimRef.current, 0, 6.5, delta);

    // Hero visibility & lift-away on scroll
    const heroExit = THREE.MathUtils.clamp(p.hero * 1.4, 0, 1);
    const showInCh4 = p.activeChapter === 4 ? THREE.MathUtils.clamp((p.ch4 - 0.15) * 3, 0, 1) : 0;
    const visibility = Math.max(1 - heroExit, showInCh4);

    group.visible = visibility > 0.02;
    if (!group.visible) return;

    const targetX = p.activeChapter === 4 ? 0 : 1.35;
    const targetY =
      (p.activeChapter === 4 ? 0.1 : -0.05) +
      Math.sin(t * 1.6) * 0.08 +
      heroExit * 2.4;

    group.position.x = THREE.MathUtils.damp(group.position.x, targetX, 6, delta);
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 6, delta);

    const rotY =
      Math.sin(t * 0.7) * 0.14 +
      p.pointerX * 0.25 +
      swapAnimRef.current * Math.PI * 0.9;
    const rotX = -p.pointerY * 0.14;

    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, rotY, 7, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, rotX, 7, delta);

    const scalePulse = (1 - swapAnimRef.current * 0.28) * visibility;
    group.scale.setScalar(Math.max(0.01, scalePulse));
  });

  return (
    <group ref={groupRef} position={[1.35, -0.05, 0.2]}>
      <mesh>
        <planeGeometry args={[2.35, 2.35]} />
        <meshBasicMaterial
          map={texture}
          alphaMap={drink.hasCutout ? null : alphaMask}
          transparent
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, -1.35, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.1, 1.1]} />
        <meshBasicMaterial map={shadowTex} transparent depthWrite={false} opacity={0.65} />
      </mesh>
    </group>
  );
}
