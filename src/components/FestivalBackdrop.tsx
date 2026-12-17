import React from 'react';
import type { FestivalTheme, SceneType } from '../utils/festivalTheme';

interface FestivalBackdropProps {
  theme: FestivalTheme;
  isDarkMode: boolean;
  isElderlyMode: boolean;
}

const PARTICLE_SLOTS = [
  { left: '4%', top: '12%', size: 16, duration: 13, delay: -2 },
  { left: '9%', top: '55%', size: 12, duration: 17, delay: -9 },
  { left: '14%', top: '28%', size: 20, duration: 15, delay: -5 },
  { left: '19%', top: '76%', size: 14, duration: 19, delay: -12 },
  { left: '25%', top: '16%', size: 15, duration: 14, delay: -3 },
  { left: '31%', top: '62%', size: 18, duration: 18, delay: -10 },
  { left: '37%', top: '34%', size: 11, duration: 16, delay: -6 },
  { left: '43%', top: '82%', size: 16, duration: 20, delay: -14 },
  { left: '49%', top: '20%', size: 19, duration: 14, delay: -4 },
  { left: '55%', top: '66%', size: 13, duration: 17, delay: -8 },
  { left: '61%', top: '14%', size: 15, duration: 15, delay: -7 },
  { left: '67%', top: '48%', size: 21, duration: 19, delay: -13 },
  { left: '73%', top: '26%', size: 12, duration: 16, delay: -1 },
  { left: '79%', top: '72%', size: 17, duration: 21, delay: -15 },
  { left: '85%', top: '18%', size: 18, duration: 14, delay: -6 },
  { left: '90%', top: '52%', size: 13, duration: 18, delay: -11 },
  { left: '94%', top: '32%', size: 16, duration: 16, delay: -4 },
  { left: '97%', top: '80%', size: 14, duration: 20, delay: -9 },
];

function renderVectorParticle(scene: SceneType, color: string, size: number) {
  switch (scene) {
    case 'christmas':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
          <circle cx="12" cy="12" r="2.2" fill={color} />
        </svg>
      );
    case 'cherry-blossom':
    case 'mothers-day':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M12 2c2.5 3.5 3 7 0 9-3-2-2.5-5.5 0-9z" opacity="0.9" />
          <path d="M22 12c-3.5 2.5-7 3-9 0 2-3 5.5-2.5 9 0z" opacity="0.85" />
          <path d="M12 22c-2.5-3.5-3-7 0-9 3 2 2.5 5.5 0 9z" opacity="0.9" />
          <path d="M2 12c3.5-2.5 7-3 9 0-2 3-5.5 2.5-9 0z" opacity="0.85" />
          <circle cx="12" cy="12" r="2.2" fill="#FDE047" />
        </svg>
      );
    case 'october-autumn':
    case 'november-harvest':
    case 'dragon-boat':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M12 2C8 6 5 11 7 16c1.5 2.5 3.5 3.5 5 4 1.5-.5 3.5-1.5 5-4 2-5-1-10-5-14z" opacity="0.85" />
          <path d="M12 5v17" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        </svg>
      );
    case 'midsummer-ocean':
    case 'april-spring':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.6" />
          <circle cx="9" cy="9" r="2.2" fill="#FFFFFF" fillOpacity="0.7" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6z" opacity="0.85" />
        </svg>
      );
  }
}

function SceneIllustrations({ scene, isDarkMode }: { scene: SceneType; isDarkMode: boolean }) {
  const op = isDarkMode ? 0.28 : 0.62;

  if (scene === 'christmas') {
    return (
      <>
        {/* Top festive light garland */}
        <svg className="absolute top-12 md:top-16 left-0 w-full h-24 pointer-events-none" viewBox="0 0 1200 110" preserveAspectRatio="none" style={{ opacity: op + 0.15 }}>
          <path d="M0 14 Q 150 68, 300 18 T 600 22 T 900 18 T 1200 14" fill="none" stroke="#166534" strokeWidth="3.5" />
          {[
            { cx: 110, cy: 40, c: '#EF4444' },
            { cx: 210, cy: 36, c: '#FBBF24' },
            { cx: 340, cy: 24, c: '#22C55E' },
            { cx: 460, cy: 36, c: '#EF4444' },
            { cx: 590, cy: 22, c: '#FBBF24' },
            { cx: 730, cy: 36, c: '#38BDF8' },
            { cx: 860, cy: 26, c: '#EF4444' },
            { cx: 1010, cy: 38, c: '#FBBF24' },
            { cx: 1120, cy: 28, c: '#22C55E' },
          ].map((b, i) => (
            <g key={i} className="festival-twinkle" style={{ animationDelay: `${i * 0.4}s` }}>
              <circle cx={b.cx} cy={b.cy} r="13" fill={b.c} fillOpacity="0.22" />
              <circle cx={b.cx} cy={b.cy} r="6.5" fill={b.c} />
            </g>
          ))}
        </svg>
        {/* Bottom snowy pine silhouette */}
        <svg className="absolute bottom-0 left-0 w-full h-36 md:h-48 pointer-events-none" viewBox="0 0 1200 180" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 180 L0 130 Q300 95 600 135 T1200 120 L1200 180 Z" fill={isDarkMode ? '#1E293B' : '#BAE6FD'} fillOpacity="0.45" />
          {[60, 145, 230, 960, 1055, 1140].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, ${idx % 2 === 0 ? 55 : 70})`}>
              <polygon points="35,0 70,58 0,58" fill="#15803D" fillOpacity="0.55" />
              <polygon points="35,28 78,92 -8,92" fill="#166534" fillOpacity="0.6" />
              <polygon points="35,0 48,22 22,22" fill="#FFFFFF" fillOpacity="0.85" />
            </g>
          ))}
        </svg>
      </>
    );
  }

  if (scene === 'lunar-new-year' || scene === 'lantern-spring') {
    return (
      <>
        {/* Top Hanging Red Lanterns */}
        <svg className="absolute top-12 md:top-16 left-2 w-32 md:w-44 h-44 pointer-events-none" viewBox="0 0 160 180" style={{ opacity: op + 0.15 }}>
          <line x1="45" y1="0" x2="45" y2="35" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="45" cy="64" rx="26" ry="24" fill="#DC2626" />
          <rect x="33" y="37" width="24" height="6" rx="2" fill="#F59E0B" />
          <rect x="33" y="85" width="24" height="6" rx="2" fill="#F59E0B" />
          <line x1="45" y1="91" x2="45" y2="122" stroke="#F59E0B" strokeWidth="3" />
          <line x1="115" y1="0" x2="115" y2="55" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="115" cy="80" rx="21" ry="19" fill="#E11D48" />
          <rect x="105" y="58" width="20" height="5" rx="2" fill="#FBBF24" />
          <rect x="105" y="96" width="20" height="5" rx="2" fill="#FBBF24" />
          <line x1="115" y1="101" x2="115" y2="128" stroke="#FBBF24" strokeWidth="2.5" />
        </svg>
        <svg className="absolute top-12 md:top-16 right-2 w-32 md:w-44 h-44 pointer-events-none" viewBox="0 0 160 180" style={{ opacity: op + 0.15 }}>
          <line x1="115" y1="0" x2="115" y2="35" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="115" cy="64" rx="26" ry="24" fill="#DC2626" />
          <rect x="103" y="37" width="24" height="6" rx="2" fill="#F59E0B" />
          <rect x="103" y="85" width="24" height="6" rx="2" fill="#F59E0B" />
          <line x1="115" y1="91" x2="115" y2="122" stroke="#F59E0B" strokeWidth="3" />
        </svg>
        {/* Bottom golden auspicious clouds */}
        <svg className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" viewBox="0 0 1200 140" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 140 L0 95 Q160 55 320 98 T640 92 T960 96 T1200 88 L1200 140 Z" fill="#F59E0B" fillOpacity="0.22" />
          <path d="M0 140 L0 115 Q200 85 420 118 T850 110 T1200 116 L1200 140 Z" fill="#E11D48" fillOpacity="0.16" />
        </svg>
      </>
    );
  }

  if (scene === 'mid-autumn') {
    return (
      <>
        {/* Giant glowing Full Moon */}
        <svg className="absolute top-16 right-4 md:right-12 w-44 md:w-64 h-44 md:h-64 pointer-events-none" viewBox="0 0 220 220" style={{ opacity: op + 0.15 }}>
          <defs>
            <radialGradient id="fullMoonGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="110" cy="110" r="105" fill="url(#fullMoonGlow)" />
          <circle cx="110" cy="110" r="54" fill="#FEF9C3" />
          <path d="M30 135 Q65 118 98 135 T175 132" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.45" />
        </svg>
        <svg className="absolute bottom-0 left-0 w-full h-36 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 150 L0 110 Q280 55 580 108 T1200 95 L1200 150 Z" fill="#4338CA" fillOpacity="0.22" />
        </svg>
      </>
    );
  }

  if (scene === 'midsummer-ocean' || scene === 'april-spring') {
    return (
      <>
        {/* Sunburst / Rainbow */}
        {scene === 'april-spring' ? (
          <svg className="absolute top-16 right-0 w-72 md:w-96 h-48 pointer-events-none" viewBox="0 0 360 180" style={{ opacity: op }}>
            <path d="M40 170 A140 140 0 0 1 320 170" fill="none" stroke="#FB7185" strokeWidth="10" strokeOpacity="0.45" />
            <path d="M54 170 A126 126 0 0 1 306 170" fill="none" stroke="#FBBF24" strokeWidth="10" strokeOpacity="0.45" />
            <path d="M68 170 A112 112 0 0 1 292 170" fill="none" stroke="#34D399" strokeWidth="10" strokeOpacity="0.45" />
            <path d="M82 170 A98 98 0 0 1 278 170" fill="none" stroke="#38BDF8" strokeWidth="10" strokeOpacity="0.45" />
          </svg>
        ) : (
          <svg className="absolute top-14 right-4 w-44 h-44 pointer-events-none" viewBox="0 0 180 180" style={{ opacity: op + 0.1 }}>
            <circle cx="110" cy="70" r="42" fill="#FDE047" fillOpacity="0.65" />
            <circle cx="110" cy="70" r="68" fill="#FBBF24" fillOpacity="0.2" />
          </svg>
        )}
        {/* Bottom rolling ocean / meadow waves */}
        <svg className="absolute bottom-0 left-0 w-full h-36 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 150 L0 85 Q180 45 360 85 T720 85 T1080 85 T1200 75 L1200 150 Z" fill={scene === 'april-spring' ? '#34D399' : '#0EA5E9'} fillOpacity="0.24" />
          <path d="M0 150 L0 110 Q220 75 440 110 T880 110 T1200 102 L1200 150 Z" fill={scene === 'april-spring' ? '#10B981' : '#0284C7'} fillOpacity="0.2" />
        </svg>
      </>
    );
  }

  if (scene === 'cherry-blossom' || scene === 'mothers-day' || scene === 'october-autumn' || scene === 'november-harvest') {
    const branchColor = scene === 'cherry-blossom' || scene === 'mothers-day' ? '#9D174D' : '#7C2D12';
    const blossomA = scene === 'cherry-blossom' ? '#F472B6' : scene === 'mothers-day' ? '#FB7185' : scene === 'october-autumn' ? '#EA580C' : '#F59E0B';
    const blossomB = scene === 'cherry-blossom' ? '#FBCFE8' : scene === 'mothers-day' ? '#FDA4AF' : scene === 'october-autumn' ? '#DC2626' : '#FBBF24';

    return (
      <>
        <svg className="absolute top-12 md:top-16 left-0 w-52 md:w-72 h-44 pointer-events-none" viewBox="0 0 260 180" style={{ opacity: op }}>
          <path d="M-10 15 Q80 45 170 25 Q210 18 240 42" fill="none" stroke={branchColor} strokeWidth="5" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M60 32 Q100 68 145 78" fill="none" stroke={branchColor} strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.4" />
          {[
            { cx: 52, cy: 26, r: 13, c: blossomA },
            { cx: 95, cy: 36, r: 16, c: blossomB },
            { cx: 145, cy: 26, r: 12, c: blossomA },
            { cx: 195, cy: 30, r: 15, c: blossomB },
            { cx: 118, cy: 70, r: 14, c: blossomA },
            { cx: 152, cy: 82, r: 11, c: blossomB },
          ].map((f, i) => (
            <circle key={i} cx={f.cx} cy={f.cy} r={f.r} fill={f.c} fillOpacity="0.72" />
          ))}
        </svg>
        <svg className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" viewBox="0 0 1200 140" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 140 L0 95 Q320 55 640 100 T1200 88 L1200 140 Z" fill={blossomA} fillOpacity="0.18" />
        </svg>
      </>
    );
  }

  if (scene === 'dragon-boat') {
    return (
      <>
        <svg className="absolute top-16 left-0 w-36 h-80 pointer-events-none" viewBox="0 0 140 320" style={{ opacity: op }}>
          <path d="M24 0 Q30 160 18 320" fill="none" stroke="#059669" strokeWidth="6" strokeOpacity="0.45" />
          <path d="M52 0 Q46 160 58 320" fill="none" stroke="#10B981" strokeWidth="4" strokeOpacity="0.4" />
          {[50, 130, 210].map((y, idx) => (
            <g key={idx}>
              <ellipse cx="42" cy={y} rx="18" ry="5" transform={`rotate(-22 42 ${y})`} fill="#10B981" fillOpacity="0.55" />
              <ellipse cx="72" cy={y + 24} rx="16" ry="4.5" transform={`rotate(18 72 ${y + 24})`} fill="#34D399" fillOpacity="0.55" />
            </g>
          ))}
        </svg>
        <svg className="absolute bottom-0 left-0 w-full h-32 pointer-events-none" viewBox="0 0 1200 140" preserveAspectRatio="none" style={{ opacity: op }}>
          <path d="M0 140 L0 95 Q240 60 480 95 T960 95 T1200 90 L1200 140 Z" fill="#10B981" fillOpacity="0.22" />
        </svg>
      </>
    );
  }

  // new-year / fathers-day default radiant horizon
  return (
    <svg className="absolute bottom-0 left-0 w-full h-36 pointer-events-none" viewBox="0 0 1200 150" preserveAspectRatio="none" style={{ opacity: op }}>
      <path d="M0 150 L0 100 Q300 50 600 100 T1200 88 L1200 150 Z" fill={scene === 'new-year' ? '#F59E0B' : '#3B82F6'} fillOpacity="0.18" />
    </svg>
  );
}

const FOREGROUND_SLOTS = [
  { left: '2%', top: '18%', size: 14, duration: 15, delay: -3 },
  { left: '7%', top: '64%', size: 12, duration: 19, delay: -11 },
  { left: '92%', top: '22%', size: 15, duration: 16, delay: -6 },
  { left: '95%', top: '68%', size: 13, duration: 20, delay: -13 },
  { left: '15%', top: '8%', size: 11, duration: 17, delay: -8 },
  { left: '84%', top: '12%', size: 12, duration: 14, delay: -2 },
];

export function FestivalForegroundParticles({
  theme,
  isElderlyMode,
}: {
  theme: FestivalTheme;
  isElderlyMode: boolean;
}) {
  if (isElderlyMode) return null;
  const isFall = theme.motionMode === 'fall';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-30 opacity-60"
    >
      {FOREGROUND_SLOTS.map((slot, idx) => {
        const color = theme.particleColors[idx % theme.particleColors.length];
        return (
          <span
            key={`fg-${theme.id}-${idx}`}
            className={isFall ? 'festival-particle-fall absolute' : 'festival-particle-float absolute'}
            style={{
              left: slot.left,
              top: isFall ? '-8vh' : slot.top,
              animationDuration: `${isFall ? slot.duration : Math.round(slot.duration * 0.45)}s`,
              animationDelay: `${slot.delay}s`,
              willChange: 'transform, opacity',
            }}
          >
            {renderVectorParticle(theme.id, color, slot.size)}
          </span>
        );
      })}
    </div>
  );
}

export function FestivalBackdrop({ theme, isDarkMode, isElderlyMode }: FestivalBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0 transition-all duration-700"
      style={{
        background: isDarkMode ? theme.pageGradientDark : theme.pageGradientLight,
      }}
    >
      {!isElderlyMode && (
        <>
          <SceneIllustrations scene={theme.id} isDarkMode={isDarkMode} />
          {PARTICLE_SLOTS.map((slot, idx) => {
            const color = theme.particleColors[idx % theme.particleColors.length];
            const isFall = theme.motionMode === 'fall';
            return (
              <span
                key={`${theme.id}-${idx}`}
                className={isFall ? 'festival-particle-fall absolute' : 'festival-particle-float absolute'}
                style={{
                  left: slot.left,
                  top: isFall ? '-10vh' : slot.top,
                  animationDuration: `${isFall ? slot.duration : Math.round(slot.duration * 0.48)}s`,
                  animationDelay: `${slot.delay}s`,
                  willChange: 'transform, opacity',
                }}
              >
                {renderVectorParticle(theme.id, color, slot.size)}
              </span>
            );
          })}
        </>
      )}
    </div>
  );
}
