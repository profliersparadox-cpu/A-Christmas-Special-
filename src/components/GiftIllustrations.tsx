import { motion } from 'motion/react';
import { useId } from 'react';
import { COMIC_ASSETS, type SceneId } from '../types';

export type GiftShape =
  | 'hatbox'
  | 'parcel'
  | 'tartan-tin'
  | 'polka-box'
  | 'gift-bag';

export interface GiftBoxSpec {
  id: SceneId;
  shape: GiftShape;
  tag: string;
  tagHint: string;
  title: string;
  subtitle: string;
  revealNote: string;
  accentColor: string;
  ribbonColor: string;
  previewImage: string;
  previewAlt: string;
  floatDelay: number;
  tilt: number;
  actionUntie: string;
  actionOpen: string;
}

export const CHRISTMAS_GIFTS: GiftBoxSpec[] = [
  {
    id: 'snowglobe',
    shape: 'hatbox',
    tag: 'Gift 01',
    tagHint: 'Shake for a Flurry',
    title: 'Winter Snow Globe',
    subtitle: 'A live shakeable globe around Figo',
    revealNote:
      'Tap the glass to swirl real snow & golden fairy motes, and flip the switch for Starry Eve glow.',
    accentColor: '#C53127',
    ribbonColor: '#F4C430',
    previewImage: COMIC_ASSETS.figoSnowglobe,
    previewAlt:
      'Hand-sketched Figo wearing a red knit scarf beside a miniature twinkling Christmas tree and glowing cabin',
    floatDelay: 0,
    tilt: -2,
    actionUntie: 'Tap the gold bow to untie!',
    actionOpen: 'Lift the hatbox lid!',
  },
  {
    id: 'tickets',
    shape: 'parcel',
    tag: 'Gift 02',
    tagHint: 'Rub to Reveal',
    title: 'Golden Scratch-Offs',
    subtitle: 'Four real foil scratch-off vouchers',
    revealNote:
      'Scratch away shiny gold foil with your mouse or finger to uncover four holiday favors you can claim anytime.',
    accentColor: '#8B5A2B',
    ribbonColor: '#C53127',
    previewImage: COMIC_ASSETS.figoTickets,
    previewAlt:
      'Hand-sketched Figo holding a ribbon-tied golden envelope surrounded by holly sprigs',
    floatDelay: 0.45,
    tilt: 1.5,
    actionUntie: 'Snap the baker’s twine!',
    actionOpen: 'Break the red wax seal!',
  },
  {
    id: 'treats',
    shape: 'tartan-tin',
    tag: 'Gift 03',
    tagHint: 'Play With Figo',
    title: 'Cookie Catch Game',
    subtitle: 'A cozy 25-second catching mini-game',
    revealNote:
      'Steer Figo left and right to catch gingerbread stars, peppermints, and golden bells—watch out for coal!',
    accentColor: '#2F6B3B',
    ribbonColor: '#D93829',
    previewImage: COMIC_ASSETS.figoTreats,
    previewAlt:
      'Hand-sketched Figo smiling eagerly with paws lifted to catch gingerbread stars and peppermint swirls',
    floatDelay: 0.85,
    tilt: -1.1,
    actionUntie: 'Untie the pine ribbon!',
    actionOpen: 'Unlatch the tartan tin!',
  },
  {
    id: 'starry',
    shape: 'polka-box',
    tag: 'Gift 04',
    tagHint: 'Connect the Stars',
    title: 'Star-Wish Sky',
    subtitle: 'Trace a constellation & launch a wish',
    revealNote:
      'Connect twinkling numbered stars above Figo to light up a glowing heart and float your own wish upward.',
    accentColor: '#2F6B3B',
    ribbonColor: '#2F6B3B',
    previewImage: COMIC_ASSETS.figoStarry,
    previewAlt:
      'Hand-sketched Figo gazing up at a glowing twilight watercolor Christmas sky filled with golden stars',
    floatDelay: 0.25,
    tilt: 1.8,
    actionUntie: 'Untie the satin green bow!',
    actionOpen: 'Pop the storybook lid!',
  },
  {
    id: 'final-letter',
    shape: 'gift-bag',
    tag: 'Gift 05',
    tagHint: 'Open on Christmas Eve',
    title: 'Christmas Eve Letter',
    subtitle: 'A sealed letter & time-capsule reply',
    revealNote:
      'Break the glowing heart wax seal by the porch lantern and tuck away your own reply for next Christmas.',
    accentColor: '#233B52',
    ribbonColor: '#F4C430',
    previewImage: COMIC_ASSETS.peanutsSunset,
    previewAlt:
      'Hand-sketched Figo curled in a red scarf beside a glowing porch lantern and wax-sealed letter on snowy Christmas Eve',
    floatDelay: 0.65,
    tilt: -1.4,
    actionUntie: 'Pull the golden rope handles!',
    actionOpen: 'Rustle the tissue paper open!',
  },
];

interface GiftPackageArtProps {
  shape: GiftShape;
  phase?: 'wrapped' | 'untied' | 'revealed';
  opened?: boolean;
  className?: string;
}

/**
 * Hand-drawn SVG illustrations for each of the 5 distinct wrapped Christmas packages.
 * Supports animated transitions across `wrapped` -> `untied` -> `revealed`.
 */
export function GiftPackageArt({
  shape,
  phase = 'wrapped',
  opened = false,
  className = 'w-full h-48',
}: GiftPackageArtProps) {
  const uid = useId().replace(/:/g, '');
  const stripeId = `hatbox-stripes-${uid}`;
  const airmailId = `airmail-edge-${uid}`;
  const tartanId = `tartan-plaid-${uid}`;
  const polkaId = `holly-polka-${uid}`;
  const effectivePhase = opened && phase === 'wrapped' ? 'revealed' : phase;
  const isUntied = effectivePhase === 'untied' || effectivePhase === 'revealed';
  const isOpen = effectivePhase === 'revealed';

  if (shape === 'hatbox') {
    return (
      <svg
        viewBox="0 0 220 190"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={stripeId}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <rect width="24" height="24" fill="#FAF2E6" />
            <rect x="0" y="0" width="12" height="24" fill="#C9372C" />
          </pattern>
        </defs>

        {/* Ground shadow */}
        <ellipse cx="110" cy="173" rx="76" ry="11" fill="#1A1917" opacity="0.12" />

        {/* Inside warm dark cavity when open */}
        {isOpen && (
          <ellipse
            cx="110"
            cy="78"
            rx="66"
            ry="18"
            fill="#5C1813"
            stroke="#1A1917"
            strokeWidth="2.4"
          />
        )}

        {/* Cylinder Body */}
        <path
          d="M44 78 V152 C44 166 74 174 110 174 C146 174 176 166 176 152 V78 Z"
          fill={`url(#${stripeId})`}
          stroke="#1A1917"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Bottom rim shadow */}
        <path
          d="M44 146 C44 160 74 168 110 168 C146 168 176 160 176 146"
          stroke="#1A1917"
          strokeWidth="1.5"
          opacity="0.25"
        />

        {/* Vertical gold sash ribbon (retracts/fades when untied) */}
        <motion.g
          animate={
            isUntied
              ? { opacity: 0, scaleY: 0.7 }
              : { opacity: 1, scaleY: 1 }
          }
          transition={{ duration: 0.35 }}
          style={{ transformOrigin: '110px 125px' }}
        >
          <path
            d="M99 78 V173.5 C106 174.2 114 174.2 121 173.5 V78 Z"
            fill="#F4C430"
            stroke="#1A1917"
            strokeWidth="2.2"
          />
        </motion.g>

        {/* Horizontal gold belly band */}
        <path
          d="M44 118 C44 130 74 137 110 137 C146 137 176 130 176 118 V128 C176 140 146 147 110 147 C74 147 44 140 44 128 Z"
          fill="#E5B223"
          stroke="#1A1917"
          strokeWidth="2"
        />

        {/* Holly sprig pinned to hatbox front */}
        <g transform="translate(132 120) rotate(-14)">
          <path
            d="M0 10 C-10 2 -16 4 -18 10 C-12 13 -6 14 0 10 Z"
            fill="#2F6B3B"
            stroke="#1A1917"
            strokeWidth="1.6"
          />
          <path
            d="M0 10 C10 2 16 4 18 10 C12 13 6 14 0 10 Z"
            fill="#3B7F48"
            stroke="#1A1917"
            strokeWidth="1.6"
          />
          <circle cx="-3" cy="9" r="3.2" fill="#D93829" stroke="#1A1917" strokeWidth="1.4" />
          <circle cx="3" cy="9" r="3.2" fill="#D93829" stroke="#1A1917" strokeWidth="1.4" />
          <circle cx="0" cy="13" r="3" fill="#D93829" stroke="#1A1917" strokeWidth="1.4" />
        </g>

        {/* Curved Oval Hatbox Lid (lifts & tilts off when open!) */}
        <motion.g
          animate={
            isOpen
              ? { y: opened && phase === 'wrapped' ? -18 : -64, x: 26, rotate: 22 }
              : { y: 0, x: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          style={{ transformOrigin: '110px 72px' }}
        >
          <path
            d="M36 62 V84 C36 98 69 107 110 107 C151 107 184 98 184 84 V62 Z"
            fill="#A8251C"
            stroke="#1A1917"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse
            cx="110"
            cy="62"
            rx="74"
            ry="22"
            fill="#D93829"
            stroke="#1A1917"
            strokeWidth="2.8"
          />
          {/* Gold lid ribbon crossing */}
          <path
            d="M99 40 V106.5 C106 107.2 114 107.2 121 106.5 V40 Z"
            fill="#F4C430"
            stroke="#1A1917"
            strokeWidth="2"
            opacity={isUntied ? 0.25 : 1}
          />
        </motion.g>

        {/* Big Gold Satin Bow on top (flutters apart when untied!) */}
        <motion.g
          animate={
            isUntied
              ? { y: -26, scale: 1.15, opacity: 0 }
              : { y: 0, scale: 1, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 220, damping: 18 }}
          style={{ transformOrigin: '110px 56px' }}
        >
          <path
            d="M108 54 C84 22 44 26 52 49 C58 63 88 60 108 54 Z"
            fill="#F4C430"
            stroke="#1A1917"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M112 54 C136 22 176 26 168 49 C162 63 132 60 112 54 Z"
            fill="#F4C430"
            stroke="#1A1917"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M103 58 C92 70 84 82 86 90 L98 84 L108 62"
            fill="#E5B223"
            stroke="#1A1917"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M117 58 C128 70 136 82 134 90 L122 84 L112 62"
            fill="#E5B223"
            stroke="#1A1917"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle
            cx="110"
            cy="53"
            r="9"
            fill="#F8D258"
            stroke="#1A1917"
            strokeWidth="2.6"
          />
        </motion.g>
      </svg>
    );
  }

  if (shape === 'parcel') {
    return (
      <svg
        viewBox="0 0 220 190"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={airmailId}
            width="24"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-45)"
          >
            <rect width="12" height="10" fill="#D93829" />
            <rect x="12" width="12" height="10" fill="#2E5E8A" />
          </pattern>
        </defs>

        <ellipse cx="110" cy="170" rx="82" ry="11" fill="#1A1917" opacity="0.12" />

        {/* Kraft Parcel Base Body */}
        <rect
          x="32"
          y="58"
          width="156"
          height="108"
          rx="4"
          fill="#D4B082"
          stroke="#1A1917"
          strokeWidth="2.8"
        />
        {/* Paper crease shading */}
        <path d="M32 58 L54 78 H166 L188 58" fill="#E3C399" stroke="#1A1917" strokeWidth="1.8" opacity="0.65" />
        <path d="M32 166 L54 146 H166 L188 166" fill="#BA9364" opacity="0.45" />

        {/* Airmail diagonal stripe border */}
        <rect x="34" y="60" width="152" height="8" fill={`url(#${airmailId})`} opacity="0.88" />
        <rect x="34" y="156" width="152" height="8" fill={`url(#${airmailId})`} opacity="0.88" />

        {/* Open brown flaps peeling outward */}
        <motion.g
          animate={
            isOpen
              ? { y: -12, scaleY: 0.72, opacity: 1 }
              : { y: 0, scaleY: 1, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          style={{ transformOrigin: '110px 58px' }}
        >
          {/* Left flap */}
          <path
            d={
              isOpen
                ? 'M32 58 L14 28 L98 22 L110 58 Z'
                : 'M32 58 L110 112 L32 166 Z'
            }
            fill="#C7A071"
            stroke="#1A1917"
            strokeWidth="2.4"
            strokeLinejoin="round"
            opacity={isOpen ? 0.95 : 0.25}
          />
          {/* Right flap */}
          <path
            d={
              isOpen
                ? 'M188 58 L206 28 L122 22 L110 58 Z'
                : 'M188 58 L110 112 L188 166 Z'
            }
            fill="#C7A071"
            stroke="#1A1917"
            strokeWidth="2.4"
            strokeLinejoin="round"
            opacity={isOpen ? 0.95 : 0.25}
          />
        </motion.g>

        {/* Vintage December Postmark + Stamp */}
        <g transform="translate(142 78) rotate(8)">
          <rect width="34" height="38" fill="#FAF7F0" stroke="#1A1917" strokeWidth="1.8" />
          <rect x="4" y="4" width="26" height="30" fill="#E9F2EA" stroke="#2F6B3B" strokeWidth="1.2" strokeDasharray="3 2" />
          <text
            x="17"
            y="18"
            textAnchor="middle"
            fill="#D93829"
            fontSize="7"
            fontFamily="monospace"
            fontWeight="bold"
          >
            DEC
          </text>
          <text
            x="17"
            y="29"
            textAnchor="middle"
            fill="#2F6B3B"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="bold"
          >
            25
          </text>
        </g>

        {/* Circular postal stamp cancellation */}
        <g opacity="0.55" transform="translate(120 92)">
          <circle cx="0" cy="0" r="14" stroke="#1A1917" strokeWidth="1.3" />
          <circle cx="0" cy="0" r="10.5" stroke="#1A1917" strokeWidth="0.9" strokeDasharray="2 2" />
          <text x="0" y="3" textAnchor="middle" fontSize="6" fontFamily="monospace" fill="#1A1917">
            NORTH
          </text>
        </g>

        {/* Tiny Handwritten Address Label */}
        <rect
          x="44"
          y="78"
          width="58"
          height="28"
          rx="2"
          fill="#FFFDF7"
          stroke="#1A1917"
          strokeWidth="1.6"
          transform="rotate(-3 73 92)"
        />
        <line x1="50" y1="88" x2="90" y2="86" stroke="#1A1917" strokeWidth="1.4" opacity="0.6" />
        <line x1="50" y1="96" x2="82" y2="94" stroke="#1A1917" strokeWidth="1.4" opacity="0.4" />

        {/* Crossed Baker's Twine (snaps apart when untied) */}
        <motion.g
          animate={
            isUntied
              ? { scale: 1.15, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.35 }}
          style={{ transformOrigin: '110px 112px' }}
        >
          <line x1="110" y1="58" x2="110" y2="166" stroke="#FAF7F0" strokeWidth="5.5" />
          <line x1="110" y1="58" x2="110" y2="166" stroke="#C53127" strokeWidth="5.5" strokeDasharray="7 7" />
          <line x1="32" y1="112" x2="188" y2="112" stroke="#FAF7F0" strokeWidth="5.5" />
          <line x1="32" y1="112" x2="188" y2="112" stroke="#C53127" strokeWidth="5.5" strokeDasharray="7 7" />
          {/* Twine knot loops */}
          <path
            d="M110 112 C94 92 78 96 86 112 C94 126 108 118 110 112 Z"
            stroke="#1A1917"
            strokeWidth="2.1"
            fill="none"
          />
          <path
            d="M110 112 C126 92 142 96 134 112 C126 126 112 118 110 112 Z"
            stroke="#1A1917"
            strokeWidth="2.1"
            fill="none"
          />
        </motion.g>

        {/* Glossy Red Heart Wax Seal (pops & fades when opened!) */}
        <motion.g
          animate={
            isOpen
              ? { scale: 1.4, opacity: 0, y: -14 }
              : isUntied
                ? { scale: 1.08 }
                : { scale: 1 }
          }
          transition={{ type: 'spring', stiffness: 260, damping: 16 }}
          style={{ transformOrigin: '110px 112px' }}
        >
          <path
            d="M110 92 C124 92 132 101 130 113 C128 125 119 133 108 131 C96 129 89 121 91 108 C93 97 100 92 110 92 Z"
            fill="#C53127"
            stroke="#1A1917"
            strokeWidth="2.4"
          />
          <circle cx="110" cy="112" r="13" fill="#D93829" stroke="#8C1E17" strokeWidth="1.5" />
          <path
            d="M110 118 C110 118 102 113 102 108 C102 104 107 103 110 107 C113 103 118 104 118 108 C118 113 110 118 110 118 Z"
            fill="#F4C430"
          />
        </motion.g>
      </svg>
    );
  }

  if (shape === 'tartan-tin') {
    return (
      <svg
        viewBox="0 0 220 190"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={tartanId}
            width="36"
            height="36"
            patternUnits="userSpaceOnUse"
          >
            <rect width="36" height="36" fill="#2F6B3B" />
            <rect x="0" y="10" width="36" height="12" fill="#B62E24" opacity="0.72" />
            <rect x="10" y="0" width="12" height="36" fill="#B62E24" opacity="0.72" />
            <line x1="16" y1="0" x2="16" y2="36" stroke="#F4C430" strokeWidth="1.8" opacity="0.85" />
            <line x1="0" y1="16" x2="36" y2="16" stroke="#F4C430" strokeWidth="1.8" opacity="0.85" />
            <line x1="29" y1="0" x2="29" y2="36" stroke="#FAF7F0" strokeWidth="1" opacity="0.45" />
            <line x1="0" y1="29" x2="36" y2="29" stroke="#FAF7F0" strokeWidth="1" opacity="0.45" />
          </pattern>
        </defs>

        <ellipse cx="110" cy="171" rx="80" ry="11" fill="#1A1917" opacity="0.12" />

        {/* Tucked Candy Cane peeking behind lid */}
        <g transform="translate(152 38) rotate(22)">
          <path
            d="M6 48 V12 C6 4 18 4 18 12 V18"
            stroke="#FAF7F0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M6 48 V12 C6 4 18 4 18 12 V18"
            stroke="#D93829"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />
          <path
            d="M6 48 V12 C6 4 18 4 18 12 V18"
            stroke="#1A1917"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>

        {/* Rounded Keepsake Tin Body */}
        <rect
          x="36"
          y="78"
          width="148"
          height="88"
          rx="12"
          fill={`url(#${tartanId})`}
          stroke="#1A1917"
          strokeWidth="2.8"
        />
        {/* Brass bottom trim */}
        <rect
          x="36"
          y="150"
          width="148"
          height="16"
          rx="6"
          fill="#D4A63A"
          stroke="#1A1917"
          strokeWidth="2.2"
          opacity="0.85"
        />

        {/* Ribbon Band (hides when untied) */}
        <motion.rect
          x="97"
          y="78"
          width="26"
          height="88"
          fill="#D93829"
          stroke="#1A1917"
          strokeWidth="2.2"
          animate={isUntied ? { opacity: 0, scaleY: 0.6 } : { opacity: 1, scaleY: 1 }}
          transition={{ duration: 0.35 }}
          style={{ transformOrigin: '110px 122px' }}
        />

        {/* Brass front clasp */}
        <motion.g
          animate={isOpen ? { y: 4, rotate: 12 } : { y: 0, rotate: 0 }}
          transition={{ duration: 0.3 }}
          style={{ transformOrigin: '110px 92px' }}
        >
          <rect
            x="96"
            y="84"
            width="28"
            height="22"
            rx="4"
            fill="#F4C430"
            stroke="#1A1917"
            strokeWidth="2.2"
          />
          <circle cx="110" cy="95" r="4.5" fill="#1A1917" />
        </motion.g>

        {/* Hinged Tin Lid (flips open!) */}
        <motion.g
          animate={
            isOpen
              ? { y: opened && phase === 'wrapped' ? -14 : -48, rotate: -18 }
              : { y: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          style={{ transformOrigin: '42px 76px' }}
        >
          <rect
            x="30"
            y="56"
            width="160"
            height="30"
            rx="10"
            fill="#234F2C"
            stroke="#1A1917"
            strokeWidth="2.8"
          />
          <rect
            x="34"
            y="60"
            width="152"
            height="8"
            rx="4"
            fill="#D4A63A"
            opacity="0.7"
          />
          {/* Bow on top */}
          <motion.g
            animate={isUntied ? { y: -22, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <path
              d="M108 55 C86 24 54 28 60 48 C65 60 92 58 108 55 Z"
              fill="#D93829"
              stroke="#1A1917"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M112 55 C134 24 166 28 160 48 C155 60 128 58 112 55 Z"
              fill="#D93829"
              stroke="#1A1917"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="110" cy="54" r="8" fill="#D93829" stroke="#1A1917" strokeWidth="2.5" />
          </motion.g>
        </motion.g>
      </svg>
    );
  }

  if (shape === 'polka-box') {
    return (
      <svg
        viewBox="0 0 220 190"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={polkaId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <rect width="28" height="28" fill="#FAF5EB" />
            <circle cx="7" cy="7" r="4" fill="#D93829" />
            <circle cx="21" cy="21" r="4" fill="#D93829" />
            <circle cx="21" cy="7" r="1.6" fill="#F4C430" />
            <circle cx="7" cy="21" r="1.6" fill="#F4C430" />
          </pattern>
        </defs>

        <ellipse cx="110" cy="171" rx="76" ry="11" fill="#1A1917" opacity="0.12" />

        {/* Square Storybook Gift Box Body */}
        <rect
          x="42"
          y="78"
          width="136"
          height="88"
          rx="3"
          fill={`url(#${polkaId})`}
          stroke="#1A1917"
          strokeWidth="2.8"
        />

        {/* Inside glow when open */}
        {isOpen && (
          <rect
            x="45"
            y="80"
            width="130"
            height="14"
            fill="#F4C430"
            opacity="0.45"
          />
        )}

        {/* Forest-green crossed satin ribbons */}
        <motion.g
          animate={isUntied ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          style={{ transformOrigin: '110px 122px' }}
        >
          <rect
            x="96"
            y="78"
            width="28"
            height="88"
            fill="#2F6B3B"
            stroke="#1A1917"
            strokeWidth="2.2"
          />
          <rect
            x="42"
            y="114"
            width="136"
            height="22"
            fill="#2F6B3B"
            stroke="#1A1917"
            strokeWidth="2.2"
          />
        </motion.g>

        {/* Scalloped gift tag dangling from corner */}
        <g transform="translate(132 100) rotate(14)">
          <line x1="0" y1="0" x2="-8" y2="-16" stroke="#1A1917" strokeWidth="1.5" />
          <path
            d="M0 0 H30 V24 L15 32 L0 24 Z"
            fill="#FFFDF7"
            stroke="#1A1917"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="15" cy="14" r="5" fill="#D93829" opacity="0.85" />
        </g>

        {/* Lid pops high off the polka-dot box */}
        <motion.g
          animate={
            isOpen
              ? { y: opened && phase === 'wrapped' ? -18 : -64, x: -24, rotate: -20 }
              : { y: 0, x: 0, rotate: 0 }
          }
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          style={{ transformOrigin: '110px 68px' }}
        >
          <rect
            x="34"
            y="54"
            width="152"
            height="28"
            rx="3"
            fill="#FAF5EB"
            stroke="#1A1917"
            strokeWidth="2.8"
          />
          <rect
            x="96"
            y="54"
            width="28"
            height="28"
            fill="#2F6B3B"
            stroke="#1A1917"
            strokeWidth="2.2"
            opacity={isUntied ? 0.25 : 1}
          />
          {/* Lush forest-green double bow */}
          <motion.g
            animate={isUntied ? { y: -26, opacity: 0 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <path
              d="M108 53 C78 14 40 24 52 49 C60 64 90 60 108 53 Z"
              fill="#3B7F48"
              stroke="#1A1917"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M112 53 C142 14 180 24 168 49 C160 64 130 60 112 53 Z"
              fill="#3B7F48"
              stroke="#1A1917"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx="110" cy="52" r="9" fill="#2F6B3B" stroke="#1A1917" strokeWidth="2.6" />
          </motion.g>
        </motion.g>
      </svg>
    );
  }

  // 'gift-bag' — Starry Midnight Gift Bag with twisted gold rope handles & fluttering tissue paper
  return (
    <svg
      viewBox="0 0 220 190"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="110" cy="172" rx="74" ry="10" fill="#1A1917" opacity="0.14" />

      {/* Billowing Cream & Crimson Tissue Paper peeking from top (bursts outward when open!) */}
      <motion.g
        animate={
          isOpen
            ? { y: opened && phase === 'wrapped' ? -10 : -34, scale: 1.18 }
            : isUntied
              ? { y: -8, scale: 1.06 }
              : { y: 0, scale: 1 }
        }
        transition={{ type: 'spring', stiffness: 190, damping: 14 }}
        style={{ transformOrigin: '110px 66px' }}
      >
        <path
          d="M66 72 L52 34 L82 46 L94 22 L114 48 L138 20 L146 46 L172 32 L156 72 Z"
          fill="#FAF7F0"
          stroke="#1A1917"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M78 72 L72 42 L98 54 L112 30 L126 52 L148 38 L142 72 Z"
          fill="#D93829"
          stroke="#1A1917"
          strokeWidth="2.1"
          strokeLinejoin="round"
          opacity="0.92"
        />
      </motion.g>

      {/* Back Rope Handle */}
      <motion.path
        d="M84 68 C84 22 136 22 136 68"
        stroke="#C99918"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
        animate={isUntied ? { y: -10, opacity: 0.4 } : { y: 0, opacity: 1 }}
      />

      {/* Tapered Starry Midnight Gift Bag Body */}
      <path
        d="M54 66 H166 L178 166 H42 Z"
        fill="#223B52"
        stroke="#1A1917"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Side gusset shadow */}
      <path
        d="M156 66 L166 166 H178 L166 66 Z"
        fill="#162838"
        opacity="0.5"
      />
      {/* Gold dotted stars */}
      {[
        [78, 92, 1],
        [118, 86, 0.85],
        [148, 108, 1.1],
        [92, 128, 1.15],
        [132, 142, 0.9],
        [68, 148, 0.8],
        [110, 114, 0.7],
        [152, 148, 0.75],
      ].map(([cx, cy, s], idx) => (
        <path
          key={idx}
          transform={`translate(${cx} ${cy}) scale(${s})`}
          d="M0 -8 L2.2 -2.4 L8 -2.4 L3.4 1.2 L5.1 7 L0 3.6 L-5.1 7 L-3.4 1.2 L-8 -2.4 L-2.2 -2.4 Z"
          fill="#F4C430"
          stroke="#1A1917"
          strokeWidth="0.8"
        />
      ))}

      {/* Reinforced top cuff */}
      <rect
        x="52"
        y="64"
        width="116"
        height="12"
        fill="#2B4966"
        stroke="#1A1917"
        strokeWidth="2.4"
      />

      {/* Grommets */}
      <circle cx="84" cy="70" r="4" fill="#F4C430" stroke="#1A1917" strokeWidth="1.6" />
      <circle cx="136" cy="70" r="4" fill="#F4C430" stroke="#1A1917" strokeWidth="1.6" />

      {/* Front Twisted Gold Rope Handle */}
      <path
        d="M84 70 C84 36 136 36 136 70"
        stroke="#F4C430"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M84 70 C84 36 136 36 136 70"
        stroke="#1A1917"
        strokeWidth="1.8"
        strokeDasharray="6 6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Dangling Gold Star Gift Tag */}
      <g transform="translate(138 78) rotate(-10)">
        <line x1="0" y1="0" x2="6" y2="20" stroke="#F4C430" strokeWidth="2" />
        <path
          transform="translate(6 26)"
          d="M0 -13 L3.8 -4 L13 -4 L5.6 2 L8.4 11 L0 5.5 L-8.4 11 L-5.6 2 L-13 -4 L-3.8 -4 Z"
          fill="#F4C430"
          stroke="#1A1917"
          strokeWidth="1.8"
        />
      </g>
    </svg>
  );
}
