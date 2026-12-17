import React from 'react';
import { Music, Pause } from 'lucide-react';
import type { FestivalTheme, SceneType } from '../utils/festivalTheme';

interface FestivalBannerProps {
  theme: FestivalTheme;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

function PanoramaArtwork({ scene }: { scene: SceneType }) {
  switch (scene) {
    case 'christmas':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="xmasSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064E3B" />
              <stop offset="55%" stopColor="#14532D" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#xmasSky)" />
          {/* Northern-lights soft ribbon */}
          <path d="M0 55 Q220 12 430 50 T800 28 L800 0 L0 0 Z" fill="#34D399" fillOpacity="0.14" />
          {/* Crescent moon & stars */}
          <circle cx="675" cy="36" r="16" fill="#FEF08A" fillOpacity="0.9" />
          <circle cx="682" cy="33" r="14" fill="#14532D" />
          {[
            [110, 22], [190, 38], [320, 18], [470, 28], [580, 19], [740, 24],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill="#FEF9C3" className="festival-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
          ))}
          {/* Snowy rolling hills */}
          <path d="M0 140 L0 102 Q200 72 420 106 T800 92 L800 140 Z" fill="#E2E8F0" fillOpacity="0.25" />
          <path d="M0 140 L0 116 Q260 94 520 118 T800 110 L800 140 Z" fill="#FFFFFF" fillOpacity="0.32" />
          {/* Cozy lit cabin */}
          <g transform="translate(520, 68)">
            <rect x="6" y="18" width="44" height="28" rx="2" fill="#7C2D12" />
            <polygon points="0,20 28,0 56,20" fill="#991B1B" />
            <polygon points="-2,20 28,-2 58,20 53,22 28,4 3,22" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="20" y="25" width="12" height="12" rx="1.5" fill="#FDE047" />
            <rect x="38" y="3" width="6" height="10" fill="#78350F" />
          </g>
          {/* Decorated Pine Trees */}
          {[430, 470, 600, 645, 725].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${idx % 2 === 0 ? 54 : 66})`}>
              <polygon points="22,0 44,44 0,44" fill="#15803D" />
              <polygon points="22,18 48,66 -4,66" fill="#166534" />
              <polygon points="22,0 30,15 14,15" fill="#FFFFFF" fillOpacity="0.85" />
              <circle cx="22" cy="24" r="2.2" fill="#FBBF24" />
              <circle cx="15" cy="44" r="2.2" fill="#EF4444" />
              <circle cx="30" cy="50" r="2.2" fill="#38BDF8" />
            </g>
          ))}
          {/* Top festive string lights */}
          <path d="M0 10 Q180 34 360 12 T720 16 L800 10" fill="none" stroke="#166534" strokeWidth="2" />
          {[95, 220, 355, 490, 625, 755].map((x, i) => (
            <circle key={i} cx={x} cy={i % 2 === 0 ? 22 : 14} r="4.5" fill={['#EF4444', '#FBBF24', '#38BDF8'][i % 3]} className="festival-twinkle" style={{ animationDelay: `${i * 0.5}s` }} />
          ))}
        </svg>
      );

    case 'lunar-new-year':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="lnySky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7F1D1D" />
              <stop offset="55%" stopColor="#BE123C" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#lnySky)" />
          {/* Golden Fireworks */}
          {[
            { cx: 530, cy: 42, r: 24 },
            { cx: 635, cy: 32, r: 18 },
          ].map((fw, idx) => (
            <g key={idx} className="festival-twinkle" style={{ animationDelay: `${idx * 0.8}s` }}>
              <circle cx={fw.cx} cy={fw.cy} r={fw.r} fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="3 6" />
              <circle cx={fw.cx} cy={fw.cy} r={fw.r * 0.5} fill="#FBBF24" fillOpacity="0.28" />
            </g>
          ))}
          {/* Auspicious golden clouds */}
          <path d="M0 140 L0 105 Q190 78 390 108 T800 94 L800 140 Z" fill="#F59E0B" fillOpacity="0.28" />
          <path d="M0 140 L0 120 Q240 96 490 122 T800 112 L800 140 Z" fill="#FEF08A" fillOpacity="0.22" />
          {/* Ornate Red-Gold Lanterns on right */}
          {[690, 745].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${idx === 0 ? 0 : 12})`}>
              <line x1="0" y1="0" x2="0" y2="24" stroke="#FDE047" strokeWidth="2" />
              <ellipse cx="0" cy="44" rx="18" ry="16" fill="#DC2626" stroke="#FBBF24" strokeWidth="1.5" />
              <rect x="-8" y="25" width="16" height="4" rx="1" fill="#FBBF24" />
              <rect x="-8" y="59" width="16" height="4" rx="1" fill="#FBBF24" />
              <line x1="0" y1="63" x2="0" y2="86" stroke="#FBBF24" strokeWidth="2.5" />
            </g>
          ))}
        </svg>
      );

    case 'mid-autumn':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="moonSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E1B4B" />
              <stop offset="60%" stopColor="#3730A3" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#moonSky)" />
          {/* Luminous Full Moon */}
          <circle cx="670" cy="54" r="56" fill="#FBBF24" fillOpacity="0.22" />
          <circle cx="670" cy="54" r="34" fill="#FEF08A" />
          {/* Jade Rabbit silhouette on moon */}
          <ellipse cx="674" cy="60" rx="8" ry="6" fill="#F59E0B" fillOpacity="0.35" />
          <circle cx="668" cy="54" r="4" fill="#F59E0B" fillOpacity="0.35" />
          {/* Drifting cloud & hills */}
          <path d="M585 76 Q615 62 645 76 T710 74" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M0 140 L0 105 Q220 75 450 108 T800 95 L800 140 Z" fill="#312E81" fillOpacity="0.45" />
          {[140, 260, 390, 490, 560, 755].map((x, i) => (
            <circle key={i} cx={x} cy={18 + (i % 3) * 14} r="1.8" fill="#FEF9C3" className="festival-twinkle" style={{ animationDelay: `${i * 0.45}s` }} />
          ))}
        </svg>
      );

    case 'cherry-blossom':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="sakuraSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9D174D" />
              <stop offset="55%" stopColor="#DB2777" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#sakuraSky)" />
          <path d="M0 140 L0 104 Q220 76 460 108 T800 92 L800 140 Z" fill="#FDF2F8" fillOpacity="0.24" />
          {/* Sakura branch canopy on right */}
          <path d="M800 26 Q690 48 590 28 Q530 16 490 38" fill="none" stroke="#831843" strokeWidth="5" strokeLinecap="round" strokeOpacity="0.65" />
          {[
            [520, 30, 12], [565, 24, 15], [615, 34, 14], [668, 28, 16], [720, 38, 13], [765, 24, 15],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#FBCFE8' : '#FCE7F3'} fillOpacity="0.88" />
          ))}
        </svg>
      );

    case 'midsummer-ocean':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="oceanSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E7490" />
              <stop offset="55%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#oceanSky)" />
          <circle cx="715" cy="38" r="24" fill="#FDE047" fillOpacity="0.85" />
          {/* Sailboat */}
          <g transform="translate(575, 58)">
            <polygon points="18,0 18,32 0,32" fill="#FFFFFF" fillOpacity="0.92" />
            <polygon points="20,6 20,32 34,32" fill="#FEF08A" fillOpacity="0.88" />
            <polygon points="-2,34 38,34 32,42 4,42" fill="#F97316" />
          </g>
          <path d="M0 140 L0 98 Q140 82 280 98 T560 98 T800 94 L800 140 Z" fill="#E0F2FE" fillOpacity="0.28" />
          <path d="M0 140 L0 114 Q180 100 360 114 T720 114 L800 112 L800 140 Z" fill="#FFFFFF" fillOpacity="0.24" />
        </svg>
      );

    case 'april-spring':
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="aprSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0369A1" />
              <stop offset="55%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect width="800" height="140" fill="url(#aprSky)" />
          {/* Rainbow */}
          <path d="M470 132 A130 130 0 0 1 730 132" fill="none" stroke="#FB7185" strokeWidth="6" strokeOpacity="0.55" />
          <path d="M480 132 A120 120 0 0 1 720 132" fill="none" stroke="#FBBF24" strokeWidth="6" strokeOpacity="0.55" />
          <path d="M490 132 A110 110 0 0 1 710 132" fill="none" stroke="#34D399" strokeWidth="6" strokeOpacity="0.55" />
          <path d="M500 132 A100 100 0 0 1 700 132" fill="none" stroke="#38BDF8" strokeWidth="6" strokeOpacity="0.55" />
          {/* Clouds & green meadow */}
          <path d="M0 140 L0 108 Q220 82 460 108 T800 100 L800 140 Z" fill="#6EE7B7" fillOpacity="0.3" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 800 140" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full pointer-events-none">
          <rect width="800" height="140" fill="transparent" />
          <circle cx="670" cy="40" r="46" fill="#FFFFFF" fillOpacity="0.12" />
          <circle cx="735" cy="70" r="32" fill="#FFFFFF" fillOpacity="0.1" />
          <path d="M0 140 L0 104 Q240 76 480 106 T800 94 L800 140 Z" fill="#FFFFFF" fillOpacity="0.14" />
        </svg>
      );
  }
}

export function FestivalBanner({ theme, isMusicPlaying, onToggleMusic }: FestivalBannerProps) {
  return (
    <div
      style={{ background: theme.bannerGradient }}
      className="relative overflow-hidden mb-2.5 md:mb-4 rounded-2xl px-4 py-3 md:px-6 md:py-4 text-white shadow-lg border border-white/20 min-h-[82px] md:min-h-[104px] flex items-center justify-between gap-3"
    >
      <PanoramaArtwork scene={theme.id} />

      <div className="relative z-10 min-w-0 flex flex-col gap-0.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-xs md:text-sm font-black tracking-tight border border-white/20 shadow-xs">
            {theme.badge}
          </span>
          <span className="hidden sm:inline text-xs font-bold text-white/90 drop-shadow-xs">
            ♪ {theme.songTitle}
          </span>
        </div>
        <p className="text-[11px] md:text-xs font-bold text-white/90 truncate drop-shadow-xs mt-0.5">
          {theme.subtitle}
        </p>
        <span className="sm:hidden text-[10px] font-bold text-white/80 truncate">
          ♪ {theme.songTitle}
        </span>
      </div>

      <button
        type="button"
        onClick={onToggleMusic}
        className={`relative z-10 shrink-0 flex items-center gap-2 px-3.5 py-2 md:px-4 md:py-2.5 rounded-full text-xs md:text-sm font-black transition-all active:scale-95 border shadow-md cursor-pointer ${
          isMusicPlaying
            ? 'bg-white text-stone-900 border-white'
            : 'bg-black/25 hover:bg-black/35 text-white border-white/30 backdrop-blur-md'
        }`}
      >
        {isMusicPlaying ? (
          <>
            <span className="flex items-end gap-0.5 h-3.5">
              <span className="w-1 bg-emerald-600 rounded-full animate-pulse h-2" />
              <span className="w-1 bg-emerald-600 rounded-full animate-bounce h-3.5" />
              <span className="w-1 bg-emerald-600 rounded-full animate-pulse h-2.5" />
            </span>
            <span>播放中</span>
            <Pause size={13} className="opacity-70" />
          </>
        ) : (
          <>
            <Music size={15} />
            <span>播節慶曲</span>
          </>
        )}
      </button>
    </div>
  );
}
