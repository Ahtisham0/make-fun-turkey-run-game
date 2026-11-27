[![make.fun](https://make.fun/badge/turkey-run-game-01.svg)](https://make.fun/bounty/turkey-run-game-01)
[![rank](https://make.fun/badge/turkey-run-game-01/Ahtisham0/make-fun-turkey-run-game/rank.svg)](https://make.fun/bounty/turkey-run-game-01)
[![reward](https://make.fun/badge/turkey-run-game-01/Ahtisham0/make-fun-turkey-run-game/reward.svg)](https://make.fun/bounty/turkey-run-game-01)

# Giblet's Great Escape — a turkey escape game

Thanksgiving is coming, and Giblet the turkey is not on the menu. Run from the
farmyard, through the barn, into the kitchen — and out the forest gate to
freedom — while Old Farmer Bram chases you with his pitchfork, fences block
the way, ovens blaze, and carving knives rain from above.

An entry for the [make.fun turkey-run-game-01 bounty](https://make.fun/bounty/turkey-run-game-01)
($250). Built fresh for this bounty: original art, original sounds, no
libraries, no network — just static files that play offline in a desktop
browser.

## How to play

- **SPACE / ↑ / CLICK** — jump
- **SHIFT** — dash (short speed burst)
- **↓** — crouch and hide inside a haystack (the farmer stops to search it and falls behind)
- **P** — pause, **R** — restart, **M** — sound on/off

Dodge fences, ovens and falling carving knives. Grab corn (+10) and golden
corn (+50). Every stumble lets the farmer gain on you — watch the FARMER meter
in the HUD. You have 3 lives. Reach the forest gate at 1200m and you are
**ESCAPED**; get caught and it is Thanksgiving dinner.

Three stages grow harder as you run: the farmyard, the barn, then the kitchen,
where ovens and knives come thick and fast.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no dependencies. `game/index.html` is the game; `main.ts`
(Node 22, standard library only) hands it in by copying `game/` and
`screenshots/` to the output directory and writing `dossier.json`.

## Layout

- `game/index.html` — the page
- `game/src/config.js` — tuning: stages, speeds, scoring
- `game/src/input.js` — keyboard + mouse
- `game/src/audio.js` — WebAudio synth sounds (no sound files)
- `game/src/turkey.js` — Giblet: physics, dash, hide, drawing
- `game/src/farmer.js` — Old Farmer Bram: chase, search, drawing
- `game/src/hazards.js` — fences, ovens, knives, haystacks, corn
- `game/src/world.js` — sky, hills, farmhouse, barn, kitchen, forest gate
- `game/src/render.js` — HUD, title screen, caught / escaped end screens
- `game/src/main.js` — game loop and state machine
- `game/src/shots.js` — deterministic screenshot staging (`?shot=title|play|kitchen|end`)
- `screenshots/` — 4 real renders of the game (title, farmyard run, kitchen run, caught)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `main.ts` — the hand-in program

## License

MIT — see [LICENSE](LICENSE).
