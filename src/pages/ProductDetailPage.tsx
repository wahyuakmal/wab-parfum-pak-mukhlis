import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Clock,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { logCartEvent } from '../lib/dataService';
import { formatIDR, isValidShopeeProductUrl } from '../lib/format';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
    if (product) {
      setSelectedSize(
        product.sizes && product.sizes.length > 0
          ? product.sizes[0].size
          : product.size
      );
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <div className="page-enter py-32 px-5 text-center space-y-6 bg-alabaster">
        <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium">
          TIDAK DITEMUKAN
        </p>
        <h1 className="font-serif text-4xl text-ink">Parfum Tidak Ditemukan</h1>
        <p className="text-sm text-ink-muted">
          Kreasi parfum yang Anda cari belum tersedia atau telah dipindahkan.
        </p>
        <Link
          to="/shop"
          className="inline-block px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-champagne-dark transition-colors"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const sizeOptions =
    product.sizes && product.sizes.length > 0
      ? product.sizes
      : [{ size: product.size, price: product.price, stock: product.stock }];

  const activeSizeObj =
    sizeOptions.find((s) => s.size === selectedSize) || sizeOptions[0];

  const activePrice = activeSizeObj.price;
  const activeStock = activeSizeObj.stock;
  const hasValidShopee = isValidShopeeProductUrl(product.shopee_url);
  const gallery = product.images.length > 0 ? product.images : ['/images/prod-nocturne.jpg'];

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="page-enter bg-alabaster py-12 md:py-20 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-ink-muted hover:text-champagne-dark transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Katalog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Galeri Produk */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/5] bg-obsidian border border-stone overflow-hidden">
              <img
                src={gallery[selectedImageIdx] || gallery[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-[4/5] border overflow-hidden transition-colors ${
                      selectedImageIdx === idx
                        ? 'border-champagne-dark ring-1 ring-champagne-dark'
                        : 'border-stone opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} tampilan ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detail Produk */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3 pb-6 border-b border-stone">
              <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                <span>{product.collection}</span>
                <span>&middot;</span>
                <span>{product.aroma_family}</span>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl text-ink font-normal tracking-wide">
                {product.name}
              </h1>
              {product.subtitle && (
                <p className="text-sm text-ink-muted font-light">{product.subtitle}</p>
              )}
              <div className="pt-3 flex items-baseline justify-between">
                <p className="text-2xl tracking-wider text-ink font-medium">
                  {formatIDR(activePrice)}
                </p>
                <span className="text-[11px] uppercase tracking-[0.2em] text-ink-subtle">
                  {activeStock > 0 ? `Stok Tersedia (${activeStock})` : 'Stok Habis'}
                </span>
              </div>
            </div>

            {/* Deskripsi */}
            <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
              {product.description}
            </p>

            {/* Piramida Notes Aroma */}
            <div className="bg-linen border border-stone p-6 space-y-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-dark font-medium">
                Piramida Komposisi Aroma
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2">
                    Top Notes
                  </p>
                  <p className="text-sm text-ink font-light leading-relaxed">
                    {product.fragrance_notes.top.join(', ') || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2">
                    Middle Notes
                  </p>
                  <p className="text-sm text-ink font-light leading-relaxed">
                    {product.fragrance_notes.middle.join(', ') || '—'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle mb-2">
                    Base Notes
                  </p>
                  <p className="text-sm text-ink font-light leading-relaxed">
                    {product.fragrance_notes.base.join(', ') || '—'}
                  </p>
                </div>
              </div>

              {(product.longevity || product.concentration) && (
                <div className="pt-4 border-t border-stone flex flex-wrap gap-6 text-xs text-ink-muted">
                  {product.concentration && (
                    <span>Konsentrasi: {product.concentration}</span>
                  )}
                  {product.longevity && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-champagne-dark" />
                      Ketahanan: {product.longevity}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Pilihan Ukuran & Jumlah */}
            <div className="space-y-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-ink-subtle mb-3">
                  Pilih Ukuran
                </p>
                <div className="flex flex-wrap gap-3">
                  {sizeOptions.map((opt) => (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(opt.size);
                        setQuantity(1);
                      }}
                      className={`px-5 py-2.5 border text-xs tracking-wider transition-colors ${
                        activeSizeObj.size === opt.size
                          ? 'bg-obsidian text-ivory border-obsidian font-medium'
                          : 'bg-white border-stone text-ink-muted hover:border-champagne-dark'
                      }`}
                    >
                      {opt.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="inline-flex items-center justify-between border border-stone bg-white px-3 py-2 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="p-1.5 text-ink-muted hover:text-ink"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm text-ink">{quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, activeStock), q + 1))
                    }
                    aria-label="Tambah jumlah"
                    className="p-1.5 text-ink-muted hover:text-ink"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={activeStock <= 0}
                  onClick={() => addToCart(product, activeSizeObj.size, quantity)}
                  className="flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-8 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{activeStock > 0 ? 'Tambah ke Keranjang' : 'Stok Habis'}</span>
                </button>
              </div>

              {/* Pembelian Langsung via Shopee Per Produk */}
              <div className="pt-2">
                {hasValidShopee ? (
                  <a
                    href={product.shopee_url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void logCartEvent({
                        event_type: 'shopee_redirect',
                        product_id: null,
                        product_name: product.name,
                        size: activeSizeObj.size,
                        quantity,
                        subtotal: activePrice * quantity,
                        shopee_url: product.shopee_url,
                      });
                    }}
                    className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-8 border border-champagne-dark text-champagne-dark font-medium text-[11px] uppercase tracking-[0.24em] hover:bg-champagne-dark hover:text-ivory transition-colors"
                  >
                    <span>Beli via Shopee</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <div className="flex items-start gap-3 p-4 border border-stone bg-linen text-xs text-ink-muted leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-champagne-dark shrink-0 mt-0.5" />
                    <p>
                      Produk ini belum tersedia untuk pembelian melalui Shopee. Tautan resmi
                      Shopee untuk produk ini dapat ditambahkan melalui Admin Dashboard.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Produk Terkait */}
        {related.length > 0 && (
          <section className="mt-28 pt-16 border-t border-stone">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium mb-2">
                  REKOMENDASI SERUPA
                </p>
                <h2 className="font-serif text-3xl md:text-4xl text-ink">
                  Kreasi Lainnya untuk Anda
                </h2>
              </div>
              <Link
                to="/shop"
                className="text-[10px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink"
              >
                Lihat Semua
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
