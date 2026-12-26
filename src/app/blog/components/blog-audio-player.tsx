import { BlogAudio } from '../models/blog-entry';

interface BlogAudioPlayerProps {
  audio: BlogAudio;
  title: string;
}

/** The browser's own audio player. Nothing downloads until the reader hits play. */
export function BlogAudioPlayer({ audio, title }: BlogAudioPlayerProps) {
  const minutes = Math.max(1, Math.round(audio.durationSeconds / 60));

  return (
    <div className="not-prose no-print mb-8 rounded-xl border border-border bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
        <span className="font-medium text-foreground">
          Listen to this post ({minutes} min)
        </span>
        <span className="text-muted">Read by an AI voice</span>
      </div>
      <audio
        controls
        preload="none"
        src={audio.src}
        aria-label={`Audio of ${title}`}
        className="block w-full scheme-light dark:scheme-dark"
      />
    </div>
  );
}
