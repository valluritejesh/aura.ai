import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-3 overflow-hidden animate-pulse flex flex-col h-full">
      <div className="w-full aspect-[4/5] rounded-xl bg-slate-800/80 mb-4 animate-shimmer" />
      <div className="h-3 w-1/3 bg-slate-800 rounded mb-2" />
      <div className="h-5 w-4/5 bg-slate-800 rounded mb-3" />
      <div className="h-4 w-1/2 bg-slate-800 rounded mb-4" />
      <div className="mt-auto pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <div className="h-6 w-1/3 bg-slate-800 rounded" />
        <div className="h-8 w-24 bg-slate-800 rounded-lg" />
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
