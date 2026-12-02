import {
  PREVIEW_CATEGORIES,
  PREVIEW_COLLECTIONS,
  PREVIEW_PRODUCTS,
  PREVIEW_SITE_SETTINGS,
} from '../data/previewData';
import type {
  CartEventLog,
  Category,
  Collection,
  NewsletterSubscriber,
  Product,
  SiteSettings,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

const LS_KEYS = {
  products: 'la_reine_preview_products_v2',
  settings: 'la_reine_preview_settings_v2',
  subscribers: 'la_reine_preview_subscribers_v1',
  cartEvents: 'la_reine_preview_cart_events_v1',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in preview mode
  }
}

export async function fetchProducts(includeInactive = false): Promise<{
  products: Product[];
  isPreview: boolean;
}> {
  if (isSupabaseConfigured && supabase) {
    let query = supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!includeInactive) {
      query = query.eq('is_active', true);
    }

    const { data, error } = await query;
    if (!error && data) {
      return { products: data as Product[], isPreview: false };
    }
  }

  const localProducts = readLocal<Product[]>(LS_KEYS.products, PREVIEW_PRODUCTS);
  return {
    products: includeInactive ? localProducts : localProducts.filter((p) => p.is_active),
    isPreview: true,
  };
}

export async function fetchCollections(): Promise<Collection[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('collections')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data as Collection[];
    }
  }
  return PREVIEW_COLLECTIONS;
}

export async function fetchCategories(): Promise<Category[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (!error && data && data.length > 0) {
      return data as Category[];
    }
  }
  return PREVIEW_CATEGORIES;
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'default')
      .maybeSingle();

    if (!error && data) {
      return data as SiteSettings;
    }
  }
  return readLocal<SiteSettings>(LS_KEYS.settings, PREVIEW_SITE_SETTINGS);
}

export async function saveProduct(
  payload: Omit<Product, 'id' | 'created_at'> & { id?: string }
): Promise<Product> {
  if (isSupabaseConfigured && supabase) {
    if (payload.id) {
      const { id, ...updates } = payload;
      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data as Product;
    }

    const { data, error } = await supabase
      .from('products')
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as Product;
  }

  // Local preview mode persistence
  const existing = readLocal<Product[]>(LS_KEYS.products, PREVIEW_PRODUCTS);
  if (payload.id) {
    const updatedList = existing.map((item) =>
      item.id === payload.id
        ? { ...item, ...payload, is_sample_preview: true }
        : item
    );
    writeLocal(LS_KEYS.products, updatedList);
    return updatedList.find((item) => item.id === payload.id)!;
  }

  const created: Product = {
    ...payload,
    id: `preview-${Date.now()}`,
    created_at: new Date().toISOString(),
    is_sample_preview: true,
  };
  writeLocal(LS_KEYS.products, [created, ...existing]);
  return created;
}

export async function deleteProductById(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const existing = readLocal<Product[]>(LS_KEYS.products, PREVIEW_PRODUCTS);
  writeLocal(
    LS_KEYS.products,
    existing.filter((p) => p.id !== id)
  );
}

export async function saveSiteSettings(
  updates: Partial<SiteSettings>
): Promise<SiteSettings> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('site_settings')
      .upsert({ id: 'default', ...updates, updated_at: new Date().toISOString() })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as SiteSettings;
  }

  const current = readLocal<SiteSettings>(LS_KEYS.settings, PREVIEW_SITE_SETTINGS);
  const merged = { ...current, ...updates, updated_at: new Date().toISOString() };
  writeLocal(LS_KEYS.settings, merged);
  return merged;
}

export async function uploadImageAsset(file: File, folder = 'products'): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
    const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage
      .from('product-images')
      .upload(filePath, file, { upsert: true });

    if (error) throw new Error(error.message);

    const { data } = supabase.storage.from('product-images').getPublicUrl(filePath);
    return data.publicUrl;
  }

  // Local preview mode fallback using Data URL (no backend storage available)
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function subscribeToNewsletter(email: string): Promise<{ ok: boolean; message: string }> {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return { ok: false, message: 'Mohon masukkan alamat email yang valid.' };
  }

  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: normalized });

    if (error) {
      if (error.code === '23505') {
        return { ok: true, message: 'Email Anda sudah terdaftar di lingkaran privat LA REINE.' };
      }
      return { ok: false, message: error.message };
    }
    return { ok: true, message: 'Selamat datang di Dunia LA REINE.' };
  }

  const existing = readLocal<NewsletterSubscriber[]>(LS_KEYS.subscribers, []);
  if (existing.some((s) => s.email === normalized)) {
    return { ok: true, message: 'Email Anda sudah terdaftar di lingkaran privat LA REINE.' };
  }
  writeLocal(LS_KEYS.subscribers, [
    { id: `sub-${Date.now()}`, email: normalized, created_at: new Date().toISOString() },
    ...existing,
  ]);
  return { ok: true, message: 'Selamat datang di Dunia LA REINE.' };
}

export async function fetchNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as NewsletterSubscriber[];
  }
  return readLocal<NewsletterSubscriber[]>(LS_KEYS.subscribers, []);
}

export async function logCartEvent(
  event: Omit<CartEventLog, 'id' | 'created_at'>
): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('cart_events').insert(event);
    return;
  }

  const existing = readLocal<CartEventLog[]>(LS_KEYS.cartEvents, []);
  writeLocal(LS_KEYS.cartEvents, [
    {
      ...event,
      id: `evt-${Date.now()}`,
      created_at: new Date().toISOString(),
    },
    ...existing.slice(0, 49),
  ]);
}

export async function fetchCartEvents(): Promise<CartEventLog[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cart_events')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (!error && data) return data as CartEventLog[];
  }
  return readLocal<CartEventLog[]>(LS_KEYS.cartEvents, []);
}
