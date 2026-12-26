import { Metadata } from 'next';
import { BlogRenderer } from '../components/blog-renderer';
import { blogEntryErd } from '../models/blog-map';
import { BlogEntry } from '../models/blog-entry';
import { DEFAULT_SHARE_IMAGE, SITE_AUTHOR, SITE_URL } from '@/app/site';
import fs from 'fs';
import path from 'path';

interface BlogEntryPageProps {
  params: Promise<{ entry: string[] }>;
}

function toIsoDate(date: { year: number; month: number; day: number }) {
  return new Date(Date.UTC(date.year, date.month - 1, date.day)).toISOString();
}

function entryTitle(blogEntry: BlogEntry) {
  return blogEntry.seoTitle ?? `${blogEntry.title} - ${SITE_AUTHOR}`;
}

function entryDescription(blogEntry: BlogEntry) {
  return (
    blogEntry.seoDescription ??
    blogEntry.description ??
    `Read ${blogEntry.title} on ${SITE_AUTHOR}'s blog.`
  );
}

/** BlogPosting + BreadcrumbList structured data for search engines. */
function entryJsonLd(blogEntry: BlogEntry) {
  const url = `${SITE_URL}/blog${blogEntry.path}`;
  const ancestors: BlogEntry[] = [];
  for (
    let parent = blogEntryErd.getParent(blogEntry);
    parent;
    parent = blogEntryErd.getParent(parent)
  ) {
    ancestors.unshift(parent);
  }
  const breadcrumbs = [
    { name: 'Blog', item: `${SITE_URL}/blog` },
    ...ancestors.map((ancestor) => ({
      name: ancestor.title,
      item: `${SITE_URL}/blog${ancestor.path}`,
    })),
    { name: blogEntry.title, item: url },
  ];
  const series = ancestors[ancestors.length - 1];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        mainEntityOfPage: url,
        url,
        headline: blogEntry.title,
        description: entryDescription(blogEntry),
        datePublished: toIsoDate(blogEntry.publicationDate),
        dateModified: toIsoDate(
          blogEntry.lastUpdatedDate ?? blogEntry.publicationDate
        ),
        inLanguage: 'en',
        keywords: (blogEntry.keywords ?? blogEntry.tags).join(', '),
        image: blogEntry.ogImage ?? DEFAULT_SHARE_IMAGE.url,
        author: { '@type': 'Person', name: SITE_AUTHOR, url: SITE_URL },
        publisher: { '@type': 'Person', name: SITE_AUTHOR, url: SITE_URL },
        isPartOf: series
          ? {
              '@type': 'CreativeWorkSeries',
              name: series.title,
              url: `${SITE_URL}/blog${series.path}`,
            }
          : undefined,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.item,
        })),
      },
    ],
  };
}

export function generateStaticParams() {
  return blogEntryErd.getAllEntries().map((entry) => ({
    entry: entry.path.split('/').slice(1),
  }));
}

export async function generateMetadata({
  params,
}: BlogEntryPageProps): Promise<Metadata> {
  const entry = (await params).entry;
  const entryPath = `/${entry.join('/')}`;
  const blogEntry = blogEntryErd.getEntryByPath(entryPath);

  if (!blogEntry) {
    return {
      title: 'Blog Entry Not Found - Jacob Heater',
    };
  }

  const title = entryTitle(blogEntry);
  const description = entryDescription(blogEntry);
  const keywords =
    blogEntry.keywords ?? blogEntry.tags.concat(['blog', SITE_AUTHOR]);
  const url = `${SITE_URL}/blog${blogEntry.path}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: SITE_AUTHOR }],
    openGraph: {
      title,
      description,
      type: 'article',
      url,
      publishedTime: toIsoDate(blogEntry.publicationDate),
      modifiedTime: blogEntry.lastUpdatedDate
        ? toIsoDate(blogEntry.lastUpdatedDate)
        : undefined,
      authors: [SITE_AUTHOR],
      tags: blogEntry.tags,
      images: blogEntry.ogImage
        ? [{ url: blogEntry.ogImage, alt: title }]
        : [DEFAULT_SHARE_IMAGE],
    },
    twitter: {
      card: blogEntry.twitterImage ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [
        blogEntry.twitterImage ?? blogEntry.ogImage ?? DEFAULT_SHARE_IMAGE,
      ],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogEntryPage({ params }: BlogEntryPageProps) {
  const entry = (await params).entry;
  const entryPath = `/${entry.join('/')}`;
  const blogEntry = blogEntryErd.getEntryByPath(entryPath);

  if (!blogEntry) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl">Blog entry not found</div>
      </div>
    );
  }

  const filePath = path.join(
    process.cwd(),
    'src',
    blogEntry.contentPath.replace('/blog/content/', '/blog/')
  );
  const rawContent = fs.readFileSync(filePath, 'utf-8');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(entryJsonLd(blogEntry)).replace(
            /</g,
            '\\u003c'
          ),
        }}
      />
      <BlogRenderer blog={blogEntry} content={rawContent} />
    </>
  );
}
