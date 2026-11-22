# BITFORGE: L'Arcipelago del Silicio

A Forager-like 2D game themed around computer engineering. Pixel art is drawn procedurally, music and sound effects are synthesized live, and the whole game is a single HTML file with no dependencies.

**Play:** open `index.html` in a browser. It runs on desktop and on phones in landscape. With GitHub Pages enabled on the `main` branch, it is playable at `https://mayday-gaming.github.io/bitforge/`.

## The game

The Great Segfault has shattered the world's Kernel. Together with ADA, your debug assistant, you rebuild it across 7 chapters: mine silicon and copper, smelt wafers, print transistors and chips, assemble CPUs, bring the network online, solve 4 logic-gate terminals and defeat the boss SEGFAULT. After the ending the world turns into `while(true)`: infinite islands and endless releases of the Singularity Core.

- Side quests: the intern, the sysadmin, the product owner (timed), the old hacker (CS quiz), the DBA and the rubber duck
- Random events: Packet Rain, DDoS Attack, Blackout, Hackathon, Cache Meteor, License Merchant, Cosmic Bit Flip, Friday Deploy
- Day/night cycle with dynamic lighting, 9 buildings, 5 tools, 8 skills, endless ticket board
- Autosave to `localStorage`

## Controls

| | Desktop | Phone (landscape) |
|---|---|---|
| Move | WASD / arrows | Drag on the left half |
| Mine / attack | Hold mouse or Space | AZIONE button |
| Interact | E | USA button, or tap |
| Backpack / Build / Map / Menu | I / B / M / Esc | Top-right buttons |

## Development

Sources live in `src/` (HTML+CSS shell and JavaScript split by area). Run `./build.sh` to regenerate `index.html`.

The UI and in-game text are in Italian.
