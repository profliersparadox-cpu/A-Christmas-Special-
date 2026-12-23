import type { Timestamp } from 'firebase/firestore';
import figoEveLanternImg from './assets/images/opt/figo_sketch_eve_lantern_1798034441349.webp';
import figoGiftJoyImg from './assets/images/opt/figo_sketch_gift_joy_1798034440072.webp';
import figoPlaybowImg from './assets/images/opt/figo_sketch_playbow_1798034439186.webp';
import figoPuppyeyesImg from './assets/images/opt/figo_sketch_puppyeyes_1798034439239.webp';
import figoSnowglobeImg from './assets/images/opt/figo_sketch_snowglobe_1798034842106.webp';
import figoStarryImg from './assets/images/opt/figo_sketch_starry_1798034845136.webp';
import figoTicketsImg from './assets/images/opt/figo_sketch_tickets_1798034841657.webp';
import figoTreatsImg from './assets/images/opt/figo_sketch_treats_1798034842306.webp';
import peanutsMusicImg from './assets/images/opt/peanuts_music_record_1796835081263.webp';
import peanutsStairwellImg from './assets/images/opt/peanuts_fire_stairwell_1797755721618.webp';
import stampFlyingAceImg from './assets/images/opt/stamp_flying_ace_1796745842083.webp';
import stampSuppertimeImg from './assets/images/opt/stamp_party_suppertime_1796745842676.webp';
import stampTypewriterImg from './assets/images/opt/stamp_typewriter_beagle_1796745841421.webp';

export type EditionTheme =
  | 'doghouse-red'
  | 'typewriter'
  | 'flying-ace'
  | 'party-suppertime';

export type NoteCategory = 'letter' | 'memory' | 'comic' | 'toast';

export type NoteStamp = 'doghouse' | 'typewriter' | 'flying-ace' | 'suppertime';

export type AttachmentKind = 'image' | 'doodle' | 'file' | 'link';

export type SceneId =
  | 'opening'
  | 'neighbourhood'
  | 'doghouse'
  | 'mailbox'
  | 'comic'
  | 'picnic'
  | 'typewriter'
  | 'music'
  | 'celebration'
  | 'dressup'
  | 'football'
  | 'story'
  | 'stairwell'
  | 'snowglobe'
  | 'tickets'
  | 'treats'
  | 'starry'
  | 'final-letter';

export interface BirthdayBook {
  id: string;
  ownerId: string;
  honoreeName: string;
  headline: string;
  subheadline: string;
  birthdayDate: string;
  editionTheme: EditionTheme;
  isPublicGift: boolean;
  allowGuestWishes: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface BirthdayNote {
  id: string;
  bookId: string;
  authorId: string;
  authorName: string;
  title: string;
  body: string;
  category: NoteCategory;
  stamp: NoteStamp;
  isPinned: boolean;
  attachmentCount: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdAtIso?: string;
}

export interface NoteAttachment {
  id: string;
  bookId: string;
  noteId: string;
  authorId: string;
  kind: AttachmentKind;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  externalUrl: string;
  caption: string;
  createdAt?: Timestamp;
}

export interface DraftAttachment {
  tempId: string;
  kind: AttachmentKind;
  name: string;
  mimeType: string;
  sizeBytes: number;
  dataUrl: string;
  externalUrl: string;
  caption: string;
}

export interface DoghouseKeepsakeItem {
  id: string;
  label: string;
  title: string;
  message: string;
  snoopyLine: string;
  position: { x: number; y: number };
}

export interface PicnicObjectItem {
  id: string;
  label: string;
  kind: 'basket' | 'sandwiches' | 'lemonade' | 'daisies' | 'note';
  title: string;
  message: string;
  snoopyLine: string;
  position: { x: number; y: number };
}

export interface MailboxLetterItem {
  id: string;
  title: string;
  body: string;
  authorName: string;
  /** Optional ISO date string (YYYY-MM-DD) for daily December countdown letters */
  unlockDate?: string;
  /** Short stamp label shown on the envelope, e.g. 'Dec 18' */
  dayLabel?: string;
  /** Optional wax seal color override for seasonal envelopes */
  sealColor?: string;
}

export interface SecretTidbit {
  id: string;
  scene: SceneId;
  kicker: string;
  title: string;
  body: string;
  footnote: string;
}

export interface TypewriterNoteItem {
  id: string;
  title: string;
  body: string;
}

export interface StoryEventItem {
  id: string;
  dateLabel: string;
  title: string;
  location?: string;
  body: string;
  imageUrl: string;
  accentColor: string;
  snoopyNote?: string;
}

export interface WorldSettings {
  openingGreeting: string;
  musicTitle: string;
  musicArtist: string;
  musicUrl: string;
  finalLetterGreeting: string;
  finalLetterBody: string;
  finalLetterClosing: string;
  finalLetterSignature: string;
}

export const COMIC_ASSETS = {
  doghouse: figoPlaybowImg,
  figoSad: figoPuppyeyesImg,
  figoSnowglobe: figoSnowglobeImg,
  figoTickets: figoTicketsImg,
  figoTreats: figoTreatsImg,
  figoStarry: figoStarryImg,
  typewriter: stampTypewriterImg,
  'flying-ace': stampFlyingAceImg,
  suppertime: stampSuppertimeImg,
  openingSleepy: figoPuppyeyesImg,
  midnightChristmas: figoEveLanternImg,
  openingGift: figoGiftJoyImg,
  holdingCamera: figoPlaybowImg,
  holdingFlowers: figoPlaybowImg,
  holdingMusic: figoSnowglobeImg,
  peanutsMailbox: figoTicketsImg,
  peanutsPicnic: figoTreatsImg,
  peanutsMusic: peanutsMusicImg,
  peanutsSunset: figoEveLanternImg,
  peanutsDoghouseCozy: figoSnowglobeImg,
  peanutsPartyRoom: figoGiftJoyImg,
  peanutsStairwell: peanutsStairwellImg,
  birthdayCandlesOut: figoStarryImg,
} as const;

export const EDITION_THEME_META: Record<
  EditionTheme,
  { label: string; image: string; caption: string }
> = {
  'doghouse-red': {
    label: "Figo's Christmas Tree",
    image: COMIC_ASSETS.doghouse,
    caption: 'A snowy Christmas wish with Figo the brown cocker spaniel.',
  },
  typewriter: {
    label: 'The Holiday Letter',
    image: COMIC_ASSETS.peanutsSunset,
    caption: 'Typing out a Christmas Eve note beside Figo.',
  },
  'flying-ace': {
    label: 'Snowy Mail Delivery',
    image: COMIC_ASSETS.peanutsMailbox,
    caption: 'Figo carrying warm Christmas wishes straight to your mailbox.',
  },
  'party-suppertime': {
    label: 'Cocoa & Gifts',
    image: COMIC_ASSETS.peanutsPartyRoom,
    caption: 'Happy paws for cookies, glowing lights, and wrapped gifts.',
  },
};

export const STAMP_META: Record<
  NoteStamp,
  { label: string; image: string }
> = {
  doghouse: {
    label: 'Doghouse Roof',
    image: COMIC_ASSETS.doghouse,
  },
  typewriter: {
    label: 'Typewriter',
    image: COMIC_ASSETS.typewriter,
  },
  'flying-ace': {
    label: 'Flying Ace',
    image: COMIC_ASSETS['flying-ace'],
  },
  suppertime: {
    label: 'Happy Dance',
    image: COMIC_ASSETS.suppertime,
  },
};

export const CATEGORY_LABELS: Record<NoteCategory, string> = {
  letter: 'Mailbox Letter',
  memory: 'Friendship Comic',
  comic: 'Comic Panel',
  toast: 'Typewriter Note',
};
