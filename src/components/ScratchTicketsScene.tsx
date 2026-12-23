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
    title: 'Movie Night Veto',
    perk: 'Pick the film, claim the comfiest blanket corner, and choose the snacks—zero debating allowed.',
    finePrint: 'Valid all winter · Unlimited cuddle refills',
    accent: '#C53127',
  },
  {
    id: 'cocoa_run',
    number: 'NO. 02',
    title: 'Midnight Cocoa Run',
    perk: 'Good for one warm hot chocolate, extra marshmallows, and cozy comfort food whenever you say the word.',
    finePrint: 'Redeemable even in fuzzy socks',
    accent: '#2F6B3B',
  },
  {
    id: 'kitchen_dance',
    number: 'NO. 03',
    title: 'One Slow Dance',
    perk: 'Put on our favourite song beside the twinkling tree lights for an unhurried living-room slow dance.',
    finePrint: 'Approved by Figo the cocker spaniel',
    accent: '#B68018',
  },
  {
    id: 'warm_hug',
    number: 'NO. 04',
    title: 'Extra Babying Pass',
    perk: 'One full day of forehead kisses, zero boring chores, and my proudest cheering in your corner.',
    finePrint: 'Never expires · Ever',
    accent: '#233B52',
  },
];

const REDEEM_KEY = 'figo_scratch_redeemed_v1';
const SCRATCH_KEY = 'figo_scratch_revealed_v1';

function loadList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveList(key: string, list: string[]) {
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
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
  const strokesRef = useRef(0);
  const [percent, setPercent] = useState(revealed ? 100 : 0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = 'source-over';

    // Shiny gold-foil gradient coat
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#D9A72B');
    grad.addColorStop(0.32, '#F7D86A');
    grad.addColorStop(0.65, '#C9951E');
    grad.addColorStop(1, '#F2CA52');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle diagonal shimmer lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 4;
    for (let x = -h; x < w + h; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.65, h);
      ctx.stroke();
    }

    // Center stamped prompt
    ctx.fillStyle = '#4A3106';
    ctx.font = 'bold 20px "Patrick Hand", cursive, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here with mouse or finger ✦', w / 2, h / 2 - 4);
    ctx.font = '12px monospace';
    ctx.fillText(`GOLDEN TICKET · ${ticket.number}`, w / 2, h / 2 + 20);
    setPercent(0);
    strokesRef.current = 0;
  }, [revealed, resetSeed, ticket.number]);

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
    if (pct >= 46) {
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
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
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

      {/* Revealed Voucher Content */}
      <div className="relative p-5 sm:p-6 min-h-[192px] flex flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p
              style={{ color: ticket.accent }}
              className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold"
            >
              {ticket.number} · Christmas Voucher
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
              Claimed ✓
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
              Stamp Claimed
            </button>
          )}
        </div>

        {/* Gold-Foil Scratch Overlay Canvas with smooth reveal fade */}
        <AnimatePresence>
          {!revealed && (
            <motion.canvas
              key="foil-layer"
              ref={canvasRef}
              width={480}
              height={220}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.35 }}
              onPointerDown={(e) => {
                scratchingRef.current = true;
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
              }}
              onPointerCancel={() => {
                scratchingRef.current = false;
              }}
              className="absolute inset-0 w-full h-full z-20 cursor-crosshair touch-none"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Tiny progress ribbon */}
      {!revealed && (
        <div className="px-4 py-1.5 bg-[#FAF7F0] border-t border-[#1A1917]/20 flex items-center justify-between text-[11px] font-mono text-[#5C5852]">
          <span>{percent > 0 ? `${percent}% scratched` : 'Rub gold foil to reveal'}</span>
          <button
            type="button"
            onClick={() => onReveal(ticket.id)}
            className="underline hover:text-[#D93829] cursor-pointer"
          >
            Peek now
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
  const [revealedIds, setRevealedIds] = useState<string[]>(() =>
    loadList(SCRATCH_KEY)
  );
  const [redeemedIds, setRedeemedIds] = useState<string[]>(() =>
    loadList(REDEEM_KEY)
  );
  const [resetSeed, setResetSeed] = useState(0);

  const handleReveal = (id: string) => {
    setRevealedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveList(SCRATCH_KEY, next);
      playSecretChime();
      playPartyPop();
      onCelebrate();
      return next;
    });
  };

  const handleRedeem = (id: string) => {
    setRedeemedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveList(REDEEM_KEY, next);
      playPartyPop();
      onCelebrate();
      return next;
    });
  };

  const handleResetAll = () => {
    playPaperRustle();
    setRevealedIds([]);
    setRedeemedIds([]);
    saveList(SCRATCH_KEY, []);
    saveList(REDEEM_KEY, []);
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
                <span>Re-foil tickets</span>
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
              Gift 02 · Golden Scratch-Offs
            </p>
            <h1 className="font-display text-3xl font-bold text-[#1A1917]">
              Scratch to Reveal Your Vouchers
            </h1>
            <p className="font-hand text-xl text-[#5C5852] leading-snug">
              Drag your finger or mouse across the shiny gold foil to uncover four holiday favors Figo stamped just for you.
            </p>
            {revealedIds.length === TICKETS.length && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-1 flex items-center gap-2 text-[#2F6B3B] font-hand text-xl"
              >
                <Sparkles className="w-4 h-4" />
                <span>All four golden tickets unlocked! Cash them in anytime.</span>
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
            <span>Ask Figo to toss golden sparkles</span>
          </motion.button>
        </div>
      </div>
    </main>
  );
}
