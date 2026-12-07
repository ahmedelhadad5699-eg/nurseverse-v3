/**
 * NurseVerse V3 — Owner Console (Ahmed only).
 *
 * Two gates, in order:
 *   1. Server identity: the signed-in account must hold the `owner`
 *      (or pre-migration `publisher`) role in reviewer_roles — a row
 *      only the Supabase dashboard can assign. Anyone else, including
 *      a signed-out device, sees a generic "Not available" that does
 *      not reveal this console exists, and cannot set up a PIN to
 *      claim it.
 *   2. On-device owner PIN (salted hash, locks on restart, lockout
 *      after repeated failures) as a second factor.
 *
 * Everything shown is REAL — no invented numbers:
 * - Content publish control: the clinical registry with server review
 *   decisions applied; publish/retire/reject post real decisions that
 *   RLS accepts or refuses for the owner's role.
 * - Platform content / learner activity / community & store: catalog
 *   and this-device contexts, labelled as such. Server-wide user or
 *   learner totals are NOT shown: the client cannot read them (RLS),
 *   and inventing them would be fake data.
 * - Users: the on-device profile only (sign out / delete with confirm).
 * - Data management: reset progress, clear forum activity, reset all
 *   local data (also revokes server sessions) — two-tap confirmations.
 * - Security: change / remove the owner PIN, lock the console.
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import { signOutEverywhere } from '../student/account';
import {
  currentOwnerIdentity,
  ownerActionsFor,
  type OwnerIdentity,
} from '../state/ownerAccess';
import { fetchReviewRows, postDecision } from '../reviews/remote';
import { storeFromRows, withDecisions } from '../state/clinicalReviews';
import { STAGE_LABELS, type ClinicalRecord, type ClinicalStage } from '../engine/clinicalReview';
import { CURRICULUM_LEVELS, TOTAL_CURRICULUM_LESSONS } from '../data/curriculum/levels';
import {
  DECK_INDEX,
  QUIZ_INDEX,
  TOTAL_LESSONS,
  TOTAL_QUESTIONS,
  TOTAL_QUIZ_SETS,
} from '../data/catalog-index';
import { DISEASES } from '../data/diseases';
import { SIMULATIONS } from '../data/simulations';
import { CLINICAL_CASES } from '../data/clinicalCases';
import { STORE_PRODUCTS } from '../data/store';
import OwnerCommerceCard from '../commerce/OwnerCommerceCard';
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
    <TouchableOpacity activeOpacity={0.85}
      style={[sharedStyles.outlineButton, danger && styles.dangerButton, styles.actionButton]}
      onPress={() => {
        if (armed) {
          setArmed(false);
          onConfirm();
        } else {
          setArmed(true);
        }
      }} accessibilityRole="button">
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
  // undefined = still checking; null = not the owner (generic refusal).
  const [identity, setIdentity] = useState<OwnerIdentity | null | undefined>(undefined);
  const [records, setRecords] = useState<ClinicalRecord[]>([]);
  const [queueLoaded, setQueueLoaded] = useState(false);
  const [stageFilter, setStageFilter] = useState<ClinicalStage | 'all'>('all');
  const [rejectNote, setRejectNote] = useState('');
  const [queueMessage, setQueueMessage] = useState('');
  const [busyItem, setBusyItem] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void currentOwnerIdentity().then((found) => {
      if (!cancelled) setIdentity(found);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadQueue = useCallback(async () => {
    const rows = await fetchReviewRows();
    setRecords(withDecisions(storeFromRows(rows)));
    setQueueLoaded(true);
  }, []);

  useEffect(() => {
    if (identity && owner.unlocked) void loadQueue();
  }, [identity, owner.unlocked, loadQueue]);

  const stageCounts = useMemo(() => {
    const counts = new Map<ClinicalStage, number>();
    for (const record of records) counts.set(record.stage, (counts.get(record.stage) ?? 0) + 1);
    return counts;
  }, [records]);

  const actOnRecord = async (record: ClinicalRecord, action: 'publish' | 'reject' | 'retire') => {
    if (!identity || busyItem) return;
    if (action === 'reject' && rejectNote.trim().length < 3) {
      setQueueMessage('Rejection needs a reason (3+ characters) — it goes in the audit trail.');
      return;
    }
    setBusyItem(record.id);
    setQueueMessage('');
    const toStage: ClinicalStage =
      action === 'publish' ? 'published' : action === 'retire' ? 'retired' : 'draft';
    const sent = await postDecision(
      {
        accessToken: identity.session.accessToken,
        userId: identity.session.userId,
        email: identity.session.email,
        displayName: identity.displayName,
        role: identity.role as never,
        credentials: identity.credentials,
        organisation: identity.organisation,
      },
      {
        item_id: record.id,
        item_kind: record.kind,
        version: record.version,
        from_stage: record.stage,
        to_stage: toStage,
        decision: action === 'reject' ? 'reject' : 'advance',
        source: record.source || null,
        reference: record.reference ?? null,
        notes: action === 'reject' ? rejectNote.trim() : null,
      },
    );
    setBusyItem(null);
    if (!sent.ok) {
      setQueueMessage(sent.reason);
      return;
    }
    setRejectNote('');
    setQueueMessage(`${record.id}: ${STAGE_LABELS[record.stage]} → ${STAGE_LABELS[toStage]} recorded.`);
    await loadQueue();
  };

  const stats = useMemo(() => {
    const totalQuestions = TOTAL_QUESTIONS;
    const totalCards = DECK_INDEX.reduce((sum, deck) => sum + deck.cards.length, 0);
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
      setMessage('Choose a PIN of 6 to 12 digits.');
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
    } else if (Date.now() < owner.lockedUntil) {
      setMessage('Too many wrong PINs. Unlocking is paused for a minute.');
    } else {
      setMessage('Wrong PIN. The owner PIN never leaves this device and cannot be recovered.');
    }
  };

  const handleChangePin = () => {
    if (!isValidOwnerPin(newPin)) {
      setMessage('The new PIN must be 6 to 12 digits.');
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

  // ---------- Gate 1: server identity (generic refusal) ----------
  if (!identity) {
    return (
      <ScreenShell title="Not available" subtitle="" showBack onBack={() => navigation?.goBack()}>
        <View style={styles.gateColumn}>
        <Card style={styles.gateCard}>
          <Text style={styles.gateText}>This page is not available.</Text>
          <TouchableOpacity activeOpacity={0.85}
            style={[sharedStyles.primaryButton, styles.gateButton]}
            onPress={() => navigation?.goBack()} accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>Go back</Text>
          </TouchableOpacity>
        </Card>
        </View>
      </ScreenShell>
    );
  }

  // ---------- Gate 2: PIN setup or unlock ----------
  if (!owner.unlocked) {
    const settingUp = !owner.isSetup;
    return (
      <ScreenShell
        title="Owner Console"
        subtitle={
          settingUp
            ? 'Verified owner account. Set up the device PIN.'
            : 'Verified owner account. Enter the device PIN.'
        }
        showBack
        onBack={() => navigation?.goBack()}
      >
        <View style={styles.gateColumn}>
        <Card style={styles.gateCard}>
          <Text style={styles.gateTitle}>{settingUp ? 'Create the owner PIN' : 'Owner access'}</Text>
          <Text style={styles.gateText}>
            {settingUp
              ? `Signed in as ${identity.displayName} (${identity.role}). This PIN is a second factor on this device only, stored as a hash, and cannot be recovered — remember it.`
              : `Signed in as ${identity.displayName} (${identity.role}). The console locks again every time the app restarts.`}
          </Text>
          <TextInput
            style={sharedStyles.input}
            value={pin}
            onChangeText={setPin}
            placeholder={settingUp ? 'Owner PIN (6–12 digits)' : 'Owner PIN'}
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="number-pad"
            secureTextEntry accessibilityLabel={settingUp ? 'Owner PIN (6–12 digits)' : 'Owner PIN'} />
          {settingUp ? (
            <TextInput
              style={sharedStyles.input}
              value={pinConfirm}
              onChangeText={setPinConfirm}
              placeholder="Confirm owner PIN"
              placeholderTextColor={COLORS.mutedDark}
              keyboardType="number-pad"
              secureTextEntry accessibilityLabel="Confirm owner PIN" />
          ) : null}
          {message ? <Text style={styles.errorText} accessibilityLiveRegion="assertive">{message}</Text> : null}
          <TouchableOpacity activeOpacity={0.85}
            style={[sharedStyles.primaryButton, styles.gateButton]}
            onPress={settingUp ? handleSetup : handleUnlock} accessibilityRole="button">
            <Text style={sharedStyles.primaryButtonText}>
              {settingUp ? 'Set up owner access' : 'Unlock'}
            </Text>
          </TouchableOpacity>
        </Card>
        <Card style={styles.honestCard}>
          <Text style={styles.honestText}>
            The server role is the real gate; this PIN only guards this device. It does not
            encrypt the app's data, and publish decisions are enforced again by the server.
          </Text>
        </Card>
        </View>
      </ScreenShell>
    );
  }

  // ---------- Unlocked console ----------
  return (
    <ScreenShell
      title="Owner Console"
      subtitle={`Private platform control — ${identity.displayName} (${identity.role}).`}
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.column}>
      <SectionHeader title="Content publish control" />
      <Card>
        <Text style={styles.noteText}>
          Clinical registry with server review decisions applied. Draft → clinical review →
          safety review → approved belong to the reviewers; the owner gate is approved →
          published{identity.role === 'owner' ? ', plus reject back to draft with a reason' : ' (reject needs the owner role — see db/schema-v5.3-owner-publish.sql)'}.
          Lessons outside this registry are not publish-gated yet.
        </Text>
        {!queueLoaded ? (
          <Text style={styles.rowText}>Loading review queue…</Text>
        ) : (
          <>
            <View style={styles.actions}>
              {(['all', 'draft', 'clinical_review', 'safety_review', 'approved', 'published', 'retired'] as const).map(
                (stage) => (
                  <TouchableOpacity activeOpacity={0.85}
                    key={stage}
                    style={[sharedStyles.outlineButton, styles.actionButton]}
                    onPress={() => setStageFilter(stage)} accessibilityRole="button">
                    <Text style={sharedStyles.outlineButtonText}>
                      {stage === 'all' ? `All (${records.length})` : `${STAGE_LABELS[stage]} (${stageCounts.get(stage) ?? 0})`}
                      {stageFilter === stage ? ' •' : ''}
                    </Text>
                  </TouchableOpacity>
                ),
              )}
            </View>
            <TextInput
              style={sharedStyles.input}
              value={rejectNote}
              onChangeText={setRejectNote}
              placeholder="Rejection reason (required to reject)"
              placeholderTextColor={COLORS.mutedDark} accessibilityLabel="Rejection reason (required to reject)" />
            {queueMessage ? <Text style={styles.noteText}>{queueMessage}</Text> : null}
            {records
              .filter((record) => stageFilter === 'all' || record.stage === stageFilter)
              .slice(0, 20)
              .map((record) => (
                <View key={record.id} style={styles.queueRow}>
                  <Text style={styles.rowText}>
                    {record.id} · {record.kind} · v{record.version}
                  </Text>
                  <Text style={styles.noteText}>
                    {STAGE_LABELS[record.stage]}
                    {record.approvedBy ? ` · approved by ${record.approvedBy}` : ''}
                  </Text>
                  <View style={styles.actions}>
                    {ownerActionsFor(record.stage, identity.role).map((action) => (
                      <ConfirmButton
                        key={action}
                        label={busyItem === record.id ? 'Working…' : action === 'publish' ? 'Publish' : action === 'retire' ? 'Retire' : 'Reject to draft'}
                        confirmLabel={`Tap again to ${action}`}
                        danger={action !== 'publish'}
                        onConfirm={() => void actOnRecord(record, action)}
                      />
                    ))}
                  </View>
                </View>
              ))}
            {records.filter((record) => stageFilter === 'all' || record.stage === stageFilter).length > 20 ? (
              <Text style={styles.noteText}>Showing first 20 — filter by stage to narrow the queue.</Text>
            ) : null}
          </>
        )}
      </Card>

      <SectionHeader title="Platform content" />
      <View style={styles.statsRow}>
        <StatCard label="Levels" value={String(CURRICULUM_LEVELS.length)} />
        <StatCard label="Curriculum lessons" value={String(TOTAL_CURRICULUM_LESSONS)} />
        <StatCard label="Openable incl. legacy" value={String(TOTAL_LESSONS)} />
      </View>
      <View style={styles.statsRow}>
        <StatCard label="Quiz sets" value={String(TOTAL_QUIZ_SETS)} />
        <StatCard label="Questions" value={String(stats.totalQuestions)} />
        <StatCard label="Card decks" value={String(DECK_INDEX.length)} />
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

      <SectionHeader title="Commerce readiness" />
      <OwnerCommerceCard />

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
          This is the profile on this device only. Server accounts exist but cannot be listed
          from the client (row-level security); use the Supabase dashboard for account totals.
        </Text>
        <View style={styles.actions}>
          {profile.profile && profile.signedIn ? (
            <ConfirmButton
              label="Sign out the profile"
              confirmLabel="Tap again to sign out"
              onConfirm={() => { profile.signOut(); void signOutEverywhere(); }}
            />
          ) : null}
          {profile.profile ? (
            <ConfirmButton
              label="Delete the profile"
              confirmLabel="Tap again to delete permanently"
              danger
              onConfirm={() => { profile.clearProfile(); void signOutEverywhere(); }}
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
          Reset removes data from this device and revokes its server sessions. It does not
          delete the server account or synced records, and there is no undo.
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
          secureTextEntry accessibilityLabel="Current PIN" />
        <TextInput
          style={sharedStyles.input}
          value={newPin}
          onChangeText={setNewPin}
          placeholder="New PIN (6–12 digits)"
          placeholderTextColor={COLORS.mutedDark}
          keyboardType="number-pad"
          secureTextEntry accessibilityLabel="New PIN (6–12 digits)" />
        {message ? <Text style={styles.noteText}>{message}</Text> : null}
        <View style={styles.actions}>
          <TouchableOpacity activeOpacity={0.85} style={sharedStyles.primaryButton} onPress={handleChangePin} accessibilityRole="button">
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
          <TouchableOpacity activeOpacity={0.85} style={sharedStyles.outlineButton} onPress={() => owner.lockOwner()} accessibilityRole="button">
            <Text style={sharedStyles.outlineButtonText}>Lock console now</Text>
          </TouchableOpacity>
        </View>
      </Card>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: 960, alignSelf: 'center' },
  gateColumn: { width: '100%', maxWidth: 560, alignSelf: 'center' },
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
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
    color: COLORS.dangerText,
  },
  queueRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.sm,
  },
});
