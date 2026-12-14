# Vanilla card set — printed card faces

The finished card faces of the **Vanilla** set and its first expansion,
**Power Scale**: 497 cards across five factions, built on the libre
card game [Arcmage](https://arcmage.org).

| Set | Cards | What it is |
| --- | --- | --- |
| Vanilla | 450 | The base set |
| Power Scale | 47 | An expansion played with Vanilla — the strong cards with a price: five Legendary Conquerors (creatures of two colours, whose cost needs one mana of a second faction — a *Pact*), the eight artifacts that give mana and eight dear ones at four to six mana, the three time spells (Faction Recall, Fast Walk, Time Wheel), the Mire Manticore, the Burning Arrow, five hate spells — one per faction, each a destroy for one other faction's creatures — eleven cards that play an old Magic card on a mechanic of the base set, and five that help a slow artifact land earlier or pay more |

Every face carries its set: the set's symbol at the end of the type bar
(a tower for Vanilla, a pair of scales for Power Scale) and its name beside
the faction's.

## Find a card

**The finished cards are in [`print/`](print), one folder per set:**

- [`print/vanilla/`](print/vanilla) — the 450 cards of the base set
- [`print/power-scale/`](print/power-scale) — the 47 cards of the expansion

A card is two files named by its id: `<id>.webp` is the full face,
`<id>.s.webp` the small tile. To find a card by name, look it up in
[`CARDS.md`](CARDS.md) — every card with its set, faction, type and artist,
and a link to its face — or in `cards.json`, which holds the same list for
programs (`set`, `file` and `tile` give the folder and the two files).

Each card is one picture, drawn by code from the card's data and its
artwork: the name, the cost, the type line, the rules text, attack and
defence (or a city's wall), and the artist and licence credit.

<a href="docs/vanilla-card-set.pdf"><img src="docs/pages/vanilla-card-set-1.png" alt="The Vanilla card set: 462 cards, every face drawn by code, free to print, fork and extend" width="420"></a>

## What is here

| Path | What it holds |
| --- | --- |
| `print/<set>/<id>.webp` | The full card face, 630×880 — `<set>` is `vanilla` or `power-scale` |
| `print/<set>/<id>.s.webp` | The small tile, 252×352 |
| `print/manifest.json` | A hash per card, used to tell which faces are out of date |
| `cards.json`, `CARDS.md` | The card index: every card's id, name, set, faction, type, cost, artist and artwork source, and where its face is |
| `art/` | The artwork of each card, without the frame |
| `backdrops/` | The parchment behind cut-out artwork, one per faction |
| `data/` | The card data: the Arcmage snapshot, this project's rules texts, its own cards, and the sets |
| `rules/` | The rules reader: the card script and the engine that says whether a card is playable |
| `game.ts` | The game definition the pipeline reads: the set, the factions, the face, the designer's brief and the gate |
| `proposals/` | Where new card designs land for review |
| `docs/vanilla-table-rules.pdf` | A rule set for playing the cards at a table — a first draft |
| `docs/vanilla-card-set.pdf` | The set on two pages: what is open, how a card is made, where it comes from |
| `docs/pages/` | Every page of the two PDFs as a picture (PNG, 1588×2246) |

The whole `print` folder — both sets — is also attached to each release as one download,
`print.zip`.

## Play at a table

[`docs/vanilla-table-rules.pdf`](docs/vanilla-table-rules.pdf) is a rule set
for two players with printed cards: each player has one city, the city is
their life total and gives their mana — one more every turn — and creatures
attack the other city while the other side blocks. The PDF also shows what
changed from the official [Arcmage rules](https://arcmage.org/rules/) and
how to read the words printed on the faces.

It is **draft 0.1 and has not been playtested**: the deck size, the hand
size and the mana cap are first guesses. If you play it, open an issue and
say what broke.

## Make cards

This repository is not only an archive of pictures. It holds everything
needed to print the cards again, to give a card a new rules text, and to
turn a new picture into a new card.

The tool that does this is
[card-pipeline](https://github.com/addiinnocent/card-pipeline). It follows
one rule: **a model proposes, the rules reader checks, a person approves.**
A model never draws a card and never decides what goes into the set.

### Set up

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/fantasy-fire-siege/vanilla-card-set
cd vanilla-card-set
npm install
```

### The easy way: let an AI agent do it

The pipeline is made to be driven by a coding agent such as Claude Code.
Open this folder with your agent and say what you want in plain words:

- "Make a new card from `my-dragon.png` for the Red Banner — something
  aggressive."
- "Give Mounted Eagle a different rules text, more defensive."
- "Re-print all card faces."

The agent runs the commands below, shows you the candidates as finished
card faces, and waits for your choice. It cannot get a card past the rules
reader, and nothing changes in the set until you say so.

### By hand: three things you can do

**1. Make a new card from a picture.** Any picture works: your own
artwork, a freely licensed one, or an AI-generated image. Put the file
anywhere in this folder, then:

```bash
npm run design -- --art my-dragon.png --faction redBanner --prompt "something aggressive"
npm run render -- --proposal new-my-dragon
```

The first command asks a model for three different cards that fit the
picture: name, type, cost, stats and rules text. The second prints each
variant as a card face (`proposals/new-my-dragon.1.png`, `.2.png`,
`.3.png`) so you can look at them side by side. `--faction` and `--prompt`
are optional; without them the picture decides. The factions are `gaian`,
`darkLegion`, `redBanner`, `houseOfNobles` and `empire`; an artifact
belongs to none.

**2. Give an existing card a new rules text.**

```bash
npm run design -- --card "Mounted Eagle" --prompt "more defensive"
npm run render -- --proposal mounted-eagle
```

The card keeps its name, artwork and faction; only the text (and, for a
creature, possibly its stats) is proposed anew.

**3. Print the faces.**

```bash
npm run render
```

This draws every face that is missing or out of date from the card's data
and artwork. Run it twice and the second run prints nothing, because
nothing changed.

### What it costs, and how to try it for free

A `design` run sends the picture and the designer's brief to Anthropic's
Claude API and is billed to your own account. Sign in with
`ant auth login`, or set `ANTHROPIC_API_KEY`.

Add `--dry-run` to any `design` command to see exactly what would be sent,
without sending or paying for anything:

```bash
npm run design -- --card "Mounted Eagle" --dry-run
```

`render` needs no account and costs nothing.

### What the rules reader checks

Every proposed text is read by the same code the game uses to play its
cards (`rules/`). A text it cannot play is rejected and sent back to the
model with the reason, at most twice. What you get to choose from is marked
`ok`, `ok, check` (playable, but look twice at its strength) or `REJECTED`.

### How a card gets into the set

A proposal is a file in `proposals/` and stays one until somebody approves
it. To suggest a card for the Vanilla set, open an issue or a pull request
with the proposal file, the picture, and where the picture comes from (the
artist and licence, or that it is AI-generated). That credit is printed on
the card.

The card data (`data/`), the rules reader (`rules/`) and `game.ts` are
copies: they are exported from the game this set belongs to. Accepted
cards are added there and exported here again, so a pull request that
edits those files directly is read as a proposal, not merged as it is.

## Where the cards come from

- **Names, artwork and stats** come from Arcmage, by the
  [wtactics.org](https://wtactics.org) open-source card game project.
- **Rules texts** are this project's own, written in a small strict
  vocabulary that a rules engine reads directly. They replace the Arcmage
  rules prose.
- **Twenty cards are this project's own** and are not Arcmage cards:
  Black Tulip, the five gem chests (Ruby, Sapphire, Emerald, Pearl, Jet),
  Luna Ring, Faction Signet, Mire Manticore, Burning Arrow, Faction
  Recall, Fast Walk, Time Wheel, Resurrection, the five Legendary
  Conquerors (Red, Shadow, Beast, Blue, White) and Reinforcements.
- **The faces** are printed with
  [card-pipeline](https://github.com/addiinnocent/card-pipeline).

## Licence

The card faces are derivative works of Arcmage content and are shared under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) — see
`LICENSE`. If you use them, credit Arcmage and the artist named on the card,
and share what you make under the same licence.

The code in `rules/` and `game.ts` is MIT licensed — see `LICENSE-CODE`.

The table rules in `docs/` are shared under CC BY-SA 4.0 as well.

The artwork inside each face keeps its own licence, recorded per card in
`cards.json` and credited on the face. See `ATTRIBUTION.md` for the sources.
