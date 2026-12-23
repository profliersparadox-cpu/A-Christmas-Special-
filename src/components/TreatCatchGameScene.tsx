import { AnimatePresence, motion, useAnimationControls } from 'motion/react';
import { ArrowLeft, Play, RotateCcw, Trophy } from 'lucide-react';
import { type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import { playChirp, playPartyPop, playSecretChime } from '../utils/soundFx';
import { ChristmasLightGarland, FigoSketch } from './PeanutsDrawings';

interface TreatCatchGameSceneProps {
  onBack: () => void;
  onCelebrate: () => void;
}

type TreatKind = 'cookie' | 'peppermint' | 'bell' | 'coal';

interface FallingTreat {
  id: number;
  kind: TreatKind;
  x: number; // percent 8..92
  y: number; // percent 0..104
  speed: number;
  rot: number;
  spin: number;
}

interface ScorePop {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

const HIGH_SCORE_KEY = 'figo_treat_catch_high_v1';
const GAME_SECONDS = 25;

function loadHighScore(): number {
  try {
    const val = Number(window.localStorage.getItem(HIGH_SCORE_KEY) || '0');
    return Number.isFinite(val) ? val : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number) {
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // ignore storage errors
  }
}

function TreatGlyph({ kind }: { kind: TreatKind }) {
  if (kind === 'cookie') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.3)]">
        <path
          d="M20 3 L24.6 13.6 L36 14.8 L27.2 22.4 L29.8 34 L20 27.8 L10.2 34 L12.8 22.4 L4 14.8 L15.4 13.6 Z"
          fill="#C27B42"
          stroke="#2B1C14"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="19" r="2" fill="#FFFDF7" />
        <circle cx="15" cy="22" r="1.4" fill="#D93829" />
        <circle cx="25" cy="22" r="1.4" fill="#2F6B3B" />
      </svg>
    );
  }
  if (kind === 'peppermint') {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.3)]">
        <circle cx="20" cy="20" r="15" fill="#FFFDF7" stroke="#2B1C14" strokeWidth="2.2" />
        <path
          d="M20 5 A15 15 0 0 1 35 20 L20 20 Z M20 35 A15 15 0 0 1 5 20 L20 20 Z"
          fill="#D93829"
        />
        <circle cx="20" cy="20" r="5" fill="#FFFDF7" stroke="#D93829" strokeWidth="1.8" />
      </svg>
    );
  }
  if (kind === 'bell') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.3)]">
        <path
          d="M20 6 C12 6 8 13 8 22 L5 28 H35 L32 22 C32 13 28 6 20 6 Z"
          fill="#F4C430"
          stroke="#2B1C14"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="31" r="4" fill="#C9951E" stroke="#2B1C14" strokeWidth="2" />
        <path d="M13 18 C13 13 16 10 20 10" stroke="#FFFDF7" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      </svg>
    );
  }
  // coal
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.3)]">
      <path
        d="M11 10 L23 6 L33 15 L31 28 L18 33 L7 25 Z"
        fill="#3A3835"
        stroke="#1A1917"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M13 15 L19 12 L25 18" stroke="#68645E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TreatCatchGameScene({
  onBack,
  onCelebrate,
}: TreatCatchGameSceneProps) {
  const [status, setStatus] = useState<'ready' | 'playing' | 'done'>('ready');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [figoX, setFigoX] = useState(50);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [treats, setTreats] = useState<FallingTreat[]>([]);
  const [pops, setPops] = useState<ScorePop[]>([]);

  const figoControls = useAnimationControls();
  const figoXRef = useRef(50);
  const treatsRef = useRef<FallingTreat[]>([]);
  const timersRef = useRef<number[]>([]);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const arenaRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const startGame = useCallback(() => {
    playPartyPop();
    clearTimers();
    scoreRef.current = 0;
    treatsRef.current = [];
    setScore(0);
    setTimeLeft(GAME_SECONDS);
    setTreats([]);
    setPops([]);
    figoXRef.current = 50;
    setFigoX(50);
    setFacing(1);
    setStatus('playing');
  }, [clearTimers]);

  // Keyboard steering
  useEffect(() => {
    if (status !== 'playing') return;
    const onDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
      }
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [status]);

  // Countdown timer (keeps state updaters pure)
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status !== 'playing' || timeLeft > 0) return;
    setStatus('done');
    playSecretChime();
    onCelebrate();
    if (scoreRef.current > loadHighScore()) {
      setHighScore(scoreRef.current);
      saveHighScore(scoreRef.current);
    }
  }, [status, timeLeft, onCelebrate]);

  // Game animation loop
  useEffect(() => {
    if (status !== 'playing') return;
    let raf = 0;
    let last = performance.now();
    let spawnAcc = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Move Figo with keyboard
      const moveSpeed = 68;
      if (keysRef.current.left && !keysRef.current.right) {
        figoXRef.current = Math.max(9, figoXRef.current - moveSpeed * dt);
        setFacing(-1);
        setFigoX(figoXRef.current);
      } else if (keysRef.current.right && !keysRef.current.left) {
        figoXRef.current = Math.min(91, figoXRef.current + moveSpeed * dt);
        setFacing(1);
        setFigoX(figoXRef.current);
      }

      spawnAcc += dt;
      if (spawnAcc >= 0.62) {
        spawnAcc = 0;
        const roll = Math.random();
        const kind: TreatKind =
          roll < 0.42
            ? 'cookie'
            : roll < 0.72
              ? 'peppermint'
              : roll < 0.85
                ? 'bell'
                : 'coal';
        treatsRef.current.push({
          id: nextIdRef.current++,
          kind,
          x: 10 + Math.random() * 80,
          y: -4,
          speed: kind === 'bell' ? 44 : 29 + Math.random() * 14,
          rot: Math.random() * 360,
          spin: (Math.random() - 0.5) * 140,
        });
      }

      const next: FallingTreat[] = [];
      const caught: ScorePop[] = [];
      let scoreDelta = 0;
      let anyGoodCatch = false;

      for (const item of treatsRef.current) {
        const ny = item.y + item.speed * dt;
        const nrot = item.rot + item.spin * dt;
        const dx = Math.abs(item.x - figoXRef.current);
        if (ny >= 74 && ny <= 92 && dx <= 12) {
          const delta =
            item.kind === 'bell'
              ? 3
              : item.kind === 'cookie'
                ? 2
                : item.kind === 'peppermint'
                  ? 1
                  : -2;
          scoreDelta += delta;
          if (item.kind === 'coal') {
            caught.push({
              id: nextIdRef.current++,
              x: item.x,
              y: 72,
              text: 'Coal! -2',
              color: '#5C5852',
            });
          } else {
            anyGoodCatch = true;
            caught.push({
              id: nextIdRef.current++,
              x: item.x,
              y: 72,
              text: delta === 3 ? 'Bell! +3' : `+${delta}`,
              color: delta === 3 ? '#B68018' : '#2F6B3B',
            });
          }
          continue;
        }
        if (ny < 106) {
          next.push({ ...item, y: ny, rot: nrot });
        }
      }

      treatsRef.current = next;
      setTreats(next);

      if (caught.length > 0) {
        scoreRef.current = Math.max(0, scoreRef.current + scoreDelta);
        setScore(scoreRef.current);
        if (anyGoodCatch) {
          playChirp();
        }
        void figoControls.start({
          scale: [1.16, 1],
          y: [-7, 0],
          transition: STORYBOOK_SPRING_BOUNCY,
        });
        const caughtIds = new Set(caught.map((c) => c.id));
        setPops((prev) => [...prev.slice(-8), ...caught]);
        const tid = window.setTimeout(() => {
          setPops((prev) => prev.filter((p) => !caughtIds.has(p.id)));
          timersRef.current = timersRef.current.filter((id) => id !== tid);
        }, 700);
        timersRef.current.push(tid);
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [status, figoControls]);

  const moveByPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (status !== 'playing' || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = Math.max(9, Math.min(91, ((e.clientX - rect.left) / rect.width) * 100));
    if (Math.abs(pct - figoXRef.current) > 0.6) {
      setFacing(pct >= figoXRef.current ? 1 : -1);
    }
    figoXRef.current = pct;
    setFigoX(pct);
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden">
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-95" />

      <div className="max-w-4xl mx-auto pt-8 flex flex-col gap-5 relative z-10">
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

          <div className="flex items-center gap-4 font-mono text-xs text-[#5C5852]">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Trophy className="w-3.5 h-3.5 text-[#C9951E]" />
              Best: {highScore}
            </span>
            <span className="tabular-nums text-[#D93829] font-semibold">
              {status === 'playing' ? `${timeLeft}s left` : 'Gift 03 · Mini-Game'}
            </span>
          </div>
        </motion.header>

        {/* Interactive Game Stage */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={STORYBOOK_SPRING}
          className="comic-panel bg-[#F8F3E8] p-3 sm:p-4 flex flex-col gap-3"
        >
          {/* HUD Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
              Figo’s Cookie Catch
            </h1>
            <div className="flex items-center gap-3">
              <span className="bg-white border-2 border-[#1A1917] px-3 py-1 font-mono text-sm font-semibold tabular-nums shadow-[2px_2px_0px_#1A1917]">
                Score: {score}
              </span>
              {status === 'playing' && (
                <button
                  type="button"
                  onClick={startGame}
                  className="text-xs font-mono underline text-[#5C5852] hover:text-[#D93829] cursor-pointer"
                >
                  Restart
                </button>
              )}
            </div>
          </div>

          {/* Playable Arena */}
          <div
            ref={arenaRef}
            onPointerMove={moveByPointer}
            onPointerDown={moveByPointer}
            className="relative w-full h-[380px] sm:h-[420px] border-2 border-[#1A1917] rounded-lg overflow-hidden bg-gradient-to-b from-[#DCE6F0] via-[#F4EEE2] to-[#FFFDF7] select-none touch-none"
          >
            {/* Subtle sketched horizon snow drift */}
            <svg
              viewBox="0 0 800 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-20 w-full pointer-events-none"
            >
              <path
                d="M0 36 Q180 12 400 38 T800 28 V100 H0 Z"
                fill="#FFFFFF"
                stroke="#1A1917"
                strokeWidth="2"
              />
            </svg>

            {/* Falling Cookies, Peppermints, Bells & Coal */}
            {status === 'playing' &&
              treats.map((t) => (
                <div
                  key={t.id}
                  style={{
                    left: `${t.x}%`,
                    top: `${t.y}%`,
                    transform: `translate(-50%, -50%) rotate(${t.rot}deg)`,
                  }}
                  className="absolute pointer-events-none will-change-transform"
                >
                  <TreatGlyph kind={t.kind} />
                </div>
              ))}

            {/* Floating Score Popups */}
            {pops.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -38, scale: 1.25 }}
                transition={{ duration: 0.65 }}
                style={{ left: `${p.x}%`, top: `${p.y}%`, color: p.color }}
                className="absolute -translate-x-1/2 font-hand text-2xl font-bold pointer-events-none whitespace-nowrap"
              >
                {p.text}
              </motion.span>
            ))}

            {/* Steerable Sketched Figo Catcher */}
            {status === 'playing' && (
              <motion.div
                animate={figoControls}
                style={{ left: `${figoX}%`, bottom: '6%' }}
                className="absolute -translate-x-1/2 pointer-events-none flex flex-col items-center will-change-transform"
              >
                <div
                  style={{ transform: `scaleX(${facing})` }}
                  className="bg-white/90 border-2 border-[#1A1917] rounded-full p-1 shadow-[3px_3px_0px_#1A1917]"
                >
                  <FigoSketch className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
              </motion.div>
            )}

            {/* Start / End Overlay */}
            <AnimatePresence>
              {status !== 'playing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#F8F3E8]/92 flex flex-col items-center justify-center p-5 text-center gap-4 z-20"
                >
                  <div className="w-56 sm:w-64 aspect-[16/10] border-2 border-[#1A1917] bg-[#F8F3E8] overflow-hidden shadow-[4px_4px_0px_#1A1917]">
                    <img
                      src={COMIC_ASSETS.figoTreats}
                      alt="Hand-sketched Figo smiling eagerly with gingerbread star cookies and peppermint swirls"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {status === 'ready' ? (
                    <div className="space-y-1 max-w-md">
                      <p className="font-hand text-2xl sm:text-3xl text-[#1A1917]">
                        Catch cookies (+2), peppermints (+1) & bells (+3)!
                      </p>
                      <p className="font-mono text-xs text-[#5C5852]">
                        Move mouse, drag finger, or use ← → arrow keys · Dodge the coal (-2)
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1 max-w-md">
                      <p className="font-display text-3xl font-bold text-[#D93829]">
                        {score >= 25
                          ? 'Cookie Champion!'
                          : score >= 14
                            ? 'Tail-Wagging Score!'
                            : 'Sweet First Run!'}
                      </p>
                      <p className="font-hand text-2xl text-[#1A1917]">
                        Figo caught {score} points of holiday treats!
                      </p>
                      {score >= highScore && score > 0 && (
                        <p className="font-mono text-xs uppercase tracking-wider text-[#2F6B3B]">
                          New personal best ✦
                        </p>
                      )}
                    </div>
                  )}

                  <motion.button
                    type="button"
                    onClick={startGame}
                    {...TAP_SPRING}
                    className="comic-btn-primary px-7 py-2.5 rounded-xl font-hand text-2xl inline-flex items-center gap-2 cursor-pointer"
                  >
                    {status === 'ready' ? (
                      <>
                        <Play className="w-5 h-5" />
                        <span>Play With Figo</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-5 h-5" />
                        <span>Play Again</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
