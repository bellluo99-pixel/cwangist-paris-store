/**
 * CWANGIST PARIS — North America DTC Storefront Configuration
 *
 * Replace the placeholder URLs below when you connect live payment links,
 * Shopify Storefront API, Stripe Payment Links, Amazon Brand Store, or Faire Direct.
 */
export const STORE_CONFIG = {
  brandName: 'CWANGIST',
  brandOrigin: 'PARIS',
  siteUrl: 'https://cwangistparis.com',
  domain: 'cwangistparis.com',
  tagline: 'Quiet Parisian Mineral & Botanical Care',
  currency: 'USD',
  currencySymbol: '$',
  freeShippingThreshold: 45, // Free US Standard Shipping on orders $45+
  standardShippingRate: 6.5,
  subscribeDiscountRate: 0.15, // 15% off Subscribe & Save
  regionLabel: 'United States & Canada (USD $)',
  emails: {
    concierge: 'concierge@cwangistparis.com',
    wholesale: 'wholesale@cwangistparis.com',
    press: 'press@cwangistparis.com',
  },
  social: {
    tiktok: 'https://www.tiktok.com/@cwangistparis',
    instagram: 'https://www.instagram.com/cwangistparis',
    amazonStore: '#amazon-store',
    faireDirect: '#wholesale',
  },
  /**
   * HERO CAMPAIGN FILM (Option B — Full-Bleed Right-Stage Video):
   * Replace `/videos/hero-campaign.mp4` with any custom commercial MP4 or CDN URL
   * (recommended: H.264 MP4, 3-6 MB, 10-15s loop, with optional ambient audio).
   */
  heroFilm: {
    src: '/videos/after-paris.mp4',
    poster: '/images/after-paris-poster.jpg',
    label: 'AFTER PARIS · Brand Film (1:30)',
    caption: 'CWANGIST PARIS — After Paris · Original Score',
  },
  /**
   * LIVE CHECKOUT INTEGRATION:
   * - Set `mode: 'stripe'` and paste Stripe Payment Links per SKU in `stripeLinks`, OR
   * - Set `mode: 'shopify'` and provide `shopifyDomain` to redirect cart items to Shopify Cart Permalinks, OR
   * - Keep `mode: 'preview'` for the built-in interactive North America Checkout experience.
   */
  checkout: {
    mode: 'preview' as 'preview' | 'stripe' | 'shopify',
    shopifyDomain: 'cwangist-paris.myshopify.com',
    stripePaymentLinkFallback: '',
  },
};
