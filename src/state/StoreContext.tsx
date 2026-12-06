/**
 * NurseVerse V3 — Store state (local library only).
 *
 * The store is NOT a shop: no payment is ever processed, nothing is
 * shipped, and no order leaves the device. "Checkout" only saves the
 * cart items into the on-device library for study reference. Catalog
 * prices are reference/example prices from the design reference, not
 * offers for sale; ratings/review counts in the catalog data are demo
 * values and are not displayed. Premium checkout (goal 12) stays OFF
 * in featureFlags until a real payment provider exists — no copy may
 * promise a subscription that cannot be bought.
 * State is persisted to AsyncStorage, following the ProgressContext
 * pattern (try/catch, load-then-save with a hasLoadedRef guard).
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORE_PRODUCTS } from '../data/store';
import type { StoreProduct } from '../data/types';

export type Cart = Record<string, number>;

export interface ReceiptItem {
  productId: string;
  qty: number;
}

export interface Receipt {
  items: ReceiptItem[];
  total: number;
  dateISO: string;
}

export const STORE_STORAGE_KEY = '@nurseverse/store/v1';

/** Sanity cap so a stuck stepper cannot create absurd local quantities. */
export const MAX_CART_QTY = 99;

const KNOWN_PRODUCT_IDS = new Set(STORE_PRODUCTS.map((p) => p.id));

/** Pure helper: only catalog products can enter cart/wishlist/library. */
export function isKnownProduct(productId: string): boolean {
  return KNOWN_PRODUCT_IDS.has(productId);
}

/** Pure helper: cart total using the sale price only (originalPrice ignored). */
export function cartTotal(cart: Cart, products: StoreProduct[]): number {
  const byId = new Map(products.map((p) => [p.id, p]));
  let total = 0;
  for (const [productId, qty] of Object.entries(cart)) {
    const product = byId.get(productId);
    const q = Math.floor(qty);
    if (!product || !Number.isFinite(q) || q <= 0) continue;
    total += product.price * q;
  }
  // Round to cents to avoid floating-point artefacts (e.g. 34.99 * 2).
  return Math.round(total * 100) / 100;
}

/** Pure helper: the product ids a checkout would move into the library. */
export function checkoutCart(cart: Cart): string[] {
  return Object.entries(cart)
    .filter(([, qty]) => Math.floor(qty) > 0)
    .map(([productId]) => productId);
}

/** Pure helper: merge owned ids with newly checked-out ids, de-duplicated. */
export function mergeIntoLibrary(library: string[], ownedIds: string[]): string[] {
  const next = new Set(library);
  ownedIds.forEach((id) => next.add(id));
  return Array.from(next);
}

/** Pure helper: add or remove a product id from a wishlist id list. */
export function toggleWishlistId(wishlist: string[], productId: string): string[] {
  return wishlist.includes(productId)
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];
}

/** Pure helper: whole-percentage discount of a product, 0 when there is none. */
export function discountPct(product: StoreProduct): number {
  const original = product.originalPrice;
  if (original === undefined || original <= product.price || original <= 0) return 0;
  return Math.round(((original - product.price) / original) * 100);
}

/** Pure helper: every product with a real discount, best discount first. */
export function specialOffers(products: StoreProduct[]): StoreProduct[] {
  return products
    .filter((p) => discountPct(p) > 0)
    .sort((a, b) => discountPct(b) - discountPct(a));
}

export interface StoreContextValue {
  loaded: boolean;
  cart: Cart;
  library: string[];
  wishlist: string[];
  cartCount: number;
  cartTotalPrice: number;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  /** qty <= 0 removes the item from the cart. */
  setQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  /** Saves cart items to the local library, clears the cart, returns a receipt. No payment. */
  checkoutLocal: () => Receipt;
  isOwned: (productId: string) => boolean;
  removeFromLibrary: (productId: string) => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | null>(null);

interface PersistedStore {
  cart: Cart;
  library: string[];
  wishlist: string[];
}

function parsePersisted(raw: string | null): PersistedStore | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return null;
    const p = parsed as Partial<PersistedStore>;
    const cart: Cart = {};
    if (p.cart && typeof p.cart === 'object') {
      for (const [id, qty] of Object.entries(p.cart)) {
        const q = Math.floor(Number(qty));
        if (isKnownProduct(id) && Number.isFinite(q) && q > 0) cart[id] = Math.min(MAX_CART_QTY, q);
      }
    }
    return {
      cart,
      library: Array.isArray(p.library)
        ? p.library.filter((id): id is string => typeof id === 'string')
        : [],
      wishlist: Array.isArray(p.wishlist)
        ? p.wishlist.filter((id): id is string => typeof id === 'string')
        : [],
    };
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [library, setLibrary] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const persisted = parsePersisted(await AsyncStorage.getItem(STORE_STORAGE_KEY));
        if (!cancelled && persisted) {
          setCart(persisted.cart);
          setLibrary(persisted.library);
          setWishlist(persisted.wishlist);
        }
      } catch {
        // Storage unavailable — start empty.
      } finally {
        if (!cancelled) {
          hasLoadedRef.current = true;
          setLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    (async () => {
      try {
        await AsyncStorage.setItem(STORE_STORAGE_KEY, JSON.stringify({ cart, library, wishlist }));
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    })();
  }, [cart, library, wishlist]);

  const addToCart = useCallback((productId: string) => {
    if (!isKnownProduct(productId)) return;
    setCart((prev) => ({
      ...prev,
      [productId]: Math.min(MAX_CART_QTY, (prev[productId] ?? 0) + 1),
    }));
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => {
      if (!(productId in prev)) return prev;
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const setQuantity = useCallback((productId: string, qty: number) => {
    if (!isKnownProduct(productId)) return;
    const q = Math.min(MAX_CART_QTY, Math.floor(qty));
    setCart((prev) => {
      if (q <= 0) {
        if (!(productId in prev)) return prev;
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: q };
    });
  }, []);

  const clearCart = useCallback(() => setCart({}), []);

  const checkoutLocal = useCallback((): Receipt => {
    const items: ReceiptItem[] = Object.entries(cart)
      .filter(([, qty]) => Math.floor(qty) > 0)
      .map(([productId, qty]) => ({ productId, qty: Math.floor(qty) }));
    const receipt: Receipt = {
      items,
      total: cartTotal(cart, STORE_PRODUCTS),
      dateISO: new Date().toISOString(),
    };
    setLibrary((prev) => mergeIntoLibrary(prev, items.map((i) => i.productId)));
    setCart({});
    return receipt;
  }, [cart]);

  const isOwned = useCallback((productId: string) => library.includes(productId), [library]);

  const removeFromLibrary = useCallback((productId: string) => {
    setLibrary((prev) => prev.filter((id) => id !== productId));
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    if (!isKnownProduct(productId)) return;
    setWishlist((prev) => toggleWishlistId(prev, productId));
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + Math.max(0, Math.floor(qty)), 0),
    [cart],
  );
  const cartTotalPrice = useMemo(() => cartTotal(cart, STORE_PRODUCTS), [cart]);

  const value = useMemo<StoreContextValue>(
    () => ({
      loaded,
      cart,
      library,
      wishlist,
      cartCount,
      cartTotalPrice,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      checkoutLocal,
      isOwned,
      removeFromLibrary,
      toggleWishlist,
      isWishlisted,
    }),
    [
      loaded,
      cart,
      library,
      wishlist,
      cartCount,
      cartTotalPrice,
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
      checkoutLocal,
      isOwned,
      removeFromLibrary,
      toggleWishlist,
      isWishlisted,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return ctx;
}
