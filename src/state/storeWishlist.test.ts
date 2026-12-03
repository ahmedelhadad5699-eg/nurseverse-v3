// AsyncStorage mock FIRST: StoreContext imports AsyncStorage, whose native
// module is null under Jest (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import { discountPct, specialOffers, toggleWishlistId } from './StoreContext';
import { STORE_PRODUCTS } from '../data/store';

describe('toggleWishlistId', () => {
  it('adds an id that is absent and removes one that is present', () => {
    expect(toggleWishlistId([], 'p1')).toEqual(['p1']);
    expect(toggleWishlistId(['p1', 'p2'], 'p1')).toEqual(['p2']);
    expect(toggleWishlistId(['p1'], 'p2')).toEqual(['p1', 'p2']);
  });
});

describe('specialOffers — real discounts only', () => {
  it('returns every product with a higher original price, best discount first', () => {
    const offers = specialOffers(STORE_PRODUCTS);
    // All 8 catalog products have originalPrice > price (real data).
    expect(offers).toHaveLength(8);
    expect(offers[0].id).toBe('p5'); // Nurse Badge Reel: 7.99 vs 12.99 ≈ 38% off
    expect(discountPct(offers[0])).toBe(38);
  });
  it('excludes products with no discount and gives them 0%', () => {
    const noDiscount = { ...STORE_PRODUCTS[0], originalPrice: undefined };
    expect(specialOffers([noDiscount])).toEqual([]);
    expect(discountPct(noDiscount)).toBe(0);
    const samePrice = { ...STORE_PRODUCTS[0], originalPrice: STORE_PRODUCTS[0].price };
    expect(discountPct(samePrice)).toBe(0);
  });
});
