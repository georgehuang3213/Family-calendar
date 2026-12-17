import React from 'react';
import type { FestivalTheme } from '../utils/festivalTheme';

interface FestivalBackdropProps {
  theme: FestivalTheme;
  isElderlyMode: boolean;
}

const PARTICLE_SLOTS = [
  { left: '5%', top: '10%', size: 16, duration: 14, delay: -2 },
  { left: '14%', top: '48%', size: 14, duration: 18, delay: -9 },
  { left: '22%', top: '22%', size: 18, duration: 16, delay: -5 },
  { left: '31%', top: '70%', size: 13, duration: 20, delay: -12 },
  { left: '40%', top: '14%', size: 15, duration: 15, delay: -3 },
  { left: '50%', top: '55%', size: 17, duration: 19, delay: -11 },
  { left: '59%', top: '28%', size: 14, duration: 17, delay: -6 },
  { left: '68%', top: '78%', size: 16, duration: 21, delay: -14 },
  { left: '76%', top: '16%', size: 18, duration: 15, delay: -4 },
  { left: '84%', top: '50%', size: 14, duration: 18, delay: -8 },
  { left: '91%', top: '24%', size: 15, duration: 16, delay: -7 },
  { left: '95%', top: '68%', size: 16, duration: 22, delay: -15 },
];

export function FestivalBackdrop({ theme, isElderlyMode }: FestivalBackdropProps) {
  if (isElderlyMode) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
    >
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{ background: theme.accentGlowStyle }}
      />
      {PARTICLE_SLOTS.map((slot, idx) => {
        const symbol = theme.particles[idx % theme.particles.length];
        const isFall = theme.motionMode === 'fall';
        return (
          <span
            key={`${theme.id}-${idx}`}
            className={isFall ? 'festival-particle-fall absolute' : 'festival-particle-float absolute'}
            style={{
              left: slot.left,
              top: isFall ? '-8vh' : slot.top,
              fontSize: `${slot.size}px`,
              animationDuration: `${isFall ? slot.duration : Math.round(slot.duration * 0.45)}s`,
              animationDelay: `${slot.delay}s`,
              willChange: 'transform, opacity',
            }}
          >
            {symbol}
          </span>
        );
      })}
    </div>
  );
}
