import React from 'react';
import { Sparkles, ShieldCheck, Truck, Zap, ArrowUpRight } from 'lucide-react';
import { useAI } from '../../context/AIContext';

export const Footer: React.FC = () => {
  const { setIsAssistantOpen } = useAI();

  return (
    <footer className="w-full bg-[#050505] border-t border-[#D6B36A]/15 text-[#9E988C] mt-20">
      {/* AI Trust & Luxury Confidence Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-[#D6B36A]/12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B0B0D] border border-[#D6B36A]/30 flex items-center justify-center text-[#D6B36A] flex-shrink-0 shadow-sm">
              <Sparkles className="w-6 h-6 text-[#F4DFA6]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#F7F4EE] font-display">Deep Intent Understanding</h4>
              <p className="text-xs text-[#9E988C] mt-1 leading-relaxed">
                Deconstructs natural language into exact occasion, climate, budget, and silhouette attributes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B0B0D] border border-[#D6B36A]/30 flex items-center justify-center text-[#D6B36A] flex-shrink-0 shadow-sm">
              <Zap className="w-6 h-6 text-[#F4DFA6]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#F7F4EE] font-display">Multi-Factor Neural Ranking</h4>
              <p className="text-xs text-[#9E988C] mt-1 leading-relaxed">
                Evaluates aesthetic drape, technical waterproofing, and live regional inventory availability.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B0B0D] border border-[#D6B36A]/30 flex items-center justify-center text-[#D6B36A] flex-shrink-0 shadow-sm">
              <Truck className="w-6 h-6 text-[#F4DFA6]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#F7F4EE] font-display">Express Pan-India Delivery</h4>
              <p className="text-xs text-[#9E988C] mt-1 leading-relaxed">
                Complimentary climate-controlled dispatch with 48-hour delivery across all metro hubs.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0B0B0D] border border-[#D6B36A]/30 flex items-center justify-center text-[#D6B36A] flex-shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-[#F4DFA6]" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#F7F4EE] font-display">100% Guaranteed Authenticity</h4>
              <p className="text-xs text-[#9E988C] mt-1 leading-relaxed">
                14-day zero-friction doorstep trial and private concierge exchanges.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#111113] border border-[#D6B36A]/40 flex items-center justify-center text-[#F4DFA6] shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold font-display tracking-[0.2em] text-[#F7F4EE]">
                AURA<span className="text-[#D6B36A]">.AI</span>
              </span>
            </div>
            <p className="text-xs text-[#9E988C] leading-relaxed max-w-sm mb-6">
              Autonomous luxury discovery platform combining deep semantic search, deterministic attribute validation, and transparent multi-factor AI ranking.
            </p>
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111113] hover:bg-[#151518] border border-[#D6B36A]/30 text-[#F4DFA6] text-xs font-semibold transition-all shadow-sm font-mono"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B36A]" />
              <span>Launch Concierge Panel</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-[#F7F4EE] mb-4 font-mono">
              Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-[#9E988C]">
              <li><a href="#featured" className="hover:text-[#F4DFA6] transition-colors">Coastal & Resort Wear</a></li>
              <li><a href="#featured" className="hover:text-[#F4DFA6] transition-colors">HydroShield Outerwear</a></li>
              <li><a href="#featured" className="hover:text-[#F4DFA6] transition-colors">Normandy Pure Linen</a></li>
              <li><a href="#featured" className="hover:text-[#F4DFA6] transition-colors">Waterproof Footwear</a></li>
              <li><a href="#featured" className="hover:text-[#F4DFA6] transition-colors">Horology & Titanium</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-[#F7F4EE] mb-4 font-mono">
              AI Intelligence
            </h5>
            <ul className="space-y-2.5 text-xs text-[#9E988C]">
              <li><a href="#pipeline" className="hover:text-[#F4DFA6] transition-colors">Intent Extraction Architecture</a></li>
              <li><a href="#pipeline" className="hover:text-[#F4DFA6] transition-colors">Multi-Factor Scoring Matrix</a></li>
              <li><a href="#pipeline" className="hover:text-[#F4DFA6] transition-colors">Deterministic Stock Guard</a></li>
              <li><a href="#pipeline" className="hover:text-[#F4DFA6] transition-colors">Real-time Weather Matching</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-semibold uppercase tracking-wider text-[#F7F4EE] mb-4 font-mono">
              Private Concierge
            </h5>
            <ul className="space-y-2.5 text-xs text-[#9E988C]">
              <li><a href="#" className="hover:text-[#F4DFA6] transition-colors">Private Virtual Styling</a></li>
              <li><a href="#" className="hover:text-[#F4DFA6] transition-colors">Bespoke Alterations</a></li>
              <li><a href="#" className="hover:text-[#F4DFA6] transition-colors">Corporate Gifting</a></li>
              <li><a href="#" className="hover:text-[#F4DFA6] transition-colors">concierge@aura.luxury</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#D6B36A]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9D8148] font-mono">
          <p>© 2026 AURA Intelligent Commerce Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-[#C8C2B5]">Luxury Futuristic Interface</span>
            <span>&bull;</span>
            <span className="text-emerald-400 font-medium">100% Verified Inventory</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
