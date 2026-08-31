import React from 'react';
import { Sparkles, X, DollarSign, CloudRain, Briefcase, Palette, Tag, Camera, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { VisualProductFeatures } from '../../types/multimodal';

export interface IntentNode {
  id: string;
  type: 'category' | 'style' | 'weather' | 'budget' | 'occasion' | 'spec';
  label: string;
  value: string;
}

interface IntentVisualizerProps {
  query: string;
  nodes?: IntentNode[];
  onRemoveNode?: (nodeId: string) => void;
  visualFeatures?: VisualProductFeatures | null;
  onRemoveVisualConstraint?: (field: 'category' | 'color' | 'style', value?: string) => void;
  className?: string;
}

export const IntentVisualizer: React.FC<IntentVisualizerProps> = ({
  query,
  nodes,
  onRemoveNode,
  visualFeatures,
  onRemoveVisualConstraint,
  className = ''
}) => {
  const synthesizedNodes: IntentNode[] = nodes || (() => {
    if (!query || query.trim() === '') return [];
    const list: IntentNode[] = [];
    const qLower = query.toLowerCase();

    // Budget extraction
    const priceMatch = qLower.match(/under\s*(?:₹|rs\.?|inr)?\s*(\d+)/i) || qLower.match(/(?:below|less than)\s*(?:₹|rs\.?|inr)?\s*(\d+)/i);
    if (priceMatch) {
      list.push({
        id: 'budget-node',
        type: 'budget',
        label: 'BUDGET',
        value: `≤ ₹${parseInt(priceMatch[1], 10).toLocaleString('en-IN')}`
      });
    }

    // Weather extraction
    if (qLower.includes('waterproof') || qLower.includes('rain') || qLower.includes('monsoon') || qLower.includes('storm')) {
      list.push({
        id: 'weather-node',
        type: 'weather',
        label: 'WEATHER',
        value: 'Waterproof / Monsoon'
      });
    } else if (qLower.includes('winter') || qLower.includes('kashmir') || qLower.includes('cold') || qLower.includes('snow')) {
      list.push({
        id: 'weather-node',
        type: 'weather',
        label: 'CLIMATE',
        value: 'Alpine Winter Thermal'
      });
    }

    // Occasion extraction
    if (qLower.includes('wedding') || qLower.includes('beach wedding')) {
      list.push({
        id: 'occasion-node',
        type: 'occasion',
        label: 'OCCASION',
        value: 'Destination Wedding'
      });
    } else if (qLower.includes('date night') || qLower.includes('romantic') || qLower.includes('evening')) {
      list.push({
        id: 'occasion-node',
        type: 'occasion',
        label: 'OCCASION',
        value: 'Evening / Date Night'
      });
    } else if (qLower.includes('gym') || qLower.includes('running') || qLower.includes('workout') || qLower.includes('fitness')) {
      list.push({
        id: 'occasion-node',
        type: 'occasion',
        label: 'USE CASE',
        value: 'High Performance & Gym'
      });
    } else if (qLower.includes('travel') || qLower.includes('trip') || qLower.includes('airport')) {
      list.push({
        id: 'occasion-node',
        type: 'occasion',
        label: 'USE CASE',
        value: 'Transit & Travel'
      });
    } else if (qLower.includes('office') || qLower.includes('work') || qLower.includes('home office')) {
      list.push({
        id: 'occasion-node',
        type: 'occasion',
        label: 'ENVIRONMENT',
        value: 'Executive Ergonomic'
      });
    }

    // Style extraction
    if (qLower.includes('minimal') || qLower.includes('clean') || qLower.includes('understated')) {
      list.push({
        id: 'style-node',
        type: 'style',
        label: 'STYLE',
        value: 'Bauhaus Minimalist'
      });
    } else if (qLower.includes('stylish') || qLower.includes('luxury') || qLower.includes('designer')) {
      list.push({
        id: 'style-node',
        type: 'style',
        label: 'STYLE',
        value: 'Curated Luxury'
      });
    } else if (qLower.includes('college') || qLower.includes('streetwear') || qLower.includes('oversized')) {
      list.push({
        id: 'style-node',
        type: 'style',
        label: 'STYLE',
        value: 'High-Street Silhouette'
      });
    }

    // Category / Domain node
    if (qLower.includes('shoe') || qLower.includes('sneaker') || qLower.includes('derby') || qLower.includes('loafer')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Footwear' });
    } else if (qLower.includes('jacket') || qLower.includes('blazer') || qLower.includes('suit') || qLower.includes('dress') || qLower.includes('shirt') || qLower.includes('outfit')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Fashion & Tailoring' });
    } else if (qLower.includes('backpack') || qLower.includes('bag') || qLower.includes('luggage') || qLower.includes('wallet')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Bags & Accessories' });
    } else if (qLower.includes('headphone') || qLower.includes('audio') || qLower.includes('speaker') || qLower.includes('earbud') || qLower.includes('photography')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Audio & Precision Tech' });
    } else if (qLower.includes('watch') || qLower.includes('timepiece')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Horology & Timepieces' });
    } else if (qLower.includes('gaming') || qLower.includes('keyboard') || qLower.includes('mouse')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Gaming & Battlestation' });
    } else if (qLower.includes('skin') || qLower.includes('serum') || qLower.includes('fragrance') || qLower.includes('cologne')) {
      list.push({ id: 'cat-node', type: 'category', label: 'DOMAIN', value: 'Beauty & Fragrance' });
    }

    return list;
  })();

  if (synthesizedNodes.length === 0 && !visualFeatures) return null;

  return (
    <div className={`space-y-3.5 ${className}`}>
      {/* 1. Visual Signals HUD in Luxury Glass */}
      {visualFeatures && (
        <div className="space-y-2 p-3.5 rounded-2xl bg-[#0B0B0D]/95 border border-[#D6B36A]/30 shadow-sm">
          <div className="flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-[#F4DFA6] font-bold text-[10px] uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5 text-[#D6B36A] animate-pulse" />
              <span>Extracted Multimodal Signals:</span>
            </div>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#D6B36A]/10 text-[#F4DFA6] border border-[#D6B36A]/30 font-bold">
              {Math.round((visualFeatures.confidence || 0.94) * 100)}% Visual Match
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {/* Category Signal */}
            {visualFeatures.category && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111113] border border-[#D6B36A]/35 text-[#F4DFA6] text-[11px] font-mono shadow-sm">
                <Tag className="w-3 h-3 text-[#D6B36A]" />
                <span className="text-[#9D8148] uppercase text-[9px] font-bold">CATEGORY:</span>
                <span className="font-bold text-[#F7F4EE]">{visualFeatures.category}</span>
                {onRemoveVisualConstraint && (
                  <button
                    type="button"
                    onClick={() => onRemoveVisualConstraint('category')}
                    className="hover:bg-white/10 p-0.5 rounded-full text-[#9D8148] hover:text-[#F7F4EE] transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            )}

            {/* Color Signals */}
            {visualFeatures.colors?.map((col, idx) => (
              <div
                key={`vcol-${idx}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111113] border border-[#D6B36A]/35 text-[#E7CB8A] text-[11px] font-mono shadow-sm"
              >
                <Palette className="w-3 h-3 text-[#D6B36A]" />
                <span className="text-[#9D8148] uppercase text-[9px] font-bold">COLOR:</span>
                <span className="font-bold text-[#F7F4EE] uppercase">{col}</span>
                {onRemoveVisualConstraint && (
                  <button
                    type="button"
                    onClick={() => onRemoveVisualConstraint('color', col)}
                    className="hover:bg-white/10 p-0.5 rounded-full text-[#9D8148] hover:text-[#F7F4EE] transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}

            {/* Style Signals */}
            {visualFeatures.style?.map((st, idx) => (
              <div
                key={`vst-${idx}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111113] border border-[#D6B36A]/35 text-[#E7CB8A] text-[11px] font-mono shadow-sm"
              >
                <Sparkles className="w-3 h-3 text-[#D6B36A]" />
                <span className="text-[#9D8148] uppercase text-[9px] font-bold">STYLE:</span>
                <span className="font-bold text-[#F7F4EE] uppercase">{st}</span>
                {onRemoveVisualConstraint && (
                  <button
                    type="button"
                    onClick={() => onRemoveVisualConstraint('style', st)}
                    className="hover:bg-white/10 p-0.5 rounded-full text-[#9D8148] hover:text-[#F7F4EE] transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}

            {/* Silhouette */}
            {visualFeatures.silhouette?.map((sil, idx) => (
              <div
                key={`vsil-${idx}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111113] border border-[#D6B36A]/20 text-[#C8C2B5] text-[11px] font-mono shadow-sm"
              >
                <Layers className="w-3 h-3 text-[#9D8148]" />
                <span className="text-[#9D8148] uppercase text-[9px] font-bold">SILHOUETTE:</span>
                <span className="font-bold text-[#F7F4EE] uppercase">{sil}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Text Intent Graph Constellation */}
      {synthesizedNodes.length > 0 && (
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#9D8148] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D6B36A] animate-pulse" />
            <span className="uppercase tracking-widest text-[10px] font-bold text-[#E7CB8A]">
              AURA Neural Intent Graph:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AnimatePresence>
              {synthesizedNodes.map((node, i) => (
                <motion.div
                  key={node.id || `${node.type}-${i}`}
                  initial={{ opacity: 0, scale: 0.8, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -8 }}
                  transition={{ duration: 0.25, delay: i * 0.05 }}
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-[#0B0B0D]/90 border border-[#D6B36A]/25 backdrop-blur-xl shadow-sm hover:border-[#D6B36A]/50 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#9D8148]">
                      {node.label}:
                    </span>
                    <span className="text-xs font-semibold text-[#F7F4EE]">
                      {node.value}
                    </span>
                  </div>

                  {onRemoveNode && (
                    <button
                      onClick={() => onRemoveNode(node.id)}
                      className="hover:bg-white/10 p-0.5 rounded-full text-[#9D8148] hover:text-[#F7F4EE] transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
};
