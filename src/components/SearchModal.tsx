import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatIDR } from '../lib/format';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter((p) => {
      const notes = [
        ...p.fragrance_notes.top,
        ...p.fragrance_notes.middle,
        ...p.fragrance_notes.base,
      ]
        .join(' ')
        .toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.aroma_family.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        (p.subtitle || '').toLowerCase().includes(q) ||
        notes.includes(q)
      );
    });
  }, [products, query]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-alabaster/97 backdrop-blur-md flex flex-col text-ink">
      <div className="max-w-4xl w-full mx-auto px-6 pt-12 pb-8 flex items-center justify-between border-b border-stone">
        <div className="flex items-center gap-4 flex-1">
          <Search className="w-5 h-5 text-champagne-dark shrink-0" strokeWidth={1.5} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari parfum, notes aroma (mis. Saffron, Iris, Oud), atau koleksi..."
            className="w-full bg-transparent text-ink placeholder:text-ink-subtle text-lg md:text-2xl font-serif tracking-wide focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => setIsSearchOpen(false)}
          aria-label="Tutup pencarian"
          className="p-2 text-ink-muted hover:text-ink transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-4xl w-full mx-auto px-6 py-8 flex-1 overflow-y-auto">
        <p className="text-[10px] uppercase tracking-[0.26em] text-ink-subtle mb-6">
          {query.trim() ? `Hasil Pencarian (${matches.length})` : 'Rekomendasi Pilihan'}
        </p>

        {matches.length === 0 ? (
          <p className="font-serif text-2xl text-ink-muted py-12">
            Tidak ada parfum yang cocok dengan &ldquo;{query}&rdquo;.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {matches.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center gap-4 p-3 border border-stone hover:border-champagne-dark bg-white transition-colors"
              >
                <img
                  src={product.images[0] || '/images/prod-nocturne.jpg'}
                  alt={product.name}
                  className="w-16 h-20 object-cover bg-obsidian shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-dark font-medium">
                    {product.aroma_family}
                  </p>
                  <h3 className="font-serif text-xl text-ink truncate">{product.name}</h3>
                  <p className="text-xs text-ink-muted mt-1 font-medium">
                    {formatIDR(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
