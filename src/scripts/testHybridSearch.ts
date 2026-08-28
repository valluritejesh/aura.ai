import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';

const testScenarios = [
  {
    id: 'A',
    query: 'something elegant for a dinner date',
    expectation: 'Should conceptually retrieve silk kurtas, tailored blazers, evening gowns without requiring exact word "elegant"'
  },
  {
    id: 'B',
    query: 'comfortable shoes for walking around a new city',
    expectation: 'Should match cushioned sneakers, driving loafers, daily walking shoes'
  },
  {
    id: 'C',
    query: 'premium watch for a formal event',
    expectation: 'Should match luxury sapphire dress / dive automatics under Watches'
  },
  {
    id: 'D',
    query: 'lightweight clothes for hot weather',
    expectation: 'Should match French linen shirts, lightweight blazers, breathable garments'
  },
  {
    id: 'E',
    query: 'rugged gear for an outdoor adventure',
    expectation: 'Should match waxed canvas bags, hiking boots, modular backpacks'
  },
  {
    id: 'F',
    query: 'blue waterproof shoes under ₹8000',
    expectation: 'Hard constraints: Category=Shoes, Waterproof=true, Color=blue, Price<=8000'
  },
  {
    id: 'G',
    query: 'black Nike shoes size 9',
    expectation: 'Hard constraints: Category=Shoes, Color=black, Size=9'
  }
];

async function runHybridTests() {
  console.log('================================================================');
  console.log('PHASE 4: HYBRID SEMANTIC PRODUCT DISCOVERY ENGINE TEST SUITE');
  console.log('================================================================\n');

  // Pre-index catalog
  await hybridSearchEngine.ensureCatalogIndexed();

  for (const test of testScenarios) {
    console.log(`[TEST ${test.id}] Query: "${test.query}"`);
    console.log(`  Goal: ${test.expectation}`);

    // 1. Extract Intent
    const { intent } = await shoppingIntentService.understandIntent(test.query);

    // 2. Convert to Hard Filters
    const hardCriteria = IntentToProductFilter.convert(intent);

    // 3. Two-stage Hybrid Search
    const results = await hybridSearchEngine.search(test.query, {
      intent,
      hardFilterCriteria: hardCriteria
    });

    console.log(`  Intent Category: ${intent.category || 'null'}, Requirements: ${JSON.stringify(intent.requirements)}`);
    console.log(`  Candidates Found: ${results.length} pieces`);

    if (results.length > 0) {
      console.log('  Top 3 Ranked Hybrid Matches:');
      results.slice(0, 3).forEach((r, idx) => {
        console.log(
          `    ${idx + 1}. [${r.product.productId}] "${r.product.name}" (${r.product.brand})` +
          `\n       HybridScore: ${(r.hybridScore * 100).toFixed(0)}% (Semantic: ${(r.semanticScore * 100).toFixed(0)}%, Keyword: ${(r.keywordScore * 100).toFixed(0)}%, Structured: ${(r.structuredMatchScore * 100).toFixed(0)}%)` +
          `\n       Price: ₹${r.product.price} | Stock: ${r.product.stockStatus}` +
          `\n       Match Reasons: ${JSON.stringify(r.matchReasons)}`
        );
      });
    } else {
      console.log('  No candidates met all hard constraints.');
    }

    console.log('----------------------------------------------------------------\n');
  }

  console.log('All Hybrid Semantic Discovery tests completed successfully!');
}

runHybridTests().catch(console.error);
