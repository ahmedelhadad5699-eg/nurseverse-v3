/**
 * NurseVerse V3 — Premium tier card (goal 12, Phase 4).
 * Shows what is free today (and stays free) vs what premium would add
 * later. No price, no buy button: checkout is off, so the only control
 * is an on-device interest marker that really persists and is honestly
 * labelled as never sent anywhere.
 */
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Card from '../components/Card';
import { COLORS, FONT_SIZE, RADIUS, SPACING, TOUCH } from '../theme';
import { useStore } from '../state/StoreContext';
import { PREMIUM_FEATURES, canPurchasePremium, premiumGate } from './premium';
import { blockerLabel } from './readiness';

export default function PremiumCard() {
  const store = useStore();
  const purchasable = canPurchasePremium();
  const free = PREMIUM_FEATURES.filter((f) => f.tier === 'free');
  const premium = PREMIUM_FEATURES.filter((f) => f.tier === 'premium');

  return (
    <Card style={styles.card}>
      <Text style={styles.intro}>
        {purchasable
          ? 'Premium checkout is enabled.'
          : 'Premium is not available yet. There is no subscription to buy and no payment is taken in this app — everything you can open today is free and stays free. Premium below is a plan, not a product.'}
      </Text>
      <Text style={styles.introAr}>
        الاشتراك المميز غير متاح بعد — لا يوجد اشتراك للشراء ولا يتم أي دفع داخل التطبيق، وكل ما هو
        متاح اليوم مجاني وسيبقى مجانياً.
      </Text>

      <Text style={styles.groupTitle}>Free — available now</Text>
      {free.map((feature) => (
        <View key={feature.id} style={styles.row}>
          <Text style={styles.rowTitle}>✓ {feature.title}</Text>
          <Text style={styles.rowAr}>{feature.titleAr}</Text>
          <Text style={styles.rowBody}>{feature.description}</Text>
        </View>
      ))}

      <Text style={styles.groupTitle}>Premium — planned, not yet available</Text>
      {premium.map((feature) => {
        const gate = premiumGate(feature.id);
        return (
          <View key={feature.id} style={styles.row}>
            <Text style={styles.rowTitle}>{feature.title}</Text>
            <Text style={styles.rowAr}>{feature.titleAr}</Text>
            <Text style={styles.rowBody}>{feature.description}</Text>
            <Text style={styles.statusLabel}>
              {gate.purchasable ? 'Premium' : 'Not yet available — nothing to buy'}
            </Text>
          </View>
        );
      })}

      <TouchableOpacity
        style={[styles.interestButton, store.premiumInterest && styles.interestButtonActive]}
        onPress={() => store.setPremiumInterest(!store.premiumInterest)}
        accessibilityLabel={
          store.premiumInterest
            ? 'Remove my premium interest marker'
            : 'Mark that I am interested in premium'
        }
        accessibilityRole="button"
      >
        <Text
          style={[
            styles.interestButtonText,
            store.premiumInterest && styles.interestButtonTextActive,
          ]}
        >
          {store.premiumInterest
            ? '✓ Interested — tap to undo'
            : 'I’m interested if premium launches'}
        </Text>
      </TouchableOpacity>
      <Text style={styles.note}>
        This marker is saved on this device only. It is not sent anywhere, does not reserve a price,
        and does not start a subscription.
      </Text>
      <Text style={styles.noteAr}>
        هذه العلامة محفوظة على هذا الجهاز فقط ولا تُرسل لأي مكان ولا تبدأ اشتراكاً.
      </Text>
      {store.subscriptionIntent.status !== 'none' ? (
        <View style={styles.intentBox}>
          <Text style={styles.intentTitle}>
            Subscription intent:{' '}
            {store.subscriptionIntent.status === 'interested-blocked'
              ? 'recorded on this device, blocked before payment'
              : 'ready for payment'}
          </Text>
          {store.subscriptionIntent.blockerIds.map((id) => (
            <Text key={id} style={styles.intentBlocker}>
              • {blockerLabel(id).labelEn}
            </Text>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: SPACING.md },
  intro: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  introAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 4,
  },
  groupTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  row: {
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  rowAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
  rowBody: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: 2 },
  statusLabel: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    marginTop: 4,
  },
  interestButton: {
    minHeight: TOUCH.min,
    justifyContent: 'center',
    marginTop: SPACING.lg,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    paddingVertical: 12,
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  interestButtonActive: { backgroundColor: COLORS.cyanDim },
  interestButtonText: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, fontWeight: '800' },
  interestButtonTextActive: { color: COLORS.cyanSoft },
  note: { color: COLORS.muted, fontSize: FONT_SIZE.xs, lineHeight: 17, marginTop: SPACING.sm },
  intentBox: {
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    paddingTop: SPACING.sm,
  },
  intentTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    lineHeight: 19,
  },
  intentBlocker: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 2,
  },
  noteAr: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 20,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 2,
  },
});
