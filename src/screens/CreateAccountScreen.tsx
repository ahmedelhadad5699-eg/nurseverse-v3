import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AuthNavigation } from '../navigation/authRoutes';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import AuthHeader from '../components/AuthHeader';
import AuthStepper from '../components/AuthStepper';
import Card from '../components/Card';
import Chip from '../components/Chip';
import {
  ROLES,
  useProfileOptional,
  validateStep1,
  validateStep3,
  type AcademicInfo,
  type RoleId,
} from '../state/ProfileContext';

interface CreateAccountScreenProps {
  navigation?: AuthNavigation;
}

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const ROLE_ICONS: Record<string, IconName> = {
  'Nursing Student': 'school-outline',
  Nurse: 'medkit-outline',
  'Teaching Assistant': 'easel-outline',
  'College Lecturer': 'briefcase-outline',
  Other: 'ellipse-outline',
};

const STEPS = [
  { label: 'Personal Info' },
  { label: 'Academic Info' },
  { label: 'Role' },
  { label: 'Complete' },
];

const ACADEMIC_LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year', 'Internship Year', 'Graduate'];
const DEPARTMENTS = [
  'Nursing',
  'Midwifery',
  'Pediatric Nursing',
  'Psychiatric Nursing',
  'Community Health Nursing',
  'Critical Care Nursing',
  'Other',
];
const GENDERS = ['Female', 'Male', 'Prefer not to say'];

function graduationYears(): string[] {
  const current = new Date().getFullYear();
  return Array.from({ length: 7 }, (_, i) => String(current + i));
}

function orDash(value: string | undefined): string {
  return value && value.trim().length > 0 ? value : 'Not provided';
}

/**
 * Create Account — the reference 4-step flow in ONE screen:
 * 1 Create Your Account · 2 Academic Information · 3 Choose Your Role
 * 4 Final Review & Create Account.
 *
 * Every reference section is present, in reference order, per step
 * (see the step render functions). Named differences vs the
 * reference images:
 * - Step 1 in the reference also shows University / Institution and
 *   Student ID fields; this build keeps them in step 2 (Academic
 *   Information), as the task specifies, and adds the optional
 *   Phone / Date of Birth / Gender / Country fields here instead,
 *   because the Final Review reference lists them.
 * - "Password" is a local PIN (4+ characters, stored only on this
 *   device, never sent anywhere). It is labelled as such everywhere.
 * - The reference's Google / Facebook sign-up rows are shown
 *   disabled with an "Unavailable" badge: social sign-up needs a
 *   server and does not exist in this local-only app.
 * - "Upload Academic Document" is shown as a row with an honest
 *   note: file upload needs a server and is not available locally.
 *   It never pretends to upload.
 * - The reference step-1 stepper shows 3 labels; this build uses
 *   the 4-label stepper (Personal Info / Academic Info / Role /
 *   Complete) on every step, matching the Final Review reference.
 */
export default function CreateAccountScreen({ navigation }: CreateAccountScreenProps) {
  const { profile, createProfile } = useProfileOptional();
  const [step, setStep] = useState(1);

  // Step 1 — personal info.
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);

  // Step 2 — academic info (all optional, free text where it matters).
  const [institution, setInstitution] = useState('');
  const [level, setLevel] = useState('');
  const [department, setDepartment] = useState('');
  const [studentId, setStudentId] = useState('');
  const [graduationYear, setGraduationYear] = useState('');

  // Step 3 — role.
  const [role, setRole] = useState<RoleId | null>(null);

  const [errors, setErrors] = useState<string[]>([]);
  const [created, setCreated] = useState(false);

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

  const handleCreate = () => {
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
    createProfile({
      name,
      email: email || undefined,
      phone: phone || undefined,
      dateOfBirth: dateOfBirth || undefined,
      gender: gender || undefined,
      country: country || undefined,
      role,
      academic,
      localPin: pin,
    });
    setCreated(true);
    navigation?.navigate('Main');
  };

  const reviewRows: { label: string; value: string; editStep: number; icon: IconName }[] = [
    { label: 'Full Name', value: orDash(name), editStep: 1, icon: 'person-outline' },
    { label: 'Email Address', value: orDash(email), editStep: 1, icon: 'mail-outline' },
    { label: 'Phone Number', value: orDash(phone), editStep: 1, icon: 'call-outline' },
    { label: 'Date of Birth', value: orDash(dateOfBirth), editStep: 1, icon: 'calendar-outline' },
    { label: 'Gender', value: orDash(gender), editStep: 1, icon: 'male-female-outline' },
    { label: 'Country', value: orDash(country), editStep: 1, icon: 'location-outline' },
    { label: 'University / College', value: orDash(institution), editStep: 2, icon: 'library-outline' },
  ];

  return (
    <ScrollView
      style={sharedStyles.screenContainer}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <AuthHeader compact />

      {profile ? (
        <Card style={styles.replaceNote}>
          <Text style={styles.replaceNoteText}>
            A local profile ({profile.name}) already exists on this device. Creating a new one
            replaces it — your learning progress stays, but the old profile details are gone.
          </Text>
        </Card>
      ) : null}

      {step === 1 ? (
        <>
          <Text style={styles.heroTitle}>
            Join Our{'\n'}
            <Text style={styles.heroTitleCyan}>Nursing Community</Text>
          </Text>
          <Text style={styles.heroSub}>Learn. Grow. Make a Difference.</Text>
          <Text style={styles.heroDesc}>
            Create your account and start your journey towards a better nursing future.
          </Text>

          <AuthStepper steps={STEPS} current={0} />

          <Text style={styles.stepTitle}>
            Create Your <Text style={styles.stepTitleCyan}>Account</Text>
          </Text>
          <Text style={styles.stepSub}>Fill in your details to get started.</Text>

          <Text style={styles.label}>Full Name *</Text>
          <TextInput
            style={sharedStyles.input}
            value={name}
            onChangeText={setName}
            placeholder="Full Name"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={sharedStyles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email Address (optional)"
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={sharedStyles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Phone Number (optional)"
            placeholderTextColor={COLORS.mutedDark}
            keyboardType="phone-pad"
            returnKeyType="next"
          />

          <Text style={styles.label}>Date of Birth</Text>
          <TextInput
            style={sharedStyles.input}
            value={dateOfBirth}
            onChangeText={setDateOfBirth}
            placeholder="DD / MM / YYYY (optional)"
            placeholderTextColor={COLORS.mutedDark}
            returnKeyType="next"
          />

          <Text style={styles.label}>Gender</Text>
          <View style={styles.chips}>
            {GENDERS.map((g) => (
              <Chip key={g} label={g} selected={gender === g} onPress={() => setGender(g)} />
            ))}
          </View>

          <Text style={styles.label}>Country</Text>
          <TextInput
            style={sharedStyles.input}
            value={country}
            onChangeText={setCountry}
            placeholder="Country (optional)"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <Text style={styles.label}>Local PIN *</Text>
          <View style={styles.pinRow}>
            <TextInput
              style={[sharedStyles.input, styles.pinInput]}
              value={pin}
              onChangeText={setPin}
              placeholder="Local PIN — 4+ characters"
              placeholderTextColor={COLORS.mutedDark}
              secureTextEntry={!showPin}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />
            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPin((prev) => !prev)}
              accessibilityLabel={showPin ? 'Hide PIN' : 'Show PIN'}
            >
              <Text style={styles.eyeText}>{showPin ? 'Hide' : 'Show'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Confirm PIN *</Text>
          <TextInput
            style={sharedStyles.input}
            value={confirmPin}
            onChangeText={setConfirmPin}
            placeholder="Confirm PIN"
            placeholderTextColor={COLORS.mutedDark}
            secureTextEntry={!showPin}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            onSubmitEditing={goNextFromStep1}
          />

          <Card style={styles.pinNote}>
            <Text style={styles.pinNoteText}>
              This PIN is stored only on this device and never sent anywhere. It is a simple
              local lock, not a real account password — anyone with your unlocked phone can open
              the app.
            </Text>
            <Text style={styles.pinNoteAr}>
              الرقم السري محفوظ على جهازك فقط ولا يُرسل لأي مكان — وهو قفل محلي بسيط وليس كلمة مرور
              حساب حقيقي.
            </Text>
          </Card>

          {errors.length > 0 ? (
            <Card style={styles.errorCard}>
              {errors.map((error) => (
                <Text key={error} style={styles.errorText}>
                  • {error}
                </Text>
              ))}
            </Card>
          ) : null}

          <TouchableOpacity
            style={[sharedStyles.primaryButton, styles.nextButton]}
            onPress={goNextFromStep1}
          >
            <Text style={sharedStyles.primaryButtonText}>Next →</Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={sharedStyles.divider} />
            <Text style={styles.orText}>OR</Text>
            <View style={sharedStyles.divider} />
          </View>
          <TouchableOpacity style={[styles.socialButton, styles.socialDisabled]} disabled>
            <Text style={styles.socialText}>Sign up with Google</Text>
            <Text style={styles.unavailableBadge}>Unavailable</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.socialButton, styles.socialDisabled]} disabled>
            <Text style={styles.socialText}>Sign up with Facebook</Text>
            <Text style={styles.unavailableBadge}>Unavailable</Text>
          </TouchableOpacity>
          <Text style={styles.socialNote}>
            Social sign-up needs a server account — this app is local-only, so it is not available.
          </Text>

          <View style={styles.createRow}>
            <Text style={styles.createText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation?.navigate('SignIn')}>
              <Text style={styles.createLink}>Sign In →</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {step === 2 ? (
        <>
          <Text style={styles.stepTitle}>
            Academic{'\n'}
            <Text style={styles.stepTitleCyan}>Information</Text>
          </Text>
          <Text style={styles.stepSub}>
            Tell us about your academic background so we can provide you with the most relevant
            learning content and features.
          </Text>

          <AuthStepper steps={STEPS} current={1} />

          <Text style={styles.label}>University / College</Text>
          <TextInput
            style={sharedStyles.input}
            value={institution}
            onChangeText={setInstitution}
            placeholder="Select your university or college"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="words"
            returnKeyType="next"
          />

          <Text style={styles.label}>Academic Level</Text>
          <View style={styles.chips}>
            {ACADEMIC_LEVELS.map((item) => (
              <Chip
                key={item}
                label={item}
                selected={level === item}
                onPress={() => setLevel(item)}
              />
            ))}
          </View>

          <Text style={styles.label}>Department</Text>
          <View style={styles.chips}>
            {DEPARTMENTS.map((item) => (
              <Chip
                key={item}
                label={item}
                selected={department === item}
                onPress={() => setDepartment(item)}
              />
            ))}
          </View>

          <Text style={styles.label}>Student ID / Academic Number</Text>
          <TextInput
            style={sharedStyles.input}
            value={studentId}
            onChangeText={setStudentId}
            placeholder="Enter your student ID or academic number"
            placeholderTextColor={COLORS.mutedDark}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          <Text style={styles.label}>Graduation Year</Text>
          <View style={styles.chips}>
            {graduationYears().map((year) => (
              <Chip
                key={year}
                label={year}
                selected={graduationYear === year}
                onPress={() => setGraduationYear(year)}
              />
            ))}
          </View>

          <Text style={styles.label}>Upload Academic Document (Optional)</Text>
          <Card style={styles.uploadCard}>
            <View style={styles.uploadRow}>
              <View style={styles.uploadText}>
                <Text style={styles.uploadTitle}>Upload your student ID or enrollment document</Text>
                <Text style={styles.uploadSub}>PDF / JPG / PNG</Text>
                <Text style={styles.uploadNote}>
                  Not available in this local-only version — file upload needs a server. Your
                  academic details above are enough.
                </Text>
              </View>
              <Text style={styles.unavailableBadge}>Unavailable</Text>
            </View>
          </Card>

          <Text style={styles.optionalNote}>
            Everything on this step is optional — tap Next to skip it.
          </Text>

          <View style={styles.navRow}>
            <TouchableOpacity
              style={[sharedStyles.outlineButton, styles.navButton]}
              onPress={() => setStep(1)}
            >
              <Text style={sharedStyles.outlineButtonText}>← Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.navButton]}
              onPress={() => setStep(3)}
            >
              <Text style={sharedStyles.primaryButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {step === 3 ? (
        <>
          <Text style={styles.stepTitle}>
            Choose Your{'\n'}
            <Text style={styles.stepTitleCyan}>Role</Text>
          </Text>
          <Text style={styles.stepSub}>
            Tell us how you&apos;ll use NurseVerse so we can provide you with the best experience.
          </Text>

          <AuthStepper steps={STEPS} current={2} />

          {ROLES.map((option) => {
            const selected = role === option.id;
            return (
              <Card
                key={option.id}
                style={[styles.roleCard, selected ? styles.roleCardSelected : null]}
                onPress={() => {
                  setRole(option.id);
                  setErrors([]);
                }}
              >
                <View style={styles.roleRow}>
                  <View style={styles.roleIcon}>
                    <Ionicons
                      name={ROLE_ICONS[option.id] ?? 'ellipse-outline'}
                      size={22}
                      color={COLORS.cyan}
                    />
                  </View>
                  <View style={styles.roleText}>
                    <Text style={styles.roleTitle}>{option.title}</Text>
                    <Text style={styles.roleDesc}>{option.description}</Text>
                    <Text style={styles.roleDescAr}>{option.descriptionAr}</Text>
                  </View>
                  <View style={[styles.radio, selected ? styles.radioSelected : null]}>
                    {selected ? <View style={styles.radioDot} /> : null}
                  </View>
                </View>
              </Card>
            );
          })}

          {errors.length > 0 ? (
            <Card style={styles.errorCard}>
              {errors.map((error) => (
                <Text key={error} style={styles.errorText}>
                  • {error}
                </Text>
              ))}
            </Card>
          ) : null}

          <View style={styles.navRow}>
            <TouchableOpacity
              style={[sharedStyles.outlineButton, styles.navButton]}
              onPress={() => setStep(2)}
            >
              <Text style={sharedStyles.outlineButtonText}>← Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.navButton]}
              onPress={goNextFromStep3}
            >
              <Text style={sharedStyles.primaryButtonText}>Next →</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {step === 4 ? (
        <>
          <View style={styles.reviewHero}>
            <Image
              source={require('../../assets/hero-account.png')}
              style={styles.reviewHeroArt}
              resizeMode="contain"
              accessibilityIgnoresInvertColors
            />
            <Text style={styles.stepTitle}>
              Final Review &{'\n'}
              <Text style={styles.stepTitleCyan}>Create Account</Text>
            </Text>
            <Text style={styles.stepSub}>
              Please review your information carefully. If everything is correct, click Create
              Account to complete your registration.
            </Text>
          </View>

          <AuthStepper steps={STEPS} current={3} />

          <Card style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <View style={styles.reviewIconCircle}>
                <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.cyan} />
              </View>
              <View style={styles.reviewLineText}>
                <Text style={styles.reviewTitle}>Review Your Information</Text>
                <Text style={styles.reviewSub}>
                  Please ensure all your details are correct before creating your account.
                </Text>
              </View>
            </View>
            {reviewRows.map((row) => (
              <View key={row.label} style={styles.reviewLine}>
                <View style={styles.reviewIconCircle}>
                  <Ionicons name={row.icon} size={20} color={COLORS.cyan} />
                </View>
                <View style={styles.reviewLineText}>
                  <Text style={styles.reviewLabel}>{row.label}</Text>
                  <Text style={styles.reviewValue}>{row.value}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => setStep(row.editStep)}
                  accessibilityLabel={`Edit ${row.label}`}
                >
                  <Ionicons name="create-outline" size={17} color={COLORS.cyan} />
                </TouchableOpacity>
              </View>
            ))}
            <View style={styles.reviewLine}>
              <View style={styles.reviewIconCircle}>
                <Ionicons name="lock-closed-outline" size={20} color={COLORS.cyan} />
              </View>
              <View style={styles.reviewLineText}>
                <Text style={styles.reviewLabel}>Local PIN</Text>
                <Text style={styles.reviewValue}>Set — stored only on this device</Text>
              </View>
              <TouchableOpacity onPress={() => setStep(1)} accessibilityLabel="Edit local PIN">
                <Ionicons name="create-outline" size={17} color={COLORS.cyan} />
              </TouchableOpacity>
            </View>
          </Card>

          <Card style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <View style={styles.reviewIconCircle}>
                <Ionicons name="school-outline" size={20} color={COLORS.cyan} />
              </View>
              <Text style={styles.reviewTitle}>Your Selected Role</Text>
            </View>
            <View style={styles.reviewLine}>
              <View style={styles.reviewLineText}>
                <Text style={styles.reviewValue}>{role ?? 'Not selected'}</Text>
                <Text style={styles.reviewSub}>
                  {role ? ROLES.find((r) => r.id === role)?.description : ''}
                </Text>
              </View>
              <TouchableOpacity onPress={() => setStep(3)} accessibilityLabel="Edit role">
                <Ionicons name="create-outline" size={17} color={COLORS.cyan} />
              </TouchableOpacity>
            </View>
          </Card>

          <Card style={styles.reviewCard}>
            <View style={styles.reviewHeaderRow}>
              <View style={styles.reviewIconCircle}>
                <Ionicons name="clipboard-outline" size={20} color={COLORS.cyan} />
              </View>
              <Text style={styles.reviewTitle}>Academic Information</Text>
            </View>
            <Text style={styles.reviewValue}>
              Level: {orDash(level)} {'  |  '} Department: {orDash(department)}
            </Text>
            <Text style={styles.reviewValue}>
              Student ID: {orDash(studentId)} {'  |  '} Graduation Year: {orDash(graduationYear)}
            </Text>
            <TouchableOpacity
              style={styles.editRowRight}
              onPress={() => setStep(2)}
              accessibilityLabel="Edit academic information"
            >
              <Ionicons name="create-outline" size={14} color={COLORS.cyan} />
              <Text style={styles.editPencilRight}> Edit</Text>
            </TouchableOpacity>
          </Card>

          <Card style={styles.pinNote}>
            <Text style={styles.pinNoteText}>
              This profile is saved only on this device. No account is created on any server and
              nothing is uploaded.
            </Text>
          </Card>

          <View style={styles.navRow}>
            <TouchableOpacity
              style={[sharedStyles.outlineButton, styles.navButton]}
              onPress={() => setStep(3)}
            >
              <Text style={sharedStyles.outlineButtonText}>← Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.navButton]}
              onPress={handleCreate}
            >
              <Text style={sharedStyles.primaryButtonText}>
                {created ? 'Created ✓' : 'Create Account'}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      <Text style={styles.footer}>— ∿ —{'\n'}BETTER NURSES • HEALTHIER TOMORROWS</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  replaceNote: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
    marginBottom: SPACING.md,
  },
  replaceNoteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  heroTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
  },
  heroTitleCyan: {
    color: COLORS.cyan,
  },
  heroSub: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  heroDesc: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  reviewHero: {
    minHeight: 190,
    justifyContent: 'center',
    marginTop: SPACING.sm,
  },
  reviewHeroArt: {
    position: 'absolute',
    right: -SPACING.lg,
    top: -20,
    width: 220,
    height: 220,
    opacity: 0.9,
  },
  stepTitle: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 38,
    marginTop: SPACING.sm,
  },
  stepTitleCyan: {
    color: COLORS.cyan,
  },
  stepSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
    marginTop: SPACING.sm,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  pinRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pinInput: {
    flex: 1,
  },
  eyeButton: {
    marginLeft: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
  },
  eyeText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  pinNote: {
    marginTop: SPACING.lg,
    borderColor: COLORS.borderSoft,
    backgroundColor: COLORS.surface2,
  },
  pinNoteText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  pinNoteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
    textAlign: 'right',
  },
  errorCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.danger,
    backgroundColor: COLORS.dangerDim,
  },
  errorText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  nextButton: {
    marginTop: SPACING.lg,
    paddingVertical: 16,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING.lg,
    gap: SPACING.sm,
  },
  orText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  socialDisabled: {
    opacity: 0.6,
  },
  socialText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '600',
  },
  unavailableBadge: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    backgroundColor: COLORS.warningDim,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  socialNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  createRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  createText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
  },
  createLink: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  uploadCard: {
    marginTop: SPACING.xs,
  },
  uploadRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  uploadText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  uploadTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  uploadSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  uploadNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.sm,
  },
  optionalNote: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: SPACING.lg,
    textAlign: 'center',
  },
  navRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  navButton: {
    flex: 1,
  },
  roleCard: {
    marginTop: SPACING.md,
  },
  roleCardSelected: {
    borderColor: COLORS.cyan,
    borderWidth: 2,
    backgroundColor: COLORS.surface2,
  },
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  roleIconText: {
    color: COLORS.cyan,
    fontSize: 24,
  },
  roleText: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  roleTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  roleDesc: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 2,
  },
  roleDescAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 19,
    marginTop: 2,
    textAlign: 'right',
  },
  radio: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: COLORS.cyan,
  },
  radioDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.cyan,
  },
  reviewCard: {
    marginTop: SPACING.md,
    borderColor: COLORS.cyan,
    shadowColor: COLORS.cyan,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 4,
  },
  reviewHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    backgroundColor: COLORS.cyanDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  reviewIcon: {
    fontSize: 20,
  },
  reviewTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  reviewSub: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
    marginBottom: SPACING.sm,
  },
  reviewLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  reviewLineText: {
    flex: 1,
    marginRight: SPACING.md,
  },
  reviewLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  reviewValue: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    marginTop: 2,
    lineHeight: 21,
  },
  editPencil: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '700',
  },
  editRowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: SPACING.sm,
  },
  editPencilRight: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    textAlign: 'right',
  },
  footer: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: SPACING.xl,
    lineHeight: 22,
  },
});
