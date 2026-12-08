import { useEffect, useState } from 'react';

const LOGO_LETTERS = [
  { char: 'K', color: 'text-white' },
  { char: 'i', color: 'text-white' },
  { char: 'd', color: 'text-white' },
  { char: 'o', color: 'text-white' },
  { char: 'w', color: 'text-[#E0F2F1]' },
  { char: 'e', color: 'text-[#E0F2F1]' },
  { char: 'a', color: 'text-[#E0F2F1]' },
  { char: 'r', color: 'text-[#E0F2F1]' },
];

export function SplashScreen() {
  const [isExiting, setIsExiting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, 2400);

    const unmountTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, 2900);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      role="status"
      aria-label="Memuat Kidowear"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F26B5B] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:bg-[#DF5545] ${
        isExiting ? 'animate-splash-exit pointer-events-none' : ''
      }`}
    >
      <div className="flex flex-col items-center justify-center px-6">
        <div className="animate-icon-bounce mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 shadow-inner sm:h-24 sm:w-24">
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12 text-white sm:h-15 sm:w-15"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M32 18 C32 11, 40 11, 40 17 C40 22, 32 24, 32 30" />
            <path d="M12 40 L32 30 L52 40 C54 41, 54 43, 52 44 L32 34 L12 44 C10 43, 10 41, 12 40 Z" fill="currentColor" fillOpacity="0.15" />
            <path d="M32 35 L30 33 C28 31, 26 31, 26 33 C26 35, 30 38, 32 39 C34 38, 38 35, 38 33 C38 31, 36 31, 34 33 Z" fill="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        <h1 className="font-display flex select-none text-5xl font-black tracking-tight sm:text-7xl md:text-8xl">
          {LOGO_LETTERS.map((item, idx) => (
            <span
              key={idx}
              className={`inline-block ${item.color} animate-letter-pop`}
              style={{
                animationDelay: `${idx * 65}ms`,
              }}
            >
              {item.char}
            </span>
          ))}
        </h1>

        <p className="animate-subtitle-fade mt-4 font-display text-[10px] font-extrabold tracking-[0.22em] text-white/85 uppercase sm:text-xs">
          Toko Pakaian Anak &bull; 0–12 Tahun
        </p>

        <div className="mt-8 h-1 w-32 overflow-hidden rounded-full bg-white/20 sm:w-40">
          <div className="animate-progress-fill h-full rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}