import React from 'react';
import { Sparkles, Laptop, Footprints, Gift, Monitor } from 'lucide-react';

interface GreetingSectionProps {
  onSelectSuggestion: (query: string) => void;
  userName?: string;
  className?: string;
}

export const GreetingSection: React.FC<GreetingSectionProps> = ({
  onSelectSuggestion,
  userName = 'Tejesh',
  className = ''
}) => {
  const suggestions = [
    { label: 'Best laptop under ₹70,000', query: 'premium laptop under ₹70000', icon: <Laptop className="w-3.5 h-3.5" /> },
    { label: 'Running shoes for marathon', query: 'marathon running shoes', icon: <Footprints className="w-3.5 h-3.5" /> },
    { label: 'Gift for sister', query: 'luxury gift perfume accessories', icon: <Gift className="w-3.5 h-3.5" /> },
    { label: 'Home office setup', query: 'home office desk clock linen', icon: <Monitor className="w-3.5 h-3.5" /> }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Personalized Greeting */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Hi {userName},
        </h1>
        <p className="text-base sm:text-lg text-slate-500 font-normal mt-0.5">
          What are you looking for today?
        </p>
      </div>

      {/* Quick Suggestion Chips */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {suggestions.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onSelectSuggestion(item.query)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white hover:bg-purple-50 text-slate-700 hover:text-purple-700 border border-slate-200/90 hover:border-purple-200 text-xs font-medium transition-all shadow-xs hover:shadow-sm"
          >
            <span className="text-purple-500">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
