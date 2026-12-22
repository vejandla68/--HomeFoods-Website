/**
 * HOMEFOODS — Product Catalogue & Category Metadata
 * --------------------------------------------------
 * This file is completely separated from UI components so products,
 * descriptions, variants, pack sizes, and prices can be updated easily.
 *
 * IMPORTANT:
 * - Every `samplePrice` below is an illustrative SAMPLE PRICE in INR.
 * - Replace with final confirmed pricing and set `isSamplePricing: false`
 *   in `src/data/storeConfig.js` before accepting live orders.
 */

export const categories = [
  {
    id: 'snacks',
    label: 'Traditional Snacks',
    shortLabel: 'Snacks',
    sectionTitle: 'Crisp Telugu Traditional Snacks',
    eyebrow: 'Tea-Time & Jar Classics',
    description:
      'Time-honoured savoury crackers, millet chekkalu, spiral murukulu, and spicy mixtures prepared in classic Telugu home style.',
    anchor: 'snacks',
  },
  {
    id: 'sweets',
    label: 'Homemade Sweets',
    shortLabel: 'Sweets',
    sectionTitle: 'Warm Homemade Sweets',
    eyebrow: 'Festive & Everyday Indulgence',
    description:
      'Traditional Telugu confections like Bobbatlu, Sunnundalu, and heritage festive sweets made in small batches.',
    anchor: 'sweets',
  },
  {
    id: 'pickles',
    label: 'Andhra Pickles',
    shortLabel: 'Pickles',
    sectionTitle: 'Bold Andhra Pickles',
    eyebrow: 'Pantry Icons & Jaadi Jars',
    description:
      'Vibrant, deeply flavoured Andhra-style pickles meant to elevate hot steamed rice, ghee, and crisp tiffins.',
    anchor: 'pickles',
  },
  {
    id: 'podis',
    label: 'Traditional Podis',
    shortLabel: 'Podis',
    sectionTitle: 'Aromatic Traditional Podis',
    eyebrow: 'Roasted Lentil & Spice Powders',
    description:
      'Coarsely ground Telugu spice blends crafted for hot rice with ghee, idli, dosa, and everyday family meals.',
    anchor: 'podis',
  },
  {
    id: 'combos',
    label: 'Combos & Festival Packs',
    shortLabel: 'Combos',
    sectionTitle: 'Curated Combos & Festival Packs',
    eyebrow: 'Gifting & Family Assortments',
    description:
      'Thoughtfully paired boxes bringing together snacks, sweets, pickles, and podis for family visits, festivals, and pantry restocks.',
    anchor: 'combos',
  },
];

export const products = [
  // =========================================================================
  // TRADITIONAL SNACKS (10 initial menu items)
  // =========================================================================
  {
    id: 'traditional-chekkalu',
    slug: 'traditional-chekkalu',
    name: 'Traditional Chekkalu',
    teluguName: 'సాంప్రదాయ చెక్కలు',
    category: 'snacks',
    featured: true,
    badge: 'Signature',
    shortDescription: 'Thin, crisp rice-flour crackers studded with chana dal, sesame seeds, and curry leaves.',
    description:
      'Classic Telugu tea-time crackers hand-pressed thin and crisp with soaked lentils, fragrant curry leaves, and gentle traditional seasoning.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Rice flour, chana dal, sesame seeds, curry leaves, green chili/spices, and cooking oil. Exact allergen and oil details shared on WhatsApp before confirming.',
    image: '/images/snacks-chekkalu.jpg',
    variants: ['Classic Spice', 'Extra Crispy Garlic', 'Mild Spice'],
    packSizes: [
      { label: '250g', samplePrice: 150 },
      { label: '500g', samplePrice: 290 },
      { label: '1kg', samplePrice: 560 },
    ],
  },
  {
    id: 'ragi-chekkalu',
    slug: 'ragi-chekkalu',
    name: 'Ragi Chekkalu',
    teluguName: 'రాగి చెక్కలు',
    category: 'snacks',
    featured: false,
    badge: 'Millet Special',
    shortDescription: 'Earthy finger-millet crackers balanced with roasted lentils, cumin, and curry leaves.',
    description:
      'A wholesome millet twist on the beloved Telugu chekkalu, offering a nutty toasted flavour and crisp bite ideal for evening tea.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Ragi (finger millet) flour blended traditionally with rice flour, lentils, sesame, and spices. Full ingredient breakdown shared on enquiry.',
    image: '/images/snacks-millet-chekkalu.jpg',
    variants: ['Classic Spice', 'Mild Spice'],
    packSizes: [
      { label: '250g', samplePrice: 170 },
      { label: '500g', samplePrice: 325 },
      { label: '1kg', samplePrice: 630 },
    ],
  },
  {
    id: 'korra-chekkalu',
    slug: 'korra-chekkalu',
    name: 'Korra Chekkalu',
    teluguName: 'కొర్ర చెక్కలు',
    category: 'snacks',
    featured: false,
    badge: 'Millet Special',
    shortDescription: 'Golden foxtail-millet chekkalu with subtle nutty notes and classic Andhra crunch.',
    description:
      'Prepared using foxtail millet flour alongside crisp lentils and aromatic tempering for a light, satisfying savoury snack.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Korra (foxtail millet) flour, lentils, sesame seeds, curry leaves, and traditional spices. Full list available on WhatsApp.',
    image: '/images/snacks-millet-chekkalu.jpg',
    variants: ['Classic Spice', 'Mild Spice'],
    packSizes: [
      { label: '250g', samplePrice: 175 },
      { label: '500g', samplePrice: 335 },
      { label: '1kg', samplePrice: 650 },
    ],
  },
  {
    id: 'jonna-chekkalu',
    slug: 'jonna-chekkalu',
    name: 'Jonna Chekkalu',
    teluguName: 'జొన్న చెక్కలు',
    category: 'snacks',
    featured: false,
    badge: 'Millet Special',
    shortDescription: 'Crisp sorghum-flour chekkalu inspired by rustic Telangana and Andhra home kitchens.',
    description:
      'Rustic jowar crackers pressed thin and seasoned with cumin, sesame, and lentils for an unmistakably homely aroma and snap.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Jonna (sorghum) flour, lentils, sesame, curry leaves, and spices. Specific batch oil & blend details confirmed on enquiry.',
    image: '/images/snacks-millet-chekkalu.jpg',
    variants: ['Classic Spice', 'Mild Spice'],
    packSizes: [
      { label: '250g', samplePrice: 165 },
      { label: '500g', samplePrice: 315 },
      { label: '1kg', samplePrice: 610 },
    ],
  },
  {
    id: 'palli-chekkalu',
    slug: 'palli-chekkalu',
    name: 'Palli Chekkalu',
    teluguName: 'పల్లి చెక్కలు',
    category: 'snacks',
    featured: true,
    badge: 'Crowd Favourite',
    shortDescription: 'Crunchy rice crackers generously layered with roasted peanuts and subtle red chili.',
    description:
      'Every bite brings the warmth of toasted groundnuts paired with a snappy golden cracker base — a nostalgic household favourite.',
    spiceLevel: 'Medium',
    ingredientsNote: 'Contains peanuts (groundnuts), rice flour, lentils, curry leaves, and traditional spices. Full allergen details shared on WhatsApp.',
    image: '/images/snacks-chekkalu.jpg',
    variants: ['Classic Roasted Peanut', 'Spicy Chili'],
    packSizes: [
      { label: '250g', samplePrice: 165 },
      { label: '500g', samplePrice: 315 },
      { label: '1kg', samplePrice: 610 },
    ],
  },
  {
    id: 'murukulu',
    slug: 'murukulu',
    name: 'Murukulu',
    teluguName: 'మురుకులు',
    category: 'snacks',
    featured: true,
    badge: 'Classic',
    shortDescription: 'Hand-coiled golden spirals with an airy crunch, lightly perfumed with ajwain and sesame.',
    description:
      'Crisp spiral rice-and-lentil murukulu shaped cleanly and prepared for that gentle melt-in-the-mouth crunch across every ring.',
    spiceLevel: 'Mild',
    ingredientsNote: 'Rice flour, roasted gram/urad dal flour, sesame seeds, carom seeds (ajwain), and mild seasoning. Batch details on WhatsApp.',
    image: '/images/snacks-murukulu-sakinalu.jpg',
    variants: ['Classic Sesame', 'Butter Murukulu'],
    packSizes: [
      { label: '250g', samplePrice: 155 },
      { label: '500g', samplePrice: 295 },
      { label: '1kg', samplePrice: 570 },
    ],
  },
  {
    id: 'janthikalu',
    slug: 'janthikalu',
    name: 'Janthikalu',
    teluguName: 'జంతికలు',
    category: 'snacks',
    featured: false,
    badge: 'Traditional',
    shortDescription: 'Ridged golden strands pressed traditionally with gram flour notes and subtle spice.',
    description:
      'A crisp, lightly spiced Telugu jar essential crafted for everyday munching, school tiffin boxes, and welcoming guests.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Rice flour, gram/lentil flour, cumin or carom seeds, and mild spices. Full ingredient details provided on WhatsApp.',
    image: '/images/snacks-murukulu-sakinalu.jpg',
    variants: ['Classic Cumin', 'Mild Chili'],
    packSizes: [
      { label: '250g', samplePrice: 150 },
      { label: '500g', samplePrice: 290 },
      { label: '1kg', samplePrice: 560 },
    ],
  },
  {
    id: 'sakinalu',
    slug: 'sakinalu',
    name: 'Sakinalu',
    teluguName: 'సకినాలు',
    category: 'snacks',
    featured: true,
    badge: 'Heritage Classic',
    shortDescription: 'Delicate hand-spun Telangana rings generously coated with toasted white sesame and ajwain.',
    description:
      'Traditionally crafted for Sankranti and family gatherings, these crisp concentric rings celebrate simplicity, sesame warmth, and skilled hands.',
    spiceLevel: 'Mild',
    ingredientsNote: 'Soaked rice flour, white sesame seeds, ajwain (vaamu), and salt. Prepared upon enquiry in fresh batches.',
    image: '/images/snacks-murukulu-sakinalu.jpg',
    variants: ['Classic White Sesame', 'Mild Chili Sesame'],
    packSizes: [
      { label: '250g', samplePrice: 185 },
      { label: '500g', samplePrice: 355 },
      { label: '1kg', samplePrice: 690 },
    ],
  },
  {
    id: 'gavvalu',
    slug: 'gavvalu',
    name: 'Gavvalu',
    teluguName: 'గవ్వలు',
    category: 'snacks',
    featured: false,
    badge: 'Playful Classic',
    shortDescription: 'Charming shell-shaped bites available in both jaggery-glazed sweet and savoury spicy styles.',
    description:
      'Hand-rolled on a traditional wooden board into petite shells — choose comforting jaggery sweetness or a crisp Andhra spice finish.',
    spiceLevel: 'Sweet or Spicy',
    ingredientsNote: 'Flour dough shaped traditionally; sweet variant finished with jaggery glaze, savoury variant with traditional spice blend.',
    image: '/images/snacks-murukulu-sakinalu.jpg',
    variants: ['Sweet Jaggery (Bellam)', 'Spicy Savoury (Karam)'],
    packSizes: [
      { label: '250g', samplePrice: 165 },
      { label: '500g', samplePrice: 320 },
      { label: '1kg', samplePrice: 620 },
    ],
  },
  {
    id: 'andhra-mixture',
    slug: 'andhra-mixture',
    name: 'Andhra Mixture',
    teluguName: 'ఆంధ్ర మిక్చర్',
    category: 'snacks',
    featured: false,
    badge: 'Spicy Crunch',
    shortDescription: 'Lively savoury medley of crisp sev, boondi, roasted peanuts, curry leaves, and red spice.',
    description:
      'Built for evenings that call for crunch and character — balancing crispy strands, nutty peanuts, and fragrant tempered curry leaves.',
    spiceLevel: 'Medium–Spicy',
    ingredientsNote: 'Contains peanuts, gram flour sev, boondi, poha/corn flakes, curry leaves, and spices. Cashew add-on availability confirmed on WhatsApp.',
    image: '/images/snacks-mixture.jpg',
    variants: ['Classic Andhra Spice', 'With Roasted Cashews', 'Mild Spice'],
    packSizes: [
      { label: '250g', samplePrice: 160 },
      { label: '500g', samplePrice: 310 },
      { label: '1kg', samplePrice: 600 },
    ],
  },

  // =========================================================================
  // HOMEMADE SWEETS (Bobbatlu, Sunnundalu + additional traditional sweets)
  // =========================================================================
  {
    id: 'bobbatlu',
    slug: 'bobbatlu',
    name: 'Bobbatlu',
    teluguName: 'బొబ్బట్లు / భక్ష్యాలు',
    category: 'sweets',
    featured: true,
    badge: 'Signature Sweet',
    shortDescription: 'Soft golden flatbreads filled with slow-cooked lentil-and-jaggery poornam, brushed with ghee.',
    description:
      'A quintessential Ugadi and celebratory treat — tender outside with a fragrant cardamom-jaggery centre, best enjoyed warm.',
    spiceLevel: null,
    ingredientsNote: 'Chana dal, jaggery, cardamom, wheat/refined flour outer wrap, and ghee or oil based on your chosen variant. Short shelf life; best ordered fresh for Hyderabad.',
    image: '/images/sweets-bobbatlu-sunnundalu.jpg',
    variants: ['Ghee-Brushed (Classic)', 'Oil-Brushed'],
    packSizes: [
      { label: 'Pack of 5', samplePrice: 200 },
      { label: 'Pack of 10', samplePrice: 385 },
      { label: 'Pack of 20', samplePrice: 740 },
    ],
  },
  {
    id: 'sunnundalu',
    slug: 'sunnundalu',
    name: 'Sunnundalu',
    teluguName: 'సున్నుండలు',
    category: 'sweets',
    featured: true,
    badge: 'Heritage Classic',
    shortDescription: 'Rich, nutty roasted urad-dal laddus bound lovingly with aromatic ghee and jaggery.',
    description:
      'Slow-roasted whole black gram ground warm and hand-rolled into velvety rounds with balanced sweetness and comforting aroma.',
    spiceLevel: null,
    ingredientsNote: 'Roasted urad dal, jaggery (or sugar variant), and ghee. Full ingredient and storage guidance shared on WhatsApp.',
    image: '/images/sweets-bobbatlu-sunnundalu.jpg',
    variants: ['Bellam (Jaggery) & Ghee', 'Sugar & Ghee'],
    packSizes: [
      { label: '250g', samplePrice: 220 },
      { label: '500g', samplePrice: 425 },
      { label: '1kg', samplePrice: 820 },
    ],
  },
  {
    id: 'ariselu',
    slug: 'ariselu',
    name: 'Ariselu',
    teluguName: 'అరిసెలు',
    category: 'sweets',
    featured: false,
    badge: 'Festive Classic',
    shortDescription: 'Chewy, caramelised jaggery-and-rice festive discs lightly dusted with sesame seeds.',
    description:
      'Traditional Sankranti sweetness captured in every golden disc — delicate crisp edges giving way to a tender jaggery heart.',
    spiceLevel: null,
    ingredientsNote: 'Soaked rice flour, jaggery, cardamom, sesame seeds, and cooking medium confirmed per batch.',
    image: '/images/sweets-traditional.jpg',
    variants: ['Sesame-Coated', 'Ghee-Finished'],
    packSizes: [
      { label: '250g', samplePrice: 210 },
      { label: '500g', samplePrice: 400 },
      { label: '1kg', samplePrice: 780 },
    ],
  },
  {
    id: 'poornalu-boorelu',
    slug: 'poornalu-boorelu',
    name: 'Boorelu (Poornalu)',
    teluguName: 'పూర్ణం బూరెలు',
    category: 'sweets',
    featured: false,
    badge: 'Made to Order',
    shortDescription: 'Golden crisp outer shell enclosing warm, spiced chana-dal and jaggery poornam.',
    description:
      'Beloved during festive lunches and family milestones. Prepared fresh to order in Hyderabad for the best texture and aroma.',
    spiceLevel: null,
    ingredientsNote: 'Chana dal, jaggery, cardamom, rice-and-urad batter. Prepared fresh; recommended for Hyderabad local delivery or pickup.',
    image: '/images/sweets-traditional.jpg',
    variants: ['Classic Jaggery Poornam', 'Grated Coconut & Jaggery'],
    packSizes: [
      { label: 'Pack of 6', samplePrice: 180 },
      { label: 'Pack of 12', samplePrice: 340 },
    ],
  },
  {
    id: 'kakinada-kaja',
    slug: 'kakinada-kaja',
    name: 'Kakinada Kaja',
    teluguName: 'కాకినాడ కాజా',
    category: 'sweets',
    featured: false,
    badge: 'Andhra Classic',
    shortDescription: 'Layered flaky pastry spirals gently steeped in fragrant light sugar syrup.',
    description:
      'Inspired by coastal Andhra sweet traditions — crisp delicate ribbons outside with a syrupy, tender bite inside.',
    spiceLevel: null,
    ingredientsNote: 'Flour dough layers, sugar syrup, subtle cardamom, and traditional preparation medium. Batch schedule confirmed on WhatsApp.',
    image: '/images/sweets-traditional.jpg',
    variants: ['Classic Madatha Kaja', 'Mini Festive Kaja'],
    packSizes: [
      { label: '250g', samplePrice: 190 },
      { label: '500g', samplePrice: 365 },
      { label: '1kg', samplePrice: 710 },
    ],
  },

  // =========================================================================
  // ANDHRA PICKLES (Avakaya, Gongura Pickle, Tomato Pickle + 1 classic)
  // =========================================================================
  {
    id: 'avakaya-pickle',
    slug: 'avakaya-pickle',
    name: 'Avakaya Pickle',
    teluguName: 'ఆవకాయ పచ్చడి',
    category: 'pickles',
    featured: true,
    badge: 'Iconic Andhra',
    shortDescription: 'Classic raw-mango pickle coated richly in mustard powder, bold red chili, and gingelly oil.',
    description:
      'The soul of the Telugu pantry — tangy raw mango chunks marinated with aromatic mustard, fiery chili, and optional garlic cloves.',
    spiceLevel: 'Spicy',
    ingredientsNote: 'Raw mango, mustard powder, red chili powder, fenugreek, salt, gingelly/sesame oil, and optional garlic. Confirm oil & garlic preference on WhatsApp.',
    image: '/images/pickle-avakaya.jpg',
    variants: ['With Garlic (Traditional)', 'Without Garlic'],
    packSizes: [
      { label: '250g', samplePrice: 210 },
      { label: '500g', samplePrice: 395 },
      { label: '1kg', samplePrice: 760 },
    ],
  },
  {
    id: 'gongura-pickle',
    slug: 'gongura-pickle',
    name: 'Gongura Pickle',
    teluguName: 'గోంగూర పచ్చడి',
    category: 'pickles',
    featured: true,
    badge: 'Andhra Favourite',
    shortDescription: 'Tangy sorrel-leaf pickle slow-cooked and tempered with dried red chilies, garlic, and spices.',
    description:
      'Deeply savoury with the signature bright tang of fresh gongura leaves — unforgettable swirled into hot rice with a spoon of ghee.',
    spiceLevel: 'Medium–Spicy',
    ingredientsNote: 'Sorrel (gongura) leaves, red chilies, fenugreek, mustard, salt, oil, and optional garlic. Full details shared per fresh batch.',
    image: '/images/pickle-gongura-tomato.jpg',
    variants: ['With Garlic', 'Without Garlic', 'Extra Tangy Spicy'],
    packSizes: [
      { label: '250g', samplePrice: 200 },
      { label: '500g', samplePrice: 380 },
      { label: '1kg', samplePrice: 730 },
    ],
  },
  {
    id: 'tomato-pickle',
    slug: 'tomato-pickle',
    name: 'Tomato Pickle',
    teluguName: 'టమాటా పచ్చడి',
    category: 'pickles',
    featured: false,
    badge: 'Everyday Staple',
    shortDescription: 'Rich, slow-simmered ripe-tomato pickle balanced with tamarind, roasted mustard, and garlic.',
    description:
      'A comforting all-rounder that pairs effortlessly with steamed rice, hot idlis, dosas, upma, and travel lunches.',
    spiceLevel: 'Medium',
    ingredientsNote: 'Ripe tomatoes, tamarind, red chili, mustard, fenugreek, curry leaves, oil, and optional garlic.',
    image: '/images/pickle-gongura-tomato.jpg',
    variants: ['With Garlic', 'Without Garlic'],
    packSizes: [
      { label: '250g', samplePrice: 185 },
      { label: '500g', samplePrice: 350 },
      { label: '1kg', samplePrice: 680 },
    ],
  },
  {
    id: 'allam-pachadi',
    slug: 'allam-pachadi',
    name: 'Allam Pachadi',
    teluguName: 'అల్లం పచ్చడి',
    category: 'pickles',
    featured: false,
    badge: 'Tiffin Partner',
    shortDescription: 'Sweet-tangy-spicy ginger pickle crafted traditionally for pesarattu, dosa, and idli.',
    description:
      'Vibrant ginger balanced gracefully with tamarind, jaggery, and tempered spices — an unmistakable Telugu breakfast companion.',
    spiceLevel: 'Medium',
    ingredientsNote: 'Fresh ginger, tamarind, jaggery, red chili, fenugreek, and traditional tempering spices.',
    image: '/images/pickle-gongura-tomato.jpg',
    variants: ['Classic Sweet-Spicy', 'Extra Tangy'],
    packSizes: [
      { label: '250g', samplePrice: 195 },
      { label: '500g', samplePrice: 370 },
    ],
  },

  // =========================================================================
  // TRADITIONAL PODIS (Kandi Podi + additional traditional podis)
  // =========================================================================
  {
    id: 'kandi-podi',
    slug: 'kandi-podi',
    name: 'Kandi Podi',
    teluguName: 'కంది పొడి',
    category: 'podis',
    featured: true,
    badge: 'Pantry Essential',
    shortDescription: 'Aromatic roasted toor-dal lentil powder seasoned with cumin, dried red chili, and garlic.',
    description:
      'The classic first-morsel comfort of Telugu homes — spoon over steaming rice with warm ghee for an effortless, soulful meal.',
    spiceLevel: 'Medium',
    ingredientsNote: 'Roasted toor dal (kandi pappu), chana dal, dried red chili, cumin, salt, and optional garlic. Allergen & batch details confirmed on WhatsApp.',
    image: '/images/podis-traditional.jpg',
    variants: ['With Garlic', 'Without Garlic'],
    packSizes: [
      { label: '200g', samplePrice: 145 },
      { label: '500g', samplePrice: 340 },
    ],
  },
  {
    id: 'karivepaku-podi',
    slug: 'karivepaku-podi',
    name: 'Karivepaku Podi',
    teluguName: 'కరివేపాకు పొడి',
    category: 'podis',
    featured: false,
    badge: 'Herb Classic',
    shortDescription: 'Fragrant dry-roasted curry-leaf powder grounded with balanced lentils, coriander, and tamarind.',
    description:
      'Richly aromatic dark-green spice blend designed to wake up hot rice, crisp dosas, and comforting idlis.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Curry leaves, roasted lentils, coriander seeds, cumin, tamarind, red chili, and salt.',
    image: '/images/podis-traditional.jpg',
    variants: ['Classic Mild-Spicy', 'With Garlic'],
    packSizes: [
      { label: '200g', samplePrice: 155 },
      { label: '500g', samplePrice: 360 },
    ],
  },
  {
    id: 'nalla-karam-podi',
    slug: 'nalla-karam-podi',
    name: 'Nalla Karam Podi',
    teluguName: 'నల్ల కారం పొడి',
    category: 'podis',
    featured: false,
    badge: 'Bold & Smoky',
    shortDescription: 'Deeply roasted black-chili spice blend with subtle tamarind tang and warm garlic depth.',
    description:
      'A classic Andhra tiffin companion prized for its rich roasted character — wonderful alongside soft idli and melted ghee.',
    spiceLevel: 'Spicy',
    ingredientsNote: 'Roasted lentils, dried red chilies, coriander, cumin, tamarind, and optional garlic.',
    image: '/images/podis-traditional.jpg',
    variants: ['Traditional Spicy', 'Mild Roast'],
    packSizes: [
      { label: '200g', samplePrice: 150 },
      { label: '500g', samplePrice: 350 },
    ],
  },
  {
    id: 'palli-podi',
    slug: 'palli-podi',
    name: 'Palli Podi',
    teluguName: 'పల్లి పొడి',
    category: 'podis',
    featured: false,
    badge: 'Nutty Favourite',
    shortDescription: 'Coarse roasted peanut powder finished with cumin, red chili, and aromatic garlic.',
    description:
      'Nutty, lightly crunchy, and deeply comforting — sprinkle over rice, dosa, stir-fries, or curd rice for instant texture.',
    spiceLevel: 'Mild–Medium',
    ingredientsNote: 'Contains peanuts (groundnuts), cumin, red chili, salt, and optional garlic.',
    image: '/images/podis-traditional.jpg',
    variants: ['With Garlic', 'Without Garlic'],
    packSizes: [
      { label: '200g', samplePrice: 145 },
      { label: '500g', samplePrice: 335 },
    ],
  },

  // =========================================================================
  // COMBOS & FESTIVAL PACKS
  // =========================================================================
  {
    id: 'classic-tea-time-box',
    slug: 'classic-tea-time-box',
    name: 'Classic Telugu Tea-Time Box',
    teluguName: 'టీ-టైమ్ కాంబో',
    category: 'combos',
    featured: false,
    badge: 'Curated Combo',
    shortDescription: 'Traditional Chekkalu, Murukulu, Palli Chekkalu, and Andhra Mixture packed for effortless hosting.',
    description:
      'Four crowd-pleasing savoury favourites brought together in one generous family box — great for weekend evenings and guests.',
    spiceLevel: 'Mild–Spicy Mix',
    ingredientsNote: 'Includes assortment of 4 snack packs. Custom swaps (such as Millet Chekkalu) can be requested on WhatsApp.',
    image: '/images/combo-hamper.jpg',
    variants: ['Standard Classic Mix', 'Millet Swap Edition'],
    packSizes: [
      { label: '1kg Total (4 × 250g)', samplePrice: 595 },
      { label: '2kg Total (4 × 500g)', samplePrice: 1140 },
    ],
  },
  {
    id: 'andhra-pantry-duo',
    slug: 'andhra-pantry-duo',
    name: 'Andhra Kitchen Essentials',
    teluguName: 'వంటగది కాంబో',
    category: 'combos',
    featured: false,
    badge: 'Pantry Combo',
    shortDescription: 'Pair your choice of Andhra pickles (Avakaya / Gongura / Tomato) with Kandi Podi & Karivepaku Podi.',
    description:
      'Designed for students, working professionals, and families looking to keep unmistakable homemade comfort on the dining table.',
    spiceLevel: 'Medium–Spicy',
    ingredientsNote: 'Combo contents & garlic preferences are confirmed individually on WhatsApp before dispatch.',
    image: '/images/combo-hamper.jpg',
    variants: ['With Garlic', 'Without Garlic'],
    packSizes: [
      { label: 'Essentials Set (2 Pickles + 2 Podis)', samplePrice: 660 },
      { label: 'Family Set (3 Pickles + 3 Podis)', samplePrice: 980 },
    ],
  },
  {
    id: 'festival-celebration-hamper',
    slug: 'festival-celebration-hamper',
    name: 'Festival Celebration Hamper',
    teluguName: 'పండుగ బహుమతి పెట్టె',
    category: 'combos',
    featured: true,
    badge: 'Gifting Edition',
    shortDescription: 'A keepsake assortment combining Sunnundalu, Traditional Chekkalu, Sakinalu, Avakaya, and Kandi Podi.',
    description:
      'Thoughtfully curated for Sankranti, Ugadi, Diwali, weddings, and warm family gifting. Custom corporate or bulk hampers available on enquiry.',
    spiceLevel: 'Assorted',
    ingredientsNote: 'Contents and festive gift-box presentation can be tailored on WhatsApp. Please enquire in advance for bulk orders.',
    image: '/images/combo-hamper.jpg',
    variants: ['Family Classic Hamper', 'Custom Festive Selection'],
    packSizes: [
      { label: 'Signature Box (5 Items)', samplePrice: 990 },
      { label: 'Grand Box (7 Items)', samplePrice: 1490 },
    ],
  },
];

export const getProductById = (id) => products.find((p) => p.id === id);
export const getProductsByCategory = (categoryId) =>
  products.filter((p) => p.category === categoryId);
export const getFeaturedProducts = () => products.filter((p) => p.featured);
