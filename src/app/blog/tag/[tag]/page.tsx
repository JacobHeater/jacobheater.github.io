import { Metadata } from 'next';
import { blogFlatMap } from '../../models/blog-map';
import { TagSearchClient } from './client';
import { DEFAULT_SHARE_IMAGE } from '@/app/site';

interface TagSearchProps {
  params: Promise<{ tag: string }>;
}

export function generateStaticParams() {
  const tags: string[] = [];
  blogFlatMap
    .map((entry) => entry.tags)
    .forEach((tagList) => {
      tagList.forEach((tag) => {
        if (!tags.includes(tag)) {
          tags.push(tag);
        }
      });
    });
  return tags.map((tag) => ({ tag }));
}

/**
 * Tag pages are just link lists, so they are kept out of search results. Their
 * links are still followed.
 */
export async function generateMetadata({
  params,
}: TagSearchProps): Promise<Metadata> {
  const tag = (await params).tag;
  const capitalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1);

  return {
    title: `${capitalizedTag} Blog Posts - Jacob Heater`,
    description: `Browse all blog posts tagged with "${capitalizedTag}" on Jacob Heater's blog. Topics include technology, software engineering, theology, and more.`,
    robots: { index: false, follow: true },
    keywords: [tag, 'blog', 'Jacob Heater', capitalizedTag],
    openGraph: {
      title: `${capitalizedTag} Blog Posts - Jacob Heater`,
      description: `Browse all blog posts tagged with "${capitalizedTag}" on Jacob Heater's blog.`,
      type: 'website',
      url: `https://jacobheater.com/blog/tag/${tag}`,
      images: [DEFAULT_SHARE_IMAGE],
    },
    twitter: {
      card: 'summary',
      title: `${capitalizedTag} Blog Posts - Jacob Heater`,
      description: `Browse all blog posts tagged with "${capitalizedTag}" on Jacob Heater's blog.`,
      images: [DEFAULT_SHARE_IMAGE],
    },
    alternates: {
      canonical: `https://jacobheater.com/blog/tag/${tag}`,
    },
  };
}

export default async function TagSearch({ params }: TagSearchProps) {
  return <TagSearchClient tag={(await params).tag} />;
}
