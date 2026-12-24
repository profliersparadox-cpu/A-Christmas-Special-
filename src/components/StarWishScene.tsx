import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, RotateCcw, Send, Sparkles } from 'lucide-react';
import { type FormEvent, type PointerEvent, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import {
  playPartyPop,
  playSecretChime,
  playStarPluck,
} from '../utils/soundFx';
import { ChristmasLightGarland, FigoSketch } from './PeanutsDrawings';

interface StarWishSceneProps {
  honoreeName: string;
  onBack: () => void;
  onCelebrate: () => void;
}

interface StarPoint {
  x: number;
  y: number;
}

// 8 stars forming a glowing heart constellation above Figo
const CONSTELLATION_STARS: StarPoint[] = [
  { x: 50, y: 31 },
  { x: 35, y: 15 },
  { x: 20, y: 27 },
  { x: 31, y: 49 },
  { x: 50, y: 63 },
  { x: 69, y: 49 },
  { x: 80, y: 27 },
  { x: 65, y: 15 },
];

const AMBIENT_TWINKLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 6 + ((i * 37) % 88),
  y: 6 + ((i * 23) % 52),
  size: i % 3 === 0 ? 3 : 2,
  delay: (i * 0.4) % 3,
}));

interface SavedSkyWish {
  id: string;
  text: string;
  x: number;
  y: number;
}

const SKY_WISHES_KEY = 'figo_sky_wishes_v1';

function loadSkyWishes(): SavedSkyWish[] {
  try {
    const raw = window.localStorage.getItem(SKY_WISHES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveSkyWishes(list: SavedSkyWish[]) {
  try {
    window.localStorage.setItem(SKY_WISHES_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

export function StarWishScene({
  honoreeName,
  onBack,
  onCelebrate,
}: StarWishSceneProps) {
  const [litCount, setLitCount] = useState(0);
  const [wishDraft, setWishDraft] = useState('');
  const [skyWishes, setSkyWishes] = useState<SavedSkyWish[]>(() =>
    loadSkyWishes()
  );
  const [justReleased, setJustReleased] = useState(false);
  const [shootingStarKey, setShootingStarKey] = useState(0);
  const draggingRef = useRef(false);
  const skyRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
    };
  }, []);

  // Occasional shooting star across the sky
  useEffect(() => {
    const interval = window.setInterval(() => {
      setShootingStarKey((k) => k + 1);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  const completed = litCount >= CONSTELLATION_STARS.length;
  const cleanName = honoreeName.trim();
  const hasName = cleanName.length > 0 && cleanName.toLowerCase() !== 'you';

  const lightStar = (index: number) => {
    if (completed || index !== litCount) return;
    const next = litCount + 1;
    setLitCount(next);
    playStarPluck(index);
    if (next === CONSTELLATION_STARS.length) {
      playSecretChime();
      playPartyPop();
      setShootingStarKey((k) => k + 1);
      onCelebrate();
    }
  };

  // Allow smoothly dragging across the sky to connect stars in one stroke
  const handleSkyPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || completed || !skyRef.current) return;
    const rect = skyRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const target = CONSTELLATION_STARS[litCount];
    if (!target) return;
    const dist = Math.hypot(px - target.x, py - target.y);
    if (dist < 8.5) {
      lightStar(litCount);
    }
  };

  const handleReleaseWish = (e: FormEvent) => {
    e.preventDefault();
    const clean = wishDraft.trim().slice(0, 120);
    if (!clean) return;
    const newWish: SavedSkyWish = {
      id: `wish_${Date.now()}`,
      text: clean,
      x: 16 + Math.random() * 68,
      y: 12 + Math.random() * 24,
    };
    const next = [newWish, ...skyWishes].slice(0, 8);
    setSkyWishes(next);
    saveSkyWishes(next);
    setWishDraft('');
    setJustReleased(true);
    setShootingStarKey((k) => k + 1);
    playSecretChime();
    onCelebrate();
    const tid = window.setTimeout(() => {
      setJustReleased(false);
      timersRef.current = timersRef.current.filter((id) => id !== tid);
    }, 2600);
    timersRef.current.push(tid);
  };

  const heartPathD =
    CONSTELLATION_STARS.map(
      (pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`
    ).join(' ') + ' Z';

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden bg-gradient-to-b from-[#1E3148] via-[#2F4663] to-[#FAF7F0]">
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-85" />

      <div className="max-w-5xl mx-auto pt-8 flex flex-col gap-6 relative z-10">
        <motion.header
          {...HEADER_ENTER}
          className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#FAF7F0]/30 pb-3"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-hand text-xl text-[#FAF7F0] hover:text-[#F4C430] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Gifts</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#F4C430] tabular-nums">
              {completed
                ? 'Heart Complete ✦'
                : `Star ${litCount} of ${CONSTELLATION_STARS.length}`}
            </span>
            {litCount > 0 && (
              <button
                type="button"
                onClick={() => setLitCount(0)}
                className="text-xs font-mono text-[#DCE5F0] hover:text-white inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Redraw</span>
              </button>
            )}
          </div>
        </motion.header>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={STORYBOOK_SPRING}
          className="text-center space-y-1"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F4C430]">
            Gift 04 · Star-Wish Sky
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF7F0]">
            Connect the Stars
          </h1>
          <p className="font-hand text-xl text-[#DCE5F0]">
            {completed
              ? 'You traced the heart. Now throw a wish into the sky below.'
              : `Tap or drag through star #${litCount + 1} next`}
          </p>
        </motion.div>

        {/* Interactive Constellation Canvas over Sketched Starry Figo */}
        <motion.section
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={STORYBOOK_SPRING}
          className="comic-panel bg-[#F8F3E8] p-3 sm:p-4"
        >
          <div
            ref={skyRef}
            onPointerDown={() => {
              draggingRef.current = true;
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
            }}
            onPointerMove={handleSkyPointerMove}
            className="relative w-full aspect-[16/9] border-2 border-[#1A1917] overflow-hidden bg-[#1E3148] select-none touch-none"
          >
            <img
              src={COMIC_ASSETS.figoStarry}
              alt="Hand-sketched Figo wearing a red knit scarf gazing up at a starry twilight watercolor Christmas sky"
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover transition-all duration-700 pointer-events-none ${
                completed ? 'brightness-105' : 'brightness-90'
              }`}
            />

            {/* Soft dark scrim */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                completed ? 'bg-[#122033]/15 opacity-100' : 'bg-[#122033]/35 opacity-100'
              }`}
            />

            {/* Ambient twinkling stars */}
            {AMBIENT_TWINKLES.map((s) => (
              <motion.span
                key={s.id}
                aria-hidden="true"
                animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 2.8,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: s.size,
                  height: s.size,
                }}
                className="absolute rounded-full bg-[#FFF7D6] pointer-events-none"
              />
            ))}

            {/* Shooting star streak */}
            {shootingStarKey > 0 && (
              <motion.div
                key={shootingStarKey}
                aria-hidden="true"
                initial={{ x: '-10%', y: '12%', opacity: 0 }}
                animate={{ x: '115%', y: '34%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.05, ease: 'easeOut' }}
                className="absolute top-0 left-0 w-24 h-0.5 bg-gradient-to-r from-transparent via-[#FFF6C8] to-white rotate-[14deg] rounded-full pointer-events-none z-10"
              />
            )}

            {/* Connected Golden Ink Lines & Completed Heart Glow */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none z-10"
            >
              {completed && (
                <motion.path
                  d={heartPathD}
                  fill="rgba(248, 210, 88, 0.14)"
                  stroke="#F8D258"
                  strokeWidth="0.9"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.45, 0.9, 0.45] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              {/* Subtle dashed guide line to the next star */}
              {!completed && litCount > 0 && litCount < CONSTELLATION_STARS.length && (
                <line
                  x1={CONSTELLATION_STARS[litCount - 1].x}
                  y1={CONSTELLATION_STARS[litCount - 1].y}
                  x2={CONSTELLATION_STARS[litCount].x}
                  y2={CONSTELLATION_STARS[litCount].y}
                  stroke="#FFF8DF"
                  strokeWidth="0.38"
                  strokeDasharray="1.4 1.4"
                  opacity="0.6"
                />
              )}

              {CONSTELLATION_STARS.slice(0, Math.max(0, litCount)).map((pt, i) => {
                if (i === 0) return null;
                const prev = CONSTELLATION_STARS[i - 1];
                return (
                  <motion.line
                    key={i}
                    x1={prev.x}
                    y1={prev.y}
                    x2={pt.x}
                    y2={pt.y}
                    stroke="#F8D258"
                    strokeWidth="0.72"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.95 }}
                    transition={{ duration: 0.35 }}
                  />
                );
              })}

              {completed && (
                <motion.line
                  x1={CONSTELLATION_STARS[CONSTELLATION_STARS.length - 1].x}
                  y1={CONSTELLATION_STARS[CONSTELLATION_STARS.length - 1].y}
                  x2={CONSTELLATION_STARS[0].x}
                  y2={CONSTELLATION_STARS[0].y}
                  stroke="#F8D258"
                  strokeWidth="0.78"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.42 }}
                />
              )}
            </svg>

            {/* Saved Floating Star Lantern Wishes */}
            {skyWishes.map((w) => (
              <div
                key={w.id}
                style={{ left: `${w.x}%`, top: `${w.y}%` }}
                className="hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 bg-[#FFF8DF]/90 border border-[#1A1917] px-2 py-0.5 rounded-full text-[11px] font-hand text-[#1A1917] max-w-[160px] truncate shadow-sm z-10 pointer-events-none"
                title={w.text}
              >
                ✦ {w.text}
              </div>
            ))}

            {/* Numbered Clickable / Draggable Stars */}
            {CONSTELLATION_STARS.map((star, idx) => {
              const isLit = idx < litCount;
              const isNext = idx === litCount && !completed;
              return (
                <motion.button
                  key={idx}
                  type="button"
                  onClick={() => lightStar(idx)}
                  aria-label={`Connect star ${idx + 1}`}
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  animate={
                    isNext
                      ? { scale: [1, 1.24, 1] }
                      : isLit
                        ? { scale: 1.15 }
                        : { scale: 0.9 }
                  }
                  transition={
                    isNext
                      ? { duration: 1.15, repeat: Infinity, ease: 'easeInOut' }
                      : STORYBOOK_SPRING_BOUNCY
                  }
                  className={`-translate-x-1/2 -translate-y-1/2 absolute z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-mono text-xs font-bold border-2 transition-colors ${
                    isLit
                      ? 'bg-[#F4C430] border-[#FFFDF7] text-[#1A1917] shadow-[0_0_18px_rgba(244,196,48,0.9)]'
                      : isNext
                        ? 'bg-[#FFFDF7] border-[#F4C430] text-[#D93829] cursor-pointer shadow-[0_0_16px_rgba(255,253,247,0.85)]'
                        : 'bg-[#1E3148]/75 border-[#FAF7F0]/60 text-[#FAF7F0]/80 cursor-default'
                  }`}
                >
                  {isLit ? '★' : idx + 1}
                </motion.button>
              );
            })}
          </div>
        </motion.section>

        {/* Wish Form */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={STORYBOOK_SPRING}
          className="comic-panel bg-[#FAF7F0] p-5 sm:p-6 flex flex-col gap-4"
        >
          <div className="flex items-start gap-3">
            <FigoSketch className="w-12 h-12 shrink-0" />
            <div className="space-y-0.5">
              <h2 className="font-display text-2xl font-bold text-[#1A1917]">
                {hasName ? `Throw a Wish Up, ${cleanName}` : 'Send a Wish Up'}
              </h2>
              <p className="font-hand text-lg text-[#5C5852]">
                Type something you want for next year and float it into the sky.
              </p>
            </div>
          </div>

          <form onSubmit={handleReleaseWish} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              maxLength={120}
              value={wishDraft}
              onChange={(e) => setWishDraft(e.target.value)}
              placeholder="Write a wish..."
              className="flex-1 px-4 py-2.5 bg-white border-2 border-[#1A1917] font-hand text-xl text-[#1A1917]"
            />
            <motion.button
              type="submit"
              {...TAP_SPRING}
              className="comic-btn-primary px-6 py-2.5 rounded-xl font-hand text-xl inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Send Wish</span>
            </motion.button>
          </form>

          <AnimatePresence>
            {justReleased && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-hand text-xl text-[#2F6B3B] inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Sent! It's up there now.</span>
              </motion.p>
            )}
          </AnimatePresence>

          {skyWishes.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#1A1917]/15">
              {skyWishes.map((w) => (
                <span
                  key={w.id}
                  className="bg-[#FFFDF7] border border-[#1A1917] px-3 py-1 rounded-full font-hand text-base text-[#1A1917]"
                >
                  ✦ {w.text}
                </span>
              ))}
            </div>
          )}
        </motion.section>
      </div>
    </main>
  );
}
