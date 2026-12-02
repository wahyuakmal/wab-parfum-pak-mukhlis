import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Beranda', to: '/' },
  { label: 'Belanja', to: '/shop' },
  { label: 'Koleksi', to: '/#collections' },
  { label: 'Kuis Aroma', to: '/fragrance-finder' },
  { label: 'Tentang Kami', to: '/about' },
  { label: 'Kontak', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ease-luxury ${
          scrolled
            ? 'bg-obsidian/92 backdrop-blur-md border-b border-white/10 py-3.5'
            : 'bg-obsidian/80 backdrop-blur-sm border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          {/* Tombol menu mobile */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              className="p-1.5 text-ivory hover:text-champagne transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Desktop Kiri */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi utama kiri">
            {NAV_LINKS.slice(0, 3).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive && !item.to.includes('#')
                      ? 'text-champagne'
                      : 'text-ivory-muted hover:text-ivory'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Logo Tengah */}
          <Link
            to="/"
            aria-label="Beranda LA REINE"
            className="flex items-center justify-center shrink-0"
          >
            <BrandLogo variant="header" />
          </Link>

          {/* Menu Desktop Kanan + Ikon */}
          <div className="flex items-center gap-6">
            <nav
              className="hidden lg:flex items-center gap-7 mr-2"
              aria-label="Navigasi utama kanan"
            >
              {NAV_LINKS.slice(3).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-[11px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      isActive ? 'text-champagne' : 'text-ivory-muted hover:text-ivory'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Cari parfum"
              className="p-1.5 text-ivory-muted hover:text-champagne transition-colors"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>

            <Link
              to="/admin"
              aria-label="Akun & Admin"
              className="p-1.5 text-ivory-muted hover:text-champagne transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Buka tas belanja"
              className="relative p-1.5 text-ivory-muted hover:text-champagne transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-champagne text-obsidian text-[9px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-obsidian border-r border-white/10 h-full flex flex-col justify-between p-7">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <BrandLogo variant="header" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Tutup menu navigasi"
                  className="p-1 text-ivory-muted hover:text-ivory"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-5" aria-label="Navigasi mobile">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="font-serif text-2xl tracking-wide text-ivory hover:text-champagne transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="font-serif text-2xl tracking-wide text-ivory hover:text-champagne transition-colors"
                >
                  Tas Belanja ({cartCount})
                </Link>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="block text-[11px] uppercase tracking-[0.22em] text-champagne"
              >
                Portal Admin
              </Link>
              <p className="text-[10px] uppercase tracking-[0.28em] text-ivory-subtle">
                SCENT THAT DEFINES YOU.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
