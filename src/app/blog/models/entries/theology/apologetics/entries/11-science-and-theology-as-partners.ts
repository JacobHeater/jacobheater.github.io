import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const scienceAndTheologyAsPartnersEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  contentPath:
    '/blog/content/theology/apologetics/science-and-theology-as-partners/content.md',
  description: 'Harmonizing scientific discovery with theological truth',
  path: '/theology/apologetics/science-and-theology-as-partners',
  seoTitle: 'Science and Theology as Partners - Are Science and God Compatible?',
  seoDescription:
    'Harmonizing scientific discovery with theological truth, and why science and belief in God are not incompatible.',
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
  title: 'Science and Theology as Partners',
  audio: {
    src: '/blog/theology/apologetics/science-and-theology-as-partners/audio.mp3',
    durationSeconds: 1019,
  },
};
