import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Copy, Download, FileUp, RotateCcw, StickyNote, X } from 'lucide-react';
import { useModalDialog } from '../../hooks/useModalDialog';
import {
  MAX_BACKUP_BYTES,
  MAX_NOTES_LENGTH,
  exportBackupJson,
  parseBackupJson,
} from '../../lib/storage';
import type { PersistedGuideState } from '../../types/guide';

interface BackupModalProps {
  open: boolean;
  state: PersistedGuideState;
  onClose: () => void;
  onReplaceState: (next: PersistedGuideState) => void;
  onUpdateNotes: (notes: string) => void;
  onResetProgress: () => void;
}

export function BackupModal({
  open,
  state,
  onClose,
  onReplaceState,
  onUpdateNotes,
  onResetProgress,
}: BackupModalProps) {
  const [importText, setImportText] = useState('');
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useModalDialog({
    open,
    containerRef: dialogRef,
    onClose,
  });

  useEffect(() => {
    if (!open) return;
    setFeedback(null);
    setConfirmReset(false);
  }, [open]);

  if (!open) return null;

  const checkedCount = Object.values(state.checked).filter(Boolean).length;

  function handleDownload() {
    try {
      const json = exportBackupJson(state);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ff1-four-crystals-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setFeedback({ kind: 'ok', text: 'Backup file downloaded.' });
    } catch (err) {
      setFeedback({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Unable to export backup JSON.',
      });
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(exportBackupJson(state));
      setFeedback({ kind: 'ok', text: 'Backup JSON copied to clipboard.' });
    } catch {
      setFeedback({ kind: 'err', text: 'Clipboard unavailable in this browser context. Use Download Backup instead.' });
    }
  }

  function applyBackup(raw: string) {
    const parsed = parseBackupJson(raw);
    if (!parsed.ok) {
      setFeedback({ kind: 'err', text: parsed.error });
      return;
    }
    onReplaceState(parsed.state);
    setImportText('');
    setFeedback({
      kind: 'ok',
      text: `Restored backup with ${Object.values(parsed.state.checked).filter(Boolean).length} checked entries.`,
    });
  }

  function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      setFeedback({ kind: 'err', text: 'This backup file exceeds the 1 MB maximum size.' });
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        applyBackup(reader.result);
      }
    };
    reader.onerror = () => {
      setFeedback({ kind: 'err', text: 'Could not read the selected backup file.' });
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div
      className="ff-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Backup, Restore, and Adventurer Notes"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="ff-window flex max-h-[86vh] w-full max-w-xl flex-col overflow-hidden"
      >
        <div className="ff-window-header flex items-center justify-between px-4 py-3">
          <h2 className="font-display text-base font-bold text-white">
            Save Backup &amp; Adventurer Notes
          </h2>
          <button type="button" onClick={onClose} className="ff-rail-btn px-2 py-1" aria-label="Close backup modal">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-5 text-sm">
          {/* Export */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-ink">Export Progress</h3>
              <span className="font-mono text-xs text-ink-muted">{checkedCount} items checked</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={handleDownload} className="ff-btn ff-btn-primary">
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download JSON Backup</span>
              </button>
              <button type="button" onClick={handleCopy} className="ff-btn">
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy JSON</span>
              </button>
            </div>
          </section>

          {/* Import */}
          <section className="space-y-2 border-t ff-divider pt-4">
            <h3 className="font-display text-sm font-bold text-ink">Restore Backup</h3>
            <div className="flex flex-wrap items-center gap-2">
              <label className="ff-btn cursor-pointer">
                <FileUp className="h-4 w-4" aria-hidden="true" />
                <span>Choose JSON File</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileUpload}
                  className="sr-only"
                />
              </label>
            </div>
            <textarea
              rows={3}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Or paste exported backup JSON here..."
              className="ff-input font-mono text-xs"
              aria-label="Paste backup JSON"
            />
            <button
              type="button"
              disabled={!importText.trim()}
              onClick={() => applyBackup(importText)}
              className="ff-btn ff-btn-navy"
            >
              Restore Pasted JSON
            </button>
          </section>

          {/* Adventurer's Notes */}
          <section className="space-y-2 border-t ff-divider pt-4">
            <div className="flex items-center justify-between">
              <label htmlFor="ff1-notes" className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                <StickyNote className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Party &amp; Run Notes</span>
              </label>
              <span className="font-mono text-xs text-ink-muted">
                {state.notes.length} / {MAX_NOTES_LENGTH}
              </span>
            </div>
            <textarea
              id="ff1-notes"
              rows={4}
              maxLength={MAX_NOTES_LENGTH}
              value={state.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder="Track your party jobs, missing bestiary floors, or spell purchases..."
              className="ff-input text-xs"
            />
          </section>

          {/* Reset */}
          <section className="space-y-2 border-t ff-divider pt-4">
            <h3 className="font-display text-sm font-bold text-red-700 dark:text-red-300">
              Reset Checklist
            </h3>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="ff-btn text-red-700 dark:text-red-300"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Clear All Checked Progress...</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 rounded-md border border-red-600/50 bg-red-600/10 p-3">
                <p className="w-full text-xs font-medium text-ink">
                  This clears every checked walkthrough step, chest sweep, monster, spell, and trophy. Preferences and notes stay intact.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setFeedback({ kind: 'ok', text: 'Checklist progress cleared.' });
                  }}
                  className="ff-btn ff-btn-danger text-xs"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="ff-btn text-xs"
                >
                  Cancel
                </button>
              </div>
            )}
          </section>

          {feedback && (
            <p
              role={feedback.kind === 'err' ? 'alert' : 'status'}
              className={`rounded-md border px-3 py-2 text-xs font-medium ${
                feedback.kind === 'ok'
                  ? 'border-emerald-600/50 bg-emerald-600/15 text-emerald-900 dark:text-emerald-200'
                  : 'border-red-600/50 bg-red-600/15 text-red-900 dark:text-red-200'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
