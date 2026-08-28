import React from 'react';
import { Sparkles, CheckCircle2, Droplets, ShieldCheck, DollarSign, Ruler, Layers, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';

export const AIInsightSection: React.FC = () => {
  const { products, openProductDetail } = useShop();
  const { triggerStarterPrompt } = useAI();

  const topMatch = products[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="p-8 sm:p-12 rounded-3xl glass-panel bg-gradient-to-br from-indigo-950/70 via-slate-900/90 to-slate-950 border border-indigo-500/40 shadow-2xl relative overflow-hidden">
        {/* Glow lights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Insight Explanation */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-semibold border border-cyan-500/40 mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>AI Recommendation Explainability</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-display leading-tight mb-4">
              "Why These Products?" <br />
              <span className="ai-gradient-text">Transparent AI Rationale</span>
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              When you search for <span className="text-cyan-300 font-medium italic">"something waterproof but stylish for a coastal wedding under ₹8,000, blue, size M"</span>, AURA decomposes your intent across 5 deterministic dimensions rather than guessing:
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">1. Hydrophobic Weather Testing</h4>
                  <p className="text-xs text-slate-400">Verifies certified 10,000mm NanoWeave™ waterproofing against ocean spray & tropical drizzle.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">2. Coastal Wedding Dress Code Verification</h4>
                  <p className="text-xs text-slate-400">Matches unstructured breathable linen-silk blazers suitable for seaside pavilions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">3. Strict Budget Guardrail</h4>
                  <p className="text-xs text-slate-400">Guarantees all top picks are priced under your ₹8,000 limit with verified discounts.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => triggerStarterPrompt('Explain the scoring metrics used for coastal wedding blazers.')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600/80 hover:bg-indigo-600 text-white text-xs font-bold transition-all shadow-glow-indigo"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Ask AI For Custom Rationale</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Column: Top Pick Spotlight Card */}
          {topMatch && (
            <div className="lg:col-span-5">
              <div className="p-6 rounded-3xl bg-slate-950/80 border border-indigo-500/40 shadow-2xl relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-400">
                    #1 Top Match Candidate
                  </span>
                  <div className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1.5 shadow-glow-emerald">
                    <Sparkles className="w-3 h-3 text-emerald-300" />
                    <span>{topMatch.aiScore}% Match</span>
                  </div>
                </div>

                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-slate-800">
                  <img
                    src={topMatch.thumbnail}
                    alt={topMatch.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-white truncate font-display">{topMatch.name}</span>
                    <span className="text-xs font-extrabold text-cyan-300">₹{topMatch.price.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <span className="text-xs font-semibold text-slate-300 block">Matched Attributes:</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Occasion: Coastal Wedding</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Weather: Waterproof</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Color: Cerulean Blue</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                      <span>Size: M (In Stock: 8)</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => openProductDetail(topMatch)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-xs shadow-glow-indigo transition-all flex items-center justify-center gap-2"
                >
                  <span>Inspect Top Recommendation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
