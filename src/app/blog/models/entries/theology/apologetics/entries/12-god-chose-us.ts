import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const godChoseUsEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/god-chose-us/content.md',
  description: 'Thankful that God chose us to receive His revelation and for giving us minds to comprehend it',
  path: '/theology/apologetics/god-chose-us',
  seoTitle: 'God Chose Us - The Life, Death, and Resurrection of Christ',
  seoDescription:
    'The conclusion of the apologetics series: God chose us to receive His revelation, shown in the life, death, and resurrection of Christ.',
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
  title: 'God Chose Us',
  audio: {
    src: '/blog/theology/apologetics/god-chose-us/audio.mp3',
    durationSeconds: 1536,
  },
};
