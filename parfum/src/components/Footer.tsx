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
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm text-ivory-muted leading-relaxed max-w-sm font-light">
              LA REINE composes contemporary haute parfumerie in smoked glass and rare
              botanical absolutes. Designed for quiet sovereign presence.
            </p>
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              SCENT THAT DEFINES YOU.
            </p>
          </div>

          {/* Maison Links */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              The House
            </h3>
            <ul className="space-y-3 text-sm text-ivory-muted font-light">
              <li>
                <Link to="/about" className="hover:text-champagne transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-champagne transition-colors">
                  All Fragrances
                </Link>
              </li>
              <li>
                <Link to="/fragrance-finder" className="hover:text-champagne transition-colors">
                  Fragrance Quiz
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-champagne transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              Client Care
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
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-champagne transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-champagne transition-colors">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Store */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-ivory font-sans font-medium">
              Channels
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
                      title={`Configure ${item.label} URL in Admin Dashboard`}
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
          <p>&copy; {new Date().getFullYear()} LA REINE — PREMIUM SCENTS. ALL RIGHTS RESERVED.</p>
          <p>{siteSettings.contact_address}</p>
        </div>
      </div>
    </footer>
  );
};
