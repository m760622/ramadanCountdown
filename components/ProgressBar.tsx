import React, { useMemo } from 'react';
import { CONFIG } from '../constants';
import { useCurrentTime } from '../hooks/useCurrentTime';

const ProgressBar: React.FC = () => {
  const now = useCurrentTime();

  const progressPercentage = useMemo(() => {
    const start = CONFIG.startDate.getTime();
    const target = CONFIG.targetDate.getTime();
    const current = now.getTime();

    if (current < start) return 0;
    if (current > target) return 100;

    const totalDuration = target - start;
    const elapsed = current - start;

    return Math.min(100, Math.max(0, (elapsed / totalDuration) * 100));
  }, [now]);

  return (
    <div className="w-full max-w-[400px] mt-8 px-4">
      <div className="flex justify-between items-end mb-2 text-xs font-kufi tracking-wider">
        <span className="text-theme-secondary">1 RAJAB 1447</span>
        <span className="text-neon-cyan drop-shadow-[0_0_5px_rgb(var(--neon-accent-rgb))] font-bold">{progressPercentage.toFixed(2)}%</span>
        <span className="text-neon-gold font-bold">RAMADAN</span>
      </div>

      {/* Container for the bar */}
      <div className="relative h-7 w-full bg-theme-panel border border-theme rounded-sm overflow-hidden box-border group ring-1 ring-white/5 shadow-inner">

        {/* Background Grid Pattern (Ladder Effect Base) */}
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 14px, #fff 15px)'
          }}
        />

        {/* The Fill */}
        <div
          className="absolute top-0 left-0 h-full bg-neon-cyan z-10 transition-all duration-1000 ease-out overflow-visible"
          style={{
            width: `${progressPercentage}%`,
            boxShadow: '0 0 20px rgb(var(--neon-accent-rgb), 0.4)'
          }}
        >
          {/* Pulsing Inner Glow (Breathing Effect) */}
          <div
            className="absolute inset-0 bg-white/20 animate-pulse mix-blend-overlay"
            style={{ animationDuration: '2s' }}
          />

          {/* Shimmer Effect Overlay - Narrower and Sharper */}
          <div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-shimmer"
            style={{ width: '150px' }}
          ></div>

          {/* The Rungs (Ladder Effect Overlay on Fill) */}
          <div
            className="absolute inset-0 h-full w-full opacity-40"
            style={{
              background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(0,0,0,0.6) 10px, rgba(0,0,0,0.6) 12px)'
            }}
          />

          {/* Leading Edge Pointer Glow */}
          <div className="absolute top-0 right-0 h-full w-[2px] bg-white shadow-[0_0_15px_#fff,0_0_5px_rgb(var(--neon-accent-rgb))] z-30" />
        </div>

        {/* Global Reflective Shine Layer */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-white/10 via-transparent to-black/20 pointer-events-none" />
      </div>

      {/* Early Stage Visual Indicator (< 10%) */}
      {progressPercentage < 10 && (
        <div className="mt-3 flex justify-center animate-pulse">
          <span className="text-[9px] font-kufi tracking-[0.2em] text-neon-gold/80 uppercase border-b border-neon-gold/30 pb-0.5">
            ⚠ Early Preparation Phase
          </span>
        </div>
      )}

      {/* Footer Info (Simple Timeline Label) */}
      <div className="text-center mt-4 flex items-center justify-center space-x-3 opacity-60 hover:opacity-100 transition-opacity">
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-gray-600" />
        <div className="text-[9px] text-theme-secondary font-kufi uppercase tracking-[0.3em]">
          Timeline to Sanctity
        </div>
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-gray-600" />
      </div>
    </div>
  );
};

export default ProgressBar;