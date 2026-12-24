import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { type PointerEvent, useEffect, useRef, useState } from 'react';
import { COMIC_ASSETS } from '../types';
import {
  HEADER_ENTER,
  STORYBOOK_SPRING,
  STORYBOOK_SPRING_BOUNCY,
  TAP_SPRING,
} from '../utils/motionTokens';
import { playPaperRustle, playPartyPop, playSecretChime } from '../utils/soundFx';
import { ChristmasLightGarland, FigoSketch } from './PeanutsDrawings';

interface ScratchTicketsSceneProps {
  onBack: () => void;
  onCelebrate: () => void;
}

interface GoldenTicketSpec {
  id: string;
  number: string;
  title: string;
  perk: string;
  finePrint: string;
  accent: string;
}

const TICKETS: GoldenTicketSpec[] = [
  {
    id: 'movie_veto',
    number: 'NO. 01',
    title: 'You Pick the Movie',
    perk: 'Full veto power tonight. Whatever you put on, I watch without sighing once, and you get the good side of the blanket.',
    finePrint: "I'm allowed one snack pick",
    accent: '#C53127',
  },
  {
    id: 'cocoa_run',
    number: 'NO. 02',
    title: 'Late-Night Food Run',
    perk: "Cali B, hot chocolate, or whatever random thing you're craving at midnight. Say the word and we're going.",
    finePrint: 'Yes, even if I was already in bed',
    accent: '#2F6B3B',
  },
  {
    id: 'kitchen_dance',
    number: 'NO. 03',
    title: 'Living-Room Slow Dance',
    perk: "Put on our song and dance with me like nobody's watching. Pillow fight afterwards is optional.",
    finePrint: 'No making fun of my moves',
    accent: '#B68018',
  },
  {
    id: 'warm_hug',
    number: 'NO. 04',
    title: 'Full Babying Day',
    perk: "Unlimited forehead kisses, you don't do a single annoying chore, and I hype up literally everything you say.",
    finePrint: 'No expiry · cash in whenever',
    accent: '#233B52',
  },
];

interface FoilSpark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

interface ScratchCardProps {
  ticket: GoldenTicketSpec;
  revealed: boolean;
  redeemed: boolean;
  resetSeed: number;
  onReveal: (id: string) => void;
  onRedeem: (id: string) => void;
}

function ScratchTicketCard({
  ticket,
  revealed,
  redeemed,
  resetSeed,
  onReveal,
  onRedeem,
}: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokesRef = useRef(0);
  const sparkIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const [percent, setPercent] = useState(revealed ? 100 : 0);
  const [sparks, setSparks] = useState<FoilSpark[]>([]);

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';

    // Metallic brushed gold-foil coat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#C99621');
    grad.addColorStop(0.24, '#F5D66B');
    grad.addColorStop(0.48, '#E4B83A');
    grad.addColorStop(0.72, '#FBE28A');
    grad.addColorStop(1, '#BE8A1B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Soft diagonal sheen bands
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 5;
    for (let x = -h; x < w + h; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.65, h);
      ctx.stroke();
    }

    // Fine foil grain speckles so it feels tactile like a real scratch card
    for (let i = 0; i < 240; i += 1) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(255,255,255,0.32)' : 'rgba(92,62,8,0.12)';
      ctx.fillRect(gx, gy, 2, 2);
    }

    // Embossed dashed inner ticket frame
    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.strokeStyle = 'rgba(74, 49, 6, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.restore();

    // Center stamp
    ctx.fillStyle = '#4A3106';
    ctx.font = 'bold 26px "Patrick Hand", cursive, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch me off ✦', w / 2, h / 2 - 4);
    ctx.font = '12px monospace';
    ctx.fillText(`COUPON ${ticket.number}`, w / 2, h / 2 + 22);

    setPercent(0);
    strokesRef.current = 0;
    lastPtRef.current = null;
  }, [revealed, resetSeed, ticket.number]);

  const spawnFoilSparks = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = ((clientX - rect.left) / rect.width) * 100;
    const py = ((clientY - rect.top) / rect.height) * 100;
    const colors = ['#FFF5BE', '#F4C430', '#C9951E', '#FFFFFF'];
    const batch: FoilSpark[] = Array.from({ length: 3 }, (_, i) => ({
      id: sparkIdRef.current++,
      x: px,
      y: py,
      vx: (Math.random() - 0.5) * 38,
      vy: -(12 + Math.random() * 24),
      color: colors[(sparkIdRef.current + i) % colors.length],
    }));
    const batchIds = new Set(batch.map((b) => b.id));
    setSparks((prev) => [...prev.slice(-14), ...batch]);
    const tid = window.setTimeout(() => {
      setSparks((prev) => prev.filter((s) => !batchIds.has(s.id)));
      timersRef.current = timersRef.current.filter((id) => id !== tid);
    }, 420);
    timersRef.current.push(tid);
  };

  const checkRevealPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const step = 16;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 100) cleared += 1;
    }
    const pct = Math.round((cleared / Math.max(1, total)) * 100);
    setPercent(pct);
    if (pct >= 40) {
      onReveal(ticket.id);
    }
  };

  const scratchAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 54;

    if (lastPtRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 27, 0, Math.PI * 2);
      ctx.fill();
    }
    lastPtRef.current = { x, y };

    strokesRef.current += 1;
    if (strokesRef.current % 3 === 0) {
      spawnFoilSparks(e.clientX, e.clientY);
    }
    if (strokesRef.current % 6 === 0) {
      checkRevealPercentage();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={STORYBOOK_SPRING}
      className="relative bg-[#FFFDF7] border-2 border-[#1A1917] shadow-[5px_5px_0px_#1A1917] rounded-xl overflow-hidden flex flex-col"
    >
      {/* Ticket scalloped side notches */}
      <span
        aria-hidden="true"
        className="w-5 h-5 rounded-full bg-[#FAF7F0] border-2 border-[#1A1917] absolute -left-3 top-1/2 -translate-y-1/2 z-30"
      />
      <span
        aria-hidden="true"
        className="w-5 h-5 rounded-full bg-[#FAF7F0] border-2 border-[#1A1917] absolute -right-3 top-1/2 -translate-y-1/2 z-30"
      />

      {/* Revealed Coupon Content */}
      <div className="relative p-5 sm:p-6 min-h-[200px] flex flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p
              style={{ color: ticket.accent }}
              className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
            >
              {ticket.number} · For Riyan
            </p>
            <h2 className="font-display text-2xl font-bold text-[#1A1917] leading-tight mt-0.5">
              {ticket.title}
            </h2>
          </div>

          {redeemed && (
            <motion.span
              initial={{ scale: 1.6, rotate: -22, opacity: 0 }}
              animate={{ scale: 1, rotate: -10, opacity: 1 }}
              transition={STORYBOOK_SPRING_BOUNCY}
              className="border-2 border-[#D93829] text-[#D93829] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest bg-white shrink-0"
            >
              Used ✓
            </motion.span>
          )}
        </div>

        <p className="font-hand text-lg sm:text-xl text-[#1A1917] leading-snug">
          {ticket.perk}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-[#1A1917]/25">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5852]">
            {ticket.finePrint}
          </span>

          {revealed && !redeemed && (
            <button
              type="button"
              onClick={() => onRedeem(ticket.id)}
              className="px-3 py-1 bg-[#D93829] hover:bg-[#b92e21] text-white font-hand text-base border border-[#1A1917] shadow-[2px_2px_0px_#1A1917] rounded cursor-pointer"
            >
              Mark used
            </button>
          )}
        </div>

        {/* Foil flake sparks when scratching */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
          {sparks.map((s) => (
            <motion.span
              key={s.id}
              initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              animate={{ opacity: 0, x: s.vx, y: s.vy, scale: 0.2, rotate: 90 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              style={{ left: `${s.x}%`, top: `${s.y}%`, backgroundColor: s.color }}
              className="absolute w-2 h-2 rounded-sm"
            />
          ))}
        </div>

        {/* Gold-Foil Scratch Overlay Canvas */}
        <AnimatePresence>
          {!revealed && (
            <motion.canvas
              key="foil-layer"
              ref={canvasRef}
              width={480}
              height={224}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.32 }}
              onPointerDown={(e) => {
                scratchingRef.current = true;
                lastPtRef.current = null;
                e.currentTarget.setPointerCapture(e.pointerId);
                scratchAt(e);
              }}
              onPointerMove={(e) => {
                if (!scratchingRef.current) return;
                scratchAt(e);
              }}
              onPointerUp={() => {
                if (scratchingRef.current) checkRevealPercentage();
                scratchingRef.current = false;
                lastPtRef.current = null;
              }}
              onPointerCancel={() => {
                scratchingRef.current = false;
                lastPtRef.current = null;
              }}
              className="absolute inset-0 w-full h-full z-20 cursor-crosshair touch-none"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Scratch progress footer */}
      {!revealed && (
        <div className="px-4 py-1.5 bg-[#FAF7F0] border-t border-[#1A1917]/20 flex items-center justify-between text-[11px] font-mono text-[#5C5852]">
          <span>{percent > 0 ? `${percent}% scratched` : 'Drag across the gold foil'}</span>
          <button
            type="button"
            onClick={() => onReveal(ticket.id)}
            className="underline hover:text-[#D93829] cursor-pointer"
          >
            Reveal
          </button>
        </div>
      )}
    </motion.article>
  );
}

export function ScratchTicketsScene({
  onBack,
  onCelebrate,
}: ScratchTicketsSceneProps) {
  // Always start fresh & unscratched whenever the website is reopened
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [redeemedIds, setRedeemedIds] = useState<string[]>([]);
  const [resetSeed, setResetSeed] = useState(0);
  const revealedIdsRef = useRef<Set<string>>(new Set());
  const redeemedIdsRef = useRef<Set<string>>(new Set());

  const handleReveal = (id: string) => {
    if (revealedIdsRef.current.has(id)) return;
    revealedIdsRef.current.add(id);
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    playSecretChime();
    playPartyPop();
    onCelebrate();
  };

  const handleRedeem = (id: string) => {
    if (redeemedIdsRef.current.has(id)) return;
    redeemedIdsRef.current.add(id);
    setRedeemedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    playPartyPop();
    onCelebrate();
  };

  const handleResetAll = () => {
    playPaperRustle();
    revealedIdsRef.current.clear();
    redeemedIdsRef.current.clear();
    setRevealedIds([]);
    setRedeemedIds([]);
    setResetSeed((s) => s + 1);
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-8 relative overflow-hidden">
      <ChristmasLightGarland className="fixed inset-x-0 top-0 w-full h-11 sm:h-14 pointer-events-none z-20 opacity-95" />

      <div className="max-w-5xl mx-auto pt-8 flex flex-col gap-6 relative z-10">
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

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#5C5852] tabular-nums">
              {revealedIds.length} of {TICKETS.length} scratched
            </span>
            {revealedIds.length > 0 && (
              <button
                type="button"
                onClick={handleResetAll}
                className="text-xs font-mono text-[#5C5852] hover:text-[#D93829] inline-flex items-center gap-1 underline underline-offset-4 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset foil</span>
              </button>
            )}
          </div>
        </motion.header>

        {/* Sketched Figo Header Banner */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={STORYBOOK_SPRING}
          className="comic-panel bg-[#F8F3E8] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
        >
          <div className="md:col-span-5 aspect-[16/9] border-2 border-[#1A1917] overflow-hidden bg-[#FAF7F0]">
            <img
              src={COMIC_ASSETS.figoTickets}
              alt="Hand-sketched Figo wearing a red Santa hat proudly holding a shiny ribbon-tied golden envelope"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain bg-[#F8F3E8]"
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-2 px-1">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#D93829]">
              Gift 02 · Scratch-Offs
            </p>
            <h1 className="font-display text-3xl font-bold text-[#1A1917]">
              Four Little Coupons
            </h1>
            <p className="font-hand text-xl text-[#5C5852] leading-snug">
              Rub off the gold foil to see what you get. Cash them in whenever you want—no complaining allowed on my end.
            </p>
            {revealedIds.length === TICKETS.length && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-1 flex items-center gap-2 text-[#2F6B3B] font-hand text-xl"
              >
                <Sparkles className="w-4 h-4" />
                <span>All four scratched! Text me whichever one you want to use first.</span>
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* 4 Interactive Scratch-Off Ticket Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 py-1">
          {TICKETS.map((ticket) => (
            <ScratchTicketCard
              key={`${ticket.id}-${resetSeed}`}
              ticket={ticket}
              revealed={revealedIds.includes(ticket.id)}
              redeemed={redeemedIds.includes(ticket.id)}
              resetSeed={resetSeed}
              onReveal={handleReveal}
              onRedeem={handleRedeem}
            />
          ))}
        </section>

        <div className="flex items-center justify-center gap-2 pt-2">
          <motion.button
            type="button"
            onClick={onCelebrate}
            {...TAP_SPRING}
            className="comic-btn-secondary px-4 py-2 rounded-xl font-hand text-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <FigoSketch className="w-8 h-8" />
            <span>More confetti</span>
          </motion.button>
        </div>
      </div>
    </main>
  );
}
