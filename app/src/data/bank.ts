import rawBank from './questionBank.json';
import type { ChapterMeta, QuestionBank, TopicMeta } from '../types/quiz';

export const questionBank = rawBank as QuestionBank;

export const DOMAINS = [
  { id: 1, name: 'Describe Cloud Concepts', weight: '25–30%', examTargetCount: 14 },
  { id: 2, name: 'Describe Azure Architecture and Services', weight: '35–40%', examTargetCount: 19 },
  { id: 3, name: 'Describe Azure Management and Governance', weight: '30–35%', examTargetCount: 17 },
] as const;

export function getChapterMeta(chapterNumber: number): ChapterMeta | undefined {
  return questionBank.chapters.find((c) => c.number === chapterNumber);
}

export function getTopicMeta(topicId: string): TopicMeta | undefined {
  for (const ch of questionBank.chapters) {
    const found = ch.topics.find((t) => t.id === topicId);
    if (found) return found;
  }
  return undefined;
}
