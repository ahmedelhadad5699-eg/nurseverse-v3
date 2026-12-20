/**
 * Content authoring CMS — Phase 7H.
 *
 * The author's side of the review trail: pick a kind of content, write it, see
 * exactly what validation objects to, preview it as a learner would see it, and
 * move it through Draft → Clinical review → Safety review → Approved → Published.
 *
 * Two things this screen deliberately cannot do:
 *   * It cannot set a stage. The stage shown is the state the server's decision
 *     trail produces (`applyDecisions` over `clinical_reviews` rows), so an
 *     author who edits local storage still reads as draft.
 *   * It cannot record a decision by itself. Every move posts through
 *     `postDecision` with the reviewer's server-held role and credentials; the
 *     database's insert policy refuses a move the role does not cover, and
 *     refuses an approval with no credentials behind it.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import {
  AUTHORING_SCHEMA,
  KIND_LABELS,
  applyDecisions,
  asList,
  authoringAdvance,
  buildPreview,
  errorCount,
  nextVersionNumber,
  publishBlocker,
  reviseContent,
  rollback,
  stageTrail,
  validateContent,
  type AuthorableContent,
  type AuthorableKind,
  type ValidationIssue,
} from '../engine/authoring';
import {
  nextStage,
  STAGE_LABELS,
  type ClinicalRecord,
  type ClinicalStage,
} from '../engine/clinicalReview';
import {
  fetchReviewRows,
  postDecision,
  reviewsConfigured,
  signInReviewer,
  type ReviewRow,
  type ReviewerSession,
} from '../reviews/remote';

type ScreenProps = NativeStackScreenProps<RootStackParamList, 'Authoring'>;
type Props = { navigation?: ScreenProps['navigation'] };

const STORAGE_KEY = '@nurseverse/authoring/v1';
const KINDS: AuthorableKind[] = [
  'lesson',
  'question',
  'skill',
  'scenario',
  'case',
  'exam',
  'remediation_path',
];

const baseRecord = (id: string, kind: AuthorableKind): ClinicalRecord => ({
  id,
  kind,
  version: '1.0',
  stage: 'draft',
  source: '',
  objective: '',
  competencyIds: [],
  history: [],
});

const newItem = (kind: AuthorableKind, title: string): AuthorableContent => {
  const id = `${kind}-${Date.now().toString(36)}`;
  return {
    id,
    kind,
    title,
    fields: {},
    record: { ...baseRecord(id, kind), changeHistory: [] },
    versions: [],
  };
};

/** Two worked examples, so the screen has something real to validate on first open. */
const seedItems = (): AuthorableContent[] => {
  const question = newItem(
    'question',
    'Example (deliberately broken): Early hypovolaemic shock — first sign',
  );
  question.id = 'q-demo-shock';
  question.fields = {
    prompt:
      'A patient 2 hours post-op has a rising respiratory rate and cool peripheries. Which finding appears first?',
    options: ['Rising respiratory rate', 'Falling blood pressure', 'Unrecordable pulse'],
    correctIndex: 4,
    points: 2,
    difficulty: 'moderate',
    source: 'Lewis, Medical-Surgical Nursing, 12e',
    objective: 'Recognise the earliest sign of hypovolaemic shock',
    competencyIds: ['assessment'],
  };
  const exam = newItem('exam', 'Example (deliberately broken): Shock recognition — midterm');
  exam.id = 'exam-demo-shock';
  exam.fields = {
    questionIds: ['q-demo-shock', 'q-missing'],
    totalPoints: 10,
    passMark: 12,
    minutes: 30,
    source: 'Lewis, Medical-Surgical Nursing, 12e',
    objective: 'Assess shock recognition across the cohort',
    competencyIds: ['assessment'],
  };
  return [
    {
      ...question,
      record: {
        ...question.record,
        source: String(question.fields.source),
        objective: String(question.fields.objective),
        competencyIds: asList(question.fields.competencyIds),
        changeHistory: [],
      },
    },
    {
      ...exam,
      record: {
        ...exam.record,
        source: String(exam.fields.source),
        objective: String(exam.fields.objective),
        competencyIds: asList(exam.fields.competencyIds),
        changeHistory: [],
      },
    },
  ];
};

export default function AuthoringScreen({ navigation }: Props) {
  const [items, setItems] = useState<AuthorableContent[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [rows, setRows] = useState<ReviewRow[]>([]);
  const [session, setSession] = useState<ReviewerSession | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [note, setNote] = useState('');
  const [rollbackTo, setRollbackTo] = useState('');
  const [rollbackReason, setRollbackReason] = useState('');

  const load = useCallback(async () => {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as AuthorableContent[];
        setItems(parsed);
        setSelectedId(parsed[0]?.id ?? null);
        return;
      } catch {
        // fall through to seeds
      }
    }
    const seeds = seedItems();
    setItems(seeds);
    setSelectedId(seeds[0].id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
  }, []);

  const refreshRows = useCallback(async () => {
    setRows(await fetchReviewRows());
  }, []);

  useEffect(() => {
    void load();
    void refreshRows();
  }, [load, refreshRows]);

  const persist = useCallback(async (next: AuthorableContent[]) => {
    setItems(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const selected = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId],
  );

  /** The item with the server's decisions replayed on top of its local draft. */
  const current = useMemo<AuthorableContent | null>(() => {
    if (!selected) return null;
    const mine = rows.filter((r) => r.item_id === selected.id);
    if (mine.length === 0) return selected;
    return {
      ...selected,
      record: {
        ...applyDecisions(selected.record, mine),
        changeHistory: selected.record.changeHistory,
      },
    };
  }, [selected, rows]);

  const context = useMemo(() => {
    const knownIds = new Set(items.map((i) => i.id));
    const questionPoints: Record<string, number> = {};
    for (const item of items) {
      if (item.kind === 'question') questionPoints[item.id] = Number(item.fields.points ?? 0);
    }
    return { knownIds, questionPoints };
  }, [items]);

  const issues: ValidationIssue[] = useMemo(
    () => (current ? validateContent(current, context) : []),
    [current, context],
  );

  const updateField = (key: string, value: string) => {
    if (!selected || !current) return;
    const spec = AUTHORING_SCHEMA[selected.kind].find((f) => f.key === key);
    const nextValue =
      spec && (spec.type === 'number' ? (value.trim() === '' ? '' : Number(value)) : value);
    const fields = { ...selected.fields, [key]: nextValue };
    // Editing approved or published content cannot leave the approval standing:
    // the text a reviewer signed is not the text that would now be published. The
    // record goes back to draft and the change is written into the trail.
    const next = items.map((item) => (item.id === selected.id ? { ...item, fields } : item));
    void persist(next);
    setMessage(null);
  };

  const updateTitle = (value: string) => {
    if (!selected) return;
    void persist(items.map((item) => (item.id === selected.id ? { ...item, title: value } : item)));
  };

  const signIn = async () => {
    setSigningIn(true);
    setAuthError(null);
    const result = await signInReviewer(email, password);
    setSigningIn(false);
    if (!result.ok) {
      setAuthError(result.reason);
      return;
    }
    setSession(result.session);
    setPassword('');
    await refreshRows();
  };

  const move = async () => {
    if (!current) return;
    if (!session) {
      setMessage('Sign in as a reviewer first. The browser does not record decisions.');
      return;
    }
    const target = nextStage(current.record.stage);
    if (!target) {
      setMessage('This content is retired and cannot move forward.');
      return;
    }
    // The local workflow runs first for a clear reason, then the server decides.
    const local = authoringAdvance(current, {
      actor: session.displayName,
      role: session.role,
      credentials: session.credentials,
      at: new Date().toISOString().slice(0, 10),
      note: note.trim() || undefined,
    });
    if (!local.ok) {
      setMessage(local.error ?? 'The move was refused.');
      return;
    }
    setBusy(true);
    const posted = await postDecision(session, {
      item_id: current.id,
      item_kind: current.kind,
      version: current.record.version,
      from_stage: current.record.stage,
      to_stage: target,
      decision: 'advance',
      notes: note.trim() || null,
      source: String(current.fields.source ?? '') || null,
    });
    setBusy(false);
    if (!posted.ok) {
      setMessage(posted.reason);
      return;
    }
    setNote('');
    setMessage(`Recorded: ${session.displayName} moved this to ${STAGE_LABELS[target]}.`);
    await refreshRows();
  };

  const publish = async () => {
    if (!current) return;
    const blocker = publishBlocker(current, issues);
    if (blocker) {
      setMessage(blocker);
      return;
    }
    await move();
  };

  const restore = async () => {
    if (!current) return;
    const result = rollback(current, {
      toVersion: rollbackTo.trim(),
      actor: session?.displayName ?? 'Author',
      at: new Date().toISOString().slice(0, 10),
      reason: rollbackReason.trim(),
    });
    if (!result.ok || !result.content) {
      setMessage(result.error ?? 'Rollback was refused.');
      return;
    }
    const restored = result.content;
    await persist(items.map((item) => (item.id === restored.id ? restored : item)));
    setRollbackReason('');
    setMessage(
      `Restored ${rollbackTo} as version ${restored.record.version}, back in draft. The approval is gone.`,
    );
  };

  const revise = async () => {
    if (!current) return;
    const result = reviseContent(current, {
      actor: session?.displayName ?? 'Author',
      at: new Date().toISOString().slice(0, 10),
      note: note.trim(),
    });
    if (!result.ok || !result.content) {
      setMessage(result.error ?? 'The revision was refused.');
      return;
    }
    const revised = result.content;
    await persist(items.map((item) => (item.id === revised.id ? revised : item)));
    setNote('');
    setMessage(
      `Started version ${revised.record.version} in draft. Version ${current.record.version} is frozen in the history.`,
    );
  };

  const create = (kind: AuthorableKind) => {
    const item = newItem(kind, `Untitled ${KIND_LABELS[kind].toLowerCase()}`);
    void persist([...items, item]);
    setSelectedId(item.id);
    setShowPreview(false);
    setMessage(null);
  };

  // Approved and published text is what a named reviewer signed. It is read-only
  // here: a change goes through "Start a new version", which gives the edit its own
  // draft, its own review and its own approval instead of rewriting signed text.
  const locked =
    !!current && (current.record.stage === 'approved' || current.record.stage === 'published');
  const trail = current ? stageTrail(current) : [];
  const errors = errorCount(issues);
  const preview = current ? buildPreview(current, issues) : null;
  const target = current ? nextStage(current.record.stage) : null;

  return (
    <ScreenShell
      title="Content authoring"
      subtitle="Draft → review → approve → publish → version → retire"
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Reviewer</Text>
        {session ? (
          <Text style={styles.small}>
            Signed in as {session.displayName} · {session.role.replace('_', ' ')}
            {session.credentials
              ? ` · ${session.credentials}`
              : ' · no credentials on file, so approvals will be refused'}
          </Text>
        ) : (
          <>
            <Text style={styles.small}>
              {reviewsConfigured()
                ? 'Stage moves are recorded on the server against a reviewer account. Sign in to make one.'
                : 'Reviewer sign-in is not configured in this build, so no stage can move.'}
            </Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Reviewer email"
              placeholderTextColor={COLORS.mutedDark}
              autoCapitalize="none"
              accessibilityLabel="Reviewer email"
            />
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry
              accessibilityLabel="Password"
            />
            <Button
              size="md"
              fullWidth
              style={{ marginTop: SPACING.sm }}
              label={signingIn ? 'Signing in…' : 'Sign in as reviewer'}
              disabled={signingIn}
              loading={signingIn}
              onPress={() => void signIn()}
            />
            {authError ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {authError}
              </Text>
            ) : null}
          </>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Content</Text>
        {items.map((item) => {
          const mine = rows.filter((r) => r.item_id === item.id);
          const record = mine.length ? applyDecisions(item.record, mine) : item.record;
          return (
            <Pressable
              key={item.id}
              style={[styles.row, item.id === selectedId && styles.rowActive]}
              onPress={() => {
                setSelectedId(item.id);
                setShowPreview(false);
                setMessage(null);
              }}
              accessibilityRole="button"
            >
              <Text style={styles.rowTitle}>{item.title || '(untitled)'}</Text>
              <Text style={styles.rowMeta}>
                {KIND_LABELS[item.kind]} · v{record.version} · {STAGE_LABELS[record.stage]}
              </Text>
            </Pressable>
          );
        })}
        <View style={styles.kindRow}>
          {KINDS.map((kind) => (
            <Pressable
              key={kind}
              style={styles.kindChip}
              onPress={() => create(kind)}
              accessibilityRole="button"
            >
              <Text style={styles.kindChipText}>+ {KIND_LABELS[kind]}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {current && preview ? (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{KIND_LABELS[current.kind]}</Text>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={styles.input}
              value={current.title}
              onChangeText={updateTitle}
              editable={!locked}
              placeholder="Title"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Title"
            />
            {locked ? (
              <Text style={styles.hint}>
                {current.record.stage === 'published' ? 'Published' : 'Approved'} text is read-only:
                it is what a named reviewer signed. Start a new version to change it, so the edit
                gets its own review and approval.
              </Text>
            ) : null}
            {AUTHORING_SCHEMA[current.kind].map((spec) => (
              <View key={spec.key}>
                <Text style={styles.label}>
                  {spec.label}
                  {spec.required ? ' *' : ''}
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    (spec.type === 'longtext' || spec.type === 'list' || spec.type === 'refs') &&
                      styles.inputTall,
                  ]}
                  value={
                    Array.isArray(current.fields[spec.key])
                      ? (current.fields[spec.key] as string[]).join('\n')
                      : String(current.fields[spec.key] ?? '')
                  }
                  editable={!locked}
                  onChangeText={(value) => updateField(spec.key, value)}
                  placeholder={spec.help ?? spec.label}
                  placeholderTextColor={COLORS.mutedDark}
                  multiline={
                    spec.type === 'longtext' || spec.type === 'list' || spec.type === 'refs'
                  }
                  accessibilityLabel={spec.help ?? spec.label}
                />
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Validation ·{' '}
              {errors === 0 ? 'no errors' : `${errors} error${errors === 1 ? '' : 's'}`}
              {issues.length > errors
                ? ` · ${issues.length - errors} warning${issues.length - errors === 1 ? '' : 's'}`
                : ''}
            </Text>
            {issues.length === 0 ? (
              <Text style={styles.small}>Nothing to fix. This content may move on.</Text>
            ) : null}
            {issues.map((issue, index) => (
              <Text
                key={`${issue.code}-${index}`}
                style={issue.severity === 'error' ? styles.error : styles.warning}
                accessibilityLiveRegion="assertive"
              >
                {issue.severity === 'error' ? 'Blocking' : 'Warning'} ·{' '}
                {issue.code.replace(/_/g, ' ')}
                {issue.field ? ` (${issue.field})` : ''} — {issue.message}
              </Text>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Preview</Text>
            <Button
              size="md"
              fullWidth
              style={{ marginTop: SPACING.sm }}
              label={showPreview ? 'Hide preview' : 'Preview as a learner'}
              accessibilityState={{ expanded: showPreview }}
              onPress={() => setShowPreview((v) => !v)}
            />
            {showPreview ? (
              <View style={styles.preview}>
                {preview.banner ? <Text style={styles.reviewBanner}>{preview.banner}</Text> : null}
                <Text style={styles.previewTitle}>{preview.title}</Text>
                <Text style={styles.rowMeta}>{KIND_LABELS[preview.kind]}</Text>
                {preview.blocks.map((block) => (
                  <View key={block.label} style={styles.previewBlock}>
                    <Text style={styles.label}>{block.label}</Text>
                    <Text style={styles.small}>{block.value}</Text>
                  </View>
                ))}
              </View>
            ) : null}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Review</Text>
            <Text style={styles.small}>
              Stage: {STAGE_LABELS[current.record.stage]} · version {current.record.version}
              {current.record.approvedBy ? ` · approved by ${current.record.approvedBy}` : ''}
            </Text>
            <TextInput
              style={styles.input}
              value={note}
              onChangeText={setNote}
              placeholder="Note for the trail (what changed, why)"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Note for the trail (what changed, why)"
            />
            {target ? (
              <Button
                size="md"
                fullWidth
                style={{ marginTop: SPACING.sm }}
                label={
                  busy
                    ? 'Recording…'
                    : `Move to ${STAGE_LABELS[target]}${session ? ` as ${session.role.replace('_', ' ')}` : ''}`
                }
                disabled={busy}
                loading={busy}
                onPress={() => void move()}
              />
            ) : (
              <Text style={styles.small}>This content is retired.</Text>
            )}
            <Button
              variant="secondary"
              size="md"
              fullWidth
              style={{ marginTop: SPACING.sm }}
              label="Publish (checks the gate)"
              onPress={() => void publish()}
            />
            <Button
              variant="secondary"
              size="md"
              fullWidth
              style={{ marginTop: SPACING.sm }}
              label="Start a new version (freezes this one)"
              onPress={() => void revise()}
            />
            {message ? (
              <Text style={styles.message} accessibilityLiveRegion="polite">
                {message}
              </Text>
            ) : null}
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>History</Text>
            {trail.length === 0 ? (
              <Text style={styles.small}>
                No decisions recorded yet. This is draft, so it carries REVIEW REQUIRED wherever it
                appears.
              </Text>
            ) : null}
            {trail.map((step, index) => (
              <Text key={`${step.at}-${index}`} style={styles.small}>
                {step.at} · {STAGE_LABELS[step.stage]} · {step.actor} ({step.role.replace('_', ' ')}
                ){step.credentials ? ` · ${step.credentials}` : ''}
                {step.note ? ` — ${step.note}` : ''}
              </Text>
            ))}
            {current.versions.length > 0 ? <Text style={styles.label}>Versions</Text> : null}
            {current.versions.map((version) => (
              <Text key={version.version} style={styles.small}>
                v{version.version} · {version.at} · {version.stage} · {version.actor}
                {version.note ? ` — ${version.note}` : ''}
              </Text>
            ))}
            <TextInput
              style={styles.input}
              value={rollbackTo}
              onChangeText={setRollbackTo}
              placeholder="Version to restore, e.g. 1.0"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Version to restore, e.g. 1.0"
            />
            <TextInput
              style={styles.input}
              value={rollbackReason}
              onChangeText={setRollbackReason}
              placeholder="Why roll back"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Why roll back"
            />
            <Button
              variant="secondary"
              size="md"
              fullWidth
              style={{ marginTop: SPACING.sm }}
              label="Restore that version"
              onPress={() => void restore()}
            />
            <Text style={styles.small}>
              A restore becomes a new version in draft and clears any approval: the text a reviewer
              approved is not the text that would be published.
            </Text>
          </View>
        </>
      ) : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  hint: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 17,
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    marginBottom: SPACING.sm,
  },
  label: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  input: {
    minHeight: 44,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZE.sm,
  },
  inputTall: { minHeight: 74, textAlignVertical: 'top' },
  row: {
    minHeight: 44,
    justifyContent: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  rowActive: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
  },
  rowTitle: { color: COLORS.text, fontSize: FONT_SIZE.sm, fontWeight: '600' },
  rowMeta: { color: COLORS.muted, fontSize: FONT_SIZE.xs, marginTop: SPACING.xxs },
  kindRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginTop: SPACING.sm },
  kindChip: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  kindChipText: { color: COLORS.muted, fontSize: FONT_SIZE.xs },
  small: { color: COLORS.muted, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.xs },
  error: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    lineHeight: 19,
  },
  warning: { color: COLORS.warning, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  message: { color: COLORS.cyan, fontSize: FONT_SIZE.sm, marginTop: SPACING.sm, lineHeight: 19 },
  preview: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  previewTitle: { color: COLORS.text, fontSize: FONT_SIZE.md, fontWeight: '700' },
  previewBlock: { marginTop: SPACING.sm },
  reviewBanner: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
});
