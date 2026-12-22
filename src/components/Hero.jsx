import React, { useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function Hero() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section
      id="top"
      className="relative min-h-[90vh] lg:min-h-[88vh] flex items-end lg:items-center overflow-hidden bg-forest-950 pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Background Photography */}
      <div className="absolute inset-0">
        {!imgLoaded && <div className="absolute inset-0 bg-forest-950" aria-hidden="true" />}
        <img
          src="/images/hero-spread.jpg"
          alt="Abundant spread of authentic Telugu homemade snacks, sweets, Andhra pickles, and podis on brass platters"
          onLoad={() => setImgLoaded(true)}
          className={`h-full w-full object-cover object-center transition-all duration-1000 ${
            imgLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        />
        {/* Forest-green editorial gradient scrim for crisp contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/75 to-forest-950/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/50"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/70 backdrop-blur-sm px-4 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-gold-200 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span>{storeConfig.brandName} · Authentic Telugu Kitchen</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[1.06] tracking-tight text-cream-50">
            Traditional Taste.
            <span className="block italic text-gold-300 font-medium mt-1">
              Homemade Happiness.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-cream-200/90 max-w-xl">
            Handcrafted Telugu snacks, nostalgic homemade sweets, bold Andhra pickles, and
            aromatic roasted podis — thoughtfully prepared in small batches for families in
            Hyderabad, with WhatsApp-first personal ordering.
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#catalogue"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-forest-950 shadow-elevated transition-all hover:bg-gold-300 hover:-translate-y-0.5"
            >
              <span>Shop Now</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream-200/35 bg-forest-900/60 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-cream-50 transition-all hover:border-gold-300 hover:bg-forest-800/80"
            >
              <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>

          {/* Grounded Service Highlights */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gold-400/20 pt-6 max-w-xl">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold">
                Small-Batch Craft
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Familiar Andhra &amp; Telangana home recipes
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold flex items-center gap-1">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Hyderabad First
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Expanding carefully across India soon
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-gold-300 font-semibold">
                Direct WhatsApp
              </p>
              <p className="mt-1 text-xs text-cream-200/80 leading-relaxed">
                Confirm pricing &amp; availability personally
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ornamental Scroll Cue */}
      <a
        href="#featured"
        aria-label="Scroll to featured products"
        className="hidden md:flex absolute bottom-7 right-8 z-10 flex-col items-center gap-2 text-cream-200/70 hover:text-gold-300 transition-colors"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Explore</span>
        <span className="h-9 w-px bg-gradient-to-b from-gold-300 to-transparent" />
      </a>
    </section>
  );
}
