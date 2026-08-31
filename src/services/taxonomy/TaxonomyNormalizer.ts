import { ProductCategory } from '../../types/product';
import { ShoppingIntent } from '../../types/intent';

export type CanonicalCategory = ProductCategory;

export const CATALOG_PRICE_FLOOR = 0;
export const CATALOG_PRICE_CEILING = 150000;
export const DEFAULT_PRICE_RANGE: [number, number] = [CATALOG_PRICE_FLOOR, CATALOG_PRICE_CEILING];

export const CANONICAL_CATEGORIES: ProductCategory[] = [
  'Fashion',
  'Footwear',
  'Bags & Accessories',
  'Electronics',
  'Travel & Outdoor',
  'Sports & Fitness',
  'Home',
  'Beauty & Grooming',
  'Gaming',
  'Lifestyle'
];

interface CategoryMappingEntry {
  category: ProductCategory;
  synonyms: string[];
  subcategories: {
    name: string;
    keywords: string[];
  }[];
}

const TAXONOMY_REGISTRY: CategoryMappingEntry[] = [
  {
    category: 'Footwear',
    synonyms: [
      'footwear', 'shoes', 'shoe', 'sneakers', 'sneaker', 'kicks', 'trainers', 'trainer',
      'boots', 'boot', 'loafers', 'loafer', 'derbies', 'derby', 'oxfords', 'oxford',
      'sandals', 'sandal', 'slides', 'slide', 'heels', 'heel', 'slippers', 'slipper',
      'running shoes', 'walking shoes', 'dress shoes', 'chelsea boots', 'ankle boots'
    ],
    subcategories: [
      {
        name: 'Running & Performance Shoes',
        keywords: ['running', 'runner', 'marathon', 'performance shoe', 'racing', 'jogging', 'cushioned runner', 'carbon plate']
      },
      {
        name: 'Luxury Dress Shoes & Derbies',
        keywords: ['dress shoe', 'derby', 'derbies', 'oxford', 'formal shoe', 'brogue', 'monk strap', 'calfskin shoe']
      },
      {
        name: 'Casual & Lifestyle Sneakers',
        keywords: ['sneaker', 'sneakers', 'casual shoe', 'lifestyle sneaker', 'trainers', 'court sneaker', 'low-top']
      },
      {
        name: 'Comfort Walking Shoes',
        keywords: ['walking shoe', 'walking', 'all-day comfort', 'commute shoe', 'walking sneaker']
      },
      {
        name: 'Loafers & Slip-ons',
        keywords: ['loafer', 'loafers', 'slip-on', 'slip on', 'penny loafer', 'driving loafer', 'moccasin']
      },
      {
        name: 'Leather Chelsea & Ankle Boots',
        keywords: ['boot', 'boots', 'chelsea', 'chelsea boot', 'ankle boot', 'leather boot', 'desert boot']
      }
    ]
  },
  {
    category: 'Bags & Accessories',
    synonyms: [
      'bags & accessories', 'bags and accessories', 'bags', 'bag', 'accessories', 'accessory',
      'backpack', 'backpacks', 'luggage', 'suitcase', 'suitcases', 'tote', 'totes', 'duffel', 'duffels',
      'duffle', 'duffles', 'weekender', 'weekenders', 'crossbody', 'messenger', 'messenger bag',
      'wallet', 'wallets', 'cardholder', 'cardholders', 'sunglasses', 'sunglass', 'eyewear', 'shades',
      'belt', 'belts', 'tie', 'ties', 'pocket square', 'pocket squares', 'cable pouch', 'tech organizer',
      'sling bag', 'slings', 'trolley'
    ],
    subcategories: [
      {
        name: 'Travel & Tech Backpacks',
        keywords: ['backpack', 'backpacks', 'laptop bag', 'laptop backpack', 'tech pack', 'commuter backpack', 'travel backpack']
      },
      {
        name: 'Duffle & Weekender Bags',
        keywords: ['duffel', 'duffle', 'weekender', 'overnight bag', 'gym bag', 'holdall']
      },
      {
        name: 'Luxury Leather Wallets & Cardholders',
        keywords: ['wallet', 'wallets', 'cardholder', 'card holder', 'bifold', 'money clip', 'leather wallet']
      },
      {
        name: 'Polarized Sunglasses & Eyewear',
        keywords: ['sunglasses', 'sunglass', 'shades', 'eyewear', 'polarized', 'aviator', 'wayfarer']
      },
      {
        name: 'Messenger & Crossbody Bags',
        keywords: ['messenger', 'crossbody', 'sling', 'shoulder bag', 'cross body']
      },
      {
        name: 'Silk Ties & Pocket Squares',
        keywords: ['tie', 'ties', 'necktie', 'pocket square', 'cufflinks', 'bowtie']
      },
      {
        name: 'Premium Leather Belts',
        keywords: ['belt', 'belts', 'leather belt', 'dress belt']
      },
      {
        name: 'Tech Organizers & Cable Pouches',
        keywords: ['tech organizer', 'cable pouch', 'electronics pouch', 'organizer case']
      }
    ]
  },
  {
    category: 'Electronics',
    synonyms: [
      'electronics', 'electronic', 'tech', 'gadgets', 'gadget', 'audio', 'sound', 'headphones',
      'headphone', 'earbuds', 'earbud', 'earphones', 'earphone', 'iems', 'iem', 'audiophile',
      'speakers', 'speaker', 'bluetooth speaker', 'smartwatch', 'smartwatches', 'fitness band',
      'fitness tracker', 'camera', 'photography', 'gimbal', 'gimbals', 'light bar', 'monitor light',
      'desk light', 'power station', 'gan dock', 'charger', 'chargers', 'usb-c dock', 'phone',
      'smartphone', 'mobile', 'laptop', 'laptops'
    ],
    subcategories: [
      {
        name: 'Active Noise-Cancelling Headphones',
        keywords: ['headphones', 'headphone', 'over-ear', 'anc', 'noise cancelling', 'wireless headphones']
      },
      {
        name: 'Photography Accessories & Gimbal Stands',
        keywords: ['photography', 'camera', 'gimbal', 'tripod', 'camera strap', 'lens pouch']
      },
      {
        name: 'True Wireless Earbuds',
        keywords: ['earbuds', 'earbud', 'tws', 'wireless earbuds', 'in-ear', 'airpods']
      },
      {
        name: 'Monitor Light Bars & Desk Lighting',
        keywords: ['light bar', 'monitor light', 'desk lamp', 'screenbar', 'desk light']
      },
      {
        name: 'Audiophile In-Ear Monitors',
        keywords: ['iem', 'iems', 'in-ear monitor', 'audiophile', 'hi-res audio']
      },
      {
        name: 'Smartwatches & Fitness Bands',
        keywords: ['smartwatch', 'smart watch', 'fitness tracker', 'fitness band', 'activity tracker']
      },
      {
        name: 'Portable Hi-Fi Bluetooth Speakers',
        keywords: ['speaker', 'speakers', 'bluetooth speaker', 'portable speaker', 'soundbar']
      },
      {
        name: 'Desk USB-C GaN Docks & Power Stations',
        keywords: ['gan charger', 'usb-c dock', 'docking station', 'power station', 'hub']
      }
    ]
  },
  {
    category: 'Fashion',
    synonyms: [
      'fashion', 'apparel', 'clothing', 'clothes', 'outfit', 'outfits', 'wear', 'garment', 'garments',
      'suit', 'suits', 'blazer', 'blazers', 'trousers', 'trouser', 'pants', 'chinos', 'chino',
      'shirt', 'shirts', 'polo', 'polos', 't-shirt', 't-shirts', 'tee', 'tees', 'dress', 'dresses',
      'sundress', 'sundresses', 'gown', 'gowns', 'sweater', 'sweaters', 'knitwear', 'cardigan',
      'cardigans', 'hoodie', 'hoodies', 'streetwear', 'jacket', 'jackets', 'coat', 'coats',
      'parka', 'parkas', 'overcoat', 'tuxedo', 'tuxedos', 'kurta', 'kurtas', 'sherwani', 'ethnic wear'
    ],
    subcategories: [
      {
        name: "Men's Suits & Blazers",
        keywords: ['suit', 'suits', 'blazer', 'blazers', 'tuxedo', 'sport coat', 'tailored jacket']
      },
      {
        name: "Women's Designer Dresses",
        keywords: ['dress', 'dresses', 'sundress', 'gown', 'maxi dress', 'silk dress', 'evening dress']
      },
      {
        name: 'Luxury Knitwear & Sweaters',
        keywords: ['sweater', 'sweaters', 'knitwear', 'cashmere', 'cardigan', 'roll-neck', 'turtleneck', 'pullover']
      },
      {
        name: 'Casual Shirts & Polos',
        keywords: ['shirt', 'shirts', 'linen shirt', 'polo', 'button down', 'button-down', 'casual shirt', 'camp collar']
      },
      {
        name: 'Winter Coats & Down Parkas',
        keywords: ['winter coat', 'overcoat', 'wool coat', 'trench coat', 'peacoat']
      },
      {
        name: 'High-End Streetwear & Hoodies',
        keywords: ['hoodie', 'hoodies', 'streetwear', 'sweatshirt', 'oversized tee']
      },
      {
        name: 'Ethnic & Festive Wear',
        keywords: ['kurta', 'kurtas', 'sherwani', 'nehru jacket', 'ethnic', 'festive wear']
      },
      {
        name: 'Tailored Trousers & Chinos',
        keywords: ['trousers', 'trouser', 'chinos', 'chino', 'pants', 'slacks', 'tailored pants']
      }
    ]
  },
  {
    category: 'Travel & Outdoor',
    synonyms: [
      'travel & outdoor', 'travel and outdoor', 'travel', 'outdoor', 'outdoors', 'camping', 'trekking',
      'trek', 'hiking', 'hike', 'trail', 'adventure', 'monsoon', 'rain jacket', 'monsoon jacket',
      'waterproof jacket', 'storm umbrella', 'umbrella', 'umbrellas', 'cabin luggage', 'hydration pack',
      'down parka', 'thermal layer', 'tent', 'shelter'
    ],
    subcategories: [
      {
        name: 'Waterproof Rain & Monsoon Jackets',
        keywords: ['waterproof jacket', 'rain jacket', 'monsoon jacket', 'raincoat', 'storm shell', 'gore-tex']
      },
      {
        name: 'Hardshell Cabin Luggage',
        keywords: ['luggage', 'suitcase', 'cabin luggage', 'carry on', 'carry-on', 'spinner', 'hardshell']
      },
      {
        name: 'Compact Travel Organizers & Adapters',
        keywords: ['travel adapter', 'packing cubes', 'travel organizer', 'passport holder']
      },
      {
        name: 'Weatherproof Travel Duffels',
        keywords: ['travel duffel', 'waterproof duffel', 'expedition duffel']
      },
      {
        name: 'Hiking Packs & Hydration',
        keywords: ['hiking pack', 'hydration pack', 'trekking backpack', 'daypack']
      },
      {
        name: 'Insulated Down Parkas & Thermal Layers',
        keywords: ['down parka', 'down jacket', 'insulated parka', 'thermal layer', 'kashmir winter']
      },
      {
        name: 'Packable Storm Umbrellas',
        keywords: ['umbrella', 'umbrellas', 'storm umbrella', 'windproof umbrella']
      },
      {
        name: 'Camping & Trekking Shelters',
        keywords: ['tent', 'shelter', 'camping gear', 'sleeping bag']
      }
    ]
  },
  {
    category: 'Sports & Fitness',
    synonyms: [
      'sports & fitness', 'sports and fitness', 'sports', 'sport', 'fitness', 'gym', 'workout',
      'training', 'activewear', 'athletic', 'athletics', 'yoga', 'pilates', 'gym clothes',
      'workout clothes', 'exercise'
    ],
    subcategories: [
      {
        name: 'Performance Training Tees & Tanks',
        keywords: ['gym tee', 'training tee', 'workout shirt', 'tank top', 'gym shirt', 'activewear tee']
      },
      {
        name: 'Gym Shorts & Compression Tights',
        keywords: ['gym shorts', 'compression tights', 'workout shorts', 'leggings', 'compression shorts']
      },
      {
        name: 'Recovery Foam Rollers & Massage Guns',
        keywords: ['foam roller', 'massage gun', 'recovery', 'muscle massager']
      },
      {
        name: 'Yoga & Pilates Cork Mats',
        keywords: ['yoga mat', 'pilates mat', 'cork mat', 'exercise mat']
      },
      {
        name: 'Resistance Gear & Mobility Bands',
        keywords: ['resistance bands', 'mobility bands', 'pull up bands']
      },
      {
        name: 'Workout Duffels & Stainless Shakers',
        keywords: ['shaker', 'shaker bottle', 'gym bottle', 'protein shaker']
      },
      {
        name: 'Weightlifting Belts & Wrist Wraps',
        keywords: ['weightlifting belt', 'wrist wraps', 'lifting straps', 'gym belt']
      }
    ]
  },
  {
    category: 'Home',
    synonyms: [
      'home', 'living', 'home office', 'workplace', 'furniture', 'decor', 'kitchen', 'bedroom',
      'lighting', 'tableware', 'office setup'
    ],
    subcategories: [
      {
        name: 'Ergonomic Mesh Office Chairs',
        keywords: ['office chair', 'mesh chair', 'ergonomic chair', 'desk chair', 'executive chair']
      },
      {
        name: 'Desk Organizers & Leather Mats',
        keywords: ['desk mat', 'desk pad', 'leather mat', 'desk organizer', 'pen stand']
      },
      {
        name: 'Precision Coffee Gear',
        keywords: ['coffee', 'pour over', 'coffee maker', 'french press', 'coffee dripper', 'coffee grinder']
      },
      {
        name: 'Luxury Bedding & French Linen',
        keywords: ['bedding', 'linen sheets', 'duvet', 'pillowcase', 'bed sheets']
      },
      {
        name: 'Scented Candles & Aromatherapy',
        keywords: ['scented candle', 'candle', 'candles', 'aromatherapy', 'incense']
      },
      {
        name: 'Ambient Table Lamps & Architectural Lighting',
        keywords: ['table lamp', 'desk lamp', 'ambient light', 'floor lamp']
      },
      {
        name: 'Minimalist Silent Wall Clocks',
        keywords: ['wall clock', 'clock', 'desk clock']
      },
      {
        name: 'Artisan Ceramic Drinkware',
        keywords: ['mug', 'ceramic mug', 'tumbler', 'cup', 'drinkware', 'ceramics']
      }
    ]
  },
  {
    category: 'Beauty & Grooming',
    synonyms: [
      'beauty & grooming', 'beauty and grooming', 'beauty', 'grooming', 'skincare', 'skin care',
      'cosmetics', 'personal care', 'dermatology', 'face care', 'hair care', 'perfumery'
    ],
    subcategories: [
      {
        name: 'Hydrating & Brightening Serums',
        keywords: ['serum', 'serums', 'hyaluronic', 'vitamin c', 'niacinamide', 'face serum']
      },
      {
        name: 'SPF 50+ Sunscreens & Shields',
        keywords: ['sunscreen', 'sun screen', 'sunblock', 'spf', 'spf 50', 'mineral sunscreen']
      },
      {
        name: 'Luxury Eau de Parfum & Colognes',
        keywords: ['perfume', 'perfumes', 'cologne', 'colognes', 'eau de parfum', 'fragrance', 'scent']
      },
      {
        name: 'Restorative Night Creams & Ceramides',
        keywords: ['night cream', 'moisturizer', 'ceramide', 'barrier cream', 'face cream']
      },
      {
        name: 'Gentle Botanical Foaming Cleansers',
        keywords: ['cleanser', 'face wash', 'foaming cleanser', 'cleansing gel']
      },
      {
        name: 'Beard Care & Precision Shaving Kits',
        keywords: ['beard oil', 'shaving kit', 'razor', 'shaving brush', 'beard wash']
      },
      {
        name: 'Hair Styling Clays & Scalp Treatments',
        keywords: ['hair clay', 'pomade', 'scalp serum', 'hair wax']
      }
    ]
  },
  {
    category: 'Gaming',
    synonyms: [
      'gaming', 'gamer', 'games', 'esports', 'esport', 'battlestation', 'pc gaming', 'console'
    ],
    subcategories: [
      {
        name: 'Ultra-Light Wireless Gaming Mice',
        keywords: ['gaming mouse', 'gaming mice', 'wireless mouse', 'ultralight mouse', 'esports mouse']
      },
      {
        name: 'Custom Mechanical RGB Keyboards',
        keywords: ['gaming keyboard', 'mechanical keyboard', 'rgb keyboard', 'custom keyboard', 'keycaps']
      },
      {
        name: 'Pro Esports Headsets',
        keywords: ['gaming headset', 'esports headset', 'gaming headphones', 'spatial audio headset']
      },
      {
        name: 'Ergonomic Gaming Chairs',
        keywords: ['gaming chair', 'racing chair', 'ergonomic gaming']
      },
      {
        name: 'XXL Precision Desk Mats',
        keywords: ['gaming desk mat', 'mousepad', 'xxl mousepad', 'desk pad gaming']
      },
      {
        name: 'Studio Streaming Microphones & Arms',
        keywords: ['streaming mic', 'streaming microphone', 'usb microphone', 'boom arm', 'podcast mic']
      },
      {
        name: 'Controller Docks & Stands',
        keywords: ['controller dock', 'controller stand', 'headphone stand', 'charging dock']
      }
    ]
  },
  {
    category: 'Lifestyle',
    synonyms: [
      'lifestyle', 'watch', 'watches', 'horology', 'timepiece', 'timepieces', 'analog watch',
      'edc', 'everyday carry', 'daily essentials'
    ],
    subcategories: [
      {
        name: 'Minimalist Analog Watches',
        keywords: ['watch', 'watches', 'minimal watch', 'analog watch', 'automatic watch', 'timepiece', 'chronograph', 'sapphire watch']
      },
      {
        name: 'Vacuum Insulated Water Bottles',
        keywords: ['water bottle', 'insulated flask', 'thermos', 'vacuum bottle', 'hydro flask']
      },
      {
        name: 'Leather Bound Notebooks & Pens',
        keywords: ['notebook', 'journal', 'leather journal', 'fountain pen', 'rollerball pen']
      },
      {
        name: 'Everyday Carry Multi-Tools',
        keywords: ['multi-tool', 'multitool', 'pocket knife', 'edc tool', 'keychain tool']
      },
      {
        name: 'Scented Room Diffusers',
        keywords: ['diffuser', 'reed diffuser', 'room fragrance', 'essential oil diffuser']
      },
      {
        name: 'Sustainable Canvas Totes',
        keywords: ['tote bag', 'canvas tote', 'shopping tote', 'eco tote']
      }
    ]
  }
];

export class TaxonomyNormalizer {
  private categoryLookup = new Map<string, ProductCategory>();
  private synonymReverseMap = new Map<ProductCategory, Set<string>>();

  constructor() {
    this.buildLookupIndices();
  }

  private buildLookupIndices() {
    for (const entry of TAXONOMY_REGISTRY) {
      const canonical = entry.category;

      // 1. Direct canonical name
      this.categoryLookup.set(canonical.toLowerCase(), canonical);

      // 2. Register synonyms
      const synSet = new Set<string>();
      synSet.add(canonical.toLowerCase());

      for (const syn of entry.synonyms) {
        const normSyn = syn.toLowerCase().trim();
        this.categoryLookup.set(normSyn, canonical);
        synSet.add(normSyn);
      }

      // 3. Register subcategories and keywords
      for (const sub of entry.subcategories) {
        const subName = sub.name.toLowerCase().trim();
        if (!this.categoryLookup.has(subName)) {
          this.categoryLookup.set(subName, canonical);
        }
        synSet.add(subName);

        for (const kw of sub.keywords) {
          const normKw = kw.toLowerCase().trim();
          if (!this.categoryLookup.has(normKw)) {
            this.categoryLookup.set(normKw, canonical);
          }
          synSet.add(normKw);
        }
      }

      this.synonymReverseMap.set(canonical, synSet);
    }

    // Additional cross-category term mappings
    this.categoryLookup.set('shoes', 'Footwear');
    this.categoryLookup.set('shoe', 'Footwear');
    this.categoryLookup.set('sneakers', 'Footwear');
    this.categoryLookup.set('sneaker', 'Footwear');
    this.categoryLookup.set('boots', 'Footwear');
    this.categoryLookup.set('boot', 'Footwear');
    this.categoryLookup.set('watches', 'Lifestyle');
    this.categoryLookup.set('watch', 'Lifestyle');
    this.categoryLookup.set('smartwatch', 'Electronics');
    this.categoryLookup.set('smart watch', 'Electronics');
    this.categoryLookup.set('smartwatches', 'Electronics');
    this.categoryLookup.set('luggage', 'Travel & Outdoor');
    this.categoryLookup.set('backpack', 'Bags & Accessories');
    this.categoryLookup.set('backpacks', 'Bags & Accessories');
    this.categoryLookup.set('bag', 'Bags & Accessories');
    this.categoryLookup.set('bags', 'Bags & Accessories');
    this.categoryLookup.set('jacket', 'Fashion');
    this.categoryLookup.set('jackets', 'Fashion');
    this.categoryLookup.set('fitness', 'Sports & Fitness');
    this.categoryLookup.set('gym', 'Sports & Fitness');
    this.categoryLookup.set('skincare', 'Beauty & Grooming');
    this.categoryLookup.set('skin care', 'Beauty & Grooming');
    this.categoryLookup.set('headphones', 'Electronics');
    this.categoryLookup.set('laptop', 'Electronics');
    this.categoryLookup.set('laptops', 'Electronics');
  }

  /**
   * Normalizes any input category string or synonym to canonical ProductCategory.
   */
  normalize(input?: string | null): ProductCategory | null {
    return this.normalizeCategory(input);
  }

  normalizeCategory(input?: string | null): ProductCategory | null {
    if (!input || typeof input !== 'string') return null;
    const clean = input.trim().toLowerCase();
    if (!clean) return null;

    // Direct index match
    if (this.categoryLookup.has(clean)) {
      return this.categoryLookup.get(clean)!;
    }

    // Singular / plural fallback (e.g. 'watches' -> 'watch')
    if (clean.endsWith('s')) {
      const singular = clean.slice(0, -1);
      if (this.categoryLookup.has(singular)) {
        return this.categoryLookup.get(singular)!;
      }
    }
    if (clean.endsWith('es')) {
      const singular = clean.slice(0, -2);
      if (this.categoryLookup.has(singular)) {
        return this.categoryLookup.get(singular)!;
      }
    }

    // Substring contains check
    for (const [key, canonical] of this.categoryLookup.entries()) {
      if (clean.includes(key) || key.includes(clean)) {
        return canonical;
      }
    }

    return null;
  }

  /**
   * Infers or normalizes subcategory and associated canonical category from text.
   */
  normalizeSubcategory(
    input?: string | null,
    parentCategory?: string | null
  ): { canonicalCategory: ProductCategory | null; canonicalSubcategory: string | null } {
    if (!input || typeof input !== 'string') {
      const cat = this.normalizeCategory(parentCategory);
      return { canonicalCategory: cat, canonicalSubcategory: null };
    }

    const clean = input.trim().toLowerCase();

    // Check specific subcategory definitions across all or filtered by parent
    const targetEntries = parentCategory
      ? TAXONOMY_REGISTRY.filter(e => e.category.toLowerCase() === parentCategory.toLowerCase())
      : TAXONOMY_REGISTRY;

    for (const entry of targetEntries) {
      for (const sub of entry.subcategories) {
        if (sub.name.toLowerCase() === clean || sub.name.toLowerCase().includes(clean)) {
          return { canonicalCategory: entry.category, canonicalSubcategory: sub.name };
        }
        for (const kw of sub.keywords) {
          if (clean.includes(kw) || kw.includes(clean)) {
            return { canonicalCategory: entry.category, canonicalSubcategory: sub.name };
          }
        }
      }
    }

    const normCat = this.normalizeCategory(parentCategory);
    return { canonicalCategory: normCat, canonicalSubcategory: null };
  }

  /**
   * Normalizes a structured ShoppingIntent in place:
   * - Canonicalizes category and subcategory
   * - Enforces price ceiling fallback without artificial clamping
   */
  normalizeIntent(intent: ShoppingIntent): ShoppingIntent {
    let normalizedCategory: string | null = null;

    if (intent.category) {
      normalizedCategory = this.normalizeCategory(intent.category) || intent.category;
    } else if (intent.rawQuery) {
      normalizedCategory = this.inferCategoryFromQuery(intent.rawQuery);
    }

    // Subcategory normalization
    let normalizedSubcategory = intent.subcategory;
    if (intent.subcategory || intent.rawQuery) {
      const subRes = this.normalizeSubcategory(intent.subcategory || intent.rawQuery, normalizedCategory);
      if (subRes.canonicalSubcategory) {
        normalizedSubcategory = subRes.canonicalSubcategory;
      }
      if (!normalizedCategory && subRes.canonicalCategory) {
        normalizedCategory = subRes.canonicalCategory;
      }
    }

    // Price bounds normalization:
    // If minPrice is set and maxPrice is not, do NOT artificially set maxPrice to 25k.
    const minPrice = intent.minPrice !== null && intent.minPrice !== undefined ? Math.max(0, intent.minPrice) : null;
    let maxPrice = intent.maxPrice !== null && intent.maxPrice !== undefined ? intent.maxPrice : null;

    // If maxPrice was set to something less than minPrice due to parser error, fix it
    if (minPrice !== null && maxPrice !== null && maxPrice < minPrice) {
      maxPrice = null;
    }

    return {
      ...intent,
      category: normalizedCategory,
      subcategory: normalizedSubcategory,
      minPrice,
      maxPrice
    };
  }

  /**
   * Fast heuristic category inference from a free-form query string.
   */
  inferCategoryFromQuery(query: string): ProductCategory | null {
    const raw = query.toLowerCase().trim();
    if (!raw) return null;

    // Check high-priority exact keyword matches
    if (/\b(?:shoe|shoes|sneaker|sneakers|boots|boot|loafer|loafers|derby|derbies|sandals)\b/i.test(raw)) {
      return 'Footwear';
    }
    if (/\b(?:smartwatch|smart watch|headphones|headphone|earbuds|earbud|audio|speakers|laptop|camera)\b/i.test(raw)) {
      return 'Electronics';
    }
    if (/\b(?:watch|watches|timepiece|flask|bottle|notebook|journal|diffuser|multi-tool)\b/i.test(raw)) {
      return 'Lifestyle';
    }
    if (/\b(?:backpack|backpacks|luggage|suitcase|duffel|wallet|sunglasses|belt|tote)\b/i.test(raw)) {
      return 'Bags & Accessories';
    }
    if (/\b(?:jacket|jackets|blazer|blazers|suit|suits|dress|dresses|shirt|shirts|sweater|hoodie|kurta)\b/i.test(raw)) {
      return 'Fashion';
    }
    if (/\b(?:monsoon|waterproof jacket|rain jacket|raincoat|trekking|hiking|down parka|umbrella)\b/i.test(raw)) {
      return 'Travel & Outdoor';
    }
    if (/\b(?:gym|workout|fitness|yoga|activewear|compression tights|shaker)\b/i.test(raw)) {
      return 'Sports & Fitness';
    }
    if (/\b(?:office chair|desk mat|coffee|bedding|candles|table lamp|wall clock)\b/i.test(raw)) {
      return 'Home';
    }
    if (/\b(?:serum|sunscreen|spf|perfume|cologne|cleanser|moisturizer|skincare)\b/i.test(raw)) {
      return 'Beauty & Grooming';
    }
    if (/\b(?:gaming|esports|gaming mouse|gaming keyboard|gaming headset|gaming chair)\b/i.test(raw)) {
      return 'Gaming';
    }

    return this.normalizeCategory(raw);
  }

  getCanonicalCategories(): ProductCategory[] {
    return [...CANONICAL_CATEGORIES];
  }

  isCanonicalCategory(cat?: string | null): boolean {
    if (!cat) return false;
    return CANONICAL_CATEGORIES.includes(cat as ProductCategory);
  }

  getCategorySynonyms(cat: ProductCategory): string[] {
    const syns = this.synonymReverseMap.get(cat);
    return syns ? Array.from(syns) : [];
  }
}

export const taxonomyNormalizer = new TaxonomyNormalizer();
