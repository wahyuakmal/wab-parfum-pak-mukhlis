import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { siteSettings } = useStore();

  return (
    <div className="page-enter bg-obsidian">
      {/* Editorial Hero */}
      <section className="py-20 md:py-28 px-5 md:px-10 border-b border-white/10">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <p className="text-[10px] uppercase tracking-[0.38em] text-champagne">
            ABOUT LA REINE
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-ivory font-normal leading-[1.08]">
            Sovereign Craft in Liquid Architecture.
          </h1>
          <p className="text-sm md:text-base text-ivory-muted max-w-2xl mx-auto font-light leading-relaxed">
            LA REINE — Premium Scents was founded with a singular conviction: fragrance is not
            an accessory applied at the last moment, but the invisible silhouette that defines
            memory.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28 px-5 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <div className="aspect-[4/5] border border-white/10 overflow-hidden bg-charcoal">
              <img
                src={siteSettings.brand_intro_image_url || '/images/brand-intro.jpg'}
                alt="LA REINE Atelier Craft"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6 space-y-7">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              01 &mdash; BRAND STORY
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-ivory font-normal">
              Born in Shadow, Light &amp; Raw Botanicals
            </h2>
            <p className="text-sm md:text-base text-ivory-muted leading-loose font-light">
              Rejecting hurried formulas and synthetic clamor, LA REINE works exclusively with
              high-concentration extrait oils, aged resins, Florentine iris butter, and
              cold-pressed citrus essences. Each creation rests in dark obsidian flacons for
              months before reaching the skin, allowing every top, heart, and base accord to
              seamlessly fuse.
            </p>
            <p className="text-sm md:text-base text-ivory-muted leading-loose font-light">
              Inspired by architectural minimalism and classical haute parfumerie, our house
              bridges timeless restraint with contemporary presence.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Brand Philosophy & Our Identity */}
      <section className="py-20 px-5 md:px-10 bg-charcoal/40 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <Reveal className="p-8 md:p-12 border border-white/10 bg-obsidian space-y-5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              02 &mdash; BRAND PHILOSOPHY
            </p>
            <h3 className="font-serif text-3xl text-ivory font-normal">
              {siteSettings.philosophy_title}
            </h3>
            <p className="text-sm text-ivory-muted leading-loose font-light">
              {siteSettings.philosophy_body}
            </p>
          </Reveal>

          <Reveal delayMs={100} className="p-8 md:p-12 border border-white/10 bg-obsidian space-y-5">
            <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              03 &mdash; OUR IDENTITY
            </p>
            <h3 className="font-serif text-3xl text-ivory font-normal">
              Obsidian, Ivory &amp; Champagne Gold
            </h3>
            <p className="text-sm text-ivory-muted leading-loose font-light">
              Every visual code of LA REINE mirrors the olfactory experience inside the bottle:
              matte obsidian for depth and mystery, draped ivory for skin warmth, and brushed
              champagne gold for enduring craft.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Our Fragrance & Vision / Mission */}
      <section className="py-24 px-5 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.32em] text-champagne">
                04 &mdash; OUR FRAGRANCE
              </p>
              <h2 className="font-serif text-3xl md:text-5xl text-ivory font-normal">
                Built for Skin Chemistry &amp; Longevity
              </h2>
              <p className="text-sm md:text-base text-ivory-muted leading-loose font-light">
                Our extraits are blended between 20% and 32% pure aromatic oil concentration,
                engineered to evolve gracefully across twelve hours without turning harsh or
                one-dimensional.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                  Vision
                </p>
                <p className="text-sm text-ivory-muted font-light leading-relaxed">
                  To stand as an international house of quiet luxury perfumery revered for
                  character, restraint, and unmistakable craft.
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                  Mission
                </p>
                <p className="text-sm text-ivory-muted font-light leading-relaxed">
                  To help every wearer discover a personal olfactory signature that honors their
                  identity across every season.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-3 px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne transition-colors"
              >
                <span>Explore Fragrances</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/fragrance-finder"
                className="inline-flex items-center gap-3 px-7 py-4 border border-white/25 text-ivory text-[11px] uppercase tracking-[0.24em] hover:border-champagne hover:text-champagne transition-colors"
              >
                <span>Take Scent Quiz</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-6">
            <div className="aspect-[4/5] border border-white/10 overflow-hidden bg-charcoal">
              <img
                src="/images/col-signature.jpg"
                alt="LA REINE Signature Collection Flacon"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
