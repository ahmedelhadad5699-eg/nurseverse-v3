import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AuthNavigation } from '../navigation/authRoutes';
import DesignCanvas, { Box, DInput, DText, Hit, useDesign, BrandLogo } from '../components/DesignCanvas';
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

/**
 * Create Account, 4 steps laid out 1:1 on the owner's design images
 * (design_05, 15, 22, 02; 738 x 1600). Logo, heart-globe, icons, cards
 * and buttons are the owner's artwork; text, inputs and states are live.
 * UI coordinates were measured on a 0.986-scaled view, hence coordScale.
 *
 * LOCAL-ONLY TRUTH (named differences vs the design):
 * - "Password" is a local PIN (4+ characters), stored only on this device.
 * - Google / Facebook rows show "Unavailable" when tapped (needs a server).
 * - "Upload Academic Document" says it is unavailable offline when tapped.
 * - Phone / Date of Birth / Gender / Country are optional and edited from
 *   the pencil on the final review rows (the design has no input step for them).
 * - Step 1's button is labelled "Create Account" in the design; it moves to
 *   step 2. The profile is created on the final review step.
 */
const CYAN = '#18E4F4';
const CS = 1.0139;
const MUTED = '#B7CBE6';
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

function graduationYears(): string[] {
  const current = new Date().getFullYear();
  return Array.from({ length: 7 }, (_, i) => String(current + i));
}
const orDash = (v: string | undefined) => (v && v.trim().length > 0 ? v : 'Not provided');

const bgs = {
  1: require('../../assets/design/bg-create1.jpg'),
  2: require('../../assets/design/bg-create2.jpg'),
  3: require('../../assets/design/bg-create3.jpg'),
  4: require('../../assets/design/bg-create4.jpg'),
} as const;

function Footer({ y, x, w = 728, text = 'BETTER NURSES  •  HEALTHIER TOMORROWS', size = 12.5, ls = 1.6 }: { y: number; x?: number; w?: number; text?: string; size?: number; ls?: number }) {
  return (
    <DText x={x ?? 0} y={y} w={w} size={size} color={CYAN} weight="600" align="center" ls={ls}>
      {text}
    </DText>
  );
}

function StepLabels({ y, xs, labels, active, colors }: { y: number; xs: number[]; labels: string[]; active: number; colors?: string[] }) {
  return (
    <>
      {labels.map((l, i) => (
        <DText key={l} x={xs[i] - 80} y={y} w={160} size={14.5} weight={i === active ? '600' : '400'} color={colors ? colors[i] : i === active ? CYAN : '#EAF4FF'} align="center">
          {l}
        </DText>
      ))}
    </>
  );
}

function NavButtons({ y, onBack, onNext, nextLabel, backX = 130, nextX = 510, nextLabelX }: { y: number; onBack: () => void; onNext: () => void; nextLabel: string; backX?: number; nextX?: number; nextLabelX?: number }) {
  return (
    <>
      <DText x={backX} y={y - 14} size={20} weight="500">Back</DText>
      <DText x={nextLabelX ?? nextX} y={y - 14} size={20} weight="600" color="#F2FEFF">{nextLabel}</DText>
      <Hit x={50} y={y - 34} w={225} h={68} onPress={onBack} label="Back" />
      <Hit x={405} y={y - 34} w={275} h={68} onPress={onNext} label={nextLabel} />
    </>
  );
}

function Dropdown({ x, y, w, options, onPick, onClose }: { x: number; y: number; w: number; options: string[]; onPick: (v: string) => void; onClose: () => void }) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w}>
      <View
        style={{
          backgroundColor: '#071B33',
          borderColor: 'rgba(24,228,244,0.6)',
          borderWidth: 1,
          borderRadius: u(18),
          paddingVertical: u(6),
          maxHeight: u(420),
        }}
      >
        <ScrollView nestedScrollEnabled>
          {options.map((o) => (
            <TouchableOpacity key={o} onPress={() => { onPick(o); onClose(); }} style={{ paddingVertical: u(13), paddingHorizontal: u(22) }}>
              <Text style={{ color: '#EAF4FF', fontSize: u(19) }}>{o}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </Box>
  );
}

export default function CreateAccountScreen({ navigation }: CreateAccountScreenProps) {
  const { createProfile } = useProfileOptional();
  const [step, setStep] = useState(1);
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
  const [notice, setNotice] = useState<string | null>(null);
  const [open, setOpen] = useState<null | 'level' | 'department' | 'year'>(null);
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
  const unavailable = (what: string) => setNotice(`${what} is not available yet.`);
  useEffect(() => { setNotice(null); }, [step]);

  // ---------- Step 1 ----------
  const step1 = (
    <DesignCanvas bg={bgs[1]} designW={738} designH={1600} coordScale={CS}>
      <BrandLogo x={52} y={30} h={150} />
      <DText x={58} y={198} size={34} weight="500">Join Our</DText>
      <DText x={58} y={236} size={34} weight="600" color={CYAN}>Nursing Community</DText>
      <DText x={58} y={289} size={17.5} color="#EAF4FF">Learn. Grow. Make a Difference.</DText>
      <DText x={58} y={355} w={240} size={15.5} lh={20.5} color="#EAF4FF">
        Create your account and start your journey towards a better nursing future.
      </DText>
      <StepLabels y={536} xs={[160, 363, 567]} labels={['Personal Info', 'Academic Info', 'Create Account']} active={0} colors={['#FFFFFF', CYAN, '#6FA0D8']} />
      <DText x={82} y={576} size={36} weight="700">
        Create Your <Text style={{ color: CYAN }}>Account</Text>
      </DText>
      {errors.length > 0 ? (
        <DText x={82} y={628} w={560} size={17} weight="600" color="#FF8A8A" lh={21}>{errors[0]}</DText>
      ) : (
        <DText x={82} y={628} size={21} color={MUTED}>Fill in your details to get started.</DText>
      )}
      <DInput x={168} y={694} w={400} h={26} size={18} value={name} onChangeText={(v) => { setName(v); setErrors([]); }} placeholder="Full Name" autoCapitalize="words" />
      <DInput x={168} y={771} w={400} h={26} size={18} value={email} onChangeText={(v) => { setEmail(v); setErrors([]); }} placeholder="Email Address" keyboardType="email-address" />
      <DInput x={168} y={848} w={400} h={26} size={18} value={institution} onChangeText={setInstitution} placeholder="University / Institution" autoCapitalize="words" />
      <DInput x={168} y={925} w={400} h={26} size={18} value={studentId} onChangeText={setStudentId} placeholder="Student / Staff ID" />
      <DInput x={168} y={1002} w={400} h={26} size={18} value={pin} onChangeText={(v) => { setPin(v); setErrors([]); }} placeholder="Password" secure={!showPin} />
      <DInput x={168} y={1079} w={400} h={26} size={18} value={confirmPin} onChangeText={(v) => { setConfirmPin(v); setErrors([]); }} placeholder="Confirm Password" secure={!showPin} onSubmitEditing={goNextFromStep1} />
      <Hit x={595} y={990} w={50} h={50} onPress={() => setShowPin((p) => !p)} label={showPin ? 'Hide password' : 'Show password'} />
      <Hit x={595} y={1067} w={50} h={50} onPress={() => setShowPin((p) => !p)} label={showPin ? 'Hide confirm password' : 'Show confirm password'} />
      <DText x={82} y={1163} w={567} size={20} weight="600" color="#F2FEFF" align="center">Create Account  →</DText>
      <Hit x={82} y={1145} w={567} h={66} onPress={goNextFromStep1} label="Create Account" />
      <DText x={300} y={1231} w={130} size={15} weight="500" align="center">OR</DText>
      <DText x={169} y={1286} size={18.5}>Sign up with Google</DText>
      <DText x={169} y={1356} size={18.5}>Sign up with Facebook</DText>
      <DText x={470} y={1358} w={160} size={14} weight="700" color="#FFC857" align="right">Coming soon</DText>
      <Hit x={82} y={1270} w={567} h={56} onPress={() => unavailable('Google sign-up')} label="Sign up with Google" />
      <Hit x={82} y={1340} w={567} h={56} onPress={() => unavailable('Facebook sign-up')} label="Sign up with Facebook" />
      {notice ? <DText x={82} y={1472} w={567} size={14} weight="600" color="#FFC857" align="center" lh={18}>{notice}</DText> : null}
      <DText x={205} y={1430} size={17.5} color="#EAF4FF">Already have an account?</DText>
      <DText x={424} y={1429} size={18} weight="600" color={CYAN}>Sign In  →</DText>
      <Hit x={200} y={1418} w={320} h={44} onPress={() => navigation?.navigate('SignIn')} label="Sign In" />
      <Footer x={190} w={348} y={1508} text="LEARN   •   CARE   •   LEAD" size={13} ls={3} />
    </DesignCanvas>
  );

  // ---------- Step 2 ----------
  const rowText = (title: string, sub: string, value: string, ty: number, sy: number) => (
    <>
      <DText x={182} y={ty - 12} size={19.5} weight="700">{title}</DText>
      <DText x={182} y={sy - 11} w={400} size={16.5} color={value ? '#FFFFFF' : MUTED}>{value || sub}</DText>
    </>
  );
  const step2 = (
    <DesignCanvas bg={bgs[2]} designW={738} designH={1600} coordScale={CS}>
      <BrandLogo x={52} y={30} h={150} />
      <DText x={58} y={207} size={44} weight="700">Academic</DText>
      <DText x={58} y={250} size={46} weight="700" color={CYAN}>Information</DText>
      <DText x={58} y={320} w={310} size={16.3} lh={23.5} color="#EAF4FF">
        Tell us about your academic background so we can provide you with the most relevant learning content and features.
      </DText>
      <StepLabels y={511} xs={[118, 288, 444, 611]} labels={['Personal Info', 'Academic Info', 'Role', 'Complete']} active={1} />
      {rowText('University / College', 'Select your university or college', institution, 609, 643)}
      {rowText('Academic Level', 'Select your academic level', level, 740, 773)}
      {rowText('Department', 'Select your department', department, 865, 897)}
      <DText x={182} y={969} size={19.5} weight="700">Student ID / Academic Number</DText>
      <DText x={182} y={997} size={16} color={MUTED}>Enter your student ID or academic number</DText>
      <DInput x={196} y={1031} w={440} h={26} size={17} value={studentId} onChangeText={setStudentId} placeholder="" />
      {rowText('Graduation Year', 'Select your graduation year', graduationYear, 1127, 1158)}
      <DText x={182} y={1233} w={350} size={16.5} weight="700">Upload Academic Document (Optional)</DText>
      <DText x={182} y={1262} w={350} size={11.5} color={notice ? '#FFC857' : MUTED}>
        {notice ?? 'Upload your student ID or enrollment document (PDF / JPG / PNG)'}
      </DText>
      <DText x={590} y={1250} size={16.5} weight="700">Upload</DText>
      <Hit x={537} y={1238} w={132} h={50} onPress={() => unavailable('File upload')} label="Upload" />
      {/* University: edit inline */}
      <Hit x={48} y={570} w={634} h={110} onPress={() => setOpen(null)} label="University" />
      <DInput x={182} y={631} w={430} h={26} size={16.5} value={institution} onChangeText={setInstitution} placeholder="Select your university or college" autoCapitalize="words" />
      <Hit x={48} y={703} w={634} h={102} onPress={() => setOpen(open === 'level' ? null : 'level')} label="Academic Level" />
      <Hit x={48} y={824} w={634} h={109} onPress={() => setOpen(open === 'department' ? null : 'department')} label="Department" />
      <Hit x={48} y={1094} w={634} h={101} onPress={() => setOpen(open === 'year' ? null : 'year')} label="Graduation Year" />
      {open === 'level' ? <Dropdown x={182} y={790} w={460} options={LEVELS} onPick={setLevel} onClose={() => setOpen(null)} /> : null}
      {open === 'department' ? <Dropdown x={182} y={915} w={460} options={DEPARTMENTS} onPick={setDepartment} onClose={() => setOpen(null)} /> : null}
      {open === 'year' ? <Dropdown x={182} y={1170} w={460} options={graduationYears()} onPick={setGraduationYear} onClose={() => setOpen(null)} /> : null}
      <NavButtons y={1381} onBack={() => setStep(1)} onNext={() => setStep(3)} nextLabel="Next" />
      <Footer y={1477} x={0} w={738} />
    </DesignCanvas>
  );

  // ---------- Step 3 ----------
  const roleY = [
    { t: 662, d: 697, r: 689 },
    { t: 823, d: 857, r: 850 },
    { t: 984, d: 1018, r: 1014 },
    { t: 1143, d: 1177, r: 1182 },
  ];
  const step3 = (
    <DesignCanvas bg={bgs[3]} designW={738} designH={1600} coordScale={CS}>
      <BrandLogo x={52} y={30} h={150} />
      <DText x={57} y={248} size={38} weight="600">Choose Your</DText>
      <DText x={57} y={292} size={54} weight="700" color={CYAN}>Role</DText>
      <DText x={57} y={359} w={290} size={17} lh={23.5} color="#EAF4FF">
        Tell us how you'll use NurseVerse so we can provide you with the best experience.
      </DText>
      <StepLabels y={560} xs={[120, 296, 450, 609]} labels={['Personal Info', 'Academic Info', 'Role', 'Complete']} active={2} />
      {SHOWN_ROLES.map((r, i) => {
        const p = roleY[i];
        const sel = role === r.id;
        return (
          <React.Fragment key={r.id}>
            <DText x={223} y={p.t - 15} size={21} weight="700">{r.title}</DText>
            <DText x={223} y={p.d - 12} w={310} size={16.2} lh={24} color="#DCEBFA">{r.description}</DText>
            <Box x={617} y={p.r - 19} w={38} h={38} style={{ borderRadius: 999, borderWidth: 2.5, borderColor: sel ? CYAN : '#6C8CC4', alignItems: 'center', justifyContent: 'center' }}>
              {sel ? <View style={{ width: '58%', height: '58%', borderRadius: 999, backgroundColor: CYAN }} /> : null}
            </Box>
            <Hit x={44} y={p.t - 44} w={640} h={i === 3 ? 150 : 142} onPress={() => { setRole(r.id as RoleId); setErrors([]); }} label={r.title} />
          </React.Fragment>
        );
      })}
      {errors.length > 0 ? <DText x={44} y={1285} w={640} size={17} weight="600" color="#FF8A8A" align="center">{errors[0]}</DText> : null}
      <NavButtons y={1357} onBack={() => setStep(2)} onNext={goNextFromStep3} nextLabel="Next" backX={129} nextX={505} />
      <Footer y={1470} />
    </DesignCanvas>
  );

  // ---------- Step 4 ----------
  const reviewRows: { key: string; label: string; value: string; set: (v: string) => void; r1: number }[] = [
    { key: 'name', label: 'Full Name', value: name, set: setName, r1: 650 },
    { key: 'email', label: 'Email Address', value: email, set: setEmail, r1: 721 },
    { key: 'phone', label: 'Phone Number', value: phone, set: setPhone, r1: 795 },
    { key: 'dob', label: 'Date of Birth', value: dateOfBirth, set: setDateOfBirth, r1: 868 },
    { key: 'gender', label: 'Gender', value: gender, set: setGender, r1: 941 },
    { key: 'country', label: 'Country', value: country, set: setCountry, r1: 1014 },
    { key: 'uni', label: 'University / College', value: institution, set: setInstitution, r1: 1088 },
  ];
  const roleDesc = role ? ROLES.find((r) => r.id === role)?.description ?? '' : '';
  const step4 = (
    <DesignCanvas bg={bgs[4]} designW={738} designH={1600} coordScale={CS}>
      <BrandLogo x={52} y={30} h={150} />
      <DText x={52} y={194} size={36} weight="700">Final Review &</DText>
      <DText x={52} y={230} size={44} weight="700" color={CYAN}>Create Account</DText>
      <DText x={52} y={293} w={320} size={16} lh={22} color="#EAF4FF">
        Please review your information carefully. If everything is correct, click Create Account to complete your registration.
      </DText>
      <StepLabels y={461} xs={[117, 285, 442, 612]} labels={['Personal Info', 'Academic Info', 'Role', 'Complete']} active={3} />
      <DText x={179} y={533} size={19.5} weight="700">Review Your Information</DText>
      <DText x={179} y={566} w={310} size={15.5} lh={21} color="#EAF4FF">
        Please ensure all your details are correct before creating your account.
      </DText>
      {reviewRows.map((row) => (
        <React.Fragment key={row.key}>
          <DText x={179} y={row.r1 - 12} size={15.5} weight="700">{row.label}</DText>
          {editing === row.key ? (
            <DInput x={179} y={row.r1 + 12} w={400} h={24} size={15.5} value={row.value} onChangeText={row.set} placeholder={row.label} onSubmitEditing={() => setEditing(null)} />
          ) : (
            <DText x={179} y={row.r1 + 14} w={420} size={15.5} color="#A8C4E4">{orDash(row.value)}</DText>
          )}
          <Hit x={596} y={row.r1 - 16} w={56} h={64} onPress={() => setEditing(editing === row.key ? null : row.key)} label={`Edit ${row.label}`} />
        </React.Fragment>
      ))}
      <DText x={172} y={1186} size={15.5} weight="700">Your Selected Role</DText>
      <DText x={172} y={1212} size={15.5} weight="700">{role ?? 'Not selected'}</DText>
      <DText x={172} y={1240} w={270} size={12.5} lh={17} color="#DCEBFA">{roleDesc}</DText>
      <Hit x={596} y={1195} w={64} h={64} onPress={() => setStep(3)} label="Edit role" />
      <DText x={172} y={1300} size={15.5} weight="700">Academic Information</DText>
      <DText x={172} y={1325} w={470} size={13.5} color="#DCEBFA">
        Level: {orDash(level)}   |   Department: {orDash(department)}
      </DText>
      <DText x={172} y={1345} w={470} size={13.5} color="#DCEBFA">
        Student ID: {orDash(studentId)}   |   Graduation Year: {orDash(graduationYear)}
      </DText>
      <Hit x={596} y={1296} w={64} h={64} onPress={() => setStep(2)} label="Edit academic information" />
      <DText x={140} y={1421} size={19.5} weight="500">Back</DText>
      <DText x={452} y={1421} size={19.5} weight="600" color="#F2FEFF">{created ? 'Created ✓' : 'Create Account'}</DText>
      <Hit x={52} y={1402} w={222} h={60} onPress={() => setStep(3)} label="Back" />
      <Hit x={404} y={1402} w={272} h={60} onPress={handleCreate} label="Create Account" />
      {errors.length > 0 ? <DText x={52} y={1470} w={630} size={14} weight="600" color="#FF8A8A" align="center">{errors[0]}</DText> : null}
      <Footer y={1513} />
      <DText x={52} y={1552} w={630} size={12} color="#8FB0D3" align="center">
        Saved on this device only. Nothing is uploaded. It replaces any profile already here.
      </DText>
    </DesignCanvas>
  );

  return step === 1 ? step1 : step === 2 ? step2 : step === 3 ? step3 : step4;
}
