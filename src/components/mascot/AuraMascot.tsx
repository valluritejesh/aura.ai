import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type MascotMood = 'idle' | 'listening' | 'thinking' | 'success' | 'error';

interface AuraMascotProps {
  mood?: MascotMood;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export const AuraMascot: React.FC<AuraMascotProps> = ({
  mood = 'idle',
  size = 'md',
  className = '',
  onClick
}) => {
  const [blink, setBlink] = useState(false);

  // Periodic blinking during idle state
  useEffect(() => {
    if (mood !== 'idle') return;

    const interval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
    }, 3800);

    return () => clearInterval(interval);
  }, [mood]);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  }[size];

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className={`relative rounded-full flex items-center justify-center cursor-pointer select-none bg-gradient-to-tr from-purple-100 via-white to-purple-50 border border-purple-200 shadow-mascot-glow ${sizeClasses} ${className}`}
    >
      {/* Outer Soft Lavender Pulse */}
      {mood === 'thinking' && (
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-purple-400/30 blur-sm pointer-events-none"
        />
      )}

      {mood === 'listening' && (
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0.3, 0.7] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full bg-indigo-400/40 blur-md pointer-events-none"
        />
      )}

      {/* SVG Face Container */}
      <svg
        viewBox="0 0 40 40"
        className="w-full h-full p-1 drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle Blush Cheeks */}
        <circle cx="9" cy="23" r="2.5" fill="#F472B6" opacity="0.4" />
        <circle cx="31" cy="23" r="2.5" fill="#F472B6" opacity="0.4" />

        {/* EYES & EXPRESSION BY MOOD */}
        {mood === 'idle' && (
          <g>
            {blink ? (
              // Blink lines
              <>
                <path d="M12 18H18" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M22 18H28" stroke="#4C1D95" strokeWidth="2.5" strokeLinecap="round" />
              </>
            ) : (
              // Open friendly eyes
              <>
                <circle cx="15" cy="18" r="2.8" fill="#4C1D95" />
                <circle cx="16" cy="17" r="0.9" fill="#FFFFFF" />
                <circle cx="25" cy="18" r="2.8" fill="#4C1D95" />
                <circle cx="26" cy="17" r="0.9" fill="#FFFFFF" />
              </>
            )}
            {/* Friendly smile */}
            <path
              d="M17 23C18.5 25 21.5 25 23 23"
              stroke="#4C1D95"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {mood === 'listening' && (
          <g>
            {/* Attentive wide eyes */}
            <circle cx="15" cy="17" r="3.2" fill="#6D28D9" />
            <circle cx="16" cy="15.8" r="1.1" fill="#FFFFFF" />
            <circle cx="25" cy="17" r="3.2" fill="#6D28D9" />
            <circle cx="26" cy="15.8" r="1.1" fill="#FFFFFF" />
            {/* Curious little mouth */}
            <ellipse cx="20" cy="24" rx="2" ry="2.5" fill="#6D28D9" />
          </g>
        )}

        {mood === 'thinking' && (
          <g>
            {/* Thinking looking up/side eyes */}
            <motion.g
              animate={{ x: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <circle cx="16" cy="16" r="2.8" fill="#7C3AED" />
              <circle cx="17" cy="15" r="0.9" fill="#FFFFFF" />
              <circle cx="26" cy="16" r="2.8" fill="#7C3AED" />
              <circle cx="27" cy="15" r="0.9" fill="#FFFFFF" />
            </motion.g>
            {/* Thinking wavy mouth */}
            <path
              d="M17 23.5Q19 22 21 23.5T24 23.5"
              stroke="#7C3AED"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        )}

        {mood === 'success' && (
          <g>
            {/* Happy crescent squinting eyes */}
            <path
              d="M12 18C13 15.5 16 15.5 17 18"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M23 18C24 15.5 27 15.5 28 18"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Big happy smile */}
            <path
              d="M16 22C18 26 22 26 24 22"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="rgba(16, 185, 129, 0.15)"
            />
          </g>
        )}

        {mood === 'error' && (
          <g>
            {/* Concerned eyes */}
            <circle cx="15" cy="18" r="2.5" fill="#EF4444" />
            <circle cx="25" cy="18" r="2.5" fill="#EF4444" />
            {/* Concerned inverted mouth */}
            <path
              d="M17 25C18.5 23 21.5 23 23 25"
              stroke="#EF4444"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
};
