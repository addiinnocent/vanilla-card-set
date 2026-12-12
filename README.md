# Vanilla card set — printed card faces

The finished card faces of the **Vanilla** set: 458 cards across five
factions, built on the libre card game [Arcmage](https://arcmage.org).

Each card is one picture, drawn by code from the card's data and its
artwork: the name, the cost, the type line, the rules text, attack and
defence (or a city's wall), and the artist and licence credit.

## What is here

| Path | What it holds |
| --- | --- |
| `print/<id>.webp` | The full card face, 630×880 |
| `print/<id>.s.webp` | The small tile, 252×352 |
| `print/manifest.json` | A hash per card, used to tell which faces are out of date |
| `cards.json`, `CARDS.md` | Every card's id, name, faction, type, cost, artist and artwork source |
| `art/` | The artwork of each card, without the frame |
| `backdrops/` | The parchment behind cut-out artwork, one per faction |
| `data/` | The card data: the Arcmage snapshot, this project's rules texts, and its own cards |
| `rules/` | The rules reader: the card script and the engine that says whether a card is playable |
| `game.ts` | The game definition the pipeline reads: the set, the factions, the face, the designer's brief and the gate |
| `proposals/` | Where new card designs land for review |

The whole `print` folder is also attached to each release as one download,
`print.zip`.

## Make cards

The faces are printed by [card-pipeline](https://github.com/addiinnocent/card-pipeline).
With Node 22 or newer:

```bash
npm install
npm run render                                  # prints every face that is missing or out of date
npm run design -- --card "Mounted Eagle" --dry-run   # shows the designer's brief, sends nothing
```

- **Render** draws a face from the card's data and artwork. A second run
  renders nothing, because nothing changed.
- **Design** shows a model a card's artwork and asks for variants of its
  rules text. Every proposal is read by the rules reader in `rules/`; one it
  cannot play is rejected. Nothing becomes a card until a person approves it.
  A real run needs model credentials; see the pipeline's README.

`data/`, `rules/` and `game.ts` are copies exported from the game this set
belongs to. Changes are made there and exported again, so a pull request
that edits them here is welcome as a proposal but is applied upstream.

## Where the cards come from

- **Names, artwork and stats** come from Arcmage, by the
  [wtactics.org](https://wtactics.org) open-source card game project.
- **Rules texts** are this project's own, written in a small strict
  vocabulary that a rules engine reads directly. They replace the Arcmage
  rules prose.
- **Ten cards are this project's own** and are not Arcmage cards: Black
  Tulip, the five gem chests (Ruby, Sapphire, Emerald, Pearl, Jet), Luna
  Ring, Faction Signet, Mire Manticore and Reinforcements.
- **The faces** are printed with
  [card-pipeline](https://github.com/addiinnocent/card-pipeline).

## Licence

The card faces are derivative works of Arcmage content and are shared under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) — see
`LICENSE`. If you use them, credit Arcmage and the artist named on the card,
and share what you make under the same licence.

The code in `rules/` and `game.ts` is MIT licensed — see `LICENSE-CODE`.

The artwork inside each face keeps its own licence, recorded per card in
`cards.json` and credited on the face. See `ATTRIBUTION.md` for the sources.
