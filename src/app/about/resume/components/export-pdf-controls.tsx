'use client';

import { useCallback, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Switch from '@mui/material/Switch';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { useSearchParams } from 'next/navigation';
import { resume } from '../data/resume/resume';
import { Button } from '@/app/components/button';
import { switchSx } from '@/app/components/switch-styles';

// Uses useSearchParams, so it must be rendered inside a <Suspense> boundary.
// Keeping it separate from the page lets the resume content prerender to HTML.
export default function ExportPdfControls() {
  const searchParams = useSearchParams();
  const includePhoneInPdf = searchParams.get('phone')?.toLowerCase() === 'true';
  const [exporting, setExporting] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [optBeautified, setOptBeautified] = useState(false);
  const [optShowContract, setOptShowContract] = useState(false);
  const [optPageNumbers, setOptPageNumbers] = useState(false);
  const [exportStatus, setExportStatus] = useState<'idle' | 'working' | 'success' | 'error'>('idle');
  const [exportMessage, setExportMessage] = useState<string>('');

  const exportPdf = useCallback(async (beautified: boolean, showContract: boolean, showPageNumbers: boolean) => {
    setExporting(true);
    setExportStatus('working');
    setExportMessage('');
    try {
      const { pdf } = await import('@react-pdf/renderer');
      const { default: ResumeDocument } = beautified
        ? await import('./resume-pdf-beautified-document')
        : await import('./resume-pdf-document');
      const blob = await pdf(<ResumeDocument data={resume} includePhone={includePhoneInPdf} showContract={showContract} showPageNumbers={showPageNumbers} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Jacob_Heater_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportStatus('success');
      setExportMessage('PDF downloaded');
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Export failed', err);
      setExportStatus('error');
      setExportMessage('Export failed');
    } finally {
      setExporting(false);
    }
  }, [includePhoneInPdf]);

  return (
    <>
      <div className="no-print text-center mt-6 pb-8">
        <Button
          className="no-print"
          onClick={() => {
            setExportStatus('idle');
            setExportMessage('');
            setExportModalOpen(true);
          }}
          disabled={exporting}>
          Export PDF
        </Button>
      </div>

      <Dialog
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        fullWidth
        maxWidth="sm"
        PaperProps={{ className: `!bg-[var(--background)] !text-[var(--foreground)] !bg-none w-[95vw] sm:w-auto !rounded-xl !border !border-border !shadow-2xl` }}
        BackdropProps={{ className: 'backdrop-blur-sm' }}
      >
        <DialogTitle className="!font-semibold !text-xl !tracking-tight !pb-1">Export Options</DialogTitle>
        <DialogContent className="!pt-4">
          <div className="flex flex-col gap-3 w-full">
            <div className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border hover:bg-surface transition-colors duration-150">
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Beautified PDF</span>
                <span className="text-xs text-[var(--muted)]">Apply a modern, stylized design</span>
              </div>
              <Switch checked={optBeautified} onChange={(e) => setOptBeautified(e.target.checked)} sx={switchSx} />
            </div>

            <div className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border hover:bg-surface transition-colors duration-150">
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Show Contract on Roles</span>
                <span className="text-xs text-[var(--muted)]">Include contract notation on applicable experience</span>
              </div>
              <Switch checked={optShowContract} onChange={(e) => setOptShowContract(e.target.checked)} sx={switchSx} />
            </div>

            <div className="flex items-center justify-between gap-4 p-3 rounded-lg border border-border hover:bg-surface transition-colors duration-150">
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Show Page Numbers</span>
                <span className="text-xs text-[var(--muted)]">Add pagination to the footer</span>
              </div>
              <Switch checked={optPageNumbers} onChange={(e) => setOptPageNumbers(e.target.checked)} sx={switchSx} />
            </div>
          </div>
        </DialogContent>
        <DialogActions sx={{
          flexDirection: 'column',
          alignItems: 'center',
          '@media (min-width: 640px)': {
            flexDirection: 'row',
            justifyContent: 'flex-end',
          },
          gap: '8px',
          padding: '24px',
          paddingTop: '8px',
          '& > :not(:first-of-type)': {
            marginLeft: 0,
          }
        }}>
          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={() => setExportModalOpen(false)}>
            Cancel
          </Button>
          <Button
            className="w-full sm:w-auto"
            disabled={exporting}
            onClick={() => exportPdf(optBeautified, optShowContract, optPageNumbers)}>
            {exporting ? 'Generating…' : 'Export'}
            {exportStatus === 'success' && (
              <CheckIcon fontSize="small" aria-hidden="true" />
            )}
            {exportStatus === 'error' && (
              <CloseIcon fontSize="small" aria-hidden="true" />
            )}
          </Button>
        </DialogActions>

        {exportStatus !== 'idle' && (
          <div className="px-6 pb-6 -mt-2">
            <p className={`text-sm text-center font-medium ${exportStatus === 'success' ? 'text-green-500 dark:text-green-400' : exportStatus === 'working' ? 'text-amber-500 dark:text-amber-400' : 'text-red-500 dark:text-red-400'}`}>
              {exportMessage}
            </p>
          </div>
        )}
      </Dialog>
    </>
  );
}
