/**
 * Our OWN cards — cards that are not in the Arcmage snapshot: own id, own
 * artwork, own text (the card script — docs/feat/card-script.md). Hand-
 * maintained; `SIEGE_CARDS` (card-texts.ts) appends them to the set.
 * A card's `ruleText` here IS its text — there is no `CARD_TEXTS` entry.
 *
 * Adding one: a fresh guid, the artwork as `card-assets/art/<guid>.webp`
 * (800px wide; the original beside the others in `card-assets/originals`),
 * then `pnpm --filter @mp/server card:render` — every card is in the
 * Vanilla set (card-sets.ts).
 * The credit lines are printed as given — an own artwork carries no
 * Arcmage licence.
 */
import type { Rarity } from '../rules/index.js';
import type { ArcmageSnapshotCard } from './arcmage-cards.js';

/** An own card names its rarity — Arcmage cards derive theirs from the
 *  cost curve (services/card-sets.ts), which says nothing about a free card. */
export type OwnCard = ArcmageSnapshotCard & { rarity: Rarity };

/** The gem chests — one artifact per faction, each a steady mana of its
 *  colour: used once a day, every day, it adds 1 to the day's pool. They
 *  are FREE, and an attacker's bonus — artifacts stand on the attacker's
 *  board, the defender plays none. */
const gemChest = (guid: string, name: string, mana: string, flavorText: string): OwnCard =>
  artifact(guid, name, 0, 'rare', `Use: Gain 1 ${mana} mana today.`, flavorText);

/** An artifact of our own — Neutral, no body, its one ability as the text. */
const artifact = (guid: string, name: string, cost: number, rarity: Rarity, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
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
  imageSmall: `print/${guid}.s.webp`,
  imageNormal: `print/${guid}.webp`,
  imageArt: `art/${guid}.webp`,
});

/** A House of Nobles event of our own — rare, its lines as the text. */
const nobleSpell = (guid: string, name: string, cost: number, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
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
  imageSmall: `print/${guid}.s.webp`,
  imageNormal: `print/${guid}.webp`,
  imageArt: `art/${guid}.webp`,
});

export const OWN_CARDS: OwnCard[] = [
  {
    guid: '6eecf39b-86b7-4312-a61b-b84f731cd25a',
    name: 'Black Tulip',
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
      imageSmall: 'print/6eecf39b-86b7-4312-a61b-b84f731cd25a.s.webp',
    imageNormal: 'print/6eecf39b-86b7-4312-a61b-b84f731cd25a.webp',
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
    imageSmall: 'print/02db7dfc-f471-4dde-83b6-45b4cc1cf7da.s.webp',
    imageNormal: 'print/02db7dfc-f471-4dde-83b6-45b4cc1cf7da.webp',
    imageArt: 'art/02db7dfc-f471-4dde-83b6-45b4cc1cf7da.webp',
  },
  // the first SPELL of our own — a Red Banner arrow with a line for each
  // role (the siege has one of the two to hit, never both): the defender
  // shoots a creature, the attacker the castle. One mana, one damage.
  {
    guid: 'da068ea6-c8d8-41b6-a0dc-e86350bfa7fe',
    name: 'Burning Arrow',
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
    imageSmall: 'print/da068ea6-c8d8-41b6-a0dc-e86350bfa7fe.s.webp',
    imageNormal: 'print/da068ea6-c8d8-41b6-a0dc-e86350bfa7fe.webp',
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
];

/**
 * The GENERAL token card — the card behind every token whose kind has no
 * card of its own (`TOKEN_CARDS`, card-texts.ts): an Imp, a Naga, a
 * Falcon. It belongs to no faction and prints no body — the token's stats
 * are the board's to tell. In the set and printed, never in the pool.
 */
export const TOKEN_CARD: OwnCard = {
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
  imageSmall: 'print/143a0e89-58db-4945-8302-cbe155fe4dc1.s.webp',
  imageNormal: 'print/143a0e89-58db-4945-8302-cbe155fe4dc1.webp',
  imageArt: 'art/143a0e89-58db-4945-8302-cbe155fe4dc1.webp',
};

const OWN_BY_GUID = new Map([...OWN_CARDS, TOKEN_CARD].map((card) => [card.guid, card]));

/** Is this one of our own cards (not an Arcmage one)? */
export const isOwnCard = (guid: string): boolean => OWN_BY_GUID.has(guid);

/** An own card's rarity (undefined for an Arcmage card — it is derived). */
export const ownCardRarity = (guid: string): Rarity | undefined => OWN_BY_GUID.get(guid)?.rarity;
