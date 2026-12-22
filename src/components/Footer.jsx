import React from 'react';
import { Instagram, Mail, MapPin, MessageCircle, Youtube, Facebook } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { categories } from '../data/products';
import { BrandMark } from './BrandMark';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

const SOCIAL_ICONS = {
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-cream-200 border-t border-gold-400/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pb-16">
        <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gold-400/15">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandMark tone="light" />
            <p className="font-serif italic text-lg text-gold-300">{storeConfig.tagline}</p>
            <p className="text-xs leading-relaxed text-cream-200/75 max-w-xs">
              Authentic Telugu homemade snacks, traditional sweets, Andhra pickles, and podis —
              coordinated personally over WhatsApp from Hyderabad.
            </p>
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900 px-4 py-2 text-xs font-semibold text-gold-200 hover:bg-gold-400 hover:text-forest-950 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Order Enquiry on WhatsApp</span>
            </a>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-cream-50 mb-4">Our Menu</h3>
            <ul className="space-y-2.5 text-xs text-cream-200/80">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a href={`#${cat.anchor}`} className="hover:text-gold-300 transition-colors">
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand & Info Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold text-cream-50 mb-4">Explore</h3>
            <ul className="space-y-2.5 text-xs text-cream-200/80">
              <li>
                <a href="#featured" className="hover:text-gold-300 transition-colors">
                  Featured Classics
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold-300 transition-colors">
                  About HomeFoods
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-gold-300 transition-colors">
                  Quality &amp; Packaging
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-gold-300 transition-colors">
                  Community Voices
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-gold-300 transition-colors">
                  Contact &amp; Delivery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold text-cream-50">Connect</h3>
            <div className="space-y-2 text-xs text-cream-200/80">
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {storeConfig.location.city}, {storeConfig.location.state} — Expanding across India
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gold-300 shrink-0" aria-hidden="true" />
                <span>{storeConfig.email}</span>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {storeConfig.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.id] || MessageCircle;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${storeConfig.brandName} on ${social.label}${social.isPlaceholder ? ' (placeholder link)' : ''}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 bg-forest-900 text-cream-200 hover:border-gold-400 hover:text-gold-300 transition-colors"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Sample Pricing Note */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-cream-200/60 text-center sm:text-left sm:pr-40">
          <p>
            © {year} {storeConfig.brandName}. All rights reserved. {storeConfig.tagline}
          </p>
          <p>
            Sample pricing &amp; placeholder contact links shown until configured in{' '}
            <code className="text-gold-300/80">src/data/</code>.
          </p>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
