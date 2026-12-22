import React, { useState } from 'react';
import { Check, Info, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/storeConfig';
import { formatINR } from '../utils/format';

export function ProductCard({ product, onInspect }) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0] || 'Classic');
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const selectedPack = product.packSizes[selectedPackIdx] || product.packSizes[0];

  const handleAdd = () => {
    addItem({
      product,
      variant: selectedVariant,
      packSize: selectedPack,
      quantity,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-cream-50 border border-forest-900/10 shadow-soft transition-all duration-500 ease-out hover:shadow-elevated hover:border-gold-400/55 hover:-translate-y-1.5">
      {/* Product Photography */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-200">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 shimmer-bg" aria-hidden="true" />
        )}
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-forest-900/5 px-4 text-center">
            <span className="font-serif text-lg text-forest-800">{product.name}</span>
            <span className="mt-1 text-xs text-forest-700/70">Image preview unavailable</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onInspect(product)}
            className="block h-full w-full focus:outline-none"
            aria-label={`View details for ${product.name}`}
          >
            <img
              src={product.image}
              alt={`${product.name} — ${product.shortDescription}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.06] ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        )}

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          {product.badge && (
            <span className="rounded-full bg-forest-900/90 backdrop-blur-sm border border-gold-400/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-200">
              {product.badge}
            </span>
          )}
          {product.spiceLevel && (
            <span className="ml-auto rounded-full bg-cream-50/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-forest-900 shadow-sm">
              {product.spiceLevel}
            </span>
          )}
        </div>

        {/* Inspect trigger */}
        <button
          type="button"
          onClick={() => onInspect(product)}
          aria-label={`Open full details for ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-cream-50/95 backdrop-blur-sm px-2.5 py-1.5 text-[11px] font-medium text-forest-900 shadow-sm transition-all hover:bg-forest-800 hover:text-cream-50"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Details</span>
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-[22px] font-semibold leading-snug text-forest-950">
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="text-left hover:text-forest-700 transition-colors"
              >
                {product.name}
              </button>
            </h3>
            {product.teluguName && (
              <p className="mt-0.5 text-xs font-medium text-gold-700/90">
                {product.teluguName}
              </p>
            )}
          </div>
          <div className="shrink-0 text-right">
            <p className="font-sans text-lg font-bold text-forest-900">
              {formatINR(selectedPack.samplePrice)}
            </p>
            {storeConfig.isSamplePricing && (
              <span className="inline-block rounded bg-gold-100 border border-gold-300/60 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold-700">
                {storeConfig.samplePricingShortLabel}
              </span>
            )}
          </div>
        </div>

        <p className="mt-2.5 text-[13px] leading-relaxed text-forest-900/75 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Config Controls */}
        <div className="mt-4 space-y-3 pt-3 border-t border-forest-900/10">
          {/* Variant Select */}
          {product.variants.length > 0 && (
            <div>
              <label
                htmlFor={`variant-${product.id}`}
                className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700/80 mb-1"
              >
                Variant / Preference
              </label>
              <select
                id={`variant-${product.id}`}
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                className="w-full rounded-lg border border-forest-900/15 bg-cream-100/70 px-3 py-2 text-xs font-medium text-forest-950 transition-colors hover:border-forest-700/40 focus:border-gold-500 focus:outline-none"
              >
                {product.variants.map((variant) => (
                  <option key={variant} value={variant}>
                    {variant}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Pack Size Selector */}
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-700/80 mb-1.5">
              Pack Size
            </span>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Pack size options for ${product.name}`}>
              {product.packSizes.map((pack, idx) => {
                const active = idx === selectedPackIdx;
                return (
                  <button
                    key={pack.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedPackIdx(idx)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
                      active
                        ? 'border-forest-800 bg-forest-800 text-cream-50 shadow-sm'
                        : 'border-forest-900/15 bg-cream-100/60 text-forest-900 hover:border-gold-500/70 hover:bg-gold-100/50'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quantity + Add Action */}
        <div className="mt-5 flex items-center gap-2.5 pt-2">
          <div
            className="inline-flex items-center rounded-full border border-forest-900/15 bg-cream-100 px-1 py-1"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100 transition-colors"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[26px] text-center text-xs font-bold text-forest-950" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(25, q + 1))}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100 transition-colors"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
              justAdded
                ? 'bg-forest-600 text-cream-50'
                : 'bg-forest-800 text-cream-50 hover:bg-forest-700 active:scale-[0.99]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Enquiry</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
