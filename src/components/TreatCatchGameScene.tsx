import { AnimatePresence, motion, useAnimationControls } from 'motion/react';
import { ArrowLeft, Flame, Play, RotateCcw, Trophy } from 'lucide-react';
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

type TreatKind = 'cookie' | 'peppermint' | 'bell' | 'star' | 'coal';

interface FallingTreat {
  id: number;
  kind: TreatKind;
  x: number; // percent 8..92
  y: number; // percent -5..106
  speed: number;
  rot: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
}

interface ScorePop {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
}

interface CatchSpark {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

const HIGH_SCORE_KEY = 'figo_treat_catch_high_v1';
const GAME_SECONDS = 30;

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

function getMultiplier(streak: number): number {
  if (streak >= 10) return 4;
  if (streak >= 6) return 3;
  if (streak >= 3) return 2;
  return 1;
}

function TreatGlyph({ kind }: { kind: TreatKind }) {
  if (kind === 'star') {
    return (
      <svg viewBox="0 0 44 44" className="w-11 h-11 drop-shadow-[0_0_8px_rgba(244,196,48,0.85)]">
        <path
          d="M22 3 L27.2 14.2 L39.5 15.6 L30.4 24 L32.8 36.2 L22 30.2 L11.2 36.2 L13.6 24 L4.5 15.6 L16.8 14.2 Z"
          fill="#FFE066"
          stroke="#7A4E04"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="21" r="4.5" fill="#FFFDF7" opacity="0.85" />
      </svg>
    );
  }
  if (kind === 'cookie') {
    return (
      <svg viewBox="0 0 40 40" className="w-10 h-10 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.28)]">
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
      <svg viewBox="0 0 40 40" className="w-9 h-9 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.28)]">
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
      <svg viewBox="0 0 40 40" className="w-10 h-10 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.28)]">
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
    <svg viewBox="0 0 40 40" className="w-10 h-10 drop-shadow-[1px_2px_0px_rgba(26,25,23,0.34)]">
      <path
        d="M11 10 L23 6 L33 15 L31 28 L18 33 L7 25 Z"
        fill="#3A3835"
        stroke="#1A1917"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M13 15 L19 12 L25 18" stroke="#68645E" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="15" cy="22" r="1.7" fill="#D93829" opacity="0.7" />
      <circle cx="24" cy="22" r="1.7" fill="#D93829" opacity="0.7" />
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
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [caughtCount, setCaughtCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_SECONDS);
  const [figoX, setFigoX] = useState(50);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [tilt, setTilt] = useState(0);
  const [treats, setTreats] = useState<FallingTreat[]>([]);
  const [pops, setPops] = useState<ScorePop[]>([]);
  const [sparks, setSparks] = useState<CatchSpark[]>([]);

  const figoControls = useAnimationControls();
  const arenaControls = useAnimationControls();
  const figoXRef = useRef(50);
  const treatsRef = useRef<FallingTreat[]>([]);
  const timersRef = useRef<number[]>([]);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const nextIdRef = useRef(1);
  const scoreRef = useRef(0);
  const streakRef = useRef(0);
  const maxStreakRef = useRef(0);
  const caughtCountRef = useRef(0);
  const timeLeftRef = useRef(GAME_SECONDS);
  const arenaRef = useRef<HTMLDivElement | null>(null);

  const isRush = status === 'playing' && timeLeft <= 6 && timeLeft > 0;
  const multiplier = getMultiplier(streak);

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
    streakRef.current = 0;
    maxStreakRef.current = 0;
    caughtCountRef.current = 0;
    timeLeftRef.current = GAME_SECONDS;
    treatsRef.current = [];
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setCaughtCount(0);
    setTimeLeft(GAME_SECONDS);
    setTreats([]);
    setPops([]);
    setSparks([]);
    figoXRef.current = 50;
    setFigoX(50);
    setFacing(1);
    setTilt(0);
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

  // Countdown timer
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, prev - 1);
        timeLeftRef.current = next;
        return next;
      });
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
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      // Keyboard movement with subtle running tilt
      const moveSpeed = 76;
      if (keysRef.current.left && !keysRef.current.right) {
        figoXRef.current = Math.max(9, figoXRef.current - moveSpeed * dt);
        setFacing(-1);
        setTilt(-8);
        setFigoX(figoXRef.current);
      } else if (keysRef.current.right && !keysRef.current.left) {
        figoXRef.current = Math.min(91, figoXRef.current + moveSpeed * dt);
        setFacing(1);
        setTilt(8);
        setFigoX(figoXRef.current);
      } else {
        setTilt((prev) => (Math.abs(prev) < 0.5 ? 0 : prev * 0.85));
      }

      const inRush = timeLeftRef.current <= 6 && timeLeftRef.current > 0;
      const ramp = Math.min(1, elapsed / GAME_SECONDS);
      const spawnInterval = inRush ? 0.34 : 0.62 - ramp * 0.2;

      spawnAcc += dt;
      if (spawnAcc >= spawnInterval) {
        spawnAcc = 0;
        const roll = Math.random();
        const kind: TreatKind = inRush
          ? roll < 0.34
            ? 'bell'
            : roll < 0.72
              ? 'cookie'
              : roll < 0.84
                ? 'star'
                : 'coal'
          : roll < 0.08
            ? 'star'
            : roll < 0.42
              ? 'cookie'
              : roll < 0.68
                ? 'peppermint'
                : roll < 0.83
                  ? 'bell'
                  : 'coal';

        const baseSpeed =
          kind === 'star'
            ? 24
            : kind === 'bell'
              ? 42
              : kind === 'coal'
                ? 33 + Math.random() * 11
                : 28 + Math.random() * 12;

        treatsRef.current.push({
          id: nextIdRef.current++,
          kind,
          x: 10 + Math.random() * 80,
          y: -5,
          speed: baseSpeed * (1 + ramp * 0.28 + (inRush ? 0.14 : 0)),
          rot: Math.random() * 360,
          spin: (Math.random() - 0.5) * 145,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: kind === 'star' ? 14 : kind === 'peppermint' ? 7 : 0,
        });
      }

      const next: FallingTreat[] = [];
      const caught: ScorePop[] = [];
      const newSparks: CatchSpark[] = [];
      let anyGoodCatch = false;
      let hitCoal = false;
      let hitStar = false;

      for (const item of treatsRef.current) {
        const ny = item.y + item.speed * dt;
        const nrot = item.rot + item.spin * dt;
        const nx =
          item.swayAmp > 0
            ? Math.max(7, Math.min(93, item.x + Math.sin(elapsed * 3.4 + item.swayPhase) * item.swayAmp * dt))
            : item.x;
        const dx = Math.abs(nx - figoXRef.current);

        if (ny >= 72 && ny <= 93 && dx <= 12.5) {
          if (item.kind === 'coal') {
            hitCoal = true;
            streakRef.current = 0;
            scoreRef.current = Math.max(0, scoreRef.current - 2);
            caught.push({
              id: nextIdRef.current++,
              x: nx,
              y: 70,
              text: 'Coal! -2',
              color: '#5C5852',
            });
            for (let i = 0; i < 6; i += 1) {
              const a = (i / 6) * Math.PI * 2;
              newSparks.push({
                id: nextIdRef.current++,
                x: nx,
                y: 80,
                dx: Math.cos(a) * 32,
                dy: Math.sin(a) * 26 - 10,
                color: '#5C5852',
              });
            }
          } else {
            anyGoodCatch = true;
            streakRef.current += 1;
            caughtCountRef.current += 1;
            if (streakRef.current > maxStreakRef.current) {
              maxStreakRef.current = streakRef.current;
            }
            const mult = getMultiplier(streakRef.current);
            const basePts =
              item.kind === 'star'
                ? 5
                : item.kind === 'bell'
                  ? 3
                  : item.kind === 'cookie'
                    ? 2
                    : 1;
            const gained = basePts * mult;
            scoreRef.current += gained;

            if (item.kind === 'star') {
              hitStar = true;
              timeLeftRef.current = Math.min(GAME_SECONDS + 5, timeLeftRef.current + 2);
              setTimeLeft(timeLeftRef.current);
            }

            const label =
              item.kind === 'star'
                ? `Star! +${gained} & +2s`
                : mult > 1
                  ? `+${gained} (×${mult})`
                  : `+${gained}`;
            caught.push({
              id: nextIdRef.current++,
              x: nx,
              y: 70,
              text: label,
              color:
                item.kind === 'star' || item.kind === 'bell'
                  ? '#B68018'
                  : mult >= 3
                    ? '#D93829'
                    : '#2F6B3B',
            });

            const sparkPalette =
              item.kind === 'star'
                ? ['#FFE066', '#F4C430', '#FFFFFF']
                : ['#F4C430', '#D93829', '#2F6B3B'];
            for (let i = 0; i < (item.kind === 'star' ? 10 : 6); i += 1) {
              const a = (i / (item.kind === 'star' ? 10 : 6)) * Math.PI * 2;
              const dist = item.kind === 'star' ? 46 : 30;
              newSparks.push({
                id: nextIdRef.current++,
                x: nx,
                y: 80,
                dx: Math.cos(a) * dist,
                dy: Math.sin(a) * dist - 14,
                color: sparkPalette[i % sparkPalette.length],
              });
            }
          }
          continue;
        }
        if (ny < 106) {
          next.push({ ...item, x: nx, y: ny, rot: nrot });
        }
      }

      treatsRef.current = next;
      setTreats(next);

      if (caught.length > 0) {
        setScore(scoreRef.current);
        setStreak(streakRef.current);
        setMaxStreak(maxStreakRef.current);
        setCaughtCount(caughtCountRef.current);

        if (hitStar) {
          playSecretChime();
          onCelebrate();
        } else if (anyGoodCatch) {
          playChirp();
        }

        if (hitCoal) {
          void arenaControls.start({
            x: [0, -7, 7, -4, 3, 0],
            transition: { duration: 0.28 },
          });
          void figoControls.start({
            rotate: [-8, 8, -4, 0],
            scale: [0.92, 1],
            transition: { duration: 0.28 },
          });
        } else {
          void figoControls.start({
            scale: [1.18, 1],
            y: [-9, 0],
            transition: STORYBOOK_SPRING_BOUNCY,
          });
        }

        const caughtIds = new Set(caught.map((c) => c.id));
        const sparkIds = new Set(newSparks.map((s) => s.id));
        setPops((prev) => [...prev.slice(-8), ...caught]);
        setSparks((prev) => [...prev.slice(-24), ...newSparks]);
        const tid = window.setTimeout(() => {
          setPops((prev) => prev.filter((p) => !caughtIds.has(p.id)));
          setSparks((prev) => prev.filter((s) => !sparkIds.has(s.id)));
          timersRef.current = timersRef.current.filter((id) => id !== tid);
        }, 700);
        timersRef.current.push(tid);
      }

      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [status, figoControls, arenaControls, onCelebrate]);

  const moveByPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (status !== 'playing' || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = Math.max(9, Math.min(91, ((e.clientX - rect.left) / rect.width) * 100));
    const delta = pct - figoXRef.current;
    if (Math.abs(delta) > 0.6) {
      setFacing(delta >= 0 ? 1 : -1);
      setTilt(Math.max(-10, Math.min(10, delta * 1.4)));
    }
    figoXRef.current = pct;
    setFigoX(pct);
  };

  const endMessage =
    score >= 90
      ? 'Okay, show-off.'
      : score >= 50
        ? 'Seriously solid run!'
        : score >= 25
          ? 'Nice catch!'
          : 'Warm-up round complete';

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
            <span
              className={`tabular-nums font-semibold ${
                isRush ? 'text-[#D93829] animate-pulse' : 'text-[#D93829]'
              }`}
            >
              {status === 'playing'
                ? `${timeLeft}s left${isRush ? ' · RUSH!' : ''}`
                : 'Gift 03 · Cookie Catch'}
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
            <div className="flex items-center gap-2.5">
              {status === 'playing' && streak >= 2 && (
                <motion.span
                  key={multiplier}
                  initial={{ scale: 0.85 }}
                  animate={{ scale: 1 }}
                  className="bg-[#FFF4CF] border-2 border-[#B68018] text-[#7A4E04] px-2.5 py-1 font-mono text-xs font-bold tabular-nums inline-flex items-center gap-1 shadow-[2px_2px_0px_#1A1917]"
                >
                  <Flame className="w-3.5 h-3.5 text-[#D93829]" />
                  {streak} streak{multiplier > 1 ? ` · ×${multiplier}` : ''}
                </motion.span>
              )}
              <span className="bg-white border-2 border-[#1A1917] px-3 py-1 font-mono text-sm font-semibold tabular-nums shadow-[2px_2px_0px_#1A1917]">
                {score} pts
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
          <motion.div
            animate={arenaControls}
            ref={arenaRef}
            onPointerMove={moveByPointer}
            onPointerDown={moveByPointer}
            className={`relative w-full h-[390px] sm:h-[430px] border-2 border-[#1A1917] rounded-lg overflow-hidden select-none touch-none transition-colors duration-500 ${
              isRush
                ? 'bg-gradient-to-b from-[#F5E0B0] via-[#FAF1DA] to-[#FFFDF7]'
                : 'bg-gradient-to-b from-[#DCE6F0] via-[#F4EEE2] to-[#FFFDF7]'
            }`}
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

            {/* Golden Rush indicator ribbon */}
            <AnimatePresence>
              {isRush && (
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="absolute top-3 left-1/2 -translate-x-1/2 bg-[#D93829] text-white border-2 border-[#1A1917] px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-widest shadow-[2px_2px_0px_#1A1917] z-10 pointer-events-none"
                >
                  Final Rush ✦ Extra Stars & Bells
                </motion.div>
              )}
            </AnimatePresence>

            {/* Falling Treats */}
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

            {/* Catch Spark Particles */}
            {sparks.map((s) => (
              <motion.span
                key={s.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                animate={{ opacity: 0, x: s.dx, y: s.dy, scale: 0.25 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                style={{ left: `${s.x}%`, top: `${s.y}%`, backgroundColor: s.color }}
                className="absolute w-2.5 h-2.5 rounded-full pointer-events-none"
              />
            ))}

            {/* Floating Score Popups */}
            {pops.map((p) => (
              <motion.span
                key={p.id}
                initial={{ opacity: 1, y: 0, scale: 0.72 }}
                animate={{ opacity: 0, y: -42, scale: 1.22 }}
                transition={{ duration: 0.68 }}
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
                  style={{ transform: `scaleX(${facing}) rotate(${tilt * facing}deg)` }}
                  className="bg-white/95 border-2 border-[#1A1917] rounded-full p-1 shadow-[3px_3px_0px_#1A1917] transition-transform duration-75"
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
                  className="absolute inset-0 bg-[#F8F3E8]/94 flex flex-col items-center justify-center p-5 text-center gap-4 z-20"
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
                    <div className="space-y-1.5 max-w-md">
                      <p className="font-hand text-2xl sm:text-3xl text-[#1A1917]">
                        Chain catches for ×2, ×3 & ×4 combos!
                      </p>
                      <p className="font-mono text-xs text-[#5C5852]">
                        Stars (+5 & +2s) · Bells (+3) · Cookies (+2) · Dodge coal (-2)
                      </p>
                      <p className="font-mono text-[11px] text-[#5C5852]/80">
                        Drag, move mouse, or use ← → keys
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1.5 max-w-md">
                      <p className="font-display text-3xl font-bold text-[#D93829]">
                        {endMessage}
                      </p>
                      <p className="font-hand text-2xl text-[#1A1917]">
                        {score} points · {caughtCount} caught · best streak {maxStreak}
                      </p>
                      {score >= highScore && score > 0 && (
                        <p className="font-mono text-xs uppercase tracking-wider text-[#2F6B3B]">
                          New high score ✦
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
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-5 h-5" />
                        <span>Go Again</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}
