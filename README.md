# The Last Light of Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Kijarrodt/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Kijarrodt/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A tiny original point & click adventure, built for make.fun's
**"Make the best point and click game"** bounty
(`best-point-and-click-game-20261206-2000`).

Dawn is an hour away and the lighthouse lamp has gone dark. Mira, the
keeper's apprentice, must find oil and a spark — and wake old Brine, who
knows Gull Rock better than anyone — to relight the lamp before dawn.

## How to play

Open `game/index.html` in a desktop browser (Chrome). Everything is static
files; the game makes no network request.

- **Click** a glowing hotspot to walk there and use it. Click open ground
  to walk there.
- **Talk** to Old Brine — he remembers what you have done, and his advice
  is the puzzle's hint.
- **Take** the brass oil can from the crate and the flint striker from the
  gull's nest (both land in your pack, bottom right).
- **Light** the lantern room: walk up with the oil and it pours itself;
  come back with the flint and the lamp catches.
- **Keys:** `1` / `2` select a pack item, `Enter` advances dialogue,
  `Esc` closes it. Clicking an item, then a hotspot, uses that item on it —
  try the flint on a dry wick and see what Mira says.

The puzzle is solved from the story, not by combining everything with
everything: oil first, then a spark, in that order — exactly what Brine
tells you.

## The game

- `game/index.html` — page shell and DOM chrome (title, dialogue box,
  inventory strip, win banner)
- `game/style.css` — interface styling
- `game/src/main.js` — animation loop, input, walking, screenshot states
- `game/src/scene.js` — the painted backdrop: dusk sky, moon, sea, cliff,
  striped lighthouse, sweeping beam
- `game/src/characters.js` — Mira (red cloak) and Old Brine (storm lantern)
- `game/src/hotspots.js` — the five clickable hotspots and their pulsing rings
- `game/src/dialogue.js` — every spoken line, plus the typewriter box
- `game/src/inventory.js` — the two-slot pack
- `game/src/puzzle.js` — the story-machine: oil, flint, lamp, win
- `game/src/audio.js` — synthesised WebAudio blips (no sound files)

All art is drawn in code on a canvas; all sound is synthesised at run time.
No image, font or library is loaded from anywhere — the game is entirely
its own files.

`?shot=title|story|search|lit` opens the game straight in one of its real
states, which is how the screenshots in `screenshots/` were taken.

## Screenshots

- `1-cover.jpg` — mid-game: Brine's advice, both items in the pack
- `2-search.jpg` — Mira lifting the flint from the gull's nest
- `3-lit.jpg` — the lamp burning again, beam sweeping, win banner
- `4-title.jpg` — the title screen

## Handing in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Serve the game locally with any static server, e.g.
`python3 -m http.server` inside `game/`, then open
http://localhost:8000.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=avkd674h&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
