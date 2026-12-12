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
| `cards.json` | Every card's id, name, faction, type, cost, artist and artwork source |
| `CARDS.md` | The same index as a readable table, sorted by name |

The whole `print` folder is also attached to each release as one download,
`print.zip`.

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

The artwork inside each face keeps its own licence, recorded per card in
`cards.json` and credited on the face. See `ATTRIBUTION.md` for the sources.
