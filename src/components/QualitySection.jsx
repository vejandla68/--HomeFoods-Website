import React from 'react';
import { Clock, Flame, Info, PackageCheck, Wheat } from 'lucide-react';
import {
  honestDisclosureNote,
  packagingChecklist,
  preparationPillars,
} from '../data/qualityPillars';
import { Reveal } from './Reveal';

const ICON_MAP = {
  Flame,
  Wheat,
  PackageCheck,
  Clock,
};

export function QualitySection() {
  return (
    <section
      id="quality"
      className="bg-cream-100 py-20 lg:py-24 bg-heritage-grain border-b border-forest-900/10 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
              Quality, Freshness &amp; Packaging
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950">
              Careful Preparation, Clear Expectations
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75">
              We believe trust starts with honesty — here is how we approach batch freshness,
              ingredients, and food packaging today.
            </p>
          </div>
        </Reveal>

        {/* Four Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {preparationPillars.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.icon] || Flame;
            return (
              <Reveal key={pillar.id} delay={idx * 60}>
                <div className="h-full rounded-2xl bg-cream-50 border border-forest-900/10 p-6 shadow-soft transition-colors hover:border-gold-400/60">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-forest-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-forest-900/75">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Category Packaging Notes */}
        <Reveal delay={120}>
          <div className="mt-12 rounded-3xl bg-cream-50 border border-forest-900/10 p-6 sm:p-9 shadow-soft">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
              Packaging &amp; Home Storage Care
            </h3>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              {packagingChecklist.map((entry) => (
                <div
                  key={entry.category}
                  className="rounded-xl bg-cream-100/80 border border-forest-900/10 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest-800">
                    {entry.category}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-900/75">{entry.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold-400/50 bg-gold-100/60 p-4">
              <Info className="h-4 w-4 shrink-0 text-gold-700 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] leading-relaxed text-forest-900/85">
                {honestDisclosureNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
