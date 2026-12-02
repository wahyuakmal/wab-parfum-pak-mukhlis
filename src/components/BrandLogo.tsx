import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';

interface BrandLogoProps {
  variant?: 'header' | 'footer' | 'hero' | 'admin';
  className?: string;
}

/**
 * Displays the official LA REINE logo image when provided at `siteSettings.logo_url`
 * (default `/logo-la-reine.png`), falling back to pure luxury serif typography
 * without fabricating or altering any monogram artwork.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'header',
  className = '',
}) => {
  const { siteSettings } = useStore();
  const logoSrc = siteSettings.logo_url || '/logo-la-reine.png';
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

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {!imageError && (
        <img
          src={logoSrc}
          alt="LA REINE Official Logo"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`${heightClass} w-auto object-contain transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100 block' : 'opacity-0 hidden'
          }`}
        />
      )}

      {/* Pure typographic wordmark shown alongside or when official logo file is not yet uploaded */}
      {(!imageLoaded || imageError) && (
        <div className="flex flex-col items-center leading-none text-center">
          <span
            className={`font-serif tracking-[0.28em] text-ivory font-medium ${
              variant === 'hero'
                ? 'text-2xl md:text-3xl'
                : variant === 'footer'
                ? 'text-xl md:text-2xl'
                : 'text-lg md:text-xl'
            }`}
          >
            LA REINE
          </span>
          <span className="mt-1 text-[8px] md:text-[9px] uppercase tracking-[0.38em] text-champagne font-sans">
            PREMIUM SCENTS
          </span>
        </div>
      )}
    </div>
  );
};
