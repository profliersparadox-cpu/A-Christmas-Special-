import type { Timestamp } from 'firebase/firestore';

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
  doghouse: '/src/assets/images/figo_sketch_playbow_1798034439186.jpg',
  figoSad: '/src/assets/images/figo_sketch_puppyeyes_1798034439239.jpg',
  figoSnowglobe: '/src/assets/images/figo_sketch_snowglobe_1798034842106.jpg',
  figoTickets: '/src/assets/images/figo_sketch_tickets_1798034841657.jpg',
  figoTreats: '/src/assets/images/figo_sketch_treats_1798034842306.jpg',
  figoStarry: '/src/assets/images/figo_sketch_starry_1798034845136.jpg',
  typewriter: '/src/assets/images/stamp_typewriter_beagle_1796745841421.jpg',
  'flying-ace': '/src/assets/images/stamp_flying_ace_1796745842083.jpg',
  suppertime: '/src/assets/images/stamp_party_suppertime_1796745842676.jpg',
  openingSleepy: '/src/assets/images/figo_sketch_puppyeyes_1798034439239.jpg',
  midnightChristmas: '/src/assets/images/figo_sketch_eve_lantern_1798034441349.jpg',
  openingGift: '/src/assets/images/figo_sketch_gift_joy_1798034440072.jpg',
  holdingCamera: '/src/assets/images/figo_sketch_playbow_1798034439186.jpg',
  holdingFlowers: '/src/assets/images/figo_sketch_playbow_1798034439186.jpg',
  holdingMusic: '/src/assets/images/figo_sketch_snowglobe_1798034842106.jpg',
  peanutsMailbox: '/src/assets/images/figo_sketch_tickets_1798034841657.jpg',
  peanutsPicnic: '/src/assets/images/figo_sketch_treats_1798034842306.jpg',
  peanutsMusic: '/src/assets/images/peanuts_music_record_1796835081263.jpg',
  peanutsSunset: '/src/assets/images/figo_sketch_eve_lantern_1798034441349.jpg',
  peanutsDoghouseCozy: '/src/assets/images/figo_sketch_snowglobe_1798034842106.jpg',
  peanutsPartyRoom: '/src/assets/images/figo_sketch_gift_joy_1798034440072.jpg',
  peanutsStairwell: '/src/assets/images/peanuts_fire_stairwell_1797755721618.jpg',
  birthdayCandlesOut: '/src/assets/images/figo_sketch_starry_1798034845136.jpg',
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
