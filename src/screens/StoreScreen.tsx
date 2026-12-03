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
import { useStore, specialOffers, discountPct, type Receipt } from '../state/StoreContext';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface StoreScreenProps {
  navigation?: AppNavigation;
}

export default function StoreScreen({ navigation }: StoreScreenProps) {
  const [category, setCategory] = useState('All');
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
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={13} color={COLORS.warning} />
              <Text style={styles.productRating}>
                {' '}
                {product.rating} ({product.reviews})
              </Text>
            </View>
            {owned ? <Text style={styles.ownedLabel}>In your library ✓</Text> : null}
          </View>
          <View style={styles.badgeColumn}>
            {product.tag ? <Text style={styles.badge}>{product.tag}</Text> : null}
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
          <Text style={styles.price}>
            ${product.price.toFixed(2)}
            {product.originalPrice !== undefined ? (
              <Text style={styles.oldPrice}> ${product.originalPrice.toFixed(2)}</Text>
            ) : null}
          </Text>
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
      subtitle="Everything you need for your nursing journey. Local library only — no payment."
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
            accessibilityLabel="Shop now — browse all products"
          >
            <Text style={styles.shopNowText}>Shop Now  →</Text>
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
          Local library only — no payment is processed and nothing is shipped; items are saved on
          this device for study reference.
        </Text>
      </Card>

      {receipt ? (
        <Card style={styles.receiptCard}>
          <Text style={styles.receiptTitle}>Saved to your library ✓</Text>
          <Text style={styles.receiptText}>
            {receipt.items.length} item{receipt.items.length === 1 ? '' : 's'} saved · Total
            ${receipt.total.toFixed(2)} · {new Date(receipt.dateISO).toLocaleString()}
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
            <Text style={styles.cartTotalLabel}>Total</Text>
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
          Reference prices only — checkout saves items to your on-device library; no payment is
          ever processed.
        </Text>
      </Card>
      {offers.map((product) => (
        <Card key={`offer-${product.id}`} style={styles.productCard}>
          <View style={styles.productTop}>
            <View style={styles.productText}>
              <Text style={styles.productName}>{product.name}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={13} color={COLORS.warning} />
                <Text style={styles.productRating}>
                  {' '}
                  {product.rating} ({product.reviews})
                </Text>
              </View>
            </View>
            <Text style={styles.discountBadge}>-{discountPct(product)}%</Text>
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
