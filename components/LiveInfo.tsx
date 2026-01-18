import React from 'react';
import { useCurrentTime } from '../hooks/useCurrentTime';

const LiveInfo: React.FC = () => {
  const now = useCurrentTime();

  const dateStringAr = new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const hijriDateString = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now);

  const dateStringEn = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(now);

  const timeString = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  return (
    <div className="flex flex-col items-center justify-center space-y-2 mb-6 opacity-90 w-full">
      {/* Hijri Date - Radiant Neon Style with Animation */}
      <div
        className="font-cairo text-neon-gold text-xl font-bold tracking-wide animate-radiance"
        dir="rtl"
        style={{
          textShadow: `
            0 0 5px #fff,
            0 0 12px rgb(var(--neon-secondary-rgb)),
            0 0 20px rgb(var(--neon-secondary-rgb), 0.7),
            0 0 35px rgb(var(--neon-secondary-rgb), 0.4)
          `
        }}
      >
        {hijriDateString}
      </div>

      {/* Arabic Date - Clean with subtle glow */}
      <div
        className="font-cairo text-theme-primary text-base font-medium tracking-wide"
        dir="rtl"
        style={{
          textShadow: '0 0 8px rgba(255, 255, 255, 0.2)'
        }}
      >
        {dateStringAr}
      </div>

      <div className="flex items-center space-x-2 text-theme-secondary font-kufi text-xs mt-1">
        <span>{dateStringEn}</span>
        <span className="text-neon-cyan">•</span>
        <span className="tabular-nums tracking-wider text-theme-primary shadow-neon-cyan drop-shadow-sm font-bold">
          {timeString}
        </span>
      </div>
    </div>
  );
};

export default LiveInfo;