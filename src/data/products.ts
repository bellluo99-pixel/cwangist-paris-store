export type ProductCategory = 'face' | 'body' | 'sets';

export interface ProductIngredient {
  name: string;
  role: string;
  detail: string;
}

export interface ScentNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  frenchSub: string;
  category: ProductCategory;
  categoryLabel: string;
  tagline: string;
  size: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  rating: number;
  reviewCount: number;
  images: string[];
  accentTone: string;
  summary: string;
  description: string;
  benefits: string[];
  keyIngredients: ProductIngredient[];
  fullInci: string;
  howToUse: string[];
  scentNotes?: ScentNotes;
  skinTypes: string;
  selectableVariants?: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'clay-mask',
    slug: 'triple-action-clay-mask',
    sku: 'CWG-CLY-130',
    name: 'Triple-Action Clay Mask',
    frenchSub: 'Masque Argile Triple-Action',
    category: 'face',
    categoryLabel: 'Face Care',
    tagline: 'Cleansing · Hydrating · Smoothing',
    size: '130g / 4.59 fl. oz.',
    price: 29,
    badge: 'Flagship Icon',
    rating: 4.9,
    reviewCount: 418,
    images: [
      '/images/clay-mask-editorial-hero.jpg',
      '/images/clay-mask-hero.jpg',
      '/images/clay-mask-open-closeup.jpg',
      '/images/clay-mask-box-ingredients.jpg',
      '/images/clay-mask-box-inci.jpg',
    ],
    accentTone: '#5A6158',
    summary:
      'A cooling, non-drying mineral green clay mask engineered with Sorbitol to visibly refine pores while locking in 24-hour hydration.',
    description:
      'Traditional clay masks crack, tighten, and strip the skin barrier. Formulated with fine Green Clay, Mineral Mud, and a smart moisture-locking Sorbitol complex, our Triple-Action Clay Mask glides on with an immediate icy-cool calm—lifting excess sebum and daily congestion while leaving skin supple, smooth, and balanced.',
    benefits: [
      'Visibly refines the appearance of congested pores and excess shine',
      'Delivers an immediate cooling sensation without drying or cracking',
      'Binds essential moisture with Sorbitol for a soft, cushioned rinse',
      'pH-respectful mineral formula suitable for all skin types',
    ],
    keyIngredients: [
      {
        name: 'Green Clay & Mineral Mud',
        role: 'Deep Purifying',
        detail: 'Draws out excess oil and surface impurities gently without disrupting skin pH.',
      },
      {
        name: 'Sorbitol Hydration Complex',
        role: '24-Hour Moisture Lock',
        detail: 'Plant-derived humectant that binds water to the epidermis so skin stays plump and comfortable.',
      },
      {
        name: 'Velvet Barrier Cushion',
        role: 'Non-Drying Finish',
        detail: 'Creates a silky, flexible veil that resists cracking during your 10-minute ritual.',
      },
    ],
    fullInci:
      'Water (Aqua), Melaleuca Alternifolia (Tea Tree) Leaf Water, Volcanic Ash (Argile Volcanique), Sorbitol, Glycerin, Triethylhexanoin, Mineral Oil (Paraffinum Liquidum), Cetearyl Alcohol, Dimethicone, Steareth-21, Steareth-2, Glyceryl Stearate, PEG-100 Stearate, Candelilla Cera (Cire de Candelilla), Pentylene Glycol, Lauric/Myristic/Palmitic/Stearic Glycerides, Hydroxyacetophenone, Trehalose, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Allantoin, Hamamelis Virginiana (Witch Hazel) Extract, Butylene Glycol, Carbomer, Menthol, Fragrance. Trace ingredients: Xanthan Gum, Citric Acid, Sodium Hydroxide, CI 77499, CI 77492 (Iron Oxides).',
    howToUse: [
      'After cleansing, apply an even, generous layer to clean, slightly damp skin, avoiding the eye and lip contours.',
      'Rest for 10 minutes as the cooling mineral cream works—notice how it remains soft and cushioned without tightening.',
      'Rinse thoroughly with lukewarm water and pat dry. Follow with your favorite hydrating serum or moisturizer. Use 1–2 times weekly.',
    ],
    skinTypes: 'All skin types — especially oily, combination, and congested skin.',
  },
  {
    id: 'terre-body-wash',
    slug: 'terre-dambre-amino-acid-body-wash',
    sku: 'CWG-BW-TER-400',
    name: "Terre d'Ambre Body Wash",
    frenchSub: 'Gel Douche Acides Aminés — Terre',
    category: 'body',
    categoryLabel: 'Bath Atelier',
    tagline: 'Earth · Vetiver · Warm Cedarwood',
    size: '400ml / 13.5 fl. oz.',
    price: 26,
    badge: 'Signature Scent',
    rating: 4.8,
    reviewCount: 164,
    images: ['/images/bodywash-terre.jpg'],
    accentTone: '#A58253',
    summary:
      'A fine-fragrance amino acid body cleanser scented with sun-warmed cedar, mineral flint, and smoky vetiver.',
    description:
      'Inspired by dry Parisian limestone after warm rain, Terre d’Ambre pairs an ultra-gentle, sulfate-free amino acid surfactant system with a grounding woody-citrus perfume. The amber gel transforms into a cloud-soft lather that cleanses thoroughly and leaves skin lightly veiled in understated warmth.',
    benefits: [
      'Mild amino acid cleansing base respects the skin’s natural moisture barrier',
      'Fine-fragrance sillage lingers delicately on skin post-shower',
      'Silky, low-irritation foam rinses clean with zero greasy residue',
      'Generous 400ml architectural pump bottle designed for modern bathrooms',
    ],
    keyIngredients: [
      {
        name: 'Sodium Cocoyl Glutamate',
        role: 'Amino Acid Cleanser',
        detail: 'Plant-derived amino acid surfactant that lifts daily impurities without stripping.',
      },
      {
        name: 'Glycerin & Betaine',
        role: 'Skin Conditioning',
        detail: 'Replenishes hydration during cleansing for noticeably softer, smoother skin.',
      },
      {
        name: 'Botanical Essence Blend',
        role: 'Fine Fragrance',
        detail: 'Layered citrus peel, crisp mineral accord, and warm cedar-vetiver woods.',
      },
    ],
    fullInci:
      'Aqua (Water), Sodium Cocoyl Glutamate, Cocamidopropyl Betaine, Glycerin, Sodium Lauroyl Sarcosinate, Betaine, Panthenol, Parfum (Fragrance), Citric Acid, Sodium Chloride, Disodium EDTA, Phenoxyethanol, Ethylhexylglycerin.',
    howToUse: [
      'Dispense 2–3 pumps onto wet palms or a soft bath sponge.',
      'Massage slowly across damp skin to awaken the warm woody-citrus aroma and build a fine, velvety foam.',
      'Rinse clean with warm water and breathe in the lingering vetiver-amber trail.',
    ],
    scentNotes: {
      top: 'Crushed Grapefruit, Calabrian Bergamot',
      heart: 'Mineral Flint, White Pepper',
      base: 'Atlas Cedarwood, Earthy Vetiver, Dry Amber',
    },
    skinTypes: 'All skin types, including dry and sensitive body skin.',
  },
  {
    id: 'rose-body-wash',
    slug: 'rose-sauvage-amino-acid-body-wash',
    sku: 'CWG-BW-ROS-400',
    name: 'Rose Sauvage Body Wash',
    frenchSub: 'Gel Douche Acides Aminés — Rose',
    category: 'body',
    categoryLabel: 'Bath Atelier',
    tagline: 'Wild Rose · Pink Pepper · Sheer Musk',
    size: '400ml / 13.5 fl. oz.',
    price: 26,
    badge: 'Cult Favorite',
    rating: 4.9,
    reviewCount: 203,
    images: ['/images/bodywash-rose.jpg'],
    accentTone: '#C89EA3',
    summary:
      'A crisp, modern rose amino acid body wash—petals kissed with pink peppercorn and clean white musk, never powdery.',
    description:
      'A tribute to quiet resilience. Rose Sauvage strips away cliché sweet florals in favor of a cool, translucent rose warmed by crushed pink pepper and sheer papyrus wood. Powered by skin-friendly amino acid cleansers, it turns an everyday shower into a restorative floral veil.',
    benefits: [
      'Modern, non-cloying spicy rose fragrance inspired by haute parfumerie',
      'Sulfate-free amino acid formula maintains a healthy, supple skin barrier',
      'Leaves skin silky-smooth and comforted after every rinse',
      '400ml crystal blush vessel elevates any vanity or shower shelf',
    ],
    keyIngredients: [
      {
        name: 'Amino Acid Surfactant Trio',
        role: 'Gentle Cleansing',
        detail: 'Cleanses sweat and SPF buildup while maintaining soft, calm skin.',
      },
      {
        name: 'Rose Water & Panthenol',
        role: 'Soothing Hydration',
        detail: 'Comforts dryness and supports lasting skin softness post-bath.',
      },
      {
        name: 'Wild Rose & Pink Pepper Accord',
        role: 'Fine Fragrance',
        detail: 'Crisp petals balanced by airy spice and a clean, second-skin musk dry-down.',
      },
    ],
    fullInci:
      'Aqua (Water), Sodium Cocoyl Glutamate, Cocamidopropyl Betaine, Glycerin, Sodium Lauroyl Sarcosinate, Rosa Damascena Flower Water, Panthenol, Parfum (Fragrance), Citric Acid, Phenoxyethanol, Ethylhexylglycerin.',
    howToUse: [
      'Work 2–3 pumps into a fine, silky lather under warm water.',
      'Smooth over arms, shoulders, and body to release the crisp rose-pepper notes.',
      'Rinse thoroughly and pat dry with a soft towel.',
    ],
    scentNotes: {
      top: 'Pink Peppercorn, Dewy Turkish Rose',
      heart: 'Raspberry Blossom, Wild Rose Petals',
      base: 'Papyrus Wood, White Amber, Clean Musk',
    },
    skinTypes: 'All skin types, ideal for daily gentle cleansing.',
  },
  {
    id: 'azure-body-wash',
    slug: 'cote-dazur-amino-acid-body-wash',
    sku: 'CWG-BW-AZU-400',
    name: "Côte d'Azur Body Wash",
    frenchSub: "Gel Douche Acides Aminés — Côte d'Azur",
    category: 'body',
    categoryLabel: 'Bath Atelier',
    tagline: 'Sea Salt · Neroli · Sun-Bleached Driftwood',
    size: '400ml / 13.5 fl. oz.',
    price: 26,
    badge: 'Fresh & Airy',
    rating: 4.8,
    reviewCount: 139,
    images: ['/images/bodywash-azure.jpg'],
    accentTone: '#6FA9C8',
    summary:
      'An invigorating Mediterranean coastal amino acid wash blending brisk sea salt, neroli blossom, and sunlit driftwood.',
    description:
      'Bottled morning light along the Riviera. Côte d’Azur captures the crisp clarity of cool sea spray meeting sun-warmed citrus groves. Its translucent azure gel lathers effortlessly with gentle amino acids, washing away fatigue and post-workout buildup while keeping skin deeply comfortable.',
    benefits: [
      'Crisp aquatic-citrus scent ideal for morning showers and post-workout resets',
      'pH-balanced amino acid formula cleanses deeply without tightness',
      'Refreshing, breathable finish that never feels heavy in warm weather',
      'Generous 400ml coastal-blue pump bottle',
    ],
    keyIngredients: [
      {
        name: 'Amino Acid Cleansing Complex',
        role: 'Refreshed Cleanse',
        detail: 'Removes sweat and daily impurities while respecting skin hydration.',
      },
      {
        name: 'Glycerin & Sea Mineral Extract',
        role: 'Fresh Hydration',
        detail: 'Leaves skin feeling cool, balanced, and touchably smooth.',
      },
      {
        name: 'Riviera Citrus & Marine Accord',
        role: 'Fine Fragrance',
        detail: 'Bright Sicilian bergamot and neroli anchored by clean mineral driftwood.',
      },
    ],
    fullInci:
      'Aqua (Water), Sodium Cocoyl Glutamate, Cocamidopropyl Betaine, Glycerin, Sodium Lauroyl Sarcosinate, Maris Sal (Sea Salt), Panthenol, Parfum (Fragrance), Citric Acid, Phenoxyethanol, Ethylhexylglycerin.',
    howToUse: [
      'Apply 2–3 pumps onto wet skin during your morning or post-Pilates shower.',
      'Lather gently to enjoy the bright neroli and sea-breeze aroma.',
      'Rinse clean for a crisp, energized finish.',
    ],
    scentNotes: {
      top: 'Sicilian Bergamot, Brisk Sea Spray',
      heart: 'Neroli Blossom, Clary Sage',
      base: 'Sun-Bleached Driftwood, Sheer White Musk',
    },
    skinTypes: 'All skin types, especially invigorating for active lifestyles.',
  },
  {
    id: 'sunday-reset-duo',
    slug: 'the-sunday-reset-duo',
    sku: 'CWG-SET-DUO',
    name: 'The Sunday Reset Duo',
    frenchSub: 'Le Duo Rituel du Dimanche',
    category: 'sets',
    categoryLabel: 'Ritual Sets',
    tagline: 'Clay Mask (130g) + Choice of Body Wash (400ml)',
    size: '2 Full-Size Essentials',
    price: 48,
    compareAtPrice: 55,
    badge: 'Save $7 · Free US Shipping',
    rating: 5.0,
    reviewCount: 92,
    images: [
      '/images/set-sunday-reset-duo.jpg',
      '/images/clay-mask-editorial-hero.jpg',
      '/images/bodywash-rose.jpg',
      '/images/bodywash-terre.jpg',
      '/images/bodywash-azure.jpg',
    ],
    accentTone: '#4F564E',
    summary:
      'Our complete head-to-toe 10-minute bathroom sanctuary. Pair the Triple-Action Clay Mask with your preferred 400ml Amino Acid Body Wash.',
    description:
      'Designed for unhurried Sunday evenings. Smooth on the cooling Triple-Action Clay Mask before stepping into a steamy shower scented with your choice of CWANGIST fine-fragrance Amino Acid Body Wash—rinse both away to reveal calm, hydrated, luminous skin from face to toe.',
    benefits: [
      'Includes 1× Triple-Action Clay Mask (130g) + 1× 400ml Amino Acid Body Wash',
      'Save $7 off individual retail prices + automatic Free US Shipping',
      'A thoughtful minimalist gift housed in signature ivory French-inspired cartons',
    ],
    keyIngredients: [
      {
        name: 'Green Clay & Sorbitol',
        role: 'Facial Purifying & Hydration',
        detail: 'Visibly refines pores without cracking or dehydrating skin.',
      },
      {
        name: 'Amino Acid Surfactants',
        role: 'Gentle Body Care',
        detail: 'Barrier-friendly daily lather infused with fine-fragrance accords.',
      },
    ],
    fullInci: 'See individual Triple-Action Clay Mask and selected Amino Acid Body Wash listings for complete INCI disclosures.',
    howToUse: [
      'Apply an even layer of Triple-Action Clay Mask onto clean facial skin.',
      'Step into a warm shower and cleanse the body with 2–3 pumps of your chosen Amino Acid Body Wash.',
      'After 10 minutes, rinse the mask away cleanly with lukewarm water.',
    ],
    skinTypes: 'All skin types.',
    selectableVariants: ["Terre d'Ambre (Woody Earth)", 'Rose Sauvage (Wild Rose)', "Côte d'Azur (Sea Salt & Neroli)"],
  },
  {
    id: 'bath-atelier-trio',
    slug: 'the-bath-atelier-trio',
    sku: 'CWG-SET-TRIO',
    name: 'The Bath Atelier Trio',
    frenchSub: 'Le Coffret Bain Complet',
    category: 'sets',
    categoryLabel: 'Ritual Sets',
    tagline: 'All 3 Fine-Fragrance Amino Acid Body Washes',
    size: '3 × 400ml / 40.5 fl. oz. Total',
    price: 66,
    compareAtPrice: 78,
    badge: 'Save $12 · Gift Ready',
    rating: 4.9,
    reviewCount: 57,
    images: [
      '/images/set-bath-atelier-trio.jpg',
      '/images/bodywash-terre.jpg',
      '/images/bodywash-rose.jpg',
      '/images/bodywash-azure.jpg',
    ],
    accentTone: '#8C7A68',
    summary:
      'A wardrobe of three French-inspired scents for every hour of the day—energizing Côte d’Azur, modern Rose Sauvage, and grounding Terre d’Ambre.',
    description:
      'Curate your shower by mood. Start brisk mornings with Mediterranean sea salt and neroli, unwind with crisp wild rose, and ground evening routines in warm vetiver and cedarwood. All three feature our gentle, sulfate-free amino acid base.',
    benefits: [
      "Includes full-size 400ml bottles of Terre d'Ambre, Rose Sauvage & Côte d'Azur",
      'Save $12 + complimentary US standard shipping',
      'Sulfate-free, pH-balanced formulas suitable for sharing across the household',
    ],
    keyIngredients: [
      {
        name: 'Triple Fragrance Wardrobe',
        role: 'Morning to Evening Ritual',
        detail: 'Three distinct fine-fragrance profiles crafted for clean, lingering skin scent.',
      },
      {
        name: 'Amino Acid & Glycerin Base',
        role: 'Daily Comfort',
        detail: 'Non-stripping moisture retention suitable for daily use year-round.',
      },
    ],
    fullInci: 'See individual Amino Acid Body Wash listings for complete INCI disclosures.',
    howToUse: [
      'Morning: Côte d’Azur for crisp clarity.',
      'Afternoon / Reset: Rose Sauvage for modern floral calm.',
      'Evening: Terre d’Ambre for warm, grounding woods.',
    ],
    skinTypes: 'All skin types.',
  },
];

export interface Review {
  id: string;
  author: string;
  location: string;
  skinType: string;
  productName: string;
  rating: number;
  title: string;
  body: string;
  verified: boolean;
}

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Claire M.',
    location: 'Brooklyn, NY',
    skinType: 'Combination · Sensitive',
    productName: 'Triple-Action Clay Mask',
    rating: 5,
    title: 'Finally a clay mask that never cracks or feels tight',
    body: 'I gave up on clay masks years ago because they left my cheeks flaky. This feels cool and whipped the moment it touches my skin, stays soft for the full 10 minutes, and leaves my nose pores looking visibly cleaner without a hint of dryness.',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Hannah L.',
    location: 'Los Angeles, CA',
    skinType: 'Oily · Congestion-Prone',
    productName: 'The Sunday Reset Duo',
    rating: 5,
    title: 'My entire bathroom smells like a boutique hotel in Paris',
    body: 'Came for the viral clay mask, stayed for the Rose Sauvage body wash. It is not a sugary grandma rose at all—it is airy, peppery, and clean. The duo is my favorite Sunday night ritual now.',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Devon R.',
    location: 'Toronto, ON',
    skinType: 'Normal · Dry',
    productName: "Terre d'Ambre Body Wash",
    rating: 5,
    title: 'Understated woody scent + zero tight skin after showering',
    body: 'Most fragranced body washes dry out my legs in winter. The amino acid formula lathers really finely and rinses clean without stripping. Both my partner and I share the Terre d’Ambre bottle.',
    verified: true,
  },
  {
    id: 'r4',
    author: 'Maya K.',
    location: 'Chicago, IL',
    skinType: 'Combination',
    productName: "Côte d'Azur Body Wash",
    rating: 5,
    title: 'Post-Pilates perfection',
    body: 'Clean sea salt and neroli with zero artificial perfume headache. The bottle looks gorgeous on my marble ledge and the 400ml size lasts forever.',
    verified: true,
  },
];
