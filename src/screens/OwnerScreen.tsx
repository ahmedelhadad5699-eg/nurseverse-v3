/**
 * NurseVerse V3 — Owner Console.
 *
 * Private control page for the platform owner, protected by an owner
 * PIN that only the owner sets and knows (stored as a salted hash on
 * this device only; the console locks on every app restart).
 *
 * Everything shown is REAL, computed from the local content catalog
 * and the on-device contexts — no invented numbers:
 * - Platform content: levels, lessons, quizzes, flashcards, diseases,
 *   simulations, clinical cases, products.
 * - Learner activity: real progress from this device.
 * - Community & store: real forum and store activity from this device.
 * - Users: the on-device profile (sign out / delete with confirm).
 * - Data management: reset progress, clear forum activity, reset all
 *   local data — each behind a two-tap confirmation.
 * - Security: change / remove the owner PIN, lock the console.
 */

import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import ScreenShell from '../components/ScreenShell';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import { useOwner } from '../state/OwnerContext';
import { useProfile } from '../state/ProfileContext';
import { useProgress } from '../state/ProgressContext';
import { useForum } from '../state/ForumContext';
import { useStore } from '../state/StoreContext';
import { isValidOwnerPin } from '../utils/pinHash';
import { resetAllLocalData } from '../state/settings';
import { CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS } from '../data/curriculum/levels';
import { ALL_DECKS, ALL_LESSONS, ALL_QUIZ_SETS } from '../data/catalog';
import { DISEASES } from '../data/diseases';
import { SIMULATIONS } from '../data/simulations';
import { CLINICAL_CASES } from '../data/clinicalCases';
import { STORE_PRODUCTS } from '../data/store';
import { SPECIALTY_TRACKS } from '../data/specialties';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface OwnerScreenProps {
  navigation?: AppNavigation;
}

/** Two-tap confirm button for destructive actions. */
function ConfirmButton({
  label,
  confirmLabel,
  danger,
  onConfirm,
}: {
  label: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
}) {
  const [armed, setArmed] = useState(false);
  return (
    <TouchableOpacity
      style={[sharedStyles.outlineButton, danger && styles.dangerButton, styles.actionButton]}
      onPress={() => {
        if (armed) {
          setArmed(false);
          onConfirm();
        } else {
          setArmed(true);
        }
      }}
    >
      <Text style={[sharedStyles.outlineButtonText, danger && styles.dangerText]}>
        {armed ? confirmLabel : label}
      </Text>
    </TouchableOpacity>
  );
}

export default function OwnerScreen({ navigation }: OwnerScreenProps) {
  const owner = useOwner();
  const profile = useProfile();
  const progress = useProgress();
  const forum = useForum();
  const store = useStore();

  const [pin, setPin] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [newPin, setNewPin] = useState('');
  const [message, setMessage] = useState('');

  const stats = useMemo(() => {
    const totalQuestions = ALL_QUIZ_SETS.reduce((sum, set) => sum + set.questions.length, 0);
    const totalCards = ALL_DECKS.reduce((sum, deck) => sum + deck.cards.length, 0);
    const bestScores = Object.values(progress.quizBestScores);
    const avgBest =
      bestScores.length > 0
        ? Math.round(bestScores.reduce((a, b) => a + b, 0) / bestScores.length)
        : null;
    const replyCount = Object.values(forum.replies).reduce((sum, list) => sum + list.length, 0);
    return {
      totalQuestions,
      totalCards,
      lessonsCompleted: progress.completedLessonIds.size,
      quizzesAttempted: Object.keys(progress.quizAttempts).length,
      avgBest,
      activeDays: progress.activityDays.length,
      cardsReviewed: Object.keys(progress.cardReviews).length,
      userPosts: forum.userPosts.length,
      userReplies: replyCount,
      likesGiven: forum.likedPostIds.length,
      libraryItems: store.library.length,
      wishlistItems: store.wishlist.length,
      cartItems: store.cartCount,
    };
  }, [progress, forum, store]);

  const handleSetup = () => {
    if (!isValidOwnerPin(pin)) {
      setMessage('Choose a PIN of 4 to 12 digits.');
      return;
    }
    if (pin !== pinConfirm) {
      setMessage('The two PINs do not match.');
      return;
    }
    if (owner.setupOwnerPin(pin)) {
      setPin('');
      setPinConfirm('');
      setMessage('');
    } else {
      setMessage('Owner access is already set up on this device.');
    }
  };

  const handleUnlock = () => {
    if (owner.unlockOwner(pin)) {
      setPin('');
      setMessage('');
    } else {
      setMessage('Wrong PIN. The owner PIN never leaves this device and cannot be recovered.');
    }
  };

  const handleChangePin = () => {
    if (!isValidOwnerPin(newPin)) {
      setMessage('The new PIN must be 4 to 12 digits.');
      return;
    }
    if (owner.changeOwnerPin(pin, newPin)) {
      setPin('');
      setNewPin('');
      setMessage('Owner PIN changed.');
    } else {
      setMessage('Current PIN is wrong.');
    }
  };

  // ---------- Gate: setup or unlock ----------
  if (!owner.unlocked) {
    const settingUp = !owner.isSetup;
    return (
      <ScreenShell
        title="Owner Console"
        subtitle={
          settingUp
            ? 'Set up private owner access for this device.'
            : 'Enter the owner PIN to open the console.'
        }
        showBack
        onBack={() => navigation?.goBack()}
      >
        <Card style={styles.gateCard}>
          <Text style={styles.gateTitle}>{settingUp ? 'Create the owner PIN' : 'Owner access'}</Text>
          <Text style={styles.gateText}>
            {settingUp
              ? 'This PIN protects platform stats, user and data management. Only the person who sets it can open this console. It is stored as a hash on this device only and cannot be recovered — remember it.'
              : 'The console is locked. It locks again every time the app restarts.'}
          </Text>
          <TextInput
            style={sharedStyles.input}
            value={pin}
            onChangeText={setPin}
            placeholder={settingUp ? 'Owner PIN (4–12 digits)' : 'Owner PIN'}
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="number-pad"
            secureTextEntry
          />
          {settingUp ? (
            <TextInput
              style={sharedStyles.input}
              value={pinConfirm}
              onChangeText={setPinConfirm}
              placeholder="Confirm owner PIN"
              placeholderTextColor={COLORS.mutedDark}
              keyboardType="number-pad"
              secureTextEntry
            />
          ) : null}
          {message ? <Text style={styles.errorText}>{message}</Text> : null}
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.gateButton]}
            onPress={settingUp ? handleSetup : handleUnlock}
          >
            <Text style={sharedStyles.primaryButtonText}>
              {settingUp ? 'Set up owner access' : 'Unlock'}
            </Text>
          </TouchableOpacity>
        </Card>
        <Card style={styles.honestCard}>
          <Text style={styles.honestText}>
            On-device protection only: the PIN hash lives in this device's storage. It stops
            casual access to this console on this device; it is not server authentication and
            does not encrypt the app's data.
          </Text>
        </Card>
      </ScreenShell>
    );
  }

  // ---------- Unlocked console ----------
  return (
    <ScreenShell
      title="Owner Console"
      subtitle="Private platform control — visible only after the owner PIN."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <SectionHeader title="Platform content" />
      <View style={styles.statsRow}>
        <StatCard label="Levels" value={String(CURRICULUM_LEVELS.length)} />
        <StatCard label="Lessons" value={String(TOTAL_CURRICULUM_LESSONS)} />
        <StatCard label="Full lessons" value={String(ALL_LESSONS.length)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Quiz sets" value={String(ALL_QUIZ_SETS.length)} />
        <StatCard label="Questions" value={String(stats.totalQuestions)} />
        <StatCard label="Card decks" value={String(ALL_DECKS.length)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Flashcards" value={String(stats.totalCards)} />
        <StatCard label="Diseases" value={String(DISEASES.length)} />
        <StatCard label="Simulations" value={String(SIMULATIONS.length)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Clinical cases" value={String(CLINICAL_CASES.length)} />
        <StatCard label="Store products" value={String(STORE_PRODUCTS.length)} />
        <StatCard label="Specialty tracks" value={String(SPECIALTY_TRACKS.length)} />
      </View>

      <SectionHeader title="Learner activity (this device)" />
      <View style={styles.statsRow}>
        <StatCard label="Lessons done" value={String(stats.lessonsCompleted)} />
        <StatCard label="Quizzes tried" value={String(stats.quizzesAttempted)} />
        <StatCard
          label="Avg best score"
          value={stats.avgBest === null ? '—' : `${stats.avgBest}%`}
        />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Active days" value={String(stats.activeDays)} />
        <StatCard label="Cards reviewed" value={String(stats.cardsReviewed)} />
        <StatCard label="Library items" value={String(stats.libraryItems)} />
      </View>

      <SectionHeader title="Community & store (this device)" />
      <View style={styles.statsRow}>
        <StatCard label="Posts" value={String(stats.userPosts)} />
        <StatCard label="Replies" value={String(stats.userReplies)} />
        <StatCard label="Likes given" value={String(stats.likesGiven)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Wishlist" value={String(stats.wishlistItems)} />
        <StatCard label="Cart items" value={String(stats.cartItems)} />
        <StatCard label="Forum members" value="You only" />
      </View>

      <SectionHeader title="Users" />
      <Card>
        {profile.profile ? (
          <>
            <Text style={styles.rowText}>Name: {profile.profile.name}</Text>
            {profile.profile.email ? (
              <Text style={styles.rowText}>Email: {profile.profile.email}</Text>
            ) : null}
            <Text style={styles.rowText}>
              Joined: {profile.profile.createdAtISO.slice(0, 10)}
            </Text>
            <Text style={styles.rowText}>
              Status: {profile.signedIn ? 'Signed in on this device' : 'Locked'}
            </Text>
          </>
        ) : (
          <Text style={styles.rowText}>No profile on this device yet.</Text>
        )}
        <Text style={styles.noteText}>
          Accounts are on-device only — there is no server, so this is the complete user list.
        </Text>
        <View style={styles.actions}>
          {profile.profile && profile.signedIn ? (
            <ConfirmButton
              label="Sign out the profile"
              confirmLabel="Tap again to sign out"
              onConfirm={() => profile.signOut()}
            />
          ) : null}
          {profile.profile ? (
            <ConfirmButton
              label="Delete the profile"
              confirmLabel="Tap again to delete permanently"
              danger
              onConfirm={() => profile.clearProfile()}
            />
          ) : null}
        </View>
      </Card>

      <SectionHeader title="Data management" />
      <Card>
        <View style={styles.actions}>
          <ConfirmButton
            label="Reset learning progress"
            confirmLabel="Tap again to reset all progress"
            danger
            onConfirm={() => progress.resetProgress()}
          />
          <ConfirmButton
            label="Clear my forum activity"
            confirmLabel="Tap again to delete posts, replies and likes"
            danger
            onConfirm={() => forum.clearMyActivity()}
          />
          <ConfirmButton
            label="Reset ALL local data"
            confirmLabel="Tap again to erase everything on this device"
            danger
            onConfirm={() => {
              void resetAllLocalData();
              progress.resetProgress();
              profile.clearProfile();
              forum.clearMyActivity();
              owner.lockOwner();
            }}
          />
        </View>
        <Text style={styles.noteText}>
          Reset removes data from this device only. There is no server copy and no undo.
        </Text>
      </Card>

      <SectionHeader title="Security" />
      <Card>
        <Text style={styles.rowText}>Change owner PIN</Text>
        <TextInput
          style={sharedStyles.input}
          value={pin}
          onChangeText={setPin}
          placeholder="Current PIN"
          placeholderTextColor={COLORS.mutedDark}
          keyboardType="number-pad"
          secureTextEntry
        />
        <TextInput
          style={sharedStyles.input}
          value={newPin}
          onChangeText={setNewPin}
          placeholder="New PIN (4–12 digits)"
          placeholderTextColor={COLORS.mutedDark}
          keyboardType="number-pad"
          secureTextEntry
        />
        {message ? <Text style={styles.noteText}>{message}</Text> : null}
        <View style={styles.actions}>
          <TouchableOpacity style={sharedStyles.primaryButton} onPress={handleChangePin}>
            <Text style={sharedStyles.primaryButtonText}>Change PIN</Text>
          </TouchableOpacity>
          <ConfirmButton
            label="Remove owner protection"
            confirmLabel="Enter current PIN above, then tap again"
            danger
            onConfirm={() => {
              if (owner.removeOwnerPin(pin)) {
                setPin('');
                setMessage('Owner protection removed.');
              } else {
                setMessage('Enter the current PIN above first.');
              }
            }}
          />
          <TouchableOpacity style={sharedStyles.outlineButton} onPress={() => owner.lockOwner()}>
            <Text style={sharedStyles.outlineButtonText}>Lock console now</Text>
          </TouchableOpacity>
        </View>
      </Card>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  gateCard: {
    marginBottom: SPACING.sm,
  },
  gateTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginBottom: SPACING.sm,
  },
  gateText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  gateButton: {
    marginTop: SPACING.sm,
  },
  honestCard: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
  },
  honestText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  rowText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
  },
  noteText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  actions: {
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  actionButton: {
    alignSelf: 'flex-start',
  },
  dangerButton: {
    borderColor: COLORS.danger,
  },
  dangerText: {
    color: COLORS.danger,
  },
});
