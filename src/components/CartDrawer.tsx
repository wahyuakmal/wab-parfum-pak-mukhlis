import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { logCartEvent } from '../lib/dataService';
import { formatIDR, isValidShopeeProductUrl } from '../lib/format';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Latar Belakang */}
      <div
        className="fixed inset-0 bg-obsidian/55 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Panel */}
      <aside
        aria-label="Tas belanja"
        className="relative z-10 w-full max-w-md bg-alabaster border-l border-stone h-full flex flex-col text-ink"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-champagne-dark" strokeWidth={1.5} />
            <h2 className="font-serif text-xl tracking-wider text-ink">
              TAS BELANJA ANDA
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Tutup tas belanja"
            className="p-1.5 text-ink-muted hover:text-ink transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Daftar Produk */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-5">
              <p className="font-serif text-2xl text-ink-muted">Tas belanja Anda masih kosong.</p>
              <p className="text-xs text-ink-subtle max-w-xs leading-relaxed">
                Jelajahi koleksi extrait artisanal LA REINE atau temukan aroma signature Anda
                melalui konsultasi interaktif kami.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="px-7 py-3 bg-obsidian text-ivory text-[10px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
              >
                Jelajahi Katalog
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const hasShopee = isValidShopeeProductUrl(item.product.shopee_url);
              return (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-4 pb-6 border-b border-stone"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="w-20 h-24 bg-obsidian shrink-0 overflow-hidden border border-stone"
                  >
                    <img
                      src={item.product.images[0] || '/images/prod-nocturne.jpg'}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-lg text-ink hover:text-champagne-dark transition-colors block truncate"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle mt-0.5">
                          {item.size} &middot; {item.product.aroma_family}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        aria-label={`Hapus ${item.product.name}`}
                        className="text-ink-subtle hover:text-ink transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-stone bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity - 1)
                          }
                          aria-label="Kurangi jumlah"
                          className="p-1.5 text-ink-muted hover:text-ink"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs text-ink">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.quantity + 1)
                          }
                          aria-label="Tambah jumlah"
                          className="p-1.5 text-ink-muted hover:text-ink"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-xs tracking-wider text-ink font-medium">
                        {formatIDR(item.unitPrice * item.quantity)}
                      </span>
                    </div>

                    <div className="mt-2.5">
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
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-champagne-dark font-medium hover:underline"
                        >
                          <span>Checkout via Shopee</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <p className="text-[10px] text-ink-subtle">
                          Link Shopee belum tersedia untuk produk ini.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-stone bg-linen space-y-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-ink-muted">
              <span>Subtotal</span>
              <span className="text-base text-ink tracking-wider font-semibold">
                {formatIDR(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-ink-subtle leading-relaxed">
              Lanjutkan ke halaman tas belanja untuk meninjau pilihan Anda dan membuka tautan
              resmi Shopee setiap produk.
            </p>
            <Link
              to="/cart"
              onClick={() => setIsCartOpen(false)}
              className="block w-full text-center py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
            >
              Lanjut ke Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
};
