import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const apologeticsTldrEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 6, day: 1 },
  lastUpdatedDate: { year: 2026, month: 6, day: 2 },
  contentPath: '/blog/content/theology/apologetics/tldr/content.md',
  description:
    'A condensed overview of the apologetics series and its core argument',
  path: '/theology/apologetics/tldr',
  seoTitle: 'Can Humans Invent God? The Apologetics Series in Brief',
  seoDescription:
    'A condensed overview of my twelve-part apologetics series and its core argument: humans cannot invent a transcendent God.',
  tags: [
    'theology',
    'apologetics',
    'faith',
    'belief',
    'reason',
    'knowledge',
    'truth',
    'summary',
  ],
  title: 'TL;DR',
  audio: {
    src: '/blog/theology/apologetics/tldr/audio.mp3',
    durationSeconds: 628,
  },
};
