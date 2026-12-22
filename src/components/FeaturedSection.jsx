import React from 'react';
import { ArrowDown } from 'lucide-react';
import { getFeaturedProducts } from '../data/products';
import { storeConfig } from '../data/storeConfig';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

export function FeaturedSection({ onInspectProduct }) {
  const featured = getFeaturedProducts().slice(0, 6);

  return (
    <section
      id="featured"
      className="relative bg-cream-100 py-20 lg:py-24 bg-heritage-grain border-b border-forest-900/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                House Signatures
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950">
                Featured Classics &amp; Pantry Favourites
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75">
                Start with the timeless Telugu flavours that anchor every HomeFoods menu — crisp
                chekkalu, heritage sweets, bold Andhra pickles, and aromatic podis.
              </p>
            </div>
            <a
              href="#catalogue"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-forest-800/20 bg-cream-50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-forest-900 hover:bg-forest-800 hover:text-cream-50 transition-colors"
            >
              <span>Browse Full Menu</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {storeConfig.isSamplePricing && (
            <div className="mb-10 rounded-2xl border border-gold-400/50 bg-gold-100/70 px-5 py-3.5 text-xs sm:text-[13px] leading-relaxed text-forest-900">
              <strong className="font-semibold text-forest-950">Pricing Note:</strong>{' '}
              {storeConfig.samplePricingNotice}
            </div>
          )}
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((product, index) => (
            <Reveal key={product.id} delay={index * 60}>
              <ProductCard product={product} onInspect={onInspectProduct} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
