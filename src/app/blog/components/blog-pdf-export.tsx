'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import { Button } from '@/app/components/button';
import { BlogPdfEntry, blogPdfDataUrl, PdfNode } from '../models/blog-pdf';

interface BlogPdfExportProps {
  /** The entry to export, or a series with its parent entry first. */
  entries: BlogPdfEntry[];
  series?: boolean;
  /** `section` adds a heading and a line of text around the button. */
  variant?: 'button' | 'section';
  className?: string;
}

type ExportStatus = 'idle' | 'working' | 'success' | 'error';

/**
 * Downloads a blog entry or series as a PDF. The PDF library, the document and
 * the entry text all load on click, so they add nothing to the page itself.
 */
export function BlogPdfExport({
  entries,
  series = false,
  variant = 'button',
  className,
}: BlogPdfExportProps) {
  const [status, setStatus] = useState<ExportStatus>('idle');
  const working = useRef(false);

  // The button exports again on the next click, so its label goes back.
  useEffect(() => {
    if (status !== 'success') return;
    const timer = setTimeout(() => setStatus('idle'), 4000);
    return () => clearTimeout(timer);
  }, [status]);

  const exportPdf = useCallback(async () => {
    if (working.current) return;
    working.current = true;
    setStatus('working');
    try {
      const [{ pdf }, { default: BlogPdfDocument }, sections] =
        await Promise.all([
          import('@react-pdf/renderer'),
          import('./blog-pdf-document'),
          Promise.all(
            entries.map(async (entry) => {
              const response = await fetch(blogPdfDataUrl(entry));
              if (!response.ok) {
                throw new Error(`No PDF data for ${entry.path}`);
              }
              return { entry, nodes: (await response.json()) as PdfNode[] };
            })
          ),
        ]);
      const blob = await pdf(
        <BlogPdfDocument
          sections={sections}
          series={series}
          origin={window.location.origin}
        />
      ).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${entries[0].path.split('/').pop()}${series ? '-series' : ''}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatus('success');
    } catch (err) {
      console.error('Export failed', err);
      setStatus('error');
    } finally {
      working.current = false;
    }
  }, [entries, series]);

  const button = (
    <Button
      variant="secondary"
      size="sm"
      className={`aria-disabled:opacity-50 ${variant === 'button' ? `no-print ${className ?? ''}` : ''}`}
      aria-disabled={status === 'working'}
      onClick={exportPdf}>
      {status === 'success' ? (
        <CheckIcon fontSize="small" aria-hidden="true" />
      ) : status === 'error' ? (
        <CloseIcon fontSize="small" aria-hidden="true" />
      ) : (
        <PictureAsPdfOutlinedIcon fontSize="small" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {status === 'working'
          ? 'Generating…'
          : status === 'error'
            ? 'Export failed. Retry'
            : status === 'success'
              ? 'PDF downloaded'
              : 'Export PDF'}
      </span>
    </Button>
  );

  if (variant === 'button') {
    return button;
  }

  return (
    <section
      aria-label="Export to PDF"
      className={`no-print flex flex-col gap-3 rounded-xl border border-border p-5 sm:flex-row sm:items-center sm:justify-between ${className ?? ''}`}>
      <div>
        <h2 className="font-semibold text-foreground">Export to PDF</h2>
        <p className="text-sm text-muted">
          {series
            ? 'Download the whole series as one PDF.'
            : 'Download this entry as a PDF.'}
        </p>
      </div>
      <div className="shrink-0">{button}</div>
    </section>
  );
}
