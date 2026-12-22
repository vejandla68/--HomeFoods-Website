import React from 'react';
import { Heart, MapPin, UtensilsCrossed } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-forest-900 py-20 lg:py-28 text-cream-50 scroll-mt-24"
    >
      {/* Subtle decorative rings */}
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-gold-400/10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-28 bottom-10 h-72 w-72 rounded-full border border-gold-400/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Photo */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-gold-400/25 shadow-elevated bg-forest-950">
                <img
                  src="/images/about-kitchen.jpg"
                  alt="Traditional Telugu preparation table with granite stone mortar, brass bowls, dried red chilies, lentils, and curry leaves"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-6 rounded-2xl border border-gold-400/35 bg-forest-950/95 backdrop-blur-md p-5 shadow-elevated max-w-[260px]">
                <p className="font-serif italic text-xl text-gold-300 leading-snug">
                  “Taste that recalls family kitchens and unhurried festivals.”
                </p>
                <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-cream-200/75">
                  {storeConfig.brandName} · Hyderabad
                </p>
              </div>
            </div>
          </Reveal>

          {/* Storytelling Copy */}
          <Reveal delay={100} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-300">
              About {storeConfig.brandName}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight text-cream-50">
              Rooted in Telugu Home Cooking &amp; Honest Care
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-cream-200/85">
              {storeConfig.brandName} was started with a simple intention: bring the comforting
              savours of traditional Andhra and Telangana home kitchens to busy households in{' '}
              <strong className="font-semibold text-cream-50">Hyderabad</strong> — without taking
              shortcuts on flavour, pacing, or personal connection.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-cream-200/80">
              From hand-pressed Traditional and Millet Chekkalu to aromatic Kandi Podi, tangy
              Gongura Pickle, and festive Bobbatlu, our recipes follow familiar household
              traditions. Because we prepare in smaller batches and coordinate orders personally on
              WhatsApp, you can ask about spice levels, garlic preferences, oil choices, and fresh
              batch schedules before confirming anything.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-gold-400/20 pt-7">
              <div>
                <UtensilsCrossed className="h-5 w-5 text-gold-300" aria-hidden="true" />
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-cream-50">
                  Home-Style Recipes
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-cream-200/75">
                  Balanced spices, lentils, and classic Telugu pantry pairings.
                </p>
              </div>
              <div>
                <Heart className="h-5 w-5 text-gold-300" aria-hidden="true" />
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-cream-50">
                  Personal Ordering
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-cream-200/75">
                  Direct WhatsApp conversation for preferences and gifting notes.
                </p>
              </div>
              <div>
                <MapPin className="h-5 w-5 text-gold-300" aria-hidden="true" />
                <h3 className="mt-2.5 font-serif text-xl font-semibold text-cream-50">
                  Growing Thoughtfully
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-cream-200/75">
                  Launching in Hyderabad first, with careful pan-India plans ahead.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
