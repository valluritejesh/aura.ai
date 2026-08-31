import React, { useRef, useState } from 'react';
import { Sparkles, Mic, MicOff, Camera, Send, Loader2 } from 'lucide-react';
import { VisualSearchPanel } from '../visual-search/VisualSearchPanel';

interface AuraCommandBarProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSubmit: (query: string, options?: { imageInput?: string }) => void;
  onVoiceToggle?: () => void;
  isListening?: boolean;
  isProcessing?: boolean;
  className?: string;
}

export const AuraCommandBar: React.FC<AuraCommandBarProps> = ({
  query,
  onQueryChange,
  onSubmit,
  onVoiceToggle,
  isListening = false,
  isProcessing = false,
  className = ''
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmit(query);
    }
  };

  const handleVisualSearchSubmit = (imageQuery: string, imageBase64: string) => {
    onSubmit(imageQuery, { imageInput: imageBase64 });
    setIsVisualSearchOpen(false);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className={`relative w-full transition-all duration-300 ${className}`}
      >
        {/* Ambient Outer Gold Glow on Focus */}
        <div
          className={`absolute -inset-1 rounded-full bg-gradient-to-r from-[#D6B36A]/40 via-[#F4DFA6]/30 to-[#D6B36A]/40 blur-lg transition-opacity duration-300 pointer-events-none ${
            isFocused ? 'opacity-100' : 'opacity-40'
          }`}
        />

        {/* Command Bar Capsule Container */}
        <div
          className={`relative flex items-center justify-between gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#0B0B0D]/95 backdrop-blur-2xl border transition-all duration-300 ${
            isFocused
              ? 'border-[#F4DFA6] shadow-[0_0_30px_rgba(214,179,106,0.45)]'
              : 'border-[#D6B36A]/50 hover:border-[#D6B36A] shadow-[0_0_20px_rgba(214,179,106,0.25)]'
          }`}
        >
          {/* Left: Sparkle Icon */}
          <div className="flex items-center justify-center flex-shrink-0 text-[#D6B36A]">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>

          {/* Center: Text Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Tell AURA what you're looking for..."
            className="flex-1 bg-transparent border-none outline-none text-[#F7F4EE] placeholder-[#C8C2B5] text-xs sm:text-sm font-sans tracking-wide"
          />

          {/* Right: Actions (Mic, Camera, Submit) */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {/* Voice Mic Button */}
            {onVoiceToggle && (
              <button
                type="button"
                onClick={onVoiceToggle}
                className={`p-2 rounded-full transition-all ${
                  isListening
                    ? 'bg-rose-500 text-white shadow-glow-rose animate-pulse'
                    : 'text-[#C8C2B5] hover:text-[#F4DFA6] hover:bg-white/[0.05]'
                }`}
                title={isListening ? 'Listening...' : 'Voice Search'}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            {/* Visual Search / Camera Button */}
            <button
              type="button"
              onClick={() => setIsVisualSearchOpen(true)}
              className="p-2 rounded-full text-[#C8C2B5] hover:text-[#F4DFA6] hover:bg-white/[0.05] transition-all"
              title="Search with Image"
            >
              <Camera className="w-4 h-4 text-[#D6B36A]" />
            </button>

            {/* Circular Gold Submit Button */}
            <button
              type="submit"
              disabled={isProcessing || !query.trim()}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                query.trim() && !isProcessing
                  ? 'bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] shadow-glow-gold hover:brightness-110'
                  : 'bg-[#18181D] text-[#9D8148] cursor-not-allowed border border-slate-800'
              }`}
              title="Execute Discovery"
            >
              {isProcessing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5 transform translate-x-px" />
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Multimodal Visual Search Modal Trigger */}
      <VisualSearchPanel
        isOpen={isVisualSearchOpen}
        onClose={() => setIsVisualSearchOpen(false)}
      />
    </>
  );
};
