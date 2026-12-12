/**
 * Fantasy Fire Siege — the card model and the payment rule.
 *
 * Card model: Arcmage (https://arcmage.org), CC BY-SA 4.0 — names, artwork
 * and stats; the rules are our own (docs/feat/card-script.md). Factions
 * instead of colours, resource cost instead of mana value.
 *
 * PURE TypeScript. No platform imports (no RN, no node builtins) so this
 * package can be used by the app (the truthful Cast highlight) AND the
 * server (the authoritative siege). Keep it that way.
 */

/** The five Arcmage factions plus 'none' for factionless cards. */
export type Faction =
  | 'gaian'
  | 'darkLegion'
  | 'redBanner'
  | 'houseOfNobles'
  | 'empire'
  | 'none';

export const FACTIONS: Faction[] = [
  'gaian',
  'darkLegion',
  'redBanner',
  'houseOfNobles',
  'empire',
];

export type Rarity = 'common' | 'uncommon' | 'rare';

export interface ScoredCard {
  id: string;
  /** Card name — for logs and messages. */
  name?: string;
  /** Resource cost (Arcmage `cost`). Cities are never cast — they read 0. */
  cost: number;
  factions: Faction[];
  types: string[]; // e.g. ['Creature'] | ['City'] | ['Spell'] | ['Enchantment']
  /** Sub-type tags split from the Arcmage sub-type line — creature kinds
   *  ("Soldier", "Orc", …) a card text may name. */
  subTypes: string[];
  rarity: Rarity;
}

// ── payment ──────────────────────────────────────────────────────────────────

/** Total resources in a pool. */
export function resourceTotalOf(pool: Map<Faction, number>): number {
  let total = 0;
  for (const n of pool.values()) total += n;
  return total;
}

/**
 * Play-set payment — the loyalty rule (Arcmage §6), simplified: playing a
 * set costs each card's printed `cost`; one resource of the payment must
 * come from the card's own faction (cost ≥ 1), the rest from anywhere —
 * a factionless card pays all of it generically. WILD mana (the pool's
 * 'none' entry — "mana of any faction") stands in for any faction's
 * loyalty unit. Feasibility is exact:
 * Σ cost ≤ the pool, and the loyalty units must fit their factions
 * (Kuhn's augmenting paths — sets are tiny, ≤ 12 cards).
 *
 * `pool` is MUTATED on success (loyalty deducted per faction, the
 * generic part drained from the largest pools first, wild mana last),
 * untouched on
 * failure. The siege pays one card at a time (`siegePay`).
 */
export function payCards(cards: ScoredCard[], pool: Map<Faction, number>): boolean {
  const costTotal = cards.reduce((sum, c) => sum + c.cost, 0);
  if (costTotal > resourceTotalOf(pool)) return false;
  const payers = cards.filter((c) => c.cost >= 1);
  const n = payers.length;
  const capacity = (f: Faction): number => pool.get(f) ?? 0;
  // the loyalty unit: a card pays 1 of its own factions; a FACTIONLESS
  // card pays generically (any funded faction). A factioned card whose
  // faction is drained has an empty adjacency — it cannot be paid. Wild
  // mana pays any card's loyalty; it is tried last, so colours go first.
  const wild: Faction[] = capacity('none') > 0 ? ['none'] : [];
  const adjacency = payers.map((c) => {
    const own = c.factions.filter((f) => f !== 'none');
    const funded = (own.length === 0 ? FACTIONS : own).filter((f) => capacity(f) > 0);
    return [...funded, ...wild];
  });

  const load = new Map<Faction, number>(); // matched cards per faction
  const matchOf: (Faction | null)[] = new Array(n).fill(null);

  // try to move one card off `faction` to another faction (augmenting path)
  const reroute = (faction: Faction, seen: Set<Faction>): boolean => {
    for (let j = 0; j < n; j++) {
      if (matchOf[j] !== faction) continue;
      matchOf[j] = null;
      load.set(faction, (load.get(faction) ?? 0) - 1);
      if (assign(j, seen)) return true;
      matchOf[j] = faction;
      load.set(faction, (load.get(faction) ?? 0) + 1);
    }
    return false;
  };

  // place card i on a faction with free capacity, rerouting if needed.
  // Invariant: matchOf[i] is null on every call.
  function assign(i: number, seen: Set<Faction>): boolean {
    for (const f of adjacency[i]!) {
      if (seen.has(f)) continue;
      seen.add(f);
      if ((load.get(f) ?? 0) < capacity(f) || reroute(f, seen)) {
        matchOf[i] = f;
        load.set(f, (load.get(f) ?? 0) + 1);
        return true;
      }
    }
    return false;
  }

  // most-constrained cards first (single-faction cards commit early)
  const order = [...payers.keys()].sort(
    (a, b) => adjacency[a]!.length - adjacency[b]!.length,
  );
  for (const i of order) {
    if (!assign(i, new Set())) return false;
  }
  // the loyalty part is paid — deduct it per faction
  for (const [faction, count] of load) {
    if (count > 0) pool.set(faction, (pool.get(faction) ?? 0) - count);
  }
  // the generic part (cost − 1 per card) drains the largest pools first,
  // and wild mana only when the colours are spent
  let generic = costTotal - n;
  while (generic > 0) {
    let bestFaction: Faction | null = null;
    let bestLeft = 0;
    for (const f of FACTIONS) {
      const left = pool.get(f) ?? 0;
      if (left > bestLeft) {
        bestLeft = left;
        bestFaction = f;
      }
    }
    if (!bestFaction && capacity('none') > 0) {
      bestFaction = 'none';
      bestLeft = capacity('none');
    }
    if (!bestFaction || bestLeft === 0) return false; // cannot happen (checked above)
    const use = Math.min(bestLeft, generic);
    pool.set(bestFaction, bestLeft - use);
    generic -= use;
  }
  return true;
}

/** Read-only check: could this play set be paid from the pool? */
export function fundCards(cards: ScoredCard[], source: Map<Faction, number>): boolean {
  return payCards(cards, new Map(source));
}
