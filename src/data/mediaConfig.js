/**
 * HOMEFOODS — Cinematic Media & Video Configuration
 * --------------------------------------------------
 * Central place to configure the opening intro animation and the optional
 * homepage hero video inside `public/videos/`.
 *
 * Keeping `enabled: false` until actual MP4/WebM files are added prevents
 * browser 404 errors and displays the curated hero poster & photography reel
 * using existing images from `public/images/`.
 */

export const mediaConfig = {
  intro: {
    durationMs: 3200,
    exitTransitionMs: 750,
    tagline: 'Traditional Taste. Homemade Happiness.',
    teluguAccent: 'సాంప్రదాయ రుచి · ఇంటి ఆనందం',
    sublabel: 'Authentic Telugu Kitchen · Hyderabad',
  },

  heroVideo: {
    /**
     * Set to `true` after placing `public/videos/homefoods-hero.mp4`
     * (and optional `homefoods-hero.webm`).
     */
    enabled: false,
    mp4Src: '/videos/homefoods-hero.mp4',
    webmSrc: '/videos/homefoods-hero.webm',
    poster: '/images/homefoods-hero-poster.jpg',
    fallbackSlides: [
      {
        src: '/images/homefoods-hero-poster.jpg',
        alt: 'Abundant spread of authentic Telugu homemade snacks, sweets, Andhra pickles, and podis on brass platters',
        caption: 'Curated Telugu Table',
      },
      {
        src: '/images/snacks-chekkalu.jpg',
        alt: 'Close-up of crisp golden Traditional Telugu Chekkalu rice crackers studded with chana dal and curry leaves',
        caption: 'Traditional Chekkalu',
      },
      {
        src: '/images/snacks-murukulu-sakinalu.jpg',
        alt: 'Golden spiral murukulu, ridged janthikalu, sesame sakinalu, and shell-shaped gavvalu',
        caption: 'Murukulu & Janthikalu',
      },
      {
        src: '/images/pickle-avakaya.jpg',
        alt: 'Glossy red Andhra Avakaya mango pickle in a traditional glazed ceramic jaadi jar',
        caption: 'Andhra Avakaya Pickle',
      },
      {
        src: '/images/sweets-bobbatlu-sunnundalu.jpg',
        alt: 'Ghee-brushed golden Bobbatlu on a banana leaf beside glossy Sunnundalu laddus in a brass bowl',
        caption: 'Bobbatlu & Sunnundalu',
      },
      {
        src: '/images/combo-hamper.jpg',
        alt: 'Deep forest-green festive gift hamper arranged with glass jars and kraft food pouches',
        caption: 'Homemade Gift Hampers',
      },
    ],
  },
};
