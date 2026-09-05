import React from 'react';
import {
  Home,
  Compass,
  LayoutGrid,
  MessageSquare,
  Heart,
  Sparkles,
  Settings,
  HelpCircle,
  ShoppingBag,
  Sliders
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { useAI } from '../../context/AIContext';

export type AuraSidebarTab = 'home' | 'discover' | 'categories' | 'conversations' | 'wishlist' | 'studio' | 'settings' | 'help';

interface AuraSidebarProps {
  activeTab: AuraSidebarTab;
  onTabChange: (tab: AuraSidebarTab) => void;
  className?: string;
}

export const AuraSidebar: React.FC<AuraSidebarProps> = ({
  activeTab,
  onTabChange,
  className = ''
}) => {
  const { wishlist, cartCount, setIsCartOpen, setIsWishlistOpen } = useShop();
  const { setIsAssistantOpen } = useAI();

  const navItems = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'discover', label: 'Discover', icon: <Compass className="w-4 h-4" /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid className="w-4 h-4" /> },
    {
      id: 'conversations',
      label: 'Conversations',
      icon: <MessageSquare className="w-4 h-4" />,
      onClick: () => setIsAssistantOpen(true)
    },
    {
      id: 'wishlist',
      label: 'Wishlist',
      icon: <Heart className="w-4 h-4" />,
      badge: wishlist.length > 0 ? wishlist.length : undefined,
      onClick: () => setIsWishlistOpen(true)
    },
    { id: 'studio', label: 'Product Studio', icon: <Sliders className="w-4 h-4" /> },
  ];

  const secondaryNavItems = [
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
    { id: 'help', label: 'Help & FAQ', icon: <HelpCircle className="w-4 h-4" /> }
  ];

  return (
    <aside className={`w-64 bg-white border-r border-slate-200/80 flex flex-col justify-between p-5 select-none h-screen sticky top-0 ${className}`}>
      {/* Top: AURA Logo & Branding */}
      <div>
        <div
          onClick={() => onTabChange('home')}
          className="flex items-center gap-3 cursor-pointer group mb-8 px-2"
        >
          {/* Lavender/Purple Icon Glyph */}
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>

          <div>
            <div className="flex items-center gap-1.5 leading-none">
              <span className="text-xl font-bold font-sans tracking-tight text-slate-900 group-hover:text-purple-600 transition-colors">
                AURA
              </span>
              <span className="text-[10px] font-semibold text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded-full border border-purple-200">
                AI
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium tracking-normal block mt-0.5">
              Intelligent Shopping
            </span>
          </div>
        </div>

        {/* Primary Navigation Links */}
        <nav className="space-y-1">
          {navItems.map(item => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.onClick) item.onClick();
                  onTabChange(item.id as AuraSidebarTab);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-purple-50 text-purple-700 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-purple-600' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Secondary Nav, Cart Shortcut & User Profile */}
      <div className="pt-4 border-t border-slate-100 space-y-3">
        
        {/* Discovery Bag / Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 bg-slate-50 hover:bg-purple-50 hover:text-purple-700 transition-all border border-slate-200/60"
        >
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-4 h-4 text-slate-500" />
            <span>Shopping Bag</span>
          </div>
          {cartCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-purple-600 text-white shadow-xs">
              {cartCount}
            </span>
          )}
        </button>

        {/* Secondary Links */}
        <div className="space-y-0.5">
          {secondaryNavItems.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as AuraSidebarTab)}
              className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <span className="text-slate-400">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* User Profile Pill */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50 border border-slate-100">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
            TK
          </div>
          <div className="flex-1 min-w-0 text-left leading-tight">
            <div className="text-xs font-semibold text-slate-900 truncate">Tejesh K.</div>
            <div className="text-[10px] text-slate-400 truncate">Personalized Tier</div>
          </div>
        </div>

      </div>
    </aside>
  );
};
