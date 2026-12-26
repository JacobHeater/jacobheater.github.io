export interface BlogAudio {
  /** Path of the MP3 under `public/`. */
  src: string;
  durationSeconds: number;
}

export interface BlogEntry {
  id: string;
  publicationDate: {
    year: number;
    month: number;
    day: number;
  };
  lastUpdatedDate?: {
    year: number;
    month: number;
    day: number;
  };
  title: string;
  path: string;
  description?: string;
  contentPath: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  ogImage?: string;
  twitterImage?: string;
  /** A narrated version of the post. */
  audio?: BlogAudio;
}
