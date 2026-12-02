export type AromaFamily =
  | 'Woody'
  | 'Floral'
  | 'Fresh'
  | 'Oriental'
  | 'Gourmand'
  | 'Aquatic';

export type CollectionName =
  | "Men's Fragrance"
  | "Women's Fragrance"
  | 'Unisex Fragrance'
  | 'Signature Collection'
  | 'Limited Edition';

export interface FragranceNotes {
  top: string[];
  middle: string[];
  base: string[];
}

export interface ProductSizeOption {
  size: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  subtitle?: string;
  description: string;
  price: number;
  category: string;
  collection: string;
  aroma_family: AromaFamily | string;
  images: string[];
  fragrance_notes: FragranceNotes;
  size: string;
  sizes?: ProductSizeOption[];
  longevity?: string;
  concentration?: string;
  character_tags?: string[];
  occasion_tags?: string[];
  intensity?: string;
  stock: number;
  shopee_url?: string | null;
  is_best_seller: boolean;
  is_new_arrival?: boolean;
  is_featured?: boolean;
  is_active: boolean;
  created_at: string;
  is_sample_preview?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  image_url: string;
  is_featured: boolean;
  sort_order: number;
  is_active: boolean;
}

export interface SiteSettings {
  id: string;
  announcement_text: string;
  announcement_active: boolean;
  hero_headline: string;
  hero_subheadline: string;
  hero_cta_text: string;
  hero_image_url: string;
  brand_intro_title: string;
  brand_intro_body: string;
  brand_intro_image_url: string;
  featured_collection_slug: string;
  featured_collection_title: string;
  featured_collection_description: string;
  featured_collection_image_url: string;
  philosophy_title: string;
  philosophy_body: string;
  logo_url: string;
  instagram_url: string;
  tiktok_url: string;
  shopee_store_url: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  updated_at?: string;
}

export interface CartItem {
  product: Product;
  size: string;
  unitPrice: number;
  quantity: number;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  created_at: string;
}

export interface CartEventLog {
  id: string;
  event_type: 'add_to_cart' | 'shopee_redirect' | 'cart_checkout_opened';
  product_id?: string | null;
  product_name: string;
  size?: string;
  quantity: number;
  subtotal: number;
  shopee_url?: string | null;
  created_at: string;
}
