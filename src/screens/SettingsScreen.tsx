import { DetailFrame } from '../ui/PageShell';
import React, { useEffect, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  View,
} from 'react-native';
import type { AuthNavigation } from '../navigation/authRoutes';
import { CONTENT_WIDTH, COLORS, FONT_SIZE, SPACING, sharedStyles, RADIUS } from '../theme';
import Card from '../components/Card';
import Button from '../components/Button';
import { initials, useProfileOptional } from '../state/ProfileContext';
import Chip from '../components/Chip';
import { applyAppearance } from '../ui/appearance';
import { pickProfilePhoto } from '../ui/profilePhoto';
import { loadValidStudentSession, signOutEverywhere } from '../student/account';
import { changeMyPassword, deleteMyAccount } from '../student/remote';
import { collectLocalDataExport, deliverLocalDataExport } from '../state/localData';
import {
  downloadContentForOffline,
  offlineDownloadControlled,
  offlineDownloadSupported,
} from '../offline/contentCache';
import { useProgressOptional } from '../state/ProgressContext';
import { useStore } from '../state/StoreContext';
import { useForumOptional } from '../state/ForumContext';
import {
  APP_VERSION,
  DEFAULT_SETTINGS,
  formatReminderTime,
  isValidReminderTime,
  loadSettings,
  resetAllLocalData,
  saveSettings,
  type AppSettings,
} from '../state/settings';
import ReminderCard from '../reminders/ReminderCard';
import ErrorLogCard from '../reliability/ErrorLogCard';
import PerfVitalsCard from '../reliability/PerfVitalsCard';
import { requestReminderPermission } from '../reminders/reminderWorker';

interface SettingsScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Settings (reference _10).
 *
 * Sections, in reference order: profile header card + Edit Profile ·
 * Account · App Preferences · Learning & Study · Support & Help ·
 * Log Out.
 *
 * EVERY control works (persisted in AsyncStorage, key
 * '@nurseverse/settings/v1'). Truthful account model: the profile and
 * settings live on this device; a server account (email/Google) holds
 * identity, competency and synced progress. Password change updates
 * the server password when a session exists and the device-unlock
 * hash always; without a session it is device-only and says so.
 * Log Out locks the profile AND revokes server sessions. Reset
 * erases device data and sessions, not the server account.
 */
export function SettingsDetail({ navigation }: SettingsScreenProps) {
  const { profile, signedIn, signOut, clearProfile, changePin, updateProfile } =
    useProfileOptional();
  const { resetProgress } = useProgressOptional();
  const store = useStore();
  const forum = useForumOptional();

  const [settings, setSettings] = useState<AppSettings>({ ...DEFAULT_SETTINGS });
  const [settingsLoaded, setSettingsLoaded] = useState(false);
  const hasLoadedRef = useRef(false);

  const [expanded, setExpanded] = useState<string | null>(null);
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinMessage, setPinMessage] = useState<string | null>(null);
  const [pinError, setPinError] = useState<string | null>(null);

  const [timeText, setTimeText] = useState(DEFAULT_SETTINGS.reminderTime);
  const [timeError, setTimeError] = useState<string | null>(null);

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [deleteText, setDeleteText] = useState('');
  const [deleteMessage, setDeleteMessage] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [offlineBusy, setOfflineBusy] = useState(false);
  const [offlineMessage, setOfflineMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const loaded = await loadSettings();
      if (!cancelled) {
        setSettings(loaded);
        setTimeText(loaded.reminderTime);
        hasLoadedRef.current = true;
        setSettingsLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedRef.current) return;
    void saveSettings(settings);
    applyAppearance(settings);
  }, [settings]);

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  const handleChangePin = async () => {
    setPinError(null);
    setPinMessage(null);
    if (!profile) {
      setPinError('No local profile exists yet.');
      return;
    }
    if (newPin.length < 8) {
      setPinError('New password must be at least 8 characters (it is also the account password).');
      return;
    }
    if (newPin !== confirmPin) {
      setPinError('New password and Confirm do not match.');
      return;
    }
    // Server first when a session exists, so device and account never
    // silently diverge (the old flow changed only the device PIN).
    const session = await loadValidStudentSession();
    if (session) {
      const changed = await changeMyPassword(session, newPin);
      if (!changed.ok) {
        setPinError(changed.reason ?? 'The server refused the new password.');
        return;
      }
    }
    if (!changePin(currentPin, newPin)) {
      setPinError(
        session
          ? 'Server password changed, but the current device password was wrong — sign in with the new password to adopt it here.'
          : 'Current password is wrong. Try again.',
      );
      return;
    }
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setPinMessage(
      session
        ? 'Password changed on the server and this device. Only a hash is stored here.'
        : 'Device password changed. No server session on this device, so the account password (if any) is unchanged.',
    );
  };

  const handleTimeBlur = () => {
    if (!isValidReminderTime(timeText)) {
      setTimeError('Use 24-hour HH:MM, e.g. 18:00.');
      setTimeText(settings.reminderTime);
      return;
    }
    setTimeError(null);
    setSettings((prev) => ({ ...prev, reminderTime: timeText.trim() }));
  };

  const handleReset = async () => {
    await resetAllLocalData();
    resetProgress();
    // Clear in-memory contexts too, or the next cart/forum change
    // would re-persist the "erased" records (Phase 8 QA finding).
    store.clearAllStore();
    forum.clearMyActivity();
    clearProfile();
    const defaults = { ...DEFAULT_SETTINGS };
    setSettings(defaults);
    setTimeText(defaults.reminderTime);
    setConfirmReset(false);
    setResetDone(true);
    navigation?.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  };

  const handleExport = async () => {
    setExportMessage(null);
    try {
      const doc = await collectLocalDataExport();
      const how = await deliverLocalDataExport(doc);
      setExportMessage(
        how === 'download'
          ? 'Your data export was downloaded as a JSON file. Tokens and password/PIN hashes are redacted.'
          : 'Your data export was prepared for sharing. Tokens and password/PIN hashes are redacted.',
      );
    } catch {
      setExportMessage('Export failed on this device. Your data was not changed.');
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteError(null);
    setDeleteMessage(null);
    if (deleteText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError('Type DELETE to confirm server account deletion.');
      return;
    }
    const session = await loadValidStudentSession();
    if (!session) {
      setDeleteError(
        'No server session on this device, so the server account was NOT deleted. Sign in first, then retry — or use Reset below to erase only this device.',
      );
      return;
    }
    setDeleteBusy(true);
    try {
      const result = await deleteMyAccount(session);
      if (!result.ok) {
        setDeleteError(result.reason);
        return;
      }
      await resetAllLocalData();
      resetProgress();
      store.clearAllStore();
      forum.clearMyActivity();
      clearProfile();
      setDeleteText('');
      setDeleteMessage('Server account deleted and this device erased.');
      navigation?.reset({ index: 0, routes: [{ name: 'Welcome' }] });
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleOfflineDownload = async () => {
    if (!offlineDownloadSupported()) {
      setOfflineMessage(
        'In the installed app the curriculum is bundled on-device. In the web version, open the installed PWA once online, then use this download.',
      );
      return;
    }
    if (!(await offlineDownloadControlled())) {
      setOfflineMessage(
        'Offline caching is not active on this first visit yet. Reload the app once while online, then download the lesson packs.',
      );
      return;
    }
    setOfflineBusy(true);
    setOfflineMessage('Downloading lesson packs…');
    try {
      const result = await downloadContentForOffline({
        onProgress: (done, total) =>
          setOfflineMessage(`Downloading lesson packs… ${done} of ${total}`),
      });
      setOfflineMessage(
        result.failed.length === 0 && result.cached === result.downloaded
          ? `All ${result.cached} lesson packs are verified in the offline cache on this device.`
          : `${result.cached} of ${result.downloaded + result.failed.length} lesson packs verified in the offline cache.${result.failed.length ? ` Failed packs: ${result.failed.join(', ')}.` : ''} Reconnect and try again.`,
      );
    } catch {
      setOfflineMessage('Offline download failed. Reconnect and try again.');
    } finally {
      setOfflineBusy(false);
    }
  };

  const settingRow = (
    id: string,
    title: string,
    sub: string,
    right?: React.ReactNode,
    onPress?: () => void,
  ) => (
    <View key={id} style={styles.row}>
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.rowPressable}
        onPress={onPress ?? (() => toggleExpanded(id))}
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${sub}`}
        accessibilityState={onPress ? undefined : { expanded: expanded === id }}
      >
        <View style={styles.rowText}>
          <Text style={styles.rowTitle}>{title}</Text>
          <Text style={styles.rowSub}>{sub}</Text>
        </View>
        {right ? null : <Text style={styles.chevron}>›</Text>}
      </TouchableOpacity>
      {right ?? null}
    </View>
  );

  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.headerTitle} accessibilityRole="header">
        Settings
      </Text>
      <Text style={styles.headerSub}>Your profile, preferences and local data.</Text>

      {/* Profile header card */}
      <Card style={styles.profileCard}>
        {profile ? (
          <>
            <View style={styles.avatar}>
              {profile.avatarDataUrl ? (
                <Image
                  source={{ uri: profile.avatarDataUrl }}
                  style={{ width: '100%', height: '100%', borderRadius: 32 }}
                  accessibilityLabel="Profile photo"
                />
              ) : (
                <Text style={styles.avatarText}>{initials(profile.name)}</Text>
              )}
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileRole}>{profile.role}</Text>
              <Text style={styles.profileMotto}>
                {signedIn ? 'Learn · Grow · Become a Nurse' : 'Signed out on this device'}
              </Text>
            </View>
            <Button
              variant="ghost"
              size="sm"
              label="✎ Edit Profile ›"
              style={styles.editButton}
              onPress={() => navigation?.navigate('Profile')}
            />
          </>
        ) : (
          <View style={styles.profileText}>
            <Text style={styles.profileName}>No local profile yet</Text>
            <Text style={styles.profileRole}>
              Create one — profile on-device; progress & competency sync when signed in.
            </Text>
            <Button
              label="Create your account"
              size="lg"
              style={styles.createButton}
              onPress={() => navigation?.navigate('CreateAccount')}
            />
          </View>
        )}
      </Card>

      {/* Account */}
      <Text style={styles.sectionTitle} accessibilityRole="header">
        Account
      </Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'profile-photo',
          'Profile Photo',
          profile?.avatarDataUrl ? 'Change or remove your photo' : 'Upload a profile photo',
          undefined,
          () => toggleExpanded('profile-photo'),
        )}
        {expanded === 'profile-photo' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              صورة البروفايل — stored on this device only, cropped square.
            </Text>
            <Button
              label={profile?.avatarDataUrl ? 'Change photo' : 'Upload photo'}
              size="lg"
              fullWidth
              style={styles.inlineButton}
              onPress={() => {
                void pickProfilePhoto().then((uri) => {
                  if (uri) updateProfile({ avatarDataUrl: uri });
                });
              }}
            />
            {profile?.avatarDataUrl ? (
              <Button
                variant="ghost"
                label="Remove photo"
                fullWidth
                style={styles.inlineButton}
                onPress={() => updateProfile({ avatarDataUrl: undefined })}
              />
            ) : null}
          </View>
        ) : null}
        {settingRow(
          'personal',
          'Personal Information',
          'Name, email, phone, date of birth',
          undefined,
          () => navigation?.navigate('Profile'),
        )}
        {settingRow(
          'security',
          'Security & Privacy',
          'Account password — no 2FA yet',
          undefined,
          () => toggleExpanded('security'),
        )}
        {expanded === 'security' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              This password unlocks this device (only a hash is stored here) and, when you are
              signed in to your account, is changed on the server too. There is no two-factor
              authentication yet. Session tokens are stored in app storage, which is not encrypted.
            </Text>
            <Text style={styles.label}>Current PIN</Text>
            <TextInput
              style={sharedStyles.input}
              value={currentPin}
              onChangeText={setCurrentPin}
              placeholder="Current PIN"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Current PIN"
            />
            <Text style={styles.label}>New PIN</Text>
            <TextInput
              style={sharedStyles.input}
              value={newPin}
              onChangeText={setNewPin}
              placeholder="New password — 8+ characters"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="New password — 8+ characters"
            />
            <Text style={styles.label}>Confirm New PIN</Text>
            <TextInput
              style={sharedStyles.input}
              value={confirmPin}
              onChangeText={setConfirmPin}
              placeholder="Confirm new PIN"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              accessibilityLabel="Confirm new PIN"
            />
            {pinError ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {pinError}
              </Text>
            ) : null}
            {pinMessage ? (
              <Text style={styles.success} accessibilityLiveRegion="polite">
                {pinMessage}
              </Text>
            ) : null}
            <Button
              label="Change password"
              size="lg"
              fullWidth
              style={styles.inlineButton}
              onPress={() => void handleChangePin()}
            />
          </View>
        ) : null}
        {settingRow(
          'local-account',
          'Account',
          'No payment methods — the app takes no payments',
          <Text style={styles.valueBadge}>Offline-first</Text>,
          () => toggleExpanded('local-account'),
        )}
        {expanded === 'local-account' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              No payment method to manage. Your profile details, store library and forum posts live
              on this device; your account email, competency record and synced progress live on the
              server when you are signed in.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* App Preferences */}
      <Text style={styles.sectionTitle} accessibilityRole="header">
        App Preferences
      </Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'notifications',
          'Notifications',
          'In-app updates from your progress, plus your local study reminder',
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={(value) =>
              setSettings((prev) => ({ ...prev, notificationsEnabled: value }))
            }
            trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
            thumbColor={COLORS.white}
            accessibilityLabel="Notifications. Master switch for in-app updates and the local study reminder."
            accessibilityRole="switch"
          />,
          () => toggleExpanded('notifications'),
        )}
        {expanded === 'notifications' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Master switch on this device. The Notifications screen shows updates derived from your
              own progress, and your daily study reminder (below) fires locally while NurseVerse is
              open — only after you allow notification permission. There is no push server, so
              nothing can wake a closed app.
            </Text>
          </View>
        ) : null}
        {settingRow(
          'appearance',
          'Appearance',
          'Dark mode, language, theme',
          <Text style={styles.valueBadge}>
            {settings.themeMode === 'light'
              ? 'Light'
              : settings.themeMode === 'system'
                ? 'System'
                : 'Dark'}
          </Text>,
          () => toggleExpanded('appearance'),
        )}
        {expanded === 'appearance' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Theme / المظهر — applies to the whole app and is saved on this device.
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
              {(
                [
                  ['dark', 'Dark · داكن'],
                  ['light', 'Light · فاتح'],
                  ['system', 'System · النظام'],
                ] as const
              ).map(([mode, label]) => (
                <Chip
                  key={mode}
                  label={label}
                  selected={settings.themeMode === mode}
                  onPress={() => setSettings((prev) => ({ ...prev, themeMode: mode }))}
                />
              ))}
            </View>
            {(
              [
                ['largerText', 'Larger text · نص أكبر'],
                ['reduceMotion', 'Reduce motion · تقليل الحركة'],
                ['highContrast', 'High contrast · تباين عالٍ'],
              ] as const
            ).map(([key, label]) => (
              <View
                key={key}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 12,
                }}
              >
                <Text style={styles.rowTitle}>{label}</Text>
                <Switch
                  value={settings[key]}
                  onValueChange={(value) => setSettings((prev) => ({ ...prev, [key]: value }))}
                  trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
                  thumbColor={COLORS.white}
                  accessibilityLabel={label}
                  accessibilityRole="switch"
                />
              </View>
            ))}
          </View>
        ) : null}
        {settingRow(
          'language',
          'Language',
          'Choose your preferred language',
          <Text style={styles.valueBadge}>English</Text>,
          () => toggleExpanded('language'),
        )}
        {expanded === 'language' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              English first, with an Arabic explanation underneath — the same bilingual style across
              the whole app. There is no separate language switch.
            </Text>
          </View>
        ) : null}
        {settingRow(
          'data',
          'Data & Storage',
          'Manage downloads and cache',
          <Text style={styles.valueBadge}>On-device</Text>,
          () => toggleExpanded('data'),
        )}
        {expanded === 'data' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Export, erase and account deletion are in “Your Data & Privacy” below. The export
              lists every on-device record, marks what syncs vs what stays local-only, and redacts
              session tokens and password/PIN hashes.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Learning & Study */}
      <Text style={styles.sectionTitle} accessibilityRole="header">
        Learning &amp; Study
      </Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'reminders',
          'Learning Reminders',
          settings.dailyReminderEnabled
            ? `Daily at ${formatReminderTime(settings.reminderTime)} on this device, with your permission`
            : 'Daily study reminders are off',
          <Switch
            value={settings.dailyReminderEnabled}
            onValueChange={(value) => {
              setSettings((prev) => ({ ...prev, dailyReminderEnabled: value }));
              // Turning reminders on is the explicit learner action that
              // may ask for notification permission (Phase 22).
              if (value) void requestReminderPermission();
            }}
            trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
            thumbColor={COLORS.white}
            accessibilityLabel="Learning reminders. Daily local study reminder on this device."
            accessibilityRole="switch"
          />,
          () =>
            setSettings((prev) => ({
              ...prev,
              dailyReminderEnabled: !prev.dailyReminderEnabled,
            })),
        )}
        {settings.dailyReminderEnabled ? (
          <View style={styles.expanded}>
            <Text style={styles.label}>Reminder time (24-hour)</Text>
            <TextInput
              style={sharedStyles.input}
              value={timeText}
              onChangeText={(value) => {
                setTimeText(value);
                setTimeError(null);
              }}
              onBlur={handleTimeBlur}
              placeholder="HH:MM, e.g. 18:00"
              placeholderTextColor={COLORS.mutedDark}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              accessibilityLabel="HH:MM, e.g. 18:00"
            />
            {timeError ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {timeError}
              </Text>
            ) : null}
            <Text style={styles.expandedText}>
              Reminder: {formatReminderTime(settings.reminderTime)} every day, on this device only,
              while NurseVerse is open. It needs your notification permission — check the real state
              below.
            </Text>
            <ReminderCard settings={settings} />
          </View>
        ) : null}
        {settingRow(
          'offline',
          'Offline Content',
          'Download lesson packs for offline use',
          <Text style={styles.valueBadge}>Offline</Text>,
          () => toggleExpanded('offline'),
        )}
        {expanded === 'offline' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              In the installed app the curriculum is bundled. In the web version, lesson packs are
              cached after you open them — or download all 19 packs now (about 18 MB) so every
              lesson and quiz opens offline. Progress always saves on this device.
            </Text>
            <Button
              label={offlineBusy ? 'Downloading…' : 'Download lessons for offline'}
              size="lg"
              fullWidth
              style={styles.inlineButton}
              onPress={() => void handleOfflineDownload()}
              loading={offlineBusy}
              accessibilityLabel="Download all lessons for offline use"
            />
            {offlineMessage ? (
              <Text style={styles.success} accessibilityLiveRegion="polite">
                {offlineMessage}
              </Text>
            ) : null}
            <Button
              variant="secondary"
              label="Install app on this device"
              fullWidth
              style={styles.inlineButton}
              onPress={() => {
                const install = (
                  globalThis as {
                    nurseverseInstall?: () => Promise<string>;
                  }
                ).nurseverseInstall;
                if (!install) {
                  setOfflineMessage(
                    'Install is available from your browser menu (Add to Home Screen) in the web version.',
                  );
                  return;
                }
                void install().then((outcome) =>
                  setOfflineMessage(
                    outcome === 'accepted'
                      ? 'NurseVerse is installing on this device.'
                      : outcome === 'dismissed'
                        ? 'Install dismissed. You can install later from the browser menu.'
                        : 'Install prompt is not available right now — use Add to Home Screen in your browser menu.',
                  ),
                );
              }}
              accessibilityLabel="Install NurseVerse on this device"
            />
          </View>
        ) : null}
        {settingRow(
          'reset',
          'Reset Progress',
          'Erase all local data and start over',
          <Text style={styles.resetChevron}>›</Text>,
          () => toggleExpanded('reset'),
        )}
        {expanded === 'reset' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              This erases EVERYTHING stored on this device — profile, progress, evidence, settings,
              store data and order draft, community activity, competitions, challenges, CPD log,
              notes, diagnostic and study plan, partner interest, authoring drafts, owner protection
              and server sessions. It does not delete your server account or its synced records. It
              cannot be undone.
            </Text>
            {confirmReset ? (
              <>
                <Button
                  variant="danger"
                  label="Yes, erase everything"
                  size="lg"
                  fullWidth
                  style={styles.deleteButton}
                  onPress={() => void handleReset()}
                />
                <Button
                  variant="ghost"
                  label="Cancel"
                  fullWidth
                  style={styles.cancelButton}
                  onPress={() => setConfirmReset(false)}
                />
              </>
            ) : (
              <Button
                variant="secondary"
                label="Reset all local data"
                fullWidth
                style={styles.inlineButton}
                onPress={() => setConfirmReset(true)}
              />
            )}
            {resetDone ? (
              <Text style={styles.success} accessibilityLiveRegion="polite">
                All local data erased. The app is back to its first-launch state.
              </Text>
            ) : null}
          </View>
        ) : null}
      </Card>

      {/* Your Data & Privacy */}
      <Text style={styles.sectionTitle} accessibilityRole="header">
        Your Data &amp; Privacy
      </Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'export-data',
          'Export my data',
          'Download your on-device data as JSON',
          undefined,
          () => toggleExpanded('export-data'),
        )}
        {expanded === 'export-data' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              The export lists every record stored on this device, marks what syncs to your account
              vs what stays local-only, and redacts session tokens and password/PIN hashes.
            </Text>
            <Button
              label="Export my data"
              size="lg"
              fullWidth
              style={styles.inlineButton}
              onPress={() => void handleExport()}
              accessibilityLabel="Export my data as a JSON file"
            />
            {exportMessage ? (
              <Text style={styles.success} accessibilityLiveRegion="polite">
                {exportMessage}
              </Text>
            ) : null}
          </View>
        ) : null}
        {settingRow(
          'error-log',
          'Error log & crash reports',
          'On-device only unless you opt in to send',
          undefined,
          () => toggleExpanded('error-log'),
        )}
        {expanded === 'error-log' ? (
          <View style={styles.expanded}>
            <ErrorLogCard />
          </View>
        ) : null}
        {settingRow(
          'perf-vitals',
          'Performance on this device',
          'Web Vitals measured locally, never sent',
          undefined,
          () => toggleExpanded('perf-vitals'),
        )}
        {expanded === 'perf-vitals' ? (
          <View style={styles.expanded}>
            <PerfVitalsCard />
          </View>
        ) : null}
        {settingRow(
          'delete-account',
          'Delete account',
          'Delete the server account and synced records',
          <Text style={styles.resetChevron}>›</Text>,
          () => toggleExpanded('delete-account'),
        )}
        {expanded === 'delete-account' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              This asks the server to delete your account and its synced profile, progress,
              competency records, certificates, community and competition rows, then erases this
              device. If server deletion is not switched on yet, or the account holds
              reviewer/instructor records, the app will say so and nothing will be deleted. Export
              your data first if you want a copy.
            </Text>
            <Text style={styles.label}>Type DELETE to confirm</Text>
            <TextInput
              style={sharedStyles.input}
              value={deleteText}
              onChangeText={setDeleteText}
              placeholder="DELETE"
              placeholderTextColor={COLORS.mutedDark}
              autoCapitalize="characters"
              autoCorrect={false}
              accessibilityLabel="Type DELETE to confirm account deletion"
            />
            {deleteError ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {deleteError}
              </Text>
            ) : null}
            {deleteMessage ? (
              <Text style={styles.success} accessibilityLiveRegion="polite">
                {deleteMessage}
              </Text>
            ) : null}
            <Button
              variant="danger"
              label={deleteBusy ? 'Deleting…' : 'Delete my account'}
              size="lg"
              fullWidth
              style={styles.deleteButton}
              onPress={() => void handleDeleteAccount()}
              loading={deleteBusy}
              accessibilityLabel="Delete my server account permanently"
            />
          </View>
        ) : null}
        {settingRow(
          'privacy',
          'Privacy Policy',
          'What syncs, what stays on this device',
          undefined,
          () => navigation?.navigate('Legal', { doc: 'privacy' }),
        )}
        {settingRow(
          'data-deletion',
          'Data Deletion',
          'Exactly what each erase/delete removes',
          undefined,
          () => navigation?.navigate('Legal', { doc: 'data-deletion' }),
        )}
      </Card>

      {/* Support & Help */}
      <Text style={styles.sectionTitle} accessibilityRole="header">
        Support &amp; Help
      </Text>
      <Card style={styles.groupCard}>
        {settingRow('help', 'Help Center', 'Find answers to common questions', undefined, () =>
          toggleExpanded('help'),
        )}
        {expanded === 'help' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              • Your profile details live on this device; your account syncs progress and competency
              when signed in.{'\n'}• Forgot your password? Use “Forgot password?” on the sign-in
              screen for an emailed reset link.{'\n'}• Progress, store items and forum posts are
              saved on-device automatically.
            </Text>
          </View>
        ) : null}
        {settingRow('contact', 'Contact Us', 'Get in touch with our support team', undefined, () =>
          toggleExpanded('contact'),
        )}
        {expanded === 'contact' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              There is no support team to contact yet. Account help is self-service: password reset
              and confirmation resend are on the sign-in / create-account screens.
            </Text>
          </View>
        ) : null}
        {settingRow('terms', 'Terms & Conditions', 'Read our terms of use', undefined, () =>
          navigation?.navigate('Legal', { doc: 'terms' }),
        )}
        {settingRow('about', 'About NurseVerse', `Version ${APP_VERSION}`, undefined, () =>
          toggleExpanded('about'),
        )}
        {expanded === 'about' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              NurseVerse V3 — Global Nursing Education.{'\n'}Version {APP_VERSION}.{'\n'}
              Offline-first; progress & competency sync when signed in. Learn Today · Care Tomorrow.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Log Out */}
      <Card
        style={styles.logoutCard}
        onPress={() => {
          signOut();
          void signOutEverywhere();
          navigation?.reset({ index: 0, routes: [{ name: 'Welcome' }] });
        }}
      >
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.logoutTitle}>Log Out</Text>
            <Text style={styles.rowSub}>Lock this profile and revoke server sessions</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </Card>

      <Text style={styles.footer}>
        NurseVerse V3 · Version {APP_VERSION}
        {'\n'}Offline-first · Progress & competency sync when signed in
      </Text>
      {!settingsLoaded ? <Text style={styles.footer}>Loading settings…</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.xxxl,
    width: '100%',
    maxWidth: CONTENT_WIDTH.standard,
    alignSelf: 'center',
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: '800',
  },
  headerSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xs,
    marginBottom: SPACING.md,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '800',
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  profileRole: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
  },
  profileMotto: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
  },
  editButton: { alignSelf: 'flex-start' },
  createButton: {
    marginTop: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    letterSpacing: 0.2,
    marginTop: SPACING.xxl,
    marginBottom: SPACING.sm,
  },
  groupCard: {
    paddingVertical: SPACING.xs,
  },
  rowPressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingRight: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  rowText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  rowTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  rowSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  resetChevron: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  valueBadge: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  expanded: {
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSoft,
  },
  expandedText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  inlineButton: {
    marginTop: SPACING.md,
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
  deleteButton: { marginTop: SPACING.md },
  cancelButton: { marginTop: SPACING.sm },
  logoutCard: {
    marginTop: SPACING.xl,
    borderColor: COLORS.cyan,
  },
  logoutTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  footer: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  return (
    <DetailFrame title="Settings" navigation={navigation} current="Settings">
      <SettingsDetail navigation={navigation} />
    </DetailFrame>
  );
}
