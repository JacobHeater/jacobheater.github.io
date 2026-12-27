import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const canHumansInventGodEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/can-humans-invent-god/content.md',
  description: 'Where did the idea of a transcendent Creator come from?',
  path: '/theology/apologetics/can-humans-invent-god',
  seoTitle: 'Can Humans Invent God? The Argument from Transcendence',
  seoDescription:
    'Where the idea of a transcendent Creator came from, and why the claim that humans invented him has not been substantiated.',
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
};
