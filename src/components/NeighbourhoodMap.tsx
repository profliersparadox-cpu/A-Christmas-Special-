import { AnimatePresence, motion } from 'motion/react';
import { Gift, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { COMIC_ASSETS, type SceneId } from '../types';
import { SECRET_TIDBITS } from '../utils/discoveryStore';
import { preloadImage } from '../utils/imagePreload';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
} from '../utils/motionTokens';
import { playChirp, playPaperRustle, playPartyPop } from '../utils/soundFx';
import {
  CHRISTMAS_GIFTS,
  type GiftBoxSpec,
  GiftPackageArt,
} from './GiftIllustrations';
import { GiftUnwrapStage } from './GiftUnwrapStage';
import {
  ChristmasLightGarland,
  FigoSketch,
  HollySprig,
} from './PeanutsDrawings';

interface NeighbourhoodMapProps {
  honoreeName: string;
  onSelectScene: (scene: SceneId) => void;
  onOpenOpening: () => void;
  onDiscoverSecret: (id: string) => void;
  discoveredSecrets: string[];
  visitedScenes: SceneId[];
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onOpenRiddles: () => void;
  onOpenBackup?: () => void;
  onCelebrate: () => void;
}

const EXTRA_CORNERS: Array<{ id: SceneId; label: string }> = [
  { id: 'music', label: 'Record Player' },
  { id: 'dressup', label: 'Dress-Up' },
  { id: 'comic', label: 'Photo Strip' },
  { id: 'typewriter', label: 'Typewriter' },
  { id: 'stairwell', label: 'The Stairwell' },
  { id: 'doghouse', label: 'Cozy Doghouse' },
];

export function NeighbourhoodMap({
  honoreeName,
  onSelectScene,
  onOpenOpening,
  onDiscoverSecret,
  discoveredSecrets,
  visitedScenes,
  snowEnabled,
  onToggleSnow,
  onOpenRiddles,
  onOpenBackup,
  onCelebrate,
}: NeighbourhoodMapProps) {
  const [activeGift, setActiveGift] = useState<GiftBoxSpec | null>(null);
  const [figoMessage, setFigoMessage] = useState(
    'Pick any wrapped present to untie its ribbon and see what Figo hid inside!'
  );
  const [hollyTaps, setHollyTaps] = useState(0);
  const [unwrappedOverride, setUnwrappedOverride] = useState<boolean>(false);
  const [showExtras, setShowExtras] = useState(false);

  const cleanName = honoreeName.trim();
  const hasName = cleanName.length > 0 && cleanName.toLowerCase() !== 'you';

  const totalSecrets = SECRET_TIDBITS.length;
  const foundCount = discoveredSecrets.filter((id) =>
    SECRET_TIDBITS.some((t) => t.id === id)
  ).length;

  const isOpened = (id: SceneId) =>
    !unwrappedOverride && visitedScenes.includes(id);

  const openedGiftCount = CHRISTMAS_GIFTS.filter((g) => isOpened(g.id)).length;

  const handleSelectGift = (gift: GiftBoxSpec) => {
    playPaperRustle();
    setActiveGift(gift);
  };

  const handleEnterGiftScene = (gift: GiftBoxSpec) => {
    setActiveGift(null);
    setUnwrappedOverride(false);
    setFigoMessage(`Hope you love “${gift.title}”!`);
    onSelectScene(gift.id);
  };

  const handleHollyTap = () => {
    playChirp();
    const next = hollyTaps + 1;
    setHollyTaps(next);
    if (next >= 3) {
      setHollyTaps(0);
      setFigoMessage('Something shiny fluttered out from beneath the holly!');
      onDiscoverSecret('secret_map_daisy');
    } else {
      setFigoMessage(
        next === 1
          ? 'The holly rustled… tap it once or twice more.'
          : 'Almost loose—one more gentle tap!'
      );
    }
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden">
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-95" />

      <div className="max-w-6xl mx-auto pt-8 flex flex-col gap-6 relative z-10">
        {/* Clean Editorial Masthead */}
        <motion.header
          {...HEADER_ENTER}
          className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1A1917] pb-3"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#D93829]">
              Merry Christmas {hasName ? `· For ${cleanName}` : ''} · Starring Figo
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1917] leading-tight mt-0.5">
              Your Christmas Gifts
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs text-[#5C5852] tabular-nums">
              {openedGiftCount} of {CHRISTMAS_GIFTS.length} opened
            </span>
            <button
              type="button"
              onClick={onOpenOpening}
              className="font-hand text-lg text-[#1A1917] hover:text-[#D93829] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ask again
            </button>
          </div>
        </motion.header>

        {/* Storybook Welcome Banner featuring sketched leaping Figo & the 5 wrapped gifts */}
        <motion.section
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...STORYBOOK_SPRING, delay: 0.05 }}
          className="relative comic-panel bg-[#F8F3E8] overflow-hidden min-h-[210px] sm:min-h-[245px] flex items-center"
        >
          {/* Full-bleed sketched illustration anchored on the right side */}
          <img
            src={COMIC_ASSETS.peanutsPartyRoom}
            alt="Hand-sketched Figo the reddish-brown cocker spaniel leaping joyfully next to a twinkling Christmas tree and five wrapped presents"
            referrerPolicy="no-referrer"
            className="hidden md:block absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
          />
          {/* Subtle cream readability wash behind left text */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#F8F3E8] via-[#F8F3E8]/90 to-transparent pointer-events-none"
          />

          <div className="relative z-10 w-full p-4 sm:p-6 md:p-7 flex flex-col gap-4 md:max-w-[50%]">
            <div className="md:hidden w-full aspect-[16/9] border-2 border-[#1A1917] overflow-hidden bg-[#F8F3E8]">
              <img
                src={COMIC_ASSETS.peanutsPartyRoom}
                alt="Hand-sketched Figo leaping joyfully beside a twinkling Christmas tree and wrapped presents"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right"
              />
            </div>

            <div className="flex items-start gap-3">
              <motion.button
                type="button"
                onClick={() => {
                  playChirp();
                  onCelebrate();
                  setFigoMessage('Woof! Figo did a happy spin beside the tree!');
                }}
                whileHover={{ scale: 1.08, rotate: -6 }}
                whileTap={{ scale: 0.92 }}
                aria-label="Say hello to Figo"
                className="bg-white border-2 border-[#1A1917] rounded-full p-1 shadow-[2px_2px_0px_#1A1917] cursor-pointer shrink-0"
              >
                <FigoSketch className="w-12 h-12" />
              </motion.button>
              <AnimatePresence mode="wait">
                <motion.p
                  key={figoMessage}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                  className="font-hand text-xl sm:text-2xl text-[#1A1917] leading-snug pt-0.5"
                >
                  {figoMessage}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  playPartyPop();
                  onCelebrate();
                  setFigoMessage('Snow & golden sparkles everywhere!');
                }}
                className="comic-btn-secondary px-3.5 py-1.5 rounded text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D93829]" />
                <span>Toss Sparkles</span>
              </button>
              {openedGiftCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    playPaperRustle();
                    setUnwrappedOverride(true);
                    setFigoMessage('All five presents are freshly tied with ribbon again!');
                  }}
                  className="text-xs font-mono text-[#5C5852] hover:text-[#D93829] inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Rewrap all gifts</span>
                </button>
              )}
            </div>
          </div>
        </motion.section>

        {/* 5 Truly Distinct Mystery Wrapped Gifts (NO spoiler photos outside!) */}
        <section
          aria-label="Wrapped Christmas Gifts"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 py-2"
        >
          {CHRISTMAS_GIFTS.map((gift, index) => {
            const opened = isOpened(gift.id);

            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  ...STORYBOOK_SPRING,
                  delay: 0.08 + index * 0.07,
                }}
                className={
                  index === 3 || index === 4 ? 'lg:translate-x-[52%]' : ''
                }
              >
                <motion.button
                  type="button"
                  onClick={() => handleSelectGift(gift)}
                  onPointerEnter={() => void preloadImage(gift.previewImage, 'high')}
                  onFocus={() => void preloadImage(gift.previewImage, 'high')}
                  animate={{ y: [0, -5, 0], rotate: gift.tilt }}
                  whileHover={{
                    y: -10,
                    rotate: 0,
                    scale: 1.03,
                    transition: STORYBOOK_SPRING_BOUNCY,
                  }}
                  whileTap={{ scale: 0.96, transition: STORYBOOK_SPRING_BOUNCY }}
                  transition={{
                    y: {
                      duration: 3.8 + index * 0.3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: gift.floatDelay,
                    },
                    rotate: { duration: 0.28 },
                  }}
                  className="group relative w-full text-center flex flex-col items-center p-4 pb-5 rounded-xl bg-[#FFFDF7]/75 hover:bg-[#FFFDF7] border-2 border-[#1A1917]/15 hover:border-[#1A1917] hover:shadow-[6px_6px_0px_#D93829] transition-all focus-visible:outline-2 focus-visible:outline-[#D93829] cursor-pointer"
                >
                  {/* Tiny Mystery Tag */}
                  <div className="w-full flex items-center justify-between gap-2 mb-1">
                    <span
                      style={{ color: gift.accentColor }}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] font-semibold"
                    >
                      {gift.tag}
                    </span>
                    {opened ? (
                      <span className="bg-[#E6EFE4] border border-[#2F6B3B] text-[#2F6B3B] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                        Opened ✓
                      </span>
                    ) : (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5852]">
                        Mystery Gift
                      </span>
                    )}
                  </div>

                  {/* Distinct Hand-Drawn Wrapped Package Silhouette */}
                  <div className="w-full max-w-[235px] mx-auto my-1 transition-transform duration-300 group-hover:scale-105">
                    <GiftPackageArt
                      shape={gift.shape}
                      opened={opened}
                      className="w-full h-44 sm:h-48 drop-shadow-[3px_5px_0px_rgba(26,25,23,0.14)]"
                    />
                  </div>

                  {/* Hanging Kraft Tag Label (never spoils the photo inside!) */}
                  <div className="relative bg-[#FAF7F0] border-2 border-[#1A1917] shadow-[3px_3px_0px_#1A1917] px-4 py-2.5 w-full max-w-[240px] -mt-2">
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FFFDF7] border-2 border-[#1A1917]"
                    />
                    <p className="font-hand text-xl sm:text-2xl text-[#1A1917] leading-tight group-hover:text-[#D93829] transition-colors">
                      {opened ? gift.title : `“${gift.tagHint}”`}
                    </p>
                    <p className="font-mono text-[10px] text-[#5C5852] uppercase tracking-wider mt-1 inline-flex items-center gap-1">
                      <Gift className="w-3 h-3 text-[#D93829]" />
                      <span>{opened ? 'Unwrap again' : 'Tap to unwrap'}</span>
                    </p>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </section>

        {/* Quiet Footer & Optional Collapsed Extra Pages */}
        <footer className="flex flex-col gap-3 pt-4 border-t border-[#1A1917]/20">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#5C5852]">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenRiddles}
                className="tabular-nums underline underline-offset-4 hover:text-[#1A1917] cursor-pointer"
              >
                {foundCount === totalSecrets
                  ? `All ${totalSecrets} hidden notes found`
                  : `Hidden notes: ${foundCount} of ${totalSecrets}`}
              </button>
              <button
                type="button"
                onClick={() => setShowExtras((v) => !v)}
                className="underline underline-offset-4 hover:text-[#1A1917] cursor-pointer"
              >
                {showExtras ? 'Hide extra pages' : 'Extra keepsake pages'}
              </button>
              {onOpenBackup && (
                <button
                  type="button"
                  onClick={() => {
                    playPaperRustle();
                    onOpenBackup();
                  }}
                  className="underline underline-offset-4 hover:text-[#2F6B3B] cursor-pointer"
                >
                  Backup
                </button>
              )}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onToggleSnow}
                className="text-xs font-mono text-[#5C5852] hover:text-[#1A1917] underline underline-offset-4 cursor-pointer"
              >
                {snowEnabled ? 'Pause snowfall' : 'Turn on snowfall'}
              </button>
              <button
                type="button"
                onClick={handleHollyTap}
                aria-label="Holly sprig beside the gifts"
                className="animate-flower-sway cursor-pointer hover:scale-110 transition-transform"
              >
                <HollySprig className="w-9 h-6" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showExtras && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-2 pt-2 pb-1">
                  {EXTRA_CORNERS.map((corner) => (
                    <button
                      key={corner.id}
                      type="button"
                      onClick={() => {
                        playPaperRustle();
                        onSelectScene(corner.id);
                      }}
                      className="px-3 py-1 text-xs font-medium bg-[#FAF7F0] hover:bg-[#FFF8DF] border border-[#1A1917] cursor-pointer transition-colors"
                    >
                      {corner.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </footer>
      </div>

      {/* Interactive Multi-Step Gift Unwrapping Stage */}
      <GiftUnwrapStage
        gift={activeGift}
        onEnterScene={handleEnterGiftScene}
        onClose={() => setActiveGift(null)}
        onCelebrate={onCelebrate}
      />
    </main>
  );
}
