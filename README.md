# PPL — Six Days

A six-day push / pull / legs plan as an installable phone app. Built from
`ppl-plan.json` (v1.0); the plan text is loaded verbatim, not retyped.

Open it: **https://owaish11.github.io/ppl-app/**

## What it does

- Pick a day, see every exercise with sets, reps, RIR and rest.
- Tick each set as you do it; the session counter tracks where you are.
- A rest timer starts from that exercise's own rest time (pause, +30 s, skip).
- Log the weight you used; the card shows the weight and when you last used it.
- Week view: which days are done, which are left, and how many sets are ticked.
- Works offline once loaded; installs to the home screen with its own icon.

## Fat-loss adjustments carried in the app

- Conditioning: four easy 30–45 minute sessions a week (bike or incline
  treadmill) plus one interval session, all after lifting or on the rest day.
- Machine, cable and isolation work runs at 12–20 reps and 1 RIR; barbell,
  dumbbell and bodyweight compounds keep the plan's own rep ranges.
- Diet: protein 150–200 g a day, a 400–500 kcal daily deficit, one weigh-in a
  week, about 0.5 kg a week.

## Files

| file | purpose |
| --- | --- |
| `index.html` | shell |
| `styles.css` | design |
| `app.js` | plan data + app logic (plan injected from `ppl-plan.json`) |
| `manifest.webmanifest` | install metadata |
| `sw.js` | offline cache |
| root (`icon-192.png` …) | app icons (192, 512, maskable, apple-touch) |

No build step, no dependencies. Ticks, weights and the timer are stored in
`localStorage` on the device only.
