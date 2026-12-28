'use client';

import { useParams } from 'next/navigation';
import { blogFlatMap } from '../../models/blog-map';
import SearchIcon from '@mui/icons-material/Search';
import { TextLink } from '@/app/components/text-link';
import { PageTitle } from '@/app/components/typography';
import { RenderFlat } from '../../components/blog-tree-renderer';

export function TagSearchClient({ tag }: { tag: string }) {
  const params = useParams();

  if (tag) {
    const matchingEntries = blogFlatMap
      .filter((entry) => entry.tags?.includes(params.tag as string))
      .map((entry) => {
        const clone = structuredClone(entry);
        return clone;
      });

    if (matchingEntries.length === 0) {
      return (
        <>
          <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-2xl text-center">
            No entries found for tag &quot;{params.tag}&quot; 🥴
            <div className="my-10">
              <TextLink href="/blog">Go back to blog home</TextLink>
            </div>
          </div>
        </>
      );
    }

    return (
      <div className="flex flex-col">
        <PageTitle className="flex items-center gap-2 py-5">
          <SearchIcon aria-hidden="true" fontSize="large" />
          <span>Blog Entries by Tag &quot;{params.tag}&quot;</span>
        </PageTitle>
        <RenderFlat entries={matchingEntries} />
      </div>
    );
  } else {
    return <div>Tag {params.tag} not found.</div>;
  }
}
