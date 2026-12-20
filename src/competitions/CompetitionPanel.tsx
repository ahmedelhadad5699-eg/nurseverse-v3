/**
 * NurseVerse V3 — University Competitions panel (goal 6).
 *
 * Rendered inside Challenges. Everything here is real and
 * local-first: teams are created/joined by code and persisted on
 * this device, rounds use real questions from the NCLEX diagnostic
 * bank with a real countdown, and the leaderboard aggregates results
 * recorded on this device. Phase 4 wires sync through
 * src/competitions/remote.ts: when signed in and Ahmed has applied
 * db/schema-v5.4-community-competitions.sql, teams/membership/results
 * push to the server and the server leaderboard merges in. Until
 * then sync attempts fail honestly, scores stay on this device, and
 * the copy says so instead of faking rivals.
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { DIAGNOSTIC_QUESTIONS, type DiagnosticQuestion } from '../diagnostic/questions';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles } from '../theme';
import { useProfileOptional } from '../state/ProfileContext';
import {
  findCollege,
  findCountryByCode,
  findCountryByName,
  searchColleges,
  searchCountries,
} from '../data/colleges';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import SectionHeader from '../components/SectionHeader';
import {
  EMPTY_COMPETITIONS_STATE,
  addCreatedTeam,
  buildRoundResult,
  computeLeaderboard,
  createTeam,
  joinTeam,
  loadCompetitionsState,
  mergeLeaderboards,
  normalizeTeamCode,
  recordResult,
  ROUND_MODES,
  leaderboardForPeriod,
  teamStats,
  memberContributions,
  nextPointsMilestone,
  type RoundMode,
  type LeaderboardPeriod,
  saveCompetitionsState,
  selectRoundQuestions,
  validateTeamInput,
  type CompetitionTeam,
  type CompetitionsState,
  type LeaderboardRow,
  type RoundResult,
} from './logic';
import {
  fetchRemoteLeaderboard,
  submitRemoteResult,
  syncTeamToRemote,
  type CompetitionResult,
} from './remote';

interface ActiveRound {
  mode: RoundMode;
  timeLimitSec: number;
  team: CompetitionTeam;
  questions: DiagnosticQuestion[];
  index: number;
  answers: Record<string, number>;
  startedAtMs: number;
  secondsLeft: number;
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function CompetitionPanel() {
  const { profile } = useProfileOptional();
  const [state, setState] = useState<CompetitionsState>(EMPTY_COMPETITIONS_STATE);
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState<'create' | 'join'>('create');
  const [teamName, setTeamName] = useState('');
  const [university, setUniversity] = useState('');
  const [memberName, setMemberName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  // Owner request 2026-12-11: in Challenges the university is chosen from
  // the nursing colleges of the country the learner registered with,
  // not typed freely. "Other / not listed" keeps a free-text fallback.
  const [pickerOpen, setPickerOpen] = useState<'country' | 'college' | null>(null);
  const [collegeQuery, setCollegeQuery] = useState('');
  const [countryQuery, setCountryQuery] = useState('');
  const [collegeOther, setCollegeOther] = useState(false);
  const [pickedCountryCode, setPickedCountryCode] = useState<string | undefined>(undefined);
  const registeredCountry = findCountryByName(profile?.country);
  const selectedCountry = registeredCountry ?? findCountryByCode(pickedCountryCode);
  const collegeResults = searchColleges(selectedCountry?.code, collegeQuery);
  const countryResults = searchCountries(countryQuery);
  const selectedCollege = collegeOther ? undefined : findCollege(selectedCountry?.code, university);
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [round, setRound] = useState<ActiveRound | null>(null);
  const [lastResult, setLastResult] = useState<RoundResult | null>(null);
  const [lastQuestions, setLastQuestions] = useState<DiagnosticQuestion[]>([]);
  const [lastAnswers, setLastAnswers] = useState<Record<string, number>>({});
  // Server leaderboard rows; null until a real fetch succeeds.
  const [remoteLeaderboard, setRemoteLeaderboard] = useState<LeaderboardRow[] | null>(null);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const [roundMode, setRoundMode] = useState<RoundMode>('classic');
  const [period, setPeriod] = useState<LeaderboardPeriod>('all');
  const stateRef = useRef(state);
  stateRef.current = state;
  const roundRef = useRef(round);
  roundRef.current = round;

  const noteSync = useCallback(<T,>(result: CompetitionResult<T>): boolean => {
    if (result.ok) {
      setSyncMessage(null);
      return true;
    }
    setSyncMessage(result.message);
    return false;
  }, []);

  const refreshRemoteLeaderboard = useCallback(async (): Promise<boolean> => {
    const result = await fetchRemoteLeaderboard();
    if (result.ok) {
      setRemoteLeaderboard(result.data);
      setSyncMessage(null);
      return true;
    }
    setSyncMessage(result.message);
    return false;
  }, []);

  /**
   * Push local teams + results, then pull the server leaderboard.
   * submitRemoteResult dedupes by (user, team, finished_at), so
   * backfilling history never double-counts. Any failure leaves the
   * local state untouched and the copy honest.
   */
  const syncCompetitions = useCallback(
    async (snapshot: CompetitionsState) => {
      const syncedCodes = new Set<string>();
      let firstFailure: string | null = null;
      for (const team of snapshot.teams) {
        const result = await syncTeamToRemote(team);
        if (result.ok) syncedCodes.add(team.code);
        else if (!firstFailure) firstFailure = result.message;
      }
      for (const result of snapshot.results.slice(-100)) {
        if (!syncedCodes.has(result.teamCode)) continue;
        const submitted = await submitRemoteResult(result);
        if (!submitted.ok && !firstFailure) firstFailure = submitted.message;
      }
      const pulled = await refreshRemoteLeaderboard();
      if (!pulled && firstFailure) setSyncMessage(firstFailure);
    },
    [refreshRemoteLeaderboard],
  );

  useEffect(() => {
    let cancelled = false;
    loadCompetitionsState().then((loadedState) => {
      if (!cancelled) {
        setState(loadedState);
        setLoaded(true);
        // Local first, sync after — failure changes nothing local.
        void syncCompetitions(loadedState);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [syncCompetitions]);

  // Prefill from the real local profile when it exists (never invented).
  useEffect(() => {
    if (profile?.name && !memberName) setMemberName(profile.name);
    if (profile?.academic?.institution && !university) {
      setUniversity(profile.academic.institution);
      // A registered institution that is not in the country's list stays
      // editable through the "Other / not listed" free-text fallback.
      const country = findCountryByName(profile?.country);
      if (!country || !findCollege(country.code, profile.academic.institution)) {
        setCollegeOther(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile]);

  const persist = useCallback((next: CompetitionsState) => {
    setState(next);
    void saveCompetitionsState(next);
  }, []);

  const activeTeam = useMemo(
    () => state.teams.find((t) => t.code === state.activeTeamCode) ?? null,
    [state.teams, state.activeTeamCode],
  );
  const leaderboard = useMemo(
    () =>
      period === 'all'
        ? mergeLeaderboards(computeLeaderboard(state.results), remoteLeaderboard ?? [])
        : leaderboardForPeriod(state.results, period, new Date()),
    [state.results, remoteLeaderboard, period],
  );
  const activeStats = useMemo(
    () => (activeTeam ? teamStats(state.results, activeTeam.code) : null),
    [state.results, activeTeam],
  );
  const contributions = useMemo(
    () => (activeTeam ? memberContributions(state.results, activeTeam.code) : []),
    [state.results, activeTeam],
  );
  const syncLive = remoteLeaderboard !== null;
  const history = useMemo(
    () => [...state.results].sort((a, b) => (a.finishedAtISO < b.finishedAtISO ? 1 : -1)),
    [state.results],
  );

  const finishRound = useCallback(
    (finished: ActiveRound, answers: Record<string, number>) => {
      const secondsUsed = Math.min(
        finished.timeLimitSec,
        Math.round((Date.now() - finished.startedAtMs) / 1000),
      );
      const result = buildRoundResult(
        finished.team,
        finished.questions,
        answers,
        secondsUsed,
        new Date().toISOString(),
        finished.mode,
      );
      persist(recordResult(stateRef.current, result));
      setLastResult(result);
      setLastQuestions(finished.questions);
      setLastAnswers(answers);
      setRound(null);
      // Local result is saved first; sync after (team membership
      // first, RLS requires it). Failure keeps the local score.
      void (async () => {
        const teamSync = await syncTeamToRemote(finished.team);
        if (!noteSync(teamSync)) return;
        const submitted = await submitRemoteResult(result);
        if (noteSync(submitted)) await refreshRemoteLeaderboard();
      })();
    },
    [persist, noteSync, refreshRemoteLeaderboard],
  );

  // Real countdown; at zero the round auto-submits with the answers given.
  useEffect(() => {
    if (!round) return;
    const timer = setInterval(() => {
      const current = roundRef.current;
      if (!current) return;
      const elapsed = Math.floor((Date.now() - current.startedAtMs) / 1000);
      const left = current.timeLimitSec - elapsed;
      if (left <= 0) {
        finishRound(current, current.answers);
      } else if (left !== current.secondsLeft) {
        setRound({ ...current, secondsLeft: left });
      }
    }, 500);
    return () => clearInterval(timer);
  }, [round !== null, finishRound]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCreate = () => {
    const input = { name: teamName, university, memberName };
    const errors = validateTeamInput(input);
    if (errors.length > 0) {
      setFormError(errors.join(' '));
      return;
    }
    try {
      const team = createTeam(input, new Date().toISOString(), String(Math.random()));
      persist(addCreatedTeam(stateRef.current, team));
      void syncTeamToRemote(team).then(noteSync);
      setFormError('');
      setNotice(
        `Team created. Share code ${team.code} with your university teammates so they can join with the same code.`,
      );
      setTeamName('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not create the team.');
    }
  };

  const handleJoin = () => {
    const input = { name: teamName, university, memberName };
    try {
      const { state: next, team } = joinTeam(
        stateRef.current,
        joinCode,
        input,
        new Date().toISOString(),
      );
      persist(next);
      void syncTeamToRemote(team).then(noteSync);
      setFormError('');
      setNotice(
        `Joined ${team.name} (${team.code}). Rounds you play on this device now count for this team.`,
      );
      setJoinCode('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Could not join the team.');
    }
  };

  const startRound = () => {
    if (!activeTeam) return;
    const today = new Date().toISOString().slice(0, 10);
    const spec = ROUND_MODES[roundMode];
    const questions = selectRoundQuestions(
      DIAGNOSTIC_QUESTIONS,
      activeTeam.code,
      today,
      spec.questions,
      roundMode,
    );
    setLastResult(null);
    setNotice('');
    setRound({
      mode: roundMode,
      timeLimitSec: spec.questions * spec.secondsPerQuestion,
      team: activeTeam,
      questions,
      index: 0,
      answers: {},
      startedAtMs: Date.now(),
      secondsLeft: spec.questions * spec.secondsPerQuestion,
    });
  };

  const shareTeamCode = async (team: CompetitionTeam) => {
    const message = `Join my NurseVerse university team "${team.name}" (${team.university}) with code ${team.code} — Challenges → University Competitions → Join with a code.`;
    try {
      await Share.share({ message });
    } catch {
      setNotice(`Team code: ${team.code} — share it with your teammates.`);
    }
  };

  const answerCurrent = (optionIndex: number) => {
    if (!round) return;
    const question = round.questions[round.index];
    setRound({ ...round, answers: { ...round.answers, [question.id]: optionIndex } });
  };

  const nextQuestion = () => {
    if (!round) return;
    if (round.index + 1 >= round.questions.length) {
      finishRound(round, round.answers);
    } else {
      setRound({ ...round, index: round.index + 1 });
    }
  };

  if (!loaded) {
    return (
      <Card>
        <Text style={styles.body}>Loading competitions…</Text>
      </Card>
    );
  }

  const currentQuestion = round ? round.questions[round.index] : null;

  return (
    <View>
      <Card style={styles.heroCard}>
        <Text style={styles.heroTitle}>University Competitions</Text>
        <Text style={styles.body}>
          Create a team for your university or join one with its team code. Choose Sprint (5
          questions), Classic (10) or Marathon (20) — timed rounds from the real NCLEX question
          bank, the same questions for your whole team on the same day.
        </Text>
        <Text style={styles.bodyAr}>
          مسابقات الجامعات: أنشئ فريق جامعتك أو انضم بكود الفريق. اختر سباقاً سريعاً (5 أسئلة) أو
          كلاسيكياً (10) أو ماراثون (20) — جولات مؤقتة من بنك أسئلة NCLEX الحقيقي، ونفس الأسئلة
          لفريقك كله في اليوم نفسه.
        </Text>
        <Text style={styles.scopeNote}>
          {syncLive
            ? 'Competition sync is on: your teams and scores sync to your account, and the leaderboard includes real scores from signed-in teammates.'
            : 'Scores are recorded on this device first. They sync — and teammates’ scores join the leaderboard — once you are signed in and the competition backend is switched on. No rival teams or scores are invented meanwhile.'}
        </Text>
        {!syncLive && syncMessage ? <Text style={styles.scopeNote}>{syncMessage}</Text> : null}
      </Card>

      {notice ? (
        <Card style={styles.noticeCard}>
          <Text style={styles.body}>{notice}</Text>
          <TouchableOpacity
            onPress={() => setNotice('')}
            accessibilityLabel="Dismiss notice"
            accessibilityRole="button"
            style={{ minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' }}
          >
            <Text style={styles.linkText}>Dismiss</Text>
          </TouchableOpacity>
        </Card>
      ) : null}

      <SectionHeader title="Your teams" />
      {state.teams.length === 0 ? (
        <EmptyState
          title="No team yet"
          message="Create your university team below, or join a teammate's team with its code."
        />
      ) : (
        state.teams.map((team) => {
          const isActive = team.code === state.activeTeamCode;
          return (
            <Card
              key={team.code}
              style={[styles.teamCard, isActive ? styles.teamCardActive : null]}
            >
              <View style={styles.teamRow}>
                <View style={styles.teamMain}>
                  <Text style={styles.teamName}>{team.name}</Text>
                  <Text style={styles.teamSub}>
                    {team.university} · code {team.code} · playing as {team.memberName}
                  </Text>
                </View>
                <TouchableOpacity
                  style={styles.smallButton}
                  onPress={() => void shareTeamCode(team)}
                  accessibilityLabel={`Share code for ${team.name}`}
                  accessibilityRole="button"
                >
                  <Text style={styles.smallButtonText}>Share code</Text>
                </TouchableOpacity>
                {isActive ? (
                  <Text style={styles.activeBadge}>Active</Text>
                ) : (
                  <TouchableOpacity
                    style={styles.smallButton}
                    onPress={() => persist({ ...stateRef.current, activeTeamCode: team.code })}
                    accessibilityLabel={`Make ${team.name} the active team`}
                    accessibilityRole="button"
                  >
                    <Text style={styles.smallButtonText}>Use team</Text>
                  </TouchableOpacity>
                )}
              </View>
            </Card>
          );
        })
      )}

      <View style={styles.chips}>
        <Chip
          label="Create a team"
          selected={mode === 'create'}
          onPress={() => setMode('create')}
        />
        <Chip label="Join with a code" selected={mode === 'join'} onPress={() => setMode('join')} />
      </View>
      <Card style={styles.formCard}>
        {mode === 'join' ? (
          <>
            <Text style={styles.label}>Team code</Text>
            <TextInput
              style={sharedStyles.input}
              value={joinCode}
              onChangeText={(text) => setJoinCode(text.toUpperCase())}
              placeholder="NV-XXXXXX"
              placeholderTextColor={COLORS.mutedDark}
              autoCapitalize="characters"
              accessibilityLabel="NV-XXXXXX"
            />
            <Text style={styles.hint}>
              Ask your team captain for the code, team name and university exactly as created.
              {joinCode.trim() ? ` Code: ${normalizeTeamCode(joinCode)}` : ''}
            </Text>
          </>
        ) : null}
        <Text style={styles.label}>Team name</Text>
        <TextInput
          style={sharedStyles.input}
          value={teamName}
          onChangeText={setTeamName}
          placeholder="e.g. Cairo Nursing Stars"
          placeholderTextColor={COLORS.mutedDark}
          maxLength={60}
          accessibilityLabel="e.g. Cairo Nursing Stars"
        />
        <Text style={styles.label}>University / college</Text>
        <Text style={styles.labelAr}>الجامعة / الكلية</Text>
        {registeredCountry ? (
          <Text style={styles.hint}>
            Nursing colleges in {registeredCountry.nameEn} — your registered country.
          </Text>
        ) : (
          <>
            <Text style={styles.hint}>
              Choose your country first, then pick your nursing college from its list.
            </Text>
            <TouchableOpacity
              style={styles.selector}
              onPress={() => setPickerOpen(pickerOpen === 'country' ? null : 'country')}
              accessibilityLabel="Choose your country"
              accessibilityRole="button"
            >
              <Text style={selectedCountry ? styles.selectorText : styles.selectorPlaceholder}>
                {selectedCountry
                  ? `${selectedCountry.nameEn} · ${selectedCountry.nameAr}`
                  : 'Choose your country'}
              </Text>
              <Text style={styles.selectorChevron}>{pickerOpen === 'country' ? '▴' : '▾'}</Text>
            </TouchableOpacity>
            {pickerOpen === 'country' ? (
              <View style={styles.pickerPanel}>
                <TextInput
                  style={sharedStyles.input}
                  value={countryQuery}
                  onChangeText={setCountryQuery}
                  placeholder="Search country — ابحث عن دولة"
                  placeholderTextColor={COLORS.mutedDark}
                  accessibilityLabel="Search country"
                />
                <ScrollView
                  style={styles.pickerList}
                  nestedScrollEnabled
                  keyboardShouldPersistTaps="handled"
                >
                  {countryResults.map((option) => (
                    <TouchableOpacity
                      key={option.code}
                      style={[
                        styles.pickerOption,
                        selectedCountry?.code === option.code ? styles.pickerOptionSelected : null,
                      ]}
                      onPress={() => {
                        setPickedCountryCode(option.code);
                        setUniversity('');
                        setCollegeOther(false);
                        setCollegeQuery('');
                        setPickerOpen('college');
                      }}
                      accessibilityLabel={`${option.nameEn} ${option.nameAr}`}
                      accessibilityRole="button"
                    >
                      <Text style={styles.pickerOptionText}>{option.nameEn}</Text>
                      <Text style={styles.pickerOptionAr}>{option.nameAr}</Text>
                    </TouchableOpacity>
                  ))}
                  {countryResults.length === 0 ? (
                    <Text style={styles.hint}>No country matches your search.</Text>
                  ) : null}
                </ScrollView>
              </View>
            ) : null}
          </>
        )}
        <TouchableOpacity
          style={styles.selector}
          onPress={() => {
            if (!selectedCountry) {
              setPickerOpen('country');
              return;
            }
            setPickerOpen(pickerOpen === 'college' ? null : 'college');
          }}
          accessibilityLabel={
            selectedCountry
              ? `Choose your nursing college in ${selectedCountry.nameEn}`
              : 'Choose your country first'
          }
          accessibilityRole="button"
        >
          <Text
            style={university || collegeOther ? styles.selectorText : styles.selectorPlaceholder}
          >
            {collegeOther
              ? 'Other / not listed'
              : university ||
                (selectedCountry
                  ? `Choose your college in ${selectedCountry.nameEn}`
                  : 'Choose your country first')}
          </Text>
          <Text style={styles.selectorChevron}>{pickerOpen === 'college' ? '▴' : '▾'}</Text>
        </TouchableOpacity>
        {selectedCollege?.nameAr ? (
          <Text style={styles.hintAr}>{selectedCollege.nameAr}</Text>
        ) : null}
        {pickerOpen === 'college' && selectedCountry ? (
          <View style={styles.pickerPanel}>
            <TextInput
              style={sharedStyles.input}
              value={collegeQuery}
              onChangeText={setCollegeQuery}
              placeholder="Search college — ابحث عن كلية"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel={`Search colleges in ${selectedCountry.nameEn}`}
            />
            <ScrollView
              style={styles.pickerList}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              accessibilityLabel={`Nursing colleges in ${selectedCountry.nameEn}`}
            >
              {collegeResults.map((option) => {
                const selected = !collegeOther && university === option.nameEn;
                return (
                  <TouchableOpacity
                    key={option.nameEn}
                    style={[styles.pickerOption, selected ? styles.pickerOptionSelected : null]}
                    onPress={() => {
                      setUniversity(option.nameEn);
                      setCollegeOther(false);
                      setPickerOpen(null);
                    }}
                    accessibilityLabel={`${option.nameEn}${option.nameAr ? ` ${option.nameAr}` : ''}`}
                    accessibilityRole="button"
                  >
                    <Text style={styles.pickerOptionText}>
                      {selected ? '✓ ' : ''}
                      {option.nameEn}
                    </Text>
                    {option.nameAr ? (
                      <Text style={styles.pickerOptionAr}>{option.nameAr}</Text>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
              {collegeResults.length === 0 ? (
                <Text style={styles.hint}>
                  No college matches your search — you can add it below.
                </Text>
              ) : null}
              <TouchableOpacity
                style={[styles.pickerOption, collegeOther ? styles.pickerOptionSelected : null]}
                onPress={() => {
                  setCollegeOther(true);
                  setUniversity('');
                  setPickerOpen(null);
                }}
                accessibilityLabel="Other / not listed"
                accessibilityRole="button"
              >
                <Text style={styles.pickerOptionText}>Other / not listed</Text>
                <Text style={styles.pickerOptionAr}>أخرى / غير مدرجة — اكتب اسم كليتك بنفسك</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        ) : null}
        {collegeOther ? (
          <TextInput
            style={[sharedStyles.input, styles.otherInput]}
            value={university}
            onChangeText={setUniversity}
            placeholder="Your university"
            placeholderTextColor={COLORS.mutedDark}
            maxLength={80}
            accessibilityLabel="Your university"
          />
        ) : null}
        <Text style={styles.label}>Your name</Text>
        <TextInput
          style={sharedStyles.input}
          value={memberName}
          onChangeText={setMemberName}
          placeholder="Your display name"
          placeholderTextColor={COLORS.mutedDark}
          maxLength={60}
          accessibilityLabel="Your display name"
        />
        {formError ? (
          <Text style={styles.errorText} accessibilityLiveRegion="assertive">
            {formError}
          </Text>
        ) : null}
        <TouchableOpacity
          style={[sharedStyles.primaryButton, styles.formButton]}
          onPress={mode === 'create' ? handleCreate : handleJoin}
          accessibilityRole="button"
        >
          <Text style={sharedStyles.primaryButtonText}>
            {mode === 'create' ? 'Create team' : 'Join team'}
          </Text>
        </TouchableOpacity>
      </Card>

      <SectionHeader title="Timed round" />
      {round && currentQuestion ? (
        <Card style={styles.roundCard}>
          <View style={styles.roundHeader}>
            <Text style={styles.roundMeta}>
              {round.team.name} · Question {round.index + 1}/{round.questions.length}
            </Text>
            <Text style={round.secondsLeft <= 60 ? styles.clockLow : styles.clock}>
              {formatClock(round.secondsLeft)}
            </Text>
          </View>
          <View style={styles.roundBarTrack}>
            <View
              style={[
                styles.roundBarFill,
                { width: `${Math.round(((round.index + 1) / round.questions.length) * 100)}%` },
              ]}
            />
          </View>
          <Text style={styles.hint}>
            {ROUND_MODES[round.mode].title} · answered {Object.keys(round.answers).length}/
            {round.questions.length}
          </Text>
          <Text style={styles.questionTopic}>{currentQuestion.topic}</Text>
          <Text style={styles.questionStem}>{currentQuestion.stem}</Text>
          <Text style={styles.bodyAr}>{currentQuestion.stemAr}</Text>
          {currentQuestion.options.map((option, i) => {
            const selected = round.answers[currentQuestion.id] === i;
            return (
              <TouchableOpacity
                key={option}
                style={[styles.optionButton, selected ? styles.optionSelected : null]}
                onPress={() => answerCurrent(i)}
                accessibilityLabel={`Option ${i + 1}: ${option}. ${currentQuestion.optionsAr[i]}`}
                accessibilityRole="button"
              >
                <Text style={selected ? styles.optionTextSelected : styles.optionText}>
                  {String.fromCharCode(65 + i)}. {option}
                </Text>
                <Text style={styles.optionTextAr}>{currentQuestion.optionsAr[i]}</Text>
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.formButton]}
            onPress={nextQuestion}
            accessibilityRole="button"
          >
            <Text style={sharedStyles.primaryButtonText}>
              {round.index + 1 >= round.questions.length ? 'Finish round' : 'Next question'}
            </Text>
          </TouchableOpacity>
          {round.index > 0 ? (
            <TouchableOpacity
              style={styles.abandonButton}
              onPress={() => setRound({ ...round, index: round.index - 1 })}
              accessibilityLabel="Previous question"
              accessibilityRole="button"
            >
              <Text style={styles.linkText}>← Previous question</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity
            style={styles.abandonButton}
            onPress={() => setRound(null)}
            accessibilityLabel="Abandon round without scoring"
            accessibilityRole="button"
          >
            <Text style={styles.abandonText}>Abandon round (no score recorded)</Text>
          </TouchableOpacity>
        </Card>
      ) : lastResult ? (
        <Card style={styles.roundCard}>
          <Text style={styles.resultTitle} accessibilityLiveRegion="polite">
            {lastResult.teamName}: {lastResult.correct}/{lastResult.total} correct ·{' '}
            {lastResult.pct}% · {lastResult.points} points
          </Text>
          <Text style={styles.body}>
            Finished in {formatClock(lastResult.secondsUsed)}. Points: 100 per correct answer plus a
            small speed bonus. Your result is on the leaderboard below.
          </Text>
          {lastQuestions
            .filter((q) => lastAnswers[q.id] !== q.correctIndex)
            .map((q) => (
              <View key={q.id} style={styles.reviewBlock}>
                <Text style={styles.reviewStem}>{q.stem}</Text>
                <Text style={styles.bodyAr}>{q.stemAr}</Text>
                <Text style={styles.reviewAnswer}>Correct: {q.options[q.correctIndex]}</Text>
                <Text style={styles.bodyAr}>{q.optionsAr[q.correctIndex]}</Text>
                <Text style={styles.body}>{q.rationale}</Text>
                <Text style={styles.bodyAr}>{q.rationaleAr}</Text>
              </View>
            ))}
          {activeTeam ? (
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.formButton]}
              onPress={startRound}
              accessibilityRole="button"
            >
              <Text style={sharedStyles.primaryButtonText}>Play another round</Text>
            </TouchableOpacity>
          ) : null}
        </Card>
      ) : activeTeam ? (
        <Card style={styles.roundCard}>
          <View style={styles.chips}>
            {(Object.keys(ROUND_MODES) as RoundMode[]).map((m) => (
              <Chip
                key={m}
                label={`${ROUND_MODES[m].title} · ${ROUND_MODES[m].titleAr} (${ROUND_MODES[m].questions})`}
                selected={roundMode === m}
                onPress={() => setRoundMode(m)}
              />
            ))}
          </View>
          <Text style={styles.body}>
            {ROUND_MODES[roundMode].questions} questions ·{' '}
            {formatClock(
              ROUND_MODES[roundMode].questions * ROUND_MODES[roundMode].secondsPerQuestion,
            )}{' '}
            on the clock · 100 points per correct answer plus a speed bonus. Unanswered questions
            count as wrong when time runs out.
          </Text>
          <Text style={styles.bodyAr}>
            {ROUND_MODES[roundMode].questions} أسئلة مؤقتة — 100 نقطة لكل إجابة صحيحة مع مكافأة
            سرعة.
          </Text>
          {activeStats && activeStats.rounds > 0 ? (
            <Text style={styles.body}>
              {activeTeam.name}: {activeStats.rounds} rounds · {activeStats.totalPoints} points ·
              average {activeStats.avgPct}% · best {activeStats.bestPct}% · fastest{' '}
              {activeStats.fastestSeconds !== null ? formatClock(activeStats.fastestSeconds) : '—'}{' '}
              · next milestone {nextPointsMilestone(activeStats.totalPoints).target} points (
              {nextPointsMilestone(activeStats.totalPoints).remaining} to go)
            </Text>
          ) : null}
          {contributions.length > 0 ? (
            <Text style={styles.body}>
              Team contributions:{' '}
              {contributions
                .map((c) => `${c.memberName} ${c.totalPoints} pts (${c.rounds})`)
                .join(' · ')}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.formButton]}
            onPress={startRound}
            accessibilityRole="button"
          >
            <Text style={sharedStyles.primaryButtonText}>Start round for {activeTeam.name}</Text>
          </TouchableOpacity>
        </Card>
      ) : (
        <EmptyState
          title="Join a team to play"
          message="Rounds are played for a university team. Create or join one above first."
        />
      )}

      <SectionHeader title="Leaderboard" />
      <View style={styles.chips}>
        <Chip
          label="This week · هذا الأسبوع"
          selected={period === 'week'}
          onPress={() => setPeriod('week')}
        />
        <Chip
          label="This month · هذا الشهر"
          selected={period === 'month'}
          onPress={() => setPeriod('month')}
        />
        <Chip
          label="All time · الكل"
          selected={period === 'all'}
          onPress={() => setPeriod('all')}
        />
      </View>
      {period !== 'all' ? (
        <Text style={styles.scopeNote}>
          Seasonal standings count rounds recorded on this device in the selected period. الترتيب
          الموسمي يحسب الجولات المسجلة على هذا الجهاز في الفترة المختارة.
        </Text>
      ) : null}
      {leaderboard.length === 0 ? (
        <EmptyState
          title="No recorded scores yet"
          message={
            syncLive
              ? 'The leaderboard is built only from rounds actually played and recorded. Finish a round and your team appears here.'
              : 'The leaderboard is built only from rounds actually played and recorded on this device. Finish a round and your team appears here.'
          }
        />
      ) : (
        leaderboard.map((row, index) => (
          <Card key={row.teamCode} style={styles.teamCard}>
            <Text style={styles.teamName}>
              {index + 1}. {row.teamName}
            </Text>
            <Text style={styles.teamSub}>
              {row.university} · {row.totalPoints} points · {row.rounds} round
              {row.rounds === 1 ? '' : 's'} · best {row.bestPct}%
            </Text>
          </Card>
        ))
      )}
      <Text style={styles.scopeNote}>
        {syncLive
          ? 'Ranked from real recorded scores, including synced scores from signed-in teammates’ devices.'
          : 'Only scores recorded on this device are ranked for now. Other universities appear once the competition backend is switched on, you are signed in, and their real scores sync.'}
      </Text>

      <SectionHeader title="Round history" />
      {history.length === 0 ? (
        <EmptyState
          title="No rounds played yet"
          message="Finished rounds are listed here with their date and score."
        />
      ) : (
        history.map((r) => (
          <Card key={r.id} style={styles.teamCard}>
            <Text style={styles.teamName}>
              {r.teamName} — {r.correct}/{r.total} · {r.points} points ·{' '}
              {ROUND_MODES[r.mode ?? 'classic'].title}
            </Text>
            <Text style={styles.teamSub}>
              {r.memberName} · {new Date(r.finishedAtISO).toLocaleString()} ·{' '}
              {formatClock(r.secondsUsed)}
            </Text>
          </Card>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.md,
  },
  heroTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  body: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  bodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 4,
  },
  scopeNote: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  noticeCard: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.successDim,
    marginBottom: SPACING.sm,
  },
  linkText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  teamCard: {
    marginBottom: SPACING.sm,
  },
  teamCardActive: {
    borderColor: COLORS.cyan,
  },
  teamRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamMain: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  teamName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  teamSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  activeBadge: {
    color: COLORS.background,
    backgroundColor: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
  },
  smallButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  smallButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
  },
  formCard: {
    marginBottom: SPACING.sm,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    marginBottom: 4,
  },
  labelAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 4,
  },
  hintAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: 4,
  },
  selector: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginTop: SPACING.xs,
  },
  selectorText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    flex: 1,
  },
  selectorPlaceholder: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    flex: 1,
  },
  selectorChevron: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  pickerPanel: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    padding: SPACING.sm,
    marginTop: SPACING.sm,
  },
  pickerList: {
    maxHeight: 320,
    marginTop: SPACING.sm,
  },
  pickerOption: {
    minHeight: 48,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  pickerOptionSelected: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  pickerOptionText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
  },
  pickerOptionAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  otherInput: {
    marginTop: SPACING.sm,
  },
  hint: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.xs,
    lineHeight: 17,
    marginTop: 4,
  },
  errorText: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
  },
  formButton: {
    marginTop: SPACING.md,
  },
  roundCard: {
    borderColor: COLORS.cyan,
    marginBottom: SPACING.sm,
  },
  roundHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roundMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    flex: 1,
  },
  clock: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  clockLow: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  questionTopic: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '800',
    marginTop: SPACING.md,
  },
  questionStem: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    marginTop: SPACING.sm,
  },
  optionSelected: {
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
  },
  optionText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  optionTextSelected: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
  },
  optionTextAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  roundBarTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.surface3,
    overflow: 'hidden',
    marginTop: SPACING.sm,
  },
  roundBarFill: { height: 8, borderRadius: 4, backgroundColor: COLORS.cyan },
  abandonButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    marginTop: SPACING.sm,
  },
  abandonText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  resultTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    lineHeight: 22,
  },
  reviewBlock: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  reviewStem: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
  },
  reviewAnswer: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: 4,
  },
});
