import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { AROMA_PROFILES } from '../data/previewData';
import { subscribeToNewsletter } from '../lib/dataService';
import { formatIDR } from '../lib/format';
import type { AromaFamily } from '../types';

export const HomePage: React.FC = () => {
  const { products, collections, siteSettings, isPreviewMode } = useStore();
  const [selectedAroma, setSelectedAroma] = useState<AromaFamily>('Oriental');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const bestSellers = useMemo(() => {
    const marked = products.filter((p) => p.is_best_seller);
    return (marked.length > 0 ? marked : products).slice(0, 4);
  }, [products]);

  const activeAromaProfile = useMemo(
    () => AROMA_PROFILES.find((a) => a.family === selectedAroma) || AROMA_PROFILES[0],
    [selectedAroma]
  );

  const matchingAromaProducts = useMemo(
    () =>
      products.filter(
        (p) => p.aroma_family.toLowerCase() === selectedAroma.toLowerCase()
      ),
    [products, selectedAroma]
  );

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus({ type: 'loading', message: '' });
    const result = await subscribeToNewsletter(newsletterEmail);
    if (result.ok) {
      setNewsletterStatus({ type: 'success', message: result.message });
      setNewsletterEmail('');
    } else {
      setNewsletterStatus({ type: 'error', message: result.message });
    }
  };

  return (
    <div className="page-enter">
      {/* C. HERO SECTION (Editorial dark focal banner) */}
      <section className="relative min-h-[86vh] flex items-end md:items-center overflow-hidden bg-obsidian">
        <div className="absolute inset-0">
          <img
            src={siteSettings.hero_image_url || '/images/hero-flacon.jpg'}
            alt="Botol Parfum Obsidian Signature LA REINE"
            className="w-full h-full object-cover object-center scale-[1.03] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/70 to-obsidian/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-[10px] md:text-[11px] uppercase tracking-[0.38em] text-champagne font-light">
              LA REINE &mdash; PREMIUM SCENTS
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl leading-[1.04] tracking-[0.04em] text-ivory font-normal">
              {siteSettings.hero_headline}
            </h1>
            <p className="text-sm md:text-base text-ivory-muted leading-relaxed max-w-xl font-light">
              {siteSettings.hero_subheadline}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-alabaster text-ink text-[11px] uppercase tracking-[0.26em] font-medium hover:bg-champagne hover:text-obsidian transition-colors duration-300"
              >
                <span>{siteSettings.hero_cta_text || 'JELAJAHI KOLEKSI'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/fragrance-finder"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-ivory/35 text-ivory text-[11px] uppercase tracking-[0.24em] hover:border-champagne hover:text-champagne transition-colors duration-300"
              >
                <Sparkles className="w-3.5 h-3.5 text-champagne" />
                <span>Temukan Aroma Anda</span>
              </Link>
            </div>

            {isPreviewMode && (
              <p className="text-[10px] uppercase tracking-[0.22em] text-ivory-subtle pt-2">
                Mode Katalog Pratinjau &middot; Menampilkan data contoh parfum
              </p>
            )}
          </div>
        </div>
      </section>

      {/* D. PENGENALAN BRAND (Airy Alabaster Gallery) */}
      <section className="py-24 md:py-32 px-5 md:px-10 bg-alabaster">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden border border-stone bg-linen">
              <img
                src={siteSettings.brand_intro_image_url || '/images/brand-intro.jpg'}
                alt="Atelier Botani dan Kristal Asap LA REINE"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 space-y-7">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
              RUMAH PARFUM
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-ink font-normal">
              {siteSettings.brand_intro_title}
            </h2>
            <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
              {siteSettings.brand_intro_body}
            </p>
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-stone">
              <div>
                <p className="font-serif text-2xl md:text-3xl text-champagne-dark">30%</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                  Rasio Minyak Extrait
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-champagne-dark">90 Hari</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                  Maserasi Perlahan
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl md:text-3xl text-champagne-dark">12 Jam+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                  Ketahanan di Kulit
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-ink hover:text-champagne-dark transition-colors font-medium"
              >
                <span>Baca Kisah Kami</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* E. PRODUK TERLARIS (Soft Warm Oat-Linen Band) */}
      <section className="py-24 px-5 md:px-10 bg-linen border-y border-stone">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
                KREASI IKONIK
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
                Produk Terlaris
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-ink-muted hover:text-ink transition-colors"
            >
              <span>Lihat Semua Katalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product, idx) => (
              <Reveal key={product.id} delayMs={idx * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. BELANJA BERDASARKAN KOLEKSI */}
      <section id="collections" className="py-24 md:py-32 px-5 md:px-10 bg-alabaster">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
              KURASI KOLEKSI
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
              Belanja Berdasarkan Koleksi
            </h2>
            <p className="text-sm text-ink-muted font-light leading-relaxed">
              Lima teritori aroma yang diracik untuk mencerminkan karakter, pembawaan, dan
              momen Anda.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col, idx) => (
              <Reveal
                key={col.id}
                delayMs={idx * 70}
                className={idx === 3 ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <Link
                  to={`/shop?collection=${encodeURIComponent(col.name)}`}
                  className="group relative block overflow-hidden border border-stone hover:border-champagne-dark bg-obsidian h-[400px] md:h-[440px]"
                >
                  <img
                    src={col.image_url}
                    alt={col.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 md:p-8 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-champagne mb-2">
                        {col.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl text-ivory group-hover:text-champagne transition-colors">
                        {col.name}
                      </h3>
                      <p className="mt-2 text-xs text-ivory-muted font-light max-w-md line-clamp-2">
                        {col.description}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full border border-ivory/35 group-hover:border-champagne flex items-center justify-center shrink-0 text-ivory group-hover:text-champagne transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. EKSPLORASI KARAKTER AROMA */}
      <section className="py-24 px-5 md:px-10 bg-linen border-y border-stone">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
                ARSITEKTUR OLFAKTORI
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
                Pengalaman Aroma
              </h2>
              <p className="text-sm text-ink-muted font-light leading-relaxed">
                Pilih keluarga aroma di bawah ini untuk mengenali bahan baku, suasana pemakaian,
                serta kreasi LA REINE yang sesuai.
              </p>
            </div>
            <Link
              to="/fragrance-finder"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ink text-[10px] uppercase tracking-[0.24em] text-ink hover:bg-obsidian hover:text-ivory transition-colors self-start lg:self-auto font-medium"
            >
              <span>Mulai Kuis Aroma Interaktif</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          {/* Tab Pilihan */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-10">
            {AROMA_PROFILES.map((profile) => {
              const active = profile.family === selectedAroma;
              return (
                <button
                  key={profile.family}
                  type="button"
                  onClick={() => setSelectedAroma(profile.family)}
                  className={`py-4 px-4 border text-left transition-all duration-300 ${
                    active
                      ? 'bg-obsidian text-ivory border-obsidian'
                      : 'bg-white text-ink-muted border-stone hover:border-champagne-dark hover:text-ink'
                  }`}
                >
                  <span
                    className={`block text-[9px] uppercase tracking-[0.22em] mb-1 ${
                      active ? 'text-champagne' : 'text-champagne-dark'
                    }`}
                  >
                    Keluarga
                  </span>
                  <span className="font-serif text-xl tracking-wide">{profile.family}</span>
                </button>
              );
            })}
          </div>

          {/* Panel Profil Aroma Aktif */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-stone p-7 md:p-10 shadow-[0_4px_24px_rgba(20,20,20,0.03)]">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-dark font-medium">
                  {activeAromaProfile.tagline}
                </p>
                <h3 className="font-serif text-3xl md:text-4xl text-ink">
                  Karakter {activeAromaProfile.labelId}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed font-light">
                  {activeAromaProfile.description}
                </p>
              </div>

              <div className="space-y-4 pt-6 border-t border-stone">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2.5">
                    Bahan Baku Utama
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeAromaProfile.keyNotes.map((note) => (
                      <span
                        key={note}
                        className="px-3 py-1.5 border border-stone bg-alabaster text-xs text-ink font-light"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-1">
                    Rekomendasi Momen
                  </p>
                  <p className="text-xs text-ink-muted">{activeAromaProfile.mood}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-stone pt-6 lg:pt-0 lg:pl-8">
              <div className="flex items-center justify-between mb-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-ink-subtle">
                  Pilihan LA REINE {activeAromaProfile.family}
                </p>
                <Link
                  to={`/shop?aroma=${encodeURIComponent(activeAromaProfile.family)}`}
                  className="text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium hover:underline"
                >
                  Filter di Katalog
                </Link>
              </div>

              <div className="space-y-4">
                {matchingAromaProducts.length > 0 ? (
                  matchingAromaProducts.map((item) => (
                    <Link
                      key={item.id}
                      to={`/product/${item.slug}`}
                      className="flex items-center gap-4 p-3.5 border border-stone hover:border-champagne-dark bg-alabaster transition-colors"
                    >
                      <img
                        src={item.images[0] || '/images/prod-nocturne.jpg'}
                        alt={item.name}
                        className="w-16 h-20 object-cover bg-obsidian shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-xl text-ink truncate">{item.name}</h4>
                        <p className="text-xs text-ink-muted truncate">{item.subtitle}</p>
                        <p className="text-xs text-champagne-dark font-medium mt-1.5">
                          {formatIDR(item.price)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-ink-subtle shrink-0" />
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-ink-muted py-6">
                    Jelajahi katalog lengkap kami untuk rilisan musiman dalam kategori aroma ini.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. KOLEKSI PILIHAN */}
      <section className="py-24 md:py-32 px-5 md:px-10 bg-alabaster">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
              EDISI UNGGULAN
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.1] font-normal">
              {siteSettings.featured_collection_title}
            </h2>
            <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
              {siteSettings.featured_collection_description}
            </p>
            <div className="pt-3">
              <Link
                to={`/shop?collection=${encodeURIComponent('Signature Collection')}`}
                className="inline-flex items-center gap-3 px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.26em] font-medium hover:bg-champagne-dark transition-colors"
              >
                <span>Jelajahi Koleksi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-7 order-1 lg:order-2">
            <div className="relative aspect-[16/11] overflow-hidden border border-stone bg-linen">
              <img
                src={
                  siteSettings.featured_collection_image_url ||
                  '/images/featured-collection.jpg'
                }
                alt={siteSettings.featured_collection_title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-1000 ease-luxury hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* I. FILOSOFI BRAND */}
      <section className="py-24 md:py-32 px-5 md:px-10 bg-linen border-y border-stone">
        <Reveal className="max-w-3xl mx-auto text-center space-y-7">
          <p className="text-[10px] uppercase tracking-[0.38em] text-champagne-dark font-medium">
            FILOSOFI BRAND
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-ink font-normal italic">
            &ldquo;{siteSettings.philosophy_title}&rdquo;
          </h2>
          <div className="w-16 h-[1px] bg-champagne-dark/60 mx-auto" />
          <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
            {siteSettings.philosophy_body}
          </p>
        </Reveal>
      </section>

      {/* J. NEWSLETTER */}
      <section className="py-24 px-5 md:px-10 bg-alabaster">
        <Reveal className="max-w-2xl mx-auto text-center space-y-6">
          <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
            UNDANGAN EKSKLUSIF
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
            Bergabunglah dengan Dunia LA REINE
          </h2>
          <p className="text-sm text-ink-muted font-light leading-relaxed">
            Dapatkan undangan perilisan edisi terbatas, catatan studi botani musiman, serta
            kabar terbaru dari atelier kami.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Masukkan alamat email Anda"
              aria-label="Alamat email untuk newsletter LA REINE"
              className="flex-1 bg-white border border-stone px-5 py-3.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-champagne-dark transition-colors"
            />
            <button
              type="submit"
              disabled={newsletterStatus.type === 'loading'}
              className="px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors disabled:opacity-60"
            >
              {newsletterStatus.type === 'loading' ? 'Mendaftar...' : 'Subscribe'}
            </button>
          </form>

          {newsletterStatus.message && (
            <p
              className={`text-xs tracking-wide ${
                newsletterStatus.type === 'error' ? 'text-red-600' : 'text-champagne-dark font-medium'
              }`}
            >
              {newsletterStatus.message}
            </p>
          )}
        </Reveal>
      </section>
    </div>
  );
};
