import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  Product,
  Category,
  FilterState,
  CartItem,
  WishlistItem,
  ToastNotification,
  ActiveTab,
  IntentExtraction,
  ShoppingIntent,
  IntentField,
  UserTasteProfile
} from '../types';
import { ExecutionTraceStep, SessionHistoryEntry } from '../agents/state/ShoppingAgentState';
import { productService } from '../services/ProductService';
import { inventoryService } from '../services/InventoryService';
import { shoppingIntentService } from '../services/ai/ShoppingIntentService';
import { IntentToProductFilter } from '../adapters/IntentToProductFilter';
import { hybridSearchEngine } from '../services/search/HybridSearchEngine';
import { userTasteProfileService } from '../services/profile/UserTasteProfileService';
import { shoppingAgentGraph } from '../agents/graph/ShoppingAgentGraph';
import { cartService } from '../services/cart/CartService';
import { CanonicalAgentResult } from '../types/agent';
import { VisualProductFeatures } from '../types/multimodal';
import { multimodalSearchEngine } from '../services/search/MultimodalSearchEngine';
import { CATALOG_PRICE_CEILING } from '../services/taxonomy/TaxonomyNormalizer';
import confetti from 'canvas-confetti';

interface ShopContextType {
  products: Product[];
  categories: Category[];
  filteredProducts: Product[];
  isLoading: boolean;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  isQuickViewOpen: boolean;
  setIsQuickViewOpen: (open: boolean) => void;
  openQuickView: (product: Product) => void;
  openProductDetail: (product: Product) => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => Promise<boolean>;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, qty: number) => Promise<boolean>;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;

  // Wishlist
  wishlist: WishlistItem[];
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  moveWishlistToCart: (productId: string, size?: string, color?: string) => Promise<boolean>;

  // Personalization & User Taste Profile
  userProfile: UserTasteProfile;
  resetUserProfile: () => void;

  // Agent State & Trace
  agentExecutionTrace: ExecutionTraceStep[];
  agentResponse: string | null;
  suggestedFollowUps: string[];

  // Visual Search
  activeVisualFeatures: VisualProductFeatures | null;
  removeVisualConstraint: (field: 'category' | 'color' | 'style', value?: string) => Promise<void>;

  // Search & Filters
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  activeIntent: IntentExtraction | null;
  currentShoppingIntent: ShoppingIntent | null;
  isUnderstandingIntent: boolean;
  intentLoadingStep: string;
  aiExplanation: string | null;
  removeIntentConstraint: (field: IntentField, value?: string) => Promise<void>;
  applyNaturalLanguageSearch: (query: string, options?: { imageInput?: string }) => Promise<void>;
  executeAgentQuery: (
    query: string,
    options?: {
      imageInput?: string;
      selectedProduct?: Product | null;
      directAction?: string;
    }
  ) => Promise<CanonicalAgentResult>;
  setSearchQuery: (query: string) => void;

  // Toasts
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;

  // Helpers
  formatPrice: (amount: number) => string;
  triggerCheckoutCelebration: () => void;
  recentlyViewed: Product[];
  checkStock: (productId: string, size?: string, color?: string) => Promise<boolean>;
}

const defaultFilters: FilterState = {
  categories: [],
  priceRange: [0, 150000],
  colors: [],
  sizes: [],
  occasions: [],
  waterproofOnly: false,
  inStockOnly: false,
  minRating: 0,
  minAiScore: 0,
  searchQuery: '',
  sortOption: 'ai_match'
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [activeIntent, setActiveIntent] = useState<IntentExtraction | null>(null);
  const [currentShoppingIntent, setCurrentShoppingIntent] = useState<ShoppingIntent | null>(null);
  const [activeVisualFeatures, setActiveVisualFeatures] = useState<VisualProductFeatures | null>(null);
  const [isUnderstandingIntent, setIsUnderstandingIntent] = useState(false);
  const [intentLoadingStep, setIntentLoadingStep] = useState<string>('');
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [agentResponse, setAgentResponse] = useState<string | null>(null);
  const [suggestedFollowUps, setSuggestedFollowUps] = useState<string[]>([]);
  const [agentExecutionTrace, setAgentExecutionTrace] = useState<ExecutionTraceStep[]>([]);
  const [sessionHistory, setSessionHistory] = useState<SessionHistoryEntry[]>([]);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [userProfile, setUserProfile] = useState<UserTasteProfile>(() => userTasteProfileService.getProfile());

  // 1. Initial Catalog & Index Loading
  useEffect(() => {
    async function loadCatalog() {
      setIsLoading(true);
      try {
        const [rawProducts, rawCats] = await Promise.all([
          productService.getProducts(),
          productService.getCategories()
        ]);

        // Pre-warm semantic vector index in the background
        hybridSearchEngine.ensureCatalogIndexed(rawProducts).catch(console.warn);

        const initialQuery = 'waterproof stylish coastal wedding under 8000 blue size M';
        const graphResult = await shoppingAgentGraph.execute(initialQuery);
        const ranked = graphResult.state.validInventoryProducts;

        setProducts(ranked.length > 0 ? ranked : rawProducts);
        setCategories(rawCats);
        if (graphResult.state.intent) {
          setCurrentShoppingIntent(graphResult.state.intent);
          setAiExplanation(graphResult.state.intent.explanation || null);
        }
      } catch (err) {
        console.error('Failed to load product catalog:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadCatalog();
  }, []);

  // 2. Sync Recently Viewed Products
  useEffect(() => {
    async function syncRecentlyViewed() {
      if (recentlyViewedIds.length === 0) {
        setRecentlyViewed([]);
        return;
      }
      const fetched = await productService.getRecentlyViewedProducts(recentlyViewedIds);
      setRecentlyViewed(fetched);
    }
    syncRecentlyViewed();
  }, [recentlyViewedIds]);

  const addToast = useCallback((toast: Omit<ToastNotification, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { ...toast, id };
    setToasts(prev => [...prev.slice(-3), newToast]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const formatPrice = useCallback((amount: number) => {
    return '₹' + amount.toLocaleString('en-IN');
  }, []);

  const trackRecentlyViewed = useCallback((product: Product) => {
    const pId = product.productId || product.id!;
    setRecentlyViewedIds(prev => {
      const filtered = prev.filter(id => id !== pId);
      return [pId, ...filtered].slice(0, 10);
    });
  }, []);

  const openQuickView = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      setIsQuickViewOpen(true);
      trackRecentlyViewed(product);
      userTasteProfileService.recordEvent('PRODUCT_VIEW', product);
      setUserProfile(userTasteProfileService.getProfile());
    },
    [trackRecentlyViewed]
  );

  const openProductDetail = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      setActiveTab('product_detail');
      trackRecentlyViewed(product);
      userTasteProfileService.recordEvent('PRODUCT_VIEW', product);
      setUserProfile(userTasteProfileService.getProfile());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [trackRecentlyViewed]
  );

  const checkStock = async (productId: string, size?: string, color?: string): Promise<boolean> => {
    return inventoryService.checkAvailability(productId, size, color);
  };

  // Cart operations
  const addToCart = async (
    product: Product,
    size?: string,
    color?: string,
    quantity = 1
  ): Promise<boolean> => {
    const pId = product.productId || product.id!;
    const chosenSize =
      size ||
      product.availableSizes?.[0] ||
      (typeof product.sizes?.[0] === 'string'
        ? product.sizes[0]
        : (product.sizes?.[0] as any)?.size) ||
      'Standard';

    const chosenColor =
      color ||
      (typeof product.colors?.[0] === 'string'
        ? product.colors[0]
        : (product.colors?.[0] as any)?.name) ||
      'Standard';

    const available = await inventoryService.checkAvailability(pId, chosenSize, chosenColor, quantity);

    if (!available) {
      addToast({
        type: 'warning',
        title: 'Insufficient Stock',
        message: `Sorry, ${product.name} (${chosenSize} / ${chosenColor}) is currently out of stock.`
      });
      return false;
    }

    const itemId = `${pId}-${chosenSize}-${chosenColor}`;

    setCart(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item =>
          item.id === itemId
            ? {
                ...item,
                quantity: item.quantity + quantity,
                totalPrice: (item.quantity + quantity) * item.unitPrice,
                lastVerifiedAt: new Date().toISOString()
              }
            : item
        );
      }
      const newItem: CartItem = {
        id: itemId,
        productId: pId,
        sku: `${pId}-${chosenColor.slice(0, 3).toUpperCase()}-${chosenSize}`,
        name: product.name,
        brand: product.brand,
        image: product.thumbnail || product.images?.[0] || '',
        quantity,
        selectedSize: chosenSize,
        selectedColor: chosenColor,
        unitPrice: product.price,
        originalPrice: product.originalPrice,
        totalPrice: product.price * quantity,
        inventoryStatus: 'AVAILABLE',
        warehouseId: 'HYD-01',
        warehouseLocation: 'Hyderabad',
        product,
        lastVerifiedAt: new Date().toISOString()
      };
      return [...prev, newItem];
    });

    userTasteProfileService.recordEvent('PRODUCT_ADD_TO_CART', product);
    setUserProfile(userTasteProfileService.getProfile());

    addToast({
      type: 'success',
      title: 'Added to Bag',
      message: `${product.name} (${chosenSize} / ${chosenColor}) added to your bag.`
    });

    return true;
  };

  const removeFromCart = useCallback(
    (itemId: string) => {
      const item = cart.find(i => i.id === itemId);
      if (item) {
        userTasteProfileService.recordEvent('PRODUCT_REMOVE_FROM_CART', item.product);
        setUserProfile(userTasteProfileService.getProfile());
      }
      setCart(prev => prev.filter(i => i.id !== itemId));
      addToast({
        type: 'info',
        title: 'Item Removed',
        message: 'Item was removed from your bag.'
      });
    },
    [cart, addToast]
  );

  const updateCartQuantity = async (itemId: string, qty: number): Promise<boolean> => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return true;
    }

    const item = cart.find(i => i.id === itemId);
    if (item) {
      const available = await inventoryService.checkAvailability(
        item.productId,
        item.selectedSize,
        item.selectedColor,
        qty
      );
      if (!available) {
        addToast({
          type: 'warning',
          title: 'Stock Limit Reached',
          message: `Cannot increase quantity. Available inventory exceeded.`
        });
        return false;
      }
    }

    setCart(prev => prev.map(item => (item.id === itemId ? { ...item, quantity: qty } : item)));
    return true;
  };

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  // Wishlist operations
  const toggleWishlist = useCallback(
    (product: Product) => {
      const pId = product.productId || product.id!;
      setWishlist(prev => {
        const exists = prev.some(
          item => (item.product.productId || item.product.id) === pId
        );
        if (exists) {
          userTasteProfileService.recordEvent('PRODUCT_REMOVE_FROM_WISHLIST', product);
          setUserProfile(userTasteProfileService.getProfile());
          addToast({
            type: 'info',
            title: 'Removed from Saved Items',
            message: `${product.name} removed from your wishlist.`
          });
          return prev.filter(
            item => (item.product.productId || item.product.id) !== pId
          );
        } else {
          userTasteProfileService.recordEvent('PRODUCT_WISHLIST', product);
          setUserProfile(userTasteProfileService.getProfile());
          addToast({
            type: 'ai',
            title: 'Saved to Wishlist',
            message: `${product.name} added to your personal wishlist.`
          });
          return [...prev, { productId: pId, product, addedAt: new Date().toISOString() }];
        }
      });
    },
    [addToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      return wishlist.some(
        item =>
          item.productId === productId ||
          item.product.id === productId ||
          item.product.productId === productId
      );
    },
    [wishlist]
  );

  const moveWishlistToCart = async (
    productId: string,
    size?: string,
    color?: string
  ): Promise<boolean> => {
    const item = wishlist.find(
      w =>
        w.productId === productId ||
        w.product.id === productId ||
        w.product.productId === productId
    );
    if (!item) return false;

    const success = await addToCart(item.product, size, color, 1);
    if (success) {
      setWishlist(prev =>
        prev.filter(
          w =>
            w.productId !== productId &&
            w.product.id !== productId &&
            w.product.productId !== productId
        )
      );
    }
    return success;
  };

  const resetUserProfile = useCallback(() => {
    userTasteProfileService.resetProfile();
    setUserProfile(userTasteProfileService.getProfile());
    addToast({
      type: 'info',
      title: 'Preferences Cleared',
      message: 'Your personal style profile and interaction history have been reset.'
    });
  }, [addToast]);

  // Unified ShoppingAgentGraph Orchestration (Single Source of Truth)
  const executeAgentQuery = useCallback(
    async (
      query: string,
      options?: {
        imageInput?: string;
        selectedProduct?: Product | null;
        directAction?: string;
      }
    ): Promise<CanonicalAgentResult> => {
      if (!query.trim()) {
        throw new Error('Query cannot be empty');
      }

      setIsUnderstandingIntent(true);
      userTasteProfileService.recordEvent('SEARCH', undefined, { searchQuery: query });
      setUserProfile(userTasteProfileService.getProfile());

      try {
        setIntentLoadingStep('✦ Orchestrating Shopping Agent...');

        const activeSelected = options?.selectedProduct !== undefined ? options.selectedProduct : selectedProduct;
        const graphResult = await shoppingAgentGraph.execute(query, {
          sessionHistory,
          userProfile: userTasteProfileService.getProfile(),
          imageInput: options?.imageInput,
          selectedProduct: activeSelected,
          currentProducts: products
        });

        const { state, result } = graphResult;
        setAgentExecutionTrace(state.executionTrace);
        setAgentResponse(state.response || null);
        setSuggestedFollowUps(state.suggestedFollowUps || []);

        if (state.selectedProduct) {
          setSelectedProduct(state.selectedProduct);
        }

        if (state.intent) {
          setCurrentShoppingIntent(state.intent);
          setAiExplanation(state.intent.explanation || null);
        }

        // Synchronize cart state if cart operations occurred
        if (state.cartAction) {
          const updatedItems = cartService.getItems();
          setCart(updatedItems);
          if (state.cartAction.action === 'VIEW_CART') {
            setIsCartOpen(true);
          }
        }

        // Update discovery products if valid products returned
        if (state.validInventoryProducts && state.validInventoryProducts.length > 0) {
          setProducts(state.validInventoryProducts);
        } else if (
          !state.clarificationNeeded &&
          !state.cartAction &&
          result.action?.type !== 'OPEN_STUDIO' &&
          result.action?.type !== 'SELECT_PRODUCT'
        ) {
          setProducts([]);
        }

        // Update session history
        const effectiveSelectedId = (state.selectedProduct || activeSelected)?.productId;
        setSessionHistory(prev => [
          ...prev.slice(-6),
          {
            query,
            intent: state.intent || undefined,
            timestamp: Date.now(),
            selectedProductId: effectiveSelectedId,
            candidateProductIds: state.validInventoryProducts.map(p => p.productId)
          }
        ]);

        // Synchronize active filters
        if (state.intent) {
          setFilters(prev => ({
            ...prev,
            searchQuery: query,
            categories: state.intent?.category ? [state.intent.category] : [],
            waterproofOnly:
              state.intent?.requirements.includes('waterproof') ||
              state.intent?.features.includes('waterproof') ||
              false,
            priceRange: [state.intent?.minPrice || 0, state.intent?.maxPrice || CATALOG_PRICE_CEILING],
            colors: state.intent?.color?.length ? state.intent.color : [],
            sizes: state.intent?.size?.length ? state.intent.size : [],
            occasions: state.intent?.occasion?.length ? state.intent.occasion : []
          }));
        }

        if (state.clarificationNeeded) {
          addToast({
            type: 'warning',
            title: 'Clarification Needed',
            message: state.clarificationQuestion || 'Please tell us more about what you need.'
          });
        } else if (state.cartAction?.action === 'ADD_TO_CART' && state.targetSku) {
          addToast({
            type: 'success',
            title: 'Added to Bag',
            message: `Added SKU ${state.targetSku} to your shopping bag.`
          });
        } else if (result.action?.type === 'OPEN_STUDIO' && state.selectedProduct) {
          addToast({
            type: 'ai',
            title: 'Product Studio Ready',
            message: `Loaded ${state.selectedProduct.name} for 360° inspection.`
          });
        }

        if (result.visualFeatures) {
          setActiveVisualFeatures(result.visualFeatures);
        }

        return result;
      } catch (err: any) {
        console.error('Failed to execute shopping agent graph:', err);
        addToast({
          type: 'warning',
          title: 'Search Notice',
          message: 'Agent encountered an issue. Standard catalog search applied.'
        });
        throw err;
      } finally {
        setIsUnderstandingIntent(false);
        setIntentLoadingStep('');
      }
    },
    [sessionHistory, selectedProduct, products, addToast]
  );

  const applyNaturalLanguageSearch = useCallback(
    async (query: string, options?: { imageInput?: string }) => {
      try {
        await executeAgentQuery(query, { imageInput: options?.imageInput });
        setActiveTab('search');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) {
        console.error('Search failed:', err);
      }
    },
    [executeAgentQuery]
  );

  // Editable Intent Chips Handler with Agent Re-Execution
  const removeIntentConstraint = useCallback(
    async (field: IntentField, value?: string) => {
      if (!currentShoppingIntent) return;

      const updatedIntent = IntentToProductFilter.removeConstraint(
        currentShoppingIntent,
        field,
        value
      );

      const updatedCriteria = IntentToProductFilter.convert(updatedIntent);
      setCurrentShoppingIntent(updatedIntent);

      const hybridResults = await hybridSearchEngine.search(
        updatedIntent.rawQuery || '',
        {
          intent: updatedIntent,
          hardFilterCriteria: updatedCriteria
        }
      );

      const updatedProducts = hybridResults.map(r => r.product);
      setProducts(updatedProducts);

      // Synchronize active filters
      setFilters(prev => ({
        ...prev,
        categories: updatedIntent.category ? [updatedIntent.category] : [],
        waterproofOnly:
          updatedIntent.requirements.includes('waterproof') ||
          updatedIntent.features.includes('waterproof'),
        priceRange: [updatedIntent.minPrice || 0, updatedIntent.maxPrice || CATALOG_PRICE_CEILING],
        colors: updatedIntent.color.length > 0 ? updatedIntent.color : [],
        sizes: updatedIntent.size.length > 0 ? updatedIntent.size : [],
        occasions: updatedIntent.occasion.length > 0 ? updatedIntent.occasion : []
      }));

      addToast({
        type: 'info',
        title: 'Constraint Removed',
        message: `Removed ${field} constraint. Showing ${updatedProducts.length} matching pieces.`
      });
    },
    [currentShoppingIntent, addToast]
  );

  const removeVisualConstraint = useCallback(
    async (field: 'category' | 'color' | 'style', value?: string) => {
      if (!activeVisualFeatures) return;
      const currentColors = activeVisualFeatures.colors || [];
      const currentStyles = activeVisualFeatures.style || [];
      const updatedFeatures: VisualProductFeatures = {
        ...activeVisualFeatures,
        colors: field === 'color' && value
          ? currentColors.filter((c: string) => c.toLowerCase() !== value.toLowerCase())
          : currentColors,
        style: field === 'style' && value
          ? currentStyles.filter((s: string) => s.toLowerCase() !== value.toLowerCase())
          : currentStyles,
        category: field === 'category' ? undefined : activeVisualFeatures.category
      };
      setActiveVisualFeatures(updatedFeatures);

      const hardCriteria = currentShoppingIntent ? IntentToProductFilter.convert(currentShoppingIntent) : {};
      if (field === 'color' && value && hardCriteria.colors) {
        hardCriteria.colors = hardCriteria.colors.filter((c: string) => c.toLowerCase() !== value.toLowerCase());
      }

      const visualResults = await multimodalSearchEngine.search(updatedFeatures, {
        intent: currentShoppingIntent || undefined,
        hardFilterCriteria: hardCriteria
      });

      const updatedProducts = visualResults.map((r: any) => r.product);
      setProducts(updatedProducts);

      addToast({
        type: 'info',
        title: 'Visual Signal Refined',
        message: `Removed ${field} ${value || ''} visual signal. Showing ${updatedProducts.length} matching pieces.`
      });
    },
    [activeVisualFeatures, currentShoppingIntent, addToast]
  );

  const setSearchQuery = useCallback((query: string) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
  }, []);

  const resetFilters = useCallback(async () => {
    setFilters(defaultFilters);
    const all = await productService.getProducts();
    setProducts(all);
    setActiveIntent(null);
    setCurrentShoppingIntent(null);
    setActiveVisualFeatures(null);
    setAiExplanation(null);
    setSessionHistory([]);
    setAgentResponse(null);
    setAgentExecutionTrace([]);
    addToast({
      type: 'info',
      title: 'Filters Reset',
      message: 'All discovery filters have been reset.'
    });
  }, [addToast]);

  const triggerCheckoutCelebration = useCallback(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  // Composable Filtering Engine
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query
    if (filters.searchQuery && filters.searchQuery.trim() !== '') {
      const tokens = filters.searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
      result = result.filter(product => {
        const searchBlob = [
          product.name,
          product.brand,
          product.category,
          product.subcategory,
          product.description,
          product.material,
          ...(product.features || []),
          ...(product.tags || []),
          ...(product.occasion || []),
          ...(product.style || [])
        ]
          .join(' ')
          .toLowerCase();

        return tokens.every(token => searchBlob.includes(token));
      });
    }

    // 2. Category Filter
    if (filters.categories && filters.categories.length > 0) {
      const cats = filters.categories.map(c => c.toLowerCase());
      result = result.filter(
        p =>
          cats.includes(p.category.toLowerCase()) ||
          (p.tags && p.tags.some(t => cats.includes(t.toLowerCase())))
      );
    }

    // 3. Price Range
    if (filters.priceRange) {
      const [minP, maxP] = filters.priceRange;
      result = result.filter(p => p.price >= minP && p.price <= maxP);
    }

    // 4. Waterproof / Water-Resistant
    if (filters.waterproofOnly) {
      result = result.filter(
        p =>
          p.attributes?.waterproof === true ||
          p.attributes?.weatherRating === 'Waterproof' ||
          (p.features && p.features.some(f => f.toLowerCase().includes('waterproof')))
      );
    }

    // 5. In Stock Only
    if (filters.inStockOnly) {
      result = result.filter(p => p.stockStatus === 'IN_STOCK' || p.stockStatus === 'LOW_STOCK');
    }

    // 6. Min Rating
    if (filters.minRating > 0) {
      result = result.filter(p => p.rating >= filters.minRating);
    }

    // 7. Min AI Score
    if (filters.minAiScore > 0) {
      result = result.filter(p => (p.aiScore || 0) >= filters.minAiScore);
    }

    // 8. Colors
    if (filters.colors && filters.colors.length > 0) {
      const selectedColors = filters.colors.map(c => c.toLowerCase());
      result = result.filter(p =>
        p.colors?.some(c =>
          typeof c === 'string'
            ? selectedColors.some(sc => c.toLowerCase().includes(sc))
            : selectedColors.some(sc => (c as any).name?.toLowerCase().includes(sc))
        )
      );
    }

    // 9. Sizes
    if (filters.sizes && filters.sizes.length > 0) {
      result = result.filter(
        p =>
          p.availableSizes?.some(s => filters.sizes.includes(s)) ||
          p.sizes?.some(s =>
            typeof s === 'string' ? filters.sizes.includes(s) : filters.sizes.includes((s as any).size)
          )
      );
    }

    // 10. Occasion
    if (filters.occasions && filters.occasions.length > 0) {
      const occs = filters.occasions.map(o => o.toLowerCase());
      result = result.filter(
        p =>
          p.occasion?.some(o => occs.some(req => o.toLowerCase().includes(req))) ||
          p.tags?.some(t => occs.some(req => t.toLowerCase().includes(req)))
      );
    }

    // Sorting
    return productService.sortProducts(result, filters.sortOption);
  }, [products, filters]);

  return (
    <ShopContext.Provider
      value={{
        products,
        categories,
        filteredProducts,
        isLoading,
        activeTab,
        setActiveTab,
        selectedProduct,
        setSelectedProduct,
        isQuickViewOpen,
        setIsQuickViewOpen,
        openQuickView,
        openProductDetail,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartCount,
        wishlist,
        isWishlistOpen,
        setIsWishlistOpen,
        toggleWishlist,
        isInWishlist,
        moveWishlistToCart,
        userProfile,
        resetUserProfile,
        agentExecutionTrace,
        agentResponse,
        suggestedFollowUps,
        filters,
        setFilters,
        resetFilters,
        activeIntent,
        currentShoppingIntent,
        isUnderstandingIntent,
        intentLoadingStep,
        aiExplanation,
        activeVisualFeatures,
        removeVisualConstraint,
        removeIntentConstraint,
        applyNaturalLanguageSearch,
        executeAgentQuery,
        setSearchQuery,
        toasts,
        addToast,
        removeToast,
        formatPrice,
        triggerCheckoutCelebration,
        recentlyViewed,
        checkStock
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
