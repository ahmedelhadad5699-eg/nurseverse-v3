/**
 * NurseVerse V3 — Partners screen (Phase 5 foundations, goals
 * 9/14/11, plus goal 13 live workshops foundation).
 *
 * Honest informational screen for B2B sponsorship, the international
 * jobs board, professional insurance/legal support, and live
 * workshops. Each program section renders only when its feature
 * flag is on (all ship off, and MoreScreen only links here when at
 * least one is on — so while gated there is no visible dead
 * control). Even
 * with a flag on, no sponsor, job or product renders without a
 * verified licensed partner (src/partners/gates.ts) — the registry is
 * empty today, so each open section says so plainly instead of showing
 * invented listings.
 *
 * The expression-of-interest form is stored on this device only and
 * labelled as such; it sends nothing and promises nothing.
 */
import React, { useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import PageShell from '../ui/PageShell';
import Button from '../components/Button';
import { Glass } from '../ui/kit2';
import { COLORS, FONT_SIZE, RADIUS, SPACING, sharedStyles, TOUCH, useResponsive } from '../theme';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import {
  PARTNER_COMMON_RULES,
  PARTNER_PROGRAMS,
  clearExpressionsOfInterest,
  createExpressionOfInterest,
  loadExpressionsOfInterest,
  programGateState,
  renderableLiveWorkshops,
  saveExpressionOfInterest,
  validateExpressionOfInterest,
  type ExpressionOfInterest,
  type ExpressionOfInterestErrors,
  type PartnerProgramId,
} from '../partners';
import { safePublicHttpsUrl } from '../security/urlSafety';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

export default function PartnersScreen({ navigation }: { navigation?: AppNavigation }) {
  // Desktop (>=1024): program/rule/form cards pair up in two columns inside
  // the PageShell column; below desktop gridItem is undefined (unchanged).
  const { isDesktopUp } = useResponsive();
  const gridItem = isDesktopUp
    ? { flexGrow: 1, flexBasis: '47%' as const, minWidth: 0, marginBottom: 0 }
    : undefined;
  const gateStates = PARTNER_PROGRAMS.map((program) => ({
    info: program,
    gate: programGateState(program.id),
  }));
  const enabled = gateStates.filter(({ gate }) => gate.flagOn);

  const [program, setProgram] = useState<PartnerProgramId | ''>(enabled[0]?.info.id ?? '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [targetCountry, setTargetCountry] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [years, setYears] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<ExpressionOfInterestErrors>({});
  const [saved, setSaved] = useState<ExpressionOfInterest[]>([]);
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    let alive = true;
    loadExpressionsOfInterest()
      .then((entries) => {
        if (alive) setSaved(entries);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  async function onSave() {
    const input = {
      program,
      name,
      email,
      countryOfResidence: country,
      targetCountry,
      specialty,
      yearsExperience: years,
      message,
      consentToContact: consent,
    };
    const check = validateExpressionOfInterest(input);
    setErrors(check.errors);
    setJustSaved(false);
    if (!check.valid) return;
    const entry = createExpressionOfInterest(input);
    setSaved(await saveExpressionOfInterest(entry));
    setJustSaved(true);
  }

  async function onClear() {
    await clearExpressionsOfInterest();
    setSaved([]);
    setJustSaved(false);
  }

  return (
    <PageShell
      wide
      title="Partners"
      subtitle="Sponsorship, international jobs, professional insurance & legal support, and live workshops — each opens only with a verified partner."
      navigation={navigation}
      back
    >
      <View style={isDesktopUp ? styles.grid : undefined}>
        {enabled.length === 0 ? (
          <Glass style={[styles.card, gridItem]}>
            <Text style={styles.cardTitle}>Not open yet</Text>
            <Text style={styles.arabic}>غير مفتوح بعد</Text>
            <Text style={styles.body}>
              These programs are not open. Nothing is listed or sold until a licensed partner is
              verified for that program and jurisdiction, and there are no partners, sponsors, jobs
              or products to show today.
            </Text>
            <Text style={styles.arabic}>
              هذه البرامج غير مفتوحة. لا يُعرض أو يُباع شيء حتى يُتحقق من شريك مرخص لذلك البرنامج
              والبلد، ولا يوجد شركاء أو رعاة أو وظائف أو منتجات لعرضهم اليوم.
            </Text>
          </Glass>
        ) : null}

        {enabled.map(({ info, gate }) => (
          <Glass key={info.id} style={[styles.card, gridItem]}>
            <Text style={styles.cardTitle}>{info.titleEn}</Text>
            <Text style={styles.arabic}>{info.titleAr}</Text>
            <Text style={styles.body}>{info.whatEn}</Text>
            <Text style={styles.arabic}>{info.whatAr}</Text>
            <Text style={styles.label}>Who pays</Text>
            <Text style={styles.body}>{info.whoPaysEn}</Text>
            <Text style={styles.arabic}>{info.whoPaysAr}</Text>
            <Text style={styles.label}>The licensed-partner gate</Text>
            <Text style={styles.body}>{info.gateEn}</Text>
            <Text style={styles.arabic}>{info.gateAr}</Text>
            <Text style={styles.status} accessibilityLiveRegion="polite">
              {gate.open
                ? 'Status: open with a verified licensed partner.'
                : 'Status: not open yet — waiting for a verified licensed partner. No listings are shown.'}
            </Text>
            <Text style={styles.arabic}>
              {gate.open
                ? 'الحالة: مفتوح مع شريك مرخص تم التحقق منه.'
                : 'الحالة: غير مفتوح بعد — بانتظار شريك مرخص تم التحقق منه. لا تُعرض أي قوائم.'}
            </Text>
            {info.id === 'live-workshops'
              ? renderableLiveWorkshops().map((workshop) => (
                  <View key={workshop.id} style={styles.workshopRow}>
                    <Text style={styles.label}>{workshop.titleEn}</Text>
                    <Text style={styles.arabic}>{workshop.titleAr}</Text>
                    <Text style={styles.body}>{workshop.summaryEn}</Text>
                    <Text style={styles.arabic}>{workshop.summaryAr}</Text>
                    <Text style={styles.body}>
                      {`${workshop.audienceEn} · ${workshop.deliveryMode} · ${
                        workshop.venueCity ? `${workshop.venueCity}, ` : ''
                      }${workshop.jurisdiction} · ${workshop.startsAt.slice(0, 10)}`}
                    </Text>
                    <Text style={styles.arabic}>{workshop.audienceAr}</Text>
                    <Text style={styles.body}>
                      {workshop.accreditation.status === 'accredited'
                        ? `Accredited by ${workshop.accreditation.accreditingBody} · ${workshop.accreditation.cpdHours} CPD hours`
                        : 'Not accredited — no CPD hours are claimed for this session.'}
                    </Text>
                    {workshop.registrationUrl ? (
                      <Button
                        variant="secondary"
                        size="md"
                        fullWidth
                        label="Register with the partner"
                        accessibilityLabel={`Register with the partner for ${workshop.titleEn}`}
                        onPress={() => {
                          const url = safePublicHttpsUrl(workshop.registrationUrl);
                          if (url) Linking.openURL(url).catch(() => undefined);
                        }}
                      />
                    ) : null}
                  </View>
                ))
              : null}
          </Glass>
        ))}
      </View>

      <View style={isDesktopUp ? styles.grid : undefined}>
        <Glass style={[styles.card, gridItem]}>
          <Text style={styles.cardTitle}>{PARTNER_COMMON_RULES.titleEn}</Text>
          <Text style={styles.arabic}>{PARTNER_COMMON_RULES.titleAr}</Text>
          {PARTNER_COMMON_RULES.linesEn.map((line, index) => (
            <View key={line}>
              <Text style={styles.body}>• {line}</Text>
              <Text style={styles.arabic}>{PARTNER_COMMON_RULES.linesAr[index]}</Text>
            </View>
          ))}
        </Glass>

        {enabled.length > 0 ? (
          <Glass style={[styles.card, gridItem]}>
            <Text style={styles.cardTitle}>Expression of interest</Text>
            <Text style={styles.arabic}>إبداء الاهتمام</Text>
            <Text style={styles.body}>
              Saved on this device only — nothing is sent to NurseVerse or any partner, and saving
              creates no application and no promise of a job, visa, licence, insurance or exam
              result.
            </Text>
            <Text style={styles.arabic}>
              يُحفظ على هذا الجهاز فقط — لا يُرسل شيء إلى NurseVerse أو أي شريك، والحفظ لا ينشئ طلباً
              ولا وعداً بوظيفة أو تأشيرة أو ترخيص أو تأمين أو نتيجة امتحان.
            </Text>

            <View style={styles.chipRow}>
              {enabled.map(({ info }) => (
                <Pressable
                  key={info.id}
                  accessibilityRole="button"
                  accessibilityLabel={info.titleEn}
                  onPress={() => setProgram(info.id)}
                  style={[sharedStyles.chip, program === info.id && sharedStyles.chipActive]}
                >
                  <Text
                    style={[
                      sharedStyles.chipText,
                      program === info.id && sharedStyles.chipTextActive,
                    ]}
                  >
                    {info.titleEn}
                  </Text>
                </Pressable>
              ))}
            </View>
            {errors.program ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.program.en}
              </Text>
            ) : null}

            <TextInput
              style={sharedStyles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Your name"
            />
            {errors.name ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.name.en}
              </Text>
            ) : null}
            <TextInput
              style={sharedStyles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={COLORS.mutedDark}
              keyboardType="email-address"
              autoCapitalize="none"
              accessibilityLabel="Email"
            />
            {errors.email ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.email.en}
              </Text>
            ) : null}
            <TextInput
              style={sharedStyles.input}
              value={country}
              onChangeText={setCountry}
              placeholder="Country you live in now"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Country you live in now"
            />
            {errors.countryOfResidence ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.countryOfResidence.en}
              </Text>
            ) : null}
            <TextInput
              style={sharedStyles.input}
              value={targetCountry}
              onChangeText={setTargetCountry}
              placeholder="Target country (optional)"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Target country (optional)"
            />
            <TextInput
              style={sharedStyles.input}
              value={specialty}
              onChangeText={setSpecialty}
              placeholder="Specialty (optional)"
              placeholderTextColor={COLORS.mutedDark}
              accessibilityLabel="Specialty (optional)"
            />
            <TextInput
              style={sharedStyles.input}
              value={years}
              onChangeText={setYears}
              placeholder="Years of experience (optional)"
              placeholderTextColor={COLORS.mutedDark}
              keyboardType="number-pad"
              accessibilityLabel="Years of experience (optional)"
            />
            {errors.yearsExperience ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.yearsExperience.en}
              </Text>
            ) : null}
            <TextInput
              style={[sharedStyles.input, styles.messageInput]}
              value={message}
              onChangeText={setMessage}
              placeholder="Message (optional)"
              placeholderTextColor={COLORS.mutedDark}
              multiline
              accessibilityLabel="Message (optional)"
            />
            {errors.message ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.message.en}
              </Text>
            ) : null}

            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: consent }}
              accessibilityLabel="I consent to my interest being saved on this device"
              onPress={() => setConsent((value) => !value)}
              style={styles.consentRow}
            >
              <View style={[styles.checkbox, consent && styles.checkboxOn]}>
                <Text style={styles.checkboxMark}>{consent ? '✓' : ''}</Text>
              </View>
              <Text style={[styles.body, styles.consentText]}>
                I consent to my interest being saved on this device only.
              </Text>
            </Pressable>
            {errors.consentToContact ? (
              <Text style={styles.error} accessibilityLiveRegion="assertive">
                {errors.consentToContact.en}
              </Text>
            ) : null}

            <Button
              size="lg"
              fullWidth
              label="Save on this device"
              accessibilityLabel="Save on this device"
              onPress={onSave}
            />
            {justSaved ? (
              <Text style={styles.status} accessibilityLiveRegion="polite">
                Saved on this device only. Nothing was sent anywhere.
              </Text>
            ) : null}
            {saved.length > 0 ? (
              <View>
                <Text style={styles.body}>
                  {saved.length} expression{saved.length === 1 ? '' : 's'} of interest saved on this
                  device.
                </Text>
                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  label="Delete saved entries"
                  accessibilityLabel="Delete saved entries"
                  onPress={onClear}
                />
              </View>
            ) : null}
          </Glass>
        ) : null}
      </View>
    </PageShell>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  card: {
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.sm,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  label: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
  },
  body: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    lineHeight: 22,
  },
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  status: {
    color: COLORS.cyanSoft,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    lineHeight: 20,
    marginTop: SPACING.sm,
  },
  error: {
    color: COLORS.dangerText,
    fontSize: FONT_SIZE.sm,
  },
  workshopRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    paddingTop: SPACING.sm,
    gap: SPACING.sm,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  messageInput: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  consentRow: { minHeight: TOUCH.min, flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  consentText: {
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxOn: {
    backgroundColor: COLORS.cyan,
    borderColor: COLORS.cyan,
  },
  checkboxMark: {
    color: COLORS.background,
    fontWeight: '800',
  },
});
