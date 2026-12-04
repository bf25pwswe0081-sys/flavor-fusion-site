import React from 'react';

const TEXTURES = {
  bun: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85',
  lettuce: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85',
  tomato: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=85',
  beef: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85',
  cheese: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=900&q=85',
};

const LAYERS = [
  {
    id: 'bottom-bun',
    label: 'Toasted Brioche Base',
    delayMs: 80,
    zIndex: 10,
    zDepth: 4,
    restY: 126,
    explodeY: 168,
    side: 'left',
  },
  {
    id: 'salad',
    label: 'Crisp Salad Greens',
    delayMs: 410,
    zIndex: 20,
    zDepth: 10,
    restY: 94,
    explodeY: 112,
    side: 'right',
  },
  {
    id: 'tomato',
    label: 'Vine-Ripened Tomatoes',
    delayMs: 740,
    zIndex: 30,
    zDepth: 16,
    restY: 68,
    explodeY: 56,
    side: 'left',
  },
  {
    id: 'beef',
    label: 'Flame-Seared Beef',
    delayMs: 1070,
    zIndex: 40,
    zDepth: 22,
    restY: 32,
    explodeY: 0,
    side: 'right',
  },
  {
    id: 'cheese',
    label: 'Melted Cheddar Cheese',
    delayMs: 1400,
    zIndex: 50,
    zDepth: 28,
    restY: 16,
    explodeY: -54,
    side: 'left',
  },
  {
    id: 'sauce',
    label: 'Signature Masala Sauce',
    delayMs: 1710,
    zIndex: 60,
    zDepth: 34,
    restY: -6,
    explodeY: -108,
    side: 'right',
  },
  {
    id: 'top-bun',
    label: 'Sesame Brioche Crown',
    delayMs: 2020,
    zIndex: 70,
    zDepth: 40,
    restY: -62,
    explodeY: -166,
    side: 'left',
  },
];

const SEEDS = [
  { cx: 148, cy: 48, rot: -18 },
  { cx: 182, cy: 36, rot: 12 },
  { cx: 218, cy: 33, rot: -8 },
  { cx: 256, cy: 38, rot: 22 },
  { cx: 288, cy: 52, rot: -15 },
  { cx: 122, cy: 68, rot: 28 },
  { cx: 164, cy: 62, rot: -24 },
  { cx: 202, cy: 56, rot: 8 },
  { cx: 242, cy: 58, rot: -14 },
  { cx: 278, cy: 70, rot: 19 },
  { cx: 140, cy: 84, rot: 11 },
  { cx: 186, cy: 78, rot: -20 },
  { cx: 228, cy: 76, rot: 16 },
  { cx: 266, cy: 86, rot: -10 },
  { cx: 306, cy: 74, rot: 25 },
];

function renderPhotoLayerSvg(id) {
  switch (id) {
    case 'bottom-bun':
      return (
        <svg viewBox="0 0 420 120" className="ff-layer-svg">
          <defs>
            <pattern id="patBunBot" patternUnits="userSpaceOnUse" width="420" height="160">
              <image href={TEXTURES.bun} x="0" y="-20" width="420" height="220" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <linearGradient id="botBunShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE1A3" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#B86219" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#3B1805" stopOpacity="0.74" />
            </linearGradient>
            <radialGradient id="botCrumbReal" cx="50%" cy="22%" r="55%">
              <stop offset="0%" stopColor="#FDE2A6" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#CE7725" stopOpacity="0.55" />
            </radialGradient>
          </defs>
          <path d="M46,36 C46,18 374,18 374,36 L368,68 C364,92 318,104 210,104 C102,104 56,92 52,68 Z" fill="#C77122" />
          <path d="M46,36 C46,18 374,18 374,36 L368,68 C364,92 318,104 210,104 C102,104 56,92 52,68 Z" fill="url(#patBunBot)" opacity="0.92" />
          <path d="M46,36 C46,18 374,18 374,36 L368,68 C364,92 318,104 210,104 C102,104 56,92 52,68 Z" fill="url(#botBunShade)" />
          <ellipse cx="210" cy="34" rx="164" ry="20" fill="url(#botCrumbReal)" />
        </svg>
      );

    case 'salad':
      return (
        <svg viewBox="0 0 420 110" className="ff-layer-svg">
          <defs>
            <pattern id="patLettuce" patternUnits="userSpaceOnUse" width="420" height="140">
              <image href={TEXTURES.lettuce} x="0" y="-10" width="420" height="180" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <linearGradient id="lettuceDepth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8F76F" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#266E17" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#0E3007" stopOpacity="0.68" />
            </linearGradient>
          </defs>
          <path
            d="M28,54 C18,34 48,18 76,30 C92,14 128,16 144,32 C168,14 204,16 218,34 C244,14 278,16 294,34 C318,16 354,18 366,38 C392,28 408,48 390,68 C372,88 338,76 318,86 C296,96 266,78 242,88 C218,98 188,80 164,88 C138,96 106,78 84,86 C56,94 36,74 28,54 Z"
            fill="#3B8C20"
          />
          <path
            d="M28,54 C18,34 48,18 76,30 C92,14 128,16 144,32 C168,14 204,16 218,34 C244,14 278,16 294,34 C318,16 354,18 366,38 C392,28 408,48 390,68 C372,88 338,76 318,86 C296,96 266,78 242,88 C218,98 188,80 164,88 C138,96 106,78 84,86 C56,94 36,74 28,54 Z"
            fill="url(#patLettuce)"
            opacity="0.95"
          />
          <path
            d="M28,54 C18,34 48,18 76,30 C92,14 128,16 144,32 C168,14 204,16 218,34 C244,14 278,16 294,34 C318,16 354,18 366,38 C392,28 408,48 390,68 C372,88 338,76 318,86 C296,96 266,78 242,88 C218,98 188,80 164,88 C138,96 106,78 84,86 C56,94 36,74 28,54 Z"
            fill="url(#lettuceDepth)"
          />
        </svg>
      );

    case 'tomato':
      return (
        <svg viewBox="0 0 420 90" className="ff-layer-svg">
          <defs>
            <pattern id="patTomato" patternUnits="userSpaceOnUse" width="420" height="120">
              <image href={TEXTURES.tomato} x="0" y="-15" width="420" height="160" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <linearGradient id="tomDepth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF968A" stopOpacity="0.18" />
              <stop offset="65%" stopColor="#BD1515" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#5C0606" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          <g>
            <path d="M52,44 C52,28 214,28 214,44 L212,62 C212,76 54,76 54,62 Z" fill="#C91818" />
            <path d="M52,44 C52,28 214,28 214,44 L212,62 C212,76 54,76 54,62 Z" fill="url(#patTomato)" opacity="0.92" />
            <path d="M52,44 C52,28 214,28 214,44 L212,62 C212,76 54,76 54,62 Z" fill="url(#tomDepth)" />
            <ellipse cx="133" cy="40" rx="79" ry="14" fill="url(#patTomato)" />
            <ellipse cx="133" cy="40" rx="79" ry="14" fill="#FF6B5A" opacity="0.22" />
          </g>
          <g>
            <path d="M196,48 C196,32 368,32 368,48 L366,66 C366,80 198,80 198,66 Z" fill="#C91818" />
            <path d="M196,48 C196,32 368,32 368,48 L366,66 C366,80 198,80 198,66 Z" fill="url(#patTomato)" opacity="0.92" />
            <path d="M196,48 C196,32 368,32 368,48 L366,66 C366,80 198,80 198,66 Z" fill="url(#tomDepth)" />
            <ellipse cx="282" cy="44" rx="84" ry="15" fill="url(#patTomato)" />
            <ellipse cx="282" cy="44" rx="84" ry="15" fill="#FF6B5A" opacity="0.22" />
          </g>
        </svg>
      );

    case 'beef':
      return (
        <svg viewBox="0 0 420 112" className="ff-layer-svg">
          <defs>
            <pattern id="patBeef" patternUnits="userSpaceOnUse" width="420" height="140">
              <image href={TEXTURES.beef} x="0" y="-10" width="420" height="180" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <linearGradient id="pattyLighting" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#AA6444" stopOpacity="0.24" />
              <stop offset="48%" stopColor="#4A2010" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#1B0802" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path d="M36,42 C32,20 388,20 384,42 C390,62 384,84 358,90 C316,100 104,100 62,90 C36,84 30,62 36,42 Z" fill="#562614" />
          <path d="M36,42 C32,20 388,20 384,42 C390,62 384,84 358,90 C316,100 104,100 62,90 C36,84 30,62 36,42 Z" fill="url(#patBeef)" opacity="0.95" />
          <path d="M36,42 C32,20 388,20 384,42 C390,62 384,84 358,90 C316,100 104,100 62,90 C36,84 30,62 36,42 Z" fill="url(#pattyLighting)" />
          <g stroke="#1C0903" strokeWidth="6" strokeLinecap="round" opacity="0.62">
            <line x1="88" y1="30" x2="128" y2="46" />
            <line x1="152" y1="26" x2="196" y2="46" />
            <line x1="220" y1="26" x2="264" y2="46" />
            <line x1="286" y1="28" x2="326" y2="44" />
          </g>
        </svg>
      );

    case 'cheese':
      return (
        <svg viewBox="0 0 420 105" className="ff-layer-svg">
          <defs>
            <pattern id="patCheese" patternUnits="userSpaceOnUse" width="420" height="130">
              <image href={TEXTURES.cheese} x="0" y="-10" width="420" height="170" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <linearGradient id="cheddarMeltShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE666" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#B45309" stopOpacity="0.72" />
            </linearGradient>
          </defs>
          <path
            d="M42,26 C86,12 334,12 378,26 C388,36 378,52 356,56 C340,60 330,86 312,84 C294,82 288,54 268,58 C246,62 232,96 210,96 C188,96 176,58 152,58 C128,58 118,86 100,82 C82,78 78,56 58,52 C38,48 32,36 42,26 Z"
            fill="#F5A60A"
          />
          <path
            d="M42,26 C86,12 334,12 378,26 C388,36 378,52 356,56 C340,60 330,86 312,84 C294,82 288,54 268,58 C246,62 232,96 210,96 C188,96 176,58 152,58 C128,58 118,86 100,82 C82,78 78,56 58,52 C38,48 32,36 42,26 Z"
            fill="url(#patCheese)"
            opacity="0.72"
          />
          <path
            d="M42,26 C86,12 334,12 378,26 C388,36 378,52 356,56 C340,60 330,86 312,84 C294,82 288,54 268,58 C246,62 232,96 210,96 C188,96 176,58 152,58 C128,58 118,86 100,82 C82,78 78,56 58,52 C38,48 32,36 42,26 Z"
            fill="url(#cheddarMeltShade)"
          />
          <path d="M118,24 Q210,32 302,24" fill="none" stroke="#FFF9D6" strokeWidth="3.5" strokeLinecap="round" opacity="0.74" />
        </svg>
      );

    case 'sauce':
      return (
        <svg viewBox="0 0 420 78" className="ff-layer-svg">
          <defs>
            <linearGradient id="sauceRealGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FF914D" />
              <stop offset="50%" stopColor="#E6511A" />
              <stop offset="100%" stopColor="#B82A08" />
            </linearGradient>
          </defs>
          <path
            d="M68,36 C82,18 122,18 144,32 C168,46 190,14 218,24 C244,34 268,14 294,28 C318,40 340,22 352,36 C362,48 338,58 318,52 C298,46 286,66 268,62 C250,58 242,42 216,48 C192,54 176,68 158,60 C140,52 134,42 110,48 C88,54 58,48 68,36 Z"
            fill="url(#sauceRealGrad)"
          />
          <g fill="#2A1205" opacity="0.7">
            <circle cx="118" cy="36" r="1.9" />
            <circle cx="152" cy="44" r="1.6" />
            <circle cx="195" cy="34" r="2.1" />
            <circle cx="236" cy="40" r="1.7" />
            <circle cx="282" cy="38" r="1.9" />
            <circle cx="318" cy="42" r="1.6" />
          </g>
          <path
            d="M84,32 C104,22 126,26 146,36 M182,30 C200,20 222,26 240,34 M276,28 C298,22 320,30 338,36"
            fill="none"
            stroke="#FFF0E5"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.72"
          />
        </svg>
      );

    case 'top-bun':
      return (
        <svg viewBox="0 0 420 148" className="ff-layer-svg">
          <defs>
            <pattern id="patBunTop" patternUnits="userSpaceOnUse" width="420" height="170">
              <image href={TEXTURES.bun} x="0" y="0" width="420" height="220" preserveAspectRatio="xMidYMid slice" />
            </pattern>
            <radialGradient id="topBunRealLight" cx="40%" cy="26%" r="68%">
              <stop offset="0%" stopColor="#FFE6A3" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#D67922" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#4F1E04" stopOpacity="0.72" />
            </radialGradient>
          </defs>
          <path d="M44,108 C44,44 114,12 210,12 C306,12 376,44 376,108 C376,124 344,132 210,132 C76,132 44,124 44,108 Z" fill="#C96D1B" />
          <path d="M44,108 C44,44 114,12 210,12 C306,12 376,44 376,108 C376,124 344,132 210,132 C76,132 44,124 44,108 Z" fill="url(#patBunTop)" opacity="0.92" />
          <path d="M44,108 C44,44 114,12 210,12 C306,12 376,44 376,108 C376,124 344,132 210,132 C76,132 44,124 44,108 Z" fill="url(#topBunRealLight)" />
          <ellipse cx="176" cy="42" rx="80" ry="18" transform="rotate(-8 176 42)" fill="#FFF7DE" opacity="0.3" />
          {SEEDS.map((s, idx) => (
            <g key={idx} transform={`translate(${s.cx} ${s.cy}) rotate(${s.rot})`}>
              <ellipse cx="0" cy="1.3" rx="5.5" ry="2.6" fill="#5E2904" opacity="0.42" />
              <ellipse cx="0" cy="0" rx="5.2" ry="2.4" fill="#FFF7DF" />
              <ellipse cx="-1" cy="-0.6" rx="2.5" ry="1" fill="#FFFFFF" opacity="0.85" />
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}

export default function BurgerAssemblyLayers({
  playKey,
  exploded,
  reducedMotion,
}) {
  return (
    <div
      key={playKey}
      className={`ff-assembly-layers ${exploded ? 'is-exploded' : ''}`}
    >
      {LAYERS.map((layer) => {
        const yPos = exploded ? layer.explodeY : layer.restY;
        return (
          <div
            key={layer.id}
            className="ff-layer-item"
            style={{
              zIndex: layer.zIndex,
              transform: `translate3d(-50%, ${yPos}px, ${layer.zDepth}px)`,
            }}
          >
            <div
              className={reducedMotion ? '' : 'ff-layer-drop'}
              style={
                reducedMotion
                  ? undefined
                  : { animationDelay: `${layer.delayMs}ms` }
              }
            >
              {renderPhotoLayerSvg(layer.id)}
            </div>

            {exploded && (
              <div className={`ff-layer-callout is-${layer.side}`}>
                <span className="ff-layer-dot" />
                <span>{layer.label}</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
