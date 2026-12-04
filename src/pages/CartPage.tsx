import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ExternalLink, Minus, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { logCartEvent } from '../lib/dataService';
import { formatIDR, isValidShopeeProductUrl } from '../lib/format';

export const CartPage: React.FC = () => {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, clearCart } = useStore();

  return (
    <div className="page-enter bg-alabaster min-h-[75vh] py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="border-b border-stone pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium mb-2">
              PILIHAN ANDA
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-ink font-normal">
              Tas Belanja
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-[10px] uppercase tracking-[0.22em] text-ink-subtle hover:text-ink self-start sm:self-auto"
            >
              Kosongkan Tas
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="border border-stone bg-linen p-16 text-center space-y-6">
            <h2 className="font-serif text-3xl text-ink">Tas belanja Anda masih kosong.</h2>
            <p className="text-sm text-ink-muted font-light max-w-md mx-auto">
              Jelajahi koleksi Extrait de Parfum kami atau gunakan Kuis Aroma untuk menemukan
              parfum yang paling sesuai dengan karakter Anda.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
              >
                Jelajahi Katalog
              </Link>
              <Link
                to="/fragrance-finder"
                className="px-8 py-3.5 border border-ink text-ink text-[11px] uppercase tracking-[0.24em] hover:bg-obsidian hover:text-ivory transition-colors"
              >
                Ikuti Kuis Aroma
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Daftar Item */}
            <div className="lg:col-span-7 divide-y divide-stone border-t border-b border-stone">
              {cart.map((item) => {
                const hasShopee = isValidShopeeProductUrl(item.product.shopee_url);
                return (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="py-6 flex flex-col sm:flex-row gap-5"
                  >
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="w-24 h-28 bg-obsidian border border-stone shrink-0 overflow-hidden"
                    >
                      <img
                        src={item.product.images[0] || '/images/prod-nocturne.jpg'}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.22em] text-champagne-dark font-medium">
                            {item.product.aroma_family} &middot; {item.size}
                          </p>
                          <Link
                            to={`/product/${item.product.slug}`}
                            className="font-serif text-2xl text-ink hover:text-champagne-dark transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-xs text-ink-muted mt-1">
                            {formatIDR(item.unitPrice)} / botol
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.size)}
                          aria-label={`Hapus ${item.product.name}`}
                          className="text-ink-subtle hover:text-ink p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="inline-flex items-center border border-stone bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity - 1)
                            }
                            aria-label="Kurangi jumlah"
                            className="p-2 text-ink-muted hover:text-ink"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-4 text-xs text-ink">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity + 1)
                            }
                            aria-label="Tambah jumlah"
                            className="p-2 text-ink-muted hover:text-ink"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="text-base text-ink font-medium tracking-wider">
                          {formatIDR(item.unitPrice * item.quantity)}
                        </p>
                      </div>

                      <div>
                        {hasShopee ? (
                          <a
                            href={item.product.shopee_url!}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => {
                              void logCartEvent({
                                event_type: 'shopee_redirect',
                                product_id: null,
                                product_name: item.product.name,
                                size: item.size,
                                quantity: item.quantity,
                                subtotal: item.unitPrice * item.quantity,
                                shopee_url: item.product.shopee_url,
                              });
                            }}
                            className="inline-flex items-center gap-2 px-4 py-2 border border-champagne-dark text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium hover:bg-champagne-dark hover:text-ivory transition-colors"
                          >
                            <span>Checkout {item.product.name} di Shopee</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <p className="inline-flex items-center gap-2 text-xs text-ink-subtle">
                            <AlertCircle className="w-3.5 h-3.5 text-champagne-dark" />
                            <span>
                              Produk ini belum tersedia untuk pembelian melalui Shopee.
                            </span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ringkasan */}
            <div className="lg:col-span-5">
              <div className="bg-linen border border-stone p-7 md:p-8 space-y-6 sticky top-28">
                <h2 className="font-serif text-2xl text-ink">Ringkasan Belanja</h2>

                <div className="space-y-3 text-sm border-b border-stone pb-5">
                  <div className="flex justify-between text-ink-muted">
                    <span>Subtotal</span>
                    <span className="text-ink font-medium">{formatIDR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink-muted">
                    <span>Metode Checkout</span>
                    <span className="text-champagne-dark font-medium">
                      Tautan Resmi Produk Shopee
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-[0.22em] text-ink-muted">
                    Estimasi Total
                  </span>
                  <span className="font-serif text-3xl text-ink">
                    {formatIDR(cartSubtotal)}
                  </span>
                </div>

                <div className="p-4 border border-stone bg-white text-xs text-ink-muted leading-relaxed space-y-2">
                  <p className="text-ink font-medium">Pembelian Resmi via Shopee</p>
                  <p>
                    Untuk menjamin keaslian produk dan perlindungan transaksi resmi, klik tombol
                    checkout Shopee pada masing-masing parfum untuk diarahkan langsung ke
                    halaman produk Shopee terkait.
                  </p>
                </div>

                <Link
                  to="/shop"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 border border-ink text-[10px] uppercase tracking-[0.24em] text-ink hover:bg-obsidian hover:text-ivory transition-colors"
                >
                  <span>Lanjut Eksplorasi Katalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
