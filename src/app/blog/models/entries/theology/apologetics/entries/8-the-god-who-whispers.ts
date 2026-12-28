import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theGodWhoWhispersEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/the-god-who-whispers/content.md',
  description: 'Examples of spiritual revelation in Scripture',
  path: '/theology/apologetics/the-god-who-whispers',
  seoTitle: 'The God Who Whispers - Spiritual Revelation in Scripture',
  seoDescription:
    "Examples of spiritual revelation in Scripture: Jacob's ladder, Joseph's dream, Daniel and Nebuchadnezzar, and the still small voice.",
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
  title: 'The God Who Whispers',
};
