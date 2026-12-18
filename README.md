# CWANGIST PARIS — North America DTC Storefront

A production-ready, French minimalist DTC e-commerce storefront built for **CWANGIST PARIS** targeting the United States & Canada market.

## Included Catalog & Features
- **4 Core SKUs** (from your product catalog):
  - *Triple-Action Clay Mask* (130g / 4.59 fl. oz.) — \$29
  - *Terre d'Ambre Amino Acid Body Wash* (400ml / 13.5 fl. oz.) — \$26
  - *Rose Sauvage Amino Acid Body Wash* (400ml / 13.5 fl. oz.) — \$26
  - *Côte d'Azur Amino Acid Body Wash* (400ml / 13.5 fl. oz.) — \$26
- **2 High-AOV Ritual Sets**:
  - *The Sunday Reset Duo* (Clay Mask + Choice of Body Wash) — \$48 (Save \$7)
  - *The Bath Atelier Trio* (All 3 Body Washes) — \$66 (Save \$12)
- **DTC Conversion Tools**:
  - One-Time vs. **Subscribe & Save 15%** toggle
  - Live **Free US Shipping (\$45+)** progress bar & in-cart upsell
  - Promo code support (`PARIS10` for 10% off first order)
  - Full INCI disclosures & FDA MoCRA-compliant cosmetic claims
  - Dedicated **North America Stockists & Wholesale** B2B inquiry modal (for Faire / Boutiques / Spas)

## Quick Start
```bash
npm install
npm run dev
```

## Production Build & 1-Click Deployment
```bash
npm run build
```
Deploy the generated `dist/` folder directly to **Vercel**, **Netlify**, or **Cloudflare Pages** (`vercel.json` is pre-configured).

## Connecting Live Payments (Stripe or Shopify)
Edit `src/config/storeConfig.ts`:
- **Stripe Payment Links**: Set `checkout.mode = 'stripe'` and add your Stripe Payment Link URL.
- **Shopify**: Set `checkout.mode = 'shopify'` and configure your `shopifyDomain`.
- Update brand contact emails (`concierge@`, `wholesale@`) and social links (`TikTok`, `Instagram`, `Amazon`, `Faire`).
