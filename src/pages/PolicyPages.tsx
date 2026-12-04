import React from 'react';
import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    q: 'Berapa konsentrasi minyak parfum LA REINE?',
    a: 'Koleksi Signature dan Edisi Terbatas kami diformulasikan sebagai Extrait de Parfum (konsentrasi 28% hingga 32%), sedangkan kreasi harian berkarakter segar diracik sebagai Eau de Parfum (20% hingga 22%).',
  },
  {
    q: 'Bagaimana cara membeli parfum LA REINE secara online?',
    a: 'Setiap halaman produk memiliki tombol "Beli via Shopee" yang terhubung langsung ke tautan produk Shopee resmi kami apabila sudah tersedia. Anda juga dapat menyimpan pilihan ke Tas Belanja dan membuka link Shopee tiap produk.',
  },
  {
    q: 'Bagaimana cara menyimpan botol parfum agar aromanya tetap optimal?',
    a: 'Simpan botol parfum secara tegak di tempat sejuk dan gelap, jauh dari paparan sinar matahari langsung maupun kelembapan tinggi agar molekul sitrus dan floral tetap terjaga.',
  },
  {
    q: 'Bagaimana cara memilih aroma jika membeli secara online?',
    a: 'Gunakan fitur interaktif "Discover Your Signature Scent" di halaman Kuis Aroma atau eksplorasi bagian Pengalaman Aroma berdasarkan keluarga wewangian (Woody, Floral, Fresh, Oriental, Gourmand, Aquatic).',
  },
];

export const FaqPage: React.FC = () => (
  <div className="page-enter bg-alabaster py-20 md:py-28 px-5 md:px-10">
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="space-y-4">
        <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
          LAYANAN PELANGGAN
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-ink font-normal">
          Pertanyaan Umum (FAQ)
        </h1>
      </div>

      <div className="divide-y divide-stone border-y border-stone">
        {FAQ_ITEMS.map((item) => (
          <div key={item.q} className="py-7 space-y-2.5">
            <h2 className="font-serif text-2xl text-ink">{item.q}</h2>
            <p className="text-sm text-ink-muted font-light leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>

      <Link
        to="/shop"
        className="inline-block px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
      >
        Jelajahi Koleksi Parfum
      </Link>
    </div>
  </div>
);

export const ShippingReturnsPage: React.FC = () => (
  <div className="page-enter bg-alabaster py-20 md:py-28 px-5 md:px-10">
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="space-y-4">
        <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
          LAYANAN PELANGGAN
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-ink font-normal">
          Pengiriman &amp; Pengembalian
        </h1>
      </div>

      <div className="space-y-8 text-sm text-ink-muted font-light leading-loose">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-ink">Pengemasan Pelindung &amp; Pengiriman</h2>
          <p>
            Setiap botol LA REINE diperiksa secara manual dan dikemas dalam kotak presentasi
            berpelindung untuk memastikan keamanan pengiriman ke seluruh Indonesia. Pesanan yang
            dilakukan melalui tautan produk Shopee resmi kami mengikuti jadwal logistik serta
            perlindungan pembeli Shopee.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-ink">Kebijakan Pengembalian</h2>
          <p>
            Demi menjaga standar higienitas dan keaslian segel batch artisanal, parfum yang
            segelnya telah dibuka tidak dapat dikembalikan kecuali terdapat kerusakan pengiriman
            atau ketidaksesuaian produk saat diterima. Mohon sertakan video unboxing dalam 48 jam
            sejak paket tiba agar tim concierge kami dapat segera membantu.
          </p>
        </section>
      </div>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div className="page-enter bg-alabaster py-20 md:py-28 px-5 md:px-10">
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="space-y-4">
        <p className="text-[10px] uppercase tracking-[0.34em] text-champagne-dark font-medium">
          LEGAL
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-ink font-normal">
          Kebijakan Privasi
        </h1>
      </div>

      <div className="space-y-8 text-sm text-ink-muted font-light leading-loose">
        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-ink">Informasi yang Kami Kumpulkan</h2>
          <p>
            LA REINE hanya menyimpan alamat email yang Anda daftarkan secara sukarela melalui
            formulir newsletter serta preferensi tas belanja yang tersimpan secara lokal di
            browser Anda.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif text-2xl text-ink">Keamanan Data &amp; Checkout Eksternal</h2>
          <p>
            Ketika Anda melakukan pembelian melalui Shopee, proses checkout dan pembayaran
            berlangsung sepenuhnya di platform terenkripsi resmi milik Shopee. LA REINE tidak
            pernah menyimpan data kartu pembayaran pada situs ini.
          </p>
        </section>
      </div>
    </div>
  </div>
);
