import type {
  DoghouseKeepsakeItem,
  MailboxLetterItem,
  PicnicObjectItem,
  StoryEventItem,
  TypewriterNoteItem,
  WorldSettings,
} from '../types';
import { COMIC_ASSETS } from '../types';
import { loadLocalWorldBackup, saveLocalWorldBackup } from './localStore';

export interface PeanutsWorldData {
  settings: WorldSettings;
  doghouseItems: DoghouseKeepsakeItem[];
  picnicItems: PicnicObjectItem[];
  mailboxLetters: MailboxLetterItem[];
  typewriterNotes: TypewriterNoteItem[];
  storyEvents: StoryEventItem[];
  hiddenStarterPanelIds: string[];
}

export const DEFAULT_WORLD_SETTINGS: WorldSettings = {
  openingGreeting: 'A little Christmas world made just for you.',
  musicTitle: 'Charlie Brown Christmas Waltz',
  musicArtist: 'Schroeder & The Beagle Trio',
  musicUrl: '',
  finalLetterGreeting: 'Merry Christmas,',
  finalLetterBody:
    "Christmas and your birthday fall on the same day but they both deserve their own little celebration. To me Christmas has always been a bit irrelevant, as a kid everyone I knew would celebrate, every house would have a tree, milk and cookies for Santa and most of all kids stupidly excited for a fat man in ridiculous clothes to break into their house. But I also remember wanting to wake up to excited parents and feeling the joy of opening a present under the tree, so much so that I'd have my own fake little Christmas. Homemade tree, random presents that weren't really a surprise and the best part cookies I made with my dad. \n\nNow I know that was a bunch of random yap but I think all I really want to say is, I hope one day we celebrate Christmas together, pick out the perfect tree, get each other gifts and wake up knowing it'll be next to each other. \n\n(Also ofc we'll also celebrate your birthday but that should receive its own traditions, traditions I hope we make, together.)",
  finalLetterClosing: "And that's another snowy little chapter in our story.",
  finalLetterSignature: 'With all my love',
};

export const DEFAULT_DOGHOUSE_ITEMS: DoghouseKeepsakeItem[] = [
  {
    id: 'dh_lamp',
    label: 'Warm Reading Lamp',
    title: 'Late-Night Conversations',
    message:
      'For every snowy evening we talked until way past midnight and somehow still had more to say the next morning.',
    snoopyLine: 'Even beagles stay up past bedtime for good company.',
    position: { x: 41, y: 35 },
  },
  {
    id: 'dh_frames',
    label: 'Framed Sketches',
    title: 'Wall of Little Moments',
    message:
      'Notice how Figo decorates the inside of his doghouse with the people who matter most? This wall is saved for our favourite holiday memories.',
    snoopyLine: 'Every good wall needs a wreath—and a photo of us.',
    position: { x: 50, y: 20 },
  },
  {
    id: 'dh_books',
    label: 'Stack of Books',
    title: 'Shared Stories',
    message:
      'A reminder of all the quiet winter afternoons, recommendations, and stories we have traded back and forth.',
    snoopyLine: 'Rule #1: Never skip the cozy chapters.',
    position: { x: 50, y: 42 },
  },
  {
    id: 'dh_piano',
    label: 'Toy Piano',
    title: 'Little Songs & Carols',
    message:
      'Here is to every kitchen concert, off-key carol duet, and random tune that instantly turns the whole room brighter when you walk in.',
    snoopyLine: 'Schroeder says Beethoven approves of Christmas jazz.',
    position: { x: 58, y: 42 },
  },
  {
    id: 'dh_cap',
    label: 'Wreath & Stocking',
    title: 'On Your Team Always',
    message:
      'Whether it is a huge milestone or an ordinary chilly Tuesday, I am always in your corner cheering loudest (and proudest).',
    snoopyLine: 'Stocking hung with care—good grief, what a team.',
    position: { x: 71, y: 44 },
  },
  {
    id: 'dh_blanket',
    label: 'Patchwork Quilt',
    title: 'The Comfort Corner',
    message:
      'Wishing you a Christmas filled with the exact same warmth and ease you bring into everyone else’s life—but especially into mine.',
    snoopyLine: 'Certified cozy since 1950.',
    position: { x: 41, y: 64 },
  },
  {
    id: 'dh_cookies',
    label: 'Gingerbread Biscuits',
    title: 'Christmas Evening Treats',
    message:
      'For the cold nights, twinkling lights, and every excuse we find to split something sweet beside the tree before bedtime.',
    snoopyLine: 'Keep the jar unlocked just in case. Purely for Santa.',
    position: { x: 30, y: 62 },
  },
];

export const DEFAULT_PICNIC_ITEMS: PicnicObjectItem[] = [
  {
    id: 'pic_basket',
    label: 'Wicker Basket',
    kind: 'basket',
    title: 'Packed With Favourites',
    message:
      'No empty stomachs on Christmas (of course)—only your favourite comfort food, cali b, and anything sweet with zero worries.',
    snoopyLine: 'Figo checked the basket three times already.',
    position: { x: 70, y: 55 },
  },
  {
    id: 'pic_thermos',
    label: 'Warm Cocoa Thermos',
    kind: 'lemonade',
    title: 'For Snowy December Days',
    message:
      'Figo snuck a red thermos of extra-chocolatey hot cocoa onto the tartan blanket so our hands stay toasty under the pines.',
    snoopyLine: 'Warning: may contain an irresponsible number of marshmallows.',
    position: { x: 54, y: 58 },
  },
  {
    id: 'pic_lemonade',
    label: 'Hot Cocoa Mugs',
    kind: 'lemonade',
    title: 'Slow Winter Afternoons',
    message:
      'Here is to unhurried winter afternoons where nobody checks the clock and the only plan is sipping something warm together.',
    snoopyLine: 'Needs one more marshmallow and a tiny cinnamon stick.',
    position: { x: 65, y: 69 },
  },
  {
    id: 'pic_sandwiches',
    label: 'Gingerbread Cookies',
    kind: 'sandwiches',
    title: 'Our Usual Treat',
    message:
      "Some things never get old: I think I could spend a lifetime just cuddling under a blanket and giggling to absolute nonsense. I don't think I'd ever get tired of it (never ever).",
    snoopyLine: 'Suppertime may be hours away, but cookies are an emergency.',
    position: { x: 58, y: 80 },
  },
  {
    id: 'pic_note',
    label: 'Candy Cane',
    kind: 'note',
    title: 'An Inside Joke',
    message:
      "I don't think we have one actually, our whole relationship may be some sort of inside joke. No one from the outside would actually understand anything we say—doesn't that make us so special? Two VERY unique people just happen to end up together—let the festive chaos ensue.",
    snoopyLine: 'P.S. Look under the tartan blanket next time too.',
    position: { x: 48, y: 82 },
  },
  {
    id: 'pic_daisies',
    label: 'Holly Sprig',
    kind: 'daisies',
    title: 'A Little Winter Note',
    message:
      'Just something small tucked onto the blanket to remind you how thoughtful, funny, and genuinely amazing you are, my baby.',
    snoopyLine: 'Figo thinks the red berries match your scarf.',
    position: { x: 78, y: 78 },
  },
];

export const DEFAULT_MAILBOX_LETTERS: MailboxLetterItem[] = [
  {
    id: 'starter_mail_1',
    title: 'A little Christmas note',
    authorName: 'From Penguin',
    body: 'Merry Christmas! I hope today feels calm, warm, and unmistakably yours—from the very first mug of cocoa to the last laugh by the tree lights. You deserve a whole season that treats you as kindly as you treat everyone around you.',
  },
  {
    id: 'starter_mail_2',
    title: '10 things I love about you',
    authorName: 'From Yoda',
    body: "1. The way you notice small details other people walk right past.\n2. Your ability make my day so much better without knowing it.\n3. The amount of patience you have even when I'm unbearably difficult.\n4. The way you standby anyone you care about, no questions asked.\n5. Your way of showing love and how grateful you are to receive it.\n6. How you can make me smile or laugh so easily.\n7. You're a great listener\n8. How uniquely yourself you are \n9. Your smile\n10. The fact that you're my bf, all mine.",
  },
  {
    id: 'starter_mail_3',
    title: 'Some of my favourite memories',
    authorName: 'From Your baby',
    body: "My favourite memories with you are rarely any substantial milestone- they're the times we spent being unforgivably ourselves and still managed to get along so well (maybe its a sign). The way we danced in the middle of your living room or the way you kiss me when you first see me, those are my favourites and those are the ones I replay the most. The pillow fights, the laughing, yelling, anything that makes us actually us. I'm so lucky to be able to say that, to have someone who makes even the smallest moments feel amazing.",
  },
  {
    id: 'starter_mail_4',
    title: 'Open when you need a laugh',
    authorName: 'Figo & Woodstock',
    body: 'Official Neighborhood Notice:\n\nOn bad days, you are legally entitled to one cozy blanket, zero obligations, an extra dessert, and Figo performing a ridiculous happy dance until further notice.',
  },
  {
    id: 'starter_mail_5',
    title: 'A little surprise',
    authorName: 'From Yoshi',
    body: 'Take your time wandering through the rest of this snowy little neighbourhood—check the comic panels, click around the cocoa blanket, spin a record in the music corner, and do not miss the letter waiting beside the doghouse on Christmas Eve.',
  },
  // Daily Countdown Letters: December 1st through December 25th (25 days)
  {
    id: 'dec_01',
    unlockDate: '2026-12-01',
    dayLabel: 'Dec 1',
    sealColor: '#2F6B3B',
    title: '24 days to go: Welcome to December',
    authorName: 'From The Beagle Post',
    body: "Happy first day of December!\n\nFigo hung a tiny wreath on his red doghouse, Woodstock dusted off the sorting desk, and I tucked a whole stack of 25 envelopes inside the Red Mailbox—one for every single day leading up to the 25th.\n\nNo rush, no pressure. Just one warm little note a day to make this month feel extra yours.",
  },
  {
    id: 'dec_02',
    unlockDate: '2026-12-02',
    dayLabel: 'Dec 2',
    sealColor: '#D93829',
    title: '23 days to go: First warm mug of the month',
    authorName: 'From Penguin',
    body: "Today's tiny decree: drink something warm with both hands around the mug, sit somewhere comfortable for five unhurried minutes, and let December ease in softly.\n\nIf I were right beside you right now, I'd steal half a sip and grin at you.",
  },
  {
    id: 'dec_03',
    unlockDate: '2026-12-03',
    dayLabel: 'Dec 3',
    sealColor: '#C98A1C',
    title: '22 days to go: A very important fact',
    authorName: 'From Yoda',
    body: "Just checking in to deliver an urgent postal bulletin:\n\nYou have the kind of smile that quietly fixes the whole mood of a room before anyone even realizes why they feel lighter.\n\nEnd of bulletin. Please smile once right now for verification.",
  },
  {
    id: 'dec_04',
    unlockDate: '2026-12-04',
    dayLabel: 'Dec 4',
    sealColor: '#2F6B3B',
    title: '21 days to go: Three weeks left',
    authorName: 'Figo & Woodstock',
    body: "Official Neighborhood Check-In:\n\nWoodstock says December is going great so far because it's officially sweater weather, excuse-for-desserts weather, and extra-long-cuddles weather.\n\nFigo concurs (and asks if suppertime can be moved up two hours).",
  },
  {
    id: 'dec_05',
    unlockDate: '2026-12-05',
    dayLabel: 'Dec 5',
    sealColor: '#D93829',
    title: '20 days to go: Little things you do',
    authorName: 'From Your baby',
    body: "I love the tiny, unannounced things you do without ever making a show of them—the way you look out for people, the way you listen when I ramble, and the way being around you feels immediately easy.\n\nThose are my favourite parts of knowing you.",
  },
  {
    id: 'dec_06',
    unlockDate: '2026-12-06',
    dayLabel: 'Dec 6',
    sealColor: '#C98A1C',
    title: '19 days to go: Official song recommendation',
    authorName: 'From Yoshi',
    body: "Head over to The Music Corner today and flip the record to Side B for the winter music box—then mentally dedicate it to our next slow drive or lazy evening together.\n\nBetter yet, put on whatever song makes us both grin immediately.",
  },
  {
    id: 'dec_07',
    unlockDate: '2026-12-07',
    dayLabel: 'Dec 7',
    sealColor: '#2F6B3B',
    title: '18 days to go: Counting down to Dec 25',
    authorName: 'From The Beagle Post',
    body: "Eighteen sleeps left until the coziest day on the entire Beagle Post calendar—Christmas Day on December 25th!\n\nSlow down, pour something warm, and enjoy the quiet magic of the countdown. The best envelope is waiting right at the end of the stack.",
  },
  {
    id: 'dec_08',
    unlockDate: '2026-12-08',
    dayLabel: 'Dec 8',
    sealColor: '#D93829',
    title: '17 days to go: The calendar is turning red',
    authorName: 'With all my love',
    body: "Seventeen days until December 25th—when the whole neighbourhood strings up fairy lights and hangs fresh wreaths just to celebrate the season with you.\n\nConsider this your mid-countdown reminder that you are wildly loved, endlessly appreciated, and worth counting down every single day for.",
  },
  {
    id: 'dec_09',
    unlockDate: '2026-12-09',
    dayLabel: 'Dec 9',
    sealColor: '#C98A1C',
    title: '16 days to go: The night we launched',
    authorName: 'From Penguin',
    body: "Do you remember opening this little world on 09/12/26? EHEHEHE.\n\nI still smile thinking about hiding notes in every corner for you to find. Fair warning: there are actual hidden secrets tucked all over the snowy village—go peek behind the holly and floorboards!",
  },
  {
    id: 'dec_10',
    unlockDate: '2026-12-10',
    dayLabel: 'Dec 10',
    sealColor: '#2F6B3B',
    title: '15 days to go: Halfway vibe check',
    authorName: 'Figo & Woodstock',
    body: "Gentle mid-month reminder from atop the doghouse:\n\nDrink some water, unclench your jaw, drop your shoulders, and remember you're doing better than you think.\n\n(Also you're very cute, in case nobody told you yet today.)",
  },
  {
    id: 'dec_11',
    unlockDate: '2026-12-11',
    dayLabel: 'Dec 11',
    sealColor: '#D93829',
    title: '14 days to go: Two weeks to Christmas',
    authorName: 'From Yoda',
    body: "Exactly two weeks until the 25th!\n\nIf you asked me what I'm wishing for this year, I wouldn't even need a list—just more silly living-room dancing, more late-night talks that stretch way past midnight, and more ordinary days with you.",
  },
  {
    id: 'dec_12',
    unlockDate: '2026-12-12',
    dayLabel: 'Dec 12',
    sealColor: '#C98A1C',
    title: '13 days to go: Certified teammate',
    authorName: 'From Your baby',
    body: "Whether today feels like a victory lap or a slightly annoying Tuesday, I am permanently in your corner—red baseball cap on, loudest cheers ready, proud of you always.",
  },
  {
    id: 'dec_13',
    unlockDate: '2026-12-13',
    dayLabel: 'Dec 13',
    sealColor: '#2F6B3B',
    title: '12 days to go: Comfort food treaty',
    authorName: 'From Yoshi',
    body: "Officially declaring today a guilt-free snack day. Cali b, something sweet, anything warm and comforting—Woodstock stamped the requisition slip in triplicate, so it cannot be appealed.",
  },
  {
    id: 'dec_14',
    unlockDate: '2026-12-14',
    dayLabel: 'Dec 14',
    sealColor: '#D93829',
    title: '11 days to go: Favourite chaos',
    authorName: 'From Penguin',
    body: "Still laughing at the fact that nobody from the outside would understand half the sentences we say to each other—and I wouldn't trade our bizarre little language for anything on earth.",
  },
  {
    id: 'dec_15',
    unlockDate: '2026-12-15',
    dayLabel: 'Dec 15',
    sealColor: '#C98A1C',
    title: '10 days to go: Double digits!',
    authorName: 'Figo & Woodstock',
    body: "TEN DAYS LEFT until Christmas!\n\nFigo just tried to wrap himself up in a red ribbon as a present. Woodstock says he's already adorable enough—just like you.",
  },
  {
    id: 'dec_16',
    unlockDate: '2026-12-16',
    dayLabel: 'Dec 16',
    sealColor: '#2F6B3B',
    title: '9 days to go: Single-digit countdown tomorrow',
    authorName: 'From Yoda',
    body: "Here is a pocket-sized compliment to carry around today:\n\nBeing loved by you feels like stepping inside out of cold wind into a warm, brightly lit room where your favourite song is already playing.",
  },
  {
    id: 'dec_17',
    unlockDate: '2026-12-17',
    dayLabel: 'Dec 17',
    sealColor: '#D93829',
    title: '8 days to go: Almost a week left',
    authorName: 'From Your baby',
    body: "Eight sleeps left! Tonight I just wanted to remind you how grateful I am for every little moment we've collected this year—the quiet ones, the loud ones, and every silly giggle in between.\n\nCome back tomorrow for Day 18!",
  },
  {
    id: 'dec_18',
    unlockDate: '2026-12-18',
    dayLabel: 'Dec 18',
    sealColor: '#2F6B3B',
    title: '7 days to go: Cozy reminder',
    authorName: 'From The Beagle Post',
    body: "One whole week until Christmas! I wanted to leave a little trail of envelopes for every single day leading up to the 25th—just one small reason to grin while you check the mailbox.\n\nToday's note is simple: pause for a second, take a deep breath, and remember that you are deeply, ridiculously loved (even when you're busy or tired).",
  },
  {
    id: 'dec_19',
    unlockDate: '2026-12-19',
    dayLabel: 'Dec 19',
    sealColor: '#D93829',
    title: '6 days to go: Official hug voucher',
    authorName: 'From Penguin',
    body: "Redeemable immediately and forever:\n\n• One long, squeeze-too-tight bear hug\n• Full permission to pick the movie tonight (no sighing allowed)\n• Unlimited forehead kisses while we do absolutely nothing\n\nFigo tried to stamp this voucher twelve times, so you know it's legally binding.",
  },
  {
    id: 'dec_20',
    unlockDate: '2026-12-20',
    dayLabel: 'Dec 20',
    sealColor: '#C98A1C',
    title: '5 days to go: My favourite sound',
    authorName: 'From Yoda',
    body: "Out of all the sounds in December—quiet evenings, good songs on repeat, rain or wind outside—my hands-down favourite sound in the entire world is you laughing right before you even finish telling the story.\n\nThank you for giving me a front-row seat to that every day.",
  },
  {
    id: 'dec_21',
    unlockDate: '2026-12-21',
    dayLabel: 'Dec 21',
    sealColor: '#2F6B3B',
    title: '4 days to go: Shortest day, warmest heart',
    authorName: 'Figo & Woodstock',
    body: "Winter Solstice Notice from the doghouse roof!\n\nToday is the longest night of the year—which officially means tonight is peak blanket-burrito weather. Woodstock recommends warm socks, something sweet to snack on, and sitting very close to your favourite person.",
  },
  {
    id: 'dec_22',
    unlockDate: '2026-12-22',
    dayLabel: 'Dec 22',
    sealColor: '#D93829',
    title: '3 days to go: Tiny things I notice',
    authorName: 'From Yoshi',
    body: "Here is today's secret little list of things I notice (even if I don't always say them out loud):\n\n1. The quiet way you check in on the people you care about.\n2. How effortlessly calm everything feels the moment you sit next to me.\n3. The look on your face when you're genuinely excited about something small.\n\nOnly three sleeps left until Christmas!",
  },
  {
    id: 'dec_23',
    unlockDate: '2026-12-23',
    dayLabel: 'Dec 23',
    sealColor: '#C98A1C',
    title: '2 days to go: To our own little chaos',
    authorName: 'From Your baby',
    body: "Two days out, and all I keep thinking is how lucky I am to share another holiday season with you. The jokes nobody else gets, the late-night rambles, the random dancing—it's my favourite kind of magic.\n\nHere's to keeping this weird, wonderful team going for a very long time.",
  },
  {
    id: 'dec_24',
    unlockDate: '2026-12-24',
    dayLabel: 'Dec 24',
    sealColor: '#2F6B3B',
    title: 'Christmas Eve: Under the warm lights',
    authorName: 'From Me',
    body: "It's Christmas Eve. Tonight feels soft and slow, like a quiet Sunday comic strip right before the final frame.\n\nBefore tomorrow arrives, I just want to say thank you for this year—for every laugh, every bit of patience, and every ordinary Tuesday you made better just by being in it. Sleep cozy tonight.",
  },
  {
    id: 'dec_25',
    unlockDate: '2026-12-25',
    dayLabel: 'Dec 25',
    sealColor: '#D93829',
    title: 'Merry Christmas! (Dec 25)',
    authorName: 'With all my love',
    body: "MERRY CHRISTMAS, MY FAVOURITE PERSON!\n\nYou made it to December 25th—the very last envelope in the stack, and the brightest red-ink date on the whole calendar. Out of every ribbon, stocking, and twinkling light in December, the greatest gift is still you ending up all mine.\n\nI hope today wraps you in warmth, gingerbread, hot cocoa, giant laughs, and zero worries. Now go claim the biggest gift under the tree, extra kisses, and unlimited babying—Figo already signed off on it.\n\nMerry Christmas. Love you endlessly.",
  },
];

export const DEFAULT_TYPEWRITER_NOTES: TypewriterNoteItem[] = [
  {
    id: 'starter_tw_1',
    title: 'It was a bright and snowy Christmas morning...',
    body: 'Figo adjusted his Santa hat, tapped the keys twice, and decided that today called for an extraordinary celebration. Woodstock agreed—though mostly in tiny festive chirps.',
  },
  {
    id: 'starter_tw_2',
    title: 'Chapter Two: Reasons To Celebrate Christmas',
    body: 'According to the North Pole ledger, the coziest morning of the year has officially arrived. Hot cocoa, holiday songs, and zero chores have been approved by management.',
  },
  {
    id: 'starter_tw_3',
    title: 'A Short Postscript from the Typewriter',
    body: 'Some people make the world around them noticeably warmer just by showing up. Thank you for being one of those rare people every single day.',
  },
  {
    id: 'starter_tw_4',
    title: 'Field Notes: Late December Edition',
    body: 'Dispatch #4 from atop the red doghouse: Cocoa levels are steady, spirits are bright, and the Red Mailbox has officially been stocked with one letter for every day up to December 25th.',
  },
  {
    id: 'starter_tw_5',
    title: 'Three Small Wishes for Your New Year',
    body: '1. Slow mornings where the blanket feels extra warm.\n2. Loud, helpless laughter over things nobody else would understand.\n3. Every dream you work quietly toward landing right in your hands.',
  },
  {
    id: 'starter_tw_6',
    title: 'The Unofficial Beagle Post Promise',
    body: 'No matter how many seasons spin past or how many comic strips fill the Sunday paper, there will always be a spot saved for you right here by the doghouse.',
  },
];

export const DEFAULT_STORY_EVENTS: StoryEventItem[] = [
  {
    id: 'story_love_1',
    dateLabel: 'The Beginning',
    title: 'How Lucky I Am It Was You',
    location: 'Where it all started',
    body: "Out of all the people in the whole world, I somehow ended up finding you. I still think about how crazy that is.\n\nFrom the very start, talking to you just felt easy. Like I didn't have to pretend to be anyone else—I could just be me, and you liked me anyway. I'm so grateful our paths crossed.",
    imageUrl: COMIC_ASSETS.holdingFlowers,
    accentColor: '#D93829',
    snoopyNote: 'Best thing that ever happened to me, honestly.',
  },
  {
    id: 'story_love_2',
    dateLabel: 'Chapter 1',
    title: 'Falling For You',
    location: 'The quiet little moments',
    body: "It wasn't even one big dramatic moment—it was a bunch of tiny ones that made me fall for you completely. The way you look at me when you're smiling, how safe I feel next to you, and how fast you became my favourite person to tell everything to.\n\nYou just made life feel so much softer and happier.",
    imageUrl: COMIC_ASSETS.openingSleepy,
    accentColor: '#C98A1C',
    snoopyNote: 'Instant home feeling.',
  },
  {
    id: 'story_love_3',
    dateLabel: 'Chapter 2',
    title: 'All the Little Things I Love',
    location: 'Every single day',
    body: "I love your laugh. I love your patience with me even when I'm being a lot. I love how caring you are, how hard you try, and how you always stick by the people you love.\n\nEven on the boring days, just sitting beside you and doing nothing at all is still my favourite place to be.",
    imageUrl: COMIC_ASSETS.peanutsPicnic,
    accentColor: '#2F6B3B',
    snoopyNote: 'Literally everything about you.',
  },
  {
    id: 'story_love_4',
    dateLabel: 'Chapter 3',
    title: 'Our Own Silly World',
    location: 'Just us two',
    body: "Nobody else would understand half the things we laugh about, and honestly I love that so much. Being goofy with you, dancing for no reason, late-night talks, hugs when I miss you—that's the stuff I keep replaying in my head.\n\nThank you for loving me the way you do and letting me be completely myself with you.",
    imageUrl: COMIC_ASSETS.peanutsMusic,
    accentColor: '#D93829',
    snoopyNote: 'My favourite team in the whole world.',
  },
  {
    id: 'story_love_5',
    dateLabel: 'December 25',
    title: 'Christmas Morning Together',
    location: 'My favourite morning of the year',
    body: "Everyone gets excited for December 25th for the gifts under the tree, and I get excited because it means another quiet, snowy Christmas morning with you.\n\nYou deserve all the love, cocoa, hugs, and warmth today. Thank you for being my favourite gift, my boyfriend, and for being so endlessly good to me.",
    imageUrl: COMIC_ASSETS.peanutsPartyRoom,
    accentColor: '#C98A1C',
    snoopyNote: 'Merry Christmas, baby. I love you so much.',
  },
  {
    id: 'story_love_6',
    dateLabel: 'What Comes Next',
    title: 'So Many More Holidays Together',
    location: 'Always & forever',
    body: "I don't need anything huge or fancy for our future—I just want more of us. More laughing until our stomachs hurt, more random memories, more Christmases together, and more growing up right next to each other.\n\nI love you more than I could ever put into words. And I can't wait for everything we still get to do together.",
    imageUrl: COMIC_ASSETS.peanutsSunset,
    accentColor: '#2F6B3B',
    snoopyNote: 'Still choosing you every single day.',
  },
];

// Keep backward-compatible aliases
export const STARTER_ENVELOPES = DEFAULT_MAILBOX_LETTERS;
export const STARTER_TYPEWRITER_NOTES = DEFAULT_TYPEWRITER_NOTES;

function mergeById<T extends { id: string }>(saved: T[], defaults: T[]): T[] {
  const existingIds = new Set(saved.map((item) => item.id));
  const additions = defaults.filter((item) => !existingIds.has(item.id));
  return additions.length > 0 ? [...saved, ...additions] : saved;
}

function mergeMailboxLetters(
  saved: MailboxLetterItem[],
  defaults: MailboxLetterItem[]
): MailboxLetterItem[] {
  const defaultMap = new Map(defaults.map((item) => [item.id, item]));
  const enriched = saved.map((item) => {
    const def = defaultMap.get(item.id);
    if (!def) return item;
    if (
      (def.unlockDate && !item.unlockDate) ||
      (def.dayLabel && !item.dayLabel) ||
      (def.sealColor && !item.sealColor)
    ) {
      return {
        ...item,
        unlockDate: item.unlockDate ?? def.unlockDate,
        dayLabel: item.dayLabel ?? def.dayLabel,
        sealColor: item.sealColor ?? def.sealColor,
      };
    }
    return item;
  });
  return mergeById(enriched, defaults);
}

function normalizeWorldData(parsed: Partial<PeanutsWorldData>): PeanutsWorldData {
  return {
    settings: { ...DEFAULT_WORLD_SETTINGS, ...(parsed.settings || {}) },
    doghouseItems:
      Array.isArray(parsed.doghouseItems) && parsed.doghouseItems.length > 0
        ? mergeById(parsed.doghouseItems, DEFAULT_DOGHOUSE_ITEMS)
        : DEFAULT_DOGHOUSE_ITEMS,
    picnicItems:
      Array.isArray(parsed.picnicItems) && parsed.picnicItems.length > 0
        ? mergeById(parsed.picnicItems, DEFAULT_PICNIC_ITEMS)
        : DEFAULT_PICNIC_ITEMS,
    mailboxLetters: Array.isArray(parsed.mailboxLetters)
      ? mergeMailboxLetters(parsed.mailboxLetters, DEFAULT_MAILBOX_LETTERS)
      : DEFAULT_MAILBOX_LETTERS,
    typewriterNotes: Array.isArray(parsed.typewriterNotes)
      ? mergeById(parsed.typewriterNotes, DEFAULT_TYPEWRITER_NOTES)
      : DEFAULT_TYPEWRITER_NOTES,
    storyEvents: (() => {
      if (!Array.isArray(parsed.storyEvents) || parsed.storyEvents.length === 0) {
        return DEFAULT_STORY_EVENTS;
      }
      const oldDefaultIds = new Set(['story_1', 'story_2', 'story_3', 'story_4', 'story_5', 'story_6']);
      const oldPoeticIds = new Set([
        'story_poetic_1',
        'story_poetic_2',
        'story_poetic_3',
        'story_poetic_4',
        'story_poetic_5',
        'story_poetic_6',
      ]);
      const isOnlyOldDefaults =
        parsed.storyEvents.length === 6 &&
        (parsed.storyEvents.every((item) => oldDefaultIds.has(item.id)) ||
          parsed.storyEvents.every((item) => oldPoeticIds.has(item.id)));
      return isOnlyOldDefaults ? DEFAULT_STORY_EVENTS : parsed.storyEvents;
    })(),
    hiddenStarterPanelIds: Array.isArray(parsed.hiddenStarterPanelIds)
      ? parsed.hiddenStarterPanelIds
      : [],
  };
}

export function getDefaultWorldData(): PeanutsWorldData {
  return {
    settings: DEFAULT_WORLD_SETTINGS,
    doghouseItems: DEFAULT_DOGHOUSE_ITEMS,
    picnicItems: DEFAULT_PICNIC_ITEMS,
    mailboxLetters: DEFAULT_MAILBOX_LETTERS,
    typewriterNotes: DEFAULT_TYPEWRITER_NOTES,
    storyEvents: DEFAULT_STORY_EVENTS,
    hiddenStarterPanelIds: [],
  };
}

export function loadWorldData(bookId: string): PeanutsWorldData {
  try {
    const raw = window.localStorage.getItem(`figo_christmas_v1_${bookId}`);
    if (raw) {
      return normalizeWorldData(JSON.parse(raw) as Partial<PeanutsWorldData>);
    }
  } catch {
    // ignore storage errors
  }
  return getDefaultWorldData();
}

export async function loadWorldDataBackup(bookId: string): Promise<PeanutsWorldData | null> {
  try {
    const raw = window.localStorage.getItem(`figo_christmas_v1_${bookId}`);
    if (raw) {
      return normalizeWorldData(JSON.parse(raw) as Partial<PeanutsWorldData>);
    }
  } catch {
    // fallback to IndexedDB
  }
  const backup = await loadLocalWorldBackup<Partial<PeanutsWorldData>>(bookId);
  if (!backup) return null;
  const normalized = normalizeWorldData(backup);
  try {
    window.localStorage.setItem(`figo_christmas_v1_${bookId}`, JSON.stringify(normalized));
  } catch {
    // ignore
  }
  return normalized;
}

export function saveWorldData(bookId: string, data: PeanutsWorldData): void {
  try {
    window.localStorage.setItem(`figo_christmas_v1_${bookId}`, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
  void saveLocalWorldBackup(bookId, data);
}
