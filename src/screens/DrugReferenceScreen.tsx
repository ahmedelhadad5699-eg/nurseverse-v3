import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { COLORS, FONT_SIZE, SPACING, pressFeedback, sharedStyles } from '../theme';
import Card from '../components/Card';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import Button from '../components/Button';
import SearchBar from '../components/SearchBar';
import {
  DRUG_REFERENCE_DISCLAIMER,
  DRUG_REFERENCE_SOURCES,
  DrugReferenceError,
  buildNursingGuide,
  fetchDrugLabelForNames,
  searchDrugs,
  summarizeText,
  ttyLabel,
} from '../content/drugReference';
import type { DrugConcept, DrugLabelSummary, NursingGuide } from '../content/drugReference';
import { LIVE_DRUG_AUTHORITIES } from '../content/referenceRegistry';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface DrugReferenceScreenProps {
  navigation?: AppNavigation;
}

/** Real generic names offered as one-tap starting points (live search). */
const EXAMPLE_DRUGS = ['metformin', 'insulin', 'furosemide', 'acetaminophen'];

type SearchState =
  | { phase: 'idle' }
  | { phase: 'loading' }
  | { phase: 'error'; message: string; messageAr: string }
  | { phase: 'done'; query: string; concepts: DrugConcept[] };

type LabelState =
  | { phase: 'none' }
  | { phase: 'loading'; concept: DrugConcept }
  | { phase: 'error'; concept: DrugConcept; message: string; messageAr: string }
  | { phase: 'done'; concept: DrugConcept; label: DrugLabelSummary | null };

function errorText(error: unknown): { message: string; messageAr: string } {
  if (error instanceof DrugReferenceError) {
    return { message: error.message, messageAr: error.messageAr };
  }
  return {
    message: 'Something went wrong while searching. Try again.',
    messageAr: 'حدث خطأ أثناء البحث. حاول مرة أخرى.',
  };
}

function LabelSection({
  title,
  titleAr,
  body,
  danger,
}: {
  title: string;
  titleAr: string;
  body?: string;
  danger?: boolean;
}) {
  if (!body) return null;
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, danger ? styles.sectionTitleDanger : null]}>{title}</Text>
      <Text style={styles.arabic}>{titleAr}</Text>
      <Text style={styles.sectionBody}>{summarizeText(body)}</Text>
    </View>
  );
}

/**
 * Nursing guide for the opened drug (Ahmed 2026-12-11): assessment
 * before giving, administration tips, monitoring, red flags /
 * hold & notify, and patient teaching. EN first, Arabic underneath
 * every item. Generic class/route guidance — the scope note says so
 * on screen; no dose is ever shown here.
 */
function NursingGuideView({ guide }: { guide: NursingGuide }) {
  return (
    <View>
      <View style={sharedStyles.divider} />
      <Text style={styles.guideTitle}>Nursing guide</Text>
      <Text style={styles.arabic}>
        دليل التمريض: التقييم قبل الإعطاء والمتابعة وعلامات الخطر وتعليم المريض.
      </Text>
      {guide.matchedClasses.length > 0 ? (
        <Text style={styles.conceptMeta}>
          {`Matched class guidance: ${guide.matchedClasses.map((matched) => matched.en).join(' · ')}`}
        </Text>
      ) : (
        <Text style={styles.conceptMeta}>
          Universal nursing checks (no class-specific rule matched)
        </Text>
      )}
      {guide.matchedClasses.length > 0 ? (
        <Text style={styles.arabic}>
          {guide.matchedClasses.map((matched) => matched.ar).join(' · ')}
        </Text>
      ) : (
        <Text style={styles.arabic}>فحوص تمريض عامة (لا توجد قاعدة فئة خاصة مطابقة)</Text>
      )}
      <Text style={styles.noteText}>{guide.scope.en}</Text>
      <Text style={styles.arabic}>{guide.scope.ar}</Text>
      {guide.sections.map((section) => (
        <View key={section.id} style={styles.section}>
          <Text
            style={[
              styles.sectionTitle,
              section.id === 'redFlags' ? styles.sectionTitleDanger : null,
            ]}
          >
            {section.title}
          </Text>
          <Text style={styles.arabic}>{section.titleAr}</Text>
          {section.items.map((item) => (
            <View key={item.en} style={styles.nursingItem}>
              <Text style={styles.sectionBody}>{`• ${item.en}`}</Text>
              <Text style={styles.nursingItemAr}>{item.ar}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}

export default function DrugReferenceScreen({ navigation }: DrugReferenceScreenProps) {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState<SearchState>({ phase: 'idle' });
  const [labelState, setLabelState] = useState<LabelState>({ phase: 'none' });
  // Monotonic request id: a slow earlier response never overwrites a newer one.
  const requestId = useRef(0);

  const runSearch = async (rawName: string) => {
    const name = rawName.trim();
    const id = ++requestId.current;
    setLabelState({ phase: 'none' });
    if (name.length === 0) {
      setSearch({
        phase: 'error',
        message: 'Type a drug name first (for example: metformin).',
        messageAr: 'اكتب اسم الدواء أولاً (مثال: metformin).',
      });
      return;
    }
    setSearch({ phase: 'loading' });
    try {
      const concepts = await searchDrugs(name);
      if (requestId.current !== id) return;
      setSearch({ phase: 'done', query: name, concepts });
    } catch (error) {
      if (requestId.current !== id) return;
      setSearch({ phase: 'error', ...errorText(error) });
    }
  };

  const openConcept = async (concept: DrugConcept, searchedFor: string) => {
    const id = ++requestId.current;
    setLabelState({ phase: 'loading', concept });
    try {
      // Clinical-drug names rarely match openFDA generic_name; the
      // learner's original term (usually the ingredient) is the fallback.
      const label = await fetchDrugLabelForNames([concept.name, searchedFor]);
      if (requestId.current !== id) return;
      setLabelState({ phase: 'done', concept, label });
    } catch (error) {
      if (requestId.current !== id) return;
      setLabelState({ phase: 'error', concept, ...errorText(error) });
    }
  };

  const selectedRxcui = labelState.phase === 'none' ? undefined : labelState.concept.rxcui;

  return (
    <ScreenShell
      title="Drug Reference"
      subtitle="Look up real drug names and FDA label summaries — indications, warnings, contraindications and a nursing guide."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <Text style={styles.arabic}>
        مرجع أدوية حقيقي: ابحث بالاسم العلمي أو التجاري لعرض دواعي الاستعمال والتحذيرات من نشرة
        الدواء الرسمية، مع دليل تمريض (التقييم قبل الإعطاء والمتابعة وعلامات الخطر وتعليم المريض).
      </Text>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search a drug name (e.g. metformin)..."
      />
      <Button
        size="lg"
        fullWidth
        label="Search"
        accessibilityLabel="Search drug reference"
        onPress={() => void runSearch(query)}
        style={styles.searchButton}
      />

      <View style={styles.examples}>
        {EXAMPLE_DRUGS.map((example) => (
          <Pressable
            key={example}
            onPress={() => {
              setQuery(example);
              void runSearch(example);
            }}
            accessibilityRole="button"
            accessibilityLabel={`Search ${example}`}
            style={({ pressed }) => [sharedStyles.chip, pressFeedback(pressed, { small: true })]}
          >
            <Text style={sharedStyles.chipText}>{example}</Text>
          </Pressable>
        ))}
      </View>

      {search.phase === 'idle' ? (
        <EmptyState
          title="Search by generic or brand name"
          message="Results come live from RxNorm; tapping a result loads its openFDA label summary. An internet connection is required — nothing is stored in the app."
        />
      ) : null}

      {search.phase === 'loading' ? (
        <EmptyState
          variant="loading"
          title="Searching RxNorm…"
          message="Fetching live drug names."
        />
      ) : null}

      {search.phase === 'error' ? (
        <View>
          <EmptyState
            variant="error"
            title="Search failed"
            message={search.message}
            actionLabel="Try again"
            onAction={() => void runSearch(query)}
          />
          <Text style={styles.arabic}>{search.messageAr}</Text>
        </View>
      ) : null}

      {search.phase === 'done' && search.concepts.length === 0 ? (
        <View>
          <EmptyState
            title={`No drug found for “${search.query}”`}
            message="RxNorm has no match for that name. Check the spelling, or try the generic (scientific) name."
          />
          <Text style={styles.arabic}>
            لا توجد نتيجة لهذا الاسم. تحقق من الإملاء أو جرّب الاسم العلمي للدواء.
          </Text>
        </View>
      ) : null}

      {search.phase === 'done' && search.concepts.length > 0 ? (
        <View>
          <Text style={styles.groupTitle}>
            {search.concepts.length} result{search.concepts.length === 1 ? '' : 's'} for “
            {search.query}”
          </Text>
          <Text style={styles.arabic}>اضغط على أي نتيجة لعرض ملخص نشرة الدواء من openFDA.</Text>
          {search.concepts.map((concept) => {
            const type = ttyLabel(concept.tty);
            return (
              <Card
                key={concept.rxcui}
                style={styles.conceptCard}
                selected={concept.rxcui === selectedRxcui}
                accessibilityLabel={`${concept.name}, ${type.en}. Show FDA label summary`}
                onPress={() => void openConcept(concept, search.query)}
              >
                <Text style={styles.conceptName}>{concept.name}</Text>
                <Text style={styles.conceptMeta}>
                  {type.en} · RxCUI {concept.rxcui}
                  {concept.synonym ? ` · ${concept.synonym}` : ''}
                </Text>
                <Text style={styles.arabic}>{type.ar}</Text>
              </Card>
            );
          })}
        </View>
      ) : null}

      {labelState.phase === 'loading' ? (
        <EmptyState
          variant="loading"
          title={`Loading FDA label for ${labelState.concept.name}…`}
          message="Fetching the openFDA label summary."
        />
      ) : null}

      {labelState.phase === 'error' ? (
        <View>
          <EmptyState
            variant="error"
            title="Label could not be loaded"
            message={labelState.message}
            actionLabel="Try again"
            onAction={() =>
              void openConcept(
                labelState.concept,
                search.phase === 'done' ? search.query : labelState.concept.name,
              )
            }
          />
          <Text style={styles.arabic}>{labelState.messageAr}</Text>
        </View>
      ) : null}

      {labelState.phase === 'done' ? (
        <Card style={styles.labelCard} variant="raised">
          <Text style={styles.labelTitle}>{labelState.concept.name}</Text>
          <Text style={styles.arabic}>
            ملخص نشرة الدواء الرسمية — النص الإنجليزي كما هو من المصدر.
          </Text>
          {labelState.label === null ? (
            <View>
              <Text style={styles.sectionBody}>
                No FDA label was found in openFDA for this name. The RxNorm name above is real, but
                there is no label summary to show — check the official label or a local formulary
                instead.
              </Text>
              <Text style={styles.arabic}>
                لم يتم العثور على نشرة FDA لهذا الاسم في openFDA. الاسم أعلاه حقيقي من RxNorm، لكن
                لا يوجد ملخص نشرة لعرضه — راجع النشرة الرسمية أو دليل الأدوية المحلي.
              </Text>
            </View>
          ) : (
            <View>
              {labelState.label.genericName ? (
                <Text style={styles.conceptMeta}>Generic name: {labelState.label.genericName}</Text>
              ) : null}
              {labelState.label.brandNames.length > 0 ? (
                <Text style={styles.conceptMeta}>
                  Brand name(s): {labelState.label.brandNames.join(', ')}
                </Text>
              ) : null}
              {labelState.label.pharmClasses.length > 0 ? (
                <Text style={styles.conceptMeta}>
                  Pharmacologic class: {labelState.label.pharmClasses.join(', ')}
                </Text>
              ) : null}
              {labelState.label.routes.length > 0 ? (
                <Text style={styles.conceptMeta}>Route: {labelState.label.routes.join(', ')}</Text>
              ) : null}
              {labelState.label.manufacturer ? (
                <Text style={styles.conceptMeta}>
                  Label manufacturer: {labelState.label.manufacturer}
                </Text>
              ) : null}

              <LabelSection
                title="Indications and usage"
                titleAr="دواعي الاستعمال: الحالات التي يُستخدم الدواء لعلاجها."
                body={labelState.label.indications}
              />
              <LabelSection
                title="Boxed warning"
                titleAr="تحذير مؤطّر: أخطر تحذير في النشرة — اقرأه أولاً دائماً."
                body={labelState.label.boxedWarning}
                danger
              />
              <LabelSection
                title="Warnings and precautions"
                titleAr="التحذيرات والاحتياطات: ما يجب مراقبته قبل وأثناء إعطاء الدواء."
                body={labelState.label.warnings}
              />
              <LabelSection
                title="Contraindications"
                titleAr="موانع الاستعمال: حالات يُمنع فيها إعطاء الدواء."
                body={labelState.label.contraindications}
              />
              <LabelSection
                title="Dosage and administration (summary)"
                titleAr="الجرعة وطريقة الإعطاء (ملخص) — تحقق دائماً من الجرعة الكاملة في النشرة الرسمية."
                body={labelState.label.dosage}
              />
              <LabelSection
                title="Adverse reactions (summary)"
                titleAr="الآثار الجانبية (ملخص): الأعراض التي قد تظهر على المريض."
                body={labelState.label.adverseReactions}
              />
              {!labelState.label.indications &&
              !labelState.label.warnings &&
              !labelState.label.boxedWarning ? (
                <Text style={styles.sectionBody}>
                  This openFDA label record carries no indications or warnings text to summarise.
                  Consult the official label for this product.
                </Text>
              ) : null}
            </View>
          )}
          <NursingGuideView guide={buildNursingGuide(labelState.label, labelState.concept.name)} />
        </Card>
      ) : null}

      <Card style={styles.noteCard}>
        <Text style={styles.noteTitle}>Sources</Text>
        <Text style={styles.noteText}>{DRUG_REFERENCE_SOURCES.en}</Text>
        <Text style={styles.arabic}>{DRUG_REFERENCE_SOURCES.ar}</Text>
        {LIVE_DRUG_AUTHORITIES.map((authority) => (
          <Text key={authority.id} style={styles.noteText}>
            {`${authority.org} — ${authority.title}: ${authority.url}`}
          </Text>
        ))}
        <View style={sharedStyles.divider} />
        <Text style={styles.noteTitle}>Disclaimer</Text>
        <Text style={styles.noteText}>{DRUG_REFERENCE_DISCLAIMER.en}</Text>
        <Text style={styles.arabic}>{DRUG_REFERENCE_DISCLAIMER.ar}</Text>
      </Card>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  arabic: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  searchButton: {
    marginBottom: SPACING.md,
  },
  examples: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  groupTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginTop: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  conceptCard: {
    marginBottom: SPACING.sm,
  },
  conceptName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  conceptMeta: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: SPACING.xxs,
  },
  labelCard: {
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
    borderColor: COLORS.cyan,
  },
  labelTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
  },
  section: {
    marginTop: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  sectionTitleDanger: {
    color: COLORS.dangerText,
  },
  sectionBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    marginTop: SPACING.xs,
  },
  guideTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.lg,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  nursingItem: {
    marginTop: SPACING.xs,
  },
  nursingItemAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 21,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginTop: SPACING.xxs,
  },
  noteCard: {
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
  },
  noteTitle: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  noteText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
});
