import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X, MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { useCart } from '../context/CartContext';
import { storeConfig } from '../data/storeConfig';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Featured', href: '#featured' },
  { label: 'Snacks', href: '#snacks' },
  { label: 'Sweets', href: '#sweets' },
  { label: 'Pickles', href: '#pickles' },
  { label: 'Podis', href: '#podis' },
  { label: 'Combos', href: '#combos' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Subtle Top Pricing / Delivery Announcement Strip */}
      <div className="bg-forest-950 text-cream-200 border-b border-gold-500/20 px-4 py-1.5 text-center text-[11px] sm:text-xs tracking-wide">
        <span className="text-gold-300 font-medium">Hyderabad Delivery</span>
        <span className="mx-2 text-gold-500/60" aria-hidden="true">•</span>
        <span>Expanding across India soon</span>
        {storeConfig.isSamplePricing && (
          <>
            <span className="hidden sm:inline mx-2 text-gold-500/60" aria-hidden="true">•</span>
            <span className="hidden sm:inline text-cream-200/85">
              Sample prices shown — final quotes confirmed on WhatsApp
            </span>
          </>
        )}
      </div>

      {/* Main Nav Bar */}
      <nav
        aria-label="Primary navigation"
        className={`transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? 'bg-cream-50/95 backdrop-blur-md shadow-soft border-b border-forest-800/10'
            : 'bg-forest-900/80 backdrop-blur-md border-b border-gold-400/15'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" aria-label="HomeFoods home" className="shrink-0 focus:outline-none">
            <BrandMark tone={scrolled ? 'dark' : 'light'} />
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[13px] font-medium tracking-wide transition-colors ${
                  scrolled
                    ? 'text-forest-900/80 hover:text-forest-950'
                    : 'text-cream-100/85 hover:text-gold-300'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition-all ${
                scrolled
                  ? 'border border-forest-800/20 text-forest-900 hover:bg-forest-800 hover:text-cream-50'
                  : 'border border-gold-400/40 text-gold-200 hover:bg-gold-400 hover:text-forest-950'
              }`}
              aria-label="Chat with HomeFoods on WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open enquiry cart (${totalCount} items)`}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                scrolled
                  ? 'bg-forest-800 text-cream-50 hover:bg-forest-700'
                  : 'bg-gold-400 text-forest-950 hover:bg-gold-300'
              }`}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden xs:inline sm:inline">Enquiry</span>
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  scrolled ? 'bg-gold-400 text-forest-950' : 'bg-forest-900 text-gold-200'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex lg:hidden items-center justify-center rounded-full p-2 transition-colors ${
                scrolled
                  ? 'text-forest-900 hover:bg-forest-100'
                  : 'text-cream-50 hover:bg-forest-800'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden border-t border-gold-500/20 bg-cream-50 text-forest-950 shadow-elevated animate-fade-in"
          >
            <div className="grid grid-cols-2 gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-forest-900 hover:bg-forest-50 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="border-t border-forest-900/10 px-4 py-3 flex items-center justify-between gap-3 bg-cream-100">
              <span className="text-xs text-forest-800/80">
                {storeConfig.tagline}
              </span>
              <a
                href={buildWhatsAppUrl(buildGeneralEnquiryMessage('general'))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-800 px-3.5 py-2 text-xs font-semibold text-cream-50"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Chat Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
