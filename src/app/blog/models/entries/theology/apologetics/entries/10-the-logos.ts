import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theLogosEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/the-logos/content.md',
  description: 'Christ, The Logos, from which all things were made from speaking',
  path: '/theology/apologetics/the-logos',
  seoTitle: 'Christ, The Logos - The Word of God in John 1',
  seoDescription:
    'Christ, the Logos, through whom all things were made: the Word who spoke creation into existence and became flesh.',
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
  title: 'Christ, The Logos',
  audio: {
    src: '/blog/theology/apologetics/the-logos/audio.mp3',
    durationSeconds: 1122,
  },
};
