import { BlogEntry } from '@/app/blog/models/blog-entry';
import { uuid } from '@/app/utils/uuid';

export const theProblemWithNaturalismEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 2 },
  lastUpdatedDate: { year: 2026, month: 12, day: 27 },
  contentPath:
    '/blog/content/theology/apologetics/the-problem-with-naturalism/content.md',
  description: 'Why naturalism is not the neutral position',
  seoTitle: 'The Problem with Naturalism - Christian Apologetics Rebuttal',
  seoDescription:
    'A Christian apologetics critique of naturalism: the method versus the belief, circular reasoning, and why naturalism is not the neutral default.',
  keywords: [
    'Christian apologetics',
    'naturalism rebuttal',
    'critique of naturalism',
    'faith and reason',
    'apologetics',
    'transcendent knowledge',
    'naturalism',
  ],
  path: '/theology/apologetics/the-problem-with-naturalism',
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
  title: 'The Problem with Naturalism',
};
