import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theLimitsOfHumanCreativityEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/the-limits-of-human-creativity/content.md',
  description: 'Why We Can Reorganize but Not Transcend',
  path: '/theology/apologetics/the-limits-of-human-creativity',
  seoTitle: 'The Limits of Human Creativity - Math, Music, and Art',
  seoDescription:
    'Why human creativity can reorganize nature but not transcend it, tested against mathematics, music, and art.',
  tags: [
    'theology',
    'faith',
    'belief',
    'christianity',
    'reason',
    'apologetics',
    'philosophy',
    'knowledge',
    'truth',
    'epistemology',
    'logos',
  ],
  title: 'The Limits of Human Creativity',
  audio: {
    src: '/blog/theology/apologetics/the-limits-of-human-creativity/audio.mp3',
    durationSeconds: 536,
  },
};
