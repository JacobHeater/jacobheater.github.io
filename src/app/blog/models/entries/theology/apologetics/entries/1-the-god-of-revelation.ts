import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theGodOfRevelationEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath: '/blog/content/theology/apologetics/the-god-of-revelation/content.md',
  description: 'A rigorous, evidence-based, logical, and empirical defense of the Christian faith',
  path: '/theology/apologetics/the-god-of-revelation',
  seoTitle: 'The God of Revelation - A Rational Defense of Christian Faith',
  seoDescription:
    'Introduction to a twelve-part apologetics series defending belief in the God of the Bible through logic, reason, and empirical observation.',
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
    'logos',
  ],
  title: 'The God of Revelation',
  audio: {
    src: '/blog/theology/apologetics/the-god-of-revelation/audio.mp3',
    durationSeconds: 343,
  },
};
