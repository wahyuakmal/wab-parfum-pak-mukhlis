import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Edit3,
  Globe,
  LogOut,
  Package,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import {
  deleteProductById,
  fetchCartEvents,
  fetchNewsletterSubscribers,
  saveProduct,
  saveSiteSettings,
  uploadImageAsset,
} from '../lib/dataService';
import { formatIDR, isValidShopeeProductUrl, slugify } from '../lib/format';
import type {
  AromaFamily,
  CartEventLog,
  NewsletterSubscriber,
  Product,
  SiteSettings,
} from '../types';

type AdminTab = 'products' | 'homepage' | 'activity';

const EMPTY_PRODUCT_FORM = {
  id: '',
  name: '',
  slug: '',
  subtitle: '',
  description: '',
  price: 35000,
  category: 'Extrait de Parfum',
  collection: 'Signature Collection',
  aroma_family: 'Oriental' as AromaFamily,
  imagesText: '/images/prod-nocturne.jpg',
  topNotes: '',
  middleNotes: '',
  baseNotes: '',
  size: '30 ml',
  longevity: '10 - 12 Jam',
  concentration: 'Extrait de Parfum (28%)',
  intensity: 'Kuat & Tahan Lama',
  stock: 10,
  shopee_url: '',
  is_best_seller: false,
  is_new_arrival: false,
  is_featured: false,
  is_active: true,
};

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    user,
    isAdmin,
    isLoadingAuth,
    isPreviewSandboxAdmin,
    signOut,
  } = useAuth();
  const { allProducts, collections, siteSettings, refreshStore, isPreviewMode } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [formState, setFormState] = useState(EMPTY_PRODUCT_FORM);
  const [editingProduct, setEditingProduct] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [cartEvents, setCartEvents] = useState<CartEventLog[]>([]);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  useEffect(() => {
    if (!isLoadingAuth && !isAdmin && !isPreviewSandboxAdmin) {
      navigate('/admin/login', { replace: true });
    }
  }, [isLoadingAuth, isAdmin, isPreviewSandboxAdmin, navigate]);

  useEffect(() => {
    if (isAdmin || isPreviewSandboxAdmin) {
      void fetchNewsletterSubscribers().then(setSubscribers);
      void fetchCartEvents().then(setCartEvents);
    }
  }, [isAdmin, isPreviewSandboxAdmin]);

  if (isLoadingAuth || (!isAdmin && !isPreviewSandboxAdmin)) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-alabaster text-ink-muted text-xs uppercase tracking-[0.26em]">
        Memverifikasi akses admin...
      </div>
    );
  }

  const startCreateProduct = () => {
    setFormState(EMPTY_PRODUCT_FORM);
    setEditingProduct(true);
    setStatusMessage(null);
  };

  const startEditProduct = (p: Product) => {
    setFormState({
      id: p.id,
      name: p.name,
      slug: p.slug,
      subtitle: p.subtitle || '',
      description: p.description,
      price: p.price,
      category: p.category,
      collection: p.collection,
      aroma_family: (p.aroma_family as AromaFamily) || 'Oriental',
      imagesText: p.images.join('\n'),
      topNotes: p.fragrance_notes.top.join(', '),
      middleNotes: p.fragrance_notes.middle.join(', '),
      baseNotes: p.fragrance_notes.base.join(', '),
      size: p.size,
      longevity: p.longevity || '',
      concentration: p.concentration || '',
      intensity: p.intensity || 'Kuat & Tahan Lama',
      stock: p.stock,
      shopee_url: p.shopee_url || '',
      is_best_seller: p.is_best_seller,
      is_new_arrival: Boolean(p.is_new_arrival),
      is_featured: Boolean(p.is_featured),
      is_active: p.is_active,
    });
    setEditingProduct(true);
    setStatusMessage(null);
  };

  const handleProductImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setSaving(true);
      const url = await uploadImageAsset(file, 'products');
      setFormState((prev) => ({
        ...prev,
        imagesText: prev.imagesText.trim()
          ? `${prev.imagesText.trim()}\n${url}`
          : url,
      }));
      setStatusMessage({ type: 'success', text: 'Foto produk berhasil diunggah.' });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengunggah foto.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLogoOrBannerUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof SiteSettings,
    folder: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setSaving(true);
      const url = await uploadImageAsset(file, folder);
      setSettingsForm((prev) => ({ ...prev, [field]: url }));
      setStatusMessage({
        type: 'success',
        text: 'Gambar diunggah. Klik "Simpan Pengaturan Beranda & Brand" untuk menerapkan.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal mengunggah gambar.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const trimmedShopee = formState.shopee_url.trim();
    if (trimmedShopee && !isValidShopeeProductUrl(trimmedShopee)) {
      setStatusMessage({
        type: 'error',
        text: 'Link Shopee harus berupa URL produk Shopee yang valid (contoh: https://shopee.co.id/...), atau kosongkan.',
      });
      return;
    }

    const splitCsv = (val: string) =>
      val
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

    const images = formState.imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const generatedSlug = formState.slug.trim() || slugify(formState.name);

    try {
      setSaving(true);
      await saveProduct({
        id: formState.id || undefined,
        name: formState.name.trim(),
        slug: generatedSlug,
        subtitle: formState.subtitle.trim(),
        description: formState.description.trim(),
        price: Number(formState.price),
        category: formState.category,
        collection: formState.collection,
        aroma_family: formState.aroma_family,
        images: images.length > 0 ? images : ['/images/prod-nocturne.jpg'],
        fragrance_notes: {
          top: splitCsv(formState.topNotes),
          middle: splitCsv(formState.middleNotes),
          base: splitCsv(formState.baseNotes),
        },
        size: formState.size.trim() || '30 ml',
        sizes: [
          {
            size: formState.size.trim() || '30 ml',
            price: Number(formState.price),
            stock: Number(formState.stock),
          },
        ],
        longevity: formState.longevity.trim(),
        concentration: formState.concentration.trim(),
        intensity: formState.intensity,
        stock: Number(formState.stock),
        shopee_url: trimmedShopee || null,
        is_best_seller: formState.is_best_seller,
        is_new_arrival: formState.is_new_arrival,
        is_featured: formState.is_featured,
        is_active: formState.is_active,
      });
      await refreshStore();
      setEditingProduct(false);
      setStatusMessage({ type: 'success', text: 'Produk berhasil disimpan.' });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menyimpan produk.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (!window.confirm(`Hapus produk "${name}" secara permanen?`)) return;
    try {
      await deleteProductById(id);
      await refreshStore();
      setStatusMessage({ type: 'success', text: `"${name}" berhasil dihapus.` });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menghapus produk.',
      });
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await saveSiteSettings(settingsForm);
      await refreshStore();
      setStatusMessage({
        type: 'success',
        text: 'Pengaturan beranda dan identitas brand berhasil diperbarui.',
      });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Gagal menyimpan pengaturan.',
      });
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    'w-full bg-alabaster border border-stone px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-champagne-dark';
  const labelCls = 'block text-[10px] uppercase tracking-[0.2em] text-ink-subtle mb-1.5';

  return (
    <div className="page-enter bg-alabaster min-h-screen py-12 px-5 md:px-10 text-ink">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-stone">
          <div className="flex items-center gap-4">
            <BrandLogo variant="admin" theme="light" />
            <div className="border-l border-stone pl-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                DASHBOARD ADMIN
              </p>
              <p className="text-xs text-ink-muted">
                {user?.email || 'Mode Sandbox Pratinjau Lokal'}
                {isPreviewMode ? ' (Penyimpanan Pratinjau)' : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await signOut();
              navigate('/admin/login');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-stone bg-white text-[10px] uppercase tracking-[0.22em] text-ink-muted hover:text-ink hover:border-champagne-dark transition-colors self-start md:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>

        {statusMessage && (
          <div
            className={`p-4 border text-xs ${
              statusMessage.type === 'error'
                ? 'border-red-300 bg-red-50 text-red-700'
                : 'border-champagne-dark/40 bg-linen text-champagne-dark font-medium'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Tab Navigasi */}
        <div className="flex flex-wrap gap-2 border-b border-stone pb-4">
          {[
            { id: 'products', label: 'Manajemen Produk', icon: Package },
            { id: 'homepage', label: 'Pengaturan Beranda & Logo', icon: Globe },
            { id: 'activity', label: 'Aktivitas Keranjang & Subscriber', icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-5 py-3 text-[10px] uppercase tracking-[0.22em] border transition-colors ${
                  active
                    ? 'bg-obsidian text-ivory border-obsidian font-medium'
                    : 'bg-white border-stone text-ink-muted hover:border-champagne-dark'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MANAJEMEN PRODUK */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl text-ink">
                Katalog Parfum ({allProducts.length})
              </h2>
              <button
                type="button"
                onClick={startCreateProduct}
                className="inline-flex items-center gap-2 px-6 py-3 bg-obsidian text-ivory text-[10px] uppercase tracking-[0.22em] font-medium hover:bg-champagne-dark transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Produk Baru</span>
              </button>
            </div>

            {editingProduct && (
              <form
                onSubmit={handleSaveProduct}
                className="bg-white border border-champagne-dark/40 p-6 md:p-8 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-stone pb-4">
                  <h3 className="font-serif text-2xl text-ink">
                    {formState.id ? `Edit ${formState.name}` : 'Tambah Parfum Baru'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingProduct(false)}
                    className="text-xs text-ink-subtle hover:text-ink"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className={labelCls}>Nama Produk *</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Slug URL</label>
                    <input
                      type="text"
                      value={formState.slug}
                      onChange={(e) =>
                        setFormState({ ...formState, slug: e.target.value })
                      }
                      placeholder="otomatis-dari-nama"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Subjudul / Karakter Singkat</label>
                    <input
                      type="text"
                      value={formState.subtitle}
                      onChange={(e) =>
                        setFormState({ ...formState, subtitle: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                  <div>
                    <label className={labelCls}>Harga (IDR) *</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={formState.price}
                      onChange={(e) =>
                        setFormState({ ...formState, price: Number(e.target.value) })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Stok *</label>
                    <input
                      type="number"
                      min={0}
                      required
                      value={formState.stock}
                      onChange={(e) =>
                        setFormState({ ...formState, stock: Number(e.target.value) })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Ukuran</label>
                    <input
                      type="text"
                      value={formState.size}
                      onChange={(e) =>
                        setFormState({ ...formState, size: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Keluarga Aroma</label>
                    <select
                      value={formState.aroma_family}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          aroma_family: e.target.value as AromaFamily,
                        })
                      }
                      className={inputCls}
                    >
                      {['Woody', 'Floral', 'Fresh', 'Oriental', 'Gourmand', 'Aquatic'].map(
                        (f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className={labelCls}>Kategori</label>
                    <select
                      value={formState.category}
                      onChange={(e) =>
                        setFormState({ ...formState, category: e.target.value })
                      }
                      className={inputCls}
                    >
                      <option value="Extrait de Parfum">Extrait de Parfum</option>
                      <option value="Eau de Parfum">Eau de Parfum</option>
                      <option value="Discovery & Coffret">Discovery &amp; Coffret</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Koleksi</label>
                    <select
                      value={formState.collection}
                      onChange={(e) =>
                        setFormState({ ...formState, collection: e.target.value })
                      }
                      className={inputCls}
                    >
                      {collections.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Ketahanan Aroma</label>
                    <input
                      type="text"
                      value={formState.longevity}
                      onChange={(e) =>
                        setFormState({ ...formState, longevity: e.target.value })
                      }
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Deskripsi Produk *</label>
                  <textarea
                    rows={3}
                    required
                    value={formState.description}
                    onChange={(e) =>
                      setFormState({ ...formState, description: e.target.value })
                    }
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className={labelCls}>Top Notes (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={formState.topNotes}
                      onChange={(e) =>
                        setFormState({ ...formState, topNotes: e.target.value })
                      }
                      placeholder="Saffron, Bergamot"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Middle Notes (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={formState.middleNotes}
                      onChange={(e) =>
                        setFormState({ ...formState, middleNotes: e.target.value })
                      }
                      placeholder="Mawar Damaskus, Dupa"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Base Notes (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={formState.baseNotes}
                      onChange={(e) =>
                        setFormState({ ...formState, baseNotes: e.target.value })
                      }
                      placeholder="Oud Tua, Amber Keemasan"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls}>
                      URL Produk Shopee (Tautan Langsung Per Produk)
                    </label>
                    <input
                      type="url"
                      value={formState.shopee_url}
                      onChange={(e) =>
                        setFormState({ ...formState, shopee_url: e.target.value })
                      }
                      placeholder="https://shopee.co.id/link-produk-resmi-anda"
                      className={inputCls}
                    />
                    <p className="mt-1 text-[11px] text-ink-subtle">
                      Kosongkan apabila produk ini belum tersedia di Shopee.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                        URL Foto Produk (satu per baris)
                      </label>
                      <label className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-champagne-dark font-medium cursor-pointer hover:underline">
                        <Upload className="w-3 h-3" />
                        <span>Unggah Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProductImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <textarea
                      rows={2}
                      value={formState.imagesText}
                      onChange={(e) =>
                        setFormState({ ...formState, imagesText: e.target.value })
                      }
                      className="w-full bg-alabaster border border-stone px-3.5 py-2 text-xs text-ink focus:outline-none focus:border-champagne-dark"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-2">
                  {[
                    { key: 'is_best_seller', label: 'Produk Terlaris (Best Seller)' },
                    { key: 'is_new_arrival', label: 'Rilisan Baru (New Arrival)' },
                    { key: 'is_featured', label: 'Produk Unggulan' },
                    { key: 'is_active', label: 'Aktif (Tampil di Toko)' },
                  ].map((flag) => (
                    <label
                      key={flag.key}
                      className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(
                          formState[flag.key as keyof typeof EMPTY_PRODUCT_FORM]
                        )}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            [flag.key]: e.target.checked,
                          })
                        }
                        className="accent-champagne-dark"
                      />
                      <span>{flag.label}</span>
                    </label>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors disabled:opacity-60"
                  >
                    {saving ? 'Menyimpan...' : 'Simpan Produk'}
                  </button>
                </div>
              </form>
            )}

            {/* Tabel Produk */}
            <div className="overflow-x-auto border border-stone bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-linen border-b border-stone text-[10px] uppercase tracking-[0.22em] text-ink-subtle">
                  <tr>
                    <th className="py-3.5 px-4">Parfum</th>
                    <th className="py-3.5 px-4">Koleksi</th>
                    <th className="py-3.5 px-4">Aroma</th>
                    <th className="py-3.5 px-4">Harga</th>
                    <th className="py-3.5 px-4">Stok</th>
                    <th className="py-3.5 px-4">Link Shopee</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone">
                  {allProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-alabaster/70">
                      <td className="py-4 px-4 flex items-center gap-3">
                        <img
                          src={p.images[0] || '/images/prod-nocturne.jpg'}
                          alt={p.name}
                          className="w-10 h-12 object-cover bg-obsidian shrink-0"
                        />
                        <div>
                          <p className="font-serif text-lg text-ink">{p.name}</p>
                          <p className="text-[11px] text-ink-subtle">{p.size}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-xs text-ink-muted">{p.collection}</td>
                      <td className="py-4 px-4 text-xs text-champagne-dark font-medium">
                        {p.aroma_family}
                      </td>
                      <td className="py-4 px-4 text-xs text-ink font-medium">
                        {formatIDR(p.price)}
                      </td>
                      <td className="py-4 px-4 text-xs text-ink-muted">{p.stock}</td>
                      <td className="py-4 px-4 text-xs">
                        {isValidShopeeProductUrl(p.shopee_url) ? (
                          <span className="text-champagne-dark font-medium">Tersedia</span>
                        ) : (
                          <span className="text-ink-subtle">Belum Diatur</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-xs">
                        <span
                          className={`px-2 py-0.5 border text-[10px] uppercase tracking-wider ${
                            p.is_active
                              ? 'border-champagne-dark/50 text-champagne-dark bg-linen'
                              : 'border-stone text-ink-subtle'
                          }`}
                        >
                          {p.is_active ? 'Aktif' : 'Disembunyikan'}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => startEditProduct(p)}
                          aria-label={`Edit ${p.name}`}
                          className="p-1.5 text-ink-muted hover:text-champagne-dark inline-flex"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          aria-label={`Hapus ${p.name}`}
                          className="p-1.5 text-ink-subtle hover:text-red-600 inline-flex"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: PENGATURAN BERANDA & LOGO */}
        {activeTab === 'homepage' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-stone p-6 md:p-8 space-y-8"
          >
            <div className="space-y-2 border-b border-stone pb-4">
              <h2 className="font-serif text-3xl text-ink">
                Pengaturan Beranda &amp; Aset Resmi Brand
              </h2>
              <p className="text-xs text-ink-muted">
                Perbarui teks pengumuman, banner hero, narasi editorial, file logo LR resmi,
                dan tautan kanal resmi toko.
              </p>
            </div>

            {/* Unggah Logo Resmi */}
            <div className="p-5 border border-stone bg-linen space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-champagne-dark font-medium">
                    ASET LOGO RESMI LA REINE
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    Unggah file gambar monogram LR asli Anda (PNG/SVG) atau gunakan{' '}
                    <code className="text-ink font-medium">/logo-la-reine.png</code>.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-5 py-2.5 border border-champagne-dark text-champagne-dark font-medium text-[10px] uppercase tracking-[0.2em] bg-white cursor-pointer hover:bg-champagne-dark hover:text-ivory transition-colors shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Unggah Logo Resmi</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleLogoOrBannerUpload(e, 'logo_url', 'brand')}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                type="text"
                value={settingsForm.logo_url}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, logo_url: e.target.value })
                }
                placeholder="/logo-la-reine.png"
                className="w-full bg-white border border-stone px-3.5 py-2 text-xs text-ink focus:outline-none focus:border-champagne-dark"
              />
            </div>

            {/* Bilah Pengumuman */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
              <div className="md:col-span-9">
                <label className={labelCls}>Teks Promo Announcement Bar</label>
                <input
                  type="text"
                  value={settingsForm.announcement_text}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      announcement_text: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="md:col-span-3 pb-2">
                <label className="inline-flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settingsForm.announcement_active}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        announcement_active: e.target.checked,
                      })
                    }
                    className="accent-champagne-dark"
                  />
                  <span>Tampilkan Announcement Bar</span>
                </label>
              </div>
            </div>

            {/* Bagian Hero */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Headline Hero</label>
                <input
                  type="text"
                  value={settingsForm.hero_headline}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_headline: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-ink-subtle">
                    URL Gambar Banner Hero
                  </label>
                  <label className="text-[10px] uppercase tracking-[0.18em] text-champagne-dark font-medium cursor-pointer hover:underline">
                    Unggah Banner
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleLogoOrBannerUpload(e, 'hero_image_url', 'banners')
                      }
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={settingsForm.hero_image_url}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, hero_image_url: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Subheadline Hero</label>
              <textarea
                rows={2}
                value={settingsForm.hero_subheadline}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, hero_subheadline: e.target.value })
                }
                className={inputCls}
              />
            </div>

            {/* Koleksi Pilihan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Judul Koleksi Pilihan</label>
                <input
                  type="text"
                  value={settingsForm.featured_collection_title}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      featured_collection_title: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>URL Gambar Koleksi Pilihan</label>
                <input
                  type="text"
                  value={settingsForm.featured_collection_image_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      featured_collection_image_url: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Deskripsi Koleksi Pilihan</label>
              <textarea
                rows={2}
                value={settingsForm.featured_collection_description}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    featured_collection_description: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>

            {/* Sosial & Kanal Toko */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className={labelCls}>URL Instagram</label>
                <input
                  type="url"
                  value={settingsForm.instagram_url}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, instagram_url: e.target.value })
                  }
                  placeholder="https://instagram.com/..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>URL TikTok</label>
                <input
                  type="url"
                  value={settingsForm.tiktok_url}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, tiktok_url: e.target.value })
                  }
                  placeholder="https://tiktok.com/@..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>URL Toko Resmi Shopee</label>
                <input
                  type="url"
                  value={settingsForm.shopee_store_url}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      shopee_store_url: e.target.value,
                    })
                  }
                  placeholder="https://shopee.co.id/..."
                  className={inputCls}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors disabled:opacity-60"
            >
              {saving ? 'Menyimpan...' : 'Simpan Pengaturan Beranda & Brand'}
            </button>
          </form>
        )}

        {/* TAB 3: AKTIVITAS KERANJANG & NEWSLETTER */}
        {activeTab === 'activity' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-stone p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone pb-3">
                <h2 className="font-serif text-2xl text-ink">
                  Aktivitas Tas Belanja &amp; Klik Shopee
                </h2>
                <span className="text-xs text-champagne-dark font-medium">
                  {cartEvents.length} aktivitas
                </span>
              </div>
              <p className="text-xs text-ink-subtle">
                Catatan aktivitas pengunjung saat menambahkan produk ke tas belanja atau
                membuka tautan produk Shopee. Tidak ada data transaksi palsu.
              </p>

              {cartEvents.length === 0 ? (
                <p className="text-sm text-ink-muted py-6">
                  Belum ada aktivitas tas belanja maupun klik Shopee yang tercatat.
                </p>
              ) : (
                <div className="divide-y divide-stone max-h-96 overflow-y-auto">
                  {cartEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="py-3 flex items-center justify-between gap-4 text-xs"
                    >
                      <div>
                        <p className="text-ink font-medium">{ev.product_name}</p>
                        <p className="text-ink-subtle">
                          {ev.event_type === 'shopee_redirect'
                            ? 'Membuka Link Shopee'
                            : 'Ditambahkan ke Tas'}{' '}
                          &middot; {ev.size} &times; {ev.quantity}
                        </p>
                      </div>
                      <span className="text-champagne-dark font-medium">
                        {formatIDR(ev.subtotal)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-stone p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-stone pb-3">
                <h2 className="font-serif text-2xl text-ink">
                  Pelanggan Newsletter
                </h2>
                <span className="text-xs text-champagne-dark font-medium">
                  {subscribers.length} pelanggan
                </span>
              </div>

              {subscribers.length === 0 ? (
                <p className="text-sm text-ink-muted py-6">
                  Belum ada pelanggan newsletter yang terdaftar.
                </p>
              ) : (
                <div className="divide-y divide-stone max-h-96 overflow-y-auto">
                  {subscribers.map((sub) => (
                    <div
                      key={sub.id}
                      className="py-3 flex items-center justify-between text-xs"
                    >
                      <span className="text-ink">{sub.email}</span>
                      <span className="text-ink-subtle">
                        {new Date(sub.created_at).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
