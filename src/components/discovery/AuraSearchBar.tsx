import React, { useState, useRef } from 'react';
import { Search, Mic, MicOff, Camera, ArrowRight, Loader2 } from 'lucide-react';
import { AuraMascot, MascotMood } from '../mascot/AuraMascot';
import { VisualSearchPanel } from '../visual-search/VisualSearchPanel';

interface AuraSearchBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  onSubmit: (q: string, options?: { imageInput?: string }) => void;
  isProcessing?: boolean;
  className?: string;
}

export const AuraSearchBar: React.FC<AuraSearchBarProps> = ({
  query,
  onQueryChange,
  onSubmit,
  isProcessing = false,
  className = ''
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [hasSuccess, setHasSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Compute mascot mood based on state
  let mascotMood: MascotMood = 'idle';
  if (isListening) mascotMood = 'listening';
  else if (isProcessing) mascotMood = 'thinking';
  else if (hasSuccess) mascotMood = 'success';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    onSubmit(query.trim());
    setHasSuccess(true);
    setTimeout(() => setHasSuccess(false), 3000);
  };

  const toggleVoice = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        const sample = 'waterproof running shoes under 8000';
        onQueryChange(sample);
        setIsListening(false);
        onSubmit(sample);
        setHasSuccess(true);
        setTimeout(() => setHasSuccess(false), 3000);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        className={`relative flex items-center gap-3 p-2 bg-white rounded-2xl border transition-all duration-300 shadow-sm ${
          isFocused
            ? 'border-purple-400 shadow-search-focus'
            : 'border-slate-200 hover:border-slate-300 hover:shadow-card'
        }`}
      >
        {/* Animated Mascot Beside Search Input */}
        <div className="pl-1.5 flex-shrink-0">
          <AuraMascot
            mood={mascotMood}
            size="md"
            onClick={() => {
              inputRef.current?.focus();
            }}
          />
        </div>

        {/* Search Icon */}
        <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />

        {/* Main Text Input */}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => onQueryChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Ask AURA anything... (e.g. waterproof shoes for monsoon under ₹8,000)"
          className="flex-1 bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400 text-sm font-sans tracking-tight"
        />

        {/* Right Tools (Mic, Camera, Submit) */}
        <div className="flex items-center gap-1.5 flex-shrink-0 pr-1">
          {/* Voice Search Button */}
          <button
            type="button"
            onClick={toggleVoice}
            className={`p-2 rounded-xl transition-all ${
              isListening
                ? 'bg-rose-50 text-rose-600 animate-pulse'
                : 'text-slate-400 hover:text-purple-600 hover:bg-purple-50'
            }`}
            title="Voice search"
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Visual Search / Camera Button */}
          <button
            type="button"
            onClick={() => setIsVisualSearchOpen(true)}
            className="p-2 rounded-xl text-slate-400 hover:text-purple-600 hover:bg-purple-50 transition-colors"
            title="Search with image"
          >
            <Camera className="w-4 h-4" />
          </button>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isProcessing || !query.trim()}
            className={`p-2 rounded-xl flex items-center justify-center transition-all ${
              query.trim() && !isProcessing
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm'
                : 'bg-slate-100 text-slate-300 cursor-not-allowed'
            }`}
            title="Search"
          >
            {isProcessing ? (
              <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
            ) : (
              <ArrowRight className="w-4 h-4" />
            )}
          </button>
        </div>
      </form>

      {/* Visual Search Modal */}
      <VisualSearchPanel
        isOpen={isVisualSearchOpen}
        onClose={() => setIsVisualSearchOpen(false)}
      />
    </div>
  );
};
