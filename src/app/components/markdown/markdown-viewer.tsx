import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import 'katex/dist/katex.min.css';
import Image from 'next/image';
import { DividerBar } from '@/app/about/resume/components/divider-bar';
import { Tooltip } from '@/app/components/tooltip/tooltip';

interface CodeBlockProps {
  children?: React.ReactNode;
}

/**
 * Fenced code block wrapper. react-markdown renders fenced blocks as
 * <pre><code>; inline code is a bare <code> (styled in globals.css via
 * `.markdown-body :not(pre) > code`).
 */
function CodeBlock({ children }: CodeBlockProps) {
  return (
    <pre className="p-4 overflow-x-auto rounded bg-[var(--code-bg)] text-[var(--code-fg)]">
      {children}
    </pre>
  );
}

export function MarkdownViewer({ children }: { children: React.ReactNode }) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        skipHtml={false}
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          p: ({ ...props }) => <div className="my-4" {...props} />,
          hr: ({ ...props }) => <DividerBar {...props} />,
          pre: ({ children: preChildren }) => (
            <CodeBlock>{preChildren}</CodeBlock>
          ),
          code: ({ className, children: codeChildren }) => (
            <code className={className}>{codeChildren}</code>
          ),
          table: ({ ...props }) => (
            <table
              className="table-auto border-collapse border border-[var(--gray-600)] w-full"
              {...props}
            />
          ),
          abbr: ({ title, children: abbrChildren }) => (
            <Tooltip text={title || ''} autoCloseDelay={false}>
              <span className="border-b border-dotted border-[var(--accent)] cursor-help">
                {abbrChildren}
              </span>
            </Tooltip>
          ),
          tr: ({ ...props }) => (
            <tr className="even:bg-[var(--gray-100)]" {...props} />
          ),
          th: ({ ...props }) => (
            <th
              className="border px-4 py-2 bg-[var(--gray-300)] border-[var(--gray-500)]"
              {...props}
            />
          ),
          td: ({ ...props }) => (
            <td className="border px-4 py-2 border-[var(--gray-500)]" {...props} />
          ),
          blockquote: ({ ...props }) => <blockquote className="ml-4" {...props} />,
          // Headings, lists, and links use prose spacing; colors/sizes come
          // from the .markdown-body rules in globals.css.
          a: ({ ...props }) => (
            <a target="_blank" rel="noopener noreferrer" {...props} />
          ),
          img: ({ ...props }) => (
            <Image
              src={props.src as string}
              alt={props.alt as string}
              width={500}
              height={500}
              className="w-[90vw] md:w-[50vw] mx-auto my-4"
              priority
              unoptimized
            />
          ),
        }}>
        {children as string}
      </ReactMarkdown>
    </div>
  );
}
