import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theGodWhoSpeaksEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/the-god-who-speaks/content.md',
  description: 'Examples of sensory revelation in Scripture',
  path: '/theology/apologetics/the-god-who-speaks',
  seoTitle: 'The God Who Speaks - Sensory Revelation in Scripture',
  seoDescription:
    'Examples of sensory revelation in Scripture: God in the garden, the burning bush, the whirlwind, and the voice from heaven.',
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
  title: 'The God Who Speaks',
};
