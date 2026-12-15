# Twin Tides — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gateof21th/kairn-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/gateof21th/kairn-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures that look the same. They are not. **Twin Tides** is a hand-painted
spot-the-difference game about three small places that keep quietly rearranging
themselves: a dawn harbour, a lantern-lit night market, and a glass greenhouse
after rain. Twenty-seven differences hide across the three scenes — a cat that
slips away, a TEA sign that becomes PEA, a snail that moves out — each scene
painted twice from a single canvas source so the twins can never drift apart
by accident, only on purpose.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network, no build step, no dependencies.

- Click either picture where the two disagree. A correct find rings the spot on
  **both** panels with a satisfying pop; a wrong guess costs 5 seconds.
- The counter always shows how many differences remain, and the dots fill in as
  you find them.
- Three scenes, rising difficulty: 7 differences in the harbour, 9 in the
  market, 11 in the greenhouse — colour swaps, vanished objects, moved signs,
  a cat that is only sometimes there.
- A countdown bar drains as you hunt; finishing fast with few mistakes earns
  three stars. Hints (3 per scene, −15s each) pulse a ring near one unfound
  difference without giving it away.
- Keyboard fully supported: arrow keys / WASD move the twin crosshairs,
  Enter or Space marks a spot, H hints, P pauses, M mutes, 1–3 switch scene.
- Sound is synthesized live with WebAudio — soft chimes for finds, a dull
  thunk for misses, a little arpeggio when a scene is cleared.

## Structure

- `game/index.html` + `game/style.css` — the page and its harbour-poster styling
- `game/src/paint.js` — shared hand-drawn canvas primitives (paper grain, wobbly lines)
- `game/src/scene-harbour.js`, `scene-market.js`, `scene-greenhouse.js` — each
  scene painted twice from one source, with its difference list
- `game/src/main.js` — game state, timer, markers, hints, keyboard and mouse
- `game/src/audio.js` — WebAudio chimes, no audio files
- `main.ts` — hands `game/` and `screenshots/` in and builds the dossier

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
