import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AmbientOverlay } from './components/AmbientOverlay';
import { CelebrationRoomScene } from './components/CelebrationRoomScene';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { DoghouseScene } from './components/DoghouseScene';
import { FinalLetterScene } from './components/FinalLetterScene';
import { FriendshipComicScene } from './components/FriendshipComicScene';
import { LightboxModal } from './components/LightboxModal';
import { MailboxScene } from './components/MailboxScene';
import { MusicCornerScene } from './components/MusicCornerScene';
import { NeighbourhoodMap } from './components/NeighbourhoodMap';
import { OpeningScene } from './components/OpeningScene';
import { OurStoryScene } from './components/OurStoryScene';
import { PicnicScene } from './components/PicnicScene';
import { RiddleLedgerModal } from './components/RiddleLedgerModal';
import { ScratchTicketsScene } from './components/ScratchTicketsScene';
import { SecretTidbitModal } from './components/SecretTidbitModal';
import { SnoopyDressUpScene } from './components/SnoopyDressUpScene';
import { SnoopyFootballScene } from './components/SnoopyFootballScene';
import { SnowGlobeScene } from './components/SnowGlobeScene';
import { StairwellScene } from './components/StairwellScene';
import { StarWishScene } from './components/StarWishScene';
import { TreatCatchGameScene } from './components/TreatCatchGameScene';
import { TypewriterScene } from './components/TypewriterScene';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  testConnection,
} from './firebase';
import {
  type BirthdayBook,
  type BirthdayNote,
  type NoteAttachment,
  type SceneId,
} from './types';
import {
  ALL_SECRETS_BONUS_TIDBIT,
  loadDiscoveredSecrets,
  loadOpenedMailIds,
  loadVisitedScenes,
  markMailOpened,
  markSceneVisited,
  PARTY_ROOM_SECRET,
  saveDiscoveredSecret,
  SECRET_TIDBITS,
  type SecretMeta,
  STAIRWELL_SECRET,
  SUNSET_STAR_SECRET,
} from './utils/discoveryStore';
import { DEFAULT_BOOK, DEFAULT_NOTES } from './utils/localStore';
import { getDefaultWorldData } from './utils/peanutsWorldStore';
import { preloadGiftAssets, preloadOpeningAssets } from './utils/imagePreload';
import { SCENE_TRANSITION } from './utils/motionTokens';
import { playSecretChime } from './utils/soundFx';

function parseGiftHash(): string | null {
  const hash = window.location.hash || '';
  const match = hash.match(/^#gift=([a-zA-Z0-9_-]+)$/);
  return match ? match[1] : null;
}

const noop = () => {};
const noopAsync = async () => {};

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [giftBookId, setGiftBookId] = useState<string | null>(() => parseGiftHash());

  const [scene, setScene] = useState<SceneId>('opening');

  const [books, setBooks] = useState<BirthdayBook[]>([]);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [giftBook, setGiftBook] = useState<BirthdayBook | null>(null);
  const [loadingBook, setLoadingBook] = useState(() => Boolean(parseGiftHash()));
  const [bookLoadError, setBookLoadError] = useState<string | null>(null);

  const [cloudNotes, setCloudNotes] = useState<BirthdayNote[]>([]);
  const [cloudAttachments, setCloudAttachments] = useState<
    Record<string, NoteAttachment[]>
  >({});
  const [loadingAttIds, setLoadingAttIds] = useState<Record<string, boolean>>({});

  const [lightboxAttachment, setLightboxAttachment] =
    useState<NoteAttachment | null>(null);

  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [discoveredSecrets, setDiscoveredSecrets] = useState<string[]>(() =>
    loadDiscoveredSecrets()
  );
  const [openedMailIds, setOpenedMailIds] = useState<string[]>(() =>
    loadOpenedMailIds()
  );
  const [visitedScenes, setVisitedScenes] = useState<SceneId[]>(() =>
    loadVisitedScenes()
  );
  const [activeTidbit, setActiveTidbit] = useState<SecretMeta | null>(null);
  const [activeTidbitIsNew, setActiveTidbitIsNew] = useState(false);
  const [pendingGrandReward, setPendingGrandReward] = useState(false);
  const [riddleLedgerOpen, setRiddleLedgerOpen] = useState(false);

  const fetchingAttRef = useRef<Set<string>>(new Set());
  const worldData = useMemo(() => getDefaultWorldData(), []);

  const triggerCelebrate = useCallback(() => {
    setConfettiBurstKey((k) => k + 1);
  }, []);

  const handleSelectScene = useCallback((target: SceneId) => {
    setScene(target);
    if (target !== 'opening' && target !== 'neighbourhood') {
      setVisitedScenes(markSceneVisited(target));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleDiscoverSecret = useCallback((id: string) => {
    const tidbit = [
      ...SECRET_TIDBITS,
      SUNSET_STAR_SECRET,
      PARTY_ROOM_SECRET,
      STAIRWELL_SECRET,
    ].find((t) => t.id === id);
    if (!tidbit) return;

    const current = loadDiscoveredSecrets();
    const already = current.includes(id);
    const next = already ? current : saveDiscoveredSecret(id);

    setDiscoveredSecrets(next);
    setActiveTidbitIsNew(!already);
    setActiveTidbit(tidbit);
    playSecretChime();

    if (
      !already &&
      id !== SUNSET_STAR_SECRET.id &&
      id !== PARTY_ROOM_SECRET.id &&
      id !== STAIRWELL_SECRET.id &&
      SECRET_TIDBITS.every((t) => next.includes(t.id))
    ) {
      setPendingGrandReward(true);
      setConfettiBurstKey((k) => k + 1);
    }
  }, []);

  const handleCloseTidbit = useCallback(() => {
    if (pendingGrandReward) {
      setPendingGrandReward(false);
      setActiveTidbitIsNew(true);
      setActiveTidbit(ALL_SECRETS_BONUS_TIDBIT);
      playSecretChime();
      setConfettiBurstKey((k) => k + 1);
      return;
    }
    setActiveTidbit(null);
  }, [pendingGrandReward]);

  const handleMarkMailOpened = useCallback((id: string) => {
    setOpenedMailIds(markMailOpened(id));
  }, []);

  useEffect(() => {
    preloadOpeningAssets();
    const cancelGiftPreload = preloadGiftAssets();
    const onHashChange = () => {
      setGiftBookId(parseGiftHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      cancelGiftPreload();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!giftBookId) {
      setAuthReady(true);
      return;
    }
    void testConnection();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, [giftBookId]);

  const uid = user?.uid ?? null;

  const refreshOwnedBooks = useCallback(async (currentUid: string) => {
    setLoadingBook(true);
    setBookLoadError(null);
    const path = 'books';
    try {
      const q = query(
        collection(db, path),
        where('ownerId', '==', currentUid),
        limit(15)
      );
      const snap = await getDocs(q);
      const list: BirthdayBook[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<BirthdayBook, 'id'>),
      }));
      list.sort((a, b) => {
        const at = a.updatedAt?.toMillis?.() ?? 0;
        const bt = b.updatedAt?.toMillis?.() ?? 0;
        return bt - at;
      });
      setBooks(list);
      setActiveBookId((prev) => {
        if (prev && list.some((b) => b.id === prev)) return prev;
        return list[0]?.id ?? null;
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    } finally {
      setLoadingBook(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    if (giftBookId) {
      setLoadingBook(true);
      setBookLoadError(null);
      getDoc(doc(db, 'books', giftBookId))
        .then((snap) => {
          if (snap.exists()) {
            setGiftBook({
              id: snap.id,
              ...(snap.data() as Omit<BirthdayBook, 'id'>),
            });
          } else {
            setGiftBook(null);
            setBookLoadError('This Christmas keepsake was not found or is private.');
          }
        })
        .catch(() => {
          setGiftBook(null);
          setBookLoadError('This Christmas keepsake is private or unavailable.');
        })
        .finally(() => setLoadingBook(false));
      return;
    }

    setGiftBook(null);
    if (!uid) {
      setBooks([]);
      setActiveBookId(null);
      setLoadingBook(false);
      return;
    }

    void refreshOwnedBooks(uid);
  }, [authReady, uid, giftBookId, refreshOwnedBooks]);

  const activeCloudBook = useMemo(() => {
    if (giftBookId) return giftBook;
    if (!uid) return null;
    return books.find((b) => b.id === activeBookId) ?? null;
  }, [giftBookId, giftBook, uid, books, activeBookId]);

  const isCloudMode = Boolean(activeCloudBook);
  const activeBook = activeCloudBook ?? DEFAULT_BOOK;
  const activeCloudBookId = activeCloudBook?.id ?? null;

  useEffect(() => {
    if (!activeCloudBookId) {
      fetchingAttRef.current.clear();
      setCloudNotes([]);
      setCloudAttachments({});
      return;
    }

    fetchingAttRef.current.clear();
    setCloudAttachments({});
    const notesPath = `books/${activeCloudBookId}/notes`;
    const notesQuery = query(
      collection(db, notesPath),
      orderBy('createdAt', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      notesQuery,
      (snapshot) => {
        const loaded: BirthdayNote[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<BirthdayNote, 'id'>),
        }));
        setCloudNotes(loaded);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, notesPath);
      }
    );

    return unsubscribe;
  }, [activeCloudBookId]);

  const fetchAttachmentsForNote = useCallback(
    async (bookId: string, noteId: string) => {
      if (fetchingAttRef.current.has(noteId)) return;
      fetchingAttRef.current.add(noteId);
      setLoadingAttIds((prev) => ({ ...prev, [noteId]: true }));
      const path = `books/${bookId}/notes/${noteId}/attachments`;
      try {
        const snap = await getDocs(
          query(collection(db, path), orderBy('createdAt', 'asc'), limit(6))
        );
        const list: NoteAttachment[] = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<NoteAttachment, 'id'>),
        }));
        setCloudAttachments((prev) => ({ ...prev, [noteId]: list }));
      } catch (error) {
        fetchingAttRef.current.delete(noteId);
        handleFirestoreError(error, OperationType.LIST, path);
      } finally {
        setLoadingAttIds((prev) => ({ ...prev, [noteId]: false }));
      }
    },
    []
  );

  useEffect(() => {
    if (!activeCloudBookId) return;
    for (const note of cloudNotes) {
      if (
        note.attachmentCount > 0 &&
        !cloudAttachments[note.id] &&
        !loadingAttIds[note.id] &&
        !fetchingAttRef.current.has(note.id)
      ) {
        void fetchAttachmentsForNote(activeCloudBookId, note.id);
      }
    }
  }, [
    activeCloudBookId,
    cloudNotes,
    cloudAttachments,
    loadingAttIds,
    fetchAttachmentsForNote,
  ]);

  const notes = isCloudMode ? cloudNotes : DEFAULT_NOTES;
  const attachmentsByNote = isCloudMode ? cloudAttachments : {};
  const honoreeName = activeBook.honoreeName || 'Riyan';
  const defaultAuthorName = user?.displayName || 'Your Secret Santa';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#1A1917] relative">
        <AmbientOverlay enabled={snowEnabled} />
        <ConfettiCanvas burstKey={confettiBurstKey} />

        {loadingBook && !activeBook ? (
          <main className="min-h-screen flex items-center justify-center p-6">
            <div className="comic-panel p-8 text-center">
              <p className="font-hand text-2xl text-[#5C5852]">
                Opening Figo’s Christmas gifts...
              </p>
            </div>
          </main>
        ) : giftBookId && bookLoadError ? (
          <main className="min-h-screen flex items-center justify-center p-6">
            <div className="comic-panel p-8 max-w-md w-full text-center">
              <h1 className="font-display text-2xl font-bold mb-2">
                This Christmas keepsake is private
              </h1>
              <p className="text-sm text-[#5C5852] mb-6">{bookLoadError}</p>
              <button
                type="button"
                onClick={() => {
                  window.location.hash = '';
                }}
                className="comic-btn-primary px-5 py-2.5 text-sm font-semibold rounded cursor-pointer"
              >
                Open Christmas Gifts
              </button>
            </div>
          </main>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={SCENE_TRANSITION}
            >
              {scene === 'opening' ? (
                <OpeningScene
                  honoreeName={honoreeName}
                  greetingText={worldData.settings.openingGreeting}
                  onEnterNeighbourhood={() => handleSelectScene('neighbourhood')}
                  onDiscoverSecret={handleDiscoverSecret}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'neighbourhood' ? (
                <NeighbourhoodMap
                  honoreeName={honoreeName}
                  onSelectScene={handleSelectScene}
                  onOpenOpening={() => handleSelectScene('opening')}
                  onDiscoverSecret={handleDiscoverSecret}
                  discoveredSecrets={discoveredSecrets}
                  visitedScenes={visitedScenes}
                  snowEnabled={snowEnabled}
                  onToggleSnow={() => setSnowEnabled((s) => !s)}
                  onOpenRiddles={() => setRiddleLedgerOpen(true)}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'doghouse' ? (
                <DoghouseScene
                  items={worldData.doghouseItems}
                  onUpdateItem={noop}
                  notes={notes}
                  attachmentsByNote={attachmentsByNote}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onOpenComposer={noop}
                  onEditNote={noop}
                  onDeleteNote={noop}
                  onOpenLightbox={(att) => setLightboxAttachment(att)}
                  onSaveNote={noopAsync}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'mailbox' ? (
                <MailboxScene
                  defaultAuthorName={defaultAuthorName}
                  letters={worldData.mailboxLetters}
                  onUpdateLetters={noop}
                  notes={notes}
                  attachmentsByNote={attachmentsByNote}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onEditNote={noop}
                  onDeleteNote={noop}
                  onOpenLightbox={(att) => setLightboxAttachment(att)}
                  openedMailIds={openedMailIds}
                  onMarkMailOpened={handleMarkMailOpened}
                  onDiscoverSecret={handleDiscoverSecret}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'story' ? (
                <OurStoryScene
                  events={worldData.storyEvents}
                  onUpdateEvents={noop}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                />
              ) : scene === 'dressup' ? (
                <SnoopyDressUpScene
                  honoreeName={honoreeName}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'football' ? (
                <SnoopyFootballScene
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'stairwell' ? (
                <StairwellScene
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'comic' ? (
                <FriendshipComicScene
                  defaultAuthorName={defaultAuthorName}
                  hiddenStarterPanelIds={worldData.hiddenStarterPanelIds}
                  onHideStarterPanel={noop}
                  notes={notes}
                  attachmentsByNote={attachmentsByNote}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onOpenComposer={noop}
                  onEditNote={noop}
                  onDeleteNote={noop}
                  onSaveNote={noopAsync}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'picnic' ? (
                <PicnicScene
                  items={worldData.picnicItems}
                  onUpdateItem={noop}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'typewriter' ? (
                <TypewriterScene
                  typewriterNotes={worldData.typewriterNotes}
                  onUpdateTypewriterNotes={noop}
                  notes={notes}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onEditNote={noop}
                  onDeleteNote={noop}
                  onDiscoverSecret={handleDiscoverSecret}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'music' ? (
                <MusicCornerScene
                  settings={worldData.settings}
                  onUpdateSettings={noop}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'celebration' ? (
                <CelebrationRoomScene
                  honoreeName={honoreeName}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              ) : scene === 'snowglobe' ? (
                <SnowGlobeScene
                  honoreeName={honoreeName}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'tickets' ? (
                <ScratchTicketsScene
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'treats' ? (
                <TreatCatchGameScene
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : scene === 'starry' ? (
                <StarWishScene
                  honoreeName={honoreeName}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                />
              ) : (
                <FinalLetterScene
                  honoreeName={honoreeName}
                  settings={worldData.settings}
                  onUpdateSettings={noop}
                  canWrite={false}
                  onBack={() => handleSelectScene('neighbourhood')}
                  onCelebrate={triggerCelebrate}
                  onDiscoverSecret={handleDiscoverSecret}
                />
              )}
            </motion.div>
          </AnimatePresence>
        )}

        <LightboxModal
          attachment={lightboxAttachment}
          onClose={() => setLightboxAttachment(null)}
        />

        <RiddleLedgerModal
          open={riddleLedgerOpen}
          discoveredIds={discoveredSecrets}
          onClose={() => setRiddleLedgerOpen(false)}
          onSelectFound={(tidbit) => {
            setRiddleLedgerOpen(false);
            setActiveTidbitIsNew(false);
            setActiveTidbit(tidbit);
            playSecretChime();
          }}
        />

        <SecretTidbitModal
          tidbit={activeTidbit}
          isNew={activeTidbitIsNew}
          onClose={handleCloseTidbit}
        />
      </div>
    </MotionConfig>
  );
}
