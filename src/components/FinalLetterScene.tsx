import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, Mail, Pencil, Sparkles } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS, type WorldSettings } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import { playPaperRustle, playPartyPop, playWaxPop } from '../utils/soundFx';
import {
  ChristmasLightGarland,
  EnvelopeOpeningStage,
  FigoSketch,
  HollySprig,
} from './PeanutsDrawings';

interface FinalLetterSceneProps {
  honoreeName: string;
  settings: WorldSettings;
  onUpdateSettings: (partial: Partial<WorldSettings>) => void;
  canWrite: boolean;
  onBack: () => void;
  onCelebrate?: () => void;
  onDiscoverSecret?: (id: string) => void;
}

const CAPSULE_KEY = 'figo_christmas_time_capsule_v1';

interface SavedReply {
  note: string;
  sealedDate: string;
}

function loadReply(): SavedReply | null {
  try {
    const raw = window.localStorage.getItem(CAPSULE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.note === 'string' ? parsed : null;
  } catch {
    return null;
  }
}

export function FinalLetterScene({
  honoreeName,
  settings,
  onUpdateSettings,
  canWrite,
  onBack,
  onCelebrate,
}: FinalLetterSceneProps) {
  const [openingEnvelope, setOpeningEnvelope] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [editing, setEditing] = useState(false);
  const [replyDraft, setReplyDraft] = useState('');
  const [savedReply, setSavedReply] = useState<SavedReply | null>(() => loadReply());
  const openTimerRef = useRef<number | null>(null);

  const [draftGreeting, setDraftGreeting] = useState(settings.finalLetterGreeting);
  const [draftBody, setDraftBody] = useState(settings.finalLetterBody);
  const [draftClosing, setDraftClosing] = useState(settings.finalLetterClosing);
  const [draftSignature, setDraftSignature] = useState(settings.finalLetterSignature);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    };
  }, []);

  const cleanName = honoreeName.trim();
  const hasName = cleanName.length > 0 && cleanName.toLowerCase() !== 'you';

  const triggerOpenLetter = () => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    playWaxPop();
    playPaperRustle();
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLetterOpened(true);
      onCelebrate?.();
      return;
    }
    setOpeningEnvelope(true);
    openTimerRef.current = window.setTimeout(() => {
      setOpeningEnvelope(false);
      setLetterOpened(true);
      playPartyPop();
      onCelebrate?.();
    }, 620);
  };

  const handleSaveLetter = (e: FormEvent) => {
    e.preventDefault();
    onUpdateSettings({
      finalLetterGreeting: draftGreeting.trim() || 'Merry Christmas,',
      finalLetterBody: draftBody.trim() || settings.finalLetterBody,
      finalLetterClosing:
        draftClosing.trim() || "And that's another snowy little chapter in our story.",
      finalLetterSignature: draftSignature.trim() || 'With all my love',
    });
    setEditing(false);
  };

  const handleSealReply = (e: FormEvent) => {
    e.preventDefault();
    const clean = replyDraft.trim();
    if (!clean) return;
    const entry: SavedReply = {
      note: clean,
      sealedDate: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    setSavedReply(entry);
    setReplyDraft('');
    try {
      window.localStorage.setItem(CAPSULE_KEY, JSON.stringify(entry));
    } catch {
      // ignore storage errors
    }
    playWaxPop();
    playPartyPop();
    onCelebrate?.();
  };

  return (
    <main
      className="min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #DCE4EE 0%, #EFE4D4 52%, #FAF7F0 100%)',
      }}
    >
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-90" />

      <div className="max-w-5xl mx-auto pt-8 flex flex-col gap-6 relative z-10">
        {/* Top Bar */}
        <motion.header
          {...HEADER_ENTER}
          className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#1A1917] pb-3"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-hand text-xl text-[#1A1917] hover:text-[#D93829] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Gifts</span>
          </button>

          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
              Christmas Eve Letter
            </h1>
            {canWrite && letterOpened && !editing && (
              <button
                type="button"
                onClick={() => {
                  setDraftGreeting(settings.finalLetterGreeting);
                  setDraftBody(settings.finalLetterBody);
                  setDraftClosing(settings.finalLetterClosing);
                  setDraftSignature(settings.finalLetterSignature);
                  setEditing(true);
                }}
                className="comic-btn-secondary px-4 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Letter</span>
              </button>
            )}
          </div>
        </motion.header>

        <AnimatePresence mode="wait">
          {openingEnvelope ? (
            <motion.div
              key="opening"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={STORYBOOK_SPRING}
              className="comic-panel bg-[#FAF7F0] p-6 sm:p-10 flex flex-col items-center justify-center min-h-[380px]"
            >
              <EnvelopeOpeningStage label="For you, on Christmas Eve" />
              <p className="font-hand text-xl text-[#5C5852]">
                Breaking the red wax seal...
              </p>
            </motion.div>
          ) : !letterOpened ? (
            <motion.section
              key="sealed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={STORYBOOK_SPRING}
              className="comic-panel bg-[#F8F3E8] p-4 sm:p-6 flex flex-col gap-5"
            >
              <div className="relative w-full aspect-[16/9] border-2 border-[#1A1917] overflow-hidden bg-[#243448]">
                <img
                  src={COMIC_ASSETS.peanutsSunset}
                  alt="Hand-sketched Figo curled in a cozy red knit scarf on a snowy porch beside a glowing brass lantern and wax-sealed letter"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                <motion.button
                  type="button"
                  onClick={triggerOpenLetter}
                  {...TAP_SPRING}
                  aria-label="Break the wax seal and open the Christmas Eve letter"
                  className="absolute bottom-[8%] right-[7%] sm:bottom-[10%] sm:right-[10%] bg-[#FAF7F0]/95 hover:bg-white border-2 border-[#1A1917] shadow-[3px_3px_0px_#1A1917] px-3.5 py-2 inline-flex items-center gap-2 rounded-xl cursor-pointer"
                >
                  <span className="w-5 h-5 rounded-full bg-[#D93829] border border-[#1A1917] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-3 h-3" />
                  </span>
                  <span className="font-hand text-base sm:text-lg text-[#1A1917] leading-none whitespace-nowrap">
                    Break wax seal
                  </span>
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-3">
                  <FigoSketch className="w-11 h-11 shrink-0" />
                  <p className="font-hand text-xl text-[#1A1917]">
                    Figo kept the lantern burning and this letter sealed just for Christmas Eve.
                  </p>
                </div>
                <motion.button
                  type="button"
                  onClick={triggerOpenLetter}
                  {...TAP_SPRING}
                  className="comic-btn-primary px-6 py-2.5 rounded-xl font-hand text-xl cursor-pointer"
                >
                  Read Final Letter
                </motion.button>
              </div>
            </motion.section>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={STORYBOOK_SPRING}
              className="flex flex-col gap-6"
            >
              <article className="comic-panel bg-[#FAF7F0] p-6 sm:p-12 relative">
                {editing ? (
                  <form onSubmit={handleSaveLetter} className="flex flex-col gap-4">
                    <h2 className="font-display text-2xl font-bold text-[#1A1917]">
                      Personalize Final Letter
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Opening Greeting
                        </label>
                        <input
                          type="text"
                          value={draftGreeting}
                          onChange={(e) => setDraftGreeting(e.target.value)}
                          className="w-full px-3 py-2 text-base font-hand bg-white border border-[#1A1917]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">
                          Signature
                        </label>
                        <input
                          type="text"
                          value={draftSignature}
                          onChange={(e) => setDraftSignature(e.target.value)}
                          className="w-full px-3 py-2 text-base font-hand bg-white border border-[#1A1917]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Letter Body
                      </label>
                      <textarea
                        rows={8}
                        value={draftBody}
                        onChange={(e) => setDraftBody(e.target.value)}
                        className="w-full px-4 py-3 text-lg font-hand leading-relaxed bg-white border border-[#1A1917]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1">
                        Closing Line
                      </label>
                      <input
                        type="text"
                        value={draftClosing}
                        onChange={(e) => setDraftClosing(e.target.value)}
                        className="w-full px-3 py-2 text-base font-hand bg-white border border-[#1A1917]"
                      />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="comic-btn-secondary px-4 py-2 text-xs font-semibold rounded cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="comic-btn-primary px-5 py-2 text-xs font-semibold rounded inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Save Letter</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="max-w-2xl mx-auto flex flex-col gap-6">
                    <div className="flex items-center justify-between gap-4 border-b border-[#1A1917]/20 pb-4">
                      <h2 className="font-hand text-3xl sm:text-4xl text-[#D93829]">
                        {settings.finalLetterGreeting}
                        {hasName ? ` ${cleanName}` : ''}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setLetterOpened(false)}
                        className="text-xs font-semibold text-[#5C5852] hover:text-[#1A1917] underline cursor-pointer shrink-0"
                      >
                        Fold envelope
                      </button>
                    </div>

                    <div className="font-hand text-xl sm:text-2xl leading-[1.7] text-[#1A1917] whitespace-pre-wrap">
                      {settings.finalLetterBody}
                    </div>

                    <div className="pt-5 border-t border-[#1A1917]/20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
                      <div>
                        <p className="font-hand text-2xl text-[#1A1917]">
                          {settings.finalLetterSignature}
                        </p>
                        <p className="font-display italic text-lg text-[#5C5852] mt-2">
                          “{settings.finalLetterClosing}”
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <HollySprig className="w-9 h-7" />
                        <FigoSketch className="w-14 h-14" />
                      </div>
                    </div>
                  </div>
                )}
              </article>

              {/* Time-Capsule Reply Pocket for Next Christmas */}
              <motion.section
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={STORYBOOK_SPRING_BOUNCY}
                className="comic-panel bg-[#F8F3E8] p-5 sm:p-7 max-w-2xl w-full mx-auto flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#1A1917]">
                    Seal a Reply for Next Christmas
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5852]">
                    Saved right here
                  </span>
                </div>

                {savedReply ? (
                  <div className="bg-white border-2 border-[#1A1917] p-4 shadow-[3px_3px_0px_#1A1917] space-y-2">
                    <p className="font-hand text-xl text-[#1A1917] leading-snug whitespace-pre-wrap">
                      “{savedReply.note}”
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-dashed border-[#1A1917]/20">
                      <span className="font-mono text-[11px] text-[#2F6B3B] inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Sealed on {savedReply.sealedDate}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyDraft(savedReply.note);
                          setSavedReply(null);
                        }}
                        className="text-xs font-mono text-[#5C5852] hover:text-[#D93829] underline cursor-pointer"
                      >
                        Write another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSealReply} className="flex flex-col gap-3">
                    <textarea
                      rows={3}
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder="Write a favourite memory from this year or a promise for next December..."
                      className="w-full px-4 py-3 bg-white border-2 border-[#1A1917] font-hand text-xl text-[#1A1917]"
                    />
                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        {...TAP_SPRING}
                        className="comic-btn-primary px-5 py-2 rounded-xl font-hand text-xl cursor-pointer inline-flex items-center gap-2"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Seal in Time Capsule</span>
                      </motion.button>
                    </div>
                  </form>
                )}
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
