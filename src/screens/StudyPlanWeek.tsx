import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Screen, Glass, Hero, Pill, ProgressBar, UI } from '../ui/kit2';
import { useShellCounts } from '../state/useShellCounts';
import type { WeekPlan } from '../agents/planAgent';
import { deliverStudyPlanIcs } from '../agents/studyPlanCalendar';
import { ArabicUnder, ResponsiveWeekSchedule, scheduleLayoutForWidth } from './StudyPlanSchedule';
import {
  COLORS,
  CONTENT_WIDTH,
  FONT_SIZE,
  RADIUS,
  SPACING,
  TOUCH,
  TYPE,
  cyanAlpha,
  useResponsive,
} from '../theme';

/**
 * Study Plan, Level / Week view — responsive native layout (replaces
 * the pictured 800px canvas that scaled text below readable size on
 * phones). Real data only: week dates, tasks, overall progress and
 * lesson counts come from the plan agent; no invented dates, no clock
 * times, "Locked" stays 0 because every lesson is open, and calendar
 * calendar export downloads a real .ics file. Layout follows the schedule
 * screen: stacked day cards on phone, grid on tablet, table on
 * desktop; body text >=13, touch targets >=44, status in words.
 */
const CYAN = COLORS.cyan;
const HB = {
  width: TOUCH.min,
  height: TOUCH.min,
  borderRadius: 14,
  backgroundColor: COLORS.glass2,
  borderWidth: 1,
  borderColor: UI.line,
  alignItems: 'center',
  justifyContent: 'center',
} as const;
const SEC = {
  color: UI.text,
  fontSize: FONT_SIZE.lg,
  lineHeight: 24,
  fontWeight: '800',
  marginTop: SPACING.xl,
  marginBottom: SPACING.md,
} as const;

export interface StudyPlanWeekProps {
  plan: WeekPlan;
  weekOffset: number;
  overall: number;
  completedCount: number;
  remainingCount: number;
  onWeek: (o: number) => void;
  onSchedule: () => void;
  onDay: (date: string) => void;
  onBack: () => void;
  onBell: () => void;
  navigation?: { navigate: (n: string, p?: object) => void };
}

export default function StudyPlanWeek(p: StudyPlanWeekProps) {
  const [calendarMessage, setCalendarMessage] = React.useState('');
  const { unread } = useShellCounts();
  const { width, gutter } = useResponsive(CONTENT_WIDTH.wide);
  const layout = scheduleLayoutForWidth(width);
  const { plan } = p;
  const first = Math.max(0, Math.min(p.weekOffset - 1, Math.max(0, plan.maxWeeks - 3)));
  const offs = [first, first + 1, first + 2].filter((o) => o < plan.maxWeeks);
  const range = (o: number) => {
    const s =
      new Date(`${plan.weekStart}T00:00:00.000Z`).getTime() + (o - p.weekOffset) * 7 * 864e5;
    const f = (t: number) =>
      new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
    return `${f(s)} – ${f(s + 6 * 864e5)}`;
  };
  const stats = [
    { v: plan.maxWeeks, l: 'Weeks Total' },
    { v: p.completedCount, l: 'Completed' },
    { v: p.remainingCount, l: 'Remaining' },
    { v: 0, l: 'Locked' },
  ];
  const lastWeek = p.weekOffset >= plan.maxWeeks - 1;

  return (
    <Screen contentWidth={CONTENT_WIDTH.wide}>
      <ScrollView
        contentContainerStyle={{ padding: gutter, paddingBottom: SPACING.xxxl, minWidth: 0 }}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: SPACING.md,
            marginBottom: SPACING.lg,
            minWidth: 0,
          }}
        >
          <Pressable
            onPress={p.onBack}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={HB}
          >
            <Ionicons name="chevron-back" size={22} color={UI.text} />
          </Pressable>
          <Text
            style={{
              color: UI.text,
              fontSize: FONT_SIZE.xl,
              lineHeight: 28,
              fontWeight: '800',
              flex: 1,
              minWidth: 0,
            }}
          >
            Study Plan
          </Text>
          <Pressable
            onPress={p.onBell}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            style={HB}
          >
            <Ionicons name="notifications-outline" size={20} color={UI.text} />
            {unread > 0 ? (
              <View
                style={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  minWidth: 24,
                  height: 24,
                  paddingHorizontal: SPACING.xs,
                  borderRadius: RADIUS.pill,
                  backgroundColor: COLORS.badgeDanger,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: COLORS.white, fontSize: FONT_SIZE.sm, fontWeight: '800' }}>
                  {unread > 9 ? '9+' : unread}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>

        <Hero style={{ paddingVertical: SPACING.xl }}>
          <Text style={{ ...TYPE.heroSmall, color: CYAN, fontWeight: '700' }}>
            Your Personalized Study Plan
          </Text>
          <Text
            style={{
              color: COLORS.white,
              fontSize: FONT_SIZE.xxl,
              lineHeight: 34,
              fontWeight: '800',
              marginTop: SPACING.xs,
            }}
          >
            {`Level ${plan.level} – `}
            <Text style={{ color: CYAN }}>{`Week ${plan.weekNumber}`}</Text>
          </Text>
          {plan.levelName ? (
            <Text style={{ ...TYPE.heroSmall, marginTop: SPACING.xs }}>{plan.levelName}</Text>
          ) : null}
          <Text style={{ ...TYPE.heroSmall, marginTop: SPACING.sm }}>
            Stay consistent. Small steps every day lead to big goals.
          </Text>
        </Hero>

        <Glass style={{ padding: SPACING.lg, marginTop: SPACING.md, minWidth: 0 }}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: SPACING.md,
              minWidth: 0,
            }}
          >
            <Text
              style={{
                color: UI.text,
                fontSize: FONT_SIZE.md,
                lineHeight: 21,
                fontWeight: '800',
                flex: 1,
                flexBasis: 160,
                minWidth: 0,
              }}
            >
              Overall Progress
            </Text>
            <Text
              style={{ color: CYAN, fontSize: FONT_SIZE.xl, lineHeight: 28, fontWeight: '800' }}
            >
              {`${p.overall}%`}
            </Text>
          </View>
          <View style={{ marginTop: SPACING.md }}>
            <ProgressBar pct={p.overall} label="Overall progress" />
          </View>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: SPACING.md,
              marginTop: SPACING.lg,
              minWidth: 0,
            }}
          >
            {stats.map((s) => (
              <View
                key={s.l}
                style={{ flexBasis: layout === 'table' ? '23%' : '47%', flexGrow: 1, minWidth: 0 }}
                accessible
                accessibilityLabel={`${s.l}: ${s.v}`}
              >
                <Text
                  style={{
                    color: UI.text,
                    fontSize: FONT_SIZE.xl,
                    lineHeight: 28,
                    fontWeight: '800',
                  }}
                >
                  {String(s.v)}
                </Text>
                <Text style={{ color: UI.muted, fontSize: FONT_SIZE.sm, lineHeight: 19 }}>
                  {s.l}
                </Text>
              </View>
            ))}
          </View>
        </Glass>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: SPACING.sm,
            marginTop: SPACING.xl,
            minWidth: 0,
          }}
        >
          <Pressable
            onPress={() => p.onWeek(Math.max(0, p.weekOffset - 1))}
            accessibilityRole="button"
            accessibilityLabel="Previous week"
            style={HB}
          >
            <Ionicons name="chevron-back" size={22} color={UI.text} />
          </Pressable>
          <View
            style={{
              flex: 1,
              flexBasis: 200,
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: SPACING.sm,
              minWidth: 0,
            }}
          >
            {offs.map((o) => {
              const sel = o === p.weekOffset;
              return (
                <Pressable
                  key={o}
                  onPress={() => p.onWeek(o)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: sel }}
                  accessibilityLabel={`Week ${o + 1}, ${range(o)}${sel ? ', selected' : ''}`}
                  style={{
                    flexBasis: width < 480 ? '47%' : '30%',
                    flexGrow: 1,
                    minWidth: 0,
                    minHeight: 56,
                    borderRadius: RADIUS.lg,
                    borderWidth: sel ? 2 : 1,
                    borderColor: sel ? CYAN : UI.line,
                    backgroundColor: sel ? COLORS.cyanDim : COLORS.glass2,
                    paddingHorizontal: SPACING.md,
                    paddingVertical: SPACING.sm,
                    justifyContent: 'center',
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: SPACING.sm,
                      minWidth: 0,
                    }}
                  >
                    <Ionicons
                      name={sel ? 'checkmark-circle' : 'ellipse-outline'}
                      size={20}
                      color={sel ? CYAN : UI.muted}
                    />
                    <Text
                      style={{
                        color: sel ? CYAN : UI.text,
                        fontSize: FONT_SIZE.md,
                        lineHeight: 21,
                        fontWeight: '800',
                        flexShrink: 1,
                      }}
                    >
                      {`Week ${o + 1}`}
                    </Text>
                  </View>
                  <Text
                    style={{
                      color: UI.muted,
                      fontSize: FONT_SIZE.sm,
                      lineHeight: 19,
                      marginTop: SPACING.xxs,
                    }}
                  >
                    {range(o)}
                    {sel ? ' · Selected' : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable
            onPress={() => p.onWeek(Math.min(plan.maxWeeks - 1, p.weekOffset + 1))}
            accessibilityRole="button"
            accessibilityLabel="Next week arrow"
            style={HB}
          >
            <Ionicons name="chevron-forward" size={22} color={UI.text} />
          </Pressable>
        </View>

        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: SPACING.sm,
            marginTop: SPACING.xl,
            marginBottom: SPACING.md,
            minWidth: 0,
          }}
        >
          <View style={{ flex: 1, flexBasis: 200, minWidth: 0 }}>
            <Text
              style={{ color: UI.text, fontSize: FONT_SIZE.lg, lineHeight: 24, fontWeight: '800' }}
              accessibilityRole="header"
            >
              {`Week ${plan.weekNumber} Plan`}
            </Text>
            <ArabicUnder>خطة الأسبوع</ArabicUnder>
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 19,
                marginTop: SPACING.xxs,
              }}
            >
              {plan.dateRangeLabelLong}
            </Text>
          </View>
          <Pressable
            onPress={p.onSchedule}
            accessibilityRole="button"
            accessibilityLabel="Schedule view"
            style={{ minHeight: TOUCH.min, minWidth: TOUCH.min, justifyContent: 'center' }}
          >
            <Pill on label="Schedule" />
          </Pressable>
        </View>

        <ResponsiveWeekSchedule
          days={plan.days}
          onSelectDay={p.onDay}
          dayFooterLabel="Open day →"
        />

        <Text style={SEC} accessibilityRole="header">
          Add to Calendar
        </Text>
        <Glass style={{ padding: SPACING.lg, minWidth: 0 }}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: SPACING.md,
              minWidth: 0,
            }}
          >
            <Text
              style={{
                color: UI.muted,
                fontSize: FONT_SIZE.sm,
                lineHeight: 20,
                flex: 1,
                flexBasis: 220,
                minWidth: 0,
              }}
            >
              Download this week's real plan as a calendar file, then open it to add every study day
              with a 9 AM reminder.
              {'\n'}نزّل خطة الأسبوع الحقيقية كملف تقويم وافتحه لإضافة أيام المذاكرة مع تنبيه 9
              صباحاً.
            </Text>
            <Pressable
              onPress={async () => {
                const r = await deliverStudyPlanIcs(plan);
                setCalendarMessage(
                  r.ok
                    ? `Calendar file ready: ${r.filename} (${r.events} study days). Open it to add the plan.`
                    : r.message,
                );
              }}
              accessibilityRole="button"
              accessibilityLabel="Download calendar file for this week"
              style={{
                minHeight: TOUCH.comfortable,
                borderRadius: RADIUS.lg,
                backgroundColor: CYAN,
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: SPACING.lg,
              }}
            >
              <Text
                style={{
                  color: COLORS.onCyan,
                  fontSize: FONT_SIZE.md,
                  lineHeight: 21,
                  fontWeight: '800',
                }}
              >
                Download .ics
              </Text>
            </Pressable>
            <Pressable
              disabled={lastWeek}
              onPress={() => p.onWeek(Math.min(plan.maxWeeks - 1, p.weekOffset + 1))}
              accessibilityRole="button"
              accessibilityLabel="Next Week"
              accessibilityState={{ disabled: lastWeek }}
              style={{
                minHeight: TOUCH.comfortable,
                minWidth: TOUCH.min,
                borderRadius: RADIUS.lg,
                backgroundColor: lastWeek ? cyanAlpha(0.35) : CYAN,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: SPACING.sm,
                paddingHorizontal: SPACING.lg,
              }}
            >
              <Text
                style={{
                  color: COLORS.onCyan,
                  fontSize: FONT_SIZE.md,
                  lineHeight: 21,
                  fontWeight: '800',
                }}
              >
                {lastWeek ? 'Last week' : 'Next Week'}
              </Text>
              <Ionicons name="arrow-forward" size={18} color={COLORS.onCyan} />
            </Pressable>
          </View>
          {calendarMessage ? (
            <Text
              accessibilityLiveRegion="polite"
              style={{ color: CYAN, fontSize: FONT_SIZE.sm, lineHeight: 20, marginTop: SPACING.md }}
            >
              {calendarMessage}
            </Text>
          ) : null}
          <Text
            style={{
              color: UI.text,
              fontSize: FONT_SIZE.sm,
              lineHeight: 20,
              marginTop: SPACING.md,
            }}
          >
            Consistency builds expertise.
          </Text>
        </Glass>
      </ScrollView>
    </Screen>
  );
}
