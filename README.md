# OffCut

Our place, one project at a time. A small website for home projects: plans, a 3D model, car-friendly cut plans, a shopping list to tick off in store, and a build mode for your phone.

## Pages

| Page | What's on it |
|---|---|
| `index.html` | Projects home: a 3D bench at night that leans towards your cursor, spend so far, project cards |
| `projects/deck-bench/` | The deck storage bench: 3D model (open the doors, pull it apart, day or night), scroll-to-build, plan-to-built wipe, drawings, cut plans you can print, shopping list, cushion fit check, build steps |
| `projects/deck-bench/build.html` | Build mode: one step at a time on your phone, with a progress ring |

Ticks on the shopping list and build steps are saved in the browser you use, so the home page shows what's been spent and what's next.

## See it

Open `index.html` in a browser, or turn on GitHub Pages: in the repo go to **Settings → Pages**, choose **Deploy from a branch**, pick this branch and the `/ (root)` folder, and save. The site appears at `https://<your-username>.github.io/Reno/` after a minute or two.

## The bench

- 3000 long × 500 deep × 500 high to the top of the cushion
- Two 1500 boxes, all 18 mm H3.2 plywood, glued, nailed and screwed, on a plinth set back 50 mm
- Module A: shoes on a lift-out shelf, two tiers of about 160 mm, about 12 pairs
- Module B: open storage for boots and bigger things
- Top: four cushions about 640 wide in 645 gaps, and three 140 mm pine side tables
- Shopping: $438.84 at Bunnings and Trade Depot (December 2026 prices, cushions not included)

## Adding a project

1. Copy `projects/deck-bench/` to a new folder and change the words.
2. Copy `assets/js/bench-data.js` for the new project's shopping list, steps and sheets.
3. Add a card for it in `index.html`.

## Under the hood

Plain HTML, CSS and JavaScript, no build step. The 3D uses [three.js](https://threejs.org) r128, kept in `vendor/` (MIT licence, see `vendor/three-LICENSE.txt`). Fonts are Space Grotesk and Inter from Google Fonts.
