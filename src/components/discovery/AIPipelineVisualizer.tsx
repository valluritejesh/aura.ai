import React from 'react';
import { Sparkles, Cpu, Filter, PackageCheck, Layers, BarChart3, ArrowRight, ShieldCheck } from 'lucide-react';

export const AIPipelineVisualizer: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Intent Parsing',
      desc: 'Extracts occasion, waterproof needs, budget limit & sizes',
      icon: Cpu,
      color: 'text-indigo-400',
      border: 'border-indigo-500/30',
      bg: 'bg-indigo-500/10'
    },
    {
      step: '02',
      title: 'Deterministic Guard',
      desc: 'Strictly bounds price ≤ ₹8k and filters unavailable sizes',
      icon: Filter,
      color: 'text-cyan-400',
      border: 'border-cyan-500/30',
      bg: 'bg-cyan-500/10'
    },
    {
      step: '03',
      title: 'Real-Time Inventory',
      desc: 'Validates live warehouse stock per variant before matching',
      icon: PackageCheck,
      color: 'text-emerald-400',
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-500/10'
    },
    {
      step: '04',
      title: 'Multi-Factor Ranking',
      desc: 'Scores products 0-100% on weather, style & occasion suitability',
      icon: BarChart3,
      color: 'text-purple-400',
      border: 'border-purple-500/30',
      bg: 'bg-purple-500/10'
    },
    {
      step: '05',
      title: 'AI Explanation',
      desc: 'Generates transparent rationale explaining why each piece was chosen',
      icon: Sparkles,
      color: 'text-rose-400',
      border: 'border-rose-500/30',
      bg: 'bg-rose-500/10'
    }
  ];

  return (
    <section id="pipeline" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="p-8 sm:p-10 rounded-3xl glass-panel bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-[#0B0F17] border border-slate-800/80 shadow-2xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Transparent AI Discovery Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              How AURA Orchestrates Your Recommendations
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            Deterministic accuracy meets conversational AI. No hallucinations, no out-of-stock suggestions.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100 mb-1.5 font-display">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
