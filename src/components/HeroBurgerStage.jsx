import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import { FOODS } from '../data/foods';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatPrice } from '../utils/format';

const HERO_VIDEO_SRC =
  '/videos/WhatsApp%20Video%202026-12-04%20at%201.14.51%20AM.mp4';
const FALLBACK_POSTER =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=2160&q=95';

export default function HeroBurgerStage() {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const [isHovering, setIsHovering] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [swing, setSwing] = useState({ rx: 0, ry: 0, rz: 0, ty: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoSrc, setVideoSrc] = useState('');

  const stageRef = useRef(null);
  const signatureFood = useMemo(() => FOODS[0], []);

  // Load via Blob URL so browser download extensions (e.g. IDM) do not inject a "Download this video" button
  useEffect(() => {
    let active = true;
    let objectUrl = '';

    fetch(HERO_VIDEO_SRC)
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error('Video fetch failed'))))
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      })
      .catch(() => {
        if (active) setVideoSrc(HERO_VIDEO_SRC);
      });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(Boolean(mq?.matches));
    update();
    mq?.addEventListener?.('change', update);
    return () => mq?.removeEventListener?.('change', update);
  }, []);

  useEffect(() => {
    if (reducedMotion || isHovering) return undefined;
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const t = (now - start) / 1000;
      setSwing({
        rx: Number((Math.sin(t * 1.0) * 2.4).toFixed(2)),
        ry: Number((Math.sin(t * 0.75) * 4.2).toFixed(2)),
        rz: Number((Math.sin(t * 0.75) * 1.1).toFixed(2)),
        ty: Number((Math.sin(t * 1.35) * 7).toFixed(2)),
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, isHovering]);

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
    ? Number((-pointer.y * 8).toFixed(2))
    : swing.rx;
  const rotateY = reducedMotion
    ? 0
    : isHovering
    ? Number((pointer.x * 10).toFixed(2))
    : swing.ry;
  const rotateZ = reducedMotion
    ? 0
    : isHovering
    ? Number((pointer.x * 1.5).toFixed(2))
    : swing.rz;
  const translateY = reducedMotion ? 0 : isHovering ? -4 : swing.ty;

  const sheenX = 50 + rotateY * 2.2;
  const sheenY = 42 - rotateX * 2.2;

  const handleQuickAdd = () => {
    addItem(signatureFood, 1);
    showToast(`${signatureFood.name} added to your cart`);
  };

  return (
    <div className="relative mx-auto w-full max-w-[540px] lg:max-w-[580px] select-none animate-burger-drop-3d">
      <div
        ref={stageRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setPointer({ x: 0, y: 0 });
        }}
        onMouseMove={handleMouseMove}
        style={{ perspective: '1300px' }}
        className="relative py-2 sm:px-2"
      >
        <div
          className="preserve-3d relative mx-auto"
          style={{
            transform: `translate3d(0, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
            transition: isHovering
              ? 'transform 120ms ease-out'
              : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Back Studio Halo & Orbiting Ring */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-55px) scale(1.04)' }}
            className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-tr from-brand-orange/30 via-brand-amber/15 to-brand-red/25 blur-2xl"
          />
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-30px)' }}
            className="animate-orbit-slow pointer-events-none absolute -inset-3 rounded-full border border-dashed border-brand-orange/25"
          />

          {/* Main 3D Hero Video Frame */}
          <div
            style={{ transform: 'translateZ(20px)' }}
            className="preserve-3d relative overflow-hidden rounded-[2.2rem] border border-white/80 bg-gradient-to-br from-charcoal via-[#241b17] to-charcoal p-2.5 shadow-[0_30px_70px_rgba(26,26,26,0.28)]"
          >
            <div
              onContextMenu={(e) => e.preventDefault()}
              className="relative overflow-hidden rounded-[1.7rem] bg-[#14100e]"
            >
              {videoSrc ? (
                <video
                  src={videoSrc}
                  poster={FALLBACK_POSTER}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  className="pointer-events-none mx-auto block max-h-[620px] w-full object-contain"
                />
              ) : (
                <img
                  src={FALLBACK_POSTER}
                  alt={signatureFood.name}
                  className="mx-auto block max-h-[620px] w-full object-contain"
                />
              )}

              {/* Transparent shield layer over video */}
              <div aria-hidden="true" className="absolute inset-0 z-10" />

              {/* Subtle Cursor-Reactive Studio Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 mix-blend-soft-light"
                style={{
                  background: `radial-gradient(circle 320px at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.6), transparent 70%)`,
                }}
              />
            </div>

            {/* Dish Info + Quick Add Bar positioned cleanly below the video */}
            <div className="mt-2.5 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-white backdrop-blur-md">
              <Link to={`/food/${signatureFood.id}`} className="group min-w-0 flex-1">
                <div className="truncate font-display text-sm font-bold transition-colors group-hover:text-brand-orange">
                  {signatureFood.name}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/75">
                  <span className="font-display font-bold text-brand-orange">
                    {formatPrice(signatureFood.price)}
                  </span>
                  <span>•</span>
                  <span>
                    {signatureFood.rating}★ ({signatureFood.reviews})
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-red px-3.5 py-2 font-display text-xs font-bold text-white shadow-glow transition hover:brightness-110 active:scale-95"
              >
                <Plus className="h-3.5 w-3.5" />
                Add
              </button>
            </div>
          </div>

          {/* Front Z-Plane 3D Floating Badge */}
          <div
            style={{ transform: 'translateZ(64px)' }}
            className="pointer-events-none absolute -top-3 right-6 z-30 hidden items-center gap-2 rounded-2xl border border-white/20 bg-charcoal px-3.5 py-2 text-white shadow-card-hover sm:flex"
          >
            <Star className="h-4 w-4 fill-brand-amber text-brand-amber" />
            <span className="font-display text-xs font-bold">Top Rated 4.9</span>
          </div>
        </div>

        {/* Synced Ground Shadow */}
        <div
          aria-hidden="true"
          className="mx-auto mt-2 h-4 w-3/4 rounded-full bg-charcoal/20 blur-xl transition-transform duration-300"
          style={{
            transform: `scale(${1 - translateY * 0.008})`,
          }}
        />
      </div>
    </div>
  );
}
