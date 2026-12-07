# best-point-and-click-game

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/morenoo-del/best-point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/morenoo-del/best-point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Wren & the Last Light** — a complete, original point and click adventure. Dusk settles over Gullhaven harbour and the lighthouse sits dark. Play Wren, the keeper's apprentice: walk the pier, talk to Old Marlow (he remembers everything you do), light the pier lantern with your oil can, unlock the lighthouse door with your brass key, and bring the great light back.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — no build step, no network requests, it plays fully offline.

## The story in one line

Wren's gran kept Gullhaven's light for forty years. Tonight it sits dark, the pier lantern is dry, and the lighthouse door is locked — and Wren carries exactly the two things that can fix it.

## How to play

- Click the ground to walk Wren there.
- Click a glowing spot (the Lighthouse Door, the Pier Lantern, Old Marlow) to look, talk or use.
- Click an inventory object (Brass Key, Oil Can), then click a glowing spot, to use it there.
- Keys 1–3 jump to the three glowing spots; Esc puts an item down.
- The story puzzle: oil the lantern first, then the key will turn in the lighthouse door — and Marlow's words change as you go.

## Layout

- `game/` — the game itself: `index.html`, `style.css`, and `src/` split by job (`main.js` loop and input, `scene.js` painted harbour, `character.js` Wren, `hotspots.js` the three spots and Marlow, `dialogue.js` the story lines, `inventory.js` the strip, `puzzle.js` the story puzzle, `audio.js` synthesised sounds, `shots.js` screenshot presets).
- `screenshots/` — real renders of the game in a browser.
- `main.ts` — hands the game in with the make.fun dossier builder.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=w6xj1ecj&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
