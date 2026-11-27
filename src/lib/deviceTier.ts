'use client';

export type DeviceTier = 'high' | 'mid' | 'low';

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function detectDeviceTier(): DeviceTier {
  if (typeof window === 'undefined') return 'low';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'low';
  }

  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    deviceMemory?: number;
  };

  if (nav.connection?.saveData) return 'low';
  const net = nav.connection?.effectiveType;
  if (net === '2g' || net === 'slow-2g') return 'low';

  // Check WebGL support
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl', { powerPreference: 'high-performance' });
    if (!gl) return 'low';
  } catch {
    return 'low';
  }

  const mem = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  if (mem <= 2 || cores <= 2) return 'low';
  if (net === '3g' || mem <= 4 || cores <= 4) return 'mid';

  return 'high';
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
