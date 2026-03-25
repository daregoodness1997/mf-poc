import { useEffect, useRef, useState } from 'react';
import LoadingSpinner from './LoadingSpinner';

type MountFn = (el: HTMLElement) => void | (() => void) | Promise<() => void>;

interface Props {
  /** Dynamic import that resolves to `{ mount: MountFn }` */
  loadMount: () => Promise<{ mount: MountFn }>;
}

/**
 * Generic wrapper that mounts a Vue or Angular micro-frontend into a DOM div.
 * The `loadMount` prop should be defined OUTSIDE the consuming component to
 * keep a stable reference and avoid re-mounting on every render.
 */
export default function MountWrapper({ loadMount }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cleanupRef   = useRef<(() => void) | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    let cancelled = false;

    loadMount()
      .then((rawMod: any) => {
        // @originjs/vite-plugin-federation wraps named-export modules as
        // { default: module, __esModule: true } when needWrap=true (the default).
        // Unwrap it so we can access named exports like mount/unmount.
        const mod: { mount: MountFn } =
          rawMod?.__esModule && rawMod?.default ? rawMod.default : rawMod;
        if (cancelled || !containerRef.current) return;
        const result = mod.mount(containerRef.current);
        if (result instanceof Promise) {
          result
            .then(fn => { if (!cancelled) { cleanupRef.current = fn; setLoading(false); } })
            .catch(err => { if (!cancelled) setError(String(err)); });
        } else {
          if (typeof result === 'function') cleanupRef.current = result;
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) setError(`Failed to load remote: ${String(err)}`);
      });

    return () => {
      cancelled = true;
      cleanupRef.current?.();
      cleanupRef.current = undefined;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) {
    return (
      <div style={{ padding: '2rem', color: '#dc2626', background: '#fef2f2', borderRadius: '8px' }}>
        <strong>Remote load error:</strong> {error}
      </div>
    );
  }

  return (
    <div style={{ minHeight: '200px' }}>
      {loading && <LoadingSpinner />}
      <div ref={containerRef} />
    </div>
  );
}
