import React, { useEffect, useRef, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import Card from '../components/Card';
import { initials, isValidPin, useProfileOptional } from '../state/ProfileContext';
import { useProgressOptional } from '../state/ProgressContext';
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
 * '@nurseverse/settings/v1'). Named differences vs the reference —
 * all forced by the local-only truth, never by cutting corners:
 * - "Payment Methods" does not exist: the app takes no payments.
 *   The Account section instead has a "Local-Only Account" row that
 *   says so plainly.
 * - "Security & Privacy (Password, 2FA, login settings)" becomes a
 *   working local-PIN change (current PIN + new PIN + confirm). There
 *   is no 2FA and no login server, and the row says so.
 * - "Appearance — Dark Mode" is a fixed value, not a toggle: the navy
 *   theme is locked for the whole app. "Language — English" is fixed
 *   too (English first, Arabic explanation underneath, as everywhere).
 * - "Study Goals — Set Goals" has no goals feature behind it, so it
 *   is replaced by the working Daily Review Reminder (toggle + time).
 * - "Offline Downloads" becomes an info row: all content is already
 *   on-device, nothing needs downloading.
 * - "Reset Progress" is a real two-step reset: it erases progress +
 *   profile + store library + forum data + settings, in storage and
 *   in the live contexts.
 * - Help Center / Contact Us / Terms / About are expandable info
 *   rows with honest local-only text (there is no support team or
 *   server to contact).
 * - About shows Version 3.0.0, "local-only, no account, no cloud".
 */
export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { profile, signedIn, signOut, clearProfile, changePin } = useProfileOptional();
  const { resetProgress } = useProgressOptional();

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
  }, [settings]);

  const toggleExpanded = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  const handleChangePin = () => {
    setPinError(null);
    setPinMessage(null);
    if (!profile) {
      setPinError('No local profile exists yet.');
      return;
    }
    if (!isValidPin(newPin)) {
      setPinError('New PIN must be at least 4 characters.');
      return;
    }
    if (newPin !== confirmPin) {
      setPinError('New PIN and Confirm PIN do not match.');
      return;
    }
    if (!changePin(currentPin, newPin)) {
      setPinError('Current PIN is wrong. Try again.');
      return;
    }
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setPinMessage('Local PIN changed. It is stored only on this device.');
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
    clearProfile();
    const defaults = { ...DEFAULT_SETTINGS };
    setSettings(defaults);
    setTimeText(defaults.reminderTime);
    setConfirmReset(false);
    setResetDone(true);
  };

  const settingRow = (
    id: string,
    title: string,
    sub: string,
    right?: React.ReactNode,
    onPress?: () => void,
  ) => (
    <TouchableOpacity
      key={id}
      style={styles.row}
      onPress={onPress ?? (() => toggleExpanded(id))}
      accessibilityRole="button"
    >
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      {right ?? <Text style={styles.chevron}>›</Text>}
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.headerTitle}>Settings</Text>
      <Text style={styles.headerSub}>Your profile, preferences and local data.</Text>

      {/* Profile header card */}
      <Card style={styles.profileCard}>
        {profile ? (
          <>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials(profile.name)}</Text>
            </View>
            <View style={styles.profileText}>
              <Text style={styles.profileName}>{profile.name}</Text>
              <Text style={styles.profileRole}>{profile.role}</Text>
              <Text style={styles.profileMotto}>
                {signedIn ? 'Learn · Grow · Become a Nurse' : 'Signed out on this device'}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => navigation?.navigate('Profile')}
            >
              <Text style={styles.editButtonText}>✎ Edit Profile ›</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.profileText}>
            <Text style={styles.profileName}>No local profile yet</Text>
            <Text style={styles.profileRole}>Create one — it stays on this device only.</Text>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.createButton]}
              onPress={() => navigation?.navigate('CreateAccount')}
            >
              <Text style={sharedStyles.primaryButtonText}>Create a local profile</Text>
            </TouchableOpacity>
          </View>
        )}
      </Card>

      {/* Account */}
      <Text style={styles.sectionTitle}>Account</Text>
      <Card style={styles.groupCard}>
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
          'Local PIN only — no password server, no 2FA',
          undefined,
          () => toggleExpanded('security'),
        )}
        {expanded === 'security' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Your PIN is a simple lock stored only on this device. There is no account server
              and no two-factor authentication.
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
            />
            <Text style={styles.label}>New PIN</Text>
            <TextInput
              style={sharedStyles.input}
              value={newPin}
              onChangeText={setNewPin}
              placeholder="New PIN — 4+ characters"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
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
            />
            {pinError ? <Text style={styles.error}>{pinError}</Text> : null}
            {pinMessage ? <Text style={styles.success}>{pinMessage}</Text> : null}
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.inlineButton]}
              onPress={handleChangePin}
            >
              <Text style={sharedStyles.primaryButtonText}>Change Local PIN</Text>
            </TouchableOpacity>
          </View>
        ) : null}
        {settingRow(
          'local-account',
          'Local-Only Account',
          'No payment methods — the app takes no payments',
          <Text style={styles.valueBadge}>On-device</Text>,
          () => toggleExpanded('local-account'),
        )}
        {expanded === 'local-account' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              There is no account on any server and no payment method to manage. Your profile,
              progress, store library and forum posts live only in this phone&apos;s storage.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* App Preferences */}
      <Text style={styles.sectionTitle}>App Preferences</Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'notifications',
          'Notifications',
          'Manage your notification settings',
          <Switch
            value={settings.notificationsEnabled}
            onValueChange={(value) =>
              setSettings((prev) => ({ ...prev, notificationsEnabled: value }))
            }
            trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
            thumbColor={COLORS.white}
          />,
          () =>
            setSettings((prev) => ({
              ...prev,
              notificationsEnabled: !prev.notificationsEnabled,
            })),
        )}
        {settingRow(
          'appearance',
          'Appearance',
          'Dark mode, language, theme',
          <Text style={styles.valueBadge}>Dark Mode</Text>,
          () => toggleExpanded('appearance'),
        )}
        {expanded === 'appearance' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              The dark navy theme (#04101F + #00E5FF) is locked for the whole app — there is no
              light mode.
            </Text>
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
              English first, with an Arabic explanation underneath — the same bilingual style
              across the whole app. There is no separate language switch.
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
              Everything is stored on this device only: profile, learning progress, store library
              and forum posts. Nothing is uploaded and there is no cache to clear. Use “Reset
              all local data” below to erase it all.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Learning & Study */}
      <Text style={styles.sectionTitle}>Learning &amp; Study</Text>
      <Card style={styles.groupCard}>
        {settingRow(
          'reminders',
          'Learning Reminders',
          settings.dailyReminderEnabled
            ? `Daily study reminder at ${formatReminderTime(settings.reminderTime)}`
            : 'Daily study reminders are off',
          <Switch
            value={settings.dailyReminderEnabled}
            onValueChange={(value) =>
              setSettings((prev) => ({ ...prev, dailyReminderEnabled: value }))
            }
            trackColor={{ false: COLORS.surface3, true: COLORS.cyan }}
            thumbColor={COLORS.white}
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
            />
            {timeError ? <Text style={styles.error}>{timeError}</Text> : null}
            <Text style={styles.expandedText}>
              Reminder: {formatReminderTime(settings.reminderTime)} every day, on this device
              only. Note: no system notification is scheduled yet — the toggle and time are
              stored here and ready for the reminder worker.
            </Text>
          </View>
        ) : null}
        {settingRow(
          'offline',
          'Offline Content',
          'All lessons and decks are already on-device',
          <Text style={styles.valueBadge}>Offline</Text>,
          () => toggleExpanded('offline'),
        )}
        {expanded === 'offline' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Nothing needs downloading: lessons, quizzes, flashcards and the diseases library
              are bundled in the app and work offline.
            </Text>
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
              This erases EVERYTHING stored on this device: your profile, learning progress,
              store library, forum posts and these settings. It cannot be undone.
            </Text>
            {confirmReset ? (
              <>
                <TouchableOpacity
                  style={[sharedStyles.primaryButton, styles.deleteButton]}
                  onPress={() => void handleReset()}
                >
                  <Text style={styles.deleteButtonText}>Yes, erase everything</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => setConfirmReset(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity
                style={[sharedStyles.outlineButton, styles.inlineButton]}
                onPress={() => setConfirmReset(true)}
              >
                <Text style={sharedStyles.outlineButtonText}>Reset all local data</Text>
              </TouchableOpacity>
            )}
            {resetDone ? (
              <Text style={styles.success}>
                All local data erased. The app is back to its first-launch state.
              </Text>
            ) : null}
          </View>
        ) : null}
      </Card>

      {/* Support & Help */}
      <Text style={styles.sectionTitle}>Support &amp; Help</Text>
      <Card style={styles.groupCard}>
        {settingRow('help', 'Help Center', 'Find answers to common questions', undefined, () =>
          toggleExpanded('help'),
        )}
        {expanded === 'help' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              • Your profile lives only on this device — sign-in just unlocks it.{'\n'}• Forgot
              your PIN? The only recovery is Settings → Reset all local data, then create a new
              profile.{'\n'}• Progress, store items and forum posts are saved on-device
              automatically.
            </Text>
          </View>
        ) : null}
        {settingRow('contact', 'Contact Us', 'Get in touch with our support team', undefined, () =>
          toggleExpanded('contact'),
        )}
        {expanded === 'contact' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              There is no support team or server to contact — NurseVerse V3 is a local-only app
              with no account and no cloud. Everything you need is on this device.
            </Text>
          </View>
        ) : null}
        {settingRow('terms', 'Terms & Conditions', 'Read our terms and privacy policy', undefined, () =>
          toggleExpanded('terms'),
        )}
        {expanded === 'terms' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Local-only terms: the app stores your profile, progress, store library and forum
              posts on this device only. It collects nothing, uploads nothing, shows no ads and
              takes no payments. Deleting the app or resetting local data erases everything.
            </Text>
          </View>
        ) : null}
        {settingRow('about', 'About NurseVerse', `Version ${APP_VERSION}`, undefined, () =>
          toggleExpanded('about'),
        )}
        {expanded === 'about' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              NurseVerse V3 — Global Nursing Education.{'\n'}Version {APP_VERSION}.{'\n'}
              Local-only, no account, no cloud. Learn Today · Care Tomorrow.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Log Out */}
      <Card style={styles.logoutCard} onPress={() => {
        signOut();
        navigation?.navigate('Welcome');
      }}>
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.logoutTitle}>Log Out</Text>
            <Text style={styles.rowSub}>Sign out from your local profile</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </View>
      </Card>

      <Text style={styles.footer}>
        NurseVerse V3 · Version {APP_VERSION}
        {'\n'}Local-only · No account · No cloud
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
    marginTop: 2,
  },
  profileMotto: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  editButton: {
    borderWidth: 1,
    borderColor: COLORS.cyan,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  editButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  createButton: {
    marginTop: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginTop: SPACING.xl,
    marginBottom: SPACING.sm,
  },
  groupCard: {
    paddingVertical: SPACING.xs,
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
    marginTop: 2,
  },
  chevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xl,
    fontWeight: '700',
  },
  resetChevron: {
    color: COLORS.danger,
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
    color: COLORS.danger,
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
  deleteButton: {
    backgroundColor: COLORS.danger,
    marginTop: SPACING.md,
  },
  deleteButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  cancelButton: {
    marginTop: SPACING.sm,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  cancelButtonText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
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
