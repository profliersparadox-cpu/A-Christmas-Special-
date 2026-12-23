import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Download,
  History,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  type BackupSnapshotEntry,
  buildFullBackup,
  downloadBackupFile,
  type FullBackupPayload,
  loadSnapshots,
  restoreFullBackup,
  saveSnapshot,
  validateBackupJson,
} from '../utils/backupStore';
import {
  MODAL_BACKDROP_TRANSITION,
  STORYBOOK_SPRING,
  TAP_SPRING,
} from '../utils/motionTokens';
import { playPaperRustle, playSecretChime } from '../utils/soundFx';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
  onRestored: (payload: FullBackupPayload) => void;
  getCurrentSnapshotOverrides: () => {
    bookId: string;
    book: FullBackupPayload['book'];
    notes: FullBackupPayload['notes'];
    attachmentsByNote: FullBackupPayload['attachmentsByNote'];
    worldData: FullBackupPayload['worldData'];
  };
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function BackupModal({
  open,
  onClose,
  onRestored,
  getCurrentSnapshotOverrides,
}: BackupModalProps) {
  const [snapshots, setSnapshots] = useState<BackupSnapshotEntry[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setStatusMsg(null);
    setErrorMsg(null);
    setConfirmId(null);
    void loadSnapshots().then(setSnapshots);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSaveSnapshot = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const next = await saveSnapshot('Saved Snapshot', getCurrentSnapshotOverrides());
      setSnapshots(next);
      playSecretChime();
      setStatusMsg('Snapshot saved safely in your browser backup.');
    } catch {
      setErrorMsg('Could not save a snapshot right now. Try downloading a file backup instead.');
    } finally {
      setBusy(false);
    }
  };

  const handleDownload = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const payload = await buildFullBackup('Downloaded Backup', getCurrentSnapshotOverrides());
      downloadBackupFile(payload);
      playPaperRustle();
      setStatusMsg('Backup file downloaded—keep it safe anywhere you like.');
    } catch {
      setErrorMsg('Could not create the backup file.');
    } finally {
      setBusy(false);
    }
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const valid = validateBackupJson(parsed);
      if (!valid) {
        setErrorMsg('That file does not look like a valid Figo Christmas backup.');
        return;
      }
      await restoreFullBackup(valid);
      const nextSnaps = await saveSnapshot('Before/After Restore', {
        bookId: valid.book.id,
        book: valid.book,
        notes: valid.notes,
        attachmentsByNote: valid.attachmentsByNote,
        worldData: valid.worldData,
      });
      setSnapshots(nextSnaps);
      playSecretChime();
      setStatusMsg('Backup restored! Everything is back just as you saved it.');
      onRestored(valid);
    } catch {
      setErrorMsg('Could not read that JSON file. Please pick an unmodified backup file.');
    } finally {
      setBusy(false);
    }
  };

  const handleRestoreSnapshot = async (entry: BackupSnapshotEntry) => {
    setBusy(true);
    setErrorMsg(null);
    setConfirmId(null);
    try {
      await restoreFullBackup(entry.payload);
      playSecretChime();
      setStatusMsg(`Restored snapshot from ${formatDate(entry.createdAt)}.`);
      onRestored(entry.payload);
    } catch {
      setErrorMsg('Could not restore that snapshot.');
    } finally {
      setBusy(false);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="backup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_BACKDROP_TRANSITION}
          role="dialog"
          aria-modal="true"
          aria-label="Backup and Restore Keepsake"
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#1A1917]/65 backdrop-blur-[3px] overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key="backup-dialog"
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={STORYBOOK_SPRING}
            className="w-full max-w-lg comic-panel bg-[#FAF7F0] p-5 sm:p-7 flex flex-col gap-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b-2 border-[#1A1917] pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#2F6B3B] inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Backup & Restore</span>
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1A1917] mt-0.5">
                  Keep Figo’s World Safe
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close backup window"
                className="p-1.5 border border-[#1A1917] bg-white hover:bg-[#F2ECE1] cursor-pointer"
              >
                <X className="w-4 h-4 text-[#1A1917]" />
              </button>
            </div>

            <p className="font-hand text-lg text-[#5C5852] leading-snug">
              Every opened gift, scratched ticket, star wish, cookie high score, note, and time-capsule reply is mirrored safely here. Download a copy anytime or restore from a saved point.
            </p>

            {/* Primary Backup Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <motion.button
                type="button"
                disabled={busy}
                onClick={handleSaveSnapshot}
                {...TAP_SPRING}
                className="comic-btn-primary px-3 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <History className="w-3.5 h-3.5" />
                <span>Save Snapshot</span>
              </motion.button>

              <motion.button
                type="button"
                disabled={busy}
                onClick={handleDownload}
                {...TAP_SPRING}
                className="comic-btn-secondary px-3 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export .json</span>
              </motion.button>

              <motion.button
                type="button"
                disabled={busy}
                onClick={() => fileRef.current?.click()}
                {...TAP_SPRING}
                className="comic-btn-secondary px-3 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Restore File</span>
              </motion.button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {/* Inline Status / Error Feedback */}
            <AnimatePresence mode="wait">
              {statusMsg && (
                <motion.p
                  key="status-ok"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#E6EFE4] border border-[#2F6B3B] text-[#2F6B3B] px-3 py-2 text-xs font-medium inline-flex items-center gap-2 rounded"
                >
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>{statusMsg}</span>
                </motion.p>
              )}
              {errorMsg && (
                <motion.p
                  key="status-err"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#FCECE9] border border-[#D93829] text-[#B22A1E] px-3 py-2 text-xs font-medium rounded"
                >
                  {errorMsg}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Saved Snapshots List */}
            <div className="border-t border-[#1A1917]/20 pt-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#5C5852]">
                <span>Recent Snapshots</span>
                <span>{snapshots.length} of 5</span>
              </div>

              {snapshots.length === 0 ? (
                <p className="text-xs text-[#5C5852] italic py-2">
                  No snapshots saved yet. Tap “Save Snapshot” to create your first restore point.
                </p>
              ) : (
                <ul className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
                  {snapshots.map((snap) => (
                    <li
                      key={snap.id}
                      className="bg-white border border-[#1A1917] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 rounded"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1A1917] truncate">
                          {snap.label} · {formatDate(snap.createdAt)}
                        </p>
                        <p className="text-[11px] text-[#5C5852] truncate">
                          {snap.summary}
                        </p>
                      </div>

                      {confirmId === snap.id ? (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleRestoreSnapshot(snap)}
                            className="px-2.5 py-1 text-[11px] font-semibold bg-[#D93829] text-white border border-[#1A1917] rounded cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmId(null)}
                            className="px-2 py-1 text-[11px] font-medium bg-[#FAF7F0] border border-[#1A1917] rounded cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmId(snap.id)}
                          className="px-2.5 py-1 text-[11px] font-semibold bg-[#FAF7F0] hover:bg-[#FFF8DF] border border-[#1A1917] rounded inline-flex items-center gap-1 cursor-pointer shrink-0"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Restore</span>
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
