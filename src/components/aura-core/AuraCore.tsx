import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface AuraCoreProps {
  state?: 'idle' | 'typing' | 'searching' | 'matched';
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}

// 18 spherical particles floating in the outer orbital shell
const CORE_PARTICLES = [
  { id: 1, angle: 0, r: 78, size: 2.5, speed: 8, color: '#FFFFFF' },
  { id: 2, angle: 40, r: 84, size: 2, speed: 11, color: '#F4DFA6' },
  { id: 3, angle: 80, r: 74, size: 2.2, speed: 7, color: '#D6B36A' },
  { id: 4, angle: 120, r: 88, size: 3, speed: 13, color: '#FFFDF7' },
  { id: 5, angle: 160, r: 76, size: 2, speed: 9, color: '#E7CB8A' },
  { id: 6, angle: 200, r: 86, size: 2.5, speed: 12, color: '#FFFFFF' },
  { id: 7, angle: 240, r: 80, size: 2, speed: 7.5, color: '#F4DFA6' },
  { id: 8, angle: 280, r: 90, size: 2.8, speed: 14, color: '#D6B36A' },
  { id: 9, angle: 320, r: 75, size: 1.8, speed: 8.5, color: '#FFFDF7' },
  { id: 10, angle: 20, r: 92, size: 2.2, speed: 10.5, color: '#EFE9DD' },
  { id: 11, angle: 100, r: 82, size: 2, speed: 6.8, color: '#F4DFA6' },
  { id: 12, angle: 180, r: 89, size: 2.5, speed: 12.5, color: '#FFFFFF' },
  { id: 13, angle: 260, r: 77, size: 1.8, speed: 9.2, color: '#D6B36A' },
  { id: 14, angle: 340, r: 85, size: 2.4, speed: 11.8, color: '#E7CB8A' }
];

export const AuraCore: React.FC<AuraCoreProps> = ({
  state = 'idle',
  size = 'md',
  interactive = true,
  className = '',
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const isTyping = state === 'typing';
  const isSearching = state === 'searching';
  const isMatched = state === 'matched';

  const sphereSize = {
    sm: 'w-24 h-24',
    md: 'w-44 h-44 sm:w-52 sm:h-52',
    lg: 'w-56 h-56 sm:w-64 sm:h-64'
  }[size];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: x * 10, y: y * 10 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
    >
      {/* 4 Surrounding Spatial AI Capabilities with Multi-Layer Parallax (1–3px) */}
      {size !== 'sm' && (
        <div
          style={{
            transform: `translateX(${mouseOffset.x * 0.25}px) translateY(${mouseOffset.y * 0.25}px)`,
            transition: 'transform 0.2s ease-out'
          }}
          className="absolute inset-0 -inset-x-24 -inset-y-6 pointer-events-none hidden md:block"
        >
          {/* Top-Left: Natural Language */}
          <div className="absolute top-2 left-0 text-left font-mono">
            <div className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A] animate-pulse" />
              <span>NATURAL LANGUAGE</span>
            </div>
            <div className="text-[9px] text-[#C8C2B5]">Understanding</div>
          </div>

          {/* Bottom-Left: Visual Intelligence */}
          <div className="absolute bottom-6 left-0 text-left font-mono">
            <div className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
              <span>VISUAL INTELLIGENCE</span>
            </div>
            <div className="text-[9px] text-[#C8C2B5]">Image & Design</div>
          </div>

          {/* Top-Right: Context Aware */}
          <div className="absolute top-2 right-0 text-right font-mono">
            <div className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider flex items-center justify-end gap-1.5">
              <span>CONTEXT AWARE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A] animate-pulse" />
            </div>
            <div className="text-[9px] text-[#C8C2B5]">Personalized</div>
          </div>

          {/* Bottom-Right: Real-Time Data */}
          <div className="absolute bottom-6 right-0 text-right font-mono">
            <div className="text-[10px] font-bold text-[#F4DFA6] uppercase tracking-wider flex items-center justify-end gap-1.5">
              <span>REAL-TIME DATA</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
            </div>
            <div className="text-[9px] text-[#C8C2B5]">Live Inventory</div>
          </div>
        </div>
      )}

      {/* Main Interactive True Spherical Intelligence Visualization */}
      <motion.div
        onClick={interactive ? onClick : undefined}
        animate={
          isHovered
            ? {
                scale: 1.05,
                rotate: [-2, 2, -1, 1, 0],
                transition: {
                  rotate: { duration: 0.5, ease: 'easeInOut' },
                  scale: { duration: 0.25, ease: 'easeOut' }
                }
              }
            : { scale: 1, rotate: 0, transition: { duration: 0.4, ease: 'easeInOut' } }
        }
        className={`relative flex items-center justify-center ${sphereSize} ${
          interactive ? 'cursor-pointer group' : ''
        }`}
      >
        {/* Layer 1: Volumetric Radial Ambient Gold Energy Field (2–3px offset) */}
        <motion.div
          style={{
            transform: `translateX(${mouseOffset.x * 0.3}px) translateY(${mouseOffset.y * 0.3}px)`
          }}
          animate={{
            scale: isHovered
              ? 1.28
              : isSearching
              ? [1, 1.35, 1.1]
              : isTyping
              ? [1, 1.18, 1]
              : [1, 1.08, 1],
            opacity: isHovered
              ? 0.95
              : isSearching
              ? [0.75, 1, 0.75]
              : [0.45, 0.65, 0.45]
          }}
          transition={{ duration: isSearching ? 1.2 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute inset-0 rounded-full blur-2xl pointer-events-none ${
            isMatched
              ? 'bg-gradient-to-tr from-[#D6B36A]/55 via-[#F4DFA6]/45 to-[#9D8148]/35'
              : isSearching
              ? 'bg-gradient-to-tr from-[#F4DFA6]/70 via-[#D6B36A]/60 to-[#E7CB8A]/50'
              : 'bg-gradient-to-tr from-[#D6B36A]/35 via-[#F4DFA6]/25 to-[#EFE9DD]/20'
          }`}
        />

        {/* Layer 2: Gold Energy Pulse Wave on Hover */}
        {isHovered && (
          <motion.div
            initial={{ scale: 0.75, opacity: 0.95 }}
            animate={{ scale: 1.65, opacity: 0 }}
            transition={{ duration: 0.85, repeat: Infinity, ease: 'easeOut' }}
            className="absolute inset-0 rounded-full border-2 border-[#F4DFA6]/70 shadow-[0_0_25px_rgba(244,223,166,0.6)] pointer-events-none"
          />
        )}

        {/* Layer 3: Floating Particle Shell (6–10px depth parallax) */}
        <div
          style={{
            transform: `translateX(${mouseOffset.x * 0.8}px) translateY(${mouseOffset.y * 0.8}px)`,
            transition: 'transform 0.15s ease-out'
          }}
          className="absolute inset-0 pointer-events-none flex items-center justify-center"
        >
          {CORE_PARTICLES.map(p => {
            const currentSpeed = isSearching ? p.speed * 0.4 : isHovered ? p.speed * 0.6 : p.speed;
            return (
              <motion.div
                key={p.id}
                animate={{ rotate: 360 }}
                transition={{ duration: currentSpeed, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  width: p.r * 2,
                  height: p.r * 1.4,
                  transform: `rotateZ(${p.angle}deg)`
                }}
                className="flex items-center justify-start rounded-full"
              >
                <div
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 8px ${p.color}`
                  }}
                  className="rounded-full"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Layer 4: Outermost Thin Celestial Orbital Coordinate Ring (4–6px depth parallax) */}
        <motion.div
          style={{
            transform: `translateX(${mouseOffset.x * 0.5}px) translateY(${mouseOffset.y * 0.5}px)`
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: isSearching ? 5 : isHovered ? 7 : 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-[#D6B36A]/35 border-dashed"
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F4DFA6] shadow-[0_0_10px_#F4DFA6]" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#D6B36A] shadow-[0_0_8px_#D6B36A]" />
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1 h-1 rounded-full bg-[#EFE9DD]" />
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-1 h-1 rounded-full bg-[#EFE9DD]" />
        </motion.div>

        {/* Layer 5: Counter-Rotating Metallic Segmented Ring */}
        <motion.div
          style={{
            transform: `translateX(${mouseOffset.x * 0.45}px) translateY(${mouseOffset.y * 0.45}px)`
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: isSearching ? 4.5 : isHovered ? 5.5 : 16, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-2 sm:inset-3 rounded-full border border-[#D6B36A]/45 border-t-[#F4DFA6] border-b-[#9D8148] border-r-transparent border-l-transparent"
        >
          <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-[#F4DFA6] shadow-[0_0_10px_#F4DFA6]" />
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#D6B36A]" />
        </motion.div>

        {/* Layer 6: Inclined 3D Gyroscopic Elliptical Orbit */}
        <motion.div
          animate={{
            rotateZ: 360,
            scale: isSearching ? [0.95, 1.05, 0.95] : [1, 1.03, 1]
          }}
          transition={{
            rotateZ: { duration: isSearching ? 3.5 : isHovered ? 5 : 12, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="absolute inset-4 sm:inset-5 rounded-full border border-[#F4DFA6]/50 pointer-events-none transform -rotate-12 shadow-[0_0_15px_rgba(214,179,106,0.4)]"
        >
          <div className="absolute top-0 left-1/4 w-1.5 h-1.5 rounded-full bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF]" />
        </motion.div>

        {/* Layer 7: True Glass Sphere Shell & Illuminated A Monogram Nucleus (0–2px movement) */}
        <div
          style={{
            transform: `translateX(${mouseOffset.x * 0.2}px) translateY(${mouseOffset.y * 0.2}px)`
          }}
          className="absolute inset-6 sm:inset-7 rounded-full bg-gradient-to-tr from-[#050505]/85 via-[#111113]/45 to-[#F4DFA6]/25 border border-[#D6B36A]/70 backdrop-blur-md shadow-[inset_0_2px_10px_rgba(244,223,166,0.45)] flex items-center justify-center overflow-hidden"
        >
          {/* Glass Specular Arc Highlight */}
          <div className="absolute top-1 left-3 right-3 h-8 rounded-full bg-gradient-to-b from-white/35 to-transparent pointer-events-none" />

          {/* Central Illuminated Geometric 'A' Monogram Nucleus */}
          <div className="relative flex flex-col items-center justify-center z-10">
            <svg
              viewBox="0 0 40 44"
              className="w-10 h-11 sm:w-14 sm:h-15 drop-shadow-[0_0_16px_rgba(244,223,166,0.95)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 4L4 38H36L20 4Z"
                stroke="url(#aura_sphere_gold_grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 26H28"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="20" cy="18" r="2.5" fill="#FFFFFF" className="animate-pulse" />
              <defs>
                <linearGradient id="aura_sphere_gold_grad" x1="4" y1="4" x2="36" y2="38" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFDF7" />
                  <stop offset="0.5" stopColor="#F4DFA6" />
                  <stop offset="1" stopColor="#D6B36A" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Holographic Pedestal Emitter Base below the Core */}
      <div className="relative -mt-4 w-44 sm:w-56 h-12 flex flex-col items-center justify-center pointer-events-none">
        {/* Upward Projection Light Beams */}
        <div className="absolute bottom-2 w-32 h-10 bg-gradient-to-t from-[#D6B36A]/35 to-transparent blur-md" />
        
        {/* Concentric Elliptical Emitter Rings */}
        <div className="relative w-40 sm:w-48 h-6 rounded-[100%] border border-[#D6B36A]/65 bg-[#0B0B0D]/85 shadow-[0_0_18px_rgba(214,179,106,0.45)] flex items-center justify-center transform rotate-x-65">
          <div className="w-28 sm:w-36 h-3.5 rounded-[100%] border border-[#F4DFA6]/85 shadow-[0_0_10px_#F4DFA6]" />
          <div className="absolute inset-0 rounded-[100%] border border-dashed border-[#EFE9DD]/45 animate-spin" />
        </div>
      </div>
    </div>
  );
};
