import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const godChoseUsEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/god-chose-us/content.md',
  description: 'Answering the seven myths, and why God chose to make himself known',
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
};
