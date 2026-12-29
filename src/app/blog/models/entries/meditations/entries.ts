import { BlogEntry } from '../../blog-entry';
import { uuid } from '@/app/utils/uuid';

export const meditationsEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 10 },
  title: 'Meditations',
  path: '/meditations',
  seoTitle: 'Meditations - Christian Reflections on Life',
  seoDescription:
    'Reflections and life perspectives on what I have learned along the way, shared to help you overcome hardships.',
  description: 'Reflections and life perspectives on various topics.',
  contentPath: '/blog/content/meditations/content.md',
  tags: ['meditation', 'reflection', 'personal-growth'],
};

export const sufferingEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 10 },
  title: 'Suffering',
  path: '/meditations/suffering',
  seoTitle: 'Suffering - Christian Meditations on Pain and Faith',
  seoDescription:
    'Christian meditations on the nature and purpose of suffering, and how our suffering unites us with Christ.',
  description: 'Explorations on the nature and purpose of suffering.',
  contentPath: '/blog/content/meditations/suffering/content.md',
  tags: ['suffering', 'christianity', 'theology', 'faith'],
};

export const whyWouldINotSufferEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 2, day: 10 },
  title: 'Why would I not suffer?',
  path: '/meditations/suffering/why-would-i-not-suffer',
  seoTitle: 'Why Would I Not Suffer? A Christian View of Suffering',
  description: 'A Christian perspective on embracing suffering as part of faith.',
  contentPath: '/blog/content/meditations/suffering/why-would-i-not-suffer/content.md',
  tags: ['suffering', 'christianity', 'faith', 'theology', 'meditation'],
};

export const aBlankSlateEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 3, day: 14 },
  title: 'A Blank Slate',
  path: '/meditations/suffering/a-blank-slate',
  seoTitle: 'A Blank Slate - Suffering, Vulnerability, and Forgiveness',
  description:
    'A meditation on how to integrate pain and suffering through vulnerability, forgiveness, and Christian hope to lead an impactful life through your testimony.',
  contentPath: '/blog/content/meditations/suffering/a-blank-slate/content.md',
  tags: ['suffering', 'christianity', 'faith', 'forgiveness', 'meditation', 'testimony', 'vulnerability'],
};

export const resistanceIsFutileEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 12, day: 10 },
  title: 'Resistance Is Futile',
  path: '/meditations/suffering/resistance-is-futile',
  seoTitle: 'Resistance Is Futile - Choosing Suffering Over Comfort',
  description: 'A Christian perspective on choosing suffering over comfort.',
  contentPath: '/blog/content/meditations/suffering/resistance-is-futile/content.md',
  tags: ['suffering', 'christianity', 'faith', 'meditation', 'surrender'],
};

export const politicsEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 12, day: 28 },
  title: 'Politics',
  path: '/meditations/politics',
  seoTitle: 'Politics - Christian Meditations on Faith and Government',
  description: 'Christian meditations on politics, government, and faith.',
  contentPath: '/blog/content/meditations/politics/content.md',
  tags: ['politics', 'christianity', 'theology', 'faith'],
};

export const conflatingSecularAndTheologicalMandatesEntry: BlogEntry = {
  id: uuid(),
  publicationDate: { year: 2026, month: 12, day: 28 },
  title: 'Conflating Secular and Theological Mandates',
  path: '/meditations/politics/conflating-secular-and-theological-mandates',
  seoTitle: 'Conflating Secular and Theological Mandates',
  description:
    'A Christian perspective on personal responsibility and hiding behind politics.',
  contentPath:
    '/blog/content/meditations/politics/conflating-secular-and-theological-mandates/content.md',
  tags: ['politics', 'christianity', 'faith', 'theology', 'meditation'],
};
