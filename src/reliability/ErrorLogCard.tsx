/**
 * Settings card for the local error log (free error monitoring).
 *
 * Honest by construction: shows the real on-device count, exports or
 * clears the real log, and exposes the external-reporting opt-in with
 * its real state — off by default, no built-in endpoint, nothing sent
 * until the learner turns it on with an HTTPS endpoint they supply
 * (e.g. a free collector they control). No fake "reports sent" claim:
 * sending is best-effort and the local log stays the source of truth.
 * Identity tokens only; English first, Arabic underneath.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import Button from '../components/Button';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import {
  buildErrorLogExport,
  clearErrorLog,
  loadErrorLog,
  loadErrorReportingPrefs,
  saveErrorReportingPrefs,
  subscribeErrorLog,
  validateErrorEndpoint,
  type ErrorLogEntry,
  type ErrorReportingPrefs,
} from './errorLog';

async function deliverExport(json: string): Promise<'download' | 'share'> {
  const filename = `nurseverse-error-log-${new Date().toISOString().slice(0, 10)}.json`;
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

export default function ErrorLogCard() {
  const [entries, setEntries] = useState<ErrorLogEntry[]>([]);
  const [prefs, setPrefs] = useState<ErrorReportingPrefs>({
    externalEnabled: false,
    endpoint: '',
  });
  const [endpointText, setEndpointText] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const refresh = useCallback(async () => {
    const [log, loadedPrefs] = await Promise.all([loadErrorLog(), loadErrorReportingPrefs()]);
    setEntries(log);
    setPrefs(loadedPrefs);
    setEndpointText(loadedPrefs.endpoint);
  }, []);

  useEffect(() => {
    void refresh();
    return subscribeErrorLog(() => {
      void loadErrorLog().then(setEntries);
    });
  }, [refresh]);

  const totalCrashes = entries.reduce((sum, entry) => sum + entry.count, 0);
  const last = entries[entries.length - 1];

  const handleExport = async () => {
    setError(null);
    setMessage(null);
    try {
      const how = await deliverExport(JSON.stringify(buildErrorLogExport(entries), null, 2));
      setMessage(
        how === 'download'
          ? 'Error log downloaded as JSON. It contains no name, email or account id.'
          : 'Error log prepared for sharing. It contains no name, email or account id.',
      );
    } catch {
      setError('Export failed on this device. The log was not changed.');
    }
  };

  const handleClear = async () => {
    await clearErrorLog();
    setConfirmClear(false);
    setMessage('Error log cleared from this device.');
  };

  const applyPrefs = async (next: ErrorReportingPrefs) => {
    const saved = await saveErrorReportingPrefs(next);
    setPrefs(saved);
    setEndpointText(saved.endpoint);
    return saved;
  };

  const handleToggleExternal = async (value: boolean) => {
    setError(null);
    setMessage(null);
    if (!value) {
      await applyPrefs({ externalEnabled: false, endpoint: endpointText });
      setMessage('External error reporting is off. Errors stay on this device only.');
      return;
    }
    const valid = validateErrorEndpoint(endpointText);
    if (!valid.ok) {
      setError(`${valid.reason} Reporting stays off until a valid endpoint is saved.`);
      return;
    }
    await applyPrefs({ externalEnabled: true, endpoint: valid.endpoint });
    setMessage(
      'External error reporting is on: future scrubbed crash records will be sent to your endpoint. Nothing already logged was sent.',
    );
  };

  const handleSaveEndpoint = async () => {
    setError(null);
    setMessage(null);
    const valid = validateErrorEndpoint(endpointText);
    if (!valid.ok) {
      setError(valid.reason);
      return;
    }
    await applyPrefs({ externalEnabled: prefs.externalEnabled, endpoint: valid.endpoint });
    setMessage(
      prefs.externalEnabled
        ? 'Endpoint saved. Future scrubbed crash records will be sent there.'
        : 'Endpoint saved. Reporting is still off — turn it on above to start sending.',
    );
  };

  return (
    <View>
      <Text style={styles.text}>
        Crashes are recorded on this device only (last 50, repeats counted), with emails, tokens and
        link queries removed before saving. No name, account or device id is stored, and nothing is
        sent anywhere unless you switch reporting on below.
      </Text>
      <Text style={styles.textAr}>
        تُسجَّل الأعطال على هذا الجهاز فقط، بعد حذف الإيميلات والرموز، ولا يُرسَل شيء إلا إذا فعّلت
        الإبلاغ بنفسك.
      </Text>
      <Text style={styles.count} accessibilityLiveRegion="polite">
        {entries.length === 0
          ? 'No crashes recorded on this device.'
          : `${totalCrashes} crash${totalCrashes === 1 ? '' : 'es'} recorded` +
            (last ? ` · last ${last.name} on ${last.lastAt.slice(0, 10)}` : '')}
      </Text>

      <Button
        label="Export error log"
        labelAr="تصدير سجل الأعطال"
        size="lg"
        fullWidth
        style={styles.button}
        disabled={entries.length === 0}
        onPress={() => void handleExport()}
        accessibilityLabel="Export the on-device error log as JSON"
      />
      {confirmClear ? (
        <>
          <Button
            variant="danger"
            label="Yes, clear the error log"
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
          label="Clear error log"
          labelAr="مسح سجل الأعطال"
          fullWidth
          style={styles.button}
          disabled={entries.length === 0}
          onPress={() => setConfirmClear(true)}
          accessibilityLabel="Clear the on-device error log"
        />
      )}

      <View style={styles.toggleRow}>
        <View style={styles.toggleText}>
          <Text style={styles.toggleTitle}>Send crash reports to my endpoint</Text>
          <Text style={styles.toggleSub}>
            Optional and off by default. Uses an HTTPS endpoint you supply (for example a free
            collector you control) — NurseVerse has no built-in reporting server and pays for none.
            On the web version the browser security policy only allows sending to NurseVerse's own
            backend hosts, so an outside collector will be blocked there; use Export below on web,
            or the app for endpoint sending.
          </Text>
        </View>
        <Switch
          value={prefs.externalEnabled}
          onValueChange={(value) => void handleToggleExternal(value)}
          trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
          thumbColor={COLORS.white}
          accessibilityLabel="Send scrubbed crash reports to my own HTTPS endpoint. Off by default."
          accessibilityRole="switch"
        />
      </View>
      <Text style={styles.label}>Your HTTPS endpoint</Text>
      <TextInput
        style={sharedStyles.input}
        value={endpointText}
        onChangeText={setEndpointText}
        placeholder="https://your-collector.example.com/errors"
        placeholderTextColor={COLORS.mutedDark}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        accessibilityLabel="Your HTTPS error-reporting endpoint"
      />
      <Button
        variant="secondary"
        label="Save endpoint"
        fullWidth
        style={styles.button}
        onPress={() => void handleSaveEndpoint()}
        accessibilityLabel="Save the error-reporting endpoint"
      />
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
  button: { marginTop: SPACING.md },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },
  toggleText: { flex: 1 },
  toggleTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  toggleSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.xxs,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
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
