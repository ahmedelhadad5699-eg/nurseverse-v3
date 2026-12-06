import { DetailFrame } from '../ui/PageShell';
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
import { initials, useProfileOptional } from '../state/ProfileContext';
import { loadValidStudentSession, signOutEverywhere } from '../student/account';
import { changeMyPassword } from '../student/remote';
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
 * '@nurseverse/settings/v1'). Truthful account model: the profile and
 * settings live on this device; a server account (email/Google) holds
 * identity, competency and synced progress. Password change updates
 * the server password when a session exists and the device-unlock
 * hash always; without a session it is device-only and says so.
 * Log Out locks the profile AND revokes server sessions. Reset
 * erases device data and sessions, not the server account.
 */
export function SettingsDetail({ navigation }: SettingsScreenProps) {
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
            <Text style={styles.profileRole}>Create one — profile on-device, account syncs your record.</Text>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.createButton]}
              onPress={() => navigation?.navigate('CreateAccount')}
            >
              <Text style={sharedStyles.primaryButtonText}>Create your account</Text>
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
          'Account password — no 2FA yet',
          undefined,
          () => toggleExpanded('security'),
        )}
        {expanded === 'security' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              This password unlocks this device (only a hash is stored here) and, when you are
              signed in to your account, is changed on the server too. There is no two-factor
              authentication yet. Session tokens are stored in app storage, which is not
              encrypted.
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
              placeholder="New password — 8+ characters"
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
              onPress={() => void handleChangePin()}
            >
              <Text style={sharedStyles.primaryButtonText}>Change password</Text>
            </TouchableOpacity>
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
              No payment method to manage. Your profile details, store library and forum posts
              live on this device; your account email, competency record and synced progress
              live on the server when you are signed in.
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
              Profile details and store library stay on this device. When signed in, progress,
              competency records, forum posts and competition scores sync to your server account
              once their backend tables are switched on; until then they stay on this device.
              Use “Reset all local data” below to erase device data and sign out everywhere on
              this device.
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
              This erases EVERYTHING stored on this device — profile, progress, store library,
              forum posts, settings and server sessions. It does not delete your server account
              or its synced records. It cannot be undone.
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
              • Your profile details live on this device; your account syncs progress and
              competency when signed in.{'\n'}• Forgot your password? Use “Forgot password?”
              on the sign-in screen for an emailed reset link.{'\n'}• Progress, store items
              and forum posts are saved on-device automatically.
            </Text>
          </View>
        ) : null}
        {settingRow('contact', 'Contact Us', 'Get in touch with our support team', undefined, () =>
          toggleExpanded('contact'),
        )}
        {expanded === 'contact' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              There is no support team to contact yet. Account help is self-service: password
              reset and confirmation resend are on the sign-in / create-account screens.
            </Text>
          </View>
        ) : null}
        {settingRow('terms', 'Terms & Conditions', 'Read our terms and privacy policy', undefined, () =>
          toggleExpanded('terms'),
        )}
        {expanded === 'terms' ? (
          <View style={styles.expanded}>
            <Text style={styles.expandedText}>
              Your profile details and store library stay on this device. With an account, your
              email, display name, competency record and synced progress are stored on the server
              under row-level security; forum posts and competition scores sync the same way once
              their backend tables are switched on. No ads, no payments. Resetting local data
              erases this device and signs it out; it does not delete the account.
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
              Offline-first, with account sync. Learn Today · Care Tomorrow.
            </Text>
          </View>
        ) : null}
      </Card>

      {/* Log Out */}
      <Card style={styles.logoutCard} onPress={() => {
        signOut();
        void signOutEverywhere();
        navigation?.navigate('Welcome');
      }}>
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
        {'\n'}Offline-first · Account sync when signed in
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

// ---------------------------------------------------------------------------
// Design view (design_20): the owner's artwork with live text on top.
// Rows open the working detail view above (PIN change, reminder, reset, info).
// ---------------------------------------------------------------------------
import DesignCanvas, { Box, DText, Hit, InitialsText } from '../components/DesignCanvas';
import DesignShell from '../components/DesignShell';

const SHELL_20 = {
  items: [
    { y: 176, tab: 'Home' }, { y: 219, tab: 'Learn' }, { y: 262, stack: 'Specialties' }, { y: 306, tab: 'Quizzes' },
    { y: 349, stack: 'ClinicalCases' }, { y: 392, stack: 'SimulationLab' }, { y: 434, stack: 'Store' }, { y: 475, stack: 'Forum' },
    { y: 522, stack: 'DoctorChannels' }, { y: 566, stack: 'Community' }, { y: 613, stack: 'Library' },
    { y: 659, stack: 'Messages' }, { y: 706, stack: 'Notifications' }, { y: 757, stack: 'Settings' },
  ],
  tabs: [
    { x: 243, tab: 'Home', label: 'Home' }, { x: 341, tab: 'Learn', label: 'Learn' }, { x: 435, stack: 'Store', label: 'Store' },
    { x: 525, stack: 'Forum', label: 'Forum' }, { x: 627, stack: 'Community', label: 'Community' }, { x: 731, tab: 'More', label: 'More' },
  ],
  sidebarW: 184, itemH: 42, badgeX: 158, badgeYs: [659, 706], badgeR: 13,
  user: { nameX: 74, nameY: 944, roleY: 962, avatarX: 42, avatarY: 957, w: 100, cardY: 930, cardH: 56, size: 11 },
  logoutY: 1018, tabY: 1496, tabH: 70, current: 'Settings',
};

const CS = 1.0554;
const v = (n: number) => n; // true design px (canvas coordScale 1)
const CY = '#19E6F4';

const ROWS: { y: number; title: string; sub: string; open: string }[] = [
  { y: 266, title: 'Personal Information', sub: 'Name, email, phone, date of birth', open: 'Profile' },
  { y: 330, title: 'Security & Privacy', sub: 'Change your account password (no 2FA yet)', open: 'detail' },
  { y: 395, title: 'Account', sub: 'No payments; account syncs your record', open: 'detail' },
  { y: 512, title: 'Notifications', sub: 'Manage your notification settings', open: 'detail' },
  { y: 577, title: 'Appearance', sub: 'Dark mode (fixed), language, theme', open: 'detail' },
  { y: 643, title: 'Language', sub: 'English with Arabic explanations', open: 'detail' },
  { y: 707, title: 'Data & Storage', sub: 'All content is already on this device', open: 'detail' },
  { y: 823, title: 'Study Reminder', sub: 'Set your daily review reminder time', open: 'detail' },
  { y: 886, title: 'Learning Reminders', sub: 'Daily study reminders and notifications', open: 'toggle' },
  { y: 951, title: 'Offline Downloads', sub: 'Nothing to download: content is on-device', open: 'detail' },
  { y: 1016, title: 'Reset Progress', sub: 'Reset your learning progress', open: 'detail' },
  { y: 1132, title: 'Help Center', sub: 'Find answers to common questions', open: 'detail' },
  { y: 1193, title: 'Contact Us', sub: 'Self-service account help', open: 'detail' },
  { y: 1256, title: 'Terms & Conditions', sub: 'Read our terms and privacy policy', open: 'detail' },
  { y: 1318, title: 'About NurseVerse', sub: `Version ${APP_VERSION}`, open: 'detail' },
  { y: 1397, title: 'Log Out', sub: 'Sign out from your account', open: 'logout' },
];

function SettingsScreenDesign({ navigation }: SettingsScreenProps) {
  const [detail, setDetail] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({ ...DEFAULT_SETTINGS });
  const loaded = useRef(false);
  const { profile, signOut } = useProfileOptional();
  useEffect(() => {
    let c = false;
    (async () => {
      const l = await loadSettings();
      if (!c) { setSettings(l); loaded.current = true; }
    })();
    return () => { c = true; };
  }, []);
  if (detail) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.background }}>
        <TouchableOpacity
          onPress={() => setDetail(false)}
          accessibilityLabel="Back to Settings"
          style={{ padding: SPACING.md, flexDirection: 'row', alignItems: 'center' }}
        >
          <Text style={{ color: COLORS.cyan, fontSize: FONT_SIZE.md }}>‹ Settings</Text>
        </TouchableOpacity>
        <SettingsDetail navigation={navigation} />
      </View>
    );
  }
  const name = profile?.name ?? 'Guest';
  const toggle = () => {
    const next = { ...settings, dailyReminderEnabled: !settings.dailyReminderEnabled };
    setSettings(next);
    if (loaded.current) void saveSettings(next);
  };
  const act = (o: string) => {
    if (o === 'detail') setDetail(true);
    else if (o === 'toggle') toggle();
    else if (o === 'logout') { signOut(); void signOutEverywhere(); navigation?.navigate('Welcome'); }
    else navigation?.navigate(o as never);
  };
  const on = settings.dailyReminderEnabled;
  return (
    <DesignCanvas bg={require('../../assets/design/bg-settings.jpg')} designW={800} designH={1600}>
      <DesignShell navigation={navigation as never} cfg={SHELL_20} />
      {/* profile card */}
      <Box x={v(214)} y={v(103)} w={v(76)} h={v(76)} style={{ borderRadius: 999, borderWidth: 2, borderColor: CY, backgroundColor: '#0B3556', alignItems: 'center', justifyContent: 'center' }}>
        <InitialsText d={v(76)}>{initials(name)}</InitialsText>
      </Box>
      <DText x={v(320)} y={v(108)} w={v(300)} size={v(23)} weight="700">{name}</DText>
      <DText x={v(320)} y={v(139)} w={v(300)} size={v(16)} color="#BBD3EA">{profile?.role ?? 'Local profile'}</DText>
      <Hit x={v(634)} y={v(120)} w={v(132)} h={v(46)} onPress={() => navigation?.navigate('Profile')} label="Edit Profile" />
      {ROWS.map((r) => (
        <React.Fragment key={r.title}>
          <DText x={v(283)} y={v(r.y - 10)} w={v(380)} size={v(15.5)} weight="600" color={r.title === 'Log Out' ? CY : '#FFFFFF'}>{r.title}</DText>
          <DText x={v(283)} y={v(r.y + 12)} w={v(380)} size={v(13.5)} color="#B6D0EA">{r.sub}</DText>
          <Hit x={v(214)} y={v(r.y - 30)} w={v(570)} h={v(58)} onPress={() => act(r.open)} label={r.title} />
        </React.Fragment>
      ))}
      <DText x={v(630)} y={v(577)} w={v(100)} size={v(15)} color="#EAF4FF" align="right">Dark Mode</DText>
      <DText x={v(630)} y={v(643)} w={v(92)} size={v(15)} color="#EAF4FF" align="right">English</DText>
      <DText x={v(620)} y={v(823)} w={v(120)} size={v(15)} color="#EAF4FF" align="right">{settings.reminderTime}</DText>
      <Box x={v(722)} y={v(884)} w={v(46)} h={v(26)} style={{ borderRadius: 999, backgroundColor: on ? '#12A8E8' : '#2B4560', justifyContent: 'center', paddingHorizontal: 2 }}>
        <View style={{ width: 13, height: 13, borderRadius: 999, backgroundColor: '#fff', alignSelf: on ? 'flex-end' : 'flex-start' }} />
      </Box>
    </DesignCanvas>
  );
}


export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  return (
    <DetailFrame title="Settings" navigation={navigation} current="Settings">
      <SettingsDetail navigation={navigation} />
    </DetailFrame>
  );
}
