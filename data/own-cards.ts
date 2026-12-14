/**
 * Our OWN cards — cards that are not in the Arcmage snapshot: own id, own
 * artwork, own text (the card script — docs/feat/card-script.md). Hand-
 * maintained; `SIEGE_CARDS` (card-texts.ts) appends them to the set.
 * A card's `ruleText` here IS its text — there is no `CARD_TEXTS` entry.
 *
 * Adding one: a fresh guid, the artwork as `card-assets/art/<guid>.webp`
 * (800px wide; the original beside the others in `card-assets/originals`),
 * then `pnpm --filter @mp/server card:render` — the face is printed into
 * its set's folder (`printPaths`) — every card is in the
 * Vanilla set (card-sets.ts).
 * The credit lines are printed as given — an own artwork carries no
 * Arcmage licence.
 */
import type { Rarity } from '../rules/index.js';
import type { ArcmageSnapshotCard } from './arcmage-cards.js';

/** An own card names its rarity — Arcmage cards derive theirs from the
 *  cost curve (services/card-sets.ts), which says nothing about a free card. */
export type OwnCard = ArcmageSnapshotCard & {
  rarity: Rarity;
  /** The card set it belongs to (card-sets.ts) — Vanilla when it names none. */
  set?: string;
};

/** The set of a card that names none — the base set (card-sets.ts). */
export const BASE_SET = 'vanilla';

/** Where a card's printed face lies in the image store: a folder per set
 *  (`print/<set>/<guid>.webp`, the tile `.s.webp`) — `card:render` files
 *  the prints the same way (docs/feat/card-print.md). */
export const printPaths = (guid: string, set: string = BASE_SET): { imageSmall: string; imageNormal: string } => ({
  imageSmall: `print/${set}/${guid}.s.webp`,
  imageNormal: `print/${set}/${guid}.webp`,
});

/** An own card is written without its print paths — `withPrint` adds them
 *  from its set. */
const NO_PRINT = { imageSmall: '', imageNormal: '' };
const withPrint = (card: OwnCard): OwnCard => ({ ...card, ...printPaths(card.guid, card.set) });

/** The gem chests — one artifact per faction, each a steady mana of its
 *  colour: used once a day, every day, it adds 1 to the day's pool. They
 *  are FREE, and an attacker's bonus — artifacts stand on the attacker's
 *  board, the defender plays none. */
const gemChest = (guid: string, name: string, mana: string, flavorText: string): OwnCard =>
  artifact(guid, name, 0, 'rare', `Use: Gain 1 ${mana} mana today.`, flavorText);

/** An artifact of our own — Neutral, no body, its one ability as the text.
 *  The relics of the POWER SCALE set (card-sets.ts): the eight that give
 *  mana, and the eight dear ones (four to six mana). */
const artifact = (guid: string, name: string, cost: number, rarity: Rarity, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-scale',
  faction: 'none',
  type: 'Artifact',
  typeLine: 'Artifact',
  subType: '',
  subTypes: [],
  cost,
  rarity,
  loyalty: 0,
  attack: null,
  defense: null,
  ruleText,
  flavorText,
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: `art/${guid}.webp`,
});

/** A House of Nobles event of our own — rare, its lines as the text.
 *  The three time spells: the POWER SCALE set (card-sets.ts). */
const nobleSpell = (guid: string, name: string, cost: number, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-scale',
  faction: 'houseOfNobles',
  type: 'Event',
  typeLine: 'Event',
  subType: 'Event',
  subTypes: [],
  cost,
  rarity: 'rare',
  loyalty: 1,
  attack: null,
  defense: null,
  ruleText,
  flavorText,
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: `art/${guid}.webp`,
});

/** A HATE spell — the POWER SCALE set: three mana, uncommon, an
 *  unconditional destroy that reads ONE faction (card-script.md). */
const hateSpell = (guid: string, name: string, faction: string, hated: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-scale',
  faction,
  type: 'Spell',
  typeLine: 'Spell',
  subType: 'Magic',
  subTypes: [],
  cost: 3,
  rarity: 'uncommon',
  loyalty: 1,
  attack: null,
  defense: null,
  ruleText: `Destroy target ${hated} creature.`,
  flavorText,
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: `art/${guid}.webp`,
});

/** A LEGENDARY CONQUEROR — the POWER_SCALE set: a rare creature of two colours: its text opens
 *  with a PACT (card-script.md), the faction that must pay one mana of its
 *  cost beside its own. */
const conqueror = (
  guid: string,
  name: string,
  faction: string,
  attack: number,
  defense: number,
  ruleText: string,
  flavorText: string,
): OwnCard => ({
  guid,
  name,
  faction,
  type: 'Creature',
  set: 'power-scale',
  typeLine: 'Creature — Conqueror',
  subType: 'Conqueror',
  subTypes: ['Conqueror'],
  cost: 5,
  rarity: 'rare',
  loyalty: 1,
  attack: String(attack),
  defense: String(defense),
  ruleText,
  flavorText,
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: `art/${guid}.webp`,
});

const OWN_CARD_LIST: OwnCard[] = [
  {
    guid: '6eecf39b-86b7-4312-a61b-b84f731cd25a',
    name: 'Black Tulip',
    set: 'power-scale',
    faction: 'none',
    type: 'Artifact',
    typeLine: 'Artifact',
    subType: '',
    subTypes: [],
    cost: 0,
    rarity: 'rare',
    loyalty: 0,
    attack: null,
    defense: null,
    ruleText: 'Sacrifice: Gain 3 mana of any faction today.',
    flavorText: 'It blooms for one dusk, and every banner wants it.',
    artist: '',
    artworkLicensor: '',
  ...NO_PRINT,
    imageArt: 'art/6eecf39b-86b7-4312-a61b-b84f731cd25a.webp',
  },
  gemChest('a4aed195-d91c-40b9-93c0-6926539f82fd', 'Ruby Chest', 'Red Banner', 'Raiders count their wealth in red.'),
  gemChest('6c15341e-5a2e-4f8c-9ab3-cb465d3d322c', 'Sapphire Chest', 'House of Nobles', 'A noble house is only as old as its vault.'),
  gemChest('b901ad5e-8e26-430b-b644-d2f95a805ebe', 'Emerald Chest', 'Gaian', 'The forest keeps what it is given, and gives it back green.'),
  gemChest('bb1d1e9f-0d44-4ef8-8b6c-716a84ea8897', 'Pearl Chest', 'Empire', 'One pearl for every legion paid on time.'),
  gemChest('551af1a7-d89b-491b-8dad-0005ba3d2698', 'Jet Chest', 'Dark Legion', 'Polished by hands that no longer tire.'),
  // the rings — mana rocks any faction can play. The Luna Ring gives two a
  // day, but only artifacts take its mana: it is an engine for an artifact
  // hand and nothing in any other. The Faction Signet gives one of ANY
  // colour a day — a chest that fits every card, so it costs a mana more.
  artifact('267be050-5034-4240-a257-174fc509f5b1', 'Luna Ring', 1, 'uncommon', 'Use: Gain 2 artifact mana today.', 'Moonlight buys nothing a soldier wants.'),
  artifact('798c326f-a14d-48ef-acb6-08fd5535e08a', 'Faction Signet', 2, 'rare', 'Use: Gain 1 mana of any faction today.', 'Pressed in wax, it speaks for every banner.'),
  // the first creature of our own — a Gaian flyer a mana under the curve
  // (the Majestic Griffin is a 4/4 flyer for 5): the body is the whole
  // card, so it carries the keyword and nothing else. Flying means a
  // freeze cannot hold it; with 3 defence a 3-damage spell still kills it.
  {
    guid: '02db7dfc-f471-4dde-83b6-45b4cc1cf7da',
    name: 'Mire Manticore',
    set: 'power-scale',
    faction: 'gaian',
    type: 'Creature',
    typeLine: 'Creature — Manticore',
    subType: 'Manticore',
    subTypes: ['Manticore'],
    cost: 4,
    rarity: 'rare',
    loyalty: 1,
    attack: '4',
    defense: '3',
    ruleText: 'Flying.',
    flavorText: 'The marsh grew wings before it grew a conscience.',
    artist: '',
    artworkLicensor: '',
  ...NO_PRINT,
    imageArt: 'art/02db7dfc-f471-4dde-83b6-45b4cc1cf7da.webp',
  },
  // the first SPELL of our own — a Red Banner arrow with a line for each
  // role (the siege has one of the two to hit, never both): the defender
  // shoots a creature, the attacker the castle. One mana, one damage.
  {
    guid: 'da068ea6-c8d8-41b6-a0dc-e86350bfa7fe',
    name: 'Burning Arrow',
    set: 'power-scale',
    faction: 'redBanner',
    type: 'Event',
    typeLine: 'Event',
    subType: 'Event',
    subTypes: [],
    cost: 1,
    rarity: 'common',
    loyalty: 1,
    attack: null,
    defense: null,
    ruleText: 'Deal 1 damage to target creature.\nDeal 1 damage to the enemy castle.',
    flavorText: 'It does not ask what it lands on.',
    artist: '',
    artworkLicensor: '',
  ...NO_PRINT,
    imageArt: 'art/da068ea6-c8d8-41b6-a0dc-e86350bfa7fe.webp',
  },
  // the three TIME spells — House of Nobles, rare, one, two and three mana:
  // what the oldest card game's cheapest power did, in the siege's terms.
  // Faction Recall is card advantage where there is no deck — three cards
  // of the sideboard join the hand, which grows past its seven (the free
  // exchange only swaps one for one); Fast Walk a turn the opponent does
  // not get (the attacker's host hits twice; the defender's castle is not
  // hit at all); the Time Wheel trades the whole hand for the whole
  // sideboard — a new hand, and more cards when the old one was spent.
  // All of it for the week only (card-script.md).
  nobleSpell('568b9b1c-5836-4016-9d1f-dc1002e853b0', 'Faction Recall', 1, 'Put three cards from your sideboard into your hand.', 'The House keeps more in reserve than it ever shows.'),
  nobleSpell('ae736b3a-1a1f-4c57-b14b-5fa98277df04', 'Fast Walk', 2, 'Your host hits the castle now.\nYour castle takes no damage today.', 'A noble is never late. The hour waits.'),
  nobleSpell('384d8a93-f1f0-4abe-bede-409eaf751cd4', 'Time Wheel', 3, 'Exchange your hand with your sideboard.', 'It takes many hands to turn back a single day.'),
  // the five LEGENDARY CONQUERORS — one per faction, five mana each and a
  // body well past the curve, at a price: a PACT with another faction. One
  // mana of the cost must be the pact's colour, and a city gives only its
  // own — so a conqueror is cast with a gem chest, the Faction Signet, the
  // Black Tulip or a spell's wild mana beside the city. The pacts run in a
  // ring (Red Banner → Dark Legion → Gaian → House of Nobles → Empire →
  // Red Banner): every colour is asked for once.
  conqueror('69b44228-b4ee-4620-a4e5-321d3beb6a9f', 'Legendary Conqueror, Red', 'redBanner', 5, 1, 'Pact: Dark Legion.\nDouble strike.', 'He lands with the storm and leaves with the harbour.'),
  conqueror('6a81eb0b-d93d-4cf5-9993-9560b02073cc', 'Legendary Conqueror, Shadow', 'darkLegion', 5, 3, 'Pact: Gaian.\nDeadly.\nFallen: Put two 2/1 Skeleton tokens onto your board.', 'His court is buried under him. It still answers.'),
  conqueror('f78737f4-d7d4-42ef-a79e-f8a042c80cc6', 'Legendary Conqueror, Beast', 'gaian', 5, 5, 'Pact: House of Nobles.\nOverrun, sanctuary.', 'The forest does not march. It arrives.'),
  conqueror('8e912442-d3ab-4bbf-9200-20b4c08dd094', 'Legendary Conqueror, Blue', 'houseOfNobles', 3, 4, 'Pact: Empire.\nRanged.\nArrival: Put two 2/2 Merfolk tokens onto your board.', 'Every tide is a levy, and she has never been refused.'),
  conqueror('cb1ccb46-b9c7-4719-99c0-62680ad86615', 'Legendary Conqueror, White', 'empire', 4, 4, 'Pact: Red Banner.\nFirst strike.\nArrival: Put two 1/1 Soldier tokens onto your board.', 'Where her standard is planted, the line has already held.'),
  // the five HATE spells — one per faction, three mana: the set's only
  // unconditional destroy under five (Inferno), for ONE faction's
  // creatures. Each faction hates one of the two it has no pact with, so
  // every faction is hated once (Red Banner → Gaian → Empire → Dark Legion
  // → House of Nobles → Red Banner). Dead against four opponents of five:
  // cards for the sideboard, brought in for the week that asks for them.
  hateSpell('b0f12d18-9333-417f-9a48-ba5fb91ac421', 'Wildfire', 'redBanner', 'Gaian', 'The forest took a thousand years. The fire has the afternoon.'),
  hateSpell('ae63b6a2-3337-4b77-b25c-3897024c421c', 'Axe and Mortar', 'gaian', 'Empire', 'Every wall is a tree that has not finished growing through it.'),
  hateSpell('fdf76fad-252b-4312-a301-ab5628c6516e', 'Light of Day', 'empire', 'Dark Legion', 'The Legion marches at night for a reason.'),
  hateSpell('82be25a6-88c0-4724-863f-41af097f20fe', 'Unpaid Debt', 'darkLegion', 'House of Nobles', 'A noble house forgets what it owes. The dead keep the ledger.'),
  hateSpell('883d283d-4fbb-4c1a-b22e-632ff98882f8', 'Quenching Tide', 'houseOfNobles', 'Red Banner', 'The raiders came by sea. The sea came after them.'),
  // the eight DEAR artifacts — four to six mana, so from the city alone
  // they land on Saturday or Sunday: they pay when they land early, with
  // the Luna Ring's artifact mana or a chest. Each does one thing every
  // day (`Use:`) or one thing once (`Sacrifice:`), and none can be answered
  // on the board — only neutralised as it is cast.
  artifact('b386600d-bba0-4249-bc12-97cff929e0b7', 'Brass Hive', 5, 'rare', 'Use: Put a 1/1 Wasp token onto your board.', 'Nobody wound it. Nobody has found the key to stop it.'),
  artifact('85692a46-198f-4cb8-be63-7be47629274e', 'Storm Standard', 4, 'uncommon', 'Use: Your host gains flying today.', 'Follow it, and the ground is somebody else\'s problem.'),
  artifact('36831aef-54ca-44da-b20f-ecdd937160f1', 'Gauntlet of the Host', 5, 'rare', 'Use: Your host gets +1/+1 today.', 'One fist. Every arm behind it.'),
  artifact('8334ab6a-bade-41a1-b9e6-915e1f60f930', 'Great Bombard', 5, 'rare', 'Use: Deal 2 damage to the enemy castle.', 'It speaks once a day. The wall has learnt to listen.'),
  artifact('bbfd2f84-bc88-48ee-89a1-0896415568d3', 'Hourglass Vault', 5, 'rare', 'Sacrifice: Your host hits the castle now.', 'Break the glass, and the hour is yours twice.'),
  artifact('0482174f-6bbd-44e8-a262-509e2d21c949', "Scholar's Tome", 4, 'uncommon', 'Use: Put one card from your sideboard into your hand.', 'A page a day, and never the same page.'),
  artifact('ea4e4812-f7c9-4e35-b1eb-9001f1a09bbd', 'Frost Orb', 4, 'uncommon', "Use: Your opponent's spells cost 1 more today.", 'Words come slower in the cold.'),
  artifact('f2ee5fa8-fca5-4637-a9c5-78d0c583584a', 'Bronze Colossus', 6, 'rare', 'Sacrifice: Put a 6/6 Colossus token onto your board.', 'It was cast lying down. It has stood up.'),
  // RESURRECTION — a Dark Legion spell for one mana: a fallen creature of
  // the attacker's (the one they point at — a skull on the board) stands
  // on the board again — unpaid, healed, with its
  // counters; it does not arrive a second time. The Lich and Krugur only
  // take theirs back to HAND, to be paid again: this is the whole body
  // for a mana, and the reason to kill the dearest creature last.
  {
    guid: 'e1b16d4e-b6b7-466e-a4af-9a62eb42909f',
    name: 'Resurrection',
    faction: 'darkLegion',
    type: 'Spell',
    typeLine: 'Spell',
    subType: 'Magic',
    subTypes: [],
    cost: 1,
    rarity: 'uncommon',
    loyalty: 1,
    attack: null,
    defense: null,
    ruleText: 'Return target fallen creature to the board.',
    flavorText: 'The Legion does not bury its dead. It files them.',
    artist: '',
    artworkLicensor: '',
  ...NO_PRINT,
    imageArt: 'art/e1b16d4e-b6b7-466e-a4af-9a62eb42909f.webp',
  },
];

/** Our own cards, each with the print of its set. */
export const OWN_CARDS: OwnCard[] = OWN_CARD_LIST.map(withPrint);

/**
 * The GENERAL token card — the card behind every token whose kind has no
 * card of its own (`TOKEN_CARDS`, card-texts.ts): an Imp, a Naga, a
 * Falcon. It belongs to no faction and prints no body — the token's stats
 * are the board's to tell. In the set and printed, never in the pool.
 */
export const TOKEN_CARD: OwnCard = withPrint({
  guid: '143a0e89-58db-4945-8302-cbe155fe4dc1',
  name: 'Reinforcements',
  faction: 'none',
  type: 'Creature',
  typeLine: 'Creature',
  subType: 'Token',
  subTypes: [],
  cost: null,
  rarity: 'common',
  loyalty: 0,
  attack: null,
  defense: null,
  ruleText: '',
  flavorText: 'Nobody asked their names. They came anyway.',
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: 'art/143a0e89-58db-4945-8302-cbe155fe4dc1.webp',
});

const OWN_BY_GUID = new Map([...OWN_CARDS, TOKEN_CARD].map((card) => [card.guid, card]));

/** Is this one of our own cards (not an Arcmage one)? */
export const isOwnCard = (guid: string): boolean => OWN_BY_GUID.has(guid);

/** An own card's rarity (undefined for an Arcmage card — it is derived). */
export const ownCardRarity = (guid: string): Rarity | undefined => OWN_BY_GUID.get(guid)?.rarity;
