import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  PREVIEW_CATEGORIES,
  PREVIEW_COLLECTIONS,
  PREVIEW_PRODUCTS,
  PREVIEW_SITE_SETTINGS,
} from '../data/previewData';
import {
  fetchCategories,
  fetchCollections,
  fetchProducts,
  fetchSiteSettings,
  logCartEvent,
} from '../lib/dataService';
import type { CartItem, Category, Collection, Product, SiteSettings } from '../types';

const CART_STORAGE_KEY = 'la_reine_shopping_bag_v1';

interface StoreContextValue {
  products: Product[];
  allProducts: Product[];
  collections: Collection[];
  categories: Category[];
  siteSettings: SiteSettings;
  isPreviewMode: boolean;
  isLoadingData: boolean;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  refreshStore: () => Promise<void>;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PREVIEW_PRODUCTS);
  const [allProducts, setAllProducts] = useState<Product[]>(PREVIEW_PRODUCTS);
  const [collections, setCollections] = useState<Collection[]>(PREVIEW_COLLECTIONS);
  const [categories, setCategories] = useState<Category[]>(PREVIEW_CATEGORIES);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(PREVIEW_SITE_SETTINGS);
  const [isPreviewMode, setIsPreviewMode] = useState<boolean>(true);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  const refreshStore = useCallback(async () => {
    setIsLoadingData(true);
    try {
      const [prodRes, allProdRes, cols, cats, settings] = await Promise.all([
        fetchProducts(false),
        fetchProducts(true),
        fetchCollections(),
        fetchCategories(),
        fetchSiteSettings(),
      ]);
      setProducts(prodRes.products);
      setAllProducts(allProdRes.products);
      setIsPreviewMode(prodRes.isPreview);
      setCollections(cols);
      setCategories(cats);
      setSiteSettings(settings);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    void refreshStore();
  }, [refreshStore]);

  const addToCart = useCallback((product: Product, size?: string, quantity = 1) => {
    const chosenSize = size || product.size || '100 ml';
    const matchedSize = product.sizes?.find((s) => s.size === chosenSize);
    const unitPrice = matchedSize ? matchedSize.price : product.price;
    const maxStock = matchedSize ? matchedSize.stock : product.stock;

    if (maxStock <= 0) return;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === chosenSize
      );
      if (idx >= 0) {
        const next = [...prev];
        const nextQty = Math.min(maxStock, next[idx].quantity + quantity);
        next[idx] = { ...next[idx], quantity: nextQty, product, unitPrice };
        return next;
      }
      return [
        ...prev,
        {
          product,
          size: chosenSize,
          unitPrice,
          quantity: Math.min(maxStock, Math.max(1, quantity)),
        },
      ];
    });

    setIsCartOpen(true);

    void logCartEvent({
      event_type: 'add_to_cart',
      product_id: product.id.startsWith('prod-') || product.id.startsWith('preview-') ? null : product.id,
      product_name: product.name,
      size: chosenSize,
      quantity,
      subtotal: unitPrice * quantity,
      shopee_url: product.shopee_url ?? null,
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((item) => !(item.product.id === productId && item.size === size))
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) => {
          if (item.product.id === productId && item.size === size) {
            const matchedSize = item.product.sizes?.find((s) => s.size === size);
            const maxStock = matchedSize ? matchedSize.stock : item.product.stock;
            return { ...item, quantity: Math.min(Math.max(1, quantity), Math.max(1, maxStock)) };
          }
          return item;
        })
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        allProducts,
        collections,
        categories,
        siteSettings,
        isPreviewMode,
        isLoadingData,
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        isSearchOpen,
        setIsCartOpen,
        setIsSearchOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        refreshStore,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
