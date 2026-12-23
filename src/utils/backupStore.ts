import type { BirthdayBook, BirthdayNote, NoteAttachment, SceneId } from '../types';
import {
  idbGet,
  idbSet,
  loadLocalKeepsake,
  saveLocalKeepsake,
} from './localStore';
import {
  loadWorldData,
  type PeanutsWorldData,
  saveWorldData,
} from './peanutsWorldStore';

const SNAPSHOTS_KEY = 'figo_backup_snapshots_v1';
const MAX_SNAPSHOTS = 5;

const PROGRESS_KEYS = {
  discoveredSecrets: 'beagle_post_discoveries_v1',
  openedMailIds: 'beagle_post_opened_mail_v1',
  visitedScenes: 'beagle_post_visited_scenes_v1',
  christmasWishes: 'beagle_post_christmas_wishes_v1',
  scratchRevealedIds: 'figo_scratch_revealed_v1',
  scratchRedeemedIds: 'figo_scratch_redeemed_v1',
  treatHighScore: 'figo_treat_catch_high_v1',
  skyWishes: 'figo_sky_wishes_v1',
  timeCapsuleReply: 'figo_christmas_time_capsule_v1',
} as const;

export interface AppProgressBackup {
  discoveredSecrets: string[];
  openedMailIds: string[];
  visitedScenes: SceneId[];
  christmasWishes: Array<{ id: string; text: string; dateLabel: string }>;
  scratchRevealedIds: string[];
  scratchRedeemedIds: string[];
  treatHighScore: number;
  skyWishes: Array<{ id: string; text: string; x: number; y: number }>;
  timeCapsuleReply: { note: string; sealedDate: string } | null;
}

export interface FullBackupPayload {
  version: 2;
  createdAt: string;
  label: string;
  bookId: string;
  book: BirthdayBook;
  notes: BirthdayNote[];
  attachmentsByNote: Record<string, NoteAttachment[]>;
  worldData: PeanutsWorldData;
  progress: AppProgressBackup;
}

export interface BackupSnapshotEntry {
  id: string;
  createdAt: string;
  label: string;
  summary: string;
  payload: FullBackupPayload;
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(value));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function collectProgressBackup(): AppProgressBackup {
  const highRaw = Number(window.localStorage.getItem(PROGRESS_KEYS.treatHighScore) || '0');
  const discovered = readJson<unknown>(PROGRESS_KEYS.discoveredSecrets, []);
  const openedMail = readJson<unknown>(PROGRESS_KEYS.openedMailIds, []);
  const visited = readJson<unknown>(PROGRESS_KEYS.visitedScenes, []);
  const xmasWishes = readJson<unknown>(PROGRESS_KEYS.christmasWishes, []);
  const scratchRev = readJson<unknown>(PROGRESS_KEYS.scratchRevealedIds, []);
  const scratchRed = readJson<unknown>(PROGRESS_KEYS.scratchRedeemedIds, []);
  const skyWishes = readJson<unknown>(PROGRESS_KEYS.skyWishes, []);
  const reply = readJson<{ note: string; sealedDate: string } | null>(
    PROGRESS_KEYS.timeCapsuleReply,
    null
  );

  return {
    discoveredSecrets: Array.isArray(discovered)
      ? discovered.filter((x): x is string => typeof x === 'string')
      : [],
    openedMailIds: Array.isArray(openedMail)
      ? openedMail.filter((x): x is string => typeof x === 'string')
      : [],
    visitedScenes: Array.isArray(visited)
      ? (visited.filter((x): x is string => typeof x === 'string') as SceneId[])
      : [],
    christmasWishes: Array.isArray(xmasWishes) ? xmasWishes : [],
    scratchRevealedIds: Array.isArray(scratchRev)
      ? scratchRev.filter((x): x is string => typeof x === 'string')
      : [],
    scratchRedeemedIds: Array.isArray(scratchRed)
      ? scratchRed.filter((x): x is string => typeof x === 'string')
      : [],
    treatHighScore: Number.isFinite(highRaw) ? highRaw : 0,
    skyWishes: Array.isArray(skyWishes) ? skyWishes : [],
    timeCapsuleReply:
      reply && typeof reply.note === 'string' && typeof reply.sealedDate === 'string'
        ? reply
        : null,
  };
}

export function applyProgressBackup(progress: Partial<AppProgressBackup>): void {
  if (Array.isArray(progress.discoveredSecrets)) {
    writeJson(PROGRESS_KEYS.discoveredSecrets, progress.discoveredSecrets);
  }
  if (Array.isArray(progress.openedMailIds)) {
    writeJson(PROGRESS_KEYS.openedMailIds, progress.openedMailIds);
  }
  if (Array.isArray(progress.visitedScenes)) {
    writeJson(PROGRESS_KEYS.visitedScenes, progress.visitedScenes);
  }
  if (Array.isArray(progress.christmasWishes)) {
    writeJson(PROGRESS_KEYS.christmasWishes, progress.christmasWishes);
  }
  if (Array.isArray(progress.scratchRevealedIds)) {
    writeJson(PROGRESS_KEYS.scratchRevealedIds, progress.scratchRevealedIds);
  }
  if (Array.isArray(progress.scratchRedeemedIds)) {
    writeJson(PROGRESS_KEYS.scratchRedeemedIds, progress.scratchRedeemedIds);
  }
  if (typeof progress.treatHighScore === 'number' && Number.isFinite(progress.treatHighScore)) {
    try {
      window.localStorage.setItem(
        PROGRESS_KEYS.treatHighScore,
        String(Math.max(0, Math.round(progress.treatHighScore)))
      );
    } catch {
      // ignore
    }
  }
  if (Array.isArray(progress.skyWishes)) {
    writeJson(PROGRESS_KEYS.skyWishes, progress.skyWishes);
  }
  if ('timeCapsuleReply' in progress) {
    writeJson(PROGRESS_KEYS.timeCapsuleReply, progress.timeCapsuleReply ?? null);
  }
}

function summarizePayload(payload: FullBackupPayload): string {
  const parts: string[] = [];
  const openedCount = payload.progress.visitedScenes.length;
  const noteCount = payload.notes.length;
  const wishCount = payload.progress.skyWishes.length + (payload.progress.timeCapsuleReply ? 1 : 0);
  if (openedCount > 0) parts.push(`${openedCount} gifts opened`);
  if (noteCount > 0) parts.push(`${noteCount} notes`);
  if (wishCount > 0) parts.push(`${wishCount} wishes`);
  if (payload.progress.treatHighScore > 0) {
    parts.push(`best score ${payload.progress.treatHighScore}`);
  }
  return parts.length > 0 ? parts.join(' · ') : 'Fresh starter backup';
}

export async function buildFullBackup(
  label = 'Manual Backup',
  overrides?: {
    bookId?: string;
    book?: BirthdayBook;
    notes?: BirthdayNote[];
    attachmentsByNote?: Record<string, NoteAttachment[]>;
    worldData?: PeanutsWorldData;
  }
): Promise<FullBackupPayload> {
  const local = await loadLocalKeepsake();
  const book = overrides?.book ?? local.book;
  const bookId = overrides?.bookId ?? book.id;
  const worldData = overrides?.worldData ?? loadWorldData(bookId);

  return {
    version: 2,
    createdAt: new Date().toISOString(),
    label,
    bookId,
    book,
    notes: overrides?.notes ?? local.notes,
    attachmentsByNote: overrides?.attachmentsByNote ?? local.attachmentsByNote,
    worldData,
    progress: collectProgressBackup(),
  };
}

export async function loadSnapshots(): Promise<BackupSnapshotEntry[]> {
  const list = await idbGet<BackupSnapshotEntry[]>(SNAPSHOTS_KEY);
  return Array.isArray(list) ? list : [];
}

export async function saveSnapshot(
  label = 'Auto Snapshot',
  overrides?: {
    bookId?: string;
    book?: BirthdayBook;
    notes?: BirthdayNote[];
    attachmentsByNote?: Record<string, NoteAttachment[]>;
    worldData?: PeanutsWorldData;
  }
): Promise<BackupSnapshotEntry[]> {
  const payload = await buildFullBackup(label, overrides);
  const existing = await loadSnapshots();
  const entry: BackupSnapshotEntry = {
    id: `snap_${Date.now()}`,
    createdAt: payload.createdAt,
    label,
    summary: summarizePayload(payload),
    payload,
  };
  const next = [entry, ...existing].slice(0, MAX_SNAPSHOTS);
  await idbSet(SNAPSHOTS_KEY, next);
  return next;
}

export function validateBackupJson(raw: unknown): FullBackupPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (!obj.book || typeof obj.book !== 'object') return null;
  const book = obj.book as BirthdayBook;
  if (typeof book.id !== 'string' || typeof book.honoreeName !== 'string') {
    return null;
  }

  const notes = Array.isArray(obj.notes) ? (obj.notes as BirthdayNote[]) : [];
  const attachmentsByNote =
    obj.attachmentsByNote && typeof obj.attachmentsByNote === 'object'
      ? (obj.attachmentsByNote as Record<string, NoteAttachment[]>)
      : {};
  const worldData =
    obj.worldData && typeof obj.worldData === 'object'
      ? (obj.worldData as PeanutsWorldData)
      : loadWorldData(book.id);
  const progress =
    obj.progress && typeof obj.progress === 'object'
      ? {
          ...collectProgressBackup(),
          ...(obj.progress as Partial<AppProgressBackup>),
        }
      : collectProgressBackup();

  return {
    version: 2,
    createdAt: typeof obj.createdAt === 'string' ? obj.createdAt : new Date().toISOString(),
    label: typeof obj.label === 'string' ? obj.label : 'Imported Backup',
    bookId: typeof obj.bookId === 'string' ? obj.bookId : book.id,
    book,
    notes,
    attachmentsByNote,
    worldData,
    progress,
  };
}

export async function restoreFullBackup(payload: FullBackupPayload): Promise<void> {
  await saveLocalKeepsake({
    book: payload.book,
    notes: payload.notes,
    attachmentsByNote: payload.attachmentsByNote,
  });
  saveWorldData(payload.book.id, payload.worldData);
  applyProgressBackup(payload.progress);
}

export function downloadBackupFile(payload: FullBackupPayload): void {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `figo-christmas-backup-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
}
