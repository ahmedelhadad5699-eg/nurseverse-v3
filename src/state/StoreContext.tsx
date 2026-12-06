/**
 * NurseVerse V3 — Store state (local library only).
 *
 * The store is NOT a shop: no payment is ever processed, nothing is
 * shipped, and no order leaves the device. "Checkout" only saves the
 * cart items into the on-device library for study reference. Catalog
 * prices are example reference prices for planning, not offers for
 * sale; the catalog carries no brands, ratings, reviews or discounts
 * (src/data/store.ts). Premium checkout (goal 12) stays OFF in
 * featureFlags until a real payment provider exists — no copy may
 * promise a subscription that cannot be bought. Phase 8 adds the
 * readiness flow up to the payment boundary (src/commerce/readiness.ts):
 * a local order draft, a subscription intent, and owner readiness
 * settings — all on-device, none of them a sale, a reservation, or a
 * subscription.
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
import { isFeatureEnabled } from '../config/featureFlags';
import {
  buildOrderDraft,
  buildSubscriptionIntent,
  parseOrderDraft,
  parseOwnerCommerceSettings,
  parseSubscriptionIntent,
  refreshOrderDraft,
  DEFAULT_OWNER_COMMERCE_SETTINGS,
  NO_SUBSCRIPTION_INTENT,
  type OrderDraft,
  type OwnerCommerceSettings,
  type SubscriptionIntent,
} from '../commerce/readiness';

export type { OrderDraft, OwnerCommerceSettings, SubscriptionIntent };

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

/** Pure helper: reference total of a cart (never charged). */
export function cartTotal(cart: Cart, products: StoreProduct[]): number {
  const byId = new Map(products.map((p) => [p.id, p]));
  let total = 0;
  for (const [productId, qty] of Object.entries(cart)) {
    const product = byId.get(productId);
    const q = Math.floor(qty);
    if (!product || !Number.isFinite(q) || q <= 0) continue;
    total += product.referencePrice * q;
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
  /** On-device "tell me if premium launches" marker. Never sent, buys nothing. */
  premiumInterest: boolean;
  setPremiumInterest: (interested: boolean) => void;
  /** Owner readiness gates (device-only; build flags still lock checkout). */
  ownerCommerceSettings: OwnerCommerceSettings;
  updateOwnerCommerceSetting: (key: keyof OwnerCommerceSettings, value: boolean) => void;
  /** Local order draft prepared from the cart. Blocked until every gate opens. */
  orderDraft: OrderDraft | null;
  prepareOrderDraft: () => OrderDraft | null;
  clearOrderDraft: () => void;
  /** Premium intent stopped at the payment boundary. */
  subscriptionIntent: SubscriptionIntent;
  /** Clear every in-memory store record (full local reset / deletion). */
  clearAllStore: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

interface PersistedStore {
  cart: Cart;
  library: string[];
  wishlist: string[];
  premiumInterest?: boolean;
  ownerCommerceSettings?: OwnerCommerceSettings;
  orderDraft?: OrderDraft | null;
  subscriptionIntent?: SubscriptionIntent;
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
      // Unknown ids (e.g. from an older catalog) never resurrect.
      library: Array.isArray(p.library)
        ? p.library.filter(
            (id): id is string => typeof id === 'string' && isKnownProduct(id),
          )
        : [],
      wishlist: Array.isArray(p.wishlist)
        ? p.wishlist.filter(
            (id): id is string => typeof id === 'string' && isKnownProduct(id),
          )
        : [],
      premiumInterest: p.premiumInterest === true,
      ownerCommerceSettings: parseOwnerCommerceSettings(p.ownerCommerceSettings),
      orderDraft: parseOrderDraft(p.orderDraft),
      subscriptionIntent: parseSubscriptionIntent(p.subscriptionIntent),
    };
  } catch {
    return null;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [library, setLibrary] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [premiumInterest, setPremiumInterestState] = useState(false);
  const [ownerCommerceSettings, setOwnerCommerceSettings] = useState<OwnerCommerceSettings>({
    ...DEFAULT_OWNER_COMMERCE_SETTINGS,
  });
  const [orderDraft, setOrderDraft] = useState<OrderDraft | null>(null);
  const [subscriptionIntent, setSubscriptionIntent] =
    useState<SubscriptionIntent>(NO_SUBSCRIPTION_INTENT);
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
          const settings =
            persisted.ownerCommerceSettings ?? { ...DEFAULT_OWNER_COMMERCE_SETTINGS };
          setOwnerCommerceSettings(settings);
          // Re-evaluate stored drafts/intents against today's gates so a
          // stale "ready" can never survive a flag or setting change.
          setOrderDraft(
            refreshOrderDraft(
              persisted.orderDraft ?? null,
              settings,
              isFeatureEnabled('suppliesCheckout'),
              new Date().toISOString(),
            ),
          );
          const intent = persisted.subscriptionIntent ?? NO_SUBSCRIPTION_INTENT;
          const interested = persisted.premiumInterest === true || intent.status !== 'none';
          setPremiumInterestState(interested);
          setSubscriptionIntent(
            buildSubscriptionIntent({
              interested,
              settings,
              buildEnabled: isFeatureEnabled('premiumCheckout'),
              nowISO: intent.updatedAtISO ?? new Date().toISOString(),
            }),
          );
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
        await AsyncStorage.setItem(
          STORE_STORAGE_KEY,
          JSON.stringify({
            cart,
            library,
            wishlist,
            premiumInterest,
            ownerCommerceSettings,
            orderDraft,
            subscriptionIntent,
          }),
        );
      } catch {
        // Storage unavailable — state stays in memory only.
      }
    })();
  }, [cart, library, wishlist, premiumInterest, ownerCommerceSettings, orderDraft, subscriptionIntent]);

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

  const updateOwnerCommerceSetting = useCallback(
    (key: keyof OwnerCommerceSettings, value: boolean) => {
      setOwnerCommerceSettings((prev) => {
        const next = { ...prev, [key]: value };
        const nowISO = new Date().toISOString();
        setOrderDraft((draft) =>
          refreshOrderDraft(draft, next, isFeatureEnabled('suppliesCheckout'), nowISO),
        );
        setSubscriptionIntent((intent) =>
          buildSubscriptionIntent({
            interested: intent.status !== 'none',
            settings: next,
            buildEnabled: isFeatureEnabled('premiumCheckout'),
            nowISO,
          }),
        );
        return next;
      });
    },
    [],
  );

  const prepareOrderDraft = useCallback((): OrderDraft | null => {
    const items = Object.entries(cart)
      .filter(([id, qty]) => isKnownProduct(id) && Math.floor(qty) > 0)
      .map(([productId, qty]) => ({ productId, qty: Math.floor(qty) }));
    const draft = buildOrderDraft({
      items,
      referenceTotal: cartTotal(cart, STORE_PRODUCTS),
      settings: ownerCommerceSettings,
      buildEnabled: isFeatureEnabled('suppliesCheckout'),
      nowISO: new Date().toISOString(),
      existing: orderDraft,
    });
    setOrderDraft(draft);
    return draft;
  }, [cart, ownerCommerceSettings, orderDraft]);

  const clearOrderDraft = useCallback(() => setOrderDraft(null), []);

  const setPremiumInterest = useCallback(
    (interested: boolean) => {
      setPremiumInterestState(interested);
      setSubscriptionIntent(
        buildSubscriptionIntent({
          interested,
          settings: ownerCommerceSettings,
          buildEnabled: isFeatureEnabled('premiumCheckout'),
          nowISO: new Date().toISOString(),
        }),
      );
    },
    [ownerCommerceSettings],
  );

  const clearAllStore = useCallback(() => {
    setCart({});
    setLibrary([]);
    setWishlist([]);
    setPremiumInterestState(false);
    setOwnerCommerceSettings({ ...DEFAULT_OWNER_COMMERCE_SETTINGS });
    setOrderDraft(null);
    setSubscriptionIntent(NO_SUBSCRIPTION_INTENT);
  }, []);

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
      premiumInterest,
      setPremiumInterest,
      ownerCommerceSettings,
      updateOwnerCommerceSetting,
      orderDraft,
      prepareOrderDraft,
      clearOrderDraft,
      subscriptionIntent,
      clearAllStore,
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
      premiumInterest,
      setPremiumInterest,
      ownerCommerceSettings,
      updateOwnerCommerceSetting,
      orderDraft,
      prepareOrderDraft,
      clearOrderDraft,
      subscriptionIntent,
      clearAllStore,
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
