import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { siteSettings } = useStore();

  return (
    <div className="page-enter bg-alabaster">
      {/* Hero Editorial */}
      <section className="py-20 md:py-28 px-5 md:px-10 border-b border-stone bg-linen">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <p className="text-[10px] uppercase tracking-[0.38em] text-champagne-dark font-medium">
            TENTANG LA REINE
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-ink font-normal leading-[1.08]">
            Karya Berdaulat dalam Arsitektur Aroma.
          </h1>
          <p className="text-sm md:text-base text-ink-muted max-w-2xl mx-auto font-light leading-relaxed">
            LA REINE — Premium Scents didirikan dengan satu keyakinan: parfum bukanlah
            pelengkap yang dikenakan di detik terakhir, melainkan siluet tak kasatmata yang
            mendefinisikan ingatan.
          </p>
        </div>
      </section>

      {/* Kisah Brand */}
      <section className="py-20 md:py-28 px-5 md:px-10 bg-alabaster">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/5] border border-stone overflow-hidden bg-linen">
              <img
                src={siteSettings.brand_intro_image_url || '/images/brand-intro.jpg'}
                alt="Atelier Kerajinan Parfum LA REINE"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 space-y-7">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium">
              01 &mdash; KISAH BRAND
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
              Lahir dari Bayangan, Cahaya &amp; Botani Murni
            </h2>
            <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
              Menolak formula tergesa-gesa maupun aroma sintetis yang bising, LA REINE
              bekerja secara eksklusif menggunakan minyak extrait berkonsentrasi tinggi, resin
              tua pilihan, mentega iris Florentina, serta esens sitrus perasan dingin. Setiap
              kreasi beristirahat di dalam botol obsidian gelap selama berbulan-bulan agar
              lapisan top, middle, dan base notes menyatu sempurna.
            </p>
            <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
              Terinspirasi dari minimalisme arsitektural dan haute parfumerie klasik, rumah
              parfum kami menjembatani kesederhanaan yang abadi dengan kehadiran kontemporer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filosofi Brand & Identitas Kami */}
      <section className="py-20 px-5 md:px-10 bg-linen border-y border-stone">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <Reveal className="p-8 md:p-12 border border-stone bg-white space-y-5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium">
              02 &mdash; FILOSOFI BRAND
            </p>
            <h3 className="font-serif text-3xl text-ink font-normal">
              {siteSettings.philosophy_title}
            </h3>
            <p className="text-sm text-ink-muted leading-loose font-light">
              {siteSettings.philosophy_body}
            </p>
          </Reveal>

          <Reveal delayMs={100} className="p-8 md:p-12 border border-stone bg-white space-y-5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium">
              03 &mdash; IDENTITAS KAMI
            </p>
            <h3 className="font-serif text-3xl text-ink font-normal">
              Obsidian, Ivory &amp; Champagne Gold
            </h3>
            <p className="text-sm text-ink-muted leading-loose font-light">
              Setiap kode visual LA REINE mencerminkan pengalaman aroma di dalam botol: hitam
              obsidian untuk kedalaman dan misteri, alabaster gading untuk kehangatan kulit,
              serta emas champagne untuk presisi karya yang abadi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Karakter Parfum & Visi Misi */}
      <section className="py-24 px-5 md:px-10 bg-alabaster">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.32em] text-champagne-dark font-medium">
                04 &mdash; KARAKTER PARFUM KAMI
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-ink font-normal">
                Dirancang untuk Kimia Kulit &amp; Ketahanan Optimal
              </h2>
              <p className="text-sm md:text-base text-ink-muted leading-loose font-light">
                Extrait kami diracik pada konsentrasi minyak aromatik 20% hingga 32%,
                diformulasikan untuk berkembang secara anggun selama lebih dari dua belas jam
                tanpa terasa menusuk.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-stone">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                  Visi
                </p>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  Menjadi rumah parfum mewah internasional yang dihormati karena karakter,
                  ketenangan elegan, dan kualitas komposisi yang tak lekang waktu.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                  Misi
                </p>
                <p className="text-sm text-ink-muted font-light leading-relaxed">
                  Membantu setiap individu menemukan aroma signature pribadi yang menyatu
                  dengan identitasnya di setiap musim dan kesempatan.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne-dark transition-colors"
              >
                <span>Jelajahi Parfum</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/fragrance-finder"
                className="inline-flex items-center gap-3 px-7 py-4 border border-ink text-ink text-[11px] uppercase tracking-[0.24em] hover:bg-linen transition-colors"
              >
                <span>Ikuti Kuis Aroma</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6">
            <div className="aspect-[4/5] border border-stone overflow-hidden bg-obsidian">
              <img
                src="/images/col-signature.jpg"
                alt="Botol Parfum Koleksi Signature LA REINE"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
