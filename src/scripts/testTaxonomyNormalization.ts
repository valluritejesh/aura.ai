import { taxonomyNormalizer, CANONICAL_CATEGORIES, CATALOG_PRICE_CEILING } from '../services/taxonomy/TaxonomyNormalizer';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';
import { productRepository } from '../repositories/ProductRepository';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runTaxonomyTests() {
  console.log('================================================================');
  console.log('AURA TAXONOMY NORMALIZATION & PRICE BOUNDS VERIFICATION SUITE');
  console.log('================================================================\n');

  // -------------------------------------------------------------
  // TEST 1: Direct Taxonomy Normalization Unit Tests
  // -------------------------------------------------------------
  console.log('[TEST 1] Direct Taxonomy Normalizer Unit Tests');
  {
    // Footwear synonyms
    assert(taxonomyNormalizer.normalizeCategory('shoes') === 'Footwear', 'shoes -> Footwear');
    assert(taxonomyNormalizer.normalizeCategory('shoe') === 'Footwear', 'shoe -> Footwear');
    assert(taxonomyNormalizer.normalizeCategory('sneakers') === 'Footwear', 'sneakers -> Footwear');
    assert(taxonomyNormalizer.normalizeCategory('boots') === 'Footwear', 'boots -> Footwear');
    assert(taxonomyNormalizer.normalizeCategory('derbies') === 'Footwear', 'derbies -> Footwear');
    assert(taxonomyNormalizer.normalizeCategory('loafers') === 'Footwear', 'loafers -> Footwear');

    // Bags & Accessories synonyms
    assert(taxonomyNormalizer.normalizeCategory('backpack') === 'Bags & Accessories', 'backpack -> Bags & Accessories');
    assert(taxonomyNormalizer.normalizeCategory('backpacks') === 'Bags & Accessories', 'backpacks -> Bags & Accessories');
    assert(taxonomyNormalizer.normalizeCategory('bags') === 'Bags & Accessories', 'bags -> Bags & Accessories');
    assert(taxonomyNormalizer.normalizeCategory('wallet') === 'Bags & Accessories', 'wallet -> Bags & Accessories');
    assert(taxonomyNormalizer.normalizeCategory('sunglasses') === 'Bags & Accessories', 'sunglasses -> Bags & Accessories');

    // Lifestyle & Watches synonyms
    assert(taxonomyNormalizer.normalizeCategory('watch') === 'Lifestyle', 'watch -> Lifestyle');
    assert(taxonomyNormalizer.normalizeCategory('watches') === 'Lifestyle', 'watches -> Lifestyle');
    assert(taxonomyNormalizer.normalizeCategory('timepiece') === 'Lifestyle', 'timepiece -> Lifestyle');

    // Fashion synonyms
    assert(taxonomyNormalizer.normalizeCategory('jacket') === 'Fashion', 'jacket -> Fashion');
    assert(taxonomyNormalizer.normalizeCategory('jackets') === 'Fashion', 'jackets -> Fashion');
    assert(taxonomyNormalizer.normalizeCategory('suit') === 'Fashion', 'suit -> Fashion');
    assert(taxonomyNormalizer.normalizeCategory('blazer') === 'Fashion', 'blazer -> Fashion');
    assert(taxonomyNormalizer.normalizeCategory('hoodie') === 'Fashion', 'hoodie -> Fashion');

    // Electronics synonyms
    assert(taxonomyNormalizer.normalizeCategory('headphones') === 'Electronics', 'headphones -> Electronics');
    assert(taxonomyNormalizer.normalizeCategory('laptop') === 'Electronics', 'laptop -> Electronics');
    assert(taxonomyNormalizer.normalizeCategory('earbuds') === 'Electronics', 'earbuds -> Electronics');

    // Travel & Outdoor
    assert(taxonomyNormalizer.normalizeCategory('monsoon') === 'Travel & Outdoor', 'monsoon -> Travel & Outdoor');
    assert(taxonomyNormalizer.normalizeCategory('luggage') === 'Travel & Outdoor', 'luggage -> Travel & Outdoor');

    // Sports & Fitness
    assert(taxonomyNormalizer.normalizeCategory('gym') === 'Sports & Fitness', 'gym -> Sports & Fitness');
    assert(taxonomyNormalizer.normalizeCategory('yoga') === 'Sports & Fitness', 'yoga -> Sports & Fitness');

    // Beauty & Grooming
    assert(taxonomyNormalizer.normalizeCategory('skincare') === 'Beauty & Grooming', 'skincare -> Beauty & Grooming');
    assert(taxonomyNormalizer.normalizeCategory('serum') === 'Beauty & Grooming', 'serum -> Beauty & Grooming');

    // Gaming
    assert(taxonomyNormalizer.normalizeCategory('gaming') === 'Gaming', 'gaming -> Gaming');
    assert(taxonomyNormalizer.normalizeCategory('esports') === 'Gaming', 'esports -> Gaming');

    // Home
    assert(taxonomyNormalizer.normalizeCategory('office chair') === 'Home', 'office chair -> Home');
    assert(taxonomyNormalizer.normalizeCategory('coffee') === 'Home', 'coffee -> Home');

    console.log('  ✅ TEST 1 PASSED: All 10 canonical categories and synonym mappings verified.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: "blue waterproof shoes under ₹8000"
  // -------------------------------------------------------------
  console.log('[TEST 2] "blue waterproof shoes under ₹8000"');
  {
    const query = 'blue waterproof shoes under ₹8000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);

    assert(state.intent?.category === 'Footwear', 'Category must be normalized to Footwear');
    assert(state.validInventoryProducts.length > 0, 'Must return at least 1 product');
    state.validInventoryProducts.forEach(p => {
      assert(p.category === 'Footwear', `Must be Footwear: ${p.category}`);
      assert(p.price <= 8000, `Must be <= 8000: ${p.price}`);
    });

    console.log('  ✅ TEST 2 PASSED: Category normalized to Footwear and results returned.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: "running shoes under ₹5000"
  // -------------------------------------------------------------
  console.log('[TEST 3] "running shoes under ₹5000"');
  {
    const query = 'running shoes under ₹5000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);

    assert(state.intent?.category === 'Footwear', 'Category must be normalized to Footwear');
    assert(state.validInventoryProducts.length > 0, 'Must return at least 1 product');
    state.validInventoryProducts.forEach(p => {
      assert(p.category === 'Footwear', `Must be Footwear: ${p.category}`);
      assert(p.price <= 5000, `Must be <= 5000: ${p.price}`);
    });

    console.log('  ✅ TEST 3 PASSED: Running shoes correctly identified as Footwear with budget check.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: "travel backpack under ₹10000"
  // -------------------------------------------------------------
  console.log('[TEST 4] "travel backpack under ₹10000"');
  {
    const query = 'travel backpack under ₹10000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);

    assert(state.intent?.category === 'Bags & Accessories', 'Category must be normalized to Bags & Accessories');
    assert(state.validInventoryProducts.length > 0, 'Must return at least 1 product');
    state.validInventoryProducts.forEach(p => {
      assert(p.category === 'Bags & Accessories', `Must be Bags & Accessories: ${p.category}`);
      assert(p.price <= 10000, `Must be <= 10000: ${p.price}`);
    });

    console.log('  ✅ TEST 4 PASSED: Travel backpack correctly identified as Bags & Accessories.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: Price Ceiling Fix: "smart watch above ₹50000"
  // -------------------------------------------------------------
  console.log('[TEST 5] Price Ceiling Fix: "smart watch above ₹50000"');
  {
    const query = 'smart watch above ₹50000';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Extracted minPrice: ${state.intent?.minPrice}`);
    console.log(`  Extracted maxPrice: ${state.intent?.maxPrice}`);
    console.log(`  Hard Criteria Price Range: ${JSON.stringify(state.hardFilterCriteria?.priceRange)}`);
    console.log(`  Valid Inventory Products: ${state.validInventoryProducts.length}`);

    assert(state.intent?.minPrice === 50000, 'minPrice must be 50000');
    const maxP = state.intent?.maxPrice;
    assert(maxP === null || (maxP !== undefined && maxP >= 50000), 'maxPrice must NOT be capped at 25000');
    if (state.hardFilterCriteria?.priceRange) {
      assert(state.hardFilterCriteria.priceRange[0] === 50000, 'Price range floor must be 50000');
      assert(state.hardFilterCriteria.priceRange[1] === CATALOG_PRICE_CEILING, `Price range ceiling must be ${CATALOG_PRICE_CEILING}`);
    }

    console.log('  ✅ TEST 5 PASSED: "above ₹50000" accurately parsed and not capped at 25k.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: No Artificial Ceiling: "premium laptop"
  // -------------------------------------------------------------
  console.log('[TEST 6] No Artificial Ceiling: "premium laptop"');
  {
    const query = 'premium laptop';
    const result = await shoppingAgentGraph.execute(query);
    const { state } = result;

    console.log(`  Extracted Category: ${state.intent?.category}`);
    console.log(`  Extracted maxPrice: ${state.intent?.maxPrice}`);
    console.log(`  Hard Filter Price Range: ${JSON.stringify(state.hardFilterCriteria?.priceRange)}`);

    assert(state.intent?.category === 'Electronics', 'Category must be Electronics');
    assert(state.intent?.maxPrice === null, 'maxPrice must remain null when not specified');
    if (state.hardFilterCriteria?.priceRange) {
      assert(state.hardFilterCriteria.priceRange[1] === CATALOG_PRICE_CEILING, 'Price range ceiling must equal catalog ceiling');
    }

    console.log('  ✅ TEST 6 PASSED: Premium laptop search preserved catalog ceiling with zero artificial clamping.\n');
  }

  console.log('🎉 ALL TAXONOMY NORMALIZATION & PRICE CEILING TESTS PASSED SUCCESSFULLY!');
}

runTaxonomyTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
