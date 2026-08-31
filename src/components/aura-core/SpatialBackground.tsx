import React from 'react';

export const SpatialBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Deep Black / Obsidian Base */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Luxury Perspective 3D Grid Showroom Floor */}
      <div className="spatial-grid-floor opacity-80" />

      {/* Top Subtle Champagne Gold Atmospheric Bloom */}
      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-b from-[#D6B36A]/12 via-[#E7CB8A]/6 to-transparent rounded-full blur-[140px] pointer-events-none" />

      {/* Center Soft Ivory & Gold Light Source */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(244,223,166,0.12)_0%,rgba(214,179,106,0.06)_40%,transparent_70%)] blur-[90px] pointer-events-none animate-pulse-glow" />

      {/* Bottom Architectural Horizon Light */}
      <div className="absolute -bottom-[10%] left-1/2 -translate-x-1/2 w-[1200px] h-[350px] bg-gradient-to-t from-[#D6B36A]/10 via-[#9D8148]/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Architectural Curved Lines */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gold-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F4DFA6" stopOpacity="0" />
            <stop offset="50%" stopColor="#D6B36A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#9D8148" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="50%" cy="35%" rx="48%" ry="22%" fill="none" stroke="url(#gold-line-grad)" strokeWidth="0.75" />
        <ellipse cx="50%" cy="35%" rx="62%" ry="28%" fill="none" stroke="url(#gold-line-grad)" strokeWidth="0.5" strokeDasharray="6 8" />
      </svg>

      {/* Floating Gold Dust Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#D6B36A_1px,transparent_1px)] [background-size:48px_48px] opacity-[0.06]" />

      {/* Cinematic Showroom Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,#050505_90%)] opacity-95" />
    </div>
  );
};
