import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { AuthNavigation } from '../navigation/authRoutes';
import {
  ROLES,
  useProfileOptional,
  validateStep1,
  validateStep3,
  type AcademicInfo,
  type RoleId,
} from '../state/ProfileContext';
import { CTA, Glass, Input, Logo, Screen, UI } from '../ui/kit2';
import { resendConfirmation, saveStudentProfile, signUpStudent } from '../student/remote';
import { FACEBOOK_LIVE, isBackendConfigured, SOCIAL_PROVIDERS_LIVE } from '../backend/config';
import { socialSignIn, type SocialProvider } from '../backend/socialAuth';
import { saveStudentSession } from '../student/account';
import { COLORS, BRAND, cyanAlpha, whiteAlpha } from '../theme';
import {
  findCollege,
  findCountryByName,
  searchColleges,
  searchCountries,
  type College,
  type CountryColleges,
} from '../data/colleges';

interface CreateAccountScreenProps {
  navigation?: AuthNavigation;
}

/**
 * Create Account, 4 steps, in the v5 design language.
 *
 * REAL ACCOUNT: the last step creates the learner's server account through the
 * app's own sign-up path (`signUpStudent`), so the record this app builds can be
 * read by an instructor and checked by anyone. Three outcomes, each said plainly:
 * - a session comes back: the account exists, the learner is signed in, and the
 *   session is kept on the device so the rest of the app knows who they are;
 * - the project requires confirmation: the account exists but is not usable
 *   until the emailed link is opened; the screen says so and points at Sign In;
 * - the server refuses (including its 2-emails-an-hour limit): no account was
 *   created, the reason is shown with a time to retry, and the learner may
 *   explicitly choose to continue on this device only - never silently.
 *
 * Also: "Upload Academic Document" says it is unavailable when tapped; phone,
 * date of birth and gender are optional and edited from the pencil on the
 * review rows; step 1's button moves to step 2. Step 2 is the canonical
 * country -> college picker (owner request 2026-12-07): pick a country,
 * then that country's real nursing colleges appear, with search in English
 * and Arabic and an "Other / not listed" free-text fallback. Step 1's
 * institution input writes the same state, so the two never disagree.
 */
const LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Internship Year', 'Graduate'];
const DEPARTMENTS = [
  'Nursing',
  'Midwifery',
  'Pediatric Nursing',
  'Psychiatric Nursing',
  'Community Health Nursing',
  'Critical Care Nursing',
  'Other',
];
const SHOWN_ROLES = ROLES.filter((r) => r.id !== 'Other');
const STEP_LABELS = ['Personal Info', 'Academic Info', 'Role', 'Complete'];

function graduationYears(): string[] {
  const current = new Date().getFullYear();
  return Array.from({ length: 7 }, (_, i) => String(current + i));
}
const orDash = (v: string | undefined) => (v && v.trim().length > 0 ? v : 'Not provided');

function Stepper({ active, compact }: { active: number; compact?: boolean }) {
  return (
    <View style={{ gap: 8 }} accessible accessibilityRole="progressbar" accessibilityLabel={`Step ${active + 1} of ${STEP_LABELS.length}: ${STEP_LABELS[active]}`} accessibilityValue={{ min: 1, max: STEP_LABELS.length, now: active + 1, text: `Step ${active + 1} of ${STEP_LABELS.length}` }}>
      <View style={{ flexDirection: 'row', gap: 6 }}>
        {STEP_LABELS.map((_, i) => (
          <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i <= active ? UI.cyan : COLORS.glass3 }} />
        ))}
      </View>
      <View style={{ flexDirection: 'row' }}>
        {STEP_LABELS.map((l, i) => (
          <Text
            key={l}
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: compact ? 10 : 11,
              fontWeight: i === active ? '700' : '500',
              color: i === active ? UI.cyan : UI.muted,
            }}
          >
            {l}
          </Text>
        ))}
      </View>
    </View>
  );
}

function Dropdown({ options, onPick, value, maxHeight = 280 }: { options: string[]; onPick: (v: string) => void; value?: string; maxHeight?: number }) {
  return (
    <View
      style={{
        backgroundColor: COLORS.surface,
        borderColor: cyanAlpha(0.5),
        borderWidth: 1,
        borderRadius: 16,
        marginTop: 6,
        overflow: 'hidden',
      }}
    >
      <ScrollView style={{ maxHeight }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
      {options.map((o) => (
        <Pressable key={o} onPress={() => onPick(o)} style={({ pressed }) => [{ paddingVertical: 12, paddingHorizontal: 16, minHeight: 44, justifyContent: 'center' }, pressed && { backgroundColor: cyanAlpha(0.10) }]} accessibilityRole="radio" accessibilityLabel={o} accessibilityState={{ selected: value === o }}>
          <Text style={{ color: UI.text, fontSize: 14, flexShrink: 1 }}>{o}</Text>
        </Pressable>
      ))}
      </ScrollView>
    </View>
  );
}

function SelectRow({ label, value, placeholder, open, onToggle }: { label: string; value: string; placeholder: string; open: boolean; onToggle: () => void }) {
  return (
    <Pressable onPress={onToggle} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 54, borderRadius: 16, borderWidth: 1, borderColor: open ? cyanAlpha(0.5) : UI.line, backgroundColor: whiteAlpha(0.05), paddingHorizontal: 14 }} accessibilityRole="button" accessibilityLabel={`${label}: ${value || placeholder}`} accessibilityState={{ expanded: open }}>
      <View style={{ flex: 1 }}>
        <Text style={{ color: UI.text, fontSize: 14, fontWeight: '700' }}>{label}</Text>
        <Text style={{ color: value ? UI.text : UI.muted, fontSize: 12.5, marginTop: 2, flexShrink: 1 }}>{value || placeholder}</Text>
      </View>
      <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={UI.muted} />
    </Pressable>
  );
}


/** Gentle fade/slide-in for picker panels; honours reduced-motion. */
function PanelIn({ children }: { children: React.ReactNode }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let cancelled = false;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((reduced) => {
        if (cancelled) return;
        if (reduced) {
          anim.setValue(1);
          return;
        }
        Animated.timing(anim, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      })
      .catch(() => anim.setValue(1));
    return () => {
      cancelled = true;
    };
  }, [anim]);
  return (
    <Animated.View
      style={{
        opacity: anim,
        transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }],
      }}
    >
      {children}
    </Animated.View>
  );
}

function PickerLabel({ en, ar }: { en: string; ar: string }) {
  return (
    <View>
      <Text style={{ color: UI.text, fontSize: 13.5, fontWeight: '800' }}>{en}</Text>
      <Text style={{ color: UI.muted, fontSize: 11.5, textAlign: 'right', marginTop: 1 }}>{ar}</Text>
    </View>
  );
}

/**
 * Polished selector card: icon medallion, English value first with Arabic
 * underneath (right-aligned), cyan glow border when open or chosen.
 */
function SelectorCard({
  icon,
  labelEn,
  valueEn,
  valueAr,
  placeholderEn,
  placeholderAr,
  open,
  chosen,
  locked,
  onPress,
}: {
  icon: 'globe-outline' | 'school-outline';
  labelEn: string;
  valueEn?: string;
  valueAr?: string;
  placeholderEn: string;
  placeholderAr: string;
  open: boolean;
  chosen: boolean;
  locked?: boolean;
  onPress: () => void;
}) {
  const highlighted = open || chosen;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${labelEn}: ${valueEn ?? placeholderEn}`}
      accessibilityState={{ expanded: open, selected: chosen }}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          minHeight: 64,
          borderRadius: 18,
          borderWidth: 1,
          borderColor: highlighted ? cyanAlpha(0.65) : UI.line,
          backgroundColor: chosen ? cyanAlpha(0.09) : whiteAlpha(0.05),
          paddingHorizontal: 14,
          paddingVertical: 10,
          opacity: locked ? 0.65 : 1,
          shadowColor: UI.cyan,
          shadowOpacity: highlighted ? 0.22 : 0,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
        },
        pressed && { transform: [{ scale: 0.99 }], backgroundColor: cyanAlpha(0.12) },
      ]}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 21,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: cyanAlpha(chosen ? 0.22 : 0.12),
          borderWidth: 1,
          borderColor: cyanAlpha(0.45),
        }}
      >
        <Ionicons name={icon} size={21} color={UI.cyan} />
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ color: valueEn ? UI.text : UI.muted, fontSize: 14.5, fontWeight: valueEn ? '700' : '500', lineHeight: 19, flexShrink: 1 }}>
          {valueEn ?? placeholderEn}
        </Text>
        <Text style={{ color: UI.muted, fontSize: 12, lineHeight: 17, textAlign: 'right', flexShrink: 1 }}>
          {valueAr ?? placeholderAr}
        </Text>
      </View>
      {chosen && !open ? (
        <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: UI.cyan, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="checkmark" size={16} color={COLORS.background} />
        </View>
      ) : (
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={19} color={open ? UI.cyan : UI.muted} />
      )}
    </Pressable>
  );
}

function PickerSearch({
  value,
  onChangeText,
  placeholder,
  label,
}: {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        minHeight: 52,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: cyanAlpha(0.4),
        backgroundColor: whiteAlpha(0.05),
        paddingLeft: 12,
      }}
    >
      <Ionicons name="search-outline" size={18} color={UI.cyan} />
      <TextInput
        style={{ flex: 1, minWidth: 0, color: UI.text, fontSize: 14, minHeight: 44, paddingVertical: 0, outlineStyle: 'none' } as never}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={UI.muted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        accessibilityLabel={label}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
        >
          <Ionicons name="close-circle" size={19} color={UI.muted} />
        </Pressable>
      ) : (
        <View style={{ width: 12 }} />
      )}
    </View>
  );
}

function PickerOption({
  titleEn,
  titleAr,
  meta,
  selected,
  dashed,
  onPress,
}: {
  titleEn: string;
  titleAr?: string;
  meta?: string;
  selected: boolean;
  dashed?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityLabel={titleAr ? `${titleEn}. ${titleAr}` : titleEn}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          minHeight: 56,
          borderRadius: 14,
          borderWidth: 1,
          borderStyle: dashed ? 'dashed' : 'solid',
          borderColor: selected ? cyanAlpha(0.7) : UI.line,
          backgroundColor: selected ? cyanAlpha(0.12) : whiteAlpha(0.03),
          paddingHorizontal: 14,
          paddingVertical: 9,
        },
        pressed && { backgroundColor: cyanAlpha(0.16) },
      ]}
    >
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ color: UI.text, fontSize: 14, fontWeight: selected ? '800' : '600', lineHeight: 19, flexShrink: 1 }}>
          {titleEn}
        </Text>
        {titleAr ? (
          <Text style={{ color: UI.muted, fontSize: 12, lineHeight: 17, textAlign: 'right', flexShrink: 1 }}>{titleAr}</Text>
        ) : null}
        {meta ? <Text style={{ color: UI.cyan, fontSize: 11, fontWeight: '700', marginTop: 2 }}>{meta}</Text> : null}
      </View>
      <View
        style={{
          width: 24,
          height: 24,
          borderRadius: 12,
          borderWidth: 2,
          borderColor: selected ? UI.cyan : UI.muted,
          backgroundColor: selected ? UI.cyan : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {selected ? <Ionicons name="checkmark" size={14} color={COLORS.background} /> : null}
      </View>
    </Pressable>
  );
}

/** Capped, scrollable option panel — never pushes the screen off a small phone. */
function PickerPanel({ children }: { children: React.ReactNode }) {
  return (
    <PanelIn>
      <View
        style={{
          borderRadius: 18,
          borderWidth: 1,
          borderColor: cyanAlpha(0.45),
          backgroundColor: COLORS.surface,
          padding: 10,
          gap: 8,
          shadowColor: UI.cyan,
          shadowOpacity: 0.16,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 6 },
        }}
      >
        {children}
      </View>
    </PanelIn>
  );
}

function PickerEmpty({ en, ar }: { en: string; ar: string }) {
  return (
    <View style={{ paddingVertical: 14, paddingHorizontal: 8, gap: 2 }} accessibilityLiveRegion="polite">
      <Text style={{ color: UI.text, fontSize: 13.5, fontWeight: '700', textAlign: 'center' }}>{en}</Text>
      <Text style={{ color: UI.muted, fontSize: 12, textAlign: 'center' }}>{ar}</Text>
    </View>
  );
}

export default function CreateAccountScreen({ navigation }: CreateAccountScreenProps) {
  const { createProfile, profile } = useProfileOptional();
  const [step, setStep] = useState(1);
  const [resendBusy, setResendBusy] = useState(false);
  const [resendNote, setResendNote] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [institution, setInstitution] = useState('');
  const [level, setLevel] = useState('');
  const [department, setDepartment] = useState('');
  const [studentId, setStudentId] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [role, setRole] = useState<RoleId | null>('Nursing Student');
  const [errors, setErrors] = useState<string[]>([]);
  const [created, setCreated] = useState(false);
  const [busy, setBusy] = useState(false);
  const [outcome, setOutcome] = useState<
    { kind: 'check-email'; email: string } | { kind: 'error'; message: string } | null
  >(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [open, setOpen] = useState<null | 'country' | 'college' | 'level' | 'department' | 'year'>(null);
  const [countryQuery, setCountryQuery] = useState('');
  const [collegeQuery, setCollegeQuery] = useState('');
  const [collegeOther, setCollegeOther] = useState(false);
  const { width: windowWidth, height: windowHeight } = useWindowDimensions();
  const compact = windowWidth < 380;
  const contentMaxWidth = windowWidth >= 1024 ? 680 : windowWidth >= 768 ? 620 : undefined;
  const pagePadding = compact ? 16 : windowWidth >= 768 ? 28 : 20;
  const titleSize = compact ? 23 : 26;
  const pickerMaxHeight = Math.round(Math.max(200, Math.min(340, windowHeight * 0.4)));
  const [editing, setEditing] = useState<string | null>(null);

  const academic: AcademicInfo = useMemo(
    () => ({
      institution: institution || undefined,
      program: department || undefined,
      year: level || undefined,
      studentId: studentId || undefined,
      graduationYear: graduationYear || undefined,
    }),
    [institution, department, level, studentId, graduationYear],
  );

  const selectedCountry = findCountryByName(country);
  const selectedCollege = findCollege(selectedCountry?.code, institution);
  const countryResults = useMemo(() => searchCountries(countryQuery), [countryQuery]);
  const collegeResults = useMemo(
    () => searchColleges(selectedCountry?.code, collegeQuery),
    [selectedCountry?.code, collegeQuery],
  );

  /** Changing country always clears the college, then flows into its list. */
  const pickCountry = (picked: CountryColleges) => {
    if (picked.nameEn !== country) {
      setInstitution('');
      setCollegeOther(false);
    }
    setCountry(picked.nameEn);
    setCountryQuery('');
    setCollegeQuery('');
    setOpen('college');
  };
  const pickCollege = (picked: College) => {
    setInstitution(picked.nameEn);
    setCollegeOther(false);
    setCollegeQuery('');
    setOpen(null);
  };
  const pickOtherCollege = () => {
    setInstitution('');
    setCollegeOther(true);
    setCollegeQuery('');
    setOpen(null);
  };

  const goNextFromStep1 = () => {
    const found = validateStep1({ name, email, localPin: pin, confirmPin });
    setErrors(found);
    if (found.length === 0) setStep(2);
  };
  const goNextFromStep3 = () => {
    const found = validateStep3(role);
    setErrors(found);
    if (found.length === 0) setStep(4);
  };
  const saveLocalProfile = () =>
    createProfile({
      name,
      email: email || undefined,
      phone: phone || undefined,
      dateOfBirth: dateOfBirth || undefined,
      gender: gender || undefined,
      country: country || undefined,
      role: role ?? 'Other',
      academic,
      localPin: pin,
    });

  /** The learner chooses to stay on this device after the server refused. */
  const handleResend = async () => {
    if (!outcome || outcome.kind !== 'check-email' || resendBusy) return;
    setResendBusy(true);
    const result = await resendConfirmation(outcome.email);
    setResendBusy(false);
    setResendNote(
      result.ok
        ? `Another confirmation email is on its way to ${outcome.email}. It can take a minute to arrive.`
        : result.reason ?? 'Could not send it just now.',
    );
  };

  const continueOnDeviceOnly = () => {
    saveLocalProfile();
    setCreated(true);
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  const handleCreate = async () => {
    if (busy) return;
    if (!role) {
      setErrors(validateStep3(role));
      setStep(3);
      return;
    }
    const found = validateStep1({ name, email, localPin: pin, confirmPin });
    if (found.length > 0) {
      setErrors(found);
      setStep(1);
      return;
    }
    if (!email.trim()) {
      setErrors(['An email address is needed for the account.']);
      setStep(1);
      return;
    }
    setBusy(true);
    setOutcome(null);
    const result = await signUpStudent(email, pin);
    setBusy(false);
    if (!result.ok) {
      setOutcome({ kind: 'error', message: result.reason });
      return;
    }
    saveLocalProfile();
    if (result.session) {
      await saveStudentSession(result.session);
      // Name/email the instructor sees; role/academic details stay on-device.
      void saveStudentProfile(result.session, name);
      setCreated(true);
      navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
      return;
    }
    setOutcome({ kind: 'check-email', email: email.trim() });
  };
  const unavailable = (what: string) => setNotice(`${what} is not available yet.`);
  const handleSocial = async (provider: SocialProvider) => {
    const ready = isBackendConfigured() && SOCIAL_PROVIDERS_LIVE && (provider === 'google' || FACEBOOK_LIVE);
    if (!ready) {
      unavailable(provider === 'google' ? 'Google sign-up' : 'Facebook sign-up');
      return;
    }
    setBusy(true);
    const result = await socialSignIn(provider);
    setBusy(false);
    if (!result.ok) {
      if (result.reason !== 'cancelled') setNotice(result.message);
      return;
    }
    if (result.session) await saveStudentSession(result.session);
    if (!profile) {
      createProfile({
        name: result.name || 'NurseVerse user',
        email: result.email ?? undefined,
        role: role ?? 'Nursing Student',
        academic,
        localPin: String(Math.floor(100000 + Math.random() * 900000)),
      });
    }
    navigation?.reset({ index: 0, routes: [{ name: 'Main' }] });
  };
  useEffect(() => {
    setNotice(null);
    setOpen(null);
  }, [step]);

  const eye = (
    <Pressable onPress={() => setShowPin((p) => !p)} accessibilityLabel={showPin ? 'Hide password' : 'Show password'} accessibilityRole="button" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={showPin ? 'eye-outline' : 'eye-off-outline'} size={20} color={UI.muted} />
    </Pressable>
  );

  const footer = (
    <>
      <Text style={{ color: UI.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 10 }}>
        By creating an account you agree to the Terms of Use and Privacy Policy.
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
        <Pressable
          onPress={() => navigation?.navigate('Legal', { doc: 'terms' })}
          accessibilityRole="link"
          accessibilityLabel="Terms of Use"
          style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}
        >
          <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '700' }}>Terms of Use</Text>
        </Pressable>
        <Pressable
          onPress={() => navigation?.navigate('Legal', { doc: 'privacy' })}
          accessibilityRole="link"
          accessibilityLabel="Privacy Policy"
          style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }}
        >
          <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '700' }}>Privacy Policy</Text>
        </Pressable>
      </View>
      <Text style={{ color: UI.cyan, fontSize: 11, letterSpacing: 1.6, fontWeight: '600', textAlign: 'center', marginTop: 6 }}>
        BETTER NURSES  •  HEALTHIER TOMORROWS
      </Text>
    </>
  );

  const navRow = (onBack: () => void, onNext: () => void, nextLabel: string) => (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ flex: 1 }}>
        <CTA ghost label="Back" onPress={onBack} />
      </View>
      <View style={{ flex: 2 }}>
        <CTA label={nextLabel} trailing="arrow-forward" onPress={onNext} />
      </View>
    </View>
  );

  // ---------- Step 1: personal ----------
  const step1 = (
    <>
      <Text accessibilityRole="header" style={{ color: UI.text, fontSize: titleSize, fontWeight: '800' }}>
        Create Your <Text style={{ color: UI.cyan }}>Account</Text>
      </Text>
      {errors.length > 0 ? (
        <Text style={{ color: UI.bad, fontSize: 13, fontWeight: '700', lineHeight: 18 }}>{errors[0]}</Text>
      ) : (
        <Text style={{ color: UI.muted, fontSize: 13.5 }}>Fill in your details to get started.</Text>
      )}
      <Input icon="person-outline" value={name} onChangeText={(v) => { setName(v); setErrors([]); }} placeholder="Full Name" autoCapitalize="words" />
      <Input icon="mail-outline" value={email} onChangeText={(v) => { setEmail(v); setErrors([]); }} placeholder="Email Address" keyboardType="email-address" />
      <Input icon="school-outline" value={institution} onChangeText={(v) => { setInstitution(v); setCollegeOther(false); }} placeholder="University / Institution" autoCapitalize="words" />
      <Text style={{ color: UI.muted, fontSize: 11.5, lineHeight: 16, marginTop: -6 }}>
        Optional here — in the next step you can pick your country, then your college from its list.
      </Text>
      <Text style={{ color: UI.muted, fontSize: 11.5, lineHeight: 16, textAlign: 'right', marginTop: -8 }}>
        اختياري هنا — في الخطوة التالية اختر دولتك ثم كليتك من قائمتها.
      </Text>
      <Input icon="card-outline" value={studentId} onChangeText={setStudentId} placeholder="Student / Staff ID" />
      <Input icon="lock-closed-outline" value={pin} onChangeText={(v) => { setPin(v); setErrors([]); }} placeholder="Password (8+ characters)" secure={!showPin} right={eye} />
      <Input icon="lock-closed-outline" value={confirmPin} onChangeText={(v) => { setConfirmPin(v); setErrors([]); }} placeholder="Confirm Password" secure={!showPin} right={eye} onSubmitEditing={goNextFromStep1} />
      <CTA label="Create Account" trailing="arrow-forward" onPress={goNextFromStep1} />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
        <Text style={{ color: UI.muted, fontSize: 13 }}>OR</Text>
        <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderSoft }} />
      </View>
      {(
        [
          { label: 'Sign up with Google', icon: 'logo-google' as const, color: BRAND.google, soon: false },
          { label: 'Sign up with Facebook', icon: 'logo-facebook' as const, color: BRAND.facebook, soon: true },
        ]
      ).map((row) => (
        <Pressable
          key={row.label}
          onPress={() => void handleSocial(row.label.includes('Google') ? 'google' : 'facebook')}
          accessibilityRole="button"
          accessibilityLabel={row.soon ? `${row.label} — coming soon, not available yet` : row.label}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 12, height: 52, borderRadius: 16, borderWidth: 1, borderColor: UI.line, backgroundColor: whiteAlpha(0.05), paddingHorizontal: 14 }}
        >
          <Ionicons name={row.icon} size={22} color={row.color} />
          <Text style={{ flex: 1, color: UI.text, fontSize: 14.5 }}>{row.label}</Text>
          {row.soon ? (
            <Text style={{ color: UI.warn, fontSize: 11, fontWeight: '700' }}>Coming soon</Text>
          ) : null}
        </Pressable>
      ))}
      {notice ? <Text style={{ color: UI.warn, fontSize: 12.5, fontWeight: '600', textAlign: 'center' }}>{notice}</Text> : null}
      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: UI.muted, fontSize: 13.5 }}>Already have an account? </Text>
        <Pressable onPress={() => navigation?.navigate('SignIn')} accessibilityRole="button" style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={{ color: UI.cyan, fontSize: 13.5, fontWeight: '700' }}> Sign In →</Text>
        </Pressable>
      </View>
    </>
  );

  // ---------- Step 2: academic ----------
  const step2 = (
    <>
      <Text accessibilityRole="header" style={{ color: UI.text, fontSize: titleSize, fontWeight: '800' }}>
        Academic <Text style={{ color: UI.cyan }}>Information</Text>
      </Text>
      <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 19 }}>
        Tell us about your academic background so we can provide you with the most relevant learning content and
        features.
      </Text>
      {/* Country first, then that country's colleges (owner request 2026-12-07). */}
      <View
        style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
        accessible
        accessibilityLabel={`Country ${selectedCountry ? 'chosen' : 'not chosen yet'}, college ${institution ? 'chosen' : 'not chosen yet'}`}
      >
        {[
          { n: '1', en: 'Country', done: !!selectedCountry },
          { n: '2', en: 'College', done: !!institution },
        ].map((phase, i) => (
          <React.Fragment key={phase.n}>
            {i > 0 ? <View style={{ flex: 1, height: 1, backgroundColor: phase.done ? cyanAlpha(0.6) : COLORS.borderSoft }} /> : null}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <View
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 13,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: phase.done ? UI.cyan : cyanAlpha(0.12),
                  borderWidth: 1,
                  borderColor: cyanAlpha(0.55),
                }}
              >
                {phase.done ? (
                  <Ionicons name="checkmark" size={15} color={COLORS.background} />
                ) : (
                  <Text style={{ color: UI.cyan, fontSize: 12, fontWeight: '800' }}>{phase.n}</Text>
                )}
              </View>
              <Text style={{ color: phase.done ? UI.text : UI.muted, fontSize: 12.5, fontWeight: '700' }}>{phase.en}</Text>
            </View>
          </React.Fragment>
        ))}
      </View>

      <View style={{ gap: 8 }}>
        <PickerLabel en="Country" ar="الدولة" />
        <SelectorCard
          icon="globe-outline"
          labelEn="Country"
          valueEn={selectedCountry?.nameEn ?? (country || undefined)}
          valueAr={selectedCountry?.nameAr}
          placeholderEn="Choose your country"
          placeholderAr="اختر دولتك"
          open={open === 'country'}
          chosen={!!selectedCountry}
          onPress={() => setOpen(open === 'country' ? null : 'country')}
        />
        {open === 'country' ? (
          <PickerPanel>
            <PickerSearch
              value={countryQuery}
              onChangeText={setCountryQuery}
              placeholder="Search country — ابحث عن دولة"
              label="Search country"
            />
            <ScrollView
              style={{ maxHeight: pickerMaxHeight }}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              accessibilityLabel="Countries"
            >
              <View style={{ gap: 8 }}>
                {countryResults.map((option) => (
                  <PickerOption
                    key={option.code}
                    titleEn={option.nameEn}
                    titleAr={option.nameAr}
                    meta={`${option.colleges.length} nursing colleges listed`}
                    selected={selectedCountry?.code === option.code}
                    onPress={() => pickCountry(option)}
                  />
                ))}
                {countryResults.length === 0 ? (
                  <PickerEmpty en="No country matches your search." ar="لا توجد دولة مطابقة لبحثك." />
                ) : null}
              </View>
            </ScrollView>
          </PickerPanel>
        ) : null}
      </View>

      <View style={{ gap: 8 }}>
        <PickerLabel en="University / College" ar="الجامعة / الكلية" />
        <SelectorCard
          icon="school-outline"
          labelEn="University or college"
          valueEn={collegeOther ? 'Other / not listed' : institution || undefined}
          valueAr={collegeOther ? 'أخرى / غير مدرجة' : selectedCollege?.nameAr}
          placeholderEn={selectedCountry ? `Choose your college in ${selectedCountry.nameEn}` : 'Choose your country first'}
          placeholderAr={selectedCountry ? 'اختر كليتك' : 'اختر دولتك أولاً'}
          open={open === 'college'}
          chosen={!!institution || collegeOther}
          locked={!selectedCountry}
          onPress={() => {
            if (!selectedCountry) {
              setOpen('country');
              return;
            }
            setOpen(open === 'college' ? null : 'college');
          }}
        />
        {open === 'college' && selectedCountry ? (
          <PickerPanel>
            <PickerSearch
              value={collegeQuery}
              onChangeText={setCollegeQuery}
              placeholder="Search college — ابحث عن كلية"
              label={`Search colleges in ${selectedCountry.nameEn}`}
            />
            <ScrollView
              style={{ maxHeight: pickerMaxHeight }}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              accessibilityLabel={`Nursing colleges in ${selectedCountry.nameEn}`}
            >
              <View style={{ gap: 8 }}>
                {collegeResults.map((option) => (
                  <PickerOption
                    key={option.nameEn}
                    titleEn={option.nameEn}
                    titleAr={option.nameAr}
                    selected={!collegeOther && institution === option.nameEn}
                    onPress={() => pickCollege(option)}
                  />
                ))}
                {collegeResults.length === 0 ? (
                  <PickerEmpty
                    en="No college matches your search — you can add it below."
                    ar="لا توجد كلية مطابقة لبحثك — يمكنك إضافتها بالأسفل."
                  />
                ) : null}
                <PickerOption
                  titleEn="Other / not listed"
                  titleAr="أخرى / غير مدرجة — اكتب اسم كليتك بنفسك"
                  selected={collegeOther}
                  dashed
                  onPress={pickOtherCollege}
                />
              </View>
            </ScrollView>
          </PickerPanel>
        ) : null}
        {collegeOther ? (
          <PanelIn>
            <View style={{ gap: 6 }}>
              <View
                style={{
                  minHeight: 56,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: cyanAlpha(0.55),
                  backgroundColor: whiteAlpha(0.05),
                  justifyContent: 'center',
                  paddingHorizontal: 14,
                }}
              >
                <TextInput
                  style={{ color: UI.text, fontSize: 14, minHeight: 44, paddingVertical: 0, outlineStyle: 'none' } as never}
                  value={institution}
                  onChangeText={setInstitution}
                  placeholder="Type your university or college name"
                  placeholderTextColor={UI.muted}
                  autoCapitalize="words"
                  accessibilityLabel="Type your university or college name"
                />
              </View>
              <Text style={{ color: UI.muted, fontSize: 11.5, textAlign: 'right' }}>اكتب اسم جامعتك أو كليتك كما هو رسمياً.</Text>
            </View>
          </PanelIn>
        ) : null}
      </View>
      <SelectRow label="Academic Level" value={level} placeholder="Select your academic level" open={open === 'level'} onToggle={() => setOpen(open === 'level' ? null : 'level')} />
      {open === 'level' ? <Dropdown options={LEVELS} value={level} maxHeight={pickerMaxHeight} onPick={(v) => { setLevel(v); setOpen(null); }} /> : null}
      <SelectRow label="Department" value={department} placeholder="Select your department" open={open === 'department'} onToggle={() => setOpen(open === 'department' ? null : 'department')} />
      {open === 'department' ? <Dropdown options={DEPARTMENTS} value={department} maxHeight={pickerMaxHeight} onPick={(v) => { setDepartment(v); setOpen(null); }} /> : null}
      <Input icon="card-outline" value={studentId} onChangeText={setStudentId} placeholder="Student ID / Academic Number" />
      <SelectRow label="Graduation Year" value={graduationYear} placeholder="Select your graduation year" open={open === 'year'} onToggle={() => setOpen(open === 'year' ? null : 'year')} />
      {open === 'year' ? <Dropdown options={graduationYears()} value={graduationYear} maxHeight={pickerMaxHeight} onPick={(v) => { setGraduationYear(v); setOpen(null); }} /> : null}
      <Glass style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
        <Ionicons name="cloud-upload-outline" size={24} color={UI.cyan} />
        <View style={{ flex: 1 }}>
          <Text style={{ color: UI.text, fontSize: 13.5, fontWeight: '700' }}>Upload Academic Document (Optional)</Text>
          <Text style={{ color: notice ? UI.warn : UI.muted, fontSize: 11.5, marginTop: 2 }} accessibilityLiveRegion="polite">
            {notice ?? 'Upload your student ID or enrollment document (PDF / JPG / PNG)'}
          </Text>
        </View>
        <Pressable onPress={() => unavailable('File upload')} accessibilityRole="button" accessibilityLabel="Upload" style={{ paddingHorizontal: 14, minHeight: 44, borderRadius: 12, borderWidth: 1, borderColor: UI.line, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: UI.text, fontSize: 13, fontWeight: '700' }}>Upload</Text>
        </Pressable>
      </Glass>
      {navRow(() => setStep(1), () => setStep(3), 'Next')}
    </>
  );

  // ---------- Step 3: role ----------
  const step3 = (
    <>
      <Text accessibilityRole="header" style={{ color: UI.text, fontSize: titleSize, fontWeight: '800' }}>
        Choose Your <Text style={{ color: UI.cyan }}>Role</Text>
      </Text>
      <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 19 }}>
        Tell us how you'll use NurseVerse so we can provide you with the best experience.
      </Text>
      {SHOWN_ROLES.map((r) => {
        const sel = role === r.id;
        return (
          <Pressable key={r.id} onPress={() => { setRole(r.id as RoleId); setErrors([]); }} accessibilityRole="radio" accessibilityLabel={`${r.title}. ${r.description}`} accessibilityState={{ selected: sel }}>
            <Glass glow={sel} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: UI.text, fontSize: 15, fontWeight: '700' }}>{r.title}</Text>
                <Text style={{ color: UI.muted, fontSize: 12.5, lineHeight: 17, marginTop: 2 }}>{r.description}</Text>
              </View>
              <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: sel ? UI.cyan : UI.muted, alignItems: 'center', justifyContent: 'center' }}>
                {sel ? <View style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: UI.cyan }} /> : null}
              </View>
            </Glass>
          </Pressable>
        );
      })}
      {errors.length > 0 ? <Text style={{ color: UI.bad, fontSize: 13, fontWeight: '700', textAlign: 'center' }}>{errors[0]}</Text> : null}
      {navRow(() => setStep(2), goNextFromStep3, 'Next')}
    </>
  );

  // ---------- Step 4: review ----------
  const reviewRows: {
    key: string;
    label: string;
    value: string;
    display?: string;
    set: (v: string) => void;
    goStep?: number;
  }[] = [
    { key: 'name', label: 'Full Name', value: name, set: setName },
    { key: 'email', label: 'Email Address', value: email, set: setEmail },
    { key: 'phone', label: 'Phone Number', value: phone, set: setPhone },
    { key: 'dob', label: 'Date of Birth', value: dateOfBirth, set: setDateOfBirth },
    { key: 'gender', label: 'Gender', value: gender, set: setGender },
    {
      key: 'country',
      label: 'Country',
      value: country,
      display: selectedCountry ? `${selectedCountry.nameEn} — ${selectedCountry.nameAr}` : country,
      set: setCountry,
      goStep: 2,
    },
    {
      key: 'uni',
      label: 'University / College',
      value: institution,
      display: selectedCollege?.nameAr ? `${institution}\n${selectedCollege.nameAr}` : institution,
      set: setInstitution,
      goStep: 2,
    },
  ];
  const roleDesc = role ? ROLES.find((r) => r.id === role)?.description ?? '' : '';
  const step4 = (
    <>
      <Text accessibilityRole="header" style={{ color: UI.text, fontSize: titleSize, fontWeight: '800' }}>
        Final Review & <Text style={{ color: UI.cyan }}>Create Account</Text>
      </Text>
      <Text style={{ color: UI.muted, fontSize: 13.5, lineHeight: 19 }}>
        Please review your information carefully. If everything is correct, click Create Account to complete your
        registration.
      </Text>
      <Glass style={{ gap: 4, padding: 14 }}>
        <Text style={{ color: UI.text, fontSize: 15, fontWeight: '700', marginBottom: 4 }}>Review Your Information</Text>
        {reviewRows.map((row) => (
          <View key={row.key} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: COLORS.borderGlass }}>
            <View style={{ flex: 1 }}>
              <Text style={{ color: UI.muted, fontSize: 11.5, fontWeight: '700' }}>{row.label}</Text>
              {editing === row.key ? (
                <TextInput
                  style={{ color: UI.text, fontSize: 13.5, paddingVertical: 2, outlineStyle: 'none', borderBottomWidth: 1, borderBottomColor: UI.cyan } as never}
                  value={row.value}
                  onChangeText={row.set}
                  placeholder={row.label}
                  placeholderTextColor={UI.muted}
                  onSubmitEditing={() => setEditing(null)} accessibilityLabel={row.label} />
              ) : (
                <Text style={{ color: UI.text, fontSize: 13.5, marginTop: 1, flexShrink: 1 }}>{orDash(row.display ?? row.value)}</Text>
              )}
            </View>
            <Pressable
              onPress={() => (row.goStep ? setStep(row.goStep) : setEditing(editing === row.key ? null : row.key))}
              accessibilityLabel={row.goStep ? `Edit ${row.label} in Academic Information` : `Edit ${row.label}`}
              hitSlop={13}
              accessibilityRole="button"
              style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
            >
              <Ionicons name="pencil-outline" size={16} color={UI.cyan} />
            </Pressable>
          </View>
        ))}
      </Glass>
      <Glass style={{ padding: 14, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: UI.muted, fontSize: 11.5, fontWeight: '700', flex: 1 }}>Your Selected Role</Text>
          <Pressable onPress={() => setStep(3)} accessibilityLabel="Edit role" hitSlop={13} accessibilityRole="button">
            <Ionicons name="pencil-outline" size={16} color={UI.cyan} />
          </Pressable>
        </View>
        <Text style={{ color: UI.text, fontSize: 13.5, fontWeight: '700' }}>{role ?? 'Not selected'}</Text>
        <Text style={{ color: UI.muted, fontSize: 11.5, lineHeight: 16 }}>{roleDesc}</Text>
      </Glass>
      <Glass style={{ padding: 14, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: UI.muted, fontSize: 11.5, fontWeight: '700', flex: 1 }}>Academic Information</Text>
          <Pressable onPress={() => setStep(2)} accessibilityLabel="Edit academic information" hitSlop={13} accessibilityRole="button">
            <Ionicons name="pencil-outline" size={16} color={UI.cyan} />
          </Pressable>
        </View>
        <Text style={{ color: UI.text, fontSize: 12.5, flexShrink: 1 }}>
          Country: {orDash(selectedCountry ? `${selectedCountry.nameEn} — ${selectedCountry.nameAr}` : country)}
        </Text>
        <Text style={{ color: UI.text, fontSize: 12.5, flexShrink: 1 }}>College: {orDash(institution)}</Text>
        <Text style={{ color: UI.text, fontSize: 12.5 }}>
          Level: {orDash(level)}   |   Department: {orDash(department)}
        </Text>
        <Text style={{ color: UI.text, fontSize: 12.5 }}>
          Student ID: {orDash(studentId)}   |   Graduation Year: {orDash(graduationYear)}
        </Text>
      </Glass>
      {errors.length > 0 ? <Text style={{ color: UI.bad, fontSize: 13, fontWeight: '700', textAlign: 'center' }}>{errors[0]}</Text> : null}
      {outcome?.kind === 'check-email' ? (
        <Glass style={{ padding: 14, gap: 8 }}>
          <Text style={{ color: UI.cyan, fontSize: 13, fontWeight: '800' }}>Account created - one step left</Text>
          <Text style={{ color: UI.text, fontSize: 12.5, lineHeight: 18 }}>
            {`A confirmation link is on its way to ${outcome.email}. Open it, then sign in on the Welcome Back screen. Until you do, this device keeps your progress and nothing syncs.`}
          </Text>
          <CTA label="Go to Sign In" trailing="arrow-forward" onPress={() => navigation?.navigate('SignIn')} />
          <CTA
            ghost
            label={resendBusy ? 'Sending...' : 'Resend confirmation email'}
            onPress={handleResend}
            disabled={resendBusy}
          />
          {resendNote ? <Text style={{ color: UI.muted, fontSize: 11.5, lineHeight: 16 }}>{resendNote}</Text> : null}
        </Glass>
      ) : null}
      {outcome?.kind === 'error' ? (
        <Glass style={{ padding: 14, gap: 8 }}>
          <Text style={{ color: UI.bad, fontSize: 13, fontWeight: '800' }}>No account was created</Text>
          <Text style={{ color: UI.text, fontSize: 12.5, lineHeight: 18 }}>{outcome.message}</Text>
          <CTA ghost label="Continue on this device only" onPress={continueOnDeviceOnly} />
          <Text style={{ color: UI.muted, fontSize: 11, lineHeight: 16 }}>
            On this device only: your progress stays here, no instructor can read it, and it does not follow you to
            another browser.
          </Text>
        </Glass>
      ) : null}
      {navRow(() => setStep(3), () => void handleCreate(), busy ? 'Creating...' : created ? 'Created ✓' : 'Create Account')}
      <Text style={{ color: UI.muted, fontSize: 11, textAlign: 'center' }}>
        Creates your NurseVerse account. Your password (8+ characters) also unlocks this device; only a hash of it is stored here.
      </Text>
    </>
  );

  const titles = ['Join Our Nursing Community', 'Academic Information', 'Choose Your Role', 'Final Review'];
  return (
    <Screen>
      <ScrollView
        contentContainerStyle={{ padding: pagePadding, paddingBottom: 32, alignItems: 'center' }}
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1 }}
      >
        <View style={{ width: '100%', maxWidth: contentMaxWidth, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Logo h={46} />
          <Text style={{ color: UI.text, fontSize: 15, fontWeight: '700', flex: 1 }} numberOfLines={2}>
            {titles[step - 1]}
          </Text>
        </View>
        <Stepper active={step - 1} compact={compact} />
        {step === 1 ? step1 : step === 2 ? step2 : step === 3 ? step3 : step4}
        {footer}
        </View>
      </ScrollView>
    </Screen>
  );
}
