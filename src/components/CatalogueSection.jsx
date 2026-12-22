import React, { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, products } from '../data/products';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-cream-50 border border-forest-900/10" aria-hidden="true">
      <div className="aspect-[4/3] shimmer-bg" />
      <div className="p-5 space-y-3">
        <div className="h-6 w-2/3 rounded shimmer-bg" />
        <div className="h-3 w-1/3 rounded shimmer-bg" />
        <div className="h-4 w-full rounded shimmer-bg" />
        <div className="h-9 w-full rounded-lg shimmer-bg mt-4" />
        <div className="h-10 w-full rounded-full shimmer-bg mt-4" />
      </div>
    </div>
  );
}

export function CatalogueSection({ onInspectProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [spiceFilter, setSpiceFilter] = useState('all');
  const [isFiltering, setIsFiltering] = useState(false);

  // Brief deliberate loading state when switching filters/searches for smooth perceived feedback
  useEffect(() => {
    setIsFiltering(true);
    const timer = window.setTimeout(() => setIsFiltering(false), 180);
    return () => window.clearTimeout(timer);
  }, [selectedCategory, spiceFilter]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilters = (product) => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
    if (spiceFilter === 'sweet' && product.category !== 'sweets' && !String(product.spiceLevel || '').toLowerCase().includes('sweet')) {
      return false;
    }
    if (spiceFilter === 'mild' && !String(product.spiceLevel || '').toLowerCase().includes('mild')) {
      return false;
    }
    if (spiceFilter === 'spicy' && !String(product.spiceLevel || '').toLowerCase().includes('spicy')) {
      return false;
    }
    if (!normalizedQuery) return true;
    const haystack = [
      product.name,
      product.teluguName,
      product.category,
      product.shortDescription,
      product.description,
      ...(product.variants || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  };

  const filteredProducts = useMemo(
    () => products.filter(matchesFilters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedCategory, spiceFilter, normalizedQuery]
  );

  const isFilteredView =
    selectedCategory !== 'all' || spiceFilter !== 'all' || Boolean(normalizedQuery);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSpiceFilter('all');
    setSearchQuery('');
  };

  return (
    <section id="catalogue" className="bg-cream-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
              Complete Kitchen Menu
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950">
              Explore Our Homemade Range
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75">
              Search by dish name, millet, pickle, or podi — select your preferred variant and pack
              size to build a quick WhatsApp enquiry list.
            </p>
          </div>
        </Reveal>

        {/* Search & Filter Toolbar */}
        <div className="sticky top-[92px] sm:top-[96px] z-20 -mx-4 px-4 sm:mx-0 sm:px-5 py-4 mb-12 rounded-none sm:rounded-2xl bg-cream-50/95 backdrop-blur-md border-y sm:border border-forest-900/10 shadow-soft">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search input */}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-700/70"
                aria-hidden="true"
              />
              <label htmlFor="catalogue-search" className="sr-only">
                Search snacks, sweets, pickles, podis, and combos
              </label>
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chekkalu, avakaya, kandi podi, ragi, bobbatlu..."
                className="w-full rounded-full border border-forest-900/15 bg-cream-100/80 pl-10 pr-10 py-2.5 text-sm text-forest-950 placeholder:text-forest-900/50 focus:border-gold-500 focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-forest-700 hover:bg-forest-100"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Preference filter */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="h-4 w-4 text-forest-700 hidden sm:block" aria-hidden="true" />
              <label htmlFor="taste-filter" className="sr-only">
                Filter by taste profile
              </label>
              <select
                id="taste-filter"
                value={spiceFilter}
                onChange={(e) => setSpiceFilter(e.target.value)}
                className="rounded-full border border-forest-900/15 bg-cream-100/80 px-4 py-2.5 text-xs font-semibold text-forest-900 focus:border-gold-500 focus:outline-none"
              >
                <option value="all">All Taste Profiles</option>
                <option value="mild">Mild &amp; Subtle</option>
                <option value="spicy">Spicy Andhra Style</option>
                <option value="sweet">Sweet &amp; Festive</option>
              </select>
            </div>
          </div>

          {/* Category Tabs */}
          <div
            className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
            role="tablist"
            aria-label="Product categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-forest-800 text-cream-50 shadow-sm'
                  : 'bg-cream-100 text-forest-900 border border-forest-900/10 hover:border-gold-500'
              }`}
            >
              All Items ({products.length})
            </button>
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-forest-800 text-cream-50 shadow-sm'
                      : 'bg-cream-100 text-forest-900 border border-forest-900/10 hover:border-gold-500'
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
            {isFilteredView && (
              <button
                type="button"
                onClick={clearFilters}
                className="ml-auto shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold text-spice-600 hover:bg-spice-500/10 transition-colors"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Loading skeleton feedback */}
        {isFiltering ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <CardSkeleton key={n} />
            ))}
          </div>
        ) : isFilteredView ? (
          /* Filtered single grid view */
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-sm text-forest-900/75">
                Showing <strong className="font-semibold text-forest-950">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
                {normalizedQuery ? ` for “${searchQuery.trim()}”` : ''}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-forest-900/20 bg-cream-100/70 px-6 py-16 text-center">
                <p className="font-serif text-2xl font-semibold text-forest-950">
                  No dishes matched your search
                </p>
                <p className="mt-2 text-sm text-forest-900/70 max-w-md mx-auto">
                  Try searching for Chekkalu, Sunnundalu, Avakaya, Gongura, or Kandi Podi — or
                  reset filters to browse the entire HomeFoods kitchen menu.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-xs font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onInspect={onInspectProduct} />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Full grouped category sections: Snacks, Sweets, Pickles, Podis, Combos */
          <div className="space-y-20 lg:space-y-24">
            {categories.map((cat) => {
              const catItems = products.filter((p) => p.category === cat.id);
              const isCombo = cat.id === 'combos';
              return (
                <div
                  key={cat.id}
                  id={cat.anchor}
                  className={`scroll-mt-40 ${
                    isCombo
                      ? 'rounded-3xl bg-forest-900 p-6 sm:p-10 lg:p-12 text-cream-50 shadow-elevated'
                      : ''
                  }`}
                >
                  <Reveal>
                    <div
                      className={`mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-6 ${
                        isCombo ? 'border-gold-400/25' : 'border-forest-900/10'
                      }`}
                    >
                      <div className="max-w-2xl">
                        <p
                          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                            isCombo ? 'text-gold-300' : 'text-gold-700'
                          }`}
                        >
                          {cat.eyebrow}
                        </p>
                        <h3
                          className={`mt-1.5 font-serif text-3xl sm:text-4xl font-semibold ${
                            isCombo ? 'text-cream-50' : 'text-forest-950'
                          }`}
                        >
                          {cat.sectionTitle}
                        </h3>
                        <p
                          className={`mt-2.5 text-sm sm:text-base leading-relaxed ${
                            isCombo ? 'text-cream-200/85' : 'text-forest-900/75'
                          }`}
                        >
                          {cat.description}
                        </p>
                      </div>
                      <span
                        className={`inline-flex w-fit items-center rounded-full px-3.5 py-1 text-xs font-semibold ${
                          isCombo
                            ? 'bg-gold-400/15 text-gold-200 border border-gold-400/35'
                            : 'bg-forest-50 text-forest-800 border border-forest-900/10'
                        }`}
                      >
                        {catItems.length} {catItems.length === 1 ? 'Selection' : 'Selections'}
                      </span>
                    </div>
                  </Reveal>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {catItems.map((product, idx) => (
                      <Reveal key={product.id} delay={Math.min(idx * 50, 200)}>
                        <ProductCard product={product} onInspect={onInspectProduct} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
