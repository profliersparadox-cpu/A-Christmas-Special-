import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { preloadImage } from '../utils/imagePreload';
import {
  MODAL_BACKDROP_TRANSITION,
  STORYBOOK_EASE,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import {
  playPaperRustle,
  playPartyPop,
  playSecretChime,
  playWaxPop,
} from '../utils/soundFx';
import { type GiftBoxSpec, GiftPackageArt } from './GiftIllustrations';
import { FigoSketch } from './PeanutsDrawings';

type UnwrapPhase = 'wrapped' | 'untied' | 'revealed';

interface GiftUnwrapStageProps {
  gift: GiftBoxSpec | null;
  onEnterScene: (gift: GiftBoxSpec) => void;
  onClose: () => void;
  onCelebrate: () => void;
}

const BURST_PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  const dist = 105 + (i % 3) * 32;
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 30,
    rotate: (i % 2 === 0 ? 1 : -1) * (40 + i * 18),
    glyph: i % 3 === 0 ? '★' : i % 3 === 1 ? '♥' : '✦',
    color: i % 3 === 0 ? '#F4C430' : i % 3 === 1 ? '#D93829' : '#2F6B3B',
  };
});

export function GiftUnwrapStage({
  gift,
  onEnterScene,
  onClose,
  onCelebrate,
}: GiftUnwrapStageProps) {
  const [phase, setPhase] = useState<UnwrapPhase>('wrapped');
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (mq) setPrefersReduced(mq.matches);
  }, []);

  useEffect(() => {
    if (!gift) return;
    setPhase(prefersReduced ? 'revealed' : 'wrapped');
    void preloadImage(gift.previewImage, 'high');
  }, [gift, prefersReduced]);

  useEffect(() => {
    if (!gift) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gift, onClose]);

  if (typeof document === 'undefined') return null;

  const handleAdvance = () => {
    if (!gift) return;
    if (phase === 'wrapped') {
      playPaperRustle();
      setPhase('untied');
    } else if (phase === 'untied') {
      playWaxPop();
      playPartyPop();
      playSecretChime();
      setPhase('revealed');
      onCelebrate();
    }
  };

  const handleSkip = () => {
    if (!gift) return;
    if (phase !== 'revealed') {
      playSecretChime();
      setPhase('revealed');
      onCelebrate();
    } else {
      onEnterScene(gift);
    }
  };

  return createPortal(
    <AnimatePresence>
      {gift && (
        <motion.div
          key="unwrap-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_BACKDROP_TRANSITION}
          role="dialog"
          aria-modal="true"
          aria-label={`Unwrap ${gift.title}`}
          className="fixed inset-0 z-[65] flex items-center justify-center p-4 sm:p-6 bg-[#1A1917]/70 backdrop-blur-[3px] overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={gift.id}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={STORYBOOK_SPRING}
            className="relative w-full max-w-xl comic-panel bg-[#FAF7F0] p-5 sm:p-7 overflow-hidden"
          >
          {/* Golden sunburst rays radiating from the open box */}
          <AnimatePresence>
            {phase === 'revealed' && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.35, rotate: -10 }}
                animate={{ opacity: 1, scale: 1.25, rotate: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: STORYBOOK_EASE }}
                className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
              >
                <div
                  style={{
                    background:
                      'repeating-conic-gradient(from 0deg, rgba(244,196,48,0.22) 0deg 14deg, transparent 14deg 30deg)',
                  }}
                  className="w-[640px] h-[640px] rounded-full"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Header bar */}
          <div className="relative z-20 flex items-center justify-between gap-3 pb-3 border-b border-[#1A1917]/20">
            <div className="flex items-center gap-2">
              <span
                style={{ color: gift.accentColor }}
                className="font-mono text-xs uppercase tracking-[0.16em] font-semibold"
              >
                {gift.tag}
              </span>
              <span className="text-[#5C5852] text-xs font-mono">
                · {gift.tagHint}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {phase !== 'revealed' && (
                <button
                  type="button"
                  onClick={handleSkip}
                  className="text-xs font-mono text-[#5C5852] hover:text-[#1A1917] underline underline-offset-4 cursor-pointer"
                >
                  Skip animation
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close gift stage"
                className="p-1.5 border border-[#1A1917] bg-white hover:bg-[#F2ECE1] cursor-pointer"
              >
                <X className="w-4 h-4 text-[#1A1917]" />
              </button>
            </div>
          </div>

          {/* 3-Step Visual Stage */}
          <div className="relative z-20 py-5 flex flex-col items-center text-center gap-4 min-h-[380px] justify-center">
            {/* Step Progress Dots */}
            <div
              aria-label="Unwrapping progress"
              className="flex items-center gap-2"
            >
              {(['wrapped', 'untied', 'revealed'] as UnwrapPhase[]).map(
                (step, idx) => {
                  const activeIdx =
                    phase === 'wrapped' ? 0 : phase === 'untied' ? 1 : 2;
                  const done = idx <= activeIdx;
                  return (
                    <span
                      key={step}
                      className={`h-2 rounded-full border border-[#1A1917] transition-all duration-300 ${
                        done ? 'w-7 bg-[#D93829]' : 'w-2 bg-white'
                      }`}
                    />
                  );
                }
              )}
            </div>

            {/* Burst particles when popping open */}
            <AnimatePresence>
              {phase === 'revealed' && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none flex items-center justify-center z-30"
                >
                  {BURST_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                      animate={{
                        opacity: 0,
                        x: p.x,
                        y: p.y,
                        scale: 1.35,
                        rotate: p.rotate,
                      }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                      style={{ color: p.color }}
                      className="absolute font-hand text-2xl sm:text-3xl select-none"
                    >
                      {p.glyph}
                    </motion.span>
                  ))}
                </div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              {phase !== 'revealed' ? (
                <motion.div
                  key="package-stage"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.88, y: 12 }}
                  transition={{ duration: 0.16, ease: STORYBOOK_EASE }}
                  className="flex flex-col items-center gap-4 w-full"
                >
                  {/* Interactive Gift Button */}
                  <motion.button
                    type="button"
                    onClick={handleAdvance}
                    animate={
                      phase === 'untied'
                        ? {
                            rotate: [-2.5, 2.5, -2.5, 2.5, 0],
                            y: [0, -6, 0],
                          }
                        : { y: [0, -5, 0] }
                    }
                    transition={
                      phase === 'untied'
                        ? {
                            rotate: {
                              duration: 0.45,
                              repeat: Infinity,
                              repeatDelay: 0.7,
                            },
                            y: {
                              duration: 1.2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            },
                          }
                        : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
                    }
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative w-64 sm:w-72 mx-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D93829] rounded-xl"
                  >
                    {/* Glowing aura behind bow/lid */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-4 rounded-full blur-2xl pointer-events-none transition-colors duration-300 ${
                        phase === 'untied'
                          ? 'bg-[#F4C430]/55'
                          : 'bg-[#F4C430]/25'
                      }`}
                    />
                    <GiftPackageArt
                      shape={gift.shape}
                      phase={phase}
                      className="relative z-10 w-full h-56 drop-shadow-[4px_6px_0px_rgba(26,25,23,0.18)]"
                    />
                  </motion.button>

                  <div className="space-y-2">
                    <motion.p
                      key={phase}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-hand text-2xl sm:text-3xl text-[#1A1917]"
                    >
                      {phase === 'wrapped'
                        ? gift.actionUntie
                        : gift.actionOpen}
                    </motion.p>
                    <p className="font-mono text-xs text-[#5C5852]">
                      {phase === 'wrapped'
                        ? 'Step 1 of 2 — Loose that ribbon first'
                        : 'Step 2 of 2 — Almost inside!'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdvance}
                    className="comic-btn-primary px-6 py-2.5 rounded-xl font-hand text-xl cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>
                      {phase === 'wrapped' ? 'Untie Ribbon' : 'Open Gift!'}
                    </span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="revealed-stage"
                  initial={{ opacity: 0, y: 36, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={STORYBOOK_SPRING_BOUNCY}
                  className="flex flex-col items-center gap-4 w-full max-w-md"
                >
                  {/* Surprise Keepsake Card */}
                  <div className="w-full bg-white border-2 border-[#1A1917] shadow-[5px_5px_0px_#1A1917] p-3.5 sm:p-4 flex flex-col gap-3">
                    <div className="w-full aspect-[16/10] border-2 border-[#1A1917] overflow-hidden bg-[#F8F3E8]">
                      <img
                        src={gift.previewImage}
                        alt={gift.previewAlt}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain bg-[#F8F3E8]"
                      />
                    </div>
                    <div className="text-left space-y-1">
                      <div className="flex items-center gap-2">
                        <FigoSketch className="w-9 h-9 shrink-0" />
                        <div>
                          <h2 className="font-display text-2xl font-bold text-[#1A1917] leading-tight">
                            {gift.title}
                          </h2>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#D93829]">
                            {gift.subtitle}
                          </p>
                        </div>
                      </div>
                      <p className="font-hand text-lg text-[#5C5852] leading-snug pt-1">
                        {gift.revealNote}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => onEnterScene(gift)}
                    {...TAP_SPRING}
                    className="comic-btn-primary px-7 py-3 rounded-xl font-hand text-2xl inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Step Inside</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
