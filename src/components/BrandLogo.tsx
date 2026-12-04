import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'hero' | 'admin';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Menampilkan logo resmi LA REINE sesuai latar (terang alabaster atau gelap obsidian),
 * menjaga keaslian monogram LR tanpa mengubah desain aslinya.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  theme,
  className = '',
}) => {
  const { siteSettings } = useStore();
  const effectiveTheme =
    theme || (variant === 'footer' || variant === 'hero' ? 'dark' : 'light');

  const customLogo =
    siteSettings.logo_url && siteSettings.logo_url !== '/logo-la-reine.png'
      ? siteSettings.logo_url
      : null;

  const logoSrc =
    customLogo ||
    (effectiveTheme === 'light' ? '/logo-la-reine-dark.png' : '/logo-la-reine.png');

  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [logoSrc]);

  const heightClass =
    variant === 'hero'
      ? 'h-28 md:h-36'
      : variant === 'footer'
      ? 'h-16'
      : variant === 'admin'
      ? 'h-11'
      : 'h-11 md:h-12';

  const titleColor = effectiveTheme === 'light' ? 'text-ink' : 'text-ivory';
  const subtitleColor =
    effectiveTheme === 'light' ? 'text-champagne-dark' : 'text-champagne';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {!imageError && (
        <img
          src={logoSrc}
          alt="Logo Resmi LA REINE"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`${heightClass} w-auto object-contain transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100 block' : 'opacity-0 hidden'
          }`}
        />
      )}

      {(!imageLoaded || imageError) && (
        <div className="flex flex-col items-center leading-none text-center">
          <span
            className={`font-serif tracking-[0.28em] font-medium ${titleColor} ${
              variant === 'hero'
                ? 'text-2xl md:text-3xl'
                : variant === 'footer'
                ? 'text-xl md:text-2xl'
                : 'text-lg md:text-xl'
            }`}
          >
            LA REINE
          </span>
          <span
            className={`mt-1 text-[8px] md:text-[9px] uppercase tracking-[0.38em] font-sans ${subtitleColor}`}
          >
            PREMIUM SCENTS
          </span>
        </div>
      )}
    </div>
  );
};
