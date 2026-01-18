import React, { useState, useEffect } from 'react';
import CountdownTimer from './components/CountdownTimer';
import ProgressBar from './components/ProgressBar';
import LiveInfo from './components/LiveInfo';
import ConstellationEffect from './components/ConstellationEffect';

const ACCENT_PALETTE = ['#00ffd5', '#ff00ff', '#ccff00', '#0099ff', '#ff3333'];
const SECONDARY_PALETTE = ['#FFD700', '#ff8c00', '#ffffff', '#b300ff', '#00ff6a'];

const hexToRgb = (hex: string): string => {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}` : '0 255 213';
};

// PARTICLES removed per user request

const App: React.FC = () => {
  const getSafeStorage = (key: string, defaultValue: string) => {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : defaultValue;
    } catch (e) {
      return defaultValue;
    }
  };

  const setSafeStorage = (key: string, value: string) => {
    try { localStorage.setItem(key, value); } catch (e) { }
  };

  const [accentColor, setAccentColor] = useState(() => getSafeStorage('accentColor', ACCENT_PALETTE[0]));
  const [secondaryColor, setSecondaryColor] = useState(() => getSafeStorage('secondaryColor', SECONDARY_PALETTE[0]));
  const [bgIntensity, setBgIntensity] = useState(() => parseFloat(getSafeStorage('bgIntensity', '0.8')));
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => getSafeStorage('themeMode', 'dark') as 'dark' | 'light');
  const [titleFont, setTitleFont] = useState(() => getSafeStorage('titleFont', 'font-kufam'));
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRamadanStarted, setIsRamadanStarted] = useState(false);

  useEffect(() => {
    setSafeStorage('accentColor', accentColor);
    setSafeStorage('secondaryColor', secondaryColor);
    setSafeStorage('bgIntensity', bgIntensity.toString());
    setSafeStorage('themeMode', themeMode);
    setSafeStorage('titleFont', titleFont);

    // Apply strict theme colors directly to root
    const root = document.documentElement;
    root.style.setProperty('--neon-accent-rgb', hexToRgb(accentColor));
    root.style.setProperty('--neon-secondary-rgb', hexToRgb(secondaryColor));
    root.style.setProperty('--bg-intensity', bgIntensity.toString());

    // Apply Day/Night Mode Variables
    if (themeMode === 'light') {
      root.style.setProperty('--bg-app', '#f5f7fa'); // Softer white/gray
      root.style.setProperty('--text-primary', '#1f2937'); // Gray-800
      root.style.setProperty('--text-secondary', '#4b5563'); // Gray-600
      root.style.setProperty('--bg-card', 'rgba(255, 255, 255, 0.85)'); // More opaque
      root.style.setProperty('--bg-panel', '#ffffff');
      root.style.setProperty('--bg-overlay', 'rgba(240, 240, 240, 0.9)');
      root.style.setProperty('--border-color', 'rgba(209, 213, 219, 1)');

      // Override Neon colors to be darker/cleaner for Day Mode
      // Using a darker Teal instead of bright Cyan
      // Using a darker Gold/Bronze for the secondary
      if (accentColor === '#00ffd5') root.style.setProperty('--neon-accent-rgb', '0 128 128'); // Teal
      else root.style.setProperty('--neon-accent-rgb', hexToRgb(accentColor)); // Fallback or need custom logic

      if (secondaryColor === '#FFD700') root.style.setProperty('--neon-secondary-rgb', '184 134 11'); // Dark Goldenrod
      else root.style.setProperty('--neon-secondary-rgb', hexToRgb(secondaryColor));

    } else {
      root.style.setProperty('--bg-app', '#050505');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#9ca3af');
      root.style.setProperty('--bg-card', 'rgba(0, 0, 0, 0.4)');
      root.style.setProperty('--bg-panel', '#0a0a0a');
      root.style.setProperty('--bg-overlay', 'rgba(0, 0, 0, 0.8)');
      root.style.setProperty('--border-color', 'rgba(55, 65, 81, 0.5)');

      root.style.setProperty('--neon-accent-rgb', hexToRgb(accentColor));
      root.style.setProperty('--neon-secondary-rgb', hexToRgb(secondaryColor));
    }
  }, [accentColor, secondaryColor, bgIntensity, themeMode, titleFont]);

  const handleReset = () => {
    setAccentColor(ACCENT_PALETTE[0]);
    setSecondaryColor(SECONDARY_PALETTE[0]);
    setBgIntensity(0.8);
    setThemeMode('dark');
    setTitleFont('font-kufam');
  };


  return (

    <div className="min-h-screen w-full bg-app-theme flex flex-col items-center justify-center p-4 relative overflow-hidden transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-purple-600/30 blur-[120px] rounded-full mix-blend-screen animate-nebula nebula-opacity" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-indigo-500/30 blur-[120px] rounded-full mix-blend-screen animate-nebula nebula-opacity" style={{ animationDelay: '-7s' }} />
        <ConstellationEffect opacity={0.6} />
      </div>

      <main className="relative z-10 flex flex-col items-center w-full max-w-[390px] mx-auto border border-theme bg-theme-card backdrop-blur-md p-6 rounded-2xl shadow-2xl ring-1 ring-white/10 transition-all duration-700">
        {isRamadanStarted ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-1000 py-10 w-full text-center">
            <h1 className="font-cairo font-black text-5xl sm:text-6xl text-theme-primary tracking-tighter mb-4 leading-tight animate-radiance text-shadow-ramadan" dir="rtl">
              رمضان كريم
            </h1>
            <h2 className="font-kufi text-2xl text-neon-cyan tracking-[0.2em] uppercase font-bold mb-8 drop-shadow-[0_0_10px_rgb(var(--neon-accent-rgb))]">Happy Ramadan</h2>
            <button onClick={() => setIsRamadanStarted(false)} className="mt-12 px-6 py-2 rounded-full border border-gray-700 hover:border-neon-cyan text-xs font-kufi text-gray-500 hover:text-neon-cyan transition-colors">RETURN TO TIMER</button>
          </div>
        ) : (
          <>
            <header className="text-center mb-6 w-full">
              <h1 className={`${titleFont} font-black text-3xl sm:text-4xl text-theme-primary tracking-tighter mb-2 leading-tight animate-radiance whitespace-nowrap text-shadow-mubarak`} dir="rtl">
                شهر رمضان المبارك
              </h1>
              <h2 className="font-kufi text-neon-cyan uppercase mt-4 font-bold text-center drop-shadow-[0_0_8px_rgb(var(--neon-accent-rgb))] text-base sm:text-lg tracking-[0.1em] whitespace-nowrap">
                RAMADAN MUBARAK 2026 - 1447
              </h2>
            </header>
            <LiveInfo />
            <div className="w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent mb-6" />
            <CountdownTimer onComplete={() => setIsRamadanStarted(true)} />
            <ProgressBar />
            <div className="mt-10 w-full flex justify-center">
              <button onClick={() => setIsSettingsOpen(true)} className="group relative px-6 py-2 bg-theme-panel border border-theme rounded-full flex items-center space-x-2 hover:border-neon-cyan transition-all duration-300 shadow-lg">
                <div className="w-1.5 h-1.5 bg-neon-cyan rounded-full animate-pulse"></div>
                <span className="font-kufi text-[10px] text-theme-secondary tracking-widest uppercase group-hover:text-neon-cyan">System Config</span>
                <span className="font-cairo text-[10px] text-theme-secondary group-hover:text-theme-primary">إعدادات النظام</span>
              </button>
            </div>
          </>
        )}
      </main>

      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-theme-overlay backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-[390px] bg-theme-panel border border-theme rounded-2xl shadow-2xl p-6 relative ring-1 ring-neon-cyan/30 transition-colors duration-500">
            <button onClick={() => setIsSettingsOpen(false)} className="absolute top-4 right-4 text-theme-secondary hover:text-theme-primary" aria-label="Close settings" title="Close settings">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="font-kufi text-lg text-theme-primary mb-1">CONFIGURATION</h2>
            <h3 className="font-cairo text-sm text-theme-secondary mb-6" dir="rtl">تخصيص الواجهة</h3>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-kufi text-neon-cyan uppercase">Display Mode</span>
                <span className="text-xs font-cairo text-theme-secondary">نمط العرض</span>
              </div>
              <div className="flex justify-between mt-2 bg-black/20 p-1 rounded-lg border border-theme">
                {(['dark', 'light'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setThemeMode(mode)}
                    className={`flex-1 text-[10px] py-2 rounded-md transition-all font-kufi tracking-widest uppercase ${themeMode === mode ? 'bg-neon-cyan text-black shadow-lg shadow-neon-cyan/50 font-bold' : 'text-theme-secondary hover:text-theme-primary'}`}
                  >
                    {mode === 'dark' ? 'Night ☾' : 'Day ☀'}
                  </button>
                ))}
              </div>
            </div>

            {/* New Font Selection Section */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-kufi text-neon-cyan uppercase">Title Typography</span>
                <span className="text-xs font-cairo text-theme-secondary">خط العنوان</span>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2 bg-black/20 p-2 rounded-lg border border-theme">
                {[
                  { id: 'font-kufam', label: 'Kufam (Modern)', labelAr: 'كوفام' },
                  { id: 'font-aref', label: 'Aref Ruqaa (Diwani)', labelAr: 'الرقعة' },
                  { id: 'font-amiri', label: 'Amiri (Naskh)', labelAr: 'النسخ' },
                  { id: 'font-rakkas', label: 'Rakkas (Display)', labelAr: 'الرقاص' },
                  { id: 'font-elmessiri', label: 'El Messiri (Modern)', labelAr: 'المسيري' },
                  { id: 'font-katibeh', label: 'Katibeh (Calligraphic)', labelAr: 'كتيبة' },
                ].map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setTitleFont(font.id)}
                    className={`text-[10px] py-2 rounded-md transition-all font-kufi tracking-widest uppercase flex flex-col items-center justify-center space-y-1 ${titleFont === font.id ? 'bg-neon-cyan text-black shadow-lg shadow-neon-cyan/50 font-bold' : 'text-theme-secondary hover:text-theme-primary hover:bg-white/5'}`}
                  >
                    <span>{font.label}</span>
                    <span className={font.id}>{font.labelAr}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-kufi text-neon-cyan uppercase">Background Energy</span>
                <span className="text-xs font-cairo text-theme-secondary">الإضاءة الخلفية</span>
              </div>
              <div className="flex justify-between mt-2">
                {[0, 0.5, 1].map(v => (
                  <button key={v} onClick={() => setBgIntensity(v)} className={`text-[10px] px-2 py-1 rounded border ${bgIntensity === v ? 'border-neon-cyan text-neon-cyan' : 'border-theme text-theme-secondary'}`}>{v === 0 ? 'OFF' : v === 0.5 ? 'MED' : 'MAX'}</button>
                ))}
              </div>
            </div>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-kufi text-neon-cyan uppercase">Primary Theme</span>
                <span className="text-xs font-cairo text-theme-secondary">لون الثيم</span>
              </div>
              <div className="flex justify-between">
                {ACCENT_PALETTE.map((color) => (
                  <button key={color} onClick={() => setAccentColor(color)} className={`w-8 h-8 rounded-full border-2 ${accentColor === color ? 'border-white scale-110 shadow-neon-cyan' : 'border-transparent opacity-50'}`} style={{ backgroundColor: color }} aria-label={`Select accent color ${color}`} title={`Select accent color ${color}`} />
                ))}
                <div className="relative group">
                  <label className={`w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${!ACCENT_PALETTE.includes(accentColor) ? 'border-white scale-110 shadow-neon-cyan' : 'border-theme bg-black/20 hover:border-theme-secondary'}`} title="Custom Color" style={!ACCENT_PALETTE.includes(accentColor) ? { backgroundColor: accentColor } : {}}>
                    <input
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {ACCENT_PALETTE.includes(accentColor) && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-theme-secondary group-hover:text-theme-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </label>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-kufi text-neon-gold uppercase">Core Energy (Radiance)</span>
                <span className="text-xs font-cairo text-theme-secondary">لون الإشعاع</span>
              </div>
              <div className="flex justify-between">
                {SECONDARY_PALETTE.map((color) => (
                  <button key={color} onClick={() => setSecondaryColor(color)} className={`w-8 h-8 rounded-full border-2 ${secondaryColor === color ? 'border-white scale-110 shadow-neon-gold' : 'border-transparent opacity-50'}`} style={{ backgroundColor: color }} aria-label={`Select color ${color}`} title={`Select color ${color}`} />
                ))}
                <div className="relative group">
                  <label className={`w-8 h-8 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${!SECONDARY_PALETTE.includes(secondaryColor) ? 'border-white scale-110 shadow-neon-gold' : 'border-theme bg-black/20 hover:border-theme-secondary'}`} title="Custom Radiance Color" style={!SECONDARY_PALETTE.includes(secondaryColor) ? { backgroundColor: secondaryColor } : {}}>
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {SECONDARY_PALETTE.includes(secondaryColor) && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-theme-secondary group-hover:text-theme-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </label>
                </div>
              </div>
            </div>
            <div className="flex space-x-2">
              <button onClick={() => setIsSettingsOpen(false)} className="flex-1 py-3 bg-white/5 border border-white/10 rounded-lg text-xs font-kufi text-theme-primary tracking-widest hover:bg-white/10 transition-colors">CLOSE PANEL</button>
              <button onClick={handleReset} className="px-4 py-3 bg-red-900/10 border border-red-900/30 rounded-lg text-[10px] font-kufi text-red-500 tracking-widest hover:bg-red-900/20 transition-colors">RESET</button>
            </div>
          </div>
        </div>
      )
      }
    </div >
  );
};

export default App;