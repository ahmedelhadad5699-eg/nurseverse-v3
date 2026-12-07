import { DetailFrame } from '../ui/PageShell';
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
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
import { COLORS, FONT_SIZE, SPACING, sharedStyles, blackAlpha } from '../theme';
import { useStore, type Receipt } from '../state/StoreContext';
import { categoryCounts } from '../commerce/catalog';
import PremiumCard from '../commerce/PremiumCard';
import CpdCard from '../commerce/CpdCard';
import { blockerLabel } from '../commerce/readiness';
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
  const counts = categoryCounts();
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
            <Text style={styles.productSubAr}>{product.nameAr}</Text>
            <Text style={styles.productSub}>{product.description}</Text>
            <Text style={styles.productSubAr}>{product.descriptionAr}</Text>
            <Text style={styles.productSub}>Unit: {product.unit} · Not for sale yet</Text>
            {owned ? <Text style={styles.ownedLabel}>In your library ✓</Text> : null}
          </View>
          <View style={styles.badgeColumn}>
            <TouchableOpacity activeOpacity={0.85}
              onPress={() => store.toggleWishlist(product.id)}
              accessibilityLabel={
                store.isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'
              } accessibilityRole="button" accessibilityState={{ selected: store.isWishlisted(product.id) }} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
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
            <Text style={styles.price}>${product.referencePrice.toFixed(2)}</Text>
            <Text style={styles.referencePriceNote}>Reference price — not for sale</Text>
          </View>
          {qty === 0 ? (
            <TouchableOpacity activeOpacity={0.85} style={styles.addButton} onPress={() => store.addToCart(product.id)} accessibilityRole="button">
              <Text style={styles.addButtonText}>Add to Cart</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.stepper}>
              <TouchableOpacity activeOpacity={0.85}
                style={styles.stepButton}
                onPress={() => store.setQuantity(product.id, qty - 1)}
                accessibilityLabel={`Decrease quantity of ${product.name}`} accessibilityRole="button">
                <Text style={styles.stepButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.stepQty}>{qty}</Text>
              <TouchableOpacity activeOpacity={0.85}
                style={styles.stepButton}
                onPress={() => store.setQuantity(product.id, qty + 1)}
                accessibilityLabel={`Increase quantity of ${product.name}`} accessibilityRole="button">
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
      <View style={styles.column}>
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
          <TouchableOpacity activeOpacity={0.85}
            style={styles.shopNowButton}
            onPress={() => setCategory('All')}
            accessibilityLabel="Browse the reference catalog" accessibilityRole="button">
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
          Reference catalog only — generic product types with example planning prices, not offers
          for sale and not verified market prices. No brands, ratings or discounts are shown
          because nothing is being sold. No payment is processed and nothing is shipped; saving
          an item only stores it in your on-device library for study reference. Selling starts
          only if the owner approves it with real inventory, fulfilment and payment.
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
          <TouchableOpacity activeOpacity={0.85} style={styles.dismissButton} onPress={() => setReceipt(null)} accessibilityRole="button">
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
                    ${product.referencePrice.toFixed(2)} × {qty} = ${(product.referencePrice * qty).toFixed(2)}
                  </Text>
                </View>
                <View style={styles.stepper}>
                  <TouchableOpacity activeOpacity={0.85}
                    style={styles.stepButton}
                    onPress={() => store.setQuantity(product.id, qty - 1)}
                    accessibilityLabel={`Decrease quantity of ${product.name}`} accessibilityRole="button">
                    <Text style={styles.stepButtonText}>−</Text>
                  </TouchableOpacity>
                  <Text style={styles.stepQty}>{qty}</Text>
                  <TouchableOpacity activeOpacity={0.85}
                    style={styles.stepButton}
                    onPress={() => store.setQuantity(product.id, qty + 1)}
                    accessibilityLabel={`Increase quantity of ${product.name}`} accessibilityRole="button">
                    <Text style={styles.stepButtonText}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity activeOpacity={0.85}
                    style={styles.removeButton}
                    onPress={() => store.removeFromCart(product.id)} accessibilityRole="button">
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
          <TouchableOpacity activeOpacity={0.85} style={sharedStyles.primaryButton} onPress={handleCheckout} accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>
              Save to my library — no payment
            </Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.85}
            style={[sharedStyles.outlineButton, styles.draftButton]}
            onPress={() => store.prepareOrderDraft()}
            accessibilityLabel="Prepare an order draft. Payment is not available." accessibilityRole="button">
            <Text style={sharedStyles.outlineButtonText}>
              Prepare order draft — payment not available
            </Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.85} style={styles.clearButton} onPress={store.clearCart} accessibilityRole="button">
            <Text style={styles.clearButtonText}>Clear cart</Text>
          </TouchableOpacity>
        </Card>
      )}

      {store.orderDraft ? (
        <Card style={styles.draftCard}>
          <Text style={styles.draftTitle}>Order draft — not an order</Text>
          <Text style={styles.draftText}>
            {store.orderDraft.items.reduce((sum, item) => sum + item.qty, 0)} item(s) ·
            Reference total ${store.orderDraft.referenceTotal.toFixed(2)} (not charged) ·
            Status: {store.orderDraft.status === 'blocked' ? 'blocked before payment' : 'ready for payment'}
          </Text>
          <Text style={styles.draftText}>
            This draft is saved on this device only. No stock is reserved, no order is sent,
            and no payment can be taken yet.
          </Text>
          <Text style={styles.draftAr}>
            هذه مسودة محفوظة على هذا الجهاز فقط، وليست طلباً ولا يتم أي دفع.
          </Text>
          {store.orderDraft.blockerIds.map((id) => (
            <Text key={id} style={styles.draftBlocker}>
              • {blockerLabel(id).labelEn}
            </Text>
          ))}
          <TouchableOpacity activeOpacity={0.85}
            style={styles.clearButton}
            onPress={store.clearOrderDraft}
            accessibilityLabel="Delete the order draft" accessibilityRole="button">
            <Text style={styles.clearButtonText}>Delete draft</Text>
          </TouchableOpacity>
        </Card>
      ) : null}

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
              <TouchableOpacity activeOpacity={0.85}
                style={styles.removeButton}
                onPress={() => store.removeFromLibrary(product.id)} accessibilityRole="button">
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))
      )}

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
      <PremiumCard />

      <SectionHeader title="CPD Hours" />
      <CpdCard />

      <SectionHeader
        title="Shop by Category"
        actionLabel={category === 'All' ? undefined : 'View All'}
        onAction={() => setCategory('All')}
      />
      <View style={styles.categoryGrid}>
        {STORE_CATEGORIES.map((c) => {
          const selected = category === c;
          return (
            <TouchableOpacity activeOpacity={0.85}
              key={c}
              style={[styles.categoryTile, selected && styles.categoryTileSelected]}
              onPress={() => setCategory(selected ? 'All' : c)}
              accessibilityLabel={`${c} category`} accessibilityRole="button">
              <View style={styles.categoryIconWrap}>
                <Ionicons name={CATEGORY_ICONS[c] ?? 'medkit-outline'} size={22} color={COLORS.cyan} />
              </View>
              <View style={styles.categoryText}>
                <Text style={styles.categoryName}>{c}</Text>
                <Text style={styles.categoryCount}>{counts[c] ?? 0} product types</Text>
              </View>
              <Text style={styles.categoryArrow}>›</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <SectionHeader
        title={`Reference Catalog (${visible.length})`}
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
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 960, alignSelf: 'center' },
  badgeColumn: {
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  heroBanner: {
    borderRadius: 20,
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
    backgroundColor: blackAlpha(0.35),
  },
  shopNowButton: {
    marginTop: SPACING.md,
    alignSelf: 'flex-start',
    minHeight: 44,
    justifyContent: 'center',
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
    flexGrow: 1,
    flexBasis: 168,
    minHeight: 64,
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
  categoryText: {
    flex: 1,
  },
  categoryCount: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  categoryName: {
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
  draftButton: {
    marginTop: SPACING.sm,
  },
  draftCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
  },
  draftTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  draftText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  draftAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  draftBlocker: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 2,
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
  productCard: {
    marginBottom: SPACING.md,
  },
  productTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productText: {
    flex: 1,
    minWidth: 0,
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
  ownedLabel: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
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
  addButton: {
    minHeight: 44,
    justifyContent: 'center',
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
    width: 44,
    height: 44,
    borderRadius: 22,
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
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  removeButtonText: {
    color: COLORS.dangerText,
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


export default function StoreScreen({ navigation }: StoreScreenProps) {
  return (
    <DetailFrame title="Store" navigation={navigation} current="Store">
      <StoreManage navigation={navigation} initialCategory="All" />
    </DetailFrame>
  );
}
