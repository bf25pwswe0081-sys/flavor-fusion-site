import { useCallback, useEffect, useState } from 'react';

/**
 * Lightweight 3D perspective tilt on hover for desktop pointer devices.
 */
export function useTilt({ maxDeg = 5, perspective = 900 } = {}) {
  const [enabled, setEnabled] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    setEnabled(Boolean(finePointer && !reduced));
  }, []);

  const onMouseMove = useCallback(
    (e) => {
      if (!enabled) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rx: Number((-py * maxDeg * 2).toFixed(2)),
        ry: Number((px * maxDeg * 2).toFixed(2)),
        hovered: true,
      });
    },
    [enabled, maxDeg]
  );

  const onMouseLeave = useCallback(() => {
    if (!enabled) return;
    setTilt({ rx: 0, ry: 0, hovered: false });
  }, [enabled]);

  const tiltStyle = enabled
    ? {
        transform: tilt.hovered
          ? `perspective(${perspective}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) translateY(0px)`,
        transition: tilt.hovered
          ? 'transform 140ms ease-out'
          : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
      }
    : undefined;

  return {
    tiltProps: enabled ? { onMouseMove, onMouseLeave, style: tiltStyle } : {},
  };
}
