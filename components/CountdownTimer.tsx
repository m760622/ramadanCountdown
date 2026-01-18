import React, { useEffect, useRef } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { CONFIG } from '../constants';

interface CountdownTimerProps {
  onComplete?: () => void;
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ onComplete }) => {
  const timeLeft = useCountdown(CONFIG.targetDate);
  const hasPlayedSound = useRef(false);

  // Sound Effect Logic: Plays when countdown reaches zero
  useEffect(() => {
    const isComplete =
      timeLeft.days === 0 &&
      timeLeft.hours === 0 &&
      timeLeft.minutes === 0 &&
      timeLeft.seconds === 0;

    if (isComplete && !hasPlayedSound.current) {
      playFuturisticChime();
      hasPlayedSound.current = true;
      if (onComplete) {
        onComplete();
      }
    }
  }, [timeLeft, onComplete]);

  // Web Audio API Synth implementation
  const playFuturisticChime = () => {
    try {
      // Create audio context
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Master gain
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.3; // Volume
      masterGain.connect(ctx.destination);

      // Oscillator 1 - The main "ping" (Sine wave sweeping up)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(880, ctx.currentTime); // A5
      osc1.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); // Swipe up to A6

      const gain1 = ctx.createGain();
      gain1.gain.setValueAtTime(0, ctx.currentTime);
      gain1.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.05);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 2.0); // Long decay

      osc1.connect(gain1);
      gain1.connect(masterGain);
      osc1.start();
      osc1.stop(ctx.currentTime + 2.5);

      // Oscillator 2 - Subtle metallic harmony
      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(440, ctx.currentTime); // A4

      const gain2 = ctx.createGain();
      gain2.gain.setValueAtTime(0, ctx.currentTime);
      gain2.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);

      osc2.connect(gain2);
      gain2.connect(masterGain);
      osc2.start();
      osc2.stop(ctx.currentTime + 2.5);

    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  // Helper component for a single time unit
  const TimeUnit = ({ value, labelEn, labelAr }: { value: number; labelEn: string; labelAr: string }) => (
    <div className="flex flex-col items-center justify-center p-2">
      {/* Golden Neon Number (Uses dynamic CSS Variable for shadow) */}
      <div
        className="font-kufi text-5xl sm:text-6xl font-black text-neon-gold mb-1 leading-none transition-colors duration-500"
        style={{
          textShadow: '0 0 10px rgb(var(--neon-secondary-rgb)), 0 0 20px rgb(var(--neon-secondary-rgb)), 0 0 40px rgb(var(--neon-secondary-rgb), 0.5)'
        }}
      >
        {formatNumber(value)}
      </div>

      {/* Arabic Label */}
      <div className="font-cairo font-bold text-theme-secondary text-lg sm:text-xl -mt-1">
        {labelAr}
      </div>

      {/* English Label - Cyan */}
      <div className="font-kufi text-neon-cyan text-[10px] sm:text-xs tracking-[0.2em] uppercase font-bold opacity-80 mt-1 transition-colors duration-500">
        {labelEn}
      </div>
    </div>
  );

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 w-full">
      {/* Grid wrapper for alignment */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 w-full justify-items-center">
        <TimeUnit value={timeLeft.days} labelEn="Days" labelAr="يوم" />
        <TimeUnit value={timeLeft.hours} labelEn="Hours" labelAr="ساعة" />
        <TimeUnit value={timeLeft.minutes} labelEn="Minutes" labelAr="دقيقة" />
        <TimeUnit value={timeLeft.seconds} labelEn="Seconds" labelAr="ثانية" />
      </div>
    </div>
  );
};

export default CountdownTimer;