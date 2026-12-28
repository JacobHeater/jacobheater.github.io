import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theLimitsOfHumanCreativityEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/the-limits-of-human-creativity/content.md',
  description: 'What human creativity has been shown to do',
  path: '/theology/apologetics/the-limits-of-human-creativity',
  seoTitle: 'The Limits of Human Creativity - Math, Music, and Art',
  seoDescription:
    'What human creativity has been shown to do: reorganize nature without exceeding it, tested against mathematics, music, and art.',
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
};
