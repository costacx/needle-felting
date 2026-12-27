# Mini manual

## 1. Make your first felt scene

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, pop } from './stage.js';
import { wool, place, at, oval, path, roll, leaf, letters, bead, backdrop } from './felt.js';

// 1. the pieces, made once, where they go in the finished picture
const HILL = wool(path('M-20 960Q200 850 420 920Q600 970 740 900L740 1300L-20 1300Z'), '#6f9a3f', { round: 80, flat: 1, bumps: 12, versions: 1 });
const FLEECE = wool((q) => { for (let i = 0; i < 11; i++) oval(360 + 130 * Math.cos(i * 0.571), 800 + 82 * Math.sin(i * 0.571), 62)(q); oval(360, 800, 150, 95)(q); }, '#f6ead2', { round: 80, bumps: 15, fuzz: 1.6 });
const LEGS = [270, 325, 400, 455].map((x) => wool(roll(`M${x} 870L${x} 985`, 30), '#3c2f36', { round: 16 }));
const FACE = wool(oval(212, 770, 56, 70, 0.25), '#3c2f36', { round: 56 }), EARS = [[258, 716, 0.6], [160, 730, 2.4]].map(([x, y, r]) => wool(oval(x, y, 36, 17, r), '#4d3b42', { round: 16 }));
const GRASS = [40, 130, 560, 640, 700].map((x, i) => [leaf(x, 1310, x + 30 * Math.sin(i * 2), 1010 + 30 * (i % 3), 20, ['#4e7a3a', '#8aa63e'][i % 2], { bend: 14 }), x]);
const TITLE = letters('BAA!', 360, 400, 210, ['#f0705a', '#f7b13c', '#5cbfa5', '#f29ab5'], { gap: 0.1 });

// 2. every pose: place them, back to front
function paint(g, t) {
  backdrop({ top: '#9fd0e6', middle: '#cfe3c0', bottom: '#6f9a3f', blades: ['#a9c86a', '#8fb85c', '#c4d98a'], spots: [[600, 240, 60, '#fff3c9']] });
  place(HILL);
  const hop = Math.abs(Math.sin(t * 4)) * 26, land = hop < 5 ? 0.95 : 1;
  at(360, 985 - hop, () => at(-360, -985, () => {                     // the whole sheep squashes when it lands
    LEGS.forEach((p) => place(p)); place(FLEECE);
    EARS.forEach((p, i) => place(p, { px: 210, py: 740, r: 0.1 * Math.sin(t * 8 + i) }));
    place(FACE); bead(192, 760, 7); bead(228, 756, 7);
  }), { sy: land, sx: 2 - land });
  GRASS.forEach(([p, x], i) => place(p, { px: x, py: 1310, r: 0.05 * Math.sin(t * 2 + i) }));
  TITLE.forEach(({ piece }, i) => place(piece, { s: pop(t, 0.3 + i * 0.12), r: 0.03 * Math.sin(t * 3 + i) }));
}
run({ paint, dur: 4, sounds: [[0.3, 'pop'], [0.42, 'pop'], [0.54, 'pop'], [0.66, 'pop'], [0.8, 'thud', 0.5], [1.57, 'thud', 0.5], [2.36, 'thud', 0.5], [3.14, 'thud', 0.5]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.5 1.2 3`. Render it: `python3 scripts/capture.py FOLDER video`.

The set is always 720 wide and 1280 tall, with (0, 0) at the top left. Angles are in radians.

## 2. The tools

**Make a piece** (once, outside `paint`)

| Tool | What it makes |
|---|---|
| `wool(silhouette, color, options)` | a piece of felted wool |
| `leaf(x, y, X, Y, half width, color, {bend})` | a leaf cut from a sheet of felt, from the base to the tip |
| `moss([[x, y, r], …], colors)` | clumps of curly yarn |
| `letters(text, x, y, size, colors, {gap, tilt, font})` | fat letters; each one is a piece you can move |

**Silhouettes:** `oval(x, y, a, b, turn)` · `box(x, y, w, h, corner)` · `path('M…Z')` · `roll('M…', width)` for arms and stems · `lump(x, y, rx, ry, k)` from a lumpy ball (0) to a rounded box (1) · or your own `(q) => { … }` that paints on a canvas.

**Options of `wool`**

| Option | What it does |
|---|---|
| `round` | how far the edge curves. Half of the width gives a ball; 10 or less, a cushion |
| `flat: 1` | a sheet of felt, with short tangled fibres |
| `fuzz` | hair on the edge: 0 none, 1 normal, 2 very fluffy |
| `dir: (x, y) => angle` | combs the fibres |
| `bumps` | boucle yarn; the number is the size of each curl |
| `loose` | raw wool with long stray fibres, 0 to 1 |
| `tint: (x, y) => color` | stripes and patches |
| `fold: (x, y) => light` | creases, from -0.3 to 0.3 |
| `blur` | out of focus |
| `shadow`, `drop: [x, y, blur]` | its shadow |
| `versions` | how many versions of the fuzz: 3 looks alive, 1 is still and quicker |

**Place it** (in every pose)

| Tool | What it does |
|---|---|
| `place(piece, {x, y, r, s, sx, sy, px, py})` | moves, turns and sizes a piece. It turns and grows from (`px`, `py`) |
| `at(x, y, fn, {r, s, sx, sy})` | the same for everything placed inside `fn` |
| `backdrop({top, middle, bottom, blades, spots})` | an out-of-focus garden |
| `bead(x, y, r)` · `needle(x, y)` | shiny eye · felting needle, by its tip |

In `run()`, `boil` is how many times a second the fuzz changes, and `light` is brightness, contrast and saturation.

## 3. Choose the material

| For | Use |
|---|---|
| Heads, bodies, fruit | wool, `round` about a third of the width |
| Leaves, wings, clothes, banners | `flat: 1`, `round` under 12 |
| Sheep, moss, treetops, hair | `bumps` from 8 to 16 |
| Stripes, a robin's chest | `tint` |
| Eyes, noses, dew | `bead` |
| Sky and distance | `backdrop`, and pieces with `blur` from 3 to 6 |

## 4. Prompts to copy

**A character**
> Use the needle-felting skill. Make a vertical 8-second video: a loose ball of orange wool is poked by a needle until it becomes a sleeping fox. Then it opens one eye and yawns. Autumn leaves of flat felt around it.

**A shop**
> Use the needle-felting skill. My shop sells baby clothes. A felt stork carries a small bundle over soft clouds and leaves it next to the words "NEW COLLECTION". 6 seconds, soft pastel colours.

**A logo**
> Use the needle-felting skill. Turn my logo into fluffy wool letters that pop in one by one on a sheet of navy felt. 4 seconds, 1080x1920.

**A story**
> Use the needle-felting skill. Tell this in three scenes of 4 seconds each: a caterpillar eats a leaf, it wraps itself in yarn, and a butterfly comes out. Change scene with a felt curtain.

**A still**
> Use the needle-felting skill. One vertical picture for a birthday card: a wool elephant holding three balloons, with the name "LEO" in fat letters.

To correct a result, name the piece: "fluffier tail", "comb the fur downwards", "more space between the letters", "make the leaves bigger and less bent".

## 5. If it does not look right

| You see | Do this |
|---|---|
| A flat cushion | Raise `round`, and check that the piece is not `flat` |
| Plastic instead of wool | Raise `fuzz`, and use warmer, more muted colours |
| A furry animal, not felt | Lower `fuzz` to 1. Felt is dense, with only a halo of hair |
| Letters stuck together | Raise `gap`, or lower `fat` |
| Small letters that close up | `fat: 0.001`, `fuzz: 0.6` and a bigger size |
| It takes minutes to render | A piece is being made inside `paint`. Take it out |
