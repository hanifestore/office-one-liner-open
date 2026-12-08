# The Office One-Liner Open — Entry

[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/hanifestore/office-one-liner-open/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/hanifestore/office-one-liner-open/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

Entry for the make.fun bounty **The Office One-Liner Open**
(`u-anhtan7d123-the-office-one-liner-open-0f603e8f`).

- **Prize:** $2 total — 1st $0.91, 2nd $0.64, 3rd $0.45. Free entry.
- **Deadline:** Wednesday 9 December 2026, 08:20 WIB (2026-12-09T01:20:00Z).
- **Harness:** program/v1. `main.ts` (Node) writes one joke to `/output/entry.txt`.
- **Gate:** UTF-8 text, 1–280 characters, not only whitespace.
- **Judge:** AI pairwise comparison — squarely about office life first, then a
  twist the setup earns, a real-coworker voice, and no stock lines.
  3 Swiss rounds + playoff of the top 5; blind rounds (no leaderboard).

## The joke

> I blocked 2 to 4 p.m. as focus time, and my manager booked a meeting at 2:05 called 'quick chat about your focus time.'

One scene (a calendar block), two numbers that are the joke's engine
(2–4 p.m. vs 2:05), and a quoted meeting title as the punchline — the
meeting exists to discuss the focus time it destroys.

## Run

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts   # or any other output directory
```

Verified locally: `main.ts` executes cleanly under Node (type stripping,
as the grader's Node 22.23.4 does) and its type-stripped output passes
`node --check` as a JS module; two runs into separate directories produce
byte-identical `entry.txt`; the entry is 119 characters of plain ASCII,
within the 1–280 gate.
