/**
 * The card sets — what a league's pool is drawn from. Three today:
 *
 *  - VANILLA, the base set: the Arcmage snapshot with our texts, each card
 *    credited to its artist, plus the general token card — every card of `SIEGE_CARDS`
 *    that names no other set, including the cards the siege cannot play
 *    (the tokens). Those stay in the set but out of the pool: the
 *    ingest's curation (`services/card-sets.ts`) keeps them out of the
 *    cards table.
 *  - POWER CREEP, an EXPANSION (`base`): the second colour and what
 *    pays for it — the five Legendary Conquerors and our sixteen own
 *    relics, the gem chests among them — the three time spells
 *    (Faction Recall, Fast Walk, Time Wheel), our two cards under
 *    the curve, the Mire Manticore and the Burning Arrow, the five
 *    hate spells, eleven cards on Vanilla's mechanics, five that
 *    help a slow relic, two that break an enchantment, two of
 *    Peace, a wipe and two that damage any target,
 *    and Resurrection (own-cards.ts, `set`). An
 *    expansion is never played alone: its pool is its own cards WITH its
 *    base set's (`poolSetsOf`).
 *  - OLIVE, a set that STANDS ALONE (no `base`): ancient Greece, its gods
 *    told by epithet and never named — sixty-six cards of our
 *    own, twelve per faction and a thirteenth Gaian one (two cities each)
 *    and five relics. It seats six players.
 *
 * A card's face prints its set by NAME, beside the faction's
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
  /** An EXPANSION names the set it is played with — a league that picks
   *  it drafts from both. */
  base?: string;
}

/** The base set. */
export const VANILLA: CardSet = {
  code: BASE_SET,
  name: 'Vanilla',
};
/** The expansion of Vanilla — strong cards with a price. */
export const POWER_CREEP: CardSet = {
  code: 'power-creep',
  name: 'Power Creep',
  base: VANILLA.code,
};

/** Ancient Greece — it stands alone. */
export const OLIVE: CardSet = {
  code: 'olive',
  name: 'Olive',
};

export const CARD_SETS: CardSet[] = [VANILLA, POWER_CREEP, OLIVE];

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
