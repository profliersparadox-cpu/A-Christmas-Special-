import { AnimatePresence, motion } from 'motion/react';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_EASE,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
} from '../utils/motionTokens';
import { playChirp, playPaperRustle, playPartyPop } from '../utils/soundFx';
import {
  ChristmasLightGarland,
  ComicCloud,
  FigoSketch,
  HollySprig,
} from './PeanutsDrawings';

interface OpeningSceneProps {
  honoreeName: string;
  greetingText: string;
  onEnterNeighbourhood: () => void;
  onDiscoverSecret: (id: string) => void;
  onCelebrate?: () => void;
}

const NO_PROMPTS = [
  'No',
  'Are you sure?',
  'Look at Figo’s eyes…',
  'Not even for cocoa?',
  'Pretty please?',
  'Santa checked twice!',
  'Okay, try the red one!',
];

const FIGO_LINES = [
  'Figo saved the best Christmas gifts right behind this door.',
  'Oh no… Figo’s floppy ears just drooped a little.',
  'Wait—he even wore his best red scarf just for you.',
  'He brought extra marshmallows for the hot cocoa…',
  'Figo is doing his very best puppy-dog eyes right now.',
  'Even the twinkling lights dimmed for half a second.',
  'Okay, the Yes button is practically begging you now!',
];

interface FloatingHeart {
  id: number;
  x: number;
  color: string;
}

export function OpeningScene({
  honoreeName,
  greetingText,
  onEnterNeighbourhood,
  onDiscoverSecret,
  onCelebrate,
}: OpeningSceneProps) {
  const [noCount, setNoCount] = useState(0);
  const [saidYes, setSaidYes] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [figoTaps, setFigoTaps] = useState(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
    };
  }, []);

  const cleanName = honoreeName.trim();
  const hasName = cleanName.length > 0 && cleanName.toLowerCase() !== 'you';

  // Smoothly grow the Yes button every time No is clicked!
  const yesScale = Math.min(1 + noCount * 0.24, 2.35);
  const yesPadX = Math.min(34 + noCount * 10, 86);
  const yesPadY = Math.min(14 + noCount * 5, 36);
  const yesFontSize = Math.min(20 + noCount * 3.5, 40);
  const noScale = Math.max(1 - noCount * 0.08, 0.62);

  const activeNoLabel = NO_PROMPTS[Math.min(noCount, NO_PROMPTS.length - 1)];
  const activeFigoLine = FIGO_LINES[Math.min(noCount, FIGO_LINES.length - 1)];

  const spawnHearts = (count: number) => {
    const colors = ['#D93829', '#F4C430', '#2F6B3B', '#E86A5E'];
    const batch: FloatingHeart[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + Math.random() + i,
      x: 18 + Math.random() * 64,
      color: colors[i % colors.length],
    }));
    const batchIds = new Set(batch.map((b) => b.id));
    setHearts((prev) => [...prev.slice(-14), ...batch]);
    const tid = window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !batchIds.has(h.id)));
      timersRef.current = timersRef.current.filter((id) => id !== tid);
    }, 2200);
    timersRef.current.push(tid);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  const handleClickNo = () => {
    playChirp();
    setNoCount((c) => c + 1);
    spawnHearts(2);
  };

  const handleClickYes = () => {
    if (saidYes) return;
    playPartyPop();
    setSaidYes(true);
    spawnHearts(10);
    onCelebrate?.();
    const tid = window.setTimeout(() => {
      playPaperRustle();
      onEnterNeighbourhood();
      timersRef.current = timersRef.current.filter((id) => id !== tid);
    }, 1150);
    timersRef.current.push(tid);
  };

  const handleFigoTap = () => {
    playChirp();
    spawnHearts(3);
    const next = figoTaps + 1;
    setFigoTaps(next);
    if (next >= 3) {
      setFigoTaps(0);
      onDiscoverSecret('secret_opening_zzz');
    }
  };

  const activeImage = saidYes
    ? COMIC_ASSETS.openingGift
    : noCount > 0
      ? COMIC_ASSETS.figoSad
      : COMIC_ASSETS.doghouse;

  const activeAlt = saidYes
    ? 'Hand-sketched Figo the reddish-brown cocker spaniel happily leaping beside a twinkling Christmas tree and wrapped gifts'
    : noCount > 0
      ? 'Hand-sketched Figo the reddish-brown cocker spaniel sitting in the snow with huge glossy pleading puppy-dog eyes'
      : 'Hand-sketched Figo the reddish-brown cocker spaniel in a cheerful play-bow pose wearing a tiny red Santa hat';

  return (
    <main className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-6 sm:px-8 relative overflow-hidden">
      {/* Subtle twinkling top light garland across the viewport */}
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={STORYBOOK_SPRING}
        className="w-full max-w-3xl flex flex-col items-center gap-5 pt-6 relative z-10"
      >
        {/* Minimal Comic Header */}
        <motion.div
          {...HEADER_ENTER}
          className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-[0.18em] text-[#5C5852] border-b border-[#1A1917]/20 pb-2"
        >
          <span>Christmas Wish · Figo’s Gift Box</span>
          <span>{hasName ? `For ${cleanName}` : 'December 25'}</span>
        </motion.div>

        {/* Animated Storybook Card Starring Figo */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setParallax({ x: 0, y: 0 })}
          className="relative w-full comic-panel bg-[#FAF7F0] p-4 sm:p-7 overflow-hidden"
        >
          {/* Floating hearts/stars burst layer */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
            {hearts.map((h) => (
              <span
                key={h.id}
                style={{ left: `${h.x}%`, bottom: '18%', color: h.color }}
                className="absolute font-hand text-2xl sm:text-3xl animate-heart-rise select-none"
              >
                ♥
              </span>
            ))}
          </div>

          {/* Illustrated Sketched Figo Frame */}
          <motion.div
            animate={
              saidYes
                ? { scale: [1, 1.03, 1], rotate: [0, -1, 1, 0] }
                : noCount > 0
                  ? { x: [0, -5, 5, -3, 0] }
                  : { y: [0, -4, 0] }
            }
            transition={
              saidYes
                ? { duration: 0.65, ease: 'easeInOut' }
                : noCount > 0
                  ? { duration: 0.42 }
                  : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[360px] border-2 border-[#1A1917] bg-[#F8F3E8] overflow-hidden"
          >
            {/* Soft drifting clouds */}
            <div
              style={{
                transform: `translate(${parallax.x * -12}px, ${parallax.y * -6}px)`,
                transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="absolute top-3 left-4 pointer-events-none z-10 opacity-75"
            >
              <ComicCloud className="w-16 sm:w-20 animate-cloud-drift" />
            </div>

            <button
              type="button"
              onClick={handleFigoTap}
              aria-label="Pet Figo the brown cocker spaniel"
              className="w-full h-full relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D93829]"
            >
              {(
                [
                  {
                    src: COMIC_ASSETS.doghouse,
                    alt: 'Hand-sketched Figo the reddish-brown cocker spaniel in a cheerful play-bow pose wearing a tiny red Santa hat',
                    fit: 'w-full h-full object-contain object-center',
                    priority: 'high' as const,
                    decoding: 'sync' as const,
                  },
                  {
                    src: COMIC_ASSETS.figoSad,
                    alt: 'Hand-sketched Figo the reddish-brown cocker spaniel sitting in the snow with huge glossy pleading puppy-dog eyes',
                    fit: 'w-full h-full object-contain object-center',
                    priority: 'high' as const,
                    decoding: 'async' as const,
                  },
                  {
                    src: COMIC_ASSETS.openingGift,
                    alt: 'Hand-sketched Figo the reddish-brown cocker spaniel happily leaping beside a twinkling Christmas tree and wrapped gifts',
                    fit: 'w-full h-full object-cover object-right',
                    priority: 'auto' as const,
                    decoding: 'async' as const,
                  },
                ] as const
              ).map((layer) => {
                const isActive = activeImage === layer.src;
                return (
                  <motion.img
                    key={layer.src}
                    src={layer.src}
                    alt={isActive ? activeAlt : layer.alt}
                    aria-hidden={!isActive}
                    fetchPriority={layer.priority}
                    decoding={layer.decoding}
                    referrerPolicy="no-referrer"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.025,
                    }}
                    transition={{ duration: 0.16, ease: STORYBOOK_EASE }}
                    className={`absolute inset-0 will-change-[opacity,transform] ${layer.fit} ${
                      isActive ? 'z-10' : 'z-0 pointer-events-none'
                    }`}
                  />
                );
              })}
            </button>

            {/* Swaying holly sprigs */}
            <HollySprig className="hidden sm:block absolute bottom-2 left-3 w-11 h-7 animate-flower-sway pointer-events-none z-20" />
            <HollySprig className="hidden sm:block absolute bottom-2 right-3 w-11 h-7 animate-flower-sway pointer-events-none z-20 -scale-x-100" />
          </motion.div>

          {/* Big Animated Question + Growing Yes Button */}
          <div className="pt-6 pb-2 flex flex-col items-center text-center gap-4">
            <AnimatePresence mode="wait">
              {saidYes ? (
                <motion.div
                  key="yay-state"
                  initial={{ opacity: 0, scale: 0.84, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="flex flex-col items-center gap-2 py-2"
                >
                  <div className="flex items-center gap-2">
                    <FigoSketch className="w-12 h-12 animate-snoopy-dance" />
                    <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#D93829] leading-tight">
                      Yay! Merry Christmas!
                    </h1>
                  </div>
                  <p className="font-hand text-xl sm:text-2xl text-[#1A1917]">
                    Figo is unwrapping your Christmas gifts right now…
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="question-state"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-4 w-full"
                >
                  <div className="space-y-1.5">
                    <h1
                      className="font-display text-3xl sm:text-5xl font-bold text-[#1A1917] leading-[1.12]"
                      style={{ textWrap: 'balance' }}
                    >
                      Will you be my Christmas wish?
                    </h1>
                    <motion.p
                      key={activeFigoLine}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28 }}
                      className="font-hand text-lg sm:text-xl text-[#5C5852]"
                    >
                      {noCount === 0
                        ? greetingText || activeFigoLine
                        : activeFigoLine}
                    </motion.p>
                  </div>

                  {/* Interactive Yes (grows bigger & bigger!) / No buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2 min-h-[112px] w-full">
                    <motion.button
                      type="button"
                      onClick={handleClickYes}
                      animate={{
                        scale: yesScale,
                        paddingLeft: `${yesPadX}px`,
                        paddingRight: `${yesPadX}px`,
                        paddingTop: `${yesPadY}px`,
                        paddingBottom: `${yesPadY}px`,
                        fontSize: `${yesFontSize}px`,
                      }}
                      whileHover={{
                        scale: yesScale * 1.06,
                        rotate: [-1, 1.5, -1],
                        transition: { duration: 0.35 },
                      }}
                      whileTap={{ scale: yesScale * 0.94 }}
                      transition={STORYBOOK_SPRING_BOUNCY}
                      className="relative overflow-hidden bg-[#D93829] hover:bg-[#C22F21] text-white font-hand font-bold leading-none border-2 border-[#1A1917] shadow-[4px_4px_0px_#1A1917] hover:shadow-[6px_6px_0px_#1A1917] rounded-2xl cursor-pointer z-20 whitespace-nowrap"
                    >
                      {/* Glossy holiday shimmer sweep */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 w-10 bg-white/30 blur-[2px] animate-shimmer pointer-events-none"
                      />
                      <span className="relative z-10 inline-flex items-center gap-2">
                        <span>Yes!</span>
                        <span aria-hidden="true">♥</span>
                      </span>
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={handleClickNo}
                      animate={{
                        scale: noScale,
                        x: noCount > 0 ? (noCount % 2 === 0 ? -8 : 8) : 0,
                      }}
                      whileHover={{ scale: noScale * 1.05 }}
                      whileTap={{ scale: noScale * 0.9, rotate: -6 }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 18,
                      }}
                      className="bg-[#FAF7F0] hover:bg-[#F2ECE1] text-[#5C5852] font-hand text-lg sm:text-xl px-5 py-2.5 border-2 border-[#1A1917] shadow-[2.5px_2.5px_0px_#1A1917] rounded-xl cursor-pointer whitespace-nowrap z-10"
                    >
                      {activeNoLabel}
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Quiet paw-print footer hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.5 }}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C5852] text-center"
        >
          Starring Figo · A hand-wrapped Christmas surprise
        </motion.p>
      </motion.div>
    </main>
  );
}
