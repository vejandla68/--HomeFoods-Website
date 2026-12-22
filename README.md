# HOMEFOODS — Traditional Taste. Homemade Happiness.

A responsive, modern React + Vite + Tailwind CSS website for **HOMEFOODS**, an authentic Indian homemade Telugu food brand serving Hyderabad with plans to expand across India. Ordering works via structured **WhatsApp click-to-chat enquiries** — no backend, PHP, or MySQL required in this initial version.

## Project Structure

```text
homefoods/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   └── images/                      # Editorial Telugu food photography (12 images)
└── src/
    ├── main.jsx
    ├── index.css                    # Tailwind layers, typography, subtle animations
    ├── App.jsx
    ├── context/
    │   └── CartContext.jsx          # LocalStorage-backed enquiry cart state & toast
    ├── utils/
    │   ├── format.js                # INR currency formatting & cart key helper
    │   └── whatsapp.js              # WhatsApp click-to-chat URL & message builder
    ├── data/                        # Easily editable config & catalogue data
    │   ├── storeConfig.js           # Brand, WhatsApp number, email, delivery, disclaimer
    │   ├── products.js              # Categories, products, variants, pack sizes, sample prices
    │   ├── qualityPillars.js        # Preparation philosophy & packaging care notes
    │   └── testimonials.js          # Verified reviews (empty by default — no fake reviews)
    └── components/
        ├── Navbar.jsx
        ├── BrandMark.jsx
        ├── Hero.jsx
        ├── FeaturedSection.jsx
        ├── CatalogueSection.jsx     # Search, taste filter, category tabs & grouped sections
        ├── ProductCard.jsx          # Variant, pack-size & quantity controls
        ├── ProductModal.jsx         # Full details, ingredient notes & direct enquiry
        ├── AboutSection.jsx
        ├── QualitySection.jsx
        ├── TestimonialsSection.jsx
        ├── ContactDeliverySection.jsx
        ├── CartDrawer.jsx           # Slide-over enquiry list with validation & WhatsApp CTA
        ├── FloatingWhatsApp.jsx
        ├── ToastNotification.jsx
        ├── Footer.jsx
        └── Reveal.jsx
```

## Getting Started Locally

1. Navigate to the project folder:
   ```bash
   cd C:\Users\Mukthesh\.gemini\antigravity\scratch\homefoods
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
   *(On Windows PowerShell if script execution policy blocks `npm`, use `npm.cmd install`.)*
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (default: `http://localhost:5173`).

To create a production build:
```bash
npm run build
npm run preview
```

## Customizing Before Launch

1. **WhatsApp number, email & social links:** Edit `src/data/storeConfig.js` and replace `whatsappNumber: '919000000000'` (digits only, with country code).
2. **Final pricing & products:** Edit `src/data/products.js` to adjust descriptions, variants, pack sizes, or replace `samplePrice` values. When prices are finalized, set `isSamplePricing: false` in `src/data/storeConfig.js`.
3. **Real customer testimonials:** Add permission-granted reviews to `verifiedTestimonials` in `src/data/testimonials.js` (an example template is commented inside the file).
4. **Quality & labelling disclosures:** Update `src/data/qualityPillars.js` once packaging, nutrition, or licensing details are finalized.

## Order Flow Notice

Submitting the cart or contact form opens a pre-filled WhatsApp draft — **it does not confirm an order**. Availability, final prices, packaging, delivery fees, and payment are confirmed directly between the customer and HomeFoods on WhatsApp.
