import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { STORE_CATEGORIES, STORE_PRODUCTS } from '../data/store';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import ScreenShell from '../components/ScreenShell';
import SectionHeader from '../components/SectionHeader';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface StoreScreenProps {
  navigation?: AppNavigation;
}

export default function StoreScreen({ navigation }: StoreScreenProps) {
  const [category, setCategory] = useState('All');
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const visible =
    category === 'All'
      ? STORE_PRODUCTS
      : STORE_PRODUCTS.filter((p) => p.category === category);

  return (
    <ScreenShell
      title="Store"
      subtitle="Everything you need for your nursing journey. Demo catalog — no checkout."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Card style={styles.heroCard}>
        <Text style={styles.heroTitle}>
          Everything You Need for Your <Text style={styles.heroAccent}>Nursing Journey</Text>
        </Text>
        <Text style={styles.heroSub}>Medical supplies · Scrubs · Lab coats and more…</Text>
        <View style={styles.heroPerks}>
          <Text style={styles.heroPerk}>Fast Shipping</Text>
          <Text style={styles.heroPerk}>Secure Payment</Text>
          <Text style={styles.heroPerk}>Support Anytime</Text>
        </View>
      </Card>

      <Card style={styles.demoNote}>
        <Text style={styles.demoNoteText}>
          Demo store — buttons are visual only. No payments and no checkout are connected.
        </Text>
      </Card>

      <SectionHeader title="Shop by Category" />
      <View style={styles.chips}>
        <Chip label="All" selected={category === 'All'} onPress={() => setCategory('All')} />
        {STORE_CATEGORIES.map((c) => (
          <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
        ))}
      </View>

      <SectionHeader title="Featured Products" />
      {visible.length === 0 ? (
        <Card>
          <Text style={styles.emptyText}>No products in this category yet.</Text>
        </Card>
      ) : (
        visible.map((product) => (
          <Card key={product.id} style={styles.productCard}>
            <View style={styles.productTop}>
              <View style={styles.productText}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productSub}>{product.description}</Text>
                <Text style={styles.productRating}>
                  ★ {product.rating} ({product.reviews})
                </Text>
              </View>
              {product.tag ? <Text style={styles.badge}>{product.tag}</Text> : null}
            </View>
            <View style={styles.productBottom}>
              <Text style={styles.price}>
                ${product.price.toFixed(2)}
                {product.originalPrice !== undefined ? (
                  <Text style={styles.oldPrice}> ${product.originalPrice.toFixed(2)}</Text>
                ) : null}
              </Text>
              <TouchableOpacity
                style={[styles.addButton, added[product.id] ? styles.addedButton : null]}
                onPress={() => setAdded((prev) => ({ ...prev, [product.id]: !prev[product.id] }))}
              >
                <Text style={styles.addButtonText}>
                  {added[product.id] ? 'Added ✓' : 'Add to Cart'}
                </Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.surface2,
    borderColor: COLORS.cyan,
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
  demoNote: {
    marginTop: SPACING.md,
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
  },
  demoNoteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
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
  productRating: {
    color: COLORS.warning,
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
  addedButton: {
    backgroundColor: COLORS.success,
  },
  addButtonText: {
    color: COLORS.background,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    textAlign: 'center',
    paddingVertical: SPACING.md,
  },
});
