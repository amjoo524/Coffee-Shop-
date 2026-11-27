'use client';

import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { mulberry32, type DeviceTier } from '@/lib/deviceTier';
import type { StoryProgressState } from '@/lib/storyProgress';

interface BeansProps {
  progressRef: MutableRefObject<StoryProgressState>;
  tier: DeviceTier;
}

interface BeanData {
  angle: number;
  radius: number;
  yOffset: number;
  zDepth: number;
  scale: number;
  speed: number;
  phase: number;
  rotX: number;
  rotY: number;
  rotZ: number;
}

function createBeanGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.14, 18, 14);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i) * 1.45; // elongate along Y
    let z = pos.getZ(i) * 0.72; // flatten slightly

    // Flatten the belly and carve the characteristic center crease
    if (z > 0) {
      z *= 0.45;
      const crease = Math.exp(-(x * x) / 0.0022) * (1 - Math.min(1, Math.abs(y) / 0.2));
      z -= crease * 0.045;
      // Subtle S-curve along the crease
      x += Math.sin(y * 12) * 0.008 * crease;
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

const GREEN_COLOR = new THREE.Color('#7da348');
const LIGHT_ROAST_COLOR = new THREE.Color('#a4642c');
const DARK_ROAST_COLOR = new THREE.Color('#3b1d0e');

export function Beans({ progressRef, tier }: BeansProps) {
  const count = tier === 'high' ? 120 : 60;
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const geometry = useMemo(() => createBeanGeometry(), []);

  const beansData = useMemo<BeanData[]>(() => {
    const rand = mulberry32(42069);
    return Array.from({ length: count }, (_, i) => {
      const layer = i % 3; // 0 = near, 1 = mid, 2 = far
      const zDepth = layer === 0 ? 1.2 + rand() * 1.1 : layer === 1 ? -0.4 + rand() * 1.0 : -2.2 - rand() * 1.4;
      const scale = layer === 0 ? 1.25 + rand() * 0.45 : layer === 1 ? 0.8 + rand() * 0.35 : 0.45 + rand() * 0.25;
      return {
        angle: rand() * Math.PI * 2,
        radius: 1.55 + rand() * 2.4,
        yOffset: (rand() - 0.5) * 4.2,
        zDepth,
        scale,
        speed: 0.22 + rand() * 0.35,
        phase: rand() * Math.PI * 2,
        rotX: rand() * Math.PI * 2,
        rotY: rand() * Math.PI * 2,
        rotZ: rand() * Math.PI * 2,
      };
    });
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const lastRoastRef = useRef(-1);
  const burstRef = useRef(0);
  const lastSwapRef = useRef(0);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    for (let i = 0; i < count; i++) {
      mesh.setColorAt(i, DARK_ROAST_COLOR);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const p = progressRef.current;
    const t = state.clock.elapsedTime;

    if (p.swapTrigger !== lastSwapRef.current) {
      lastSwapRef.current = p.swapTrigger;
      burstRef.current = 1;
    }
    burstRef.current = THREE.MathUtils.damp(burstRef.current, 0, 4.5, delta);

    // Chapter-driven roast color & roughness (hero=roasted, ch1=green, ch2=roasting, ch3-4=dark)
    let roast = 1;
    if (p.activeChapter === 1) {
      roast = 0;
    } else if (p.activeChapter === 2) {
      roast = THREE.MathUtils.clamp(p.ch2, 0, 1);
    } else if (p.activeChapter === 0 && p.hero > 0.4) {
      roast = THREE.MathUtils.lerp(1, 0, THREE.MathUtils.clamp((p.hero - 0.4) * 1.6, 0, 1));
    }

    if (Math.abs(roast - lastRoastRef.current) > 0.01) {
      lastRoastRef.current = roast;
      if (roast < 0.5) {
        tempColor.copy(GREEN_COLOR).lerp(LIGHT_ROAST_COLOR, roast * 2);
      } else {
        tempColor.copy(LIGHT_ROAST_COLOR).lerp(DARK_ROAST_COLOR, (roast - 0.5) * 2);
      }
      for (let i = 0; i < count; i++) {
        mesh.setColorAt(i, tempColor);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      if (materialRef.current) {
        materialRef.current.roughness = THREE.MathUtils.lerp(0.68, 0.34, roast);
      }
    }

    const spinMult = p.activeChapter === 2 ? 1 + p.ch2 * 2.5 : 1;
    const funnel = p.activeChapter === 3 ? THREE.MathUtils.clamp(p.ch3 * 1.35, 0, 1) : 0;

    for (let i = 0; i < count; i++) {
      const b = beansData[i];
      const orbitA = b.angle + t * b.speed * 0.45 * spinMult + p.total * 3.0;
      const burstPush = burstRef.current * 0.85;
      const r = (b.radius + burstPush) * (1 - funnel * 0.85);

      const x = Math.cos(orbitA) * r + 1.15 * (1 - Math.min(1, p.hero * 1.5)) + p.pointerX * 0.18 * b.scale;
      const y = b.yOffset + Math.sin(t * b.speed + b.phase) * 0.25 - funnel * 0.45 + p.pointerY * 0.12;
      const z = b.zDepth * (1 - funnel * 0.7);

      dummy.position.set(x, y, z);
      dummy.rotation.set(
        b.rotX + t * b.speed * spinMult,
        b.rotY + t * b.speed * 0.8 * spinMult,
        b.rotZ + p.total * 2.0
      );
      const shrink = p.activeChapter === 3 ? Math.max(0.05, 1 - funnel * 0.95) : 1;
      dummy.scale.setScalar(b.scale * shrink);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]} frustumCulled={false}>
      <meshStandardMaterial
        ref={materialRef}
        roughness={0.38}
        metalness={0.05}
      />
    </instancedMesh>
  );
}
