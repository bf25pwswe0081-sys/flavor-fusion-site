import React, { useEffect, useRef, useState } from 'react';
import BurgerAssemblyLayers from './BurgerAssemblyLayers';

const HERO_BURGER_PHOTO =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90';

// Realistic culinary seasoning (masala flakes: chili, black pepper, turmeric, sea salt, herbs)
const MASALA_PARTICLES = [
  { id: 'm1', left: '24%', delay: '0s', dur: '2.7s', drift: '14px', rot: '165deg', kind: 'chili', size: 7 },
  { id: 'm2', left: '32%', delay: '0.45s', dur: '3.1s', drift: '-10px', rot: '-140deg', kind: 'pepper', size: 5 },
  { id: 'm3', left: '41%', delay: '0.9s', dur: '2.5s', drift: '8px', rot: '210deg', kind: 'turmeric', size: 6 },
  { id: 'm4', left: '50%', delay: '0.2s', dur: '2.9s', drift: '-14px', rot: '120deg', kind: 'salt', size: 5 },
  { id: 'm5', left: '58%', delay: '1.15s', dur: '2.6s', drift: '11px', rot: '-190deg', kind: 'herb', size: 7 },
  { id: 'm6', left: '66%', delay: '0.6s', dur: '3.0s', drift: '-8px', rot: '175deg', kind: 'chili', size: 6 },
  { id: 'm7', left: '74%', delay: '1.4s', dur: '2.8s', drift: '-16px', rot: '145deg', kind: 'pepper', size: 5 },
  { id: 'm8', left: '29%', delay: '1.7s', dur: '2.7s', drift: '18px', rot: '-160deg', kind: 'turmeric', size: 5 },
  { id: 'm9', left: '46%', delay: '1.95s', dur: '2.4s', drift: '6px', rot: '190deg', kind: 'chili', size: 6 },
  { id: 'm10', left: '62%', delay: '2.15s', dur: '2.9s', drift: '-12px', rot: '-130deg', kind: 'salt', size: 4 },
  { id: 'm11', left: '37%', delay: '1.3s', dur: '3.2s', drift: '10px', rot: '150deg', kind: 'herb', size: 6 },
  { id: 'm12', left: '54%', delay: '0.75s', dur: '2.65s', drift: '-9px', rot: '205deg', kind: 'pepper', size: 5 },
];

// Melted cheese & signature sauce drops descending from above onto the swinging burger
const CHEESE_DROPS = [
  { id: 'c1', left: '34%', delay: '0.1s', dur: '2.9s', width: 11, height: 22, kind: 'cheese' },
  { id: 'c2', left: '48%', delay: '1.05s', dur: '2.7s', width: 13, height: 26, kind: 'cheese' },
  { id: 'c3', left: '61%', delay: '0.55s', dur: '3.1s', width: 10, height: 20, kind: 'sauce' },
  { id: 'c4', left: '41%', delay: '1.85s', dur: '2.8s', width: 9, height: 18, kind: 'cheese' },
  { id: 'c5', left: '55%', delay: '2.2s', dur: '3.0s', width: 10, height: 21, kind: 'sauce' },
];

export default function RealisticBurgerStage() {
  const [playKey, setPlayKey] = useState(0);
  const [phase, setPhase] = useState('assembling'); // 'assembling' | 'realistic'
  const [exploded, setExploded] = useState(false);
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [swing, setSwing] = useState({ rx: 0, ry: 0, rz: 0, ty: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const stageRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const update = () => {
      const reduced = Boolean(mq?.matches);
      setReducedMotion(reduced);
      if (reduced) setPhase('realistic');
    };
    update();
    mq?.addEventListener?.('change', update);
    return () => mq?.removeEventListener?.('change', update);
  }, []);

  // Preload realistic 4K burger photo during layer assembly
  useEffect(() => {
    const img = new Image();
    img.onload = () => setPhotoLoaded(true);
    img.onerror = () => setPhotoFailed(true);
    img.src = HERO_BURGER_PHOTO;
  }, []);

  // After bun -> salad -> tomato -> beef -> cheese -> sauce -> top bun finish dropping (~2.75s),
  // transition smoothly into the swinging photorealistic 4K burger + falling masala & cheese shower
  useEffect(() => {
    if (reducedMotion || exploded) return undefined;
    setPhase('assembling');
    const timer = setTimeout(() => {
      setPhase('realistic');
    }, 2750);
    return () => clearTimeout(timer);
  }, [playKey, reducedMotion, exploded]);

  // Continuous smooth 3D pendulum swing + levitation once burger is built
  useEffect(() => {
    if (reducedMotion || isHovering || phase !== 'realistic') return undefined;
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      setSwing({
        rx: Number((Math.sin(t * 1.1) * 3.8).toFixed(2)),
        ry: Number((Math.sin(t * 0.85) * 7.5).toFixed(2)),
        rz: Number((Math.sin(t * 0.85) * 2.2).toFixed(2)),
        ty: Number((Math.sin(t * 1.55) * 9).toFixed(2)),
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, isHovering, phase]);

  const handleMouseMove = (e) => {
    if (reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const rotateX = reducedMotion
    ? 0
    : isHovering
    ? Number((-pointer.y * 10).toFixed(2))
    : phase === 'realistic'
    ? swing.rx
    : 0;
  const rotateY = reducedMotion
    ? 0
    : isHovering
    ? Number((pointer.x * 13).toFixed(2))
    : phase === 'realistic'
    ? swing.ry
    : 0;
  const rotateZ = reducedMotion
    ? 0
    : isHovering
    ? Number((pointer.x * 2.5).toFixed(2))
    : phase === 'realistic'
    ? swing.rz
    : 0;
  const translateY = reducedMotion
    ? 0
    : isHovering
    ? -6
    : phase === 'realistic'
    ? swing.ty
    : 0;

  const showRealPhoto = phase === 'realistic' && photoLoaded && !photoFailed && !exploded;
  const showToppingsShower = phase === 'realistic' && !exploded && !reducedMotion;

  const handleReplay = () => {
    setExploded(false);
    setPhase('assembling');
    setPlayKey((k) => k + 1);
  };

  const handleToggleExplode = () => {
    setExploded((prev) => !prev);
  };

  return (
    <div className="ff-stage-outer">
      <div
        ref={stageRef}
        className="ff-burger-scene-v2"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setPointer({ x: 0, y: 0 });
        }}
        onMouseMove={handleMouseMove}
      >
        <div
          className="ff-burger-3d-rig"
          style={{
            transform: `translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
            transition: isHovering
              ? 'transform 110ms ease-out'
              : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Warm heat / steam wisps rising behind burger */}
          {showToppingsShower && (
            <div aria-hidden="true" className="ff-steam-layer">
              <span className="ff-steam-wisp ff-steam-1" />
              <span className="ff-steam-wisp ff-steam-2" />
            </div>
          )}

          {/* Layer 1: Photo-textured 3D falling layers (bun -> salad -> tomato -> beef -> cheese -> sauce -> top bun) */}
          <div
            className={`ff-assembly-wrapper ${
              showRealPhoto ? 'is-faded-out' : 'is-visible'
            }`}
          >
            <BurgerAssemblyLayers
              playKey={playKey}
              exploded={exploded}
              reducedMotion={reducedMotion}
            />
          </div>

          {/* Layer 2: Realistic 4K studio burger photograph takeover */}
          {!photoFailed && (
            <div
              className={`ff-realistic-photo-layer ${
                showRealPhoto ? 'is-visible' : ''
              }`}
            >
              <div className="ff-realistic-frame">
                <img
                  src={HERO_BURGER_PHOTO}
                  alt="Realistic gourmet cheeseburger with sesame brioche bun, fresh salad, tomato, beef patty, melted cheese and sauce"
                  className="ff-realistic-img"
                  loading="eager"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="ff-realistic-sheen"
                  style={{
                    background: `radial-gradient(circle 240px at ${50 + rotateY * 2.5}% ${42 - rotateX * 2.5}%, rgba(255,255,255,0.45), transparent 72%)`,
                  }}
                />
              </div>
            </div>
          )}

          {/* Layer 3: Upper falling Masala spices & Melted Cheese drips cascading onto the swinging burger */}
          {showToppingsShower && (
            <div aria-hidden="true" className="ff-toppings-rain">
              {CHEESE_DROPS.map((drop) => (
                <span
                  key={drop.id}
                  className={`ff-cheese-drip is-${drop.kind}`}
                  style={{
                    left: drop.left,
                    width: `${drop.width}px`,
                    height: `${drop.height}px`,
                    '--drip-delay': drop.delay,
                    '--drip-dur': drop.dur,
                  }}
                />
              ))}

              {MASALA_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className={`ff-masala-flake is-${p.kind}`}
                  style={{
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    '--fall-delay': p.delay,
                    '--fall-dur': p.dur,
                    '--drift-x': p.drift,
                    '--rot-z': p.rot,
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Breathing ground shadow synced to 3D swing */}
        <div
          aria-hidden="true"
          className="ff-burger-shadow-v2"
          style={{
            transform: `scale(${1 - translateY * 0.01})`,
          }}
        />
      </div>

      {/* Subtle Interactive Controls */}
      <div className="ff-stage-controls">
        <button type="button" onClick={handleReplay} className="ff-stage-pill">
          ↻ Replay Assembly
        </button>
        <button
          type="button"
          onClick={handleToggleExplode}
          className={`ff-stage-pill ${exploded ? 'is-active' : ''}`}
        >
          {exploded ? 'Stack Burger' : 'Inspect 3D Layers'}
        </button>
      </div>
    </div>
  );
}
