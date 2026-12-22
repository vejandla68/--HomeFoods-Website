import React from 'react';
import { MessageCircle, Quote, ShieldCheck } from 'lucide-react';
import { testimonialSectionMeta, verifiedTestimonials } from '../data/testimonials';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { Reveal } from './Reveal';

export function TestimonialsSection() {
  const hasRealReviews = verifiedTestimonials.length > 0;

  return (
    <section
      id="testimonials"
      className="bg-cream-50 py-20 lg:py-24 border-b border-forest-900/10 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-700">
              {testimonialSectionMeta.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-forest-950">
              {testimonialSectionMeta.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75">
              {testimonialSectionMeta.subtitle}
            </p>
          </div>
        </Reveal>

        {hasRealReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedTestimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 60}>
                <figure className="h-full flex flex-col justify-between rounded-2xl bg-cream-100 border border-forest-900/10 p-6 shadow-soft">
                  <div>
                    <Quote className="h-6 w-6 text-gold-500/80" aria-hidden="true" />
                    <blockquote className="mt-4 text-sm leading-relaxed text-forest-900/85">
                      “{item.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-forest-900/10 pt-4">
                    <p className="font-serif text-lg font-semibold text-forest-950">{item.name}</p>
                    <p className="text-xs text-forest-800/70">
                      {item.location}
                      {item.product ? ` · ${item.product}` : ''}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-3xl border border-gold-400/50 bg-cream-100/90 p-8 sm:p-12 text-center shadow-soft">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-800 text-gold-300">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
                {testimonialSectionMeta.emptyStateTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-forest-900/75 max-w-xl mx-auto">
                {testimonialSectionMeta.emptyStateBody}
              </p>
              <a
                href={buildWhatsAppUrl(testimonialSectionMeta.whatsappPrefill)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-xs sm:text-sm font-semibold text-cream-50 hover:bg-forest-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-gold-300" aria-hidden="true" />
                <span>{testimonialSectionMeta.ctaLabel}</span>
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
