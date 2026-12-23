export function ComicCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 60" fill="none" aria-hidden="true" className={className}>
      <path
        d="M22 44C13 44 8 38 9 31C10 25 16 21 23 22C27 12 40 8 52 13C58 7 71 7 79 14C87 10 99 13 103 22C113 21 122 26 123 34C124 41 116 45 107 44H22Z"
        fill="#FFFFFF"
        stroke="#1A1917"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M26 39H104" stroke="#1A1917" strokeWidth="1.4" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}

export function WoodstockFlutter({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 64" fill="none" aria-hidden="true" className={className}>
      {/* Flutter motion lines */}
      <path d="M10 24C14 19 19 18 22 20" stroke="#1A1917" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M52 18C56 17 61 20 62 24" stroke="#1A1917" strokeWidth="1.8" strokeLinecap="round" />
      {/* Yellow body & head */}
      <path
        d="M31 24C28 19 31 12 37 12C43 12 48 16 48 22C53 23 56 26 53 30C49 33 44 33 41 33C41 39 43 45 38 49C33 51 28 47 29 41C29 37 31 34 29 31C26 29 27 25 31 24Z"
        fill="#F4C430"
        stroke="#1A1917"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Hair tufts */}
      <path d="M35 12L32 7M38 12L39 6M41 13L45 9" stroke="#1A1917" strokeWidth="2" strokeLinecap="round" />
      {/* Wing */}
      <path
        d="M30 34C22 30 18 35 22 39C25 42 30 39 31 36"
        fill="#F4C430"
        stroke="#1A1917"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Eye & smile */}
      <circle cx="40" cy="20" r="1.7" fill="#1A1917" />
      <path d="M42 25C45 25 49 24 51 23" stroke="#1A1917" strokeWidth="1.8" strokeLinecap="round" />
      {/* Feet */}
      <path d="M33 49L31 55M37 49L39 55" stroke="#1A1917" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FigoSketch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
      {/* Fluffy white chest tuft peeking behind collar */}
      <path
        d="M34 62 C31 70 35 79 42 82 C44 79 46 84 48 84 C50 84 52 79 54 82 C61 79 65 70 62 62 Z"
        fill="#FFFFFF"
        stroke="#2B1C14"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Left long wavy reddish-chestnut cocker spaniel ear */}
      <path
        d="M29 31 C19 32 13 42 15 51 C11 58 14 68 22 69 C28 70 32 63 32 54 C32 45 31 38 32 32 Z"
        fill="#964724"
        stroke="#2B1C14"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M24 38 C20 43 22 49 19 54 C17 58 20 63 23 64"
        stroke="#5E2912"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Right long wavy reddish-chestnut cocker spaniel ear */}
      <path
        d="M67 31 C77 32 83 42 81 51 C85 58 82 68 74 69 C68 70 64 63 64 54 C64 45 65 38 64 32 Z"
        fill="#964724"
        stroke="#2B1C14"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path
        d="M72 38 C76 43 74 49 77 54 C79 58 76 63 73 64"
        stroke="#5E2912"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Warm reddish-brown head with fluffy top crown */}
      <path
        d="M29 43 C28 28 36 17 44 16 L46 12 L48 16 L51 13 L52 16 C61 18 68 28 67 43 C66 56 58 66 48 66 C38 66 30 56 29 43 Z"
        fill="#C26A3B"
        stroke="#2B1C14"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Soft warm muzzle */}
      <ellipse cx="48" cy="51.5" rx="13.5" ry="9.5" fill="#DF9665" />
      {/* Raised soft eyebrows */}
      <path d="M35 30 C37.5 27.5 41 27.5 43.5 29.5" stroke="#5E2912" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M52.5 29.5 C55 27.5 58.5 27.5 61 30" stroke="#5E2912" strokeWidth="1.9" strokeLinecap="round" />
      {/* Big glossy expressive dark eyes with double sparkle catchlights */}
      <ellipse cx="39.5" cy="39" rx="4.4" ry="5.1" fill="#231712" />
      <circle cx="38" cy="37.2" r="1.7" fill="#FFFFFF" />
      <circle cx="41.1" cy="41.2" r="0.9" fill="#FFFFFF" opacity="0.8" />
      <ellipse cx="56.5" cy="39" rx="4.4" ry="5.1" fill="#231712" />
      <circle cx="55" cy="37.2" r="1.7" fill="#FFFFFF" />
      <circle cx="58.1" cy="41.2" r="0.9" fill="#FFFFFF" opacity="0.8" />
      {/* Cute glossy black button nose */}
      <ellipse cx="48" cy="47" rx="5.6" ry="4" fill="#1A1917" />
      <ellipse cx="46.2" cy="45.6" rx="1.7" ry="1" fill="#FFFFFF" opacity="0.72" />
      {/* Happy open-mouth smile with little pink tongue */}
      <path
        d="M40.5 53.5 C43.5 60 52.5 60 55.5 53.5 Z"
        fill="#3A1B17"
        stroke="#2B1C14"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M44.5 55.8 C44.5 61.5 51.5 61.5 51.5 55.8 Z"
        fill="#F08A9B"
        stroke="#2B1C14"
        strokeWidth="1.2"
      />
      <path d="M40 53 C43 54.8 46.5 54 48 51.5 C49.5 54 53 54.8 56 53" stroke="#2B1C14" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      {/* Cozy red collar with tiny gold sleigh bell */}
      <path
        d="M32 63 C40 68.5 56 68.5 64 63 L62.5 69.5 C55 73.5 41 73.5 33.5 69.5 Z"
        fill="#D93829"
        stroke="#2B1C14"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="72" r="3.6" fill="#F4C430" stroke="#2B1C14" strokeWidth="1.6" />
      <line x1="45.5" y1="72.6" x2="50.5" y2="72.6" stroke="#2B1C14" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export const SnoopySketchSmall = FigoSketch;

export function ComicDaisy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 64" fill="none" aria-hidden="true" className={className}>
      <path d="M28 32V60" stroke="#2F6B3B" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M28 48C22 47 18 43 18 40C23 40 27 43 28 48Z" fill="#63A355" stroke="#1A1917" strokeWidth="1.8" strokeLinejoin="round" />
      <ellipse cx="28" cy="14" rx="4.5" ry="7.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <ellipse cx="28" cy="31" rx="4.5" ry="7.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <ellipse cx="19.5" cy="22.5" rx="7.5" ry="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <ellipse cx="36.5" cy="22.5" rx="7.5" ry="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <circle cx="22" cy="16.5" r="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <circle cx="34" cy="16.5" r="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <circle cx="22" cy="28.5" r="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <circle cx="34" cy="28.5" r="4.5" fill="#FFFFFF" stroke="#1A1917" strokeWidth="2" />
      <circle cx="28" cy="22.5" r="5.2" fill="#F4C430" stroke="#1A1917" strokeWidth="2" />
    </svg>
  );
}

export function ComicEnvelopeArt({
  label,
  isOpen = false,
  dayLabel,
  sealColor = '#D93829',
  isToday = false,
  isFuture = false,
  wasOpened = false,
}: {
  label: string;
  isOpen?: boolean;
  dayLabel?: string;
  sealColor?: string;
  isToday?: boolean;
  isFuture?: boolean;
  wasOpened?: boolean;
}) {
  return (
    <div
      className={`relative bg-[#FAF7F0] border-2 border-[#1A1917] shadow-[4px_4px_0px_#1A1917] group-hover:shadow-[6px_6px_0px_#1A1917] p-5 pt-8 flex flex-col justify-between min-h-[182px] overflow-hidden transition-all duration-200 group-hover:-translate-y-1.5 group-hover:rotate-[-0.6deg] ${
        isToday ? 'ring-2 ring-[#D93829]/70 ring-offset-2 ring-offset-[#FAF7F0] animate-envelope-peek' : ''
      } ${isFuture ? 'bg-[#F5EFE3]' : ''}`}
    >
      {/* Inner rising cream paper peek on hover or open */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-4 top-2 h-10 bg-white border-[1.5px] border-[#1A1917] transition-transform duration-300 pointer-events-none ${
          isOpen
            ? '-translate-y-2'
            : 'translate-y-3 group-hover:translate-y-0.5'
        }`}
      />

      {/* Flap */}
      <svg
        viewBox="0 0 240 66"
        fill="none"
        aria-hidden="true"
        className={`w-full h-12 absolute top-0 left-0 pointer-events-none transition-transform duration-300 origin-top z-10 ${
          isOpen ? 'animate-flap-open' : 'group-hover:-translate-y-0.5'
        }`}
      >
        <path
          d="M2 2L120 56L238 2"
          fill={isFuture ? '#ECE3D2' : '#F2ECE1'}
          stroke="#1A1917"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wax seal / date stamp */}
      <div className="flex items-start justify-between relative z-20 mb-3 gap-2">
        <div className="flex items-center gap-2">
          <span
            style={{ backgroundColor: sealColor }}
            className={`w-8 h-8 rounded-full border-2 border-[#1A1917] flex items-center justify-center text-[11px] font-hand text-white transition-transform duration-200 shadow-[1.5px_1.5px_0px_#1A1917] ${
              isOpen ? 'scale-75 opacity-40' : 'group-hover:scale-110 group-hover:rotate-6'
            }`}
          >
            {isFuture ? '✦' : '♥'}
          </span>
          {dayLabel && (
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#1A1917] leading-none">
              {dayLabel}
            </span>
          )}
        </div>

        <div className="relative flex items-center gap-2">
          {wasOpened && (
            <span
              aria-hidden="true"
              className="font-mono text-[9px] uppercase tracking-wider text-[#2F6B3B] border border-[#2F6B3B]/70 px-1.5 py-0.5 -rotate-6 opacity-80"
            >
              Read
            </span>
          )}
          <div className="w-10 h-11 border-[1.5px] border-[#1A1917] bg-white flex flex-col items-center justify-center p-1">
            <span className="text-[9px] font-mono uppercase tracking-tight text-[#D93829]">
              {dayLabel ? 'DEC' : 'XMAS'}
            </span>
            <span className="text-[9px] font-mono text-[#2F6B3B] tabular-nums">
              {dayLabel ? dayLabel.replace(/[^0-9]/g, '') : 'POST'}
            </span>
          </div>
        </div>
      </div>

      {/* Subtle wavy postal cancellation lines */}
      <svg
        viewBox="0 0 120 14"
        fill="none"
        aria-hidden="true"
        className="absolute right-2 top-11 w-20 h-3 opacity-20 pointer-events-none z-10"
      >
        <path d="M0 4 Q10 1 20 4 T40 4 T60 4 T80 4 T100 4 T120 4" stroke="#1A1917" strokeWidth="1.2" />
        <path d="M0 10 Q10 7 20 10 T40 10 T60 10 T80 10 T100 10 T120 10" stroke="#1A1917" strokeWidth="1.2" />
      </svg>

      {/* Handwritten label + quiet status text */}
      <div className="relative z-20 text-left flex flex-col gap-1">
        <p className="font-hand text-xl sm:text-2xl text-[#1A1917] leading-snug">
          {label}
        </p>
        {isToday && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#D93829]">
            Today’s letter · Ready to unseal
          </span>
        )}
        {isFuture && !wasOpened && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5852]">
            Sealed for {dayLabel} · Peek early?
          </span>
        )}
      </div>
    </div>
  );
}

export function EnvelopeOpeningStage({
  label,
  sealColor = '#D93829',
}: {
  label: string;
  sealColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-md mx-auto py-8 flex flex-col items-center justify-center"
    >
      <div className="relative w-72 sm:w-80 h-48 bg-[#FAF7F0] border-2 border-[#1A1917] shadow-[5px_5px_0px_#1A1917]">
        {/* Letter sliding upward out of envelope */}
        <div className="animate-letter-slide-up absolute inset-x-4 top-2 bottom-4 bg-white border-2 border-[#1A1917] p-4 flex flex-col gap-2 shadow-sm">
          <div
            className="h-2.5 w-24 rounded-xs"
            style={{ backgroundColor: sealColor, opacity: 0.85 }}
          />
          <div className="h-2 w-full bg-[#1A1917]/15 rounded-xs mt-1" />
          <div className="h-2 w-5/6 bg-[#1A1917]/15 rounded-xs" />
          <div className="h-2 w-4/6 bg-[#1A1917]/15 rounded-xs" />
        </div>

        {/* Lower envelope pocket */}
        <svg
          viewBox="0 0 320 150"
          fill="none"
          className="absolute inset-x-0 bottom-0 w-full h-[78%] pointer-events-none z-10"
          preserveAspectRatio="none"
        >
          <path
            d="M0 15L160 105L320 15V150H0V15Z"
            fill="#F2ECE1"
            stroke="#1A1917"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Animated top envelope flap flipping open */}
        <svg
          viewBox="0 0 320 110"
          fill="none"
          className="animate-flap-open absolute inset-x-0 top-0 w-full h-[58%] pointer-events-none z-20"
          preserveAspectRatio="none"
        >
          <path
            d="M2 2L160 98L318 2Z"
            fill="#FAF7F0"
            stroke="#1A1917"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Wax seal popping open */}
        <span
          style={{ backgroundColor: sealColor }}
          className="animate-seal-pop absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border-2 border-[#1A1917] text-white font-hand text-sm flex items-center justify-center shadow-[2px_2px_0px_#1A1917]"
        >
          ✦
        </span>

        {/* Envelope label */}
        <p className="absolute bottom-3 inset-x-4 text-center font-hand text-lg text-[#1A1917] z-20 truncate">
          {label}
        </p>
      </div>
    </div>
  );
}

export function HollySprig({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M32 24 C22 14 10 14 6 24 C12 28 18 32 32 24 Z"
        fill="#2F6B3B"
        stroke="#1A1917"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 24 C42 14 54 14 58 24 C52 28 46 32 32 24 Z"
        fill="#3B7F48"
        stroke="#1A1917"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 24 C26 32 24 40 32 44 C40 40 38 32 32 24 Z"
        fill="#2F6B3B"
        stroke="#1A1917"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="21" r="4.5" fill="#D93829" stroke="#1A1917" strokeWidth="1.8" />
      <circle cx="36" cy="21" r="4.5" fill="#D93829" stroke="#1A1917" strokeWidth="1.8" />
      <circle cx="32" cy="27" r="4.5" fill="#D93829" stroke="#1A1917" strokeWidth="1.8" />
      <circle cx="27" cy="19.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
      <circle cx="35" cy="19.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

export function ChristmasLightGarland({ className = '' }: { className?: string }) {
  const bulbs = [
    { x: 46, y: 18, c: '#D93829' },
    { x: 112, y: 24, c: '#F4C430' },
    { x: 182, y: 27, c: '#2F6B3B' },
    { x: 254, y: 25, c: '#D93829' },
    { x: 326, y: 20, c: '#4A89B8' },
    { x: 400, y: 14, c: '#F4C430' },
    { x: 474, y: 20, c: '#D93829' },
    { x: 548, y: 25, c: '#2F6B3B' },
    { x: 618, y: 27, c: '#F4C430' },
    { x: 688, y: 23, c: '#4A89B8' },
    { x: 754, y: 16, c: '#D93829' },
  ];
  return (
    <svg
      viewBox="0 0 800 54"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path d="M0 6 Q200 36 400 12 T800 6" stroke="#1A1917" strokeWidth="2.2" />
      <path d="M0 6 Q200 36 400 12 T800 6" stroke="#2F6B3B" strokeWidth="5" strokeLinecap="round" strokeDasharray="8 6" opacity="0.55" />
      {bulbs.map((b, i) => (
        <g
          key={i}
          className="animate-bulb-twinkle"
          style={{ animationDelay: `${(i % 4) * 0.45}s`, transformOrigin: `${b.x}px ${b.y + 10}px` }}
        >
          <circle cx={b.x} cy={b.y + 10} r="12" fill={b.c} opacity="0.18" />
          <rect x={b.x - 3} y={b.y - 3} width="6" height="5" fill="#1A1917" />
          <ellipse
            cx={b.x}
            cy={b.y + 10}
            rx="6.5"
            ry="9"
            fill={b.c}
            stroke="#1A1917"
            strokeWidth="1.8"
          />
          <ellipse cx={b.x - 2} cy={b.y + 7} rx="1.6" ry="3" fill="#FFFFFF" opacity="0.72" />
        </g>
      ))}
    </svg>
  );
}

export function PeanutsDivider() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3 my-2">
      <div className="flex-1 h-[1.5px] bg-[#1A1917]/20" />
      <HollySprig className="w-8 h-6" />
      <div className="flex-1 h-[1.5px] bg-[#1A1917]/20" />
    </div>
  );
}
