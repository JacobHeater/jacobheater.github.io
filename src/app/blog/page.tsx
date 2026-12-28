import { Metadata } from 'next';
import { blogEntryErd } from './models/blog-map';
import { RenderTree } from './components/blog-tree-renderer';
import { BlogSearch } from './components/blog-search';
import { HtmlTitle } from '../components/html-title';
import { DEFAULT_SHARE_IMAGE } from '@/app/site';
import { PageTitle, SectionTitle } from '@/app/components/typography';

export const metadata: Metadata = {
  title: 'Blog - Jacob Heater',
  description:
    "Explore Jacob Heater's blog covering technology, software engineering, theology, apologetics, rational faith, and more. Insights on system design, leadership, and development practices.",
  keywords: [
    'blog',
    'technology',
    'software engineering',
    'theology',
    'apologetics',
    'rational faith',
    'system design',
    'leadership',
    'programming',
    'web development',
    'Jacob Heater',
  ],
  openGraph: {
    title: 'Blog - Jacob Heater',
    description:
      "Explore Jacob Heater's blog covering technology, software engineering, theology, apologetics, rational faith, and more.",
    type: 'website',
    url: 'https://jacobheater.com/blog',
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: 'summary',
    title: 'Blog - Jacob Heater',
    description:
      "Explore Jacob Heater's blog covering technology, software engineering, theology, apologetics, rational faith, and more.",
    images: [DEFAULT_SHARE_IMAGE],
  },
  alternates: {
    canonical: 'https://jacobheater.com/blog',
  },
};

export default function Blog() {
  return (
    <div className="flex flex-col">
      <HtmlTitle title="Blog - Jacob Heater" />
      <PageTitle className="py-5">My Blog</PageTitle>
      <div className="my-8">
        <p className="text-lg">
          Welcome to my blog! Here you&apos;ll find a range of topics from
          technology to theology, to culinary adventures and coffee, and
          everything in between. Thank you for reading!
        </p>
        <p className="pt-4 text-sm text-muted">
          The thoughts and opinions expressed here are my own and do not
          necessarily reflect those of my employer or any affiliated
          organizations.
        </p>
      </div>
      <SectionTitle>Blog Entries</SectionTitle>
      <div className="mt-4">
        <BlogSearch>
          {blogEntryErd.getRootEntries().map((root) => (
            <RenderTree key={root.id} entry={root} level={0} />
          ))}
        </BlogSearch>
      </div>
    </div>
  );
}
