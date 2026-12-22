import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Send, Truck } from 'lucide-react';
import { storeConfig } from '../data/storeConfig';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

export function ContactDeliverySection() {
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!message.trim() || message.trim().length < 6) {
      nextErrors.message = 'Please share a short message about what you would like to enquire.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = [
      `Namaskaram ${storeConfig.brandName}!`,
      `Name: ${name.trim()}`,
      area.trim() ? `Area / City / PIN: ${area.trim()}` : null,
      '',
      `Enquiry: ${message.trim()}`,
      '',
      'Please reply when convenient. I understand no order is confirmed until we finalize on WhatsApp.',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
    setSubmittedNotice(true);
  };

  return (
    <section id="contact" className="bg-cream-100 py-20 lg:py-24 bg-heritage-grain scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
              Contact &amp; Delivery
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950">
              Delivering in Hyderabad, Ready to Grow
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75">
              Start an enquiry for local delivery, festival gift hampers, or upcoming pan-India
              dispatch availability.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Delivery Zones + Store Info */}
          <Reveal className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-cream-50 border border-forest-900/10 p-6 sm:p-8 shadow-soft">
              <div className="flex items-center gap-3 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                  <Truck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-forest-950">
                    Delivery &amp; Coordination
                  </h3>
                  <p className="text-xs text-forest-800/75">
                    Primary focus: {storeConfig.delivery.primaryMarket}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {storeConfig.delivery.zones.map((zone) => (
                  <div
                    key={zone.title}
                    className="rounded-2xl bg-cream-100/85 border border-forest-900/10 p-4"
                  >
                    <p className="text-sm font-semibold text-forest-950">{zone.title}</p>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-forest-900/75">
                      {zone.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-cream-50 border border-forest-900/10 p-5 shadow-soft">
                <MapPin className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-800">
                  Kitchen Base
                </p>
                <p className="mt-1 text-sm font-semibold text-forest-950">
                  {storeConfig.location.city}, {storeConfig.location.state}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900/70">
                  {storeConfig.location.addressNote}
                </p>
              </div>

              <div className="rounded-2xl bg-cream-50 border border-forest-900/10 p-5 shadow-soft">
                <Clock className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-800">
                  Enquiry Hours
                </p>
                <p className="mt-1 text-sm font-semibold text-forest-950">
                  {storeConfig.businessHours}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-forest-900/70">
                  {storeConfig.dispatchWindow}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-forest-900 text-cream-50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                  Direct WhatsApp &amp; Email
                </p>
                <p className="text-sm font-medium text-cream-100">
                  {storeConfig.whatsappDisplay}
                </p>
                <p className="text-xs text-cream-200/75 flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{storeConfig.email}</span>
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(buildGeneralEnquiryMessage('delivery'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-semibold text-forest-950 hover:bg-gold-300 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Check Area Availability</span>
              </a>
            </div>
          </Reveal>

          {/* Right: Validated Quick WhatsApp Enquiry Form */}
          <Reveal delay={100} className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-cream-50 border border-forest-900/10 p-6 sm:p-8 shadow-soft space-y-5"
            >
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
                  Send a Quick Enquiry
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-forest-900/70">
                  Ask about custom hampers, bulk orders, ingredients, or delivery timing. Opens
                  directly in WhatsApp.
                </p>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-forest-900 mb-1.5"
                >
                  Your Name <span className="text-spice-600">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="e.g., Madhavi"
                  className={`w-full rounded-xl border bg-cream-100/70 px-3.5 py-2.5 text-sm text-forest-950 placeholder:text-forest-900/40 focus:bg-white focus:outline-none ${
                    errors.name
                      ? 'border-spice-600 focus:border-spice-600'
                      : 'border-forest-900/15 focus:border-gold-500'
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-spice-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-area"
                  className="block text-xs font-semibold text-forest-900 mb-1.5"
                >
                  Area / City / PIN Code <span className="text-forest-800/50">(Optional)</span>
                </label>
                <input
                  id="contact-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g., Kondapur, Hyderabad — 500084"
                  className="w-full rounded-xl border border-forest-900/15 bg-cream-100/70 px-3.5 py-2.5 text-sm text-forest-950 placeholder:text-forest-900/40 focus:border-gold-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-forest-900 mb-1.5"
                >
                  Your Question or Request <span className="text-spice-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Tell us about the snacks, sweets, pickles, podis, or festive pack you'd like to ask about..."
                  className={`w-full rounded-xl border bg-cream-100/70 px-3.5 py-2.5 text-sm text-forest-950 placeholder:text-forest-900/40 focus:bg-white focus:outline-none ${
                    errors.message
                      ? 'border-spice-600 focus:border-spice-600'
                      : 'border-forest-900/15 focus:border-gold-500'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-spice-600">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
              >
                <Send className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>Open Enquiry in WhatsApp</span>
              </button>

              {submittedNotice && (
                <div
                  role="status"
                  className="rounded-xl border border-forest-700/20 bg-forest-50 p-3 text-xs text-forest-900"
                >
                  WhatsApp draft opened in a new tab. Please review and send the message there — no
                  order is confirmed until HomeFoods replies.
                </div>
              )}

              <p className="text-[11px] leading-relaxed text-forest-900/60">
                Note: The WhatsApp number above is a configurable placeholder in{' '}
                <code className="font-mono text-[10px] bg-cream-200 px-1 py-0.5 rounded">
                  src/data/storeConfig.js
                </code>
                . Update it before going live.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
