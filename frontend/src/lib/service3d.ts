import { useEffect, useState, useSyncExternalStore } from 'react';
import type { ObjectKind } from '../components/three/objects';

/** Maps a service group's line-art kind to its 3D object. */
export const objectFor = (art: string): ObjectKind =>
  art === 'growth' || art === 'search' ? 'grow' : art === 'brand' || art === 'design' ? 'brand' : art === 'ai' || art === 'cloud' ? 'automate' : 'build';

/** True after the browser has had a quiet moment, so 3D never competes with first paint. */
export function useIdle(timeout = 1200) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => setIdle(true), { timeout });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(id);
    }
    const id = setTimeout(() => setIdle(true), timeout);
    return () => clearTimeout(id);
  }, [timeout]);
  return idle;
}

let cachedWebGL: boolean | null = null;
function hasWebGL() {
  if (cachedWebGL !== null) return cachedWebGL;
  if (typeof window === 'undefined') return false;
  try {
    const c = document.createElement('canvas');
    cachedWebGL = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

const subscribe3DCapable = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const m1 = window.matchMedia('(prefers-reduced-motion: reduce)');
  const m2 = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
  m1.addEventListener('change', cb);
  m2.addEventListener('change', cb);
  return () => {
    m1.removeEventListener('change', cb);
    m2.removeEventListener('change', cb);
  };
};

const get3DCapable = () => {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches) return false;
  return hasWebGL();
};

/** Reactive desktop/reduced-motion/WebGL capability check without effect state cascades. */
export function useCanUse3D() {
  return useSyncExternalStore(subscribe3DCapable, get3DCapable, () => false);
}
