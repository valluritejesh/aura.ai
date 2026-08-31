const fs = require('fs');
const path = require('path');

const { CATEGORY_DEFS } = require('./categoryDefs1.cjs');
const { CATEGORY_DEFS_2 } = require('./categoryDefs2.cjs');
const { CATEGORY_DEFS_3 } = require('./categoryDefs3.cjs');
const { CAT_TRAVEL } = require('./cat5_travel.cjs');
const { CAT_SPORTS } = require('./cat6_sports.cjs');
const { CAT_HOME } = require('./cat7_home.cjs');
const { CAT_BEAUTY } = require('./cat8_beauty.cjs');
const { CAT_GAMING } = require('./cat9_gaming.cjs');
const { CAT_LIFESTYLE } = require('./cat10_lifestyle.cjs');

const ALL_CATEGORIES = [
  ...CATEGORY_DEFS,
  ...CATEGORY_DEFS_2,
  ...CATEGORY_DEFS_3,
  CAT_TRAVEL,
  CAT_SPORTS,
  CAT_HOME,
  CAT_BEAUTY,
  CAT_GAMING,
  CAT_LIFESTYLE
];

// Mulberry32 Deterministic PRNG
function createPRNG(seed) {
  let s = seed;
  return function() {
    s |= 0;
    s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const rng = createPRNG(421337);

function randChoice(arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function randFloat(min, max, decimals = 1) {
  const val = min + rng() * (max - min);
  return Number(val.toFixed(decimals));
}

function randSample(arr, n) {
  const copy = [...arr];
  const result = [];
  const count = Math.min(n, copy.length);
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(rng() * copy.length);
    result.push(copy.splice(idx, 1)[0]);
  }
  return result;
}

const EDITIONS = [
  'Pro', 'Elite', 'Signature', 'Heritage', 'Stealth', 'Amalfi', 'Edition II',
  'Monochrome', 'Ultra', 'Core', 'Vanguard', 'Apex', 'Nomad', 'Hydro', 'Studio'
];

const DESCRIPTORS = [
  'Crafted for seamless everyday utility and high-end aesthetic precision.',
  'Engineered with aerospace-grade tolerances and sustainable high-performance materials.',
  'Designed in Stockholm and tailored for uncompromising modern comfort.',
  'Features subtle architectural lines, refined ergonomics, and all-weather resilience.',
  'Combines traditional artisan craftsmanship with cutting-edge technical fabric innovations.',
  'Built to withstand rigorous travel demands while maintaining a polished luxury profile.'
];

let globalProductIndex = 1;
const allProducts = [];

const totalSubcategories = ALL_CATEGORIES.reduce((acc, cat) => acc + cat.subcategories.length, 0);
// Target: ~15-16 products per subcategory => ~1,100 products total
const targetPerSubcat = 16;

console.log(`Generating catalog across ${ALL_CATEGORIES.length} categories and ${totalSubcategories} subcategories (${targetPerSubcat} items/subcat)...`);

for (const cat of ALL_CATEGORIES) {
  for (const subcat of cat.subcategories) {
    const itemsCount = targetPerSubcat;

    for (let i = 0; i < itemsCount; i++) {
      const template = subcat.items[i % subcat.items.length];
      const brand = randChoice(subcat.brands);
      const edition = (i >= subcat.items.length) ? ` ${randChoice(EDITIONS)}` : '';
      const rawName = template.name.replace('{brand}', brand) + edition;

      const codePrefix = subcat.code;
      const padNum = String(globalProductIndex).padStart(4, '0');
      const productId = `${codePrefix}-${padNum}`;
      const sku = `AUR-${codePrefix}-${padNum}`;

      // Realistic Price generation
      const [minPrice, maxPrice] = subcat.priceRange;
      const basePrice = randInt(minPrice, maxPrice);
      const roundedPrice = Math.round(basePrice / 100) * 100 - 1;
      const price = Math.max(minPrice, roundedPrice);

      // Original Price (10% to 35% discount)
      const discountPercent = randChoice([0, 10, 15, 20, 25, 30, 35, 40]);
      const originalPrice = discountPercent > 0
        ? Math.round((price / (1 - discountPercent / 100)) / 100) * 100 - 1
        : price;

      // Realistic Inventory & Stock Status
      // ~78% In Stock, ~14% Low Stock, ~8% Out of Stock
      const stockRoll = rng();
      let stockStatus = 'IN_STOCK';
      let inventory = randInt(12, 120);

      if (stockRoll < 0.08) {
        stockStatus = 'OUT_OF_STOCK';
        inventory = 0;
      } else if (stockRoll < 0.22) {
        stockStatus = 'LOW_STOCK';
        inventory = randInt(1, 5);
      }

      // Ratings & Reviews
      const rating = randFloat(3.9, 4.9, 1);
      const reviewCount = randInt(18, 3200);
      const popularityScore = randInt(55, 99);

      // Colors & Sizes
      const availableColors = randSample(subcat.colors, Math.min(3, subcat.colors.length));
      const colorOptions = availableColors.map(c => ({
        name: c.name,
        hex: c.hex,
        inStock: stockStatus !== 'OUT_OF_STOCK'
      }));

      const availableSizes = subcat.sizes;
      const sizeOptions = availableSizes.map(s => ({
        size: s,
        inStock: stockStatus !== 'OUT_OF_STOCK',
        quantity: stockStatus === 'OUT_OF_STOCK' ? 0 : randInt(2, 25)
      }));

      // Media
      const primaryImage = subcat.images[i % subcat.images.length];
      const secondaryImage = subcat.images[(i + 1) % subcat.images.length];
      const images = [primaryImage, secondaryImage];

      // Material
      const material = randChoice(subcat.materials);

      // Features & Occasions
      const features = randSample(subcat.featuresList, Math.min(4, subcat.featuresList.length));
      const occasions = [...new Set([...subcat.occasions, ...randSample(['daily', 'travel', 'gift', 'weekend'], 1)])];
      const styles = randSample(subcat.styles, Math.min(3, subcat.styles.length));
      const useCases = randSample(subcat.useCases, Math.min(3, subcat.useCases.length));
      const weatherSuitability = subcat.weatherSuitability;
      const season = randChoice(subcat.seasons);
      const gender = randChoice(subcat.genders);

      // Rich Semantic Keywords
      const searchKeywords = [
        ...new Set([
          ...subcat.baseKeywords,
          ...(template.keywords || []),
          brand.toLowerCase(),
          subcat.name.toLowerCase(),
          cat.name.toLowerCase(),
          material.toLowerCase(),
          ...occasions.map(o => o.toLowerCase()),
          ...styles.map(s => s.toLowerCase()),
          ...weatherSuitability.map(w => w.toLowerCase())
        ])
      ];

      // Attributes
      const isWaterproof = subcat.weatherSuitability.includes('Waterproof') || rawName.toLowerCase().includes('waterproof');
      const isWaterResistant = isWaterproof || subcat.weatherSuitability.includes('Water-Resistant');
      const isLightweight = rawName.toLowerCase().includes('light') || material.toLowerCase().includes('feather') || material.toLowerCase().includes('mesh');
      const isBreathable = subcat.weatherSuitability.includes('Breathable') || material.toLowerCase().includes('linen') || material.toLowerCase().includes('mesh');

      const attributes = {
        waterproof: isWaterproof,
        waterResistant: isWaterResistant,
        breathable: isBreathable,
        lightweight: isLightweight,
        weatherRating: isWaterproof ? 'Waterproof' : (isWaterResistant ? 'Water-Resistant' : 'All-Weather'),
        material: material,
        fit: 'Regular Tailored Fit',
        occasion: occasions,
        style: styles,
        ecoFriendly: rng() > 0.4
      };

      const shortDescription = template.desc;
      const detailedDescription = `${template.desc} ${randChoice(DESCRIPTORS)} Features ${features.join(', ')}. Engineered with premium ${material}.`;
      const semanticDescription = `${rawName} by ${brand} in ${cat.name} (${subcat.name}). ${detailedDescription} Best for ${occasions.join(', ')} and ${useCases.join(', ')}. Suitable for ${weatherSuitability.join(', ')} conditions in ${season}.`;

      const createdAt = new Date(Date.now() - randInt(5, 120) * 86400000).toISOString();
      const featured = popularityScore >= 92;
      const trending = popularityScore >= 88;

      allProducts.push({
        productId,
        id: productId,
        sku,
        name: rawName,
        brand,
        category: cat.name,
        subcategory: subcat.name,
        shortDescription,
        description: detailedDescription,
        semanticDescription,
        detailedDescription,
        price,
        originalPrice,
        currency: 'INR',
        discountPercentage: discountPercent,
        discountPercent,
        images,
        thumbnail: primaryImage,
        colors: colorOptions,
        sizes: sizeOptions,
        availableSizes,
        material,
        materials: [material],
        style: styles,
        occasion: occasions,
        occasions: occasions,
        useCases,
        weatherSuitability,
        season,
        features,
        tags: searchKeywords.slice(0, 10),
        searchKeywords,
        gender,
        rating,
        reviewCount,
        inventory,
        stockStatus,
        inventoryCount: inventory,
        inventoryStatus: stockStatus === 'IN_STOCK' ? 'in_stock' : (stockStatus === 'LOW_STOCK' ? 'low_stock' : 'out_of_stock'),
        popularityScore,
        sustainability: {
          ecoFriendly: attributes.ecoFriendly,
          recycledPercentage: attributes.ecoFriendly ? randInt(40, 95) : 0,
          materialsNote: attributes.ecoFriendly ? 'Responsibly sourced & certified OEKO-TEX standard' : 'Conventional high-grade manufacture',
          certifications: attributes.ecoFriendly ? ['Bluesign', 'Fair Trade'] : []
        },
        attributes,
        createdAt,
        featured,
        trending
      });

      globalProductIndex++;
    }
  }
}

console.log(`Generated ${allProducts.length} total products across ${totalSubcategories} subcategories!`);

// Generate categories with dynamic counts
const categoriesOutput = ALL_CATEGORIES.map(c => {
  const count = allProducts.filter(p => p.category === c.name).length;
  const subcategoryNames = c.subcategories.map(sc => sc.name);
  return {
    id: c.id,
    name: c.name,
    tag: c.tag,
    description: c.description,
    image: c.image,
    featured: true,
    productCount: count,
    itemCount: count,
    subcategories: subcategoryNames
  };
});

// Write to mockProductCatalog.ts
const catalogTsContent = `import { Product } from '../types/product';

export const MOCK_PRODUCTS_CATALOG: Product[] = ${JSON.stringify(allProducts, null, 2)};

export default MOCK_PRODUCTS_CATALOG;
`;

fs.writeFileSync(
  path.join(__dirname, '../src/data/mockProductCatalog.ts'),
  catalogTsContent,
  'utf8'
);
console.log('Saved src/data/mockProductCatalog.ts');

// Write to categories.ts
const categoriesTsContent = `import { Category } from '../types/product';

export interface CategoryItem extends Category {
  itemCount: number;
}

export const TRENDING_CATEGORIES: CategoryItem[] = ${JSON.stringify(categoriesOutput, null, 2)};

export default TRENDING_CATEGORIES;
`;

fs.writeFileSync(
  path.join(__dirname, '../src/data/categories.ts'),
  categoriesTsContent,
  'utf8'
);
console.log('Saved src/data/categories.ts');
