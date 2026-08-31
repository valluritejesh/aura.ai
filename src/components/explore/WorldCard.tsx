import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export interface ThematicWorld {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  query: string;
  category: string;
  itemCount: number;
  badge: string;
  accent: 'cyan' | 'gold' | 'energy' | 'purple';
}

interface WorldCardProps {
  world: ThematicWorld;
  index: number;
  onEnterWorld: (world: ThematicWorld) => void;
}

export const WorldCard: React.FC<WorldCardProps> = ({
  world,
  index,
  onEnterWorld
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onEnterWorld(world)}
      className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#D6B36A]/20 hover:border-[#D6B36A]/70 cursor-pointer transition-all duration-500 bg-[#0B0B0D] shadow-luxury-card hover:shadow-glow-gold"
    >
      {/* Background World Image with Parallax Scale */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={world.image}
          alt={world.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-[0.7] group-hover:brightness-[0.88]"
        />
        {/* Ambient Dark Obsidian Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#0B0B0D]/50 to-transparent" />
      </div>

      {/* Top Tag & Item Count HUD */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <span className="px-3 py-1 rounded-full bg-[#050505]/85 backdrop-blur-md border border-[#D6B36A]/30 text-[10px] font-mono font-bold text-[#F7F4EE] uppercase tracking-wider">
          {world.badge}
        </span>

        <span className="px-2.5 py-0.5 rounded-full bg-[#D6B36A]/15 border border-[#D6B36A]/40 text-[10px] font-mono text-[#F4DFA6] font-bold">
          {world.itemCount}+ PIECES
        </span>
      </div>

      {/* Bottom Content & Holographic Reveal */}
      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 flex flex-col justify-end text-left">
        <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D6B36A] mb-1">
          {world.tagline}
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold text-[#F7F4EE] font-display tracking-tight mb-2 group-hover:text-[#F4DFA6] transition-colors">
          {world.name}
        </h3>
        <p className="text-xs text-[#C8C2B5] line-clamp-2 leading-relaxed mb-4">
          {world.description}
        </p>

        {/* Enter World Button */}
        <div className="flex items-center justify-between pt-3 border-t border-[#D6B36A]/15">
          <span className="text-[11px] font-mono text-[#9D8148] group-hover:text-[#F7F4EE] transition-colors truncate max-w-[200px]">
            "{world.query}"
          </span>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#F4DFA6] group-hover:translate-x-1 transition-transform">
            <span>EXPLORE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
