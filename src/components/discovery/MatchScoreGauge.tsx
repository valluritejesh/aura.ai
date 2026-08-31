import React from 'react';
import { Sparkles } from 'lucide-react';

interface MatchScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md';
  className?: string;
}

export const MatchScoreGauge: React.FC<MatchScoreGaugeProps> = ({
  score = 95,
  size = 'md',
  className = ''
}) => {
  const isSm = size === 'sm';
  const radius = isSm ? 14 : 18;
  const stroke = isSm ? 2.5 : 3;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = () => {
    if (score >= 90) return { stroke: '#D6B36A', text: 'text-[#F4DFA6]', bg: 'rgba(214,179,106,0.1)' };
    if (score >= 80) return { stroke: '#E7CB8A', text: 'text-[#E7CB8A]', bg: 'rgba(231,203,138,0.1)' };
    return { stroke: '#9D8148', text: 'text-[#C8C2B5]', bg: 'rgba(157,129,72,0.1)' };
  };

  const style = getScoreColor();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#D6B36A]/25 backdrop-blur-xl bg-[#0B0B0D]/90 shadow-hud-card font-mono ${className}`}
    >
      <div className="relative flex items-center justify-center">
        <svg
          height={radius * 2}
          width={radius * 2}
          className="transform -rotate-90"
        >
          <circle
            stroke="rgba(214, 179, 106, 0.15)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          <circle
            stroke={style.stroke}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
      </div>

      <div className="flex flex-col text-left leading-none">
        <span className={`text-[11px] font-black ${style.text}`}>
          {score}%
        </span>
        <span className="text-[7px] text-[#9D8148] tracking-widest font-extrabold uppercase mt-0.5">
          MATCH
        </span>
      </div>
    </div>
  );
};
