import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FORUM_POSTS, FORUM_STATS } from '../data/forum';
import { COLORS, FONT_SIZE, SPACING } from '../theme';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import StatCard from '../components/StatCard';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ForumScreenProps {
  navigation?: AppNavigation;
}

export default function ForumScreen({ navigation }: ForumScreenProps) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');

  // Filter chips derived from the tags actually used by the posts.
  const tags = useMemo(() => {
    const seen = new Set<string>();
    FORUM_POSTS.forEach((post) => post.tags.forEach((t) => seen.add(t)));
    return ['All', ...Array.from(seen)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORUM_POSTS.filter((post) => {
      const matchesTag = tag === 'All' || post.tags.includes(tag);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, tag]);

  return (
    <ScreenShell
      title="Forum"
      subtitle="Ask questions, share resources and learn with nurses from around the world."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.statsRow}>
        <StatCard label="Members" value={String(FORUM_STATS.totalMembers)} />
        <StatCard label="Posts" value={String(FORUM_STATS.totalPosts)} />
        <StatCard label="Active Today" value={String(FORUM_STATS.todaysActivity)} />
      </View>

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search the forum..." />
      <View style={styles.chips}>
        {tags.map((t) => (
          <Chip key={t} label={t} selected={tag === t} onPress={() => setTag(t)} />
        ))}
      </View>

      {filtered.length === 0 ? (
        <EmptyState title="No posts found" message="Try a different search term or tag." />
      ) : (
        filtered.map((post) => (
          <Card key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {post.author.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                </Text>
              </View>
              <View style={styles.postMeta}>
                <Text style={styles.author}>{post.author}</Text>
                <Text style={styles.role}>
                  {post.role} · {post.timeAgo}
                </Text>
              </View>
              {post.tags[0] ? <Text style={styles.category}>{post.tags[0]}</Text> : null}
            </View>
            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postBody}>{post.body}</Text>
            {post.bodyAr ? <Text style={styles.postBodyAr}>{post.bodyAr}</Text> : null}
            <Text style={styles.postStats}>
              {post.likes} likes · {post.comments} comments
            </Text>
          </Card>
        ))
      )}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  postCard: {
    marginBottom: SPACING.md,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
  postMeta: {
    flex: 1,
  },
  author: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
  },
  role: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.xs,
    marginTop: 2,
  },
  category: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  postTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: '700',
    lineHeight: 22,
  },
  postBody: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  postBodyAr: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    textAlign: 'right',
    marginTop: 4,
  },
  postStats: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
});
