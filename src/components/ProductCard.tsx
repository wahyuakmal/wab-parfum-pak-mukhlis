import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatIDR } from '../lib/format';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();
  const [hovered, setHovered] = useState(false);

  const primaryImage = product.images[0] || '/images/prod-nocturne.jpg';
  const secondaryImage = product.images[1] || primaryImage;

  return (
    <article
      className="group flex flex-col bg-charcoal/50 border border-white/10 hover:border-champagne/40 transition-colors duration-500"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Foto Produk */}
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-obsidian block"
      >
        <img
          src={hovered && secondaryImage !== primaryImage ? secondaryImage : primaryImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
        />

        {/* Badge */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          {product.is_best_seller && (
            <span className="bg-obsidian/85 backdrop-blur-sm border border-champagne/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] text-champagne">
              Best Seller
            </span>
          )}
          {product.is_new_arrival && (
            <span className="bg-ivory text-obsidian px-2.5 py-1 text-[9px] uppercase tracking-[0.22em] font-medium">
              New Arrival
            </span>
          )}
        </div>

        {product.stock <= 0 && (
          <div className="absolute inset-0 bg-obsidian/65 flex items-center justify-center">
            <span className="border border-white/30 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-ivory">
              Stok Habis
            </span>
          </div>
        )}
      </Link>

      {/* Detail Kartu */}
      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.22em] text-champagne mb-2">
            <span>{product.aroma_family}</span>
            <span className="text-ivory-subtle">{product.size}</span>
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-xl md:text-2xl tracking-wide text-ivory group-hover:text-champagne transition-colors">
              {product.name}
            </h3>
          </Link>
          {product.subtitle && (
            <p className="mt-1 text-xs text-ivory-muted font-light line-clamp-1">
              {product.subtitle}
            </p>
          )}
          <p className="mt-3 text-sm tracking-wider text-ivory font-light">
            {formatIDR(product.price)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
          <Link
            to={`/product/${product.slug}`}
            className="text-center py-2.5 px-3 border border-white/20 text-[10px] uppercase tracking-[0.2em] text-ivory-muted hover:border-ivory hover:text-ivory transition-colors"
          >
            Lihat Detail
          </Link>
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product, product.size, 1)}
            className="py-2.5 px-3 bg-ivory text-obsidian text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-champagne transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Beli Sekarang
          </button>
        </div>
      </div>
    </article>
  );
};
