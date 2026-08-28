export const DEFAULT_FALLBACK_IMAGE = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750" fill="%230B0F17"><rect width="600" height="750" fill="%23131A27"/><path d="M300 320L340 380H260L300 320Z" fill="%236366F1" opacity="0.6"/><circle cx="300" cy="300" r="16" fill="%2306B6D4" opacity="0.8"/><text x="300" y="440" font-family="sans-serif" font-size="16" font-weight="600" fill="%2394A3B8" text-anchor="middle">SHOPMIND LUXURY</text></svg>';

export const CATEGORY_FALLBACKS: Record<string, string> = {
  Fashion: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80',
  Travel: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
  Fitness: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=900&q=80',
  Watches: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  Shoes: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
  Accessories: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80'
};

export const getValidImageUrl = (url?: string, category?: string): string => {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    if (category && CATEGORY_FALLBACKS[category]) {
      return CATEGORY_FALLBACKS[category];
    }
    return DEFAULT_FALLBACK_IMAGE;
  }
  return url;
};
