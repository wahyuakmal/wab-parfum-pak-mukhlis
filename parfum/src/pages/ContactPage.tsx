import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { isValidExternalUrl } from '../lib/format';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="page-enter py-20 md:py-28 px-5 md:px-10 max-w-7xl mx-auto">
      <div className="max-w-2xl space-y-4 mb-16">
        <p className="text-[10px] uppercase tracking-[0.34em] text-champagne">
          CLIENT CONCIERGE
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-ivory font-normal">
          Contact LA REINE
        </h1>
        <p className="text-sm text-ivory-muted font-light leading-relaxed">
          For bespoke fragrance consultations, private reserve inquiries, or verified Shopee
          store assistance, reach our atelier concierge.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-8 bg-charcoal/50 border border-white/10 p-8">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ivory-subtle mb-1">
                Atelier Address
              </p>
              <p className="text-sm text-ivory font-light">{siteSettings.contact_address}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="w-5 h-5 text-champagne shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ivory-subtle mb-1">
                Concierge Email
              </p>
              <a
                href={`mailto:${siteSettings.contact_email}`}
                className="text-sm text-ivory hover:text-champagne transition-colors font-light"
              >
                {siteSettings.contact_email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 text-champagne shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-ivory-subtle mb-1">
                Telephone
              </p>
              <p className="text-sm text-ivory font-light">{siteSettings.contact_phone}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.24em] text-ivory-subtle">
              Official Channels
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-ivory-muted">
              {isValidExternalUrl(siteSettings.instagram_url) ? (
                <a
                  href={siteSettings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-white/15 hover:border-champagne hover:text-champagne transition-colors"
                >
                  Instagram
                </a>
              ) : (
                <span className="px-4 py-2 border border-white/10 text-ivory-subtle">
                  Instagram (Set in Admin)
                </span>
              )}
              {isValidExternalUrl(siteSettings.tiktok_url) ? (
                <a
                  href={siteSettings.tiktok_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-white/15 hover:border-champagne hover:text-champagne transition-colors"
                >
                  TikTok
                </a>
              ) : (
                <span className="px-4 py-2 border border-white/10 text-ivory-subtle">
                  TikTok (Set in Admin)
                </span>
              )}
              {isValidExternalUrl(siteSettings.shopee_store_url) ? (
                <a
                  href={siteSettings.shopee_store_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-champagne/40 text-champagne hover:bg-champagne hover:text-obsidian transition-colors"
                >
                  Official Shopee Store
                </a>
              ) : (
                <span className="px-4 py-2 border border-white/10 text-ivory-subtle">
                  Shopee Store (Set in Admin)
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-charcoal/30 border border-white/10 p-8 md:p-10">
          <h2 className="font-serif text-3xl text-ivory mb-6">Send an Inquiry</h2>
          {submitted ? (
            <div className="p-6 border border-champagne/40 bg-obsidian space-y-3">
              <p className="font-serif text-2xl text-champagne">Inquiry Prepared</p>
              <p className="text-sm text-ivory-muted font-light leading-relaxed">
                Thank you for reaching out to LA REINE. For immediate concierge assistance,
                please write directly to{' '}
                <a
                  href={`mailto:${siteSettings.contact_email}`}
                  className="text-champagne underline"
                >
                  {siteSettings.contact_email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[10px] uppercase tracking-[0.22em] text-ivory hover:text-champagne pt-2"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-ivory-subtle mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-obsidian border border-white/15 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-champagne"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-ivory-subtle mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-obsidian border border-white/15 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-champagne"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.22em] text-ivory-subtle mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us which scent notes or collection you are exploring..."
                  className="w-full bg-obsidian border border-white/15 px-4 py-3 text-sm text-ivory focus:outline-none focus:border-champagne"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-champagne transition-colors"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
