// AsyncStorage mock FIRST: StoreContext imports AsyncStorage, whose native
// module is null under Jest (same pattern as src/__tests__/navigation.test.tsx).
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import { toggleWishlistId } from './StoreContext';

describe('toggleWishlistId', () => {
  it('adds an id that is absent and removes one that is present', () => {
    expect(toggleWishlistId([], 'p1')).toEqual(['p1']);
    expect(toggleWishlistId(['p1', 'p2'], 'p1')).toEqual(['p2']);
    expect(toggleWishlistId(['p1'], 'p2')).toEqual(['p1', 'p2']);
  });
});
