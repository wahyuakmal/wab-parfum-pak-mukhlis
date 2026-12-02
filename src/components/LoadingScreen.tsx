import React, { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('la_reine_intro_shown');
  });
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = setTimeout(() => setFadingOut(true), 1050);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('la_reine_intro_shown', '1');
    }, 1600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian transition-opacity duration-700 ease-luxury ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <BrandLogo variant="hero" />
        <div className="w-36 h-[1px] bg-white/10 overflow-hidden">
          <div className="h-full bg-champagne animate-luxury-line" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.36em] text-ivory-muted">
          SCENT THAT DEFINES YOU.
        </p>
      </div>
    </div>
  );
};
