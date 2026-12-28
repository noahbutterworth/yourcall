# Your Call Daily: how to write case files

Live game: https://noahbutterworth.github.io/yourcall/
Day 1 = 28 December 2026. Day N plays case number N in `cases.js`. Never edit, reorder or remove existing cases: people have already played them.

## Where new cases go
Append new case objects inside the `window.YC_CASES.push( ... );` block at the bottom of `cases.js`, separated by commas, in the order they should be played.

## Shape of a case (copy an existing one)
- `id`: short unique slug (e.g. "apollo13"). Never reuse an id or an event already in the file.
- `codename`: 1-3 word title that does NOT give away the event ("Full Steam", "The Order").
- `brief`: one dry, short line from Bellamy, the cheeky British phone mascot ("Bit of advice. Count the tents.").
- `stake`: `{ label, start, unit, headline }`. headline contains `{v}`, e.g. "{v} of 33 miners came home.". unit is a plural noun ("men", "people") or "%".
- `story`: 2-3 sentences, second person, no names, places or dates that give the event away.
- `steps`: exactly 5 decisions, in time order. Each has `when` ("Day 3 · Short label"), `setup` (1-2 sentences), `opts` and `truth`.
  - `opts`: exactly 3 options with ids "a", "b", "c". **"a" is always what really happened.** The game shuffles them.
  - Each option: `t` (2-5 word title), `s` (one short line), `cost` (whole number lost from the stake, 0 or more), `r` (result line).
  - For option "a", `r` starts with a capital letter and is short.
  - For "b" and "c", `r` starts lowercase, because the game shows it after "Under your call, ". These are clearly made-up what-ifs.
  - `truth`: what really happened, 1-2 sentences, **anonymous** ("the real crew", "the commander"): no names until the ending.
  - The total cost of the five "a" options must equal the real outcome (e.g. Titanic start 2224, real losses 1514, so 710 survive).
- `identify`: `{ options: [4 strings, CORRECT ONE FIRST], clues: [2 strings] }`. The first clue is vague, the second nearly gives it away.
- `bonus`: `{ pre, post, answer, accept }`. A garbled radio line with one hidden proper name (a ship, person, code name, place). It should be hard and should not appear anywhere earlier in the case. `accept` is a list of lowercase spellings and must include the answer.
- `ending`: 1-2 sentences of real outcome, names and dates allowed.

## Mix
- Roughly 1 in 3 cases should be ones where history made the wrong call (real choices cost lives or the stake). The rest can be smart calls or mixed.
- Vary eras, places and types: rescues, disasters, wars, expeditions, sport, science, crime, politics. Avoid anything that glorifies violence, and avoid events from the last 10 years.

## Facts
- Every `truth`, `ending`, date, number, identify answer and bonus answer must be checked against at least two reliable sources before it goes in. If a detail is disputed, leave it out or soften it ("reportedly").
- Costs on wrong options are game numbers, not claims.

## Voice
- Plain, natural British English, like a person talking. Short sentences.
- No AI clichés ("real lives", "the clock is ticking", "it's not just X, it's Y", "in a world where"), no exclamation marks, and no emojis.
- Jokes only if they're genuinely dry and short. If in doubt, leave them out.

## Before uploading
Run `node tools/validate-cases.js cases.js`. It must end with "All N cases valid".
