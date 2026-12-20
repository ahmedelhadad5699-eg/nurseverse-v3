// Lesson mind map (owner directive 2026-12-11: «اعمل مايند ماب بعد كل درس»).
// Derived verbatim from the lesson itself — section titles, their key
// points and the case escalate list. Nothing clinical is written here;
// the map only rearranges what the lesson already says, English first
// with the Arabic directly underneath.
import type { Lesson } from '../data/types';

export interface MindMapNode {
  en: string;
  ar?: string;
}

export interface MindMapBranch {
  id: string;
  kind: 'section' | 'escalate';
  title: MindMapNode;
  nodes: MindMapNode[];
}

export interface LessonMindMap {
  center: MindMapNode;
  branches: MindMapBranch[];
}

const MAX_NODES_PER_BRANCH = 3;

export function lessonMindMap(lesson: Lesson): LessonMindMap {
  const branches: MindMapBranch[] = [];
  lesson.sections.forEach((section, index) => {
    const nodes = (section.keyPoints ?? [])
      .map((en, i) => ({ en: en.trim(), ar: section.keyPointsAr?.[i]?.trim() || undefined }))
      .filter((node) => node.en.length > 0)
      .slice(0, MAX_NODES_PER_BRANCH);
    if (!section.title?.trim() || nodes.length === 0) return;
    branches.push({
      id: `${lesson.id}-branch-${index}`,
      kind: 'section',
      title: { en: section.title.trim(), ar: section.titleAr?.trim() || undefined },
      nodes,
    });
  });
  const escalate = (lesson.caseStudy?.escalate ?? [])
    .map((item) => ({ en: item.en.trim(), ar: item.ar?.trim() || undefined }))
    .filter((node) => node.en.length > 0)
    .slice(0, MAX_NODES_PER_BRANCH);
  if (escalate.length > 0) {
    branches.push({
      id: `${lesson.id}-branch-escalate`,
      kind: 'escalate',
      title: { en: 'Escalate — act now', ar: 'التصعيد — تصرّف الآن' },
      nodes: escalate,
    });
  }
  return {
    center: { en: lesson.title, ar: lesson.subtitleAr?.trim() || undefined },
    branches,
  };
}
