/**
 * NurseVerse V3 — owner commerce readiness controls (Phase 8).
 *
 * Ahmed's switches for the day selling is decided. They are stored on
 * this device only and they cannot open checkout by themselves: the
 * compile-time flags (suppliesCheckout / courseCheckout /
 * premiumCheckout) stay off until a real payment provider, inventory,
 * fulfilment and legal/tax setup exist and a new build is approved.
 * The card therefore shows readiness and exact blockers, never a
 * working "start selling" button.
 */
import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Card from '../components/Card';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import { isFeatureEnabled } from '../config/featureFlags';
import { useStore, type OwnerCommerceSettings } from '../state/StoreContext';
import { evaluateCommerceReadiness } from './readiness';

const ROWS: {
  key: keyof OwnerCommerceSettings;
  title: string;
  titleAr: string;
  body: string;
}[] = [
  {
    key: 'ownerApproved',
    title: 'Owner approval to sell',
    titleAr: 'موافقة المالك على البيع',
    body: 'Ahmed has decided that supplies, courses or premium may be sold.',
  },
  {
    key: 'inventoryReady',
    title: 'Real inventory connected',
    titleAr: 'المخزون الحقيقي متصل',
    body: 'Actual stock exists for anything that would be listed for sale.',
  },
  {
    key: 'fulfilmentReady',
    title: 'Fulfilment / shipping ready',
    titleAr: 'التنفيذ والشحن جاهزان',
    body: 'Orders could really be packed, shipped and tracked.',
  },
  {
    key: 'paymentProviderReady',
    title: 'Payment provider contracted',
    titleAr: 'بوابة الدفع متعاقد عليها',
    body: 'A real provider can take payment and handle refunds/chargebacks.',
  },
  {
    key: 'legalTaxReady',
    title: 'Legal, tax & refunds ready',
    titleAr: 'القانوني والضريبي والاسترداد جاهز',
    body: 'Terms, privacy, tax, consumer rights and refund policy are in place.',
  },
];

export default function OwnerCommerceCard() {
  const store = useStore();
  const supplies = evaluateCommerceReadiness(
    store.ownerCommerceSettings,
    isFeatureEnabled('suppliesCheckout'),
  );
  const premium = evaluateCommerceReadiness(
    store.ownerCommerceSettings,
    isFeatureEnabled('premiumCheckout'),
  );

  return (
    <Card>
      <Text style={styles.intro}>
        Commerce readiness — order drafts and subscription intents stop at the payment
        boundary. These switches record owner decisions on this device only; checkout also
        stays locked in this build until real payment, inventory, fulfilment and legal/tax
        setup exist and a new build is approved.
      </Text>
      <Text style={styles.introAr}>
        جاهزية التجارة — مسودات الطلبات ونية الاشتراك تتوقف عند حد الدفع، والدفع ما زال
        مقفلاً في هذا الإصدار.
      </Text>
      {ROWS.map((row) => (
        <View key={row.key} style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>{row.title}</Text>
            <Text style={styles.rowAr}>{row.titleAr}</Text>
            <Text style={styles.rowBody}>{row.body}</Text>
          </View>
          <Switch
            value={store.ownerCommerceSettings[row.key]}
            onValueChange={(value) => store.updateOwnerCommerceSetting(row.key, value)}
            trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
            thumbColor={COLORS.white}
            accessibilityLabel={row.title} accessibilityRole="switch" />
        </View>
      ))}
      <Text style={styles.status} accessibilityLiveRegion="polite">
        Supplies checkout: {supplies.ready ? 'ready' : `blocked (${supplies.blockers.length} gates)`}
        {'\n'}Premium checkout: {premium.ready ? 'ready' : `blocked (${premium.blockers.length} gates)`}
      </Text>
      {supplies.blockers.map((blocker) => (
        <Text key={blocker.id} style={styles.blocker}>
          • {blocker.labelEn}
        </Text>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  intro: { color: COLORS.text, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  introAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  rowText: { flex: 1, marginRight: SPACING.md },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  rowAr: { color: COLORS.muted, fontSize: FONT_SIZE.sm, textAlign: 'right', marginTop: 2 },
  rowBody: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: 2 },
  status: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
    lineHeight: 20,
    marginTop: SPACING.md,
  },
  blocker: { color: COLORS.warning, fontSize: FONT_SIZE.sm, lineHeight: 19, marginTop: 2 },
});
