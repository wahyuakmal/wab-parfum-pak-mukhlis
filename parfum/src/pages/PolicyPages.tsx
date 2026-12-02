import React from 'react';
import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    q: 'What concentration are LA REINE fragrances?',
    a: 'Our Signature and Private Reserve creations are formulated as Extrait de Parfum (28% to 32% aromatic oil concentration), while our luminous daytime compositions are crafted as Eau de Parfum (20% to 22%).',
  },
  {
    q: 'How do I purchase a LA REINE perfume online?',
    a: 'Each product page features a direct "Buy via Shopee" link when listed on our official Shopee flagship. You may also curate your selections in the Shopping Bag and proceed directly to each product’s verified Shopee listing.',
  },
  {
    q: 'How should I store my fragrance flacon?',
    a: 'Store your bottle upright in a cool, dark place away from direct sunlight and humidity to preserve the top citrus and delicate floral molecules.',
  },
  {
    q: 'How do I choose a scent if I am buying online?',
    a: 'Use our interactive "Discover Your Signature Scent" fragrance quiz or browse the Fragrance Experience section by aroma family (Woody, Floral, Fresh, Oriental, Gourmand, Aquatic).',
  },
];

export const FaqPage: React.FC = () => (
  <div className="page-enter py-20 md:py-28 px-5 md:px-10 max-w-4xl mx-auto space-y-12">
    <div className="space-y-4">
      <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">CLIENT CARE</p>
      <h1 className="font-serif text-4xl md:text-6xl text-ivory font-normal">
        Frequently Asked Questions
      </h1>
    </div>

    <div className="divide-y divide-white/10 border-y border-white/10">
      {FAQ_ITEMS.map((item) => (
        <div key={item.q} className="py-7 space-y-2.5">
          <h2 className="font-serif text-2xl text-ivory">{item.q}</h2>
          <p className="text-sm text-ivory-muted font-light leading-relaxed">{item.a}</p>
        </div>
      ))}
    </div>

    <Link
      to="/shop"
      className="inline-block px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne transition-colors"
    >
      Explore Fragrances
    </Link>
  </div>
);

export const ShippingReturnsPage: React.FC = () => (
  <div className="page-enter py-20 md:py-28 px-5 md:px-10 max-w-4xl mx-auto space-y-10">
    <div className="space-y-4">
      <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">CLIENT CARE</p>
      <h1 className="font-serif text-4xl md:text-6xl text-ivory font-normal">
        Shipping &amp; Returns
      </h1>
    </div>

    <div className="space-y-8 text-sm text-ivory-muted font-light leading-loose">
      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ivory">Protective Packaging &amp; Dispatch</h2>
        <p>
          Every LA REINE flacon is hand-inspected and sealed in cushioned protective presentation
          boxes to ensure safe transit across Indonesia. Orders placed through our official
          Shopee product pages follow Shopee’s verified logistics and buyer protection timelines.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ivory">Returns &amp; Damaged Items</h2>
        <p>
          Due to hygiene and artisanal batch integrity, opened fragrance bottles cannot be
          returned unless damaged in transit or incorrect upon arrival. Please record an
          unboxing video within 48 hours of delivery so our concierge can assist immediately.
        </p>
      </section>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div className="page-enter py-20 md:py-28 px-5 md:px-10 max-w-4xl mx-auto space-y-10">
    <div className="space-y-4">
      <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">LEGAL</p>
      <h1 className="font-serif text-4xl md:text-6xl text-ivory font-normal">
        Privacy Policy
      </h1>
    </div>

    <div className="space-y-8 text-sm text-ivory-muted font-light leading-loose">
      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ivory">Information We Collect</h2>
        <p>
          LA REINE collects only the email addresses voluntarily submitted through our newsletter
          form and anonymized shopping bag preferences stored locally in your browser.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-ivory">Data Security &amp; External Checkout</h2>
        <p>
          When purchasing via Shopee, checkout and payment processing occur exclusively within
          Shopee’s official encrypted platform. LA REINE never stores payment card credentials on
          this site.
        </p>
      </section>
    </div>
  </div>
);
