# LA REINE — Premium Scents E-Commerce Platform

Luxury international perfumery storefront and authenticated management portal for **LA REINE** (*"SCENT THAT DEFINES YOU."*), built with React, Vite, TypeScript, Tailwind CSS, React Router, and Supabase.

---

## 1. Official Brand Logo Setup

To preserve the authentic **LR** monogram without modification:
1. Place your official logo file at `public/logo-la-reine.png` (recommended transparent PNG or SVG; also used as the site favicon).
2. Or upload it directly after signing in to `/admin` under **Homepage & Brand Assets -> Official LA REINE Logo Asset**.

---

## 2. Local Development Setup

### Prerequisites
- Node.js 18+ and npm

### Install & Run
```bash
npm install
npm run dev
```

When `.env` is not configured yet, the application automatically runs in **Sample Preview Mode** with sample preview fragrances (`shopee_url` intentionally empty) and local browser preview persistence so every page, filter, cart, quiz, and admin UI preview can be tested locally.

---

## 3. Supabase Database, Storage & Auth Setup

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` and fill in your **public** project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-public-anon-key
   ```
   > **Security Notice:** Never place the Supabase `service_role` key in `.env` or any frontend file.
3. Open **SQL Editor** in Supabase and run:
   - `supabase/schema.sql` (creates `products`, `categories`, `collections`, `site_settings`, `newsletter_subscribers`, `cart_events`, `admin_users`, Row Level Security policies, and the `product-images` Storage bucket).
   - `supabase/seed.sql` (inserts sample preview collections, categories, and fragrances).
4. **Create an Admin Account**:
   - In Supabase **Authentication -> Users**, create an admin user (email + password).
   - Copy that user's UUID and run in SQL Editor:
     ```sql
     insert into public.admin_users (user_id, email)
     values ('YOUR-AUTH-USER-UUID', 'admin@yourdomain.com');
     ```
   - Sign in at `/admin/login`.

---

## 4. Per-Product Shopee Integration

- Each product has a dedicated `shopee_url` column editable from `/admin`.
- When `shopee_url` contains a valid Shopee product link, **Buy via Shopee** on the product detail page and shopping bag links directly to that product's listing.
- When `shopee_url` is empty, the site displays an availability notice instead of generating fake links or fake payment gateways.

---

## 5. Production Build & Vercel Deployment

Verify locally:
```bash
npm run lint
npm run build
```

Deploy to Vercel:
1. Import this repository in Vercel.
2. Add environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings.
3. `vercel.json` is already configured with SPA rewrites so all React Router routes resolve cleanly.
