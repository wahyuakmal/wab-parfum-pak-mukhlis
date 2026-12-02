import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { siteSettings } = useStore();
  const [dismissed, setDismissed] = useState(false);

  if (!siteSettings.announcement_active || !siteSettings.announcement_text || dismissed) {
    return null;
  }

  return (
    <div className="relative z-50 bg-charcoal border-b border-champagne/20 text-ivory px-10 py-2.5 text-center">
      <p className="text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-ivory-muted font-light truncate">
        {siteSettings.announcement_text}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-ivory-subtle hover:text-champagne transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
