# Fincher Life

An unofficial scrolling tribute to the work and life of the film director David Fincher.
One page, thirteen films, and for each film one long scroll scene drawn in code.

Live: https://ibrahimfneich.github.io/fincher-life/

It is a sister of [Nolan Life](https://ibrahimfneich.github.io/nolan-life/) and
[Villeneuve Life](https://ibrahimfneich.github.io/villeneuve-life/), and all three owe their shape to
[kubrick.life](https://kubrick.life/).

## Run it

There is no build step. Serve the folder and open it:

```
python3 -m http.server 8113 --bind 127.0.0.1
```

Then open http://127.0.0.1:8113/.

## What is where

| File | What it holds |
|:--|:--|
| `index.html` | All the text: cover, life, the music videos, the thirteen chapters, television, filmography, credits |
| `styles.css` | Layout, the type, one palette per film |
| `app.js` | The scroll engine, the numbers worked out from the page, the menu, the timecode, the release notes |
| `scenes/core.js` | The scene registry, the drawing kit, and the sound engine |
| `scenes/cover.js` | The cover: one set-up, counted from take 1 to take 99 |
| `scenes/<name>.js` | One file per film: its scroll scene and its sound |
| `assets/` | Five photographs from Wikimedia Commons, credited at the foot of the page |
| `tools/` | Two checks that run the page in a hidden browser |

| Scene file | Film |
|:--|:--|
| `fury.js` | Alien 3 |
| `seven.js` | Se7en |
| `game.js` | The Game |
| `soap.js` | Fight Club |
| `room.js` | Panic Room |
| `cipher.js` | Zodiac |
| `clock.js` | The Curious Case of Benjamin Button |
| `network.js` | The Social Network |
| `hedeby.js` | The Girl with the Dragon Tattoo |
| `amy.js` | Gone Girl |
| `mank.js` | Mank |
| `killer.js` | The Killer |
| `booth.js` | The Further Mis-Adventures of Cliff Booth |

The filmography table, the totals in the prologue and "the company he keeps" are not typed in: `app.js` works
them out from each chapter's `data-` attributes and credits. Change a chapter and they follow.

## How a scene works

A scene is pinned to the screen while the visitor scrolls through it. The scroll position, from 0 to 1, is the
only thing that drives the story, so a scene looks the same whether you scroll down, scroll back up, or jump in
from the menu. Time only moves what moves by itself: rain, a swinging bulb, a clock's hands, fire.

```js
'use strict';
{
  let K;
  function shotOne(ctx, w, h, k, t) { K.still('sky', (c) => { /* painted once */ }); /* what moves */ }
  SCENES.name = {
    len: 900,   // scroll length, in vh
    rest: .6,   // the frame drawn as a still for visitors who asked for reduced motion
    init(el, st) { K = st.k = kit(el, { label, kicker, beats }); },
    frame(p, t, el, st) { const { w, h } = st.k.size(); shots(st.k.ctx, w, h, p, t, [[0, 1, shotOne]]); st.k.beat(p); },
  };
  Sound.beds.name = function () { return this.bed(1, (k) => { /* a quiet loop */ }); };
}
```

The top comment of `scenes/core.js` has the full contract. Every scene file starts with a note on what it shows,
shot by shot. Two rules that are easy to break:

- Each scene file is strict and wrapped in a block. Without `'use strict'` a function declared in the block
  leaks out and can collide with a name in `app.js`, which stops the whole page.
- Whatever stands still in a shot goes through `K.still(key, draw)`, which paints it once and keeps it. That is
  what holds a frame under 8 ms.

## Checks

Both need Node 18 or newer and Playwright, and neither opens a window.

```
NODE_PATH=$(npm root -g) node tools/check.cjs            # the whole page: errors, missing files, sideways scroll, reduced motion
NODE_PATH=$(npm root -g) node tools/check.cjs --sound    # also starts every sound and compares their levels
NODE_PATH=$(npm root -g) node tools/shot.cjs cipher      # a contact sheet of one scene, and what a frame costs
```

## Releases

The page shows its version at the foot, with a "what is new" sheet. Every change that ships raises `VER` in
`app.js` and adds a note at the top of `NOTES`; `tools/check.cjs` fails when the two disagree.

## Credits and limits

- Not affiliated with David Fincher or with any studio or distributor of his films.
- No film stills, posters or music are used. The scenes are original drawings made by the browser, and the sound
  is synthesised there. The scene for *The Further Mis-Adventures of Cliff Booth* shows the film's premise and
  its year, not its scenes. The cipher in the *Zodiac* scene is made up.
- Photographs: Wikimedia Commons, each credited at the foot of the page with its author, its source and its
  Creative Commons licence. The copies in `assets/` are resized and carry the same licences as their originals.
- The two typefaces (Courier Prime and Newsreader; SIL Open Font License) load from Google Fonts. The page
  stores nothing on the visitor's device and has no analytics.
- There is no licence file: the code and text are not offered for reuse.
- Facts and figures come from the sources listed at the foot of the page, read in December 2026.
