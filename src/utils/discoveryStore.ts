import type { SceneId, SecretTidbit } from '../types';

const STORAGE_KEY = 'beagle_post_discoveries_v1';
const OPENED_MAIL_KEY = 'beagle_post_opened_mail_v1';
const VISITED_SCENES_KEY = 'beagle_post_visited_scenes_v1';

export interface SecretMeta extends SecretTidbit {
  riddle: string;
  interaction: 'standard' | 'scratch' | 'pry' | 'flip';
}

export const SECRET_TIDBITS: SecretMeta[] = [
  {
    id: 'secret_opening_zzz',
    scene: 'opening',
    kicker: 'Secret Tidbit 1 of 8 · Front Door',
    title: 'Figo’s Morning Nap Clause',
    riddle: 'Where tiny yellow feathers hover above the sleeping beagle—tap twice to listen closely.',
    interaction: 'flip',
    body: "You caught Woodstock fluttering above the clouds! According to official Beagle Post bylaws, anyone who visits this little corner is immediately excused from boring chores, entitled to an extra warm drink, and granted at least one ridiculously good laugh today.",
    footnote: 'Signed with a tiny chirp and a sleepy paw print.',
  },
  {
    id: 'secret_map_daisy',
    scene: 'neighbourhood',
    kicker: 'Secret Tidbit 2 of 8 · Snowy Path',
    title: 'Under the Holly & Snow',
    riddle: 'A single swaying bloom beside the snowy trail hides a folded slip—shake it three times.',
    interaction: 'flip',
    body: "Someone left a tiny folded paper slip tied beneath the holly bloom: \"If you ever forget how adored you are, come right back to this snowy path and poke around until you smile again. This whole little Christmas village was built just for you.\"",
    footnote: 'Signed with a crooked paw print and two tiny yellow feathers.',
  },
  {
    id: 'secret_doghouse_blueprint',
    scene: 'doghouse',
    kicker: 'Secret Tidbit 3 of 8 · Doghouse Floorplan',
    title: 'Bigger on the Inside',
    riddle: 'Down in the lower-left shadow of the doghouse floor, a wooden plank doesn’t sit quite flat.',
    interaction: 'pry',
    body: "Ever wonder how Figo fits a glowing Christmas tree, a stocking, framed sketches, and a warm cocoa mug inside a tiny red doghouse? Easy: love makes small places absurdly spacious. Every corner here holds a little piece of us.",
    footnote: 'Filed under: Architectural Mysteries of the Christmas Post.',
  },
  {
    id: 'secret_mailbox_log',
    scene: 'mailbox',
    kicker: 'Secret Tidbit 4 of 8 · Sorting Desk',
    title: "Woodstock's Secret Sorting Log",
    riddle: 'Flip the little red flag beside the snowy mailbox until the postman checks the slot.',
    interaction: 'flip',
    body: "\"Chirp-chirp!\" (Translation: \"All 25 December envelopes—from Dec 1 right up to Christmas Day—have been inspected for maximum sweetness, stamped twice with holly ink, and guarded from sneaky snowmen.\")",
    footnote: 'Stamped: Postmaster General Woodstock, Dec. 2026.',
  },
  {
    id: 'secret_comic_zero',
    scene: 'comic',
    kicker: 'Secret Tidbit 5 of 8 · Archive Drawer',
    title: 'Lost Panel #0: Before the Strip Began',
    riddle: 'A bent corner at the bottom of the holiday strip begs to be scratched clean.',
    interaction: 'scratch',
    body: "In the very first sketch of this Christmas strip, there wasn't even a plot yet—just two very unique people laughing until neither could explain what was actually funny. Honestly, that's still the best holiday special ever written.",
    footnote: 'Editor’s note: Do not ever cancel this Christmas edition.',
  },
  {
    id: 'secret_picnic_treaty',
    scene: 'picnic',
    kicker: 'Secret Tidbit 6 of 8 · Under the Blanket',
    title: 'The Official Gingerbread Treaty',
    riddle: 'Check the folded dog-ear corner resting on the snowy cocoa meadow frame.',
    interaction: 'pry',
    body: "Article 1: You always get the bigger half of the gingerbread cookie (unless it's cali b, in which case we negotiate very dramatically).\nArticle 2: Blanket burritos and giggling at nonsense count as official Christmas plans.\nArticle 3: Forever on the same team.",
    footnote: 'Co-signed on a slightly cocoa-stained napkin.',
  },
  {
    id: 'secret_typewriter_draft',
    scene: 'typewriter',
    kicker: 'Secret Tidbit 7 of 8 · Waste Basket',
    title: 'Rejected First Draft',
    riddle: 'A crumpled ball sits beside Figo’s typing sheet—smooth it flat, or try typing “LOVE” or “SNOOPY”.',
    interaction: 'pry',
    body: "\"It was a dark and snowy Christmas Eve...\"\n\n—Crossed out three times by Figo, who decided that stormy openings are strictly for dramatic novels, whereas *your* Christmas deserves warm lights, cocoa, and zero plot twists.",
    footnote: 'Salvaged from beneath the typewriter ribbon.',
  },
  {
    id: 'secret_music_liner',
    scene: 'music',
    kicker: 'Secret Tidbit 8 of 8 · Sleeve Pocket',
    title: 'Hidden Side-B Liner Notes',
    riddle: 'Tap the very center of the vinyl record three times to flip it over.',
    interaction: 'flip',
    body: "Printed on the back side of the record sleeve: \"Thank you for being my favourite song to come home to, my best late-night chat, and the easiest smile in the whole winter world. Give Side B’s Christmas music box a quiet spin.\"",
    footnote: 'Pressed on 100% warm holiday memories · 33⅓ RPM.',
  },
];

export const SUNSET_STAR_SECRET: SecretMeta = {
  id: 'secret_sunset_stars',
  scene: 'final-letter',
  kicker: 'Hidden Christmas Eve Constellation',
  title: 'A Wish Drawn in the Winter Sky',
  riddle: 'Connect all five glowing stars above the doghouse on Christmas Eve.',
  interaction: 'flip',
  body: "You connected every last star in the Christmas Eve sky!\n\nHere is my secret wish for you this Christmas and every season after: may you always feel deeply safe, wildly laughed-with, gently cared for, and reminded every single day how effortlessly you light up my whole world.",
  footnote: 'Sealed beneath a snowy sky · Extra bonus discovery.',
};

export const PARTY_ROOM_SECRET: SecretMeta = {
  id: 'secret_party_hat',
  scene: 'celebration',
  kicker: 'Bonus Holiday Secret · Christmas Living Room',
  title: 'The Secret Midnight Cookie Rule',
  riddle: 'Tap the framed portrait beside the glowing Christmas tree three times.',
  interaction: 'scratch',
  body: "Official Christmas Fine Print (signed by Figo, Woodstock, and me):\n\n1. Calories strictly do not exist on Christmas Day—or any December night you're spending with me.\n2. You are guaranteed the frosted gingerbread cookie with the extra icing.\n3. You get to wear the Santa hat as long as you want while I hype you up endlessly.",
  footnote: 'Stamped in peppermint icing · Valid all winter long.',
};

export const STAIRWELL_SECRET: SecretMeta = {
  id: 'secret_stairwell_note',
  scene: 'stairwell',
  kicker: 'Bonus Hangout Secret · Fire-Exit Stairwell',
  title: 'Folded Note Under the Bottom Step',
  riddle: 'Peek along the bottom concrete step edge on the left.',
  interaction: 'pry',
  body: "Huge apartment, glowing Christmas lights, comfy couches everywhere—and somehow we still end up right here on the concrete fire-exit stairwell every single time.\n\nHonestly? I wouldn't trade that glowing red EXIT sign and cold concrete step for the North Pole. Sitting beside you in this stairwell, talking about nothing and everything until we lose track of time, is still my absolute favourite place in the world.",
  footnote: 'Tucked quietly under the concrete step · Saved just for us.',
};

export const ALL_SECRETS_BONUS_TIDBIT: SecretMeta = {
  id: 'secret_all_found',
  scene: 'neighbourhood',
  kicker: 'Grand North Pole Postmark · 8 of 8 Found',
  title: 'You Found Every Secret in Town!',
  riddle: '',
  interaction: 'scratch',
  body: "Official Christmas Beagle Post Commendation:\n\nYou caught Woodstock above the snow, shook loose the holly note, pried up the doghouse floorboard, flipped the mailbox flag, scratched off Lost Panel #0, lifted the cocoa blanket, smoothed out the crumpled draft, and flipped the vinyl sleeve!\n\nConsider this your golden coupon for one giant bear hug, endless forehead kisses, and extra babying under the mistletoe.",
  footnote: 'Awarded with unlimited refills · No expiration date.',
};

export function loadDiscoveredSecrets(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveDiscoveredSecret(id: string): string[] {
  const current = loadDiscoveredSecrets();
  if (current.includes(id)) return current;
  const next = [...current, id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
  return next;
}

export function loadOpenedMailIds(): string[] {
  try {
    const raw = window.localStorage.getItem(OPENED_MAIL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markMailOpened(id: string): string[] {
  const current = loadOpenedMailIds();
  if (current.includes(id)) return current;
  const next = [...current, id];
  try {
    window.localStorage.setItem(OPENED_MAIL_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadVisitedScenes(): SceneId[] {
  try {
    const raw = window.localStorage.getItem(VISITED_SCENES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SceneId[]) : [];
  } catch {
    return [];
  }
}

export function markSceneVisited(scene: SceneId): SceneId[] {
  const current = loadVisitedScenes();
  if (current.includes(scene)) return current;
  const next = [...current, scene];
  try {
    window.localStorage.setItem(VISITED_SCENES_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
