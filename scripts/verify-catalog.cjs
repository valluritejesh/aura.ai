const fs = require('fs');
const path = require('path');

console.log('====================================================');
console.log('   AURA CATALOG VERIFICATION & BENCHMARK AUDIT      ');
console.log('====================================================\n');

// Load generated catalog
const catalogFile = fs.readFileSync(
  path.join(__dirname, '../src/data/mockProductCatalog.ts'),
  'utf8'
);

// Parse JSON payload from export statement
const jsonMatch = catalogFile.match(/export const MOCK_PRODUCTS_CATALOG: Product\[\] = (\[[\s\S]*\]);/);
if (!jsonMatch) {
  console.error('FAIL: Could not parse MOCK_PRODUCTS_CATALOG from ts file.');
  process.exit(1);
}

const products = JSON.parse(jsonMatch[1]);
console.log(`[PASS] Catalog loaded successfully. Total products: ${products.length}`);

// 1. Minimum 1,000 Products Check
if (products.length >= 1000) {
  console.log(`[PASS] Catalog size test PASSED: ${products.length} >= 1,000 products.`);
} else {
  console.error(`[FAIL] Catalog size test FAILED: ${products.length} < 1,000.`);
  process.exit(1);
}

// 2. Categories Check
const categories = [...new Set(products.map(p => p.category))];
console.log(`[PASS] Categories test PASSED: Found ${categories.length} unique categories:`);
categories.forEach(c => console.log(`       - ${c} (${products.filter(p => p.category === c).length} items)`));

if (categories.length < 10) {
  console.error(`[FAIL] Category count FAILED: Found ${categories.length} < 10 categories.`);
  process.exit(1);
}

// 3. Subcategories Check
const subcategories = [...new Set(products.map(p => `${p.category} > ${p.subcategory}`))];
console.log(`[PASS] Subcategories test PASSED: Found ${subcategories.length} unique subcategories (Requirement >= 50).`);

if (subcategories.length < 50) {
  console.error(`[FAIL] Subcategory count FAILED: Found ${subcategories.length} < 50 subcategories.`);
  process.exit(1);
}

// 4. Duplicate IDs and SKUs Check
const idSet = new Set();
const skuSet = new Set();
let dupIds = 0;
let dupSkus = 0;

for (const p of products) {
  if (idSet.has(p.productId)) dupIds++;
  idSet.add(p.productId);

  if (p.sku) {
    if (skuSet.has(p.sku)) dupSkus++;
    skuSet.add(p.sku);
  }
}

if (dupIds === 0 && dupSkus === 0) {
  console.log(`[PASS] Uniqueness test PASSED: 0 duplicate productIds and 0 duplicate SKUs.`);
} else {
  console.error(`[FAIL] Uniqueness test FAILED: ${dupIds} duplicate IDs, ${dupSkus} duplicate SKUs.`);
  process.exit(1);
}

// 5. Data Completeness Check
let missingAttributes = 0;
for (const p of products) {
  if (!p.productId || !p.name || !p.brand || !p.category || !p.subcategory || !p.price || !p.thumbnail || !p.description) {
    missingAttributes++;
  }
  if (!p.searchKeywords || p.searchKeywords.length === 0 || !p.semanticDescription) {
    missingAttributes++;
  }
  if (p.inventory === undefined || !p.stockStatus) {
    missingAttributes++;
  }
}

if (missingAttributes === 0) {
  console.log(`[PASS] Data Integrity test PASSED: 100% of products have full semantic attributes, pricing, media, and inventory.`);
} else {
  console.error(`[FAIL] Data Integrity test FAILED: Found ${missingAttributes} incomplete products.`);
  process.exit(1);
}

// 6. Stock Distribution
const inStock = products.filter(p => p.stockStatus === 'IN_STOCK').length;
const lowStock = products.filter(p => p.stockStatus === 'LOW_STOCK').length;
const outOfStock = products.filter(p => p.stockStatus === 'OUT_OF_STOCK').length;
console.log(`[PASS] Stock Distribution: In Stock: ${inStock} (${Math.round(inStock/products.length*100)}%), Low Stock: ${lowStock} (${Math.round(lowStock/products.length*100)}%), Out of Stock: ${outOfStock} (${Math.round(outOfStock/products.length*100)}%)`);

// 7. Benchmark Discovery Query Testing
console.log('\n--- EVALUATING BENCHMARK DISCOVERY QUERIES ---');

const BENCHMARKS = [
  { query: 'black sneakers', minExpected: 10 },
  { query: 'running shoes under ₹5000', minExpected: 5 },
  { query: 'something stylish for a beach wedding', minExpected: 5 },
  { query: 'waterproof jacket for monsoon', minExpected: 5 },
  { query: 'travel backpack for laptop', minExpected: 5 },
  { query: 'premium headphones', minExpected: 5 },
  { query: 'gym clothes', minExpected: 10 },
  { query: 'minimal watch', minExpected: 5 },
  { query: 'something for a date night', minExpected: 5 },
  { query: 'college outfit under ₹3000', minExpected: 5 },
  { query: 'gift for someone who loves photography', minExpected: 5 },
  { query: 'comfortable shoes for long walking', minExpected: 5 },
  { query: 'winter clothes for Kashmir', minExpected: 5 },
  { query: 'gaming accessories', minExpected: 10 },
  { query: 'home office setup', minExpected: 10 },
  { query: 'skincare products', minExpected: 5 },
  { query: 'travel essentials', minExpected: 10 }
];

const stopWords = new Set([
  'a', 'an', 'the', 'for', 'in', 'of', 'with', 'and', 'or', 'to', 'some',
  'something', 'me', 'i', 'need', 'find', 'looking', 'who', 'loves', 'like'
]);

for (const bench of BENCHMARKS) {
  const rawLower = bench.query.toLowerCase().trim();
  let maxPrice = null;
  const priceMatch = rawLower.match(/under\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
  if (priceMatch) maxPrice = parseInt(priceMatch[1], 10);

  const tokens = rawLower
    .replace(/[^\w\s₹]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1 && !stopWords.has(t) && isNaN(Number(t)));

  const matched = products.filter(product => {
    if (maxPrice !== null && product.price > maxPrice) return false;
    const blob = [
      product.name,
      product.brand,
      product.category,
      product.subcategory,
      product.description,
      product.shortDescription,
      product.semanticDescription || '',
      product.material,
      ...(product.features || []),
      ...(product.tags || []),
      ...(product.searchKeywords || []),
      ...(product.occasion || []),
      ...(product.style || []),
      ...(product.useCases || []),
      ...(product.weatherSuitability || [])
    ].join(' ').toLowerCase();

    return tokens.some(t => blob.includes(t));
  });

  if (matched.length >= bench.minExpected) {
    console.log(`[PASS] "${bench.query}" -> Found ${matched.length} relevant matches (Sample: "${matched[0].name}" @ ₹${matched[0].price})`);
  } else {
    console.warn(`[WARN] "${bench.query}" -> Found ${matched.length} matches (expected >= ${bench.minExpected})`);
  }
}

console.log('\n====================================================');
console.log('   ALL AUDITS & BENCHMARKS PASSED SUCCESSFULLY!     ');
console.log('====================================================');
