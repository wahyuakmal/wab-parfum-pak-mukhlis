import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { AROMA_PROFILES } from '../data/previewData';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';
type PriceBucket = 'all' | 'under-1500' | '1500-1800' | 'above-1800';

export const ShopPage: React.FC = () => {
  const { products, collections, isPreviewMode } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCollection, setSelectedCollection] = useState<string>(
    searchParams.get('collection') || 'All'
  );
  const [selectedAroma, setSelectedAroma] = useState<string>(
    searchParams.get('aroma') || 'All'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceBucket, setPriceBucket] = useState<PriceBucket>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('q') || '');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const colParam = searchParams.get('collection');
    const aromaParam = searchParams.get('aroma');
    if (colParam) setSelectedCollection(colParam);
    if (aromaParam) setSelectedAroma(aromaParam);
  }, [searchParams]);

  const categoriesList = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...unique];
  }, [products]);

  const collectionNames = useMemo(
    () => ['All', ...collections.map((c) => c.name)],
    [collections]
  );

  const aromaNames = useMemo(
    () => ['All', ...AROMA_PROFILES.map((a) => a.family)],
    []
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (
        selectedCollection !== 'All' &&
        p.collection.toLowerCase() !== selectedCollection.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedCategory !== 'All' &&
        p.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (
        selectedAroma !== 'All' &&
        p.aroma_family.toLowerCase() !== selectedAroma.toLowerCase()
      ) {
        return false;
      }

      if (priceBucket === 'under-1500' && p.price >= 1500000) return false;
      if (priceBucket === '1500-1800' && (p.price < 1500000 || p.price > 1800000)) {
        return false;
      }
      if (priceBucket === 'above-1800' && p.price <= 1800000) return false;

      if (q) {
        const notes = [
          ...p.fragrance_notes.top,
          ...p.fragrance_notes.middle,
          ...p.fragrance_notes.base,
        ]
          .join(' ')
          .toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          (p.subtitle || '').toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.aroma_family.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          notes.includes(q);
        if (!match) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    } else {
      sorted.sort((a, b) => Number(b.is_best_seller) - Number(a.is_best_seller));
    }

    return sorted;
  }, [
    products,
    selectedCollection,
    selectedCategory,
    selectedAroma,
    priceBucket,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCollection('All');
    setSelectedAroma('All');
    setSelectedCategory('All');
    setPriceBucket('all');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCollection !== 'All' ||
    selectedAroma !== 'All' ||
    selectedCategory !== 'All' ||
    priceBucket !== 'all' ||
    searchQuery.trim() !== '';

  return (
    <div className="page-enter bg-obsidian min-h-screen py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="border-b border-white/10 pb-10 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
              THE ATELIER CATALOG
            </p>
            <h1 className="font-serif text-4xl md:text-6xl text-ivory font-normal">
              {selectedCollection !== 'All' ? selectedCollection : 'All Fragrances'}
            </h1>
            <p className="text-sm text-ivory-muted font-light max-w-xl">
              Explore LA REINE extraits and eaux de parfum crafted with cold-pressed citrus,
              aged resins, and rare woods.
            </p>
          </div>

          {isPreviewMode && (
            <span className="self-start md:self-auto px-3.5 py-1.5 border border-champagne/30 text-[10px] uppercase tracking-[0.22em] text-champagne">
              Sample Preview Catalog
            </span>
          )}
        </div>

        {/* Search & Sort Toolbar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-ivory-subtle absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fragrance name, note, or mood..."
              aria-label="Search catalog"
              className="w-full bg-charcoal border border-white/15 pl-11 pr-4 py-3 text-sm text-ivory placeholder:text-ivory-subtle focus:outline-none focus:border-champagne"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-3 border border-white/15 text-xs uppercase tracking-[0.2em] text-ivory"
            >
              <SlidersHorizontal className="w-4 h-4 text-champagne" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-[10px] uppercase tracking-[0.2em] text-ivory-subtle"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-charcoal border border-white/15 px-4 py-2.5 text-xs text-ivory focus:outline-none focus:border-champagne"
              >
                <option value="featured">Best Sellers &amp; Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Filters Sidebar */}
          <aside
            className={`lg:col-span-3 space-y-8 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            {/* Collection Filter */}
            <div className="space-y-3 pb-6 border-b border-white/10">
              <h2 className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                Collection
              </h2>
              <div className="flex flex-col gap-2">
                {collectionNames.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedCollection(name)}
                    className={`text-left text-sm py-1 transition-colors ${
                      selectedCollection.toLowerCase() === name.toLowerCase()
                        ? 'text-ivory font-medium'
                        : 'text-ivory-subtle hover:text-ivory-muted'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-3 pb-6 border-b border-white/10">
              <h2 className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                Category
              </h2>
              <div className="flex flex-col gap-2">
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-sm py-1 transition-colors ${
                      selectedCategory === cat
                        ? 'text-ivory font-medium'
                        : 'text-ivory-subtle hover:text-ivory-muted'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Aroma Family Filter */}
            <div className="space-y-3 pb-6 border-b border-white/10">
              <h2 className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                Aroma Family
              </h2>
              <div className="flex flex-wrap gap-2">
                {aromaNames.map((aroma) => {
                  const active = selectedAroma.toLowerCase() === aroma.toLowerCase();
                  return (
                    <button
                      key={aroma}
                      type="button"
                      onClick={() => setSelectedAroma(aroma)}
                      className={`px-3 py-1.5 text-xs border transition-colors ${
                        active
                          ? 'bg-ivory text-obsidian border-ivory'
                          : 'border-white/15 text-ivory-muted hover:border-champagne/50'
                      }`}
                    >
                      {aroma}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3 pb-6 border-b border-white/10">
              <h2 className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                Price Range
              </h2>
              <div className="flex flex-col gap-2 text-sm">
                {[
                  { id: 'all', label: 'All Prices' },
                  { id: 'under-1500', label: 'Under IDR 1,500,000' },
                  { id: '1500-1800', label: 'IDR 1,500,000 – 1,800,000' },
                  { id: 'above-1800', label: 'Above IDR 1,800,000' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriceBucket(opt.id as PriceBucket)}
                    className={`text-left py-1 transition-colors ${
                      priceBucket === opt.id
                        ? 'text-ivory font-medium'
                        : 'text-ivory-subtle hover:text-ivory-muted'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-champagne hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                <span>Clear All Filters</span>
              </button>
            )}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-6 text-xs text-ivory-subtle">
              <span>
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'creation' : 'creations'}
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="border border-white/10 bg-charcoal/30 p-14 text-center space-y-4">
                <p className="font-serif text-3xl text-ivory">No matching fragrances</p>
                <p className="text-sm text-ivory-muted font-light">
                  Try widening your aroma family, price range, or search keyword.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-7 py-3 bg-ivory text-obsidian text-[10px] uppercase tracking-[0.22em] font-medium hover:bg-champagne transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
