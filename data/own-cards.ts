/**
 * Our OWN cards — cards that are not in the Arcmage snapshot: own id, own
 * artwork, own text (the card script — docs/feat/card-script.md). Hand-
 * maintained; `SIEGE_CARDS` (card-texts.ts) appends them to the set.
 * A card's `ruleText` here IS its text — there is no `CARD_TEXTS` entry.
 *
 * Adding one: a fresh guid, the artwork as `card-assets/art/<guid>.webp`
 * (800px wide; the original beside the others in `card-assets/originals`),
 * then `pnpm --filter @mp/server card:render` — the face is printed into
 * its set's folder (`printPaths`); a card names its set (`set`), Vanilla
 * when it names none (card-sets.ts). A picture that arrives AFTER the
 * face was printed does not stale it: reprint with `card-pipeline render
 * --card <guid>` (docs/feat/card-print.md).
 * The credit lines are printed as given — an own artwork carries no
 * Arcmage licence.
 */
import type { Rarity } from '../rules/index.js';
import type { ArcmageSnapshotCard } from './arcmage-cards.js';

/** An own card names its rarity — Arcmage cards derive theirs from the
 *  cost curve (services/card-sets.ts), which does not price our own. */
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

/** The gem chests — one relic per faction, each a steady mana of its
 *  colour: used once a day, every day, it adds 1 to the day's pool. They
 *  cost 1, and are an attacker's bonus — relics stand on the attacker's
 *  board, the defender plays none. */
const gemChest = (guid: string, name: string, mana: string, flavorText: string): OwnCard =>
  relic(guid, name, 1, 'rare', `Use: Gain 1 ${mana} mana today.`, flavorText);

/** A relic of our own — Neutral, no body, its one ability as the text.
 *  The relics of the POWER CREEP set (card-sets.ts): the eight that give
 *  mana, and the eight dear ones (four to six mana). */
const relic = (guid: string, name: string, cost: number, rarity: Rarity, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-creep',
  faction: 'none',
  type: 'Relic',
  typeLine: 'Relic',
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
 *  The three time spells: the POWER CREEP set (card-sets.ts). */
const nobleSpell = (guid: string, name: string, cost: number, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-creep',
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

/** A Power Creep CREATURE of our own (card-sets.md 0.24) — a sub-type of
 *  two words is two tags ("Spartan Soldier"). */
const scaleCreature = (
  guid: string,
  name: string,
  faction: string,
  subType: string,
  cost: number,
  rarity: Rarity,
  attack: number,
  defense: number,
  ruleText: string,
  flavorText: string,
): OwnCard => ({
  guid,
  name,
  set: 'power-creep',
  faction,
  type: 'Creature',
  typeLine: `Creature — ${subType}`,
  subType,
  subTypes: subType.split(' '),
  cost,
  rarity,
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

/** A Power Creep SPELL of our own (card-sets.md 0.24). */
const scaleSpell = (guid: string, name: string, faction: string, cost: number, rarity: Rarity, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-creep',
  faction,
  type: 'Spell',
  typeLine: 'Spell',
  subType: 'Magic',
  subTypes: [],
  cost,
  rarity,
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

/** A HATE spell — the POWER CREEP set: six mana, uncommon, a
 *  board wipe that reads ONE faction (card-script.md). */
const hateSpell = (guid: string, name: string, faction: string, hated: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'power-creep',
  faction,
  type: 'Spell',
  typeLine: 'Spell',
  subType: 'Magic',
  subTypes: [],
  cost: 6,
  rarity: 'uncommon',
  loyalty: 1,
  attack: null,
  defense: null,
  ruleText: `Destroy all ${hated} creatures.`,
  flavorText,
  artist: '',
  artworkLicensor: '',
  ...NO_PRINT,
  imageArt: `art/${guid}.webp`,
});

/** A LEGENDARY CONQUEROR — the POWER_CREEP set: a rare creature of two colours: its text opens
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
  set: 'power-creep',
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

/** A card of the OLIVE set (card-sets.ts) — the makers above write Power
 *  Creep's; this files their card in Olive. */
const olive = (card: OwnCard): OwnCard => ({ ...card, set: 'olive' });

/** An Olive EVENT — a spell by another name on its type line. */
const oliveEvent = (...args: Parameters<typeof scaleSpell>): OwnCard => ({
  ...olive(scaleSpell(...args)),
  type: 'Event',
  typeLine: 'Event',
  subType: 'Event',
});

/** An Olive LEGENDARY EFFECT — it stays in force for its caster. */
const oliveLegend = (...args: Parameters<typeof scaleSpell>): OwnCard => ({
  ...olive(scaleSpell(...args)),
  typeLine: 'Spell — Legendary Effect',
  subType: 'Legendary Effect',
  subTypes: ['Legendary Effect'],
});

/** An Olive ENCHANTMENT — it stays on its creature. */
const oliveEnchantment = (...args: Parameters<typeof scaleSpell>): OwnCard => ({
  ...olive(scaleSpell(...args)),
  type: 'Enchantment',
  typeLine: 'Enchantment',
  subType: 'Enchantment',
});

/** An Olive EQUIPMENT. */
const oliveEquipment = (...args: Parameters<typeof relic>): OwnCard => ({
  ...olive(relic(...args)),
  typeLine: 'Relic — Equipment',
  subType: 'Equipment',
  subTypes: ['Equipment'],
});

/** An Olive CITY — a wall, no cost, one bonus for its defender. */
const oliveCity = (guid: string, name: string, faction: string, wall: number, ruleText: string, flavorText: string): OwnCard => ({
  guid,
  name,
  set: 'olive',
  faction,
  type: 'City',
  typeLine: 'City',
  subType: 'City',
  subTypes: [],
  cost: null,
  rarity: 'uncommon',
  loyalty: 3,
  attack: null,
  defense: String(wall),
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
    name: 'Swamp Tulip',
    set: 'power-creep',
    faction: 'none',
    type: 'Relic',
    typeLine: 'Relic',
    subType: '',
    subTypes: [],
    cost: 1,
    rarity: 'rare',
    loyalty: 0,
    attack: null,
    defense: null,
    ruleText: 'Sacrifice: Gain 3 mana of the battlefield\'s faction today.',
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
  // the rings — mana rocks any faction can play. The Moonshine Ring gives two a
  // day, but only relics take its mana: it is an engine for a relic
  // hand and nothing in any other. The Faction Signet gives one a day in
  // the BATTLEFIELD's colour — the faction of the city under siege: a
  // chest whose colour the defender's city chooses.
  relic('267be050-5034-4240-a257-174fc509f5b1', 'Moonshine Ring', 1, 'uncommon', 'Use: Gain 2 relic mana today.', 'Moonlight buys nothing a soldier wants.'),
  relic('798c326f-a14d-48ef-acb6-08fd5535e08a', 'Faction Signet', 2, 'rare', 'Use: Gain 1 mana of the battlefield\'s faction today.', 'Pressed in wax, it speaks for every banner.'),
  // the first creature of our own — a Gaian flyer a mana under the curve
  // (the Majestic Griffin is a 4/4 flyer for 5): the body is the whole
  // card, so it carries the keyword and nothing else. Flying means a
  // freeze cannot hold it; with 3 defence a 3-damage spell still kills it.
  {
    guid: '02db7dfc-f471-4dde-83b6-45b4cc1cf7da',
    name: 'Mire Manticore',
    set: 'power-creep',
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
    set: 'power-creep',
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
    ruleText: 'Deal 2 damage to any target.',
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
  nobleSpell('ae736b3a-1a1f-4c57-b14b-5fa98277df04', 'Fast Walk', 2, 'Your host hits the castle now.', 'A noble is never late. The hour waits.'),
  nobleSpell('384d8a93-f1f0-4abe-bede-409eaf751cd4', 'Time Wheel', 3, 'Exchange your hand with your sideboard.', 'It takes many hands to turn back a single day.'),
  // the five LEGENDARY CONQUERORS — one per faction, five mana each and a
  // body well past the curve, at a price: a PACT with another faction. One
  // mana of the cost must be the pact's colour, and a city gives only its
  // own — so a conqueror is cast with its pact's gem chest, or with
  // battlefield mana (the Faction Signet, the Swamp Tulip, a spell's
  // burst) when the city under siege is of its pact's colour. The pacts
  // follow the THEME and close a ring, so every colour is asked for once:
  // Red with House of Nobles (red/blue — pirates), Blue with Empire,
  // White with Dark Legion (white/black — the shadow empire), Shadow with
  // Gaian, Beast with Red Banner (green/red — beasts).
  conqueror('69b44228-b4ee-4620-a4e5-321d3beb6a9f', 'Legendary Conqueror, Red', 'redBanner', 5, 1, 'Pact: House of Nobles.\nDual attack.', 'He lands with the storm and leaves with the harbour.'),
  conqueror('6a81eb0b-d93d-4cf5-9993-9560b02073cc', 'Legendary Conqueror, Shadow', 'darkLegion', 5, 3, 'Pact: Gaian.\nDeadly.\nFallen: Put two 2/1 Skeleton tokens onto your board.', 'His court is buried under him. It still answers.'),
  conqueror('f78737f4-d7d4-42ef-a79e-f8a042c80cc6', 'Legendary Conqueror, Beast', 'gaian', 5, 5, 'Pact: Red Banner.\nOverrun, sanctuary.', 'The forest does not march. It arrives.'),
  conqueror('8e912442-d3ab-4bbf-9200-20b4c08dd094', 'Legendary Conqueror, Blue', 'houseOfNobles', 3, 4, 'Pact: Empire.\nRanged.\nArrival: Put two 2/2 Merfolk tokens onto your board.', 'Every tide is a levy, and she has never been refused.'),
  conqueror('cb1ccb46-b9c7-4719-99c0-62680ad86615', 'Legendary Conqueror, White', 'empire', 4, 4, 'Pact: Dark Legion.\nFocussed strike.\nArrival: Put two 1/1 Soldier tokens onto your board.', 'Where her standard is planted, the line has already held.'),
  // the five HATE spells — one per faction, six mana: a board wipe for ONE
  // faction's creatures. The city gives five on Sunday, so it wants ramp. Each faction hates one of the two it has no pact with, so
  // every faction is hated once (Red Banner → Gaian → Empire → Dark Legion
  // → House of Nobles → Red Banner). Dead against four opponents of five:
  // cards for the sideboard, brought in for the week that asks for them.
  hateSpell('b0f12d18-9333-417f-9a48-ba5fb91ac421', 'Wildfire', 'redBanner', 'Gaian', 'The forest took a thousand years. The fire has the afternoon.'),
  hateSpell('ae63b6a2-3337-4b77-b25c-3897024c421c', 'Axe and Mortar', 'gaian', 'Empire', 'Every wall is a tree that has not finished growing through it.'),
  hateSpell('fdf76fad-252b-4312-a301-ab5628c6516e', 'Light of Day', 'empire', 'Dark Legion', 'The Legion marches at night for a reason.'),
  hateSpell('82be25a6-88c0-4724-863f-41af097f20fe', 'Unpaid Debt', 'darkLegion', 'House of Nobles', 'A noble house forgets what it owes. The dead keep the ledger.'),
  hateSpell('883d283d-4fbb-4c1a-b22e-632ff98882f8', 'Quenching Tide', 'houseOfNobles', 'Red Banner', 'The raiders came by sea. The sea came after them.'),
  // the eight DEAR relics — four to six mana, so from the city alone
  // they land on Saturday or Sunday: they pay when they land early, with
  // the Moonshine Ring's relic mana or a chest. Each does one thing every
  // day (`Use:`) or one thing once (`Sacrifice:`), and none can be answered
  // on the board — only neutralised as it is cast.
  relic('b386600d-bba0-4249-bc12-97cff929e0b7', 'Brass Hive', 5, 'rare', 'Use: Put a 1/1 Wasp token onto your board.', 'Nobody wound it. Nobody has found the key to stop it.'),
  relic('85692a46-198f-4cb8-be63-7be47629274e', 'Storm Standard', 4, 'uncommon', 'Use: Your host gains flying today.', 'Follow it, and the ground is somebody else\'s problem.'),
  relic('36831aef-54ca-44da-b20f-ecdd937160f1', 'Gauntlet of the Host', 5, 'rare', 'Use: Your host gets +1/+1 today.', 'One fist. Every arm behind it.'),
  relic('8334ab6a-bade-41a1-b9e6-915e1f60f930', 'Great Bombard', 5, 'rare', 'Use: Deal 2 damage to the enemy castle.', 'It speaks once a day. The wall has learnt to listen.'),
  relic('bbfd2f84-bc88-48ee-89a1-0896415568d3', 'Hourglass Vault', 5, 'rare', 'Sacrifice: Your host hits the castle now.', 'Break the glass, and the hour is yours twice.'),
  relic('0482174f-6bbd-44e8-a262-509e2d21c949', "Scholar's Tome", 4, 'uncommon', 'Use: Put one card from your sideboard into your hand.', 'A page a day, and never the same page.'),
  relic('ea4e4812-f7c9-4e35-b1eb-9001f1a09bbd', 'Frost Orb', 4, 'uncommon', "Use: Your opponent's spells cost 1 more today.", 'Words come slower in the cold.'),
  relic('f2ee5fa8-fca5-4637-a9c5-78d0c583584a', 'Bronze Colossus', 6, 'rare', 'Sacrifice: Put a 6/6 Colossus token onto your board.', 'It was cast lying down. It has stood up.'),
  // the ELEVEN of card-sets.md 0.24 — each takes an old Magic card as its
  // model and plays it with ONE mechanic Vanilla already has (Arcmage's,
  // or ours on Arcmage's cards): no new line in the card script. Priced
  // at or above the Vanilla card that does the same.
  // · Earthquake — the sweep that spares flyers, and hits the wall whoever casts it
  scaleSpell('58f97c1d-e541-4de4-a33c-33487287d993', 'Groundshaker', 'redBanner', 3, 'uncommon', 'Attackers without flying get -1/-1 today.\nDeal 1 damage to the castle.', 'The wall felt it too. That was the price.'),
  // · Shivan Dragon — BREACH: fire on every dusk it gets through
  scaleCreature('f53c2cc7-9108-4fb6-9109-deb8571c8141', 'Cinder Wyrm', 'redBanner', 'Dragon', 5, 'rare', 4, 4, 'Flying.\nBreach: Deal 1 damage to the enemy castle.', 'It lands on the wall and breathes in.'),
  // · Juzám Djinn — FATIGUE: a body past the curve that loses its first day
  scaleCreature('64d0c59a-52c1-490a-b9c1-18eac2d4ddde', 'Pit Tyrant', 'darkLegion', 'Shadow', 4, 'rare', 5, 4, 'Fatigue.', 'It takes a day to climb out. Nobody has thought of filling the pit.'),
  // · Plague Rats — SWARM, and a FALLEN line that keeps the swarm fed
  scaleCreature('5d14e4ef-88bf-4d9f-bc1b-3e3ae5dce897', 'Gutter Swarm', 'darkLegion', 'Rat', 3, 'uncommon', 1, 2, 'Swarm.\nFallen: Put a 1/1 Rat token onto your board.', 'Kill one. Go on. Count again.'),
  // · Berserk — the FRENZY, with the trample it came with
  scaleSpell('6c6d4a14-7341-4a62-9f7f-23141a670bfc', 'Blood of the Wild', 'gaian', 3, 'uncommon', 'Target creature gets double attack today. It dies at dusk.\nIt gains overrun today.', 'The forest lends its strength. It always collects by nightfall.'),
  // · Regrowth — the RAISE as a spell: a fallen creature back to hand
  scaleSpell('756c5298-96d3-4c40-ba40-52f74b28dda5', 'Second Spring', 'gaian', 2, 'common', 'Return target fallen creature to your hand.', 'Nothing the forest drops is lost. It is only early.'),
  // · Clone — SHIFTING: nobody knows its size until it lands
  scaleCreature('deaec02f-1912-4bf1-8c17-9f4f6cf30689', 'Court Mimic', 'houseOfNobles', 'Merfolk', 3, 'uncommon', 1, 1, 'Shifting, infiltrate.', 'It was announced as four different guests.'),
  // · Lord of Atlantis — the TRIBE's buff, every day it gives up its own hit
  scaleCreature('63a4c79a-e1f9-452a-b7b2-72067d34a109', 'Tide Regent', 'houseOfNobles', 'Merfolk', 3, 'uncommon', 2, 2, 'Use: Your Merfolk get +1/+1 today.', 'She does not fight. The sea does, when she asks.'),
  // · Swords to Plowshares — the unconditional destroy, a mana under
  //   Inferno. It first cost 3 with "Deal 3 damage to the castle." as the
  //   defender's price — but that line hits the castle WHOEVER casts it, so
  //   the attacker held a Battering Ram in the same card (measured 16.2
  //   attacking, card-sets.md 0.25). The line is gone and it costs 4.
  scaleSpell('085fcd43-f68e-4c3d-b5c8-9e708ab71523', 'Ploughshare Verdict', 'empire', 4, 'rare', 'Destroy target creature.', 'The court rules against the invader. There is no appeal.'),
  // · Serra Angel — a flyer that stands guard: BODYGUARD
  scaleCreature('dd636fbf-6c38-40c4-bcdf-3698437846ff', 'Vigil Seraph', 'empire', 'Angel', 5, 'rare', 3, 4, 'Flying, bodyguard.', 'She never looks at the wall. She watches the sky above the host.'),
  // · Runesword — an EQUIPMENT: it stays when its bearer falls
  {
    // four mana since card-sets.md 0.25 (at three it measured with the best
    // Vanilla equipment)
    ...relic('fb8c706c-6bd1-44b8-b8e9-19ed6e2b4948', "Executioner's Sword", 4, 'uncommon', 'Equip: Bearer gets +2/+0.\nBearer has deadly.', 'It has outlived every hand that held it.'),
    typeLine: 'Relic — Equipment',
    subType: 'Equipment',
    subTypes: ['Equipment'],
  },
  // the FIVE that help a slow relic (card-sets.md 0.27) — the dear
  // relics land on Saturday or Sunday off the city alone, and one that
  // pays a little every day then pays once or twice. Three ways to give it
  // more: land it EARLIER (relic mana, a cheaper cast), USE it once more
  // (the rewind), make what it made worth MORE (the Hive's Wasps).
  // · a one-day burst, for relics only: net one mana
  {
    ...scaleSpell('c59a546e-5b69-48e0-9e59-51016fa5679f', 'Foundry Fire', 'redBanner', 2, 'uncommon', 'Gain 3 relic mana today.', 'Everything is cheaper once the forge is hot.'),
    type: 'Event',
    typeLine: 'Event',
    subType: 'Event',
  },
  // · a Moonshine Ring on a body: two a day while it does not attack — and the
  //   defender can kill it
  scaleCreature('abf43ea1-d53c-4364-b2c6-7542f1517c9a', 'Workshop Hand', 'empire', 'Human', 2, 'uncommon', 1, 2, 'Use: Gain 2 relic mana today.', 'He has never seen the front. The front is full of his work.'),
  // · a LEGENDARY EFFECT that is no ramp: every relic a mana cheaper,
  //   all week — it takes the one slot a ramp spell would
  {
    ...scaleSpell('088537b1-7c5c-47a4-baac-ca3831c4ec87', 'Guild Charter', 'houseOfNobles', 2, 'rare', 'Your relics cost 1 less.', 'Signed, sealed, and already paying for itself.'),
    typeLine: 'Spell — Legendary Effect',
    subType: 'Legendary Effect',
    subTypes: ['Legendary Effect'],
  },
  // · the REWIND, once: every relic used today is ready again
  relic('82cff7b3-1bda-42e0-8edc-5d2f68803dfd', 'Winding Key', 2, 'rare', 'Sacrifice: Your relics can be used again today.', 'One more turn. It only ever has one more turn.'),
  // · the Wasps' tribe line — the Brass Hive's tokens hit for two
  scaleCreature('c6a20095-9701-455a-9c75-f81e4b154006', 'Hive Keeper', 'gaian', 'Elf', 3, 'uncommon', 1, 3, 'Use: Your Wasps get +1/+1 today.', 'She does not own the hive. She has an understanding with it.'),
  // the two that BREAK an enchantment (card-sets.md 0.39) — the set's answer
  // to Rope Trap and its kind, and to a boon on an enemy creature
  // · a body that frees one creature of its curses, once
  scaleCreature('871ad28e-22d5-4c83-8f60-52e1ef7e82d8', 'Curse Breaker', 'empire', 'Human', 2, 'uncommon', 1, 2, 'Once: Destroy every enemy enchantment on target creature.', 'She does not argue with the curse. She asks who signed it.'),
  // · the spell, for both roles: curses off mine, boons off theirs
  scaleSpell('b832fca8-9137-4bc1-ba95-7ba3682819e0', 'Cut the Knot', 'redBanner', 1, 'common', 'Destroy every enemy enchantment on target creature.', 'Wiser men had studied it for years.'),
  // PEACE and the WIPE (card-sets.md 0.43) — the defender's
  scaleSpell('2a79a8dd-2569-4ee4-90ee-b89223be87bf', 'The Emperor\'s Peace', 'empire', 2, 'rare', 'Creatures deal no damage to your castle today.', 'It lasts until midnight. He never promised more.'),
  scaleSpell('7d0ee6b6-eaf5-47a8-95c7-16a63fbe316e', 'Hush of the Forest', 'gaian', 4, 'rare', 'Creatures deal no damage to your castle today.\nThe attacker\'s weakest creature dies.', 'The birds stopped first. Then the drums did.'),
  scaleSpell('b1a8862c-dfe1-47e0-b5d9-c53950d5f64f', 'Scorched Earth', 'redBanner', 5, 'rare', 'Deal 3 damage to every creature.\nYour castle gains 2 defence.', 'They burned their own fields, and the army standing in them.'),
  // damage to ANY target — the Gaian one is there to wake a Yeti
  scaleSpell('e844ea6e-1622-450c-a6e0-01a9cf6f9c5d', 'Wasp Sting', 'gaian', 1, 'common', 'Deal 1 damage to any target.', 'A small thing. Ask the Yeti how small.'),
  // · the strongest mana in the game: three for one, at whatever it likes
  scaleSpell('41c9d557-e980-47ba-b2b6-eddad3266f40', 'Thunderbolt', 'redBanner', 1, 'rare', 'Deal 3 damage to any target.', 'You count the seconds to the thunder. There were none.'),
  // RESURRECTION — a Dark Legion spell for one mana: a fallen creature of
  // the attacker's (the one they point at — a skull on the board) stands
  // on the board again — unpaid, healed, with its
  // counters; it does not arrive a second time. The Lich and Krugur only
  // take theirs back to HAND, to be paid again: this is the whole body
  // for a mana, and the reason to kill the dearest creature last.
  {
    guid: 'e1b16d4e-b6b7-466e-a4af-9a62eb42909f',
    name: 'Resurrection',
    set: 'power-creep',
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
  // OLIVE (card-sets.ts) — a set that stands alone: ancient Greece in seventy-nine
  // cards, thirteen per faction (twenty-one Gaian) and six relics, on the mechanics the card
  // script already has. Its GODS are the five rare creatures of the
  // sub-type God, told by what people called them: no card names one.
  // Tuned down once, all but the gods, on the simulator (card-sets.md 0.34).
  // · the EMPIRE is Athens: the walls, the owl, the vote — and the strategist
  oliveCity('7db3a8f8-ee3e-4c09-8300-982df5cab916', 'The Long Walls', 'empire', 6, 'At most 3 creatures hit your castle each day.', 'From the city to the sea, and no gate wider than it has to be.'),
  olive(scaleCreature('cd0497ef-00a0-4bbe-9c30-7b03718954f2', 'The Grey-Eyed Strategist', 'empire', 'God', 5, 'rare', 3, 4, 'Ranged, bodyguard.\nArrival: Your host gets +1/+1 today.', 'She has read the battle already. She is here to see it done properly.')),
  olive(scaleCreature('c77e7b11-c1eb-467a-9021-fe6a4304757f', 'Owl of the High City', 'empire', 'Owl Bird', 2, 'uncommon', 1, 1, 'Flying.\nSacrifice: Put one card from your sideboard into your hand.', 'It sees the whole war, and tells one person.')),
  olive(scaleCreature('518be761-c222-442e-9e25-d34361ef995a', 'Citizen Phalanx', 'empire', 'Soldier', 2, 'common', 1, 1, 'Swarm.', 'A potter, a lawyer, two brothers who sell fish. One shield.')),
  olive(scaleSpell('0187d1dd-023b-4130-88c1-3eab004f8de4', 'Ostracism', 'empire', 3, 'uncommon', 'Return target creature to its owner\'s hand.', 'Six thousand shards of pottery, and one name on them.')),
  // · the RED BANNER is Sparta: no walls, a drill yard and a pass
  oliveCity('9c1fa8d1-28fc-4abd-b606-173741799202', 'City Without Walls', 'redBanner', 6, 'Your city gives 1 more mana each day.', 'Ask where the walls are. They will line up and show you.'),
  olive(scaleCreature('95a0573a-de30-4a3a-a9ed-695f6d8c2966', 'The Bronze-Clad Fury', 'redBanner', 'God', 5, 'rare', 4, 3, 'Overrun.\nBreach: Deal 2 damage to the enemy castle.', 'No side ever asked him to come. Every side has prayed for him.')),
  olive(scaleCreature('f6419215-2925-4fa5-acb9-f3c4c9e859bb', 'Spartan Recruit', 'redBanner', 'Spartan Soldier', 1, 'common', 1, 1, 'Fatigue.', 'Seven years old when he left home. Nobody has asked since.')),
  olive(scaleCreature('2e8aa412-b573-44ae-8238-9a8e06e5b763', 'Shieldwall Veteran', 'redBanner', 'Spartan Soldier', 3, 'uncommon', 2, 2, 'Bodyguard.\nArrival: Your Soldiers get +1/+0 today.', 'The shield is for the man on his left.')),
  oliveEvent('70e4f48e-2fa3-4c48-8c6c-852e7fdd6bb9', 'Hold the Pass', 'redBanner', 4, 'common', 'Deal 2 damage to target creature.\nYour castle gains 1 defence.', 'There was room for three hundred. It was enough for three days.'),
  // · GAIAN is the hill country: the grove, the satyrs, their piper — and the goat
  oliveCity('6d911926-2fb1-42ba-a525-d234b1147abb', 'The Olive Grove', 'gaian', 5, 'A creature that hits your castle takes 2 damage.', 'Older than the city that claims to have planted it.'),
  olive(scaleCreature('eefd8b82-ed20-450b-9bb1-3feffa7de4b6', 'The Piper of the High Pastures', 'gaian', 'God Satyr', 4, 'rare', 2, 3, 'Arrival: Put two 1/1 Satyr tokens onto your board.\nUse: Your Satyrs get +1/+1 today.', 'At noon the hills go quiet. Do not be the one who wakes him.')),
  olive(scaleCreature('c7a12c59-3bfb-49e4-9c58-8ad8c1baf4cb', 'Grove Goat', 'gaian', 'Goat', 2, 'common', 2, 1, 'Infiltrate.', 'No wall has stopped it. No fence has even slowed it.')),
  olive(scaleCreature('f042cd9e-699e-4ac8-a271-d72cb9cc2a48', 'Satyr Reveller', 'gaian', 'Satyr', 3, 'common', 1, 2, 'Arrival: Put a 1/1 Satyr token onto your board.', 'He never comes alone, and he never brings the wine.')),
  olive(scaleSpell('9539a1ce-2fa2-45c0-8fa5-d4714ba6dd12', 'New Wine', 'gaian', 3, 'common', 'Freeze target creature with attack 3 or less.\nYour castle gains 1 defence.', 'Unmixed, and the siege can wait until tomorrow.')),
  // · the HOUSE OF NOBLES is the sea: rowers, sirens, the strait
  oliveCity('65a88d6f-b218-4974-8664-b5c779a1609a', 'The Windless Harbour', 'houseOfNobles', 7, 'Your castle takes no damage on Wednesday.', 'A thousand ships, and not one breath of wind.'),
  olive(scaleCreature('c76f79ea-5471-4a15-b89b-fee907fe8867', 'The Earth-Shaker', 'houseOfNobles', 'God', 5, 'rare', 4, 3, 'Infiltrate.\nArrival: Deal 2 damage to the enemy castle.', 'First the sea draws back. Run then, not later.')),
  olive(scaleCreature('19ddf705-4139-45da-bb03-26aeac25e629', 'Trireme Rower', 'houseOfNobles', 'Seafolk Mariner', 2, 'common', 0, 1, 'Swarm.', 'One oar is a stick. A hundred and seventy are a ram.')),
  olive(scaleCreature('0e1fa327-2c73-4d3c-8c27-a9a4745eb991', 'Siren of the Reef', 'houseOfNobles', 'Seafolk', 3, 'uncommon', 2, 2, 'Arrival: Your opponent\'s spells cost 1 more today.', 'Nobody forgets the song. They forget everything else.')),
  oliveEvent('32458756-44f5-46c8-8055-ff5981459e83', 'The Narrow Strait', 'houseOfNobles', 3, 'common', 'Attackers without flying get -1/-0 today.\nYour castle gains 1 defence.', 'Their fleet was larger. That was the trouble with it.'),
  // · the DARK LEGION is the Underrealm: the threshold, the king, the hound, the dead
  oliveCity('95f57eb0-7867-466a-bfcb-871f9a071de4', 'The Bronze Threshold', 'darkLegion', 6, 'Only creatures at dusk damage your castle.', 'An anvil falls nine days to reach it. The way back is longer.'),
  olive(scaleCreature('1b189216-c26c-4efd-9a34-74b585f52310', 'The Unseen King', 'darkLegion', 'God', 5, 'rare', 3, 4, 'Sanctuary.\nOnce: Return target fallen creature to the board.', 'He is a fair host. Nobody has ever been asked to leave.')),
  olive(scaleCreature('b1ba4465-5d1b-4f28-a6cd-a9773673ff75', 'Three-Headed Hound', 'darkLegion', 'Hound', 4, 'uncommon', 3, 3, 'Bodyguard, deadly.', 'One head sleeps. They take turns.')),
  olive(scaleCreature('e1f13639-b0b9-47dd-aeb0-38b345f2582e', 'Restless Shade', 'darkLegion', 'Shade', 2, 'common', 1, 1, 'Fallen: Put a 1/1 Shade token onto your board.', 'It drank from the river and forgot that it was dead.')),
  olive(scaleSpell('871c8d46-d414-45c1-bf12-37ff8e1c5775', 'Coin for the Ferryman', 'darkLegion', 3, 'uncommon', 'The attacker\'s weakest creature dies.', 'Somebody has to pay. It is never the strong one.')),
  // · the RELICS — Neutral, the attacker's like every relic
  oliveEquipment('56624e7d-3020-4a12-8c8b-8e32a26082a1', 'Olive Wreath', 2, 'common', 'Equip: Bearer gets +0/+2.\nBearer has ranged.', 'The whole prize. Men have died for less, but not for more.'),
  oliveEquipment('8f77b619-4b51-45c5-8de5-145114f8c6e4', 'Winged Sandals', 3, 'uncommon', 'Equip: Bearer gets +1/+0.\nBearer has flying.', 'Borrowed from a messenger who was in a hurry.'),
  olive(relic('aa7c41b1-2eda-48e0-966e-f72264753669', 'Amphora of Oil', 2, 'uncommon', 'Sacrifice: Gain 2 mana of the battlefield\'s faction today.', 'Light, medicine, money. It only pours once.')),
  olive(relic('b76249ed-f2b2-4806-a75d-5d31eb037f41', 'Jar of Troubles', 3, 'uncommon', 'Sacrifice: Your opponent\'s spells cost 2 more today.', 'She only wanted to know. One thing stayed inside.')),
  olive(relic('e6dc9e5b-ec17-4239-bcea-f64231cb703a', 'The Hollow Horse', 5, 'rare', 'Sacrifice: Put two 2/2 Soldier tokens onto your board.', 'A gift. Bring it inside before dark.')),
  // the SECOND WAVE (card-sets.md 0.36) — six more per faction: a second city,
  // three creatures, two spells. Each was measured before it was printed.
  oliveCity('00d4772d-7844-4217-8948-8f384178ed1d', 'The Festival City', 'empire', 6, 'Your castle takes no damage on Wednesday.', 'For the days of the games, no army marches. Most years.'),
  olive(scaleCreature('afaca546-adbb-44b8-ad0b-3b7f4d88a748', 'Barefoot Philosopher', 'empire', 'Human', 1, 'common', 0, 2, 'Once: Your opponent\'s spells cost 1 more today.', 'He only has one question. Then he has another.')),
  olive(scaleCreature('dac73849-4830-4d96-ab80-99ecd03a24e3', 'Runner of the Long Road', 'empire', 'Human', 2, 'common', 1, 2, 'Focussed strike.\nFallen: Your host gets +1/+0 today.', 'He said one word, and it was enough.')),
  olive(scaleCreature('20af0291-ed22-4282-9a03-08c9cfe359a0', 'Silver-Shield Captain', 'empire', 'Soldier', 4, 'uncommon', 2, 3, 'Arrival: Your Soldiers get +1/+1 today.', 'He polishes it himself, so they can see where he stands.')),
  olive(scaleSpell('16aa9299-d264-4690-b122-3edb519eaec3', 'Trust the Wooden Wall', 'empire', 4, 'uncommon', 'Your castle gains 4 defence.', 'The oracle was clear. Nobody agreed on what it meant.')),
  oliveEvent('2da9e6ed-ab8e-455d-be0d-11bd91eaae93', 'Burning Mirrors', 'empire', 3, 'common', 'Deal 2 damage to target creature.', 'He asked for bronze, a clear day and no interruptions.'),
  oliveCity('529c1c0e-8845-4695-972f-39c2b60021b3', 'The Iron Barracks', 'redBanner', 7, 'Only creatures at dusk damage your castle.', 'No bed is softer than another. They checked.'),
  olive(scaleCreature('e00a4c8d-b1df-4afc-85a2-55491d54c74d', 'Hill Slinger', 'redBanner', 'Human', 2, 'common', 1, 1, 'Ranged.\nUse: Deal 1 damage to the enemy castle.', 'The mountain never runs out.')),
  olive(scaleCreature('e251944a-0613-4d0e-b422-9e59ee42e9b1', 'Mother of Soldiers', 'redBanner', 'Human', 3, 'uncommon', 1, 3, 'Use: Target creature gets +3/+0 today.', 'Come back with it, or come back on it.')),
  olive(scaleCreature('414589b1-becb-46d9-b5be-b6454b592efd', 'Bull of the Labyrinth', 'redBanner', 'Minotaur', 5, 'rare', 5, 3, 'Overrun.', 'It never learnt the way out. It stopped needing one.')),
  olive(scaleSpell('aa2a49c2-f845-4d9e-a815-806b2402dd9f', 'War Hymn', 'redBanner', 2, 'common', 'Your host gets +1/+0 today.', 'They sang it slowly. That was the frightening part.')),
  oliveEvent('e408d73e-f557-40de-9286-14df6b406bc2', 'Burning Pitch', 'redBanner', 3, 'common', 'Deal 2 damage to target creature.', 'Cheap, filthy and very hard to argue with.'),
  oliveCity('ac479e48-4922-4a0d-a8c0-1d7391734600', 'The Valley of Echoes', 'gaian', 7, 'At most 2 creatures hit your castle each day.', 'Shout your name. Something will shout it back, closer.'),
  olive(scaleCreature('d2915745-65f1-4984-addb-f9ee90bb46af', 'Goatherd', 'gaian', 'Human', 1, 'common', 0, 1, 'Arrival: Put a 1/1 Goat token onto your board.', 'He thinks he leads. The goat lets him.')),
  olive(scaleCreature('d0fcb065-b13e-4fd4-946b-58c17470e8f7', 'Centaur Outrider', 'gaian', 'Centaur', 3, 'common', 2, 2, 'Infiltrate, ranged.', 'By the time you hear hooves, it has counted you.')),
  olive(scaleCreature('5b2c8658-0212-4327-92d9-b1ee7062a1a3', 'Boar of the Black Valley', 'gaian', 'Boar', 4, 'uncommon', 3, 2, 'Overrun.', 'Nine hunters went in. They are a story now.')),
  oliveEnchantment('33137b67-a004-4878-b4c8-88a5cc072948', 'Turned to Laurel', 'gaian', 4, 'uncommon', 'Enchanted creature cannot attack.', 'He had almost caught her. He has bark for hands now.'),
  olive(scaleSpell('8372fdbb-a306-44e8-a50b-f0531b075c99', 'Stampede', 'gaian', 4, 'common', 'Put three 1/1 Goat tokens onto your board.', 'Nobody opened the gate. There is no longer a gate.')),
  oliveCity('9e4afe2f-76ca-4a39-9543-6045c7373ef1', 'The Whirlpool Gate', 'houseOfNobles', 5, 'A creature that hits your castle takes 1 damage.', 'There is a safe way through. It moves.'),
  olive(scaleCreature('06414fee-c3a6-4c97-805e-2ce76e327c61', 'Pearl Diver', 'houseOfNobles', 'Seafolk', 1, 'common', 1, 1, 'Sacrifice: Gain 1 House of Nobles mana today.', 'One breath, one pearl. She has never come up without it.')),
  olive(scaleCreature('5108b5c2-b67f-44e2-a6ab-f3c399994459', 'Dolphin Rider', 'houseOfNobles', 'Seafolk Mariner', 2, 'common', 2, 1, 'Infiltrate.', 'The dolphin knows the harbour. He just holds on.')),
  olive(scaleCreature('cef8c430-26b3-475a-ba9f-4394ec62e033', 'Six-Necked Horror', 'houseOfNobles', 'Monster', 5, 'rare', 3, 3, 'Ranged, infiltrate.', 'Six heads, six sailors. It is always fair.')),
  oliveEvent('a2c2d120-0fc0-4ea8-b6fd-e6018528bbf3', 'Wax in the Ears', 'houseOfNobles', 2, 'uncommon', 'Neutralise the next spell your opponent casts.', 'The crew saw her sing. They rowed on.'),
  olive(scaleSpell('8adc2f98-78c0-4314-abd5-4c945020e5e0', 'Drag to the Deep', 'houseOfNobles', 4, 'common', 'Destroy target creature with defence 2 or less.', 'The sea does not give warnings. It gives examples.')),
  oliveCity('19e727a7-d945-41a7-a5de-81a129c47553', 'The River of Forgetting', 'darkLegion', 7, 'The first spell you cast each day costs 1 less.', 'Drink, and the siege never happened. Neither did you.'),
  olive(scaleCreature('e5e65dcc-d966-4eb5-bfec-8f199f80f347', 'Storm Harpy', 'darkLegion', 'Harpy', 2, 'common', 1, 1, 'Flying.\nArrival: Deal 1 damage to the enemy castle.', 'It took the bread, the cup and the hand that held it.')),
  olive(scaleCreature('0e16456a-4fa5-4610-ac86-effd07c8f28f', 'Boulder-Roller', 'darkLegion', 'Shade', 3, 'common', 3, 1, 'Fallen: Put a 1/1 Shade token onto your board.', 'Nearly at the top. Nearly.')),
  olive(scaleCreature('82a3cc7d-fa34-4945-92c2-1a2465fec9c7', 'Snake-Haired Sister', 'darkLegion', 'Gorgon', 4, 'rare', 3, 3, 'Ranged, deadly.', 'There were three. Ask the statues about the other two.')),
  olive(scaleSpell('430a5ae7-d8a9-45d4-98d8-bc6ae3b8c38f', 'Stone Gaze', 'darkLegion', 4, 'common', 'Destroy target creature with attack 2 or less.', 'He looked. Only the once.')),
  oliveEvent('8faac11d-dd80-4488-8963-ac03b22c85d0', 'Cup of Forgetting', 'darkLegion', 3, 'common', 'Target creature gets -2/-1 today.', 'What was the sword for, again?'),
  // ENCHANTMENTS for the set (card-sets.md 0.40) — three boons, two curses
  // beside Turned to Laurel, and the one who breaks them
  oliveEnchantment('76ac2063-dd37-4485-9aa9-dd7d6949b8d4', 'Favour of the Owl', 'empire', 2, 'uncommon', 'Enchanted creature gets +1/+1.\nEnchanted creature has ranged.', 'It landed on his shield. After that, nobody stood near him by accident.'),
  oliveEnchantment('e80860a5-3331-401f-9129-57dd38573a01', 'Blood Oath', 'redBanner', 2, 'common', 'Enchanted creature gets +2/+0.', 'Three words, one cut, no way back.'),
  oliveEnchantment('fdfd28eb-4df0-4be2-afe7-e13794e733e6', 'Crown of Ivy', 'gaian', 3, 'uncommon', 'Enchanted creature gets +2/+1.\nEnchanted creature has overrun.', 'It grows tighter when he laughs. He has not stopped laughing.'),
  oliveEnchantment('169e0f51-eb3c-42e6-a41d-bb276a19209c', 'Song in the Blood', 'houseOfNobles', 3, 'common', 'Enchanted creature gets -3/-0.', 'He still hums it. He has not lifted the sword since.'),
  oliveEnchantment('7a383c06-ae09-42e7-8ae5-a994ed3fff69', 'Endless Thirst', 'darkLegion', 3, 'common', 'Enchanted creature gets -1/-1.', 'The water comes up to his chin. It always goes down again.'),
  olive(scaleCreature('1057ff5b-e743-4021-ab49-073df438a495', 'Keeper of the White Root', 'gaian', 'Human', 2, 'uncommon', 1, 2, 'Once: Destroy every enemy enchantment on target creature.', 'Black at the root, white at the flower. Chew, and be yourself again.')),
  // the set's MAIN CHARACTER (card-sets.md 0.51) — and his lamp
  olive(scaleCreature('9cc02f52-dce7-4d3b-91e4-603ce6590474', 'Ahren of the Drifting Isles', 'gaian', 'Human Alchemist', 4, 'rare', 3, 3, 'Indestructible.\nBreach: Put a +1/+1 counter on me.', 'He fell off the edge of the world once. He came back taller.')),
  olive(relic('4885eff7-3fd0-497b-b2be-5eceba60c4d2', 'Ahren\'s Lamp', 2, 'rare', 'Use: Target creature with a +1/+1 counter gains dual attack today.', 'It grants nothing to those who have not grown.')),
  // the COUNTERS (card-sets.md 0.53) — Gaian's theme around First Rain …
  oliveLegend('12f94bc7-a2c0-47a2-ab6d-69e3576e0c99', 'First Rain', 'gaian', 2, 'rare', 'Creatures you cast arrive with a +1/+1 counter.', 'It fell for one night. By morning everything had ideas.'),
  olive(scaleCreature('c8e0d720-494a-4e38-9e45-92982fd96143', 'Young Centaur', 'gaian', 'Centaur', 1, 'common', 1, 1, 'Ranged.', 'All legs. He will grow into the bow.')),
  olive(scaleCreature('0ff74730-c516-4f9f-98ff-7285b0902346', 'Dryad of the Young Olive', 'gaian', 'Dryad', 2, 'common', 1, 1, 'Once: Put a +1/+1 counter on target creature.', 'She is forty. The tree considers that a promising start.')),
  olive(scaleCreature('e3474858-bd3d-4cd3-813f-e61425056c80', 'Scarred Bear', 'gaian', 'Bear', 3, 'uncommon', 2, 3, 'Wounded: Put a +1/+1 counter on me.', 'Every hunter left something in it. It kept all of it.')),
  olive(scaleCreature('f566c2fb-d6f8-4876-b9b6-07f2d325c5e7', 'Keeper of the Orchard', 'gaian', 'Human', 3, 'uncommon', 2, 2, 'Use: Your creatures with a +1/+1 counter get +1/+1 today.', 'She prunes in winter. In summer they listen to her.')),
  olive(scaleSpell('edd2533c-7923-46fb-9df0-c07535774277', 'Watered by Hand', 'gaian', 1, 'common', 'Put a +1/+1 counter on target creature.', 'One jug, every evening, for nine years.')),
  oliveEvent('77dc7235-ffad-47bd-a35c-6e746ab454f7', 'Sudden Harvest', 'gaian', 2, 'uncommon', 'Your creatures with a +1/+1 counter get +2/+0 today.', 'Nobody had sown for war. It came up anyway.'),
  // … and one answer for each other faction: dead against a host without any
  olive(scaleSpell('c6a30f89-4737-412f-8e2c-07aa31fcbd86', 'Tall Poppies', 'empire', 3, 'common', 'Destroy target creature with a +1/+1 counter.\nYour castle gains 1 defence.', 'Ask him how to rule. He will walk through the field and say nothing.')),
  olive(scaleSpell('c9475deb-ecab-4890-8ba9-3ae1434ce079', 'The Iron Bed', 'redBanner', 2, 'common', 'Destroy target creature with a +1/+1 counter.', 'Every guest fits. He sees to that.')),
  oliveEvent('150eaea1-6cf5-4a05-acae-caa8ab2b6f46', 'Salt the Roots', 'houseOfNobles', 3, 'common', 'Destroy target creature with a +1/+1 counter.\nAttackers without flying get -1/-0 today.', 'The sea came a mile inland, and only stayed an hour.'),
  olive(scaleSpell('2ae0acb8-058a-42fa-a4a8-c4e602d03195', 'Pride Before the Pit', 'darkLegion', 2, 'common', 'Destroy target creature with a +1/+1 counter.', 'He had never been taller. It made the edge easier to find.')),
  // the THIRD WAVE (card-sets.md 0.56) — the set's ANSWERS: two interaction
  // spells per faction, each in its faction's way. Gaian destroys the small —
  // by attack or by defence; the Red Banner deals its damage; the House of
  // Nobles bounces and freezes; the Dark Legion weakens and destroys; the
  // Empire raises walls and holds its peace.
  olive(scaleSpell('f162a473-59ab-46e5-84f1-037ef050904a', 'Sacred Truce', 'empire', 3, 'uncommon', 'Creatures deal no damage to your castle today.', 'For the days of the games, even the spear waits.')),
  olive(scaleSpell('7feb39fd-ede7-41da-90de-7c528f7452c1', 'Marble Ramparts', 'empire', 3, 'common', 'Your castle gains 3 defence.', 'Quarried from the hill the city is named for.')),
  oliveEvent('02509827-c8cb-4c5b-80dc-c1d1e18b041b', 'Bronze Spearpoint', 'redBanner', 3, 'common', 'Deal 2 damage to any target.', 'The point settles what the speech cannot.'),
  oliveEvent('30ba5374-c842-4e57-9b4b-0bbb6340658a', 'Ashen Volley', 'redBanner', 4, 'common', 'Deal 2 damage to any target.\nYour castle gains 1 defence.', 'They loosed at dusk. The night arrived early.'),
  olive(scaleSpell('763173de-d5ac-4177-9a03-468235e7b137', 'Strangling Fig', 'gaian', 3, 'common', 'Destroy target creature with defence 3 or less.', 'The watchtower took thirty years to raise. The fig took one.')),
  olive(scaleSpell('4835327c-dcd7-4b1f-a179-0f23025ebdee', 'Goat-Gnawed Vines', 'gaian', 2, 'common', 'Destroy target creature with defence 1 or less.', 'The vines came back every spring. The herd saw to it that nothing else did.')),
  olive(scaleSpell('a09f2bcb-2757-44bb-9ab6-9c1c8edbd8b5', 'Pulled by the Current', 'houseOfNobles', 2, 'uncommon', 'Return target creature to its owner\'s hand.', 'He swam well. The current simply swam better.')),
  olive(scaleSpell('bb33cc6b-a684-4a57-83c9-5e4d7fae1a42', 'Numb of the Deep', 'houseOfNobles', 3, 'common', 'Freeze target creature with attack 3 or less.', 'The winter keeps a room at the bottom of the sea, and lends it out.')),
  olive(scaleSpell('ac5b7b14-02e6-4422-953d-db01213f3a85', 'Keres\' Touch', 'darkLegion', 4, 'uncommon', 'Destroy target creature with defence 4 or less.', 'They do not choose. They only arrive first.')),
  olive(scaleSpell('c9c4dda1-9e1d-462c-a1b7-08017acffb3c', 'Stygian Withering', 'darkLegion', 3, 'common', 'Target creature gets -2/-2 today.', 'An oath binds gods. A sip of the river unbinds soldiers.')),
  // the FOURTH WAVE (card-sets.md 0.57) — a FOCUSSED STRIKE creature for every
  // faction the Empire does not hold: its damage to the castle cannot be
  // prevented, so no peace can hold it. Olive alone had no striker outside
  // Athens (the power table, card-sets.md 0.56: the peaces lead the defence).
  olive(scaleCreature('1d9ecfac-882d-4692-ae7e-b805a6c3e1ab', 'Third-Rank Spear', 'redBanner', 'Spartan Soldier', 2, 'common', 2, 1, 'Focussed strike.', 'He fights in the second line. The point arrives all the same.')),
  olive(scaleCreature('c003a65d-a4c8-4c73-83dc-b55970ca2d55', 'Ridge Boar', 'gaian', 'Boar', 2, 'common', 2, 1, 'Focussed strike.', 'It goes where it is pointed, through whatever is there.')),
  olive(scaleCreature('174ebf26-9040-4cf5-9e98-089ce0ea3664', 'Reef Lancer', 'houseOfNobles', 'Seafolk Soldier', 2, 'common', 2, 1, 'Focussed strike.', 'She strikes from the trough of the wave, where no shield looks.')),
  olive(scaleCreature('748d5e05-b1eb-4781-8701-34decb110d6c', 'Fallen Lancer', 'darkLegion', 'Shade', 3, 'common', 3, 1, 'Focussed strike.', 'He died holding the spear. He has not let go of it since.')),
  // the FIFTH WAVE (card-sets.md 0.58) — the GENERIC SIX: one plain body per
  // faction and one plain equipment, below the curve on purpose. The set
  // reads a little weaker for them, and 99 cards seat nine rosters exactly.
  olive(scaleCreature('6589a2fc-9213-4b01-a5fd-92461d92baa0', 'Gate Watchman', 'empire', 'Human', 2, 'common', 1, 3, '', 'Two thousand years of stone, and his shift is one of them.')),
  olive(scaleCreature('7740c566-9273-40da-a346-65cb733686de', 'Dust-Yard Boxer', 'redBanner', 'Human', 2, 'common', 2, 1, '', 'There are no rounds in the dust.')),
  olive(scaleCreature('2d140c29-5ace-4596-b6ea-0c15619fc2a1', 'Hill Lark', 'gaian', 'Bird', 1, 'common', 1, 1, 'Flying.', 'Nobody lays siege to the sky.')),
  olive(scaleCreature('a3af194e-5a98-415e-aa85-902e33c1bba2', 'Deckhand', 'houseOfNobles', 'Seafolk Mariner', 3, 'common', 3, 2, '', 'He bails, he rows, he climbs. The ram is somebody else\'s glory.')),
  olive(scaleCreature('46bf074e-ef2a-466d-82b8-34e30a4fce28', 'Tomb Moth', 'darkLegion', 'Moth', 2, 'common', 1, 2, 'Flying.', 'It lays its eggs where names are forgotten.')),
  oliveEquipment('a06afe99-897f-40ef-bf36-c7b9bcee489c', 'Shepherd\'s Crook', 1, 'common', 'Equip: Bearer gets +1/+0.', 'Count the flock at dusk. Nine of nine.'),
  // the SIXTH WAVE (card-sets.md 0.59) — ENCHANTMENTS AND THE BREAK: a boon
  // or a curse for every faction that lacked one side (the House of Nobles
  // and the Dark Legion had no boon, the Empire and the Red Banner no
  // curse), and a BREAK creature for every faction the Keeper of the White
  // Root does not stand for. Each was measured on its own on the two seed
  // sets (card-sets.md 0.59); the curses read their factions' curse tier.
  oliveEnchantment('08c2721f-32ad-40e3-b7d7-44177202a6e3', 'Heart of Marble', 'empire', 3, 'uncommon', 'Enchanted creature gets +2/+2.', 'Fear came to the door. Marble answered.'),
  oliveEnchantment('012e7899-b0e2-4820-8d92-d689b700116c', 'The Winged Standard', 'redBanner', 2, 'uncommon', 'Enchanted creature gets +1/+1.\nEnchanted creature has flying.', 'The banner cannot be caught. It was never still long enough.'),
  oliveEnchantment('f257b244-c85f-4b0a-a2c2-e5cc4118928a', 'The Reef\'s Sting', 'houseOfNobles', 3, 'common', 'Enchanted creature gets +1/+1.\nEnchanted creature has deadly.', 'The barbs point backwards. The sea does not give it back.'),
  oliveEnchantment('d9679c1c-f26d-42fb-b149-10191553b728', 'Grave Garland', 'darkLegion', 2, 'common', 'Enchanted creature gets +2/+1.', 'The dead threw their garlands. They are letting the living borrow them.'),
  oliveEnchantment('fb50fbc1-9777-4303-b0af-5c2a03702b14', 'The Lead Coin', 'empire', 2, 'common', 'Enchanted creature gets -2/-1.', 'It spends like silver. It weighs like a debt.'),
  oliveEnchantment('aecea24a-f44e-4b70-8528-a948109b2e7f', 'The Trembler\'s Cloak', 'redBanner', 4, 'uncommon', 'Enchanted creature cannot attack.', 'No law flogs him. The cloak does it every morning.'),
  oliveEnchantment('d324b6d1-9453-4428-b345-f8455bee5ca7', 'The Undertow', 'houseOfNobles', 2, 'common', 'Enchanted creature gets -1/-1.', 'He was a strong swimmer. The sea collects them all.'),
  oliveEnchantment('2828fad8-5464-4464-a3b4-f8f3994a4890', 'The Long Withering', 'darkLegion', 4, 'uncommon', 'Enchanted creature gets -2/-2.', 'He fought all morning. By dusk the river had most of him.'),
  olive(scaleCreature('0ea3cca6-55c1-4a5b-a327-cdc4b7923ec1', 'Censer-Bearer', 'empire', 'Human', 2, 'uncommon', 1, 3, 'Once: Destroy every enemy enchantment on target creature.', 'He walks the ranks at dusk. Whatever clings, the smoke takes.')),
  olive(scaleCreature('92b4ba8b-559a-414d-b1a5-d268c428780c', 'Net-Cutter', 'houseOfNobles', 'Seafolk', 2, 'common', 1, 2, 'Once: Destroy every enemy enchantment on target creature.', 'One stroke, under the knot. Every net has one.')),
  olive(scaleCreature('e95a021a-1504-4e8a-b873-6ce96d1caaff', 'Oath-Breaker', 'redBanner', 'Human', 2, 'common', 2, 2, 'Sacrifice: Destroy every enemy enchantment on target creature.', 'The oath said never. His brother said now.')),
  olive(scaleCreature('9dd8b8af-7307-4546-b7b2-288eb1ac749c', 'Pale Attendant', 'darkLegion', 'Shade', 2, 'uncommon', 2, 2, 'Use: Destroy every enemy enchantment on target creature.', 'They followed him home from the river. They are very thorough.')),
  // the SEVENTH WAVE (card-sets.md 0.61) — HEAVIES, RAMP AND THE SUPPRESS:
  // the new mechanic (`The enemy castle's bonus is disabled …`) sits on the
  // top of the curve the set had no cards on — a `Use:` engineer for the
  // Empire, breaches for the Red Banner (for good), the House of Nobles
  // (a focussed striker: no peace holds it) and the Dark Legion — with the
  // mana bursts that pay for them, one per faction, and the Campaign Chest
  // to field a heavy a day early.
  olive(scaleCreature('e8d72791-e87f-481d-af15-adc913a125e6', 'The Bronze Titan', 'empire', 'Giant', 6, 'rare', 5, 5, 'Bodyguard.\nUse: The enemy castle\'s bonus is disabled today.', 'It does not besiege. It is the siege.')),
  olive(scaleCreature('5b910962-0eb3-496b-8ace-10e72b7c409a', 'War Elephant', 'empire', 'Elephant', 5, 'uncommon', 4, 4, 'Overrun, charge.', 'It will not walk alone. Nothing that size walks alone.')),
  olive(scaleSpell('27e1edab-463d-4f30-8f97-99912c4d9a1e', 'War Treasury', 'empire', 3, 'uncommon', 'Gain 4 Empire mana today.', 'The quartermaster opens the vault twice a campaign: once to start one, once to end it.')),
  olive(scaleCreature('d0f24d60-15e7-4956-9340-54caf15f7a5b', 'The Siege-Breaker', 'redBanner', 'Giant', 7, 'rare', 6, 6, 'Overrun.\nBreach: The enemy castle\'s bonus is disabled for good.', 'Walls have rules. It was made to break rules.')),
  olive(scaleCreature('1bfa8ad8-f177-4251-b351-e01fa06a89f4', 'The Fire-Drake of the Pass', 'redBanner', 'Dragon', 6, 'rare', 5, 5, 'Flying.\nBreach: Deal 3 damage to the enemy castle.', 'The pass is named for what it did to the last army that tried it.')),
  oliveEvent('c582c47f-0cdc-4916-b7b2-0bbe13d3f527', 'Burning Stores', 'redBanner', 2, 'common', 'Gain 2 Red Banner mana today.\nDeal 1 damage to the enemy castle.', 'Why garrison a granary when you can spend it?'),
  olive(scaleCreature('588dbd61-5389-468e-a6be-84b5b40c3da9', 'The Ancient of the Grove', 'gaian', 'Treefolk', 6, 'rare', 5, 6, 'Overrun.\nWounded: Put a +1/+1 counter on me.', 'It has stood through every axe that ever touched it. Each one taught it something.')),
  olive(scaleSpell('435eca0d-f0bc-4a5c-8c82-b5855849480d', 'Break the Sigil', 'gaian', 2, 'uncommon', 'The enemy castle\'s bonus is disabled today.', 'Every ward is a promise. Roots do not keep promises.')),
  olive(scaleSpell('e484dd1e-d53b-4391-b6dd-2e6c58d8f1d6', 'Wild Sap', 'gaian', 2, 'common', 'Gain 3 Gaian mana today.', 'The spring runs sweet where the old tree was felled.')),
  olive(scaleCreature('d5c1e6a6-529b-4536-bce4-679ed39a14d2', 'The Strait Leviathan', 'houseOfNobles', 'Sea Monster', 6, 'rare', 5, 5, 'Focussed strike.\nBreach: The enemy castle\'s bonus is disabled today.', 'The harbour chain was a formality. The lighthouse, too.')),
  olive(scaleSpell('739d65e2-01c3-4c4d-9127-12fa89c2fb51', 'Salvage of the Strait', 'houseOfNobles', 2, 'common', 'Gain 3 House of Nobles mana today.', 'The strait keeps what it takes. Sometimes it lets it be taken back.')),
  olive(scaleCreature('45e4ebc1-fb9f-4ad9-aa1f-7c7b23a33f49', 'The Grave Colossus', 'darkLegion', 'Shade', 4, 'uncommon', 3, 3, 'Breach: The enemy castle\'s bonus is disabled today.', 'A city\'s luck is only as old as its dead. It carries all of them.')),
  olive(scaleCreature('f236276b-2827-4b83-b2f1-eb02c27ef2b8', 'Grave Tither', 'darkLegion', 'Shade', 2, 'common', 1, 1, 'Sacrifice: Gain 2 Dark Legion mana today.', 'The dead tithe too. They always paid on time.')),
  olive(relic('45ea02da-bdab-470d-aaeb-022bc3ec7d11', 'The Campaign Chest', 4, 'rare', 'Use: Gain 2 mana of the battlefield\'s faction today.', 'It rides at the back of the column, and everything ahead of it moves faster.')),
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
