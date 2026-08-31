import React from 'react';
import { Sparkles } from 'lucide-react';

interface MatchBadgeProps {
  score?: number;
  reasons?: string[];
  size?: 'sm' | 'md';
  className?: string;
}

export const MatchBadge: React.FC<MatchBadgeProps> = ({
  score = 95,
  size = 'md',
  className = ''
}) => {
  const getBadgeStyle = (val: number) => {
    if (val >= 90) {
      return 'bg-[#0B0B0D]/90 text-[#F4DFA6] border-[#D6B36A]/40 shadow-glow-gold';
    }
    if (val >= 80) {
      return 'bg-[#0B0B0D]/80 text-[#E7CB8A] border-[#D6B36A]/25';
    }
    return 'bg-[#0B0B0D]/70 text-[#C8C2B5] border-[#D6B36A]/15';
  };

  const isSmall = size === 'sm';

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border backdrop-blur-md font-mono font-semibold transition-all ${
        isSmall ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
      } ${getBadgeStyle(score)} ${className}`}
    >
      <Sparkles className={isSmall ? 'w-2.5 h-2.5 text-[#D6B36A]' : 'w-3 h-3 text-[#D6B36A]'} />
      <span>{score}% Match</span>
    </div>
  );
};
