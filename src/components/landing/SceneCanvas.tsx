'use client';

import { Suspense, useEffect, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import type { DeviceTier } from '@/lib/deviceTier';
import type { StoryProgressState } from '@/lib/storyProgress';
import { Beans } from './scene/Beans';
import { Cup } from './scene/Cup';
import { DrinkPlane } from './scene/DrinkPlane';
import { Particles } from './scene/Particles';

interface SceneCanvasProps {
  progressRef: MutableRefObject<StoryProgressState>;
  tier: DeviceTier;
  activeDrinkIndex: number;
}

function SceneCameraRig({
  progressRef,
}: {
  progressRef: MutableRefObject<StoryProgressState>;
}) {
  useFrame((state, delta) => {
    const p = progressRef.current;
    const targetZ = p.activeChapter === 3 ? 4.2 - p.ch3 * 0.8 : 5.2;
    state.camera.position.z += (targetZ - state.camera.position.z) * Math.min(1, delta * 5);
  });
  return null;
}

export function SceneCanvas({
  progressRef,
  tier,
  activeDrinkIndex,
}: SceneCanvasProps) {
  const [inView, setInView] = useState(true);
  const [docVisible, setDocVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => setDocVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    const storyEl = document.getElementById('story-root');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { rootMargin: '120px' }
    );
    if (storyEl) io.observe(storyEl);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
    };
  }, []);

  if (tier === 'low') return null;

  const active = inView && docVisible;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    >
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={tier === 'high' ? [1, 1.5] : [1, 1.25]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#f8c982" />
        <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#6ee7b7" />

        <Environment resolution={64}>
          <Lightformer
            form="rect"
            intensity={2}
            color="#f2a43a"
            position={[3, 3, 2]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#0f3d2e"
            position={[-3, -2, -2]}
            scale={[6, 4, 1]}
          />
        </Environment>

        <SceneCameraRig progressRef={progressRef} />
        <Beans progressRef={progressRef} tier={tier} />
        <Particles progressRef={progressRef} tier={tier} />
        <Cup progressRef={progressRef} />
        <Suspense fallback={null}>
          <DrinkPlane
            progressRef={progressRef}
            activeDrinkIndex={activeDrinkIndex}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
