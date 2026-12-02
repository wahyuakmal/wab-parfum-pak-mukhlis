# LA REINE — Platform E-Commerce Parfum Premium

Website e-commerce rumah parfum mewah **LA REINE — PREMIUM SCENTS** (*"SCENT THAT DEFINES YOU."*), dibangun menggunakan **React, Vite, TypeScript, Tailwind CSS, React Router, dan Supabase**.

---

## 1. Pengaturan Logo Resmi Brand (LR)

Untuk menjaga keaslian desain monogram **LR** tanpa perubahan:
1. Letakkan file gambar logo resmi Anda di `public/logo-la-reine.png` (PNG transparan atau SVG; otomatis digunakan juga sebagai favicon).
2. Atau unggah langsung setelah masuk ke `/admin` melalui menu **Pengaturan Beranda & Logo → Aset Logo Resmi LA REINE**.

---

## 2. Menjalankan Secara Lokal

### Prasyarat
- Node.js 18+ dan npm

### Instalasi & Menjalankan Server Lokal
```bash
npm install
npm run dev
```

Apabila file `.env` belum dikonfigurasi, aplikasi otomatis berjalan dalam **Mode Pratinjau** dengan data contoh parfum (`shopee_url` dibiarkan kosong) dan penyimpanan pratinjau lokal di browser agar seluruh halaman, filter, keranjang, kuis aroma, dan tampilan admin dapat dicoba secara lokal.

---

## 3. Pengaturan Database, Storage & Autentikasi Supabase

1. Buat proyek baru di [supabase.com](https://supabase.com).
2. Salin `.env.example` menjadi `.env` dan isi kredensial **publik** proyek Anda:
   ```env
   VITE_SUPABASE_URL=https://id-proyek-anda.supabase.co
   VITE_SUPABASE_ANON_KEY=anon-key-publik-anda
   ```
   > **Keamanan:** Jangan pernah menaruh `service_role` key Supabase di `.env` maupun kode frontend.
3. Buka **SQL Editor** di dashboard Supabase dan jalankan secara berurutan:
   - `supabase/schema.sql` (membuat tabel `products`, `categories`, `collections`, `site_settings`, `newsletter_subscribers`, `cart_events`, `admin_users`, aturan Row Level Security, dan bucket Storage `product-images`).
   - `supabase/seed.sql` (mengisi data contoh awal koleksi, kategori, dan produk parfum).
4. **Membuat Akun Admin**:
   - Di Supabase **Authentication → Users**, tambahkan user admin (email & password).
   - Salin UUID user tersebut lalu jalankan di SQL Editor:
     ```sql
     insert into public.admin_users (user_id, email)
     values ('UUID-USER-AUTH-ANDA', 'admin@domainanda.com');
     ```
   - Masuk melalui halaman `/admin/login`.

---

## 4. Integrasi Shopee Per Produk

- Setiap produk memiliki kolom `shopee_url` yang dapat diatur melalui `/admin`.
- Jika `shopee_url` berisi tautan produk Shopee yang valid, tombol **Beli via Shopee** di halaman detail produk dan tas belanja akan mengarahkan langsung ke halaman produk Shopee tersebut.
- Jika belum diisi, situs akan menampilkan pesan bahwa produk belum tersedia di Shopee tanpa membuat URL palsu.

---

## 5. Build Produksi & Deploy ke Vercel

Verifikasi sebelum deploy:
```bash
npm run lint
npm run build
```

Deploy ke Vercel:
1. Impor repositori proyek ini di Vercel.
2. Tambahkan Environment Variables `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` pada pengaturan proyek Vercel.
3. File `vercel.json` sudah dikonfigurasi dengan SPA rewrites agar seluruh rute React Router berjalan normal.
