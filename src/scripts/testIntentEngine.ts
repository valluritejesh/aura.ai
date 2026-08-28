import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';
import { productService } from '../services/ProductService';

const testQueries = [
  'waterproof blue shoes under ₹8000',
  'stylish outfit for a beach wedding',
  'lightweight running shoes for travel',
  'black Nike shoes size 9',
  'premium watch under ₹50000',
  'something for a rainy trip',
  'something good'
];

async function runTests() {
  console.log('==================================================');
  console.log('PHASE 3: AI SHOPPING INTENT ENGINE VERIFICATION');
  console.log('==================================================\n');

  for (let i = 0; i < testQueries.length; i++) {
    const q = testQueries[i];
    console.log(`[TEST ${i + 1}] Query: "${q}"`);

    const result = await shoppingIntentService.understandIntent(q);
    const { intent, source, processingTimeMs } = result;

    console.log(`  Source: ${source} (${processingTimeMs}ms)`);
    console.log(`  Confidence: ${(intent.confidence * 100).toFixed(0)}%`);
    console.log(`  Category: ${intent.category || 'null'}, Subcategory: ${intent.subcategory || 'null'}`);
    console.log(`  Requirements: ${JSON.stringify(intent.requirements)}`);
    console.log(`  Occasions: ${JSON.stringify(intent.occasion)}`);
    console.log(`  Colors: ${JSON.stringify(intent.color)}, Sizes: ${JSON.stringify(intent.size)}`);
    console.log(`  Max Price: ${intent.maxPrice !== null ? '₹' + intent.maxPrice : 'null'}`);
    console.log(`  Clarification Needed: ${intent.clarificationNeeded ? 'YES (' + intent.clarificationQuestion + ')' : 'NO'}`);
    console.log(`  Explanation: "${intent.explanation}"`);

    // Convert through adapter to product filters
    const criteria = IntentToProductFilter.convert(intent);
    const matchingProducts = await productService.filterProducts(criteria);

    console.log(`  Matching Catalog Pieces: ${matchingProducts.length} items`);
    if (matchingProducts.length > 0) {
      console.log(`  Top Result: "${matchingProducts[0].name}" (${matchingProducts[0].brand}) - ₹${matchingProducts[0].price}`);
    }

    // Test constraint removal
    if (intent.color && intent.color.length > 0) {
      const updatedIntent = IntentToProductFilter.removeConstraint(intent, 'color', intent.color[0]);
      const updatedCriteria = IntentToProductFilter.convert(updatedIntent);
      const updatedProducts = await productService.filterProducts(updatedCriteria);
      console.log(`  After Removing Color [${intent.color[0]}]: ${updatedProducts.length} items`);
    }

    console.log('--------------------------------------------------\n');
  }

  console.log('All intent engine test scenarios completed successfully!');
}

runTests().catch(console.error);
