/**
 * The card sets — what a league's pool is drawn from. Two today:
 *
 *  - VANILLA, the base set: the Arcmage snapshot with our texts plus our
 *    own spell (Resurrection) — every card of `SIEGE_CARDS`
 *    that names no other set, including the cards the siege cannot play
 *    (the tokens). Those stay in the set but out of the pool: the
 *    ingest's curation (`services/card-sets.ts`) keeps them out of the
 *    cards table.
 *  - POWER SCALE, an EXPANSION (`base`): the second colour and what
 *    pays for it — the five Legendary Conquerors and our sixteen own
 *    artifacts, the gem chests among them — the three time spells
 *    (Faction Recall, Fast Walk, Time Wheel), our two cards under
 *    the curve, the Mire Manticore and the Burning Arrow, the five
 *    hate spells, eleven cards on Vanilla's mechanics and five that
 *    help a slow artifact (own-cards.ts, `set`). An
 *    expansion is never played alone: its pool is its own cards WITH its
 *    base set's (`poolSetsOf`).
 *
 * Every set has a SYMBOL, printed on its cards with its name
 * (apps/server/card-game.ts, docs/feat/card-print.md).
 *
 * A card is in exactly one set. A new set is a new entry here
 * (docs/feat/card-sets.md).
 */
import { SIEGE_CARDS } from './card-texts.js';
import { BASE_SET, OWN_CARDS } from './own-cards.js';
import type { ArcmageSnapshotCard } from './arcmage-cards.js';

export interface CardSet {
  /** Slug — `cards.set_code`, a league's `cardPool.setCode`. */
  code: string;
  name: string;
  /** The set's symbol — SVG path data in a 24 × 24 box, one colour. */
  icon: string;
  /** An EXPANSION names the set it is played with — a league that picks
   *  it drafts from both. */
  base?: string;
}

/** Vanilla's symbol: a tower of the wall. */
export const VANILLA: CardSet = {
  code: BASE_SET,
  name: 'Vanilla',
  icon: 'M5 22 V10 H3 V3 H7 V6 H10 V3 H14 V6 H17 V3 H21 V10 H19 V22 H14 V16 A2 2 0 0 0 10 16 V22 Z',
};
/** Power Scale's symbol: a pair of scales. */
export const POWER_SCALE: CardSet = {
  code: 'power-scale',
  name: 'Power Scale',
  icon: 'M11 2 H13 V5 H21 V7 H13 V19 H17 V21 H7 V19 H11 V7 H3 V5 H11 Z M1.5 14 L5 7 L8.5 14 A3.5 2.5 0 0 1 1.5 14 Z M15.5 14 L19 7 L22.5 14 A3.5 2.5 0 0 1 15.5 14 Z',
  base: VANILLA.code,
};

export const CARD_SETS: CardSet[] = [VANILLA, POWER_SCALE];

/** The set an own card names — every other card is Vanilla's. */
const SET_OF = new Map(OWN_CARDS.filter((c) => c.set).map((c) => [c.guid, c.set!]));

/** The code of the set a card belongs to. */
export const setOfCard = (guid: string): string => SET_OF.get(guid) ?? VANILLA.code;

/** The set a card belongs to. */
export const cardSetOf = (guid: string): CardSet => CARD_SETS.find((set) => set.code === setOfCard(guid)) ?? VANILLA;

/** Every card of a set — its OWN cards; empty for an unknown code. */
export function cardsOfSet(code: string): ArcmageSnapshotCard[] {
  if (!CARD_SETS.some((set) => set.code === code)) return [];
  return SIEGE_CARDS.filter((card) => setOfCard(card.guid) === code);
}

/** The sets a league that picks `code` drafts from: the set itself, then
 *  the set it expands (and that one's) — empty for an unknown code. */
export function poolSetsOf(code: string): string[] {
  const chain: string[] = [];
  let set = CARD_SETS.find((s) => s.code === code);
  while (set && !chain.includes(set.code)) {
    chain.push(set.code);
    set = CARD_SETS.find((s) => s.code === set!.base);
  }
  return chain;
}
