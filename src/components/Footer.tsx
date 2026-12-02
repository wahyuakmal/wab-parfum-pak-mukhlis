import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isValidExternalUrl } from '../lib/format';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { siteSettings } = useStore();

  const socialItems = [
    { label: 'Instagram', url: siteSettings.instagram_url },
    { label: 'TikTok', url: siteSettings.tiktok_url },
    { label: 'Shopee Store', url: siteSettings.shopee_store_url },
  ];

  return (
    <footer className="bg-obsidian border-t border-white/10 pt-20 pb-12 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Kolom Brand */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm text-ivory-muted leading-relaxed max-w-sm font-light">
              LA REINE menghadirkan haute parfumerie kontemporer dalam botol kaca obsidian dan
              esens botani langka. Dirancang untuk kehadiran yang tenang dan berkelas.
            </p>
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              SCENT THAT DEFINES YOU.
            </p>
          </div>

          {/* Tautan Rumah Parfum */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              Rumah Parfum
            </h3>
            <ul className="space-y-3 text-sm text-ivory-muted font-light">
              <li>
                <Link to="/about" className="hover:text-champagne transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-champagne transition-colors">
                  Semua Parfum
                </Link>
              </li>
              <li>
                <Link to="/fragrance-finder" className="hover:text-champagne transition-colors">
                  Kuis Aroma
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-champagne transition-colors">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Layanan Pelanggan */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              Layanan Pelanggan
            </h3>
            <ul className="space-y-3 text-sm text-ivory-muted font-light">
              <li>
                <Link to="/faq" className="hover:text-champagne transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-returns"
                  className="hover:text-champagne transition-colors"
                >
                  Pengiriman &amp; Pengembalian
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-champagne transition-colors"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-champagne transition-colors">
                  Tas Belanja
                </Link>
              </li>
            </ul>
          </div>

          {/* Kanal Resmi */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              Kanal Resmi
            </h3>
            <ul className="space-y-3 text-sm text-ivory-muted font-light">
              {socialItems.map((item) => (
                <li key={item.label}>
                  {isValidExternalUrl(item.url) ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-champagne transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <Link
                      to="/contact"
                      title={`Atur URL ${item.label} melalui Admin Dashboard`}
                      className="inline-flex items-center gap-1.5 text-ivory-subtle hover:text-ivory-muted transition-colors"
                    >
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.16em] text-ivory-subtle uppercase">
          <p>&copy; {new Date().getFullYear()} LA REINE — PREMIUM SCENTS. HAK CIPTA DILINDUNGI.</p>
          <p>{siteSettings.contact_address}</p>
        </div>
      </div>
    </footer>
  );
};
