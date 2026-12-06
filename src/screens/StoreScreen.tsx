import { DetailFrame } from '../ui/PageShell';
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { STORE_CATEGORIES, STORE_PRODUCTS } from '../data/store';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const CATEGORY_ICONS: Record<string, IconName> = {
  'Medical Supplies': 'medkit-outline',
  Scrubs: 'shirt-outline',
  'Lab Coats': 'flask-outline',
  'Nursing Accessories': 'bag-handle-outline',
  'Health & Wellness': 'fitness-outline',
  'Books & Study Tools': 'book-outline',
  'Personal Care': 'sparkles-outline',
  'Clinic Essentials': 'bandage-outline',
};
import type { StoreProduct } from '../data/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import { useStore, specialOffers, type Receipt } from '../state/StoreContext';
import { isFeatureEnabled } from '../config/featureFlags';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface StoreScreenProps {
  navigation?: AppNavigation;
}

export function StoreManage({ navigation, initialCategory = 'All' }: StoreScreenProps & { initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const store = useStore();
  const { cart, library, cartCount, cartTotalPrice } = store;

  const visible =
    category === 'All'
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((p) => p.category === category);

  const cartItems = STORE_PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0);
  const libraryItems = STORE_PRODUCTS.filter((p) => library.includes(p.id));
  const offers = specialOffers(STORE_PRODUCTS);
  const wishlistItems = STORE_PRODUCTS.filter((p) => store.wishlist.includes(p.id));

  const handleCheckout = () => {
    if (cartCount === 0) return;
    setReceipt(store.checkoutLocal());
  };

  const renderProduct = (product: StoreProduct) => {
    const qty = cart[product.id] ?? 0;
    const owned = store.isOwned(product.id);
    return (
      <Card key={product.id} style={styles.productCard}>
        <View style={styles.productTop}>
          <View style={styles.productText}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productSub}>{product.description}</Text>
            {product.descriptionAr ? (
              <Text style={styles.productSubAr}>{product.descriptionAr}</Text>
            ) : null}
            {owned ? <Text style={styles.ownedLabel}>In your library ✓</Text> : null}
          </View>
          <View style={styles.badgeColumn}>
            <TouchableOpacity
              onPress={() => store.toggleWishlist(product.id)}
              accessibilityLabel={
                store.isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'
              }
            >
              <Ionicons
                name={store.isWishlisted(product.id) ? 'heart' : 'heart-outline'}
                size={20}
                color={store.isWishlisted(product.id) ? COLORS.cyan : COLORS.muted}
              />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.productBottom}>
          <View>
            <Text style={styles.price}>
              ${product.price.toFixed(2)}
              {product.originalPrice !== undefined ? (
                <Text style={styles.oldPrice}> ${product.originalPrice.toFixed(2)}</Text>
              ) : null}
            </Text>
            <Text style={styles.referencePriceNote}>Reference price — not for sale</Text>
          </View>
          {qty === 0 ? (
            <TouchableOpacity style={styles.addButton} onPress={() => store.addToCart(product.id)}>
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.stepper}>
              <TouchableOpacity
                style={styles.stepButton}
                onPress={() => store.setQuantity(product.id, qty - 1)}
                accessibilityLabel={`Decrease quantity of ${product.name}`}
              >
                <Text style={styles.stepButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepQty}>{qty}</Text>
              <TouchableOpacity
                style={styles.stepButton}
                onPress={() => store.setQuantity(product.id, qty + 1)}
                accessibilityLabel={`Increase quantity of ${product.name}`}
              >
                <Text style={styles.stepButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Card>
    );
  };

  return (
    <ScreenShell
      title="Store"
      subtitle="Reference catalog and local library only — nothing here is for sale and no payment is taken."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <ImageBackground
        source={require('../../assets/hero-store.png')}
        style={styles.heroBanner}
        imageStyle={styles.heroBannerImage}
      >
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>
            Everything You Need for Your{'\n'}<Text style={styles.heroAccent}>Nursing Journey</Text>
          </Text>
          <Text style={styles.heroSub}>Medical supplies · Scrubs · Lab coats{'\n'}and more…</Text>
          <TouchableOpacity
            style={styles.shopNowButton}
            onPress={() => setCategory('All')}
            accessibilityLabel="Browse the reference catalog"
          >
            <Text style={styles.shopNowText}>Browse catalog  →</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
      <View style={styles.heroPerks}>
        <Text style={styles.heroPerk}>Saved on this device</Text>
        <Text style={styles.heroPerk}>No payment</Text>
        <Text style={styles.heroPerk}>Study reference</Text>
      </View>

      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          Reference catalog only — these products and prices are examples from the design
          reference, not offers for sale. No payment is processed and nothing is shipped; saving
          an item only stores it in your on-device library for study reference.
        </Text>
        <Text style={styles.localNoteAr}>
          كتالوج مرجعي فقط — المنتجات والأسعار أمثلة وليست للبيع، ولا يتم أي دفع أو شحن.
        </Text>
      </Card>

      {receipt ? (
        <Card style={styles.receiptCard}>
          <Text style={styles.receiptTitle}>Saved to your library ✓</Text>
          <Text style={styles.receiptText}>
            {receipt.items.length} item{receipt.items.length === 1 ? '' : 's'} saved · Reference
            total ${receipt.total.toFixed(2)} (not charged) ·{' '}
            {new Date(receipt.dateISO).toLocaleString()}
          </Text>
          <Text style={styles.receiptText}>
            No payment was processed — the items are stored on this device only.
          </Text>
          <TouchableOpacity style={styles.dismissButton} onPress={() => setReceipt(null)}>
            <Text style={styles.dismissButtonText}>Dismiss</Text>
          </TouchableOpacity>
        </Card>
      ) : null}

      <SectionHeader title={`Cart (${cartCount})`} />
      {cartItems.length === 0 ? (
        <EmptyState title="Your cart is empty" message="Add items below to save them to your library." />
      ) : (
        <Card style={styles.cartCard}>
          {cartItems.map((product) => {
            const qty = cart[product.id] ?? 0;
            return (
              <View key={product.id} style={styles.cartLine}>
                <View style={styles.cartLineText}>
                  <Text style={styles.cartLineName}>{product.name}</Text>
                  <Text style={styles.cartLinePrice}>
                    ${product.price.toFixed(2)} × {qty} = ${(product.price * qty).toFixed(2)}
                  </Text>
                </View>
                <View style={styles.stepper}>
                  <TouchableOpacity
                    style={styles.stepButton}
                    onPress={() => store.setQuantity(product.id, qty - 1)}
                    accessibilityLabel={`Decrease quantity of ${product.name}`}
                  >
                    <Text style={styles.stepButtonText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.stepQty}>{qty}</Text>
                  <TouchableOpacity
                    style={styles.stepButton}
                    onPress={() => store.setQuantity(product.id, qty + 1)}
                    accessibilityLabel={`Increase quantity of ${product.name}`}
                  >
                    <Text style={styles.stepButtonText}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => store.removeFromCart(product.id)}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
          <View style={styles.cartTotalRow}>
            <Text style={styles.cartTotalLabel}>Reference total (not charged)</Text>
            <Text style={styles.cartTotalValue}>${cartTotalPrice.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={handleCheckout}>
            <Text style={sharedStyles.primaryButtonText}>
              Save to my library — no payment
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.clearButton} onPress={store.clearCart}>
            <Text style={styles.clearButtonText}>Clear cart</Text>
          </TouchableOpacity>
        </Card>
      )}

      <SectionHeader title={`My Library (${library.length})`} />
      {libraryItems.length === 0 ? (
        <EmptyState
          title="Your library is empty"
          message="Save items from your cart and they will appear here for study reference."
        />
      ) : (
        libraryItems.map((product) => (
          <Card key={product.id} style={styles.productCard}>
            <View style={styles.productTop}>
              <View style={styles.productText}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productSub}>{product.description}</Text>
              </View>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => store.removeFromLibrary(product.id)}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))
      )}

      <SectionHeader title={`Special Offers (${offers.length})`} />
      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          These are not live offers: the “discounts” are reference prices from the design
          reference. Saving an item only adds it to your on-device library; no payment is ever
          processed and nothing is shipped.
        </Text>
      </Card>
      {offers.map((product) => (
        <Card key={`offer-${product.id}`} style={styles.productCard}>
          <View style={styles.productTop}>
            <View style={styles.productText}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.referencePriceNote}>Reference price — not for sale</Text>
            </View>
          </View>
          <View style={styles.productBottom}>
            <Text style={styles.price}>
              $ {product.price.toFixed(2)}{' '}
              <Text style={styles.originalPrice}>$ {product.originalPrice?.toFixed(2)}</Text>
            </Text>
            <TouchableOpacity
              style={sharedStyles.primaryButton}
              onPress={() => store.addToCart(product.id)}
            >
              <Text style={sharedStyles.primaryButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ))}

      <SectionHeader title={`Wishlist (${store.wishlist.length})`} />
      {wishlistItems.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>
            Your wishlist is empty — tap the heart on any product to save it here.
          </Text>
        </Card>
      ) : (
        wishlistItems.map(renderProduct)
      )}

      <SectionHeader title="Premium" />
      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          {isFeatureEnabled('premiumCheckout')
            ? 'Premium checkout is enabled.'
            : 'Premium is not available yet. There is no subscription to buy and no payment is taken in this app — everything you can open today is already available without paying. This section will only offer a subscription when real checkout exists.'}
        </Text>
        <Text style={styles.localNoteAr}>
          الاشتراك المميز غير متاح بعد — لا يوجد اشتراك للشراء ولا يتم أي دفع داخل التطبيق.
        </Text>
      </Card>

      <SectionHeader
        title="Shop by Category"
        actionLabel={category === 'All' ? undefined : 'View All'}
        onAction={() => setCategory('All')}
      />
      <View style={styles.categoryGrid}>
        {STORE_CATEGORIES.map((c) => {
          const selected = category === c;
          return (
            <TouchableOpacity
              key={c}
              style={[styles.categoryTile, selected && styles.categoryTileSelected]}
              onPress={() => setCategory(selected ? 'All' : c)}
              accessibilityLabel={`${c} category`}
            >
              <View style={styles.categoryIconWrap}>
                <Ionicons name={CATEGORY_ICONS[c] ?? 'medkit-outline'} size={22} color={COLORS.cyan} />
              </View>
              <Text style={styles.categoryName}>{c}</Text>
              <Text style={styles.categoryArrow}>›</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SectionHeader
        title="Featured Products"
        actionLabel={category === 'All' ? undefined : 'View All'}
        onAction={() => setCategory('All')}
      />
      {visible.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>No products in this category yet.</Text>
        </Card>
      ) : (
        visible.map(renderProduct)
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  badgeColumn: {
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  wishlistHeart: {
    color: COLORS.muted,
    fontSize: 22,
  },
  wishlistHeartActive: {
    color: COLORS.cyan,
  },
  discountBadge: {
    color: COLORS.background,
    backgroundColor: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  originalPrice: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textDecorationLine: 'line-through',
  },
  heroBanner: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cyan,
  },
  heroBannerImage: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    padding: SPACING.lg,
    paddingVertical: SPACING.xl,
    backgroundColor: 'rgba(4, 16, 31, 0.35)',
  },
  shopNowButton: {
    marginTop: SPACING.md,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.cyan,
    borderRadius: 999,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
  },
  shopNowText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: FONT_SIZE.md,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  categoryTile: {
    width: '48.5%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  categoryTileSelected: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.surface2,
  },
  categoryIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIcon: {
    fontSize: 18,
  },
  categoryName: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  categoryArrow: {
    color: COLORS.cyan,
    fontSize: 18,
    fontWeight: '700',
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
    lineHeight: 28,
  },
  heroAccent: {
    color: COLORS.cyan,
  },
  heroSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    marginTop: SPACING.sm,
  },
  heroPerks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginTop: SPACING.md,
  },
  heroPerk: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  localNote: {
    marginTop: SPACING.md,
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
  },
  localNoteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  localNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  referencePriceNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  receiptCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.success,
    backgroundColor: COLORS.successDim,
  },
  receiptTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  receiptText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  dismissButton: {
    marginTop: SPACING.md,
    alignSelf: 'flex-start',
  },
  dismissButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  cartCard: {
    marginBottom: SPACING.sm,
  },
  cartLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  cartLineText: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  cartLineName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  cartLinePrice: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  cartTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  cartTotalLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  cartTotalValue: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  clearButton: {
    marginTop: SPACING.sm,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  clearButtonText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  productCard: {
    marginBottom: SPACING.md,
  },
  productTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  productName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  productSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 4,
  },
  productSubAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
    textAlign: 'right',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productRating: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
  },
  ownedLabel: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
  },
  badge: {
    color: COLORS.background,
    backgroundColor: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    alignSelf: 'flex-start',
  },
  productBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  price: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  oldPrice: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    fontWeight: '400',
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: COLORS.cyan,
    borderRadius: 999,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
  },
  addButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    lineHeight: 20,
  },
  stepQty: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  removeButtonText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    paddingVertical: SPACING.md,
  },
});

import DesignCanvas, { Box, DText, Hit } from '../components/DesignCanvas';
import AppShell from '../components/AppShell';

const CS = 1.0554;
const CAT_BOXES: { name: string; x: number; y: number; w: number; h: number }[] = [
  { name: 'Medical Supplies', x: 222, y: 383, w: 166, h: 120 },
  { name: 'Scrubs', x: 401, y: 383, w: 166, h: 120 },
  { name: 'Lab Coats', x: 580, y: 383, w: 163, h: 120 },
  { name: 'Nursing Accessories', x: 222, y: 514, w: 166, h: 115 },
  { name: 'Health & Wellness', x: 401, y: 514, w: 166, h: 115 },
  { name: 'Books & Study Tools', x: 580, y: 514, w: 163, h: 115 },
  { name: 'Personal Care', x: 222, y: 641, w: 166, h: 114 },
  { name: 'Clinic Essentials', x: 401, y: 641, w: 166, h: 114 },
];
const ROW_Y = [900, 1011, 1121, 1231, 1337];

/**
 * Store, laid out 1:1 on design_01 (800 x 1600). Product photos, prices,
 * ratings, category art and the banner are the owner's artwork and match
 * the catalog data. Cart badge, button labels, hearts, sidebar badges and
 * user card are live. The cart, library, offers and checkout screens
 * (all local-only, no payments) open from the cart icon, the search icon,
 * View All, Special Offers and each category.
 */
function StoreScreenDesign({ navigation }: StoreScreenProps) {
  const store = useStore();
  const [mode, setMode] = useState<{ view: 'design' } | { view: 'manage'; category: string }>({ view: 'design' });
  const [notice, setNotice] = useState<string | null>(null);
  if (mode.view === 'manage') {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity
          onPress={() => setMode({ view: 'design' })}
          accessibilityLabel="Back to Store"
          style={{ padding: SPACING.md, flexDirection: 'row', alignItems: 'center' }}
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.cyan} />
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md, marginLeft: 4 }}>Store</Text>
        </TouchableOpacity>
        <StoreManage navigation={navigation} initialCategory={mode.category} />
      </View>
    );
  }
  const manage = (category = 'All') => setMode({ view: 'manage', category });
  const featured = STORE_PRODUCTS.slice(0, 5);
  return (
    <DesignCanvas bg={require('../../assets/design/bg-store.jpg')} designW={800} designH={1600} coordScale={CS}>
      <AppShell navigation={navigation as never} current="Store" hideTabBar />
      <Hit x={210} y={20} w={50} h={48} onPress={() => navigation?.goBack?.()} label="Back" />
      <Hit x={630} y={20} w={50} h={48} onPress={() => manage()} label="Search products" />
      <Hit x={680} y={20} w={60} h={48} onPress={() => manage()} label="Cart" />
      {store.cartCount > 0 ? (
        <Box x={711} y={25} w={20} h={20} style={{ borderRadius: 999, backgroundColor: '#E5383B', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700' }}>{store.cartCount > 9 ? '9+' : String(store.cartCount)}</Text>
        </Box>
      ) : null}
      <Hit x={236} y={206} w={125} h={38} onPress={() => manage()} label="Shop Now" />
      <Hit x={668} y={345} w={75} h={30} onPress={() => manage()} label="View all categories" />
      {CAT_BOXES.map((c) => (
        <Hit key={c.name} x={c.x} y={c.y} w={c.w} h={c.h} onPress={() => manage(c.name)} label={c.name} />
      ))}
      <Hit
        x={580}
        y={641}
        w={163}
        h={114}
        onPress={() => setNotice('Selling products is not available in this local-only app.')}
        label="Add Your Product"
      />
      <Hit x={668} y={782} w={75} h={30} onPress={() => manage()} label="View all products" />
      {featured.map((pr, i) => {
        const y = ROW_Y[i];
        const qty = store.cart[pr.id] ?? 0;
        return (
          <React.Fragment key={pr.id}>
            <Hit x={222} y={y - 78} w={380} h={96} onPress={() => manage(pr.category)} label={pr.name} />
            <Box x={602} y={y - 13} w={20} h={26} style={{ alignItems: 'center', justifyContent: 'center' }}>
              {store.isWishlisted(pr.id) ? <Ionicons name="heart" size={20} color="#FF4D6D" /> : null}
            </Box>
            <Hit x={598} y={y - 18} w={28} h={36} onPress={() => store.toggleWishlist(pr.id)} label={`Wishlist ${pr.name}`} />
            {qty > 0 ? (
              <Box x={640} y={y - 34} w={28} h={16} style={{ borderRadius: 999, backgroundColor: '#04202A', borderWidth: 1, borderColor: '#1FE6F5', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: '#1FE6F5', fontSize: 9, fontWeight: '700' }}>{'\u00D7'}{qty}</Text>
              </Box>
            ) : null}
            <Hit x={633} y={y - 18} w={97} h={36} onPress={() => store.addToCart(pr.id)} label={`Add ${pr.name} to cart`} />
          </React.Fragment>
        );
      })}
      <Hit x={221} y={1373} w={522} h={52} onPress={() => manage()} label="Special Offers" />
      {notice ? (
        <Box x={222} y={1330} w={520} h={40} style={{ backgroundColor: '#071B33', borderRadius: 10, borderWidth: 1, borderColor: '#FFC857', justifyContent: 'center', paddingHorizontal: 10 }}>
          <Text onPress={() => setNotice(null)} style={{ color: '#FFC857', fontSize: 12 }}>{notice}</Text>
        </Box>
      ) : null}
    </DesignCanvas>
  );
}


export default function StoreScreen({ navigation }: StoreScreenProps) {
  return (
    <DetailFrame title="Store" navigation={navigation} current="Store">
      <StoreManage navigation={navigation} initialCategory="All" />
    </DetailFrame>
  );
}
