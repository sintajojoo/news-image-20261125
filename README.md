# Wednesday 25 November 2026 — The Day in World News

[![make.fun · news-image-20261125](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/sintajojoo/news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/sintajojoo/news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261125)

One front page that sums up Wednesday 25 November 2026: 35 stories across
6 continents — 11 featured with original drawings, a numbered world map
("Where it happened"), and an "also on" list for the rest. Every story was
reported on that day; disputed claims are attributed. Sources: AP, Reuters,
CNN. Original drawings.

## The day, in brief

- The Houthis hit Riyadh's tallest tower a second time in a week; Iran says
  naval mines struck tankers in the Strait of Hormuz and the US disputes it.
- China launches Shenzhou-24 carrying Pakistan's first astronaut; the US
  proposes new tariffs on 14 partners; Jensen Huang returns as Nvidia chief.
- 34 nations tell Russia to stop using chemical agents in Ukraine; Spain
  heads to a snap election; a tanker crash kills 31 on Cairo's ring road.

## How it was built

The front page is HTML + inline SVG (original flat illustrations and a
hand-drawn world map), rendered to a 1024&times;1024 PNG with headless
Chromium. `main.ts` (Node 22, standard library only) verifies the image
(PNG, &le;1 MiB, &le;1024&times;1024) and copies it to `/output/entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is the entry image, byte-identical on every run.
