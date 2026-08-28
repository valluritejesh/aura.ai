import React from 'react';
import { Sparkles, ShieldCheck, Truck, RefreshCw, Zap, Award, ArrowUpRight } from 'lucide-react';
import { useAI } from '../../context/AIContext';

export const Footer: React.FC = () => {
  const { setIsAssistantOpen } = useAI();

  return (
    <footer className="w-full bg-[#070A0F] border-t border-slate-800/80 text-slate-400 mt-20">
      {/* AI Trust & Confidence Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800/60">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100 font-display">Intent Understanding</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Deconstructs natural language queries into exact occasion, weather, budget, and sizing attributes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100 font-display">Multi-Factor Ranking</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Evaluates aesthetic drape, hydrostatic waterproofing, and real-time inventory availability.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100 font-display">Express Pan-India Delivery</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Complimentary climate-controlled dispatch with 48-hour delivery across metro hubs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100 font-display">100% Verified Fit & Return</h4>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                14-day zero-friction doorstep trial and concierge exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold font-display text-white">
                AURA<span className="text-indigo-400">.ai</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm mb-6">
              Next-generation autonomous shopping platform combining deep semantic search, deterministic attribute validation, and transparent multi-factor AI ranking.
            </p>
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/30 text-indigo-200 text-xs font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              Launch Assistant Panel
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4 font-display">
              Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#featured" className="hover:text-white transition-colors">Coastal & Resort Wear</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">HydroShield Outerwear</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">Normandy Pure Linen</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">Waterproof Footwear</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">Horology & Titanium</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4 font-display">
              AI Intelligence
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#pipeline" className="hover:text-white transition-colors">Intent Extraction Architecture</a></li>
              <li><a href="#pipeline" className="hover:text-white transition-colors">Multi-Factor Scoring Matrix</a></li>
              <li><a href="#pipeline" className="hover:text-white transition-colors">Deterministic Stock Guard</a></li>
              <li><a href="#pipeline" className="hover:text-white transition-colors">Real-time Weather Matching</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-4 font-display">
              Concierge
            </h5>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Private Virtual Styling</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bespoke Alterations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporate Gifting</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Support: concierge@aura.luxury</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 AURA Intelligent Commerce Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">Phase 1 Frontend Architecture</span>
            <span>•</span>
            <span className="text-emerald-400 font-medium">Deterministic Guard Active</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
