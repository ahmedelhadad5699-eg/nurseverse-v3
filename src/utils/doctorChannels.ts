/**
 * NurseVerse V3 — Doctor Channels (DoctorChannelsScreen).
 *
 * HONEST ADAPTATION OF THE REFERENCE, documented:
 * - The reference lists real named doctors with photos, subscriber
 *   counts and "Follow" buttons. This app has no doctors, no photos,
 *   no subscriber data and no accounts — inventing them would violate
 *   the real-data rule. So each "channel" is a real content channel:
 *   one per specialty track (6) and one per core level group (6),
 *   whose content is the app's OWN lessons, quizzes and decks.
 * - The screen labels this plainly: "In-app educational channels —
 *   lessons from NurseVerse, not live doctors".
 * - Counts shown are real only: lessons per channel, quiz sets and
 *   decks per specialty channel. No subscriber counts, no fake
 *   doctors, no "Live Sessions" (none exist).
 * - Filter chips map to real data: All / Specialty Tracks / Core
 *   Levels / With Quiz (channels that have a linked quiz set).
 */

import { LESSONS } from '../data/lessons';
import { SPECIALTY_TRACK_INDEX } from '../data/specialtyIndex';
import type { SpecialtyLessonMeta, SpecialtyQuizMeta } from '../data/specialtyIndex';
import type { Lesson } from '../data/types';

export type ChannelKind = 'Specialty' | 'Core';

export interface DoctorChannel {
  id: string;
  kind: ChannelKind;
  name: string;
  nameAr?: string;
  tagline: string;
  taglineAr?: string;
  description: string;
  lessons: SpecialtyLessonMeta[];
  quizSets: SpecialtyQuizMeta[];
  deckCount: number;
  /** Specialty track id for the "Open track" action, if any. */
  trackId?: string;
}

export function buildDoctorChannels(): DoctorChannel[] {
  const specialty: DoctorChannel[] = SPECIALTY_TRACK_INDEX.map((track) => ({
    id: `channel:specialty:${track.id}`,
    kind: 'Specialty',
    name: track.name,
    nameAr: track.nameAr,
    tagline: track.tagline,
    taglineAr: track.taglineAr,
    description: track.description,
    lessons: track.lessons,
    quizSets: track.quizSets,
    deckCount: track.deckCount,
    trackId: track.id,
  }));

  // Core lessons grouped by their real levelName (6 groups).
  const byLevelName = new Map<string, Lesson[]>();
  for (const lesson of LESSONS) {
    const list = byLevelName.get(lesson.levelName) ?? [];
    list.push(lesson);
    byLevelName.set(lesson.levelName, list);
  }
  const core: DoctorChannel[] = Array.from(byLevelName.entries())
    .map(([levelName, lessons]) => {
      const first = lessons[0];
      return {
        id: `channel:core:${first.level}`,
        kind: 'Core' as ChannelKind,
        name: levelName,
        tagline: `Level ${first.level} · ${lessons.length} lesson${lessons.length === 1 ? '' : 's'}`,
        description: lessons.map((l) => l.title).join(' · '),
        lessons: lessons.map((l) => ({
          id: l.id,
          title: l.title,
          level: l.level,
          durationMin: l.durationMin,
          sectionCount: l.sections.length,
        })),
        quizSets: [],
        deckCount: 0,
      };
    })
    .sort((a, b) => a.lessons[0].level - b.lessons[0].level);

  return [...specialty, ...core];
}

export type ChannelFilter = 'All' | 'Specialty' | 'Core' | 'With Quiz';

export function filterChannels(
  channels: DoctorChannel[],
  query: string,
  filter: ChannelFilter,
): DoctorChannel[] {
  const q = query.trim().toLowerCase();
  return channels.filter((channel) => {
    if (filter === 'Specialty' && channel.kind !== 'Specialty') return false;
    if (filter === 'Core' && channel.kind !== 'Core') return false;
    if (filter === 'With Quiz' && channel.quizSets.length === 0) return false;
    if (q.length === 0) return true;
    return (
      channel.name.toLowerCase().includes(q) ||
      (channel.nameAr ?? '').toLowerCase().includes(q) ||
      channel.tagline.toLowerCase().includes(q) ||
      channel.lessons.some((l) => l.title.toLowerCase().includes(q))
    );
  });
}
