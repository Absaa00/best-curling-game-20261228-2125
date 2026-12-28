# 🥌 BUTTONBORN: sweep 16 stones through 8 ends, curl 5 spin grades around 5 guards, smash 3 rival skips and steal the hammer on 3 ice sheets

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/Absaa00/best-curling-game-20261228-2125/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/Absaa00/best-curling-game-20261228-2125/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

[![make.fun](https://img.shields.io/badge/make.fun-best--curling--game-blue)](https://make.fun/bounty/best-curling-game-20261228-2125)

Built for the [make.fun](https://make.fun) competition
**"Make the best curling game"**
([best-curling-game-20261228-2125](https://make.fun/bounty/best-curling-game-20261228-2125)).

An original, complete curling game in one static page — no network
requests, keyboard + mouse, procedural WebAudio sound.

## The game

- **8 ends, 16 stones per end** (8 each), official scoring: only the
  team closest to the button scores, one point per stone inside the
  opponent's best.
- **Real sheet physics**: ice friction on 3 rotating ice conditions
  (keen / pebbled / heavy), rotation **curl** in 5 spin grades that
  bites harder as the stone slows, and **sweeping** that melts a film
  of water — the stone runs straighter and longer while your sweepers
  scrub and stamina drains.
- **Elastic granite collisions** with momentum transfer, takeouts,
  freezes, guards, the **hog line** (short untouched stone is pulled),
  the **free-guard zone** (early guard removal restores the stones),
  and the **hammer** passing to the team that did not score.
- **3 rival skips** with different temperaments — Pippa Frost's gentle
  draws, Marlowe Vane's heavy takeouts, the Buttonwitch's ruthless
  freezes — who read the house and call draws, guards, or takeouts.
- Dense HUD: end, hammer, score, counting stones, stones remaining,
  per-end scoreboard, shot log, match stats, power/spin/sweep meters.
- Scripted demo staging (`game/index.html?demo=1` … `?demo=4`) plays
  mid/late-game states — sweeping draws, a takeout impact, the
  end-8 hammer stone — for screenshots.

## Controls

| Input | Action |
|---|---|
| Mouse | aim the broom target |
| Wheel / W / S | throwing power |
| Q / E | spin (curl left / right) |
| 1 / 2 / 3 | draw / guard / takeout weight (or pick a skip before throwing) |
| Space / click | throw the stone |
| Hold mouse / Space | sweep while your stone runs |
| R | restart the match |

## Run it

Open `game/index.html` in desktop Chrome. To build the dossier
(Node 22.18+):

```sh
node main.ts   # writes dossier.json (or into $MAKEFUN_OUTPUT_DIR)
```

## License

MIT — see [LICENSE](LICENSE).
