import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const canHumansInventGodEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/can-humans-invent-god/content.md',
  description: 'The empirical and logical impossibility of a manufactured transcendence',
  path: '/theology/apologetics/can-humans-invent-god',
  seoTitle: 'Can Humans Invent God? The Argument from Transcendence',
  seoDescription:
    'Why a transcendent God cannot be a human invention: the empirical and logical impossibility of a manufactured transcendence.',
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
  title: 'Can Humans Invent God?',
  audio: {
    src: '/blog/theology/apologetics/can-humans-invent-god/audio.mp3',
    durationSeconds: 457,
  },
};
