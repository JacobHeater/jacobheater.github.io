import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const madeInHisImageEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/made-in-his-image/content.md',
  description: 'The unique spiritual nature of humans in creation',
  path: '/theology/apologetics/made-in-his-image',
  seoTitle: 'Made in His Image - What the Image of God Means',
  seoDescription:
    'The unique spiritual nature of humans in creation, the meaning of tselem in Genesis, and why humans can perceive a transcendent God.',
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
  title: 'Made in His Image',
  audio: {
    src: '/blog/theology/apologetics/made-in-his-image/audio.mp3',
    durationSeconds: 832,
  },
};
