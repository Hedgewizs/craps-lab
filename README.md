# Craps Lab — Phase 7A

Single-side professional felt, ergonomics and explicit rule modes for the
Full-Table Simulator. No third-party branding or copy. Local-only work.

## What is modeled

The simulator exposes three explicit modes. The page always prints the actual
engine settings (mode, table min/max, odds, field pay, buy vig) under the mode
buttons, so the preset is never silently relabeled.

| Mode | Dark side | Place numbers | Default odds | Notes |
| --- | --- | --- | --- | --- |
| Standard 3-4-5× | Yes | 4,5,6,8,9,10 | 3-4-5× | Pass, Don't Pass Bar 12, Come/DC, Field 2x/3x, separate Place/Buy/Lay, hardways, compact props |
| Crapless | No | 2,3,4,5,6,8,9,10,11,12 | 2× | No Don't Pass/Don't Come/Lay; 2/3/11/12 are point numbers; 3-4-5× maps 2/3/11/12 to 3× |
| Bubble | Yes | 4,5,6,8,9,10 | 3-4-5× | Modeled as a standard single-side machine with the configured table limits; ATS/Fire/Repeater are not shown on the felt |

The odds selector offers 1×, 2×, 3-4-5× and 10×. Odds are only offered on
eligible active Pass/Come (and Don't Pass/Don't Come) bets. The 3-4-5× mapping
is 3× on 4/10, 4× on 5/9, 5× on 6/8; on crapless 2/3/11/12 use 3×.

## Ergonomics

- Sticky chip denomination (persisted in `localStorage`).
- Undo, Clear, Rebet, 2×, ROLL. 2× presses each existing Place/Buy/Hardway
  stack in place (one stack per number, no duplicates); Undo reverts the press
  to the prior amount before taking down a whole bet.
- Right-click a bet to remove it; the accessible Remove mode does the same
  with a visible toggle and `aria-pressed`.
- Working/Off toggle on Place/Buy/Hardway bets with real settlement:
  working bets lose on a seven-out, off bets are returned. Declared-working
  Place/Buy/Hardway bets also settle on the come-out when `comeoutWorking` is
  enabled (the simulator enables it).
- Roll ticker and 2–12 dice distribution update from the actual roll history.
- Edge/cost badges are per bet and amount-aware (`betEdge`), not one blanket
  vig. Buy/Lay use the actual vig, unit rounding and $1 minimum; Field uses
  the selected 2x/3x pay table.

## Tests

```sh
node tests/phase7a.test.js   # deterministic engine, edges, modes, odds, settlement
node tests/smoke.js          # responsive browser smoke (Playwright)
```

The smoke test expects a local server at
`http://127.0.0.1:8808/craps-lab` (override with `CRAPS_BASE`).

## Compatibility

`runSession`/`runBatch` defaults are unchanged. The new `comeoutWorking`,
`exactEdge` and `layOddsVig` options are opt-in; the simulator enables
`comeoutWorking` and `exactEdge`, while batch pages keep their historical
results. Locale files are untouched; the new strings live in `table.js`.
