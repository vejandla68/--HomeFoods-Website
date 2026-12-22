import React, { useEffect, useState } from 'react';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/storeConfig';
import { formatINR } from '../utils/format';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ProductModal({ product, onClose }) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedPackIdx, setSelectedPackIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants[0] || 'Classic');
    setSelectedPackIdx(0);
    setQuantity(1);
    setAdded(false);
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const pack = product.packSizes[selectedPackIdx] || product.packSizes[0];
  const quickMessage = `Namaskaram ${storeConfig.brandName}! I would like to enquire about:\n• ${product.name}\n• Variant: ${selectedVariant}\n• Pack: ${pack.label}\n• Quantity: ${quantity}\n• Displayed Sample Price: ${formatINR(pack.samplePrice * quantity)}\n\nPlease confirm availability, final price, ingredients, and delivery details. I understand this is an enquiry only.`;

  const handleAdd = () => {
    addItem({
      product,
      variant: selectedVariant,
      packSize: pack,
      quantity,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-forest-950/75 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-cream-50 shadow-elevated border border-gold-400/30 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-forest-950 shadow-sm border border-forest-900/10 hover:bg-forest-800 hover:text-cream-50 transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image */}
          <div className="relative bg-cream-200 aspect-[4/3] md:aspect-auto md:min-h-[440px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover object-center"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-forest-900/90 border border-gold-400/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-200">
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-700">
                {product.category.toUpperCase()}
                {product.spiceLevel ? ` · ${product.spiceLevel}` : ''}
              </p>
              <h2
                id="product-modal-title"
                className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-forest-950"
              >
                {product.name}
              </h2>
              {product.teluguName && (
                <p className="mt-1 text-sm font-medium text-gold-700">{product.teluguName}</p>
              )}

              <div className="mt-4 flex items-baseline gap-2.5">
                <span className="text-2xl font-bold text-forest-900">
                  {formatINR(pack.samplePrice)}
                </span>
                {storeConfig.isSamplePricing && (
                  <span className="rounded-full bg-gold-100 border border-gold-300/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                    {storeConfig.samplePricingShortLabel}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-forest-900/80">
                {product.description}
              </p>

              {/* Ingredients & honest note */}
              <div className="mt-4 rounded-xl bg-cream-100 border border-forest-900/10 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-800">
                  Ingredient &amp; Batch Note
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900/75">
                  {product.ingredientsNote}
                </p>
              </div>

              {/* Variants */}
              <div className="mt-5">
                <label
                  htmlFor="modal-variant-select"
                  className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-800 mb-1.5"
                >
                  Variant / Preference
                </label>
                <select
                  id="modal-variant-select"
                  value={selectedVariant}
                  onChange={(e) => setSelectedVariant(e.target.value)}
                  className="w-full rounded-xl border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm font-medium text-forest-950 focus:border-gold-500 focus:outline-none"
                >
                  {product.variants.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pack Size */}
              <div className="mt-4">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-800 mb-1.5">
                  Pack Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.packSizes.map((p, idx) => (
                    <button
                      key={p.label}
                      type="button"
                      aria-pressed={idx === selectedPackIdx}
                      onClick={() => setSelectedPackIdx(idx)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                        idx === selectedPackIdx
                          ? 'border-forest-800 bg-forest-800 text-cream-50'
                          : 'border-forest-900/15 bg-white text-forest-900 hover:border-gold-500'
                      }`}
                    >
                      {p.label} · {formatINR(p.samplePrice)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 pt-5 border-t border-forest-900/10 space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-forest-900/15 bg-cream-100 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[30px] text-center text-sm font-bold text-forest-950">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Enquiry List</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Enquiry · {formatINR(pack.samplePrice * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={buildWhatsAppUrl(quickMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-forest-800/25 bg-cream-100 px-5 py-2.5 text-xs font-semibold text-forest-900 hover:bg-gold-100 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-forest-700" aria-hidden="true" />
                <span>Direct WhatsApp Enquiry for This Item</span>
              </a>
              <p className="text-[11px] leading-relaxed text-forest-900/60 text-center">
                Enquiries do not confirm an order. Final price &amp; availability are confirmed on WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
