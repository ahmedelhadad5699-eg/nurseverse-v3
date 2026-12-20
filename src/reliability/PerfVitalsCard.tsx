/**
 * Settings card for local Web Vitals (field performance on this device).
 *
 * Honest by construction: shows only sessions actually measured in this
 * browser (p75 + median + session count, standard thresholds), exports
 * or clears the real records, and says plainly when nothing has been
 * measured yet or when this is not the web version. Nothing is sent
 * anywhere — there is no reporting endpoint for performance data.
 * Identity tokens only; English first, Arabic underneath.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import {
  buildPerfVitalsExport,
  clearPerfVitals,
  loadPerfVitals,
  subscribePerfVitals,
  summarizePerfVitals,
  type MetricSummary,
  type PerfRating,
  type PerfVitalsSession,
} from './perfVitals';

async function deliverExport(json: string): Promise<'download' | 'share'> {
  const filename = `nurseverse-web-vitals-${new Date().toISOString().slice(0, 10)}.json`;
  const webDocument = (globalThis as { document?: Document }).document;
  if (webDocument && typeof URL !== 'undefined' && typeof Blob !== 'undefined') {
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    try {
      const anchor = webDocument.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      webDocument.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } finally {
      URL.revokeObjectURL(url);
    }
    return 'download';
  }
  const { Share } = require('react-native') as typeof import('react-native');
  await Share.share({ title: filename, message: json });
  return 'share';
}

const RATING_LABEL: Record<PerfRating, string> = {
  good: 'Good',
  'needs-improvement': 'Needs improvement',
  poor: 'Poor',
};

function formatMs(value: number): string {
  return value < 1000 ? `${Math.round(value)} ms` : `${(value / 1000).toFixed(2)} s`;
}

function MetricRow({
  label,
  labelAr,
  summary,
  format,
}: {
  label: string;
  labelAr: string;
  summary: MetricSummary | null;
  format: (value: number) => string;
}) {
  return (
    <View style={styles.metricRow}>
      <View style={styles.metricText}>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricLabelAr}>{labelAr}</Text>
      </View>
      {summary ? (
        <View style={styles.metricValueBox}>
          <Text
            style={[
              styles.metricValue,
              summary.rating === 'good'
                ? styles.ratingGood
                : summary.rating === 'poor'
                  ? styles.ratingPoor
                  : styles.ratingMid,
            ]}
          >
            {format(summary.p75)} · {RATING_LABEL[summary.rating]}
          </Text>
          <Text style={styles.metricSub}>
            {`p75 · median ${format(summary.median)} · ${summary.count} session${summary.count === 1 ? '' : 's'}`}
          </Text>
        </View>
      ) : (
        <Text style={styles.metricNone}>Not measured yet</Text>
      )}
    </View>
  );
}

export default function PerfVitalsCard() {
  const [sessions, setSessions] = useState<PerfVitalsSession[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const isWeb = typeof document !== 'undefined';

  const refresh = useCallback(async () => {
    setSessions(await loadPerfVitals());
  }, []);

  useEffect(() => {
    void refresh();
    return subscribePerfVitals(() => {
      void loadPerfVitals().then(setSessions);
    });
  }, [refresh]);

  const summary = summarizePerfVitals(sessions);
  const latest = summary.latest;

  const handleExport = async () => {
    setError(null);
    setMessage(null);
    try {
      const how = await deliverExport(JSON.stringify(buildPerfVitalsExport(sessions), null, 2));
      setMessage(
        how === 'download'
          ? 'Performance records downloaded as JSON. They contain no page, account or device id.'
          : 'Performance records prepared for sharing. They contain no page, account or device id.',
      );
    } catch {
      setError('Export failed on this device. The records were not changed.');
    }
  };

  const handleClear = async () => {
    await clearPerfVitals();
    setConfirmClear(false);
    setMessage('Performance records cleared from this device.');
  };

  return (
    <View>
      <Text style={styles.text}>
        Real loading and responsiveness measured in this browser (last 50 page loads), stored on
        this device only. No page, account or device id is recorded, and nothing is sent anywhere.
        Ratings use the standard Web Vitals thresholds on the p75 across sessions.
      </Text>
      <Text style={styles.textAr}>
        قياسات حقيقية لسرعة التحميل والاستجابة في هذا المتصفح، محفوظة على هذا الجهاز فقط ولا تُرسَل
        لأي مكان.
      </Text>
      <Text style={styles.count} accessibilityLiveRegion="polite">
        {sessions.length === 0
          ? isWeb
            ? 'No performance sessions recorded yet on this device. Browse the app, then come back here.'
            : 'Performance is measured in the web version only; nothing is recorded in the app.'
          : `${sessions.length} session${sessions.length === 1 ? '' : 's'} recorded` +
            (latest
              ? ` · last ${latest.at.slice(0, 10)} · ${summary.longTaskTotal} long tasks total`
              : '')}
      </Text>

      <MetricRow
        label="Largest Contentful Paint (LCP)"
        labelAr="ظهور أكبر محتوى"
        summary={summary.lcp}
        format={formatMs}
      />
      <MetricRow
        label="Cumulative Layout Shift (CLS)"
        labelAr="إزاحة التخطيط التراكمية"
        summary={summary.cls}
        format={(v) => v.toFixed(3)}
      />
      <MetricRow
        label="Interaction to Next Paint (INP)"
        labelAr="زمن الاستجابة للمس"
        summary={summary.inp}
        format={formatMs}
      />
      <MetricRow
        label="First Contentful Paint (FCP)"
        labelAr="أول ظهور للمحتوى"
        summary={summary.fcp}
        format={formatMs}
      />
      <MetricRow
        label="Time to First Byte (TTFB)"
        labelAr="زمن أول استجابة من الخادم"
        summary={summary.ttfb}
        format={formatMs}
      />

      <Button
        label="Export performance records"
        labelAr="تصدير قياسات الأداء"
        size="lg"
        fullWidth
        style={styles.button}
        disabled={sessions.length === 0}
        onPress={() => void handleExport()}
        accessibilityLabel="Export the on-device performance records as JSON"
      />
      {confirmClear ? (
        <>
          <Button
            variant="danger"
            label="Yes, clear performance records"
            size="lg"
            fullWidth
            style={styles.button}
            onPress={() => void handleClear()}
          />
          <Button
            variant="ghost"
            label="Cancel"
            fullWidth
            style={styles.button}
            onPress={() => setConfirmClear(false)}
          />
        </>
      ) : (
        <Button
          variant="secondary"
          label="Clear performance records"
          labelAr="مسح قياسات الأداء"
          fullWidth
          style={styles.button}
          disabled={sessions.length === 0}
          onPress={() => setConfirmClear(true)}
          accessibilityLabel="Clear the on-device performance records"
        />
      )}
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="assertive">
          {error}
        </Text>
      ) : null}
      {message ? (
        <Text style={styles.success} accessibilityLiveRegion="polite">
          {message}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  text: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20 },
  textAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  count: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.md,
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
  },
  metricText: { flex: 1 },
  metricLabel: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '700' },
  metricLabelAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    textAlign: 'right',
    marginTop: SPACING.xxs,
  },
  metricValueBox: { alignItems: 'flex-end' },
  metricValue: { fontSize: FONT_SIZE.sm, fontWeight: '700' },
  metricSub: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 },
  metricNone: { color: COLORS.muted, fontSize: FONT_SIZE.sm },
  ratingGood: { color: COLORS.success },
  ratingMid: { color: COLORS.warning },
  ratingPoor: { color: COLORS.dangerText },
  button: { marginTop: SPACING.md },
  error: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
  success: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
});
