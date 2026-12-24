import { AnimatePresence, motion, useAnimationControls } from 'motion/react';
import { ArrowLeft, Moon, Sparkles, Sun } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import { playChirp, playPartyPop, playSecretChime } from '../utils/soundFx';
import { ChristmasLightGarland, FigoSketch, HollySprig } from './PeanutsDrawings';

interface SnowGlobeSceneProps {
  honoreeName: string;
  onBack: () => void;
  onCelebrate: () => void;
}

interface GlobeFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  gold: boolean;
  alpha: number;
  driftPhase: number;
}

const ENGRAVED_MESSAGES = [
  'Shake to stir a tiny Christmas flurry around Figo.',
  'Warm cabin lights, soft snowfall, and you on my mind.',
  'Every flake is a tiny wish for the happiest year ahead.',
  'Quiet winter magic, sealed safe inside glass forever.',
];

export function SnowGlobeScene({
  honoreeName,
  onBack,
  onCelebrate,
}: SnowGlobeSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flakesRef = useRef<GlobeFlake[]>([]);
  const energyRef = useRef(0.35);
  const [shakeCount, setShakeCount] = useState(0);
  const [nightMode, setNightMode] = useState(false);
  const [plaqueIndex, setPlaqueIndex] = useState(0);
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const shakeCountRef = useRef(0);
  const secretUnlockedRef = useRef(false);
  const globeControls = useAnimationControls();

  const cleanName = honoreeName.trim();
  const hasName = cleanName.length > 0 && cleanName.toLowerCase() !== 'you';

  useEffect(() => {
    const size = 380;
    flakesRef.current = Array.from({ length: 85 }, (_, i) => ({
      x: Math.random() * size,
      y: Math.random() * size,
      vx: (Math.random() - 0.5) * 0.4,
      vy: 0.4 + Math.random() * 0.9,
      r: i % 6 === 0 ? 3.2 : 1.6 + Math.random() * 2,
      gold: i % 7 === 0,
      alpha: 0.55 + Math.random() * 0.45,
      driftPhase: Math.random() * Math.PI * 2,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 380;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 4;
    let raf = 0;
    let t = 0;

    const render = () => {
      t += 0.025;
      energyRef.current = Math.max(0.28, energyRef.current * 0.985);
      const energy = energyRef.current;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      for (const f of flakesRef.current) {
        const swirlX =
          Math.sin(t * 1.4 + f.driftPhase) * 0.7 * energy +
          (f.y < cy ? 0.25 : -0.25) * (energy - 0.28) * 1.4;
        f.x += f.vx * energy + swirlX;
        f.y += f.vy * (0.65 + energy * 0.95);

        if (energy > 1.35) {
          f.y -= (Math.random() * 2.2) * (energy - 1.1);
          f.x += (Math.random() - 0.5) * 3.8 * (energy - 1.0);
        }

        if (f.y > size - 8) {
          f.y = 6 + Math.random() * 18;
          f.x = 30 + Math.random() * (size - 60);
        }
        if (f.x < 4) f.x = size - 8;
        if (f.x > size - 4) f.x = 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        if (f.gold) {
          ctx.fillStyle = `rgba(244, 196, 48, ${Math.min(1, f.alpha + (nightMode ? 0.2 : 0))})`;
        } else {
          ctx.fillStyle = `rgba(255, 253, 247, ${f.alpha})`;
        }
        ctx.fill();
      }

      ctx.restore();
      raf = window.requestAnimationFrame(render);
    };

    raf = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(raf);
  }, [nightMode]);

  const handleShake = useCallback(() => {
    energyRef.current = 3.1;
    // Kick flakes upwards for authentic snow-globe swirl
    for (const f of flakesRef.current) {
      f.vx = (Math.random() - 0.5) * 5.2;
      f.vy = -(1.5 + Math.random() * 3.2);
      if (f.y > 260) f.y = 140 + Math.random() * 120;
    }
    void globeControls.start({
      rotate: [0, -6, 5, -3, 1.5, 0],
      x: [0, -9, 8, -5, 2, 0],
      transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
    });
    setPlaqueIndex((i) => (i + 1) % ENGRAVED_MESSAGES.length);
    shakeCountRef.current += 1;
    const next = shakeCountRef.current;
    setShakeCount(next);
    if (next === 3 && !secretUnlockedRef.current) {
      secretUnlockedRef.current = true;
      setSecretUnlocked(true);
      playSecretChime();
      playPartyPop();
      onCelebrate();
    } else {
      playChirp();
    }
  }, [globeControls, onCelebrate]);

  return (
    <main
      className={`min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden transition-colors duration-700 ${
        nightMode ? 'bg-[#1D2B3D]' : 'bg-[#FAF7F0]'
      }`}
    >
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-90" />

      <div className="max-w-4xl mx-auto pt-8 flex flex-col gap-6 relative z-10">
        {/* Top Bar */}
        <motion.header
          {...HEADER_ENTER}
          className={`flex flex-wrap items-center justify-between gap-4 border-b-2 pb-3 ${
            nightMode ? 'border-[#FAF7F0]/25' : 'border-[#1A1917]'
          }`}
        >
          <button
            type="button"
            onClick={onBack}
            className={`inline-flex items-center gap-2 font-hand text-xl cursor-pointer ${
              nightMode
                ? 'text-[#FAF7F0] hover:text-[#F4C430]'
                : 'text-[#1A1917] hover:text-[#D93829]'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Gifts</span>
          </button>

          <div className="flex items-center gap-3">
            <span
              className={`font-mono text-xs uppercase tracking-[0.16em] ${
                nightMode ? 'text-[#F4C430]' : 'text-[#D93829]'
              }`}
            >
              Gift 01 · Snow Globe
            </span>
          </div>
        </motion.header>

        {/* Centerpiece Stage */}
        <motion.section
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={STORYBOOK_SPRING}
          className="flex flex-col items-center text-center gap-5 py-2"
        >
          <div className="space-y-1">
            <h1
              className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${
                nightMode ? 'text-[#FAF7F0]' : 'text-[#1A1917]'
              }`}
            >
              Figo’s Winter Snow Globe
            </h1>
            <p
              className={`font-hand text-xl sm:text-2xl ${
                nightMode ? 'text-[#DCE5F0]' : 'text-[#5C5852]'
              }`}
            >
              Tap the glass or hit Shake to swirl the snow around Figo
            </p>
          </div>

          {/* Interactive Shakeable Glass Globe + Carved Wooden Base */}
          <motion.div
            animate={globeControls}
            className="relative flex flex-col items-center select-none will-change-transform"
          >
            {/* Ambient warm glow aura in Starry Eve mode */}
            <div
              aria-hidden="true"
              className={`absolute -inset-6 rounded-full blur-3xl pointer-events-none transition-opacity duration-700 ${
                nightMode
                  ? 'bg-[#F4C430]/22 opacity-100'
                  : 'bg-[#F4C430]/10 opacity-40'
              }`}
            />

            {/* Circular Glass Sphere */}
            <button
              type="button"
              onClick={handleShake}
              aria-label="Shake Figo's snow globe"
              className="relative w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] rounded-full border-[4px] border-[#1A1917] shadow-[0_14px_34px_rgba(26,25,23,0.22)] overflow-hidden bg-[#F7F2E6] cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#D93829]"
            >
              {/* Hand-sketched Figo inside the snowy scene */}
              <img
                src={COMIC_ASSETS.figoSnowglobe}
                alt="Hand-sketched Figo wearing a red knit scarf beside a miniature twinkling Christmas tree and glowing cabin"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover scale-[1.06] transition-all duration-700 ${
                  nightMode ? 'brightness-[0.82] saturate-[1.15]' : 'brightness-100'
                }`}
              />

              {/* Subtle twilight indigo overlay in night mode */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-[#1B314C]/35 mix-blend-multiply transition-opacity duration-700 pointer-events-none ${
                  nightMode ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Live Swirling Snow & Golden Motes Canvas */}
              <canvas
                ref={canvasRef}
                width={380}
                height={380}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              />

              {/* Delicate Glass Reflection Arc */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M36 78 C46 42 78 24 114 26"
                  stroke="#FFFFFF"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.48"
                />
                <circle cx="33" cy="92" r="3.5" fill="#FFFFFF" opacity="0.45" />
                <path
                  d="M164 134 C156 156 138 172 114 178"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.28"
                />
              </svg>
            </button>

            {/* Carved Walnut Pedestal Base */}
            <div className="relative -mt-6 z-20 w-[264px] sm:w-[318px] flex flex-col items-center">
              <div className="w-[82%] h-5 bg-[#4D2E1A] border-[3px] border-[#1A1917] rounded-t-xl shadow-inner" />
              <div className="w-full px-5 py-4 bg-gradient-to-b from-[#6E4226] to-[#4A2B17] border-[3px] border-[#1A1917] rounded-b-2xl rounded-t-md shadow-[4px_6px_0px_#1A1917] flex flex-col items-center gap-2">
                {/* Brass Engraved Plaque */}
                <div className="w-full bg-gradient-to-b from-[#F4C430] to-[#D4A221] border-2 border-[#1A1917] px-3 py-2 rounded shadow-inner">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={plaqueIndex}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.24 }}
                      className="font-hand text-base sm:text-lg text-[#1A1917] leading-snug"
                    >
                      {hasName ? `For ${cleanName} · ` : ''}
                      {ENGRAVED_MESSAGES[plaqueIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <motion.button
              type="button"
              onClick={handleShake}
              {...TAP_SPRING}
              className="comic-btn-primary px-6 py-2.5 rounded-xl font-hand text-xl inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Shake Snow Globe</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => {
                playChirp();
                setNightMode((n) => !n);
              }}
              {...TAP_SPRING}
              className="comic-btn-secondary px-5 py-2.5 rounded-xl font-hand text-lg inline-flex items-center gap-2 cursor-pointer"
            >
              {nightMode ? (
                <>
                  <Sun className="w-4 h-4 text-[#D93829]" />
                  <span>Daylight Glow</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#233B52]" />
                  <span>Starry Eve Glow</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Unlocked hidden message after 3 shakes */}
          <AnimatePresence>
            {secretUnlocked && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={STORYBOOK_SPRING_BOUNCY}
                className="max-w-md comic-panel bg-[#FFFDF7] p-4 flex items-center gap-3 text-left"
              >
                <FigoSketch className="w-12 h-12 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#D93829]">
                    Shaken {shakeCount} times · Secret Note Found
                  </p>
                  <p className="font-hand text-lg text-[#1A1917] leading-snug">
                    “You shook up a real blizzard! If I could shrink one cozy moment down to keep forever, it would be laughing beside you.”
                  </p>
                </div>
                <HollySprig className="w-8 h-6 shrink-0" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>
      </div>
    </main>
  );
}
