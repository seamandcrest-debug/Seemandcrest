'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drag left → more real photo. Drag right → more sketch.
 * Both layers share the same absolute box + object-fit so the jacket stays locked.
 */
export default function CompareSlider({
  sketchSrc = '/images/varsity-sketch.jpg?v=6',
  realSrc = '/images/varsity-real.jpg?v=6',
  sketchAlt = 'Varsity jacket design sketch',
  realAlt = 'Finished custom varsity jacket',
}) {
  const frame = useRef(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);

  const setFromClientX = useCallback((clientX) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const x = 'touches' in e && e.touches[0] ? e.touches[0].clientX : e.clientX;
      setFromClientX(x);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [setFromClientX]);

  const startDrag = (e) => {
    dragging.current = true;
    const x = 'touches' in e && e.touches[0] ? e.touches[0].clientX : e.clientX;
    if (typeof x === 'number') setFromClientX(x);
  };

  const rightClip = `${(100 - pos).toFixed(2)}%`;

  return (
    <div
      className="compare"
      ref={frame}
      onPointerDown={startDrag}
      role="img"
      aria-label="Drag to compare design sketch and finished varsity jacket. Drag left for the real jacket, drag right for the sketch."
    >
      <img className="compare-layer compare-real" src={realSrc} alt={realAlt} draggable={false} />
      <img
        className="compare-layer compare-sketch"
        src={sketchSrc}
        alt={sketchAlt}
        draggable={false}
        style={{ clipPath: `inset(0 ${rightClip} 0 0)` }}
      />
      <div className="compare-handle" style={{ left: `${pos}%` }} aria-hidden="true">
        <span className="compare-knob" />
      </div>
      <div className="compare-labels" aria-hidden="true">
        <span>Design</span>
        <span>Production</span>
      </div>
      <input
        className="compare-range"
        type="range"
        min={4}
        max={96}
        value={Math.round(pos)}
        aria-label="Compare sketch and finished jacket"
        onChange={(e) => setPos(Number(e.target.value))}
      />
    </div>
  );
}
