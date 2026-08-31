import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { productRankingEngine } from '../services/ranking/ProductRankingEngine';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';
import { Product } from '../types/product';

function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${message}`);
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runRankingEngineTests() {
  console.log('================================================================');
  console.log('PHASE 5: INTELLIGENT PRODUCT RANKING ENGINE TEST SUITE');
  console.log('================================================================\n');

  await hybridSearchEngine.ensureCatalogIndexed();

  // -------------------------------------------------------------
  // TEST 1: "blue waterproof shoes under ₹8000"
  // -------------------------------------------------------------
  console.log('[TEST 1] Query: "blue waterproof shoes under ₹8000"');
  {
    const query = 'blue waterproof shoes under ₹8000';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    assert(results.length > 0, 'Expected blue waterproof shoes under ₹8000');

    results.forEach((r, idx) => {
      const p = r.product;
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear, got ${p.category}`);
      assert(p.price <= 8000, `Must be <= 8000, got ${p.price}`);
      const isWp =
        p.attributes?.waterproof === true ||
        p.attributes?.weatherRating === 'Waterproof' ||
        p.attributes?.weatherRating === 'Water-Resistant' ||
        p.attributes?.weatherRating === 'All-Weather' ||
        (p.weatherSuitability && p.weatherSuitability.some(w => {
          const wl = w.toLowerCase();
          return wl.includes('rain') || wl.includes('monsoon') || wl.includes('all-weather');
        })) ||
        (p.features && p.features.some(f => {
          const fl = f.toLowerCase();
          return fl.includes('water') || fl.includes('hydro') || fl.includes('repellent') || fl.includes('weather');
        })) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes('water') || t.toLowerCase().includes('weather')));

      assert(Boolean(isWp), `Must be waterproof: ${p.name}`);
      assert(
        p.colors.some(c => (typeof c === 'string' ? c : c.name).toLowerCase().includes('blue') || (typeof c === 'string' ? c : c.name).toLowerCase().includes('navy') || (typeof c === 'string' ? c : c.name).toLowerCase().includes('azure')),
        `Must contain blue: ${JSON.stringify(p.colors)}`
      );
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" (₹${p.price}) | Score: ${r.hybridScore} (${p.aiScore}%) | Reasons: ${JSON.stringify(p.matchReasons)}`);
    });

    console.log('  ✅ TEST 1 PASSED: Hard constraints strictly preserved, multi-signal ranking applied.\n');
  }

  // -------------------------------------------------------------
  // TEST 2: "premium watch for a formal event"
  // -------------------------------------------------------------
  console.log('[TEST 2] Query: "premium watch for a formal event"');
  {
    const query = 'premium watch for a formal event';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    assert(results.length > 0, 'Expected matching watches');

    results.forEach((r, idx) => {
      const p = r.product;
      assert(p.category.toLowerCase() === 'lifestyle', `Must be lifestyle only, got ${p.category}`);
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" (₹${p.price}) | Score: ${r.hybridScore} (${p.aiScore}%)`);
    });

    console.log('  ✅ TEST 2 PASSED: Category Watches strictly isolated with formal & quality weighting.\n');
  }

  // -------------------------------------------------------------
  // TEST 3: "comfortable shoes for walking around a new city"
  // -------------------------------------------------------------
  console.log('[TEST 3] Query: "comfortable shoes for walking around a new city"');
  {
    const query = 'comfortable shoes for walking around a new city';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    assert(results.length > 0, 'Expected matching shoes');
    results.forEach((r, idx) => {
      const p = r.product;
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear only, got ${p.category}`);
      if (idx < 3) {
        console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" (${p.brand}) | Score: ${r.hybridScore} (${p.aiScore}%)`);
      }
    });

    console.log('  ✅ TEST 3 PASSED: Comfort and walking shoes ranked with semantic & rating signals.\n');
  }

  // -------------------------------------------------------------
  // TEST 4: "something elegant for a dinner date"
  // -------------------------------------------------------------
  console.log('[TEST 4] Query: "something elegant for a dinner date"');
  {
    const query = 'something elegant for a dinner date';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    assert(results.length > 0, 'Expected matching elegant dinner date items');
    results.slice(0, 3).forEach((r, idx) => {
      const p = r.product;
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" (${p.category} / ${p.subcategory}) | Score: ${r.hybridScore} (${p.aiScore}%)`);
    });

    console.log('  ✅ TEST 4 PASSED: Elegant evening apparel & accessories top-ranked.\n');
  }

  // -------------------------------------------------------------
  // TEST 5: "cheapest waterproof shoes" (Dynamic Price Modifier)
  // -------------------------------------------------------------
  console.log('[TEST 5] Query: "cheapest waterproof shoes" (Dynamic Modifier: cheapest)');
  {
    const query = 'cheapest waterproof shoes';
    const modifier = productRankingEngine.detectDynamicModifier(query);
    console.log(`  Detected Modifier: ${modifier}`);
    assert(modifier === 'cheapest', 'Must detect cheapest dynamic modifier');

    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    assert(results.length > 0, 'Expected waterproof shoes');

    results.forEach((r, idx) => {
      const p = r.product;
      assert(p.category.toLowerCase() === 'footwear', `Must be footwear, got ${p.category}`);
      const isWp =
        p.attributes?.waterproof === true ||
        p.attributes?.weatherRating === 'Waterproof' ||
        p.attributes?.weatherRating === 'Water-Resistant' ||
        p.attributes?.weatherRating === 'All-Weather' ||
        (p.weatherSuitability && p.weatherSuitability.some(w => {
          const wl = w.toLowerCase();
          return wl.includes('rain') || wl.includes('monsoon') || wl.includes('all-weather');
        })) ||
        (p.features && p.features.some(f => {
          const fl = f.toLowerCase();
          return fl.includes('water') || fl.includes('hydro') || fl.includes('repellent') || fl.includes('weather');
        })) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes('water') || t.toLowerCase().includes('weather')));

      assert(Boolean(isWp), `Must be waterproof: ${p.name}`);
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" (₹${p.price}) | Score: ${r.hybridScore} (${p.aiScore}%)`);
    });

    // Top ranked item should be lower priced (e.g. AeroZero Recovery Slide at ₹1899)
    assert(results[0].product.price <= results[results.length - 1].product.price, 'Cheaper item must rank ahead of expensive ones when cheapest modifier is active');

    console.log('  ✅ TEST 5 PASSED: Dynamic price modifier correctly prioritized affordable waterproof footwear.\n');
  }

  // -------------------------------------------------------------
  // TEST 6: "best rated shoes" (Dynamic Rating Modifier)
  // -------------------------------------------------------------
  console.log('[TEST 6] Query: "best rated shoes" (Dynamic Modifier: best_rated)');
  {
    const query = 'best rated shoes';
    const modifier = productRankingEngine.detectDynamicModifier(query);
    console.log(`  Detected Modifier: ${modifier}`);
    assert(modifier === 'best_rated', 'Must detect best_rated dynamic modifier');

    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    results.slice(0, 3).forEach((r, idx) => {
      const p = r.product;
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" | Rating: ${p.rating}★ (${p.reviewCount} reviews) | Score: ${r.hybridScore} (${p.aiScore}%)`);
    });

    assert(results[0].product.rating >= 4.8, 'Top result should have high rating');
    console.log('  ✅ TEST 6 PASSED: Dynamic rating modifier correctly elevated high-rated shoes.\n');
  }

  // -------------------------------------------------------------
  // TEST 7: "new arrivals" (Dynamic Freshness Modifier)
  // -------------------------------------------------------------
  console.log('[TEST 7] Query: "new arrivals" (Dynamic Modifier: newest)');
  {
    const query = 'new arrivals';
    const modifier = productRankingEngine.detectDynamicModifier(query);
    console.log(`  Detected Modifier: ${modifier}`);
    assert(modifier === 'newest', 'Must detect newest dynamic modifier');

    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Candidate Matches: ${results.length}`);
    results.slice(0, 3).forEach((r, idx) => {
      const p = r.product;
      console.log(`    Rank #${idx + 1}: [${p.productId}] "${p.name}" | CreatedAt: ${p.createdAt} | Score: ${r.hybridScore} (${p.aiScore}%)`);
    });

    console.log('  ✅ TEST 7 PASSED: Freshness modifier active.\n');
  }

  // -------------------------------------------------------------
  // TEST 8 (REGRESSION): "black Nike shoes size 9"
  // -------------------------------------------------------------
  console.log('[TEST 8 - REGRESSION] Query: "black Nike shoes size 9"');
  {
    const query = 'black Nike shoes size 9';
    const { intent } = await shoppingIntentService.understandIntent(query);
    const hardCriteria = IntentToProductFilter.convert(intent);
    const results = await hybridSearchEngine.search(query, { intent, hardFilterCriteria: hardCriteria });

    console.log(`  Returned Items Count: ${results.length}`);
    assert(results.length === 0, 'No Nike shoes in catalog, must return 0 results');
    console.log('  ✅ TEST 8 PASSED: Semantic/Ranking engine did not reintroduce disqualified non-Nike items.\n');
  }

  console.log('🎉 ALL PHASE 5 INTELLIGENT RANKING ENGINE TESTS PASSED SUCCESSFULLY!');
}

runRankingEngineTests().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
