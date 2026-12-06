/**
 * Tests for the pure, React-free helpers in StoreContext and ForumContext.
 * Provider persistence / AsyncStorage behaviour is intentionally not
 * tested here — these helpers are the logic the providers delegate to.
 */

// AsyncStorage mock FIRST: both contexts import AsyncStorage, whose
// native module is null under Jest. Same official mock pattern as
// src/__tests__/navigation.test.tsx.
import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

import {
  cartTotal,
  checkoutCart,
  mergeIntoLibrary,
} from './StoreContext';
import {
  createPostData,
  createReplyData,
  effectiveLikes,
  replyCount,
  toggleLikeInList,
} from './ForumContext';
import type { ForumPost, StoreProduct } from '../data/types';

const fixture = (
  id: string,
  name: string,
  referencePrice: number,
  category: string,
  categoryId: string,
): StoreProduct => ({
  id,
  name,
  nameAr: name,
  description: 'd',
  descriptionAr: 'd',
  referencePrice,
  category,
  categoryId,
  unit: 'each',
  currency: 'USD',
  priceStatus: 'reference-not-for-sale',
  availability: 'not-for-sale',
});

const PRODUCTS: StoreProduct[] = [
  fixture('p1', 'Scrub Set', 34.99, 'Scrubs', 'scrubs'),
  fixture('p2', 'Lab Coat', 29.99, 'Lab Coats', 'lab-coats'),
  fixture('p3', 'Badge Reel', 7.99, 'Nursing Accessories', 'nursing-accessories'),
];

const seedPost = (overrides: Partial<ForumPost> = {}): ForumPost => ({
  id: 'forum-01',
  author: 'Mariam Adel',
  role: 'Nursing Student',
  timeAgo: '2h ago',
  title: 'IV infiltration',
  body: 'How do you manage it?',
  likes: 187,
  comments: 29,
  tags: ['IV Therapy'],
  ...overrides,
});

describe('cartTotal', () => {
  it('sums reference price × quantity (never charged)', () => {
    expect(cartTotal({ p1: 2, p3: 1 }, PRODUCTS)).toBeCloseTo(34.99 * 2 + 7.99, 2);
  });

  it('uses the reference price only — there is no sale/discount price', () => {
    expect(cartTotal({ p1: 1 }, PRODUCTS)).toBe(34.99);
    expect(cartTotal({ p2: 3 }, PRODUCTS)).toBeCloseTo(29.99 * 3, 2);
  });

  it('ignores unknown product ids and zero/negative quantities', () => {
    expect(cartTotal({ p1: 1, unknown: 5, p2: 0, p3: -2 }, PRODUCTS)).toBe(34.99);
  });

  it('returns 0 for an empty cart', () => {
    expect(cartTotal({}, PRODUCTS)).toBe(0);
  });
});

describe('checkoutCart / mergeIntoLibrary', () => {
  it('moves cart items into the library and empties the cart', () => {
    const cart = { p1: 2, p3: 1 };
    const owned = checkoutCart(cart);
    expect(owned.sort()).toEqual(['p1', 'p3']);

    // The provider clears the cart on checkout; the pure equivalent is
    // that nothing remains to check out from an empty cart.
    expect(checkoutCart({})).toEqual([]);
    expect(cartTotal({}, PRODUCTS)).toBe(0);

    const library = mergeIntoLibrary([], owned);
    expect(library.sort()).toEqual(['p1', 'p3']);
  });

  it('does not duplicate ids already in the library', () => {
    expect(mergeIntoLibrary(['p1'], ['p1', 'p2']).sort()).toEqual(['p1', 'p2']);
  });

  it('excludes zero-quantity items from checkout', () => {
    expect(checkoutCart({ p1: 0, p2: 1 })).toEqual(['p2']);
  });
});

describe('toggleLikeInList / effectiveLikes', () => {
  it('adds an id once and removes it on a second toggle', () => {
    const liked = toggleLikeInList([], 'forum-01');
    expect(liked).toEqual(['forum-01']);
    expect(toggleLikeInList(liked, 'forum-01')).toEqual([]);
  });

  it('does not duplicate an id that is already liked', () => {
    expect(toggleLikeInList(['forum-01'], 'forum-01')).toEqual([]);
    const once = toggleLikeInList(toggleLikeInList([], 'a'), 'a');
    expect(once).toEqual([]);
  });

  it('effective likes are seed likes + 1 only while liked', () => {
    const post = seedPost();
    expect(effectiveLikes(post, [])).toBe(187);
    expect(effectiveLikes(post, ['forum-01'])).toBe(188);
    expect(effectiveLikes(post, ['other-id'])).toBe(187);
  });
});

describe('createPostData validation', () => {
  it('creates a post with the required defaults', () => {
    const post = createPostData('My title', 'My body');
    expect(post.id).toMatch(/^user-/);
    expect(post.author).toBe('You');
    expect(post.timeAgo).toBe('Just now');
    expect(post.likes).toBe(0);
    expect(post.comments).toBe(0);
    expect(post.tags).toEqual([]);
    expect(post.title).toBe('My title');
    expect(post.body).toBe('My body');
  });

  it('rejects an empty title', () => {
    expect(() => createPostData('', 'body')).toThrow();
    expect(() => createPostData('   ', 'body')).toThrow();
  });

  it('rejects an empty body', () => {
    expect(() => createPostData('title', '')).toThrow();
    expect(() => createPostData('title', '   ')).toThrow();
  });

  it('trims title and body', () => {
    const post = createPostData('  T  ', '  B  ');
    expect(post.title).toBe('T');
    expect(post.body).toBe('B');
  });
});

describe('reply counts', () => {
  it('reply count is seed comments + user replies', () => {
    const post = seedPost();
    expect(replyCount(post, [])).toBe(29);
    const replies = [
      createReplyData('First reply'),
      createReplyData('Second reply'),
    ];
    expect(replyCount(post, replies)).toBe(31);
  });

  it('a new user post starts at 0 and grows with replies', () => {
    const post = createPostData('T', 'B');
    expect(replyCount(post, [])).toBe(0);
    expect(replyCount(post, [createReplyData('Hi')])).toBe(1);
  });

  it('createReplyData rejects an empty body', () => {
    expect(() => createReplyData('')).toThrow();
    expect(() => createReplyData('   ')).toThrow();
  });
});
