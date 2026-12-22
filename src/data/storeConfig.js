/**
 * HOMEFOODS — Central Store Configuration
 * ----------------------------------------
 * Update your brand contact details, WhatsApp number, social links,
 * delivery zones, and pricing notice in this single file.
 */

export const storeConfig = {
  brandName: 'HOMEFOODS',
  tagline: 'Traditional Taste. Homemade Happiness.',
  subtitle: 'Authentic Telugu Homemade Snacks, Sweets, Pickles & Podis',
  currencySymbol: '₹',

  /**
   * Pricing mode flag:
   * Keep `isSamplePricing: true` until you replace all sample prices in
   * `src/data/products.js` with your final confirmed retail prices.
   */
  isSamplePricing: true,
  samplePricingShortLabel: 'Sample Price',
  samplePricingNotice:
    'All prices currently displayed are illustrative sample prices only. Final pricing, batch availability, and delivery charges are confirmed directly with HomeFoods on WhatsApp.',

  /**
   * WhatsApp click-to-chat number (digits only, with country code, no + or spaces).
   * PLACEHOLDER: Replace with your official HomeFoods WhatsApp Business number before launch.
   */
  whatsappNumber: '919000000000',
  whatsappDisplay: '+91 90000 00000 (Placeholder)',
  isWhatsappPlaceholder: true,

  email: 'hello@homefoods.example',
  location: {
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    addressNote: 'Small-batch kitchen operating in Hyderabad. Exact dispatch & pickup details shared on WhatsApp.',
  },

  businessHours: 'Mon – Sun · 9:00 AM – 8:00 PM IST',
  dispatchWindow: 'Enquiries answered daily. Fresh-batch dispatch schedule confirmed on WhatsApp.',

  delivery: {
    primaryMarket: 'Hyderabad & Secunderabad',
    expansionNote: 'Expanding carefully across India soon. Outstation enquiries are welcome on WhatsApp.',
    zones: [
      {
        title: 'Hyderabad Local Delivery',
        detail: 'Primary delivery focus across Hyderabad & Secunderabad neighbourhoods. Delivery slots and fees are confirmed on WhatsApp before dispatch.',
      },
      {
        title: 'Self-Pickup (By Appointment)',
        detail: 'Optional pickup coordination in Hyderabad once your batch is prepared and confirmed on WhatsApp.',
      },
      {
        title: 'Across India (Planned Expansion)',
        detail: 'Select non-perishable snacks, pickles, and podis will gradually open for pan-India shipping. Message us with your PIN code to check feasibility.',
      },
    ],
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@homefoods.in',
      url: 'https://instagram.com/',
      isPlaceholder: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'HomeFoods Telugu Kitchen',
      url: 'https://facebook.com/',
      isPlaceholder: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'HomeFoods Kitchen Stories',
      url: 'https://youtube.com/',
      isPlaceholder: true,
    },
  ],

  orderDisclaimer:
    'Sending a WhatsApp message submits an enquiry only. Your order is not confirmed until availability, final prices, packaging, delivery fee, and payment details are mutually agreed upon with HomeFoods on WhatsApp.',
};
