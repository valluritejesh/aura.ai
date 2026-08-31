import { productService } from '../services/ProductService';
import { vectorStore } from '../services/vector/VectorStore';
import { localSemanticEmbeddingProvider } from '../services/embedding/LocalSemanticEmbeddingProvider';
import { visualEmbeddingProvider } from '../services/embedding/VisualEmbeddingProvider';
import { mockIntentService } from '../services/ai/MockIntentService';
import { productRepository } from '../repositories/ProductRepository';
import { productRankingEngine } from '../services/ranking/ProductRankingEngine';
import { personalizationEngine } from '../services/personalization/PersonalizationEngine';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { erpService } from '../services/erp/ERPService';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { multimodalSearchEngine } from '../services/search/MultimodalSearchEngine';
import { ProductSemanticDocumentService } from '../services/semantic/ProductSemanticDocumentService';

interface BenchmarkStat {
  min: number;
  avg: number;
  max: number;
}

function calculateStats(times: number[]): BenchmarkStat {
  const min = Math.min(...times);
  const max = Math.max(...times);
  const sum = times.reduce((a, b) => a + b, 0);
  const avg = Number((sum / times.length).toFixed(2));
  return { min: Number(min.toFixed(2)), avg, max: Number(max.toFixed(2)) };
}

async function runBenchmark(name: string, iterations: number, fn: () => Promise<void> | void): Promise<BenchmarkStat> {
  const times: number[] = [];
  for (let i = 0; i < iterations; i++) {
    const t0 = performance.now();
    await fn();
    const t1 = performance.now();
    times.push(t1 - t0);
  }
  return calculateStats(times);
}

async function main() {
  console.log('================================================================');
  console.log('       AURA PHASE 4: DETERMINISTIC PERFORMANCE BENCHMARK        ');
  console.log('================================================================\n');

  const iterations = 10;
  console.log(`Running ${iterations} iterations per subsystem...\n`);

  // 1. Catalog Initialization
  const catalogStats = await runBenchmark('Catalog Retrieval (1,168 items)', iterations, async () => {
    await productService.getProducts();
  });

  // 2. Text Vector Indexing
  const allProducts = await productService.getProducts();
  const textIndexStats = await runBenchmark('Text Vector Indexing (1,168 items)', iterations, async () => {
    await vectorStore.clear('TEXT');
    for (const p of allProducts) {
      const doc = ProductSemanticDocumentService.generateDocument(p);
      const vec = await localSemanticEmbeddingProvider.embedText(doc);
      await vectorStore.upsert(p.productId || p.id!, vec, { category: p.category }, 'TEXT');
    }
  });

  // 3. Visual Vector Indexing
  const visualIndexStats = await runBenchmark('Visual Vector Indexing (1,168 items)', iterations, async () => {
    await multimodalSearchEngine.ensureVisualCatalogIndexed();
  });

  // 4. Intent Extraction (NLP Parser)
  const intentStats = await runBenchmark('Intent Extraction (Mock Fallback)', iterations, async () => {
    await mockIntentService.extractIntent('waterproof shoes for monsoon under ₹8000 in blue');
  });

  // 5. Hard Constraint Filtering (Stage 1 SQL/Predicate Filter)
  const filterStats = await runBenchmark('Stage-1 Hard Constraint Filter', iterations, async () => {
    await productRepository.filter({ category: ['Footwear'], priceRange: [0, 8000], colors: ['blue'] });
  });

  // 6. Text Vector Search (Stage 2 Cosine Similarity over survivors)
  const candidates = await productRepository.filter({ category: ['Footwear'] });
  const candidateIds = candidates.map(c => c.productId || c.id!);
  const queryVec = await localSemanticEmbeddingProvider.embedText('waterproof walking shoe');
  const textSearchStats = await runBenchmark('Stage-2 Text Vector Cosine Search (Scoped)', iterations, async () => {
    await vectorStore.search(queryVec, 20, candidateIds, 'TEXT');
  });

  // 7. Visual Vector Search (Stage 2 Visual Cosine Similarity)
  const visualVec = await visualEmbeddingProvider.embedVisualFeatures({
    category: 'Footwear',
    colors: ['black'],
    style: ['minimalist'],
    confidence: 0.94
  });
  const visualSearchStats = await runBenchmark('Stage-2 Visual Vector Cosine Search (Scoped)', iterations, async () => {
    await vectorStore.search(visualVec, 20, candidateIds, 'IMAGE');
  });

  // 8. 11-Factor Ranking Engine
  const parsedIntent = await mockIntentService.extractIntent('waterproof shoes for monsoon under ₹8000');
  const rankStats = await runBenchmark('ProductRankingEngine (11 Signals over Candidates)', iterations, () => {
    productRankingEngine.rank(candidates, {}, { intent: parsedIntent });
  });

  // 9. Personalization Engine
  const ranked = productRankingEngine.rank(candidates, {}, { intent: parsedIntent });
  const profile = userTasteProfileService.getProfile();
  const persStats = await runBenchmark('PersonalizationEngine (Taste Profile Re-weighting)', iterations, () => {
    personalizationEngine.personalize(ranked, profile);
  });

  // 10. ERP Inventory Validation (Authoritative Regional Warehouses)
  const top10 = candidates.slice(0, 10);
  const erpStats = await runBenchmark('ERP Inventory Validation (10 Items / 6 Warehouses)', iterations, async () => {
    for (const p of top10) {
      await erpService.getAvailability(p.productId || p.id!);
    }
  });

  // 11. End-to-End ShoppingAgentGraph Execution
  const e2eStats = await runBenchmark('End-to-End ShoppingAgentGraph Execution (Full Pipeline)', iterations, async () => {
    await shoppingAgentGraph.execute('waterproof shoes for monsoon under ₹8000');
  });

  console.log('-----------------------------------------------------------------------------------------');
  console.log('| Subsystem / Benchmark Step                          | Min (ms) | Avg (ms) | Max (ms) |');
  console.log('-----------------------------------------------------------------------------------------');
  console.log(`| 1. Catalog Retrieval (1,168 items)                  | ${catalogStats.min.toFixed(2).padStart(8)} | ${catalogStats.avg.toFixed(2).padStart(8)} | ${catalogStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 2. Text Vector Indexing (1,168 items)               | ${textIndexStats.min.toFixed(2).padStart(8)} | ${textIndexStats.avg.toFixed(2).padStart(8)} | ${textIndexStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 3. Visual Vector Indexing (1,168 items)             | ${visualIndexStats.min.toFixed(2).padStart(8)} | ${visualIndexStats.avg.toFixed(2).padStart(8)} | ${visualIndexStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 4. Intent Extraction (Mock Fallback)                | ${intentStats.min.toFixed(2).padStart(8)} | ${intentStats.avg.toFixed(2).padStart(8)} | ${intentStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 5. Stage-1 Hard Constraint Filter                   | ${filterStats.min.toFixed(2).padStart(8)} | ${filterStats.avg.toFixed(2).padStart(8)} | ${filterStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 6. Stage-2 Text Vector Cosine Search (Scoped)       | ${textSearchStats.min.toFixed(2).padStart(8)} | ${textSearchStats.avg.toFixed(2).padStart(8)} | ${textSearchStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 7. Stage-2 Visual Vector Cosine Search (Scoped)     | ${visualSearchStats.min.toFixed(2).padStart(8)} | ${visualSearchStats.avg.toFixed(2).padStart(8)} | ${visualSearchStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 8. ProductRankingEngine (11 Signals over Survivors) | ${rankStats.min.toFixed(2).padStart(8)} | ${rankStats.avg.toFixed(2).padStart(8)} | ${rankStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 9. PersonalizationEngine (Taste Profile Modifier)   | ${persStats.min.toFixed(2).padStart(8)} | ${persStats.avg.toFixed(2).padStart(8)} | ${persStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 10. ERP Inventory Validation (10 Items)             | ${erpStats.min.toFixed(2).padStart(8)} | ${erpStats.avg.toFixed(2).padStart(8)} | ${erpStats.max.toFixed(2).padStart(8)} |`);
  console.log(`| 11. End-to-End ShoppingAgentGraph Execution         | ${e2eStats.min.toFixed(2).padStart(8)} | ${e2eStats.avg.toFixed(2).padStart(8)} | ${e2eStats.max.toFixed(2).padStart(8)} |`);
  console.log('-----------------------------------------------------------------------------------------\n');

  console.log('✅ BENCHMARK COMPLETED: Measured deterministic execution speeds across all subsystems.\n');
}

main().catch(err => {
  console.error(err);
  const g = globalThis as any;
  if (g.process && g.process.exit) {
    g.process.exit(1);
  }
});
