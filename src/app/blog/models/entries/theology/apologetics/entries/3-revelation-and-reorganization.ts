import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const revelationAndReorganizationEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/revelation-and-reorganization/content.md',
  description: 'A Framework for Knowledge Acquisition',
  path: '/theology/apologetics/revelation-and-reorganization',
  seoTitle: 'Revelation and Reorganization - A Framework for Knowledge',
  seoDescription:
    'A framework for knowledge acquisition: humans learn by revelation and create by reorganization, and reorganization depends on revelation.',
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
  title: 'Revelation and Reorganization',
  audio: {
    src: '/blog/theology/apologetics/revelation-and-reorganization/audio.mp3',
    durationSeconds: 506,
  },
};
