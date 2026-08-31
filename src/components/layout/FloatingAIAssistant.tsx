import React, { useState } from 'react';
import { useAI } from '../../context/AIContext';
import { Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingAIAssistant: React.FC = () => {
  const { setIsAssistantOpen } = useAI();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Tooltip on Hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="absolute bottom-full right-0 mb-3 px-4 py-2 rounded-2xl bg-[#0B0B0D]/95 border border-[#D6B36A]/40 text-xs font-bold text-[#F7F4EE] shadow-2xl backdrop-blur-xl whitespace-nowrap pointer-events-none font-mono"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#F4DFA6]" />
              <span>AURA Luxury Concierge</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button with Gold Pulse */}
      <motion.button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsAssistantOpen(true)}
        className="group relative flex items-center gap-3 px-4 py-3.5 rounded-full bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] font-extrabold text-xs shadow-glow-gold border border-white/30 backdrop-blur-xl transition-all duration-300"
      >
        <div className="relative">
          <Sparkles className="w-5 h-5 text-[#050505] animate-spin" style={{ animationDuration: '6s' }} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#F7F4EE] animate-ping" />
        </div>

        <span className="font-mono uppercase tracking-wider max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs">
          AURA Concierge
        </span>
      </motion.button>
    </div>
  );
};
