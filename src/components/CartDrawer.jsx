import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/storeConfig';
import { formatINR } from '../utils/format';
import { buildOrderEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customer, setCustomer] = useState({
    name: '',
    area: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [whatsappLaunched, setWhatsappLaunched] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const validateCustomer = () => {
    const next = {};
    if (!customer.name.trim()) {
      next.name = 'Please enter your name so we can greet you on WhatsApp.';
    }
    if (!customer.area.trim()) {
      next.area = 'Please enter your delivery area or PIN code.';
    }
    if (customer.phone.trim()) {
      const digitsOnly = customer.phone.replace(/[^\d]/g, '');
      if (digitsOnly.length < 10) {
        next.phone = 'Enter a valid 10-digit phone number or leave blank.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const composedMessage = buildOrderEnquiryMessage({ items, subtotal, customer });

  const handleSendWhatsApp = () => {
    if (items.length === 0) return;
    if (!validateCustomer()) return;
    const url = buildWhatsAppUrl(composedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappLaunched(true);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently ignore clipboard failures in restricted environments
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-forest-950/70 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={closeDrawer}
    >
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-cream-50 shadow-elevated animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-forest-900/10 bg-forest-900 px-6 py-4 text-cream-50">
          <div>
            <h2 id="cart-drawer-title" className="font-serif text-2xl font-semibold">
              Your Enquiry List
            </h2>
            <p className="text-[11px] text-gold-200/90">
              {totalCount} {totalCount === 1 ? 'pack' : 'packs'} selected · WhatsApp checkout
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close enquiry drawer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/30 text-cream-50 hover:bg-forest-800 transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[340px] flex-col items-center justify-center text-center px-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cream-200 text-forest-800">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-forest-950">
                Your enquiry list is empty
              </h3>
              <p className="mt-2 text-sm text-forest-900/70 max-w-xs">
                Add traditional chekkalu, sweets, pickles, podis, or festive combos to prepare your
                WhatsApp order enquiry.
              </p>
              <a
                href="#catalogue"
                onClick={closeDrawer}
                className="mt-6 rounded-full bg-forest-800 px-6 py-2.5 text-xs font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
              >
                Browse Homemade Menu
              </a>
            </div>
          ) : (
            <>
              {/* Sample pricing callout */}
              {storeConfig.isSamplePricing && (
                <div className="rounded-xl border border-gold-400/50 bg-gold-100/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-forest-900">
                  <strong>Illustrative Sample Prices:</strong> Subtotal below is an estimate only.
                  Final pricing and delivery charges are confirmed on WhatsApp.
                </div>
              )}

              {/* Cart Items */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                    Selected Items
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setWhatsappLaunched(false);
                    }}
                    className="text-[11px] font-medium text-spice-600 hover:underline"
                  >
                    Clear all
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3 rounded-2xl bg-cream-100 border border-forest-900/10 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-[72px] w-[72px] shrink-0 rounded-xl object-cover bg-cream-200"
                    />
                    <div className="flex flex-1 flex-col min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif text-lg font-semibold leading-tight text-forest-950 truncate">
                            {item.name}
                          </h3>
                          <p className="mt-0.5 text-[11px] text-forest-900/70">
                            {item.variant} · {item.packLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name} (${item.packLabel})`}
                          className="shrink-0 rounded-full p-1 text-forest-800/50 hover:bg-spice-500/10 hover:text-spice-600 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-forest-900/15 bg-cream-50 p-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[22px] text-center text-xs font-bold text-forest-950">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-forest-900 hover:bg-forest-100"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-bold text-forest-950">
                            {formatINR(item.samplePrice * item.quantity)}
                          </span>
                          <span className="block text-[10px] text-gold-700">
                            {formatINR(item.samplePrice)} / pack
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details for WhatsApp message */}
              <div className="space-y-3 border-t border-forest-900/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                  Your Details for Enquiry
                </p>

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-medium text-forest-900 mb-1">
                    Full Name <span className="text-spice-600">*</span>
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customer.name}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="e.g., Srinivas Rao"
                    className={`w-full rounded-xl border bg-white px-3 py-2 text-xs sm:text-sm text-forest-950 focus:outline-none ${
                      errors.name ? 'border-spice-600' : 'border-forest-900/15 focus:border-gold-500'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-[11px] font-medium text-spice-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cart-area" className="block text-xs font-medium text-forest-900 mb-1">
                    Delivery Area / City &amp; PIN <span className="text-spice-600">*</span>
                  </label>
                  <input
                    id="cart-area"
                    type="text"
                    value={customer.area}
                    onChange={(e) => {
                      setCustomer((c) => ({ ...c, area: e.target.value }));
                      if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                    }}
                    aria-invalid={Boolean(errors.area)}
                    placeholder="e.g., Jubilee Hills, Hyderabad 500033"
                    className={`w-full rounded-xl border bg-white px-3 py-2 text-xs sm:text-sm text-forest-950 focus:outline-none ${
                      errors.area ? 'border-spice-600' : 'border-forest-900/15 focus:border-gold-500'
                    }`}
                  />
                  {errors.area && (
                    <p className="mt-1 text-[11px] font-medium text-spice-600">{errors.area}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="cart-phone" className="block text-xs font-medium text-forest-900 mb-1">
                      Phone <span className="text-forest-800/50">(Optional)</span>
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => {
                        setCustomer((c) => ({ ...c, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="10-digit number"
                      className={`w-full rounded-xl border bg-white px-3 py-2 text-xs text-forest-950 focus:outline-none ${
                        errors.phone ? 'border-spice-600' : 'border-forest-900/15 focus:border-gold-500'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[11px] font-medium text-spice-600">{errors.phone}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="cart-notes" className="block text-xs font-medium text-forest-900 mb-1">
                      Notes <span className="text-forest-800/50">(Optional)</span>
                    </label>
                    <input
                      id="cart-notes"
                      type="text"
                      value={customer.notes}
                      onChange={(e) => setCustomer((c) => ({ ...c, notes: e.target.value }))}
                      placeholder="Spice pref / gift note"
                      className="w-full rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-xs text-forest-950 focus:border-gold-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Order disclaimer */}
              <div className="flex items-start gap-2.5 rounded-xl bg-forest-50 border border-forest-800/15 p-3">
                <AlertCircle className="h-4 w-4 shrink-0 text-forest-800 mt-0.5" aria-hidden="true" />
                <p className="text-[11px] leading-relaxed text-forest-900/85">
                  {storeConfig.orderDisclaimer}
                </p>
              </div>

              {whatsappLaunched && (
                <div
                  role="status"
                  className="rounded-xl border border-gold-400/60 bg-gold-100/80 p-3 text-[11px] leading-relaxed text-forest-950"
                >
                  WhatsApp draft opened! <strong>Your order is not confirmed yet</strong> — please
                  send the message and wait for HomeFoods to reply with availability and final
                  pricing.
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Totals & WhatsApp CTA */}
        {items.length > 0 && (
          <div className="border-t border-forest-900/10 bg-cream-50 px-5 py-4 space-y-3 shadow-[0_-8px_24px_-12px_rgba(12,26,20,0.12)]">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-xs font-medium text-forest-800">
                  Estimated Sample Subtotal
                </span>
                <span className="block text-[10px] text-forest-800/60">
                  Excludes final quote &amp; delivery charges
                </span>
              </div>
              <span className="text-xl font-bold text-forest-950">{formatINR(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-5 py-3.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
              <span>Send Enquiry on WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-forest-900/15 bg-cream-100 px-4 py-2 text-xs font-semibold text-forest-900 hover:bg-cream-200 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-forest-700" aria-hidden="true" />
                  <span>Enquiry Message Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Formatted Message</span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
