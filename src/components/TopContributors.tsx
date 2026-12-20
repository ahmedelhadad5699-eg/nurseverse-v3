import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, FONT_SIZE, SPACING, RADIUS } from '../theme';
import Card from './Card';
import SectionHeader from './SectionHeader';
import type { Contributor } from '../utils/community';

interface TopContributorsProps {
  contributors: Contributor[];
}

/**
 * Top Contributors, computed from real local forum activity
 * (see src/utils/community.ts). Seed/demo authors are labelled "Demo";
 * the local user is labelled "You · this device". When the user has
 * not posted or replied yet, an honest empty note is shown instead of
 * invented activity.
 */
export default function TopContributors({ contributors }: TopContributorsProps) {
  if (contributors.length === 0) return null;
  return (
    <View>
      <SectionHeader title="Top Contributors" />
      <Text style={styles.note}>
        Ranked by posts, replies and likes from activity on this device. Authors marked Demo are
        sample posts from the reference design, not real members.
      </Text>
      <Text style={styles.noteAr}>
        مرتبة حسب المنشورات والردود والإعجابات على هذا الجهاز. الكتّاب بعلامة «Demo» منشورات تجريبية
        وليسوا أعضاء حقيقيين.
      </Text>
      {contributors.map((c, index) => (
        <Card key={c.author} style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rank}>
              <Text style={styles.rankText}>{index + 1}</Text>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {c.author
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)}
              </Text>
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.author}>
                {c.author}
                {c.isDemo ? <Text style={styles.demoBadge}> Demo</Text> : null}
                {c.isYou ? <Text style={styles.youBadge}> · You</Text> : null}
              </Text>
              <Text style={styles.role}>{c.role}</Text>
              <Text style={styles.stats}>
                {c.posts} post{c.posts === 1 ? '' : 's'} · {c.replies} repl
                {c.replies === 1 ? 'y' : 'ies'} · {c.likesReceived} like
                {c.likesReceived === 1 ? '' : 's'}
                {c.isYou && c.likesGiven > 0 ? ` · ${c.likesGiven} liked by you` : ''}
              </Text>
            </View>
            <Text style={styles.score}>{c.score} pts</Text>
          </View>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  note: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  noteAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 22,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: SPACING.md,
  },
  card: {
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rank: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.cyanDim,
    borderWidth: 1,
    borderColor: COLORS.cyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  rankText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.surface3,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  avatarText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.md,
    fontWeight: '800',
  },
  textWrap: {
    flex: 1,
  },
  author: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  demoBadge: {
    color: COLORS.warning,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  youBadge: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  role: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: SPACING.xxs,
  },
  stats: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.xxs,
  },
  score: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '800',
  },
});
