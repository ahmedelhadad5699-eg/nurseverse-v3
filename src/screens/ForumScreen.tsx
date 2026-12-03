import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NavigationProp } from '@react-navigation/native';
import type { RootStackParamList, TabParamList } from '../navigation/types';
import { FORUM_POSTS, FORUM_STATS } from '../data/forum';
import type { ForumPost } from '../data/types';
import { COLORS, FONT_SIZE, SPACING, sharedStyles } from '../theme';
import { useForum } from '../state/ForumContext';
import Card from '../components/Card';
import Chip from '../components/Chip';
import EmptyState from '../components/EmptyState';
import ScreenShell from '../components/ScreenShell';
import SearchBar from '../components/SearchBar';
import SectionHeader from '../components/SectionHeader';
import StatCard from '../components/StatCard';
import TopContributors from '../components/TopContributors';
import { computeTopContributors } from '../utils/community';

type AppNavigation = NavigationProp<RootStackParamList & TabParamList>;

interface ForumScreenProps {
  navigation?: AppNavigation;
}

export default function ForumScreen({ navigation }: ForumScreenProps) {
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('All');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [composerError, setComposerError] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [replyErrors, setReplyErrors] = useState<Record<string, string>>({});
  const forum = useForum();

  // Seed posts are read-only; user posts come first, newest first.
  const allPosts = useMemo(
    () => [...forum.userPosts, ...FORUM_POSTS],
    [forum.userPosts],
  );

  // Real-activity leaderboard: seed (demo) authors plus the local user.
  const contributors = useMemo(
    () => computeTopContributors(FORUM_POSTS, forum.userPosts, forum.replies, forum.likedPostIds),
    [forum.userPosts, forum.replies, forum.likedPostIds],
  );

  // Filter chips derived from the tags actually used by the posts.
  const tags = useMemo(() => {
    const seen = new Set<string>();
    allPosts.forEach((post) => post.tags.forEach((t) => seen.add(t)));
    return ['All', ...Array.from(seen)];
  }, [allPosts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPosts.filter((post) => {
      const matchesTag = tag === 'All' || post.tags.includes(tag);
      const matchesQuery =
        q.length === 0 ||
        post.title.toLowerCase().includes(q) ||
        post.body.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, tag, allPosts]);

  const handleCreatePost = () => {
    if (newTitle.trim().length === 0) {
      setComposerError('Please add a title.');
      return;
    }
    if (newBody.trim().length === 0) {
      setComposerError('Please write something in the post body.');
      return;
    }
    try {
      forum.createPost(newTitle, newBody);
    } catch (err) {
      setComposerError(err instanceof Error ? err.message : 'Could not post. Please try again.');
      return;
    }
    setNewTitle('');
    setNewBody('');
    setComposerError('');
    setComposerOpen(false);
  };

  const handleAddReply = (postId: string) => {
    const draft = replyDrafts[postId] ?? '';
    if (draft.trim().length === 0) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Write a reply first.' }));
      return;
    }
    const reply = forum.addReply(postId, draft);
    if (!reply) {
      setReplyErrors((prev) => ({ ...prev, [postId]: 'Could not post the reply.' }));
      return;
    }
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    setReplyErrors((prev) => ({ ...prev, [postId]: '' }));
  };

  const renderPost = (post: ForumPost) => {
    const isUserPost = forum.isUserPost(post.id);
    const liked = forum.isLiked(post.id);
    const postReplies = forum.replies[post.id] ?? [];
    const expanded = expandedId === post.id;
    return (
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
        <View style={styles.postActions}>
          <TouchableOpacity
            style={[styles.likeButton, liked ? styles.likeButtonActive : null]}
            onPress={() => forum.toggleLike(post.id)}
            accessibilityLabel={liked ? `Unlike ${post.title}` : `Like ${post.title}`}
          >
            <Text style={[styles.likeButtonText, liked ? styles.likeButtonTextActive : null]}>
              {liked ? '♥ Liked' : '♡ Like'} · {forum.effectiveLikesFor(post)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.repliesButton}
            onPress={() => setExpandedId(expanded ? null : post.id)}
          >
            <Text style={styles.repliesButtonText}>
              {forum.replyCountFor(post)} replies {expanded ? '▴' : '▾'}
            </Text>
          </TouchableOpacity>
          {isUserPost ? (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => forum.deleteUserPost(post.id)}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {expanded ? (
          <View style={styles.repliesSection}>
            {postReplies.length === 0 ? (
              <Text style={styles.noReplies}>No replies yet — be the first to reply.</Text>
            ) : (
              postReplies.map((reply) => (
                <View key={reply.id} style={styles.replyCard}>
                  <Text style={styles.replyAuthor}>
                    {reply.author} · {reply.timeAgo}
                  </Text>
                  <Text style={styles.replyBody}>{reply.body}</Text>
                </View>
              ))
            )}
            <TextInput
              style={sharedStyles.input}
              value={replyDrafts[post.id] ?? ''}
              onChangeText={(text) => setReplyDrafts((prev) => ({ ...prev, [post.id]: text }))}
              placeholder="Write a reply..."
              placeholderTextColor={COLORS.mutedDark}
              multiline
            />
            {replyErrors[post.id] ? (
              <Text style={styles.errorText}>{replyErrors[post.id]}</Text>
            ) : null}
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.replyPostButton]}
              onPress={() => handleAddReply(post.id)}
            >
              <Text style={sharedStyles.primaryButtonText}>Post reply</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </Card>
    );
  };

  return (
    <ScreenShell
      title="Forum"
      subtitle="Ask questions, share resources and learn with nurses from around the world."
      showBack
      onBack={() => navigation?.goBack()}
    >
      <View style={styles.statsRow}>
        <StatCard label="Members" value={String(FORUM_STATS.totalMembers)} />
        <StatCard label="Posts" value={String(FORUM_STATS.totalPosts + forum.userPosts.length)} />
        <StatCard label="Active Today" value={String(FORUM_STATS.todaysActivity)} />
      </View>

      <Card style={styles.localNote}>
        <Text style={styles.localNoteText}>
          On-device forum only — your posts, replies and likes are saved on this device and are
          not shared with anyone.
        </Text>
      </Card>

      <TopContributors contributors={contributors} />

      <SectionHeader title="New post" />
      {composerOpen ? (
        <Card style={styles.composerCard}>
          <Text style={styles.composerLabel}>Title</Text>
          <TextInput
            style={sharedStyles.input}
            value={newTitle}
            onChangeText={setNewTitle}
            placeholder="What is your question or topic?"
            placeholderTextColor={COLORS.mutedDark}
          />
          <Text style={styles.composerLabel}>Body</Text>
          <TextInput
            style={[sharedStyles.input, styles.composerBody]}
            value={newBody}
            onChangeText={setNewBody}
            placeholder="Share details, what you tried, and what you need help with..."
            placeholderTextColor={COLORS.mutedDark}
            multiline
          />
          {composerError ? <Text style={styles.errorText}>{composerError}</Text> : null}
          <View style={styles.composerActions}>
            <TouchableOpacity
              style={[sharedStyles.primaryButton, styles.composerPostButton]}
              onPress={handleCreatePost}
            >
              <Text style={sharedStyles.primaryButtonText}>Post</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={sharedStyles.outlineButton}
              onPress={() => {
                setComposerOpen(false);
                setComposerError('');
              }}
            >
              <Text style={sharedStyles.outlineButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Card>
      ) : (
        <TouchableOpacity
          style={sharedStyles.primaryButton}
          onPress={() => setComposerOpen(true)}
        >
          <Text style={sharedStyles.primaryButtonText}>+ New post</Text>
        </TouchableOpacity>
      )}

      <SearchBar value={query} onChangeText={setQuery} placeholder="Search the forum..." />
      <View style={styles.chips}>
        {tags.map((t) => (
          <Chip key={t} label={t} selected={tag === t} onPress={() => setTag(t)} />
        ))}
      </View>

      {filtered.length === 0 ? (
        <EmptyState title="No posts found" message="Try a different search term or tag." />
      ) : (
        filtered.map(renderPost)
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
  localNote: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningDim,
    marginBottom: SPACING.sm,
  },
  localNoteText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
  },
  composerCard: {
    marginBottom: SPACING.sm,
  },
  composerLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
    marginTop: SPACING.sm,
    marginBottom: 4,
  },
  composerBody: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  composerActions: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  composerPostButton: {
    flex: 1,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    marginTop: SPACING.sm,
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
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
    flexWrap: 'wrap',
  },
  likeButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    backgroundColor: COLORS.surface,
  },
  likeButtonActive: {
    backgroundColor: COLORS.cyanDim,
    borderColor: COLORS.cyan,
  },
  likeButtonText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  likeButtonTextActive: {
    color: COLORS.cyan,
  },
  repliesButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  repliesButtonText: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  deleteButton: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    marginLeft: 'auto',
  },
  deleteButtonText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm,
    fontWeight: '700',
  },
  repliesSection: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSoft,
  },
  noReplies: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    marginBottom: SPACING.sm,
  },
  replyCard: {
    backgroundColor: COLORS.surface2,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  replyAuthor: {
    color: COLORS.cyan,
    fontSize: FONT_SIZE.xs,
    fontWeight: '700',
  },
  replyBody: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm,
    lineHeight: 20,
    marginTop: 4,
  },
  replyPostButton: {
    marginTop: SPACING.sm,
  },
});
