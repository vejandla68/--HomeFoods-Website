import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedSection } from './components/FeaturedSection';
import { CatalogueSection } from './components/CatalogueSection';
import { AboutSection } from './components/AboutSection';
import { QualitySection } from './components/QualitySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactDeliverySection } from './components/ContactDeliverySection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ToastNotification } from './components/ToastNotification';

export default function App() {
  const [inspectedProduct, setInspectedProduct] = useState(null);

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-cream-100 text-forest-950">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#catalogue"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-forest-950"
        >
          Skip to product catalogue
        </a>

        <IntroOverlay />

        <Navbar />

        <main className="flex-1">
          <Hero />
          <FeaturedSection onInspectProduct={setInspectedProduct} />
          <CatalogueSection onInspectProduct={setInspectedProduct} />
          <AboutSection />
          <QualitySection />
          <TestimonialsSection />
          <ContactDeliverySection />
        </main>

        <Footer />

        <CartDrawer />
        <ProductModal
          product={inspectedProduct}
          onClose={() => setInspectedProduct(null)}
        />
        <FloatingWhatsApp />
        <ToastNotification />
      </div>
    </CartProvider>
  );
}
