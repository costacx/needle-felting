# Style reference: needle felting

What makes a shape read as felted wool, in numbers: how dense the fibres are, what happens at the edge, how the volume is built and where the light falls. For the tools and their parameters, see [`MANUAL.md`](../MANUAL.md). All sizes are in scene units (the picture is 720 x 1280).

## 1. Fibre density

The engine lays about one fibre for every 5 square units, whatever the size of the piece. You do not choose how many there are. You choose how they lie, and that is what the eye reads as density.

| Look | How | Use it for |
|---|---|---|
| Raw wool | `loose` 0.6 to 1, `fuzz` 2 to 2.6 | the first seconds of something being made |
| Soft, just felted | `fuzz` 1.6 to 2, fibres free or combed with `dir` | tails, chicks, clouds |
| Firm felt | `fuzz` 0.8 to 1.2 | heads, bodies, letters |
| Pressed sheet | `flat: 1`, `fuzz` 0.5 to 0.9 | leaves, trees, wings, clothes |
| Curly yarn | `bumps` 8 to 17, `fuzz` 1.2 to 1.6 | scarves, moss, fleece, snow |

**Size matters.** Fibres are 4 to 15 units long and never scale with the piece. On a head 300 wide they look fine and dense; on a button 20 wide each one is a log. Below 20 units, set `fuzz` under 1.

**Direction.** Comb with `dir` whatever has a clear length: legs, tails, trunks, petals. Leave round things free. Two pieces of the same colour that touch need different directions, or they become one.

**Mix.** Put three densities in a picture. With a single one, it looks like a texture has been applied to everything.

## 2. Edges

The edge is where felt is won or lost. Look at it first.

- **A halo, not a coat.** Most hairs stand 2 to 7 units out of the edge. About one in fifteen is longer and wanders off. More than that is fur.
- **Hair against contrast.** The halo only shows if the background is lighter or darker than the piece. Put dark things in front of light ones, and the other way round.
- **Round every corner.** Nothing sharper than a radius of 6. A pointed ear is a soft point, and a star has fat arms.
- **Where two pieces meet,** the one on top keeps its halo and throws a short shadow. Never draw a line between them.
- **Colour changes inside a piece,** made with `tint`, have a hard edge. Make that edge wavy, as wool of another colour would be, or use a separate piece.

## 3. Volume

`round` is the distance from the edge at which the surface becomes flat.

| `round`, compared with half of the width | Shape |
|---|---|
| The same | a ball, a sausage |
| Two thirds | a head, a body |
| A third | a cushion, a cheek |
| Under 12 units | a sheet of felt |

- **Build with balls.** A body is one big piece and a few small ones pushed into it. If a silhouette needs more than ten points, it is two pieces.
- **Overlap by a fifth.** A leg starts well inside the body, and its top end stays hidden.
- **Nothing is thinner than 10 units.** Whiskers, beaks and stalks are fat. The smallest things are beads.
- **Order, from back to front:** far legs, tail, body, near legs, scarf, head, muzzle, nose. [`fox.js`](../assets/fox.js) has the whole list.
- **Turning a limb.** Turn it around a point inside the body, with `px` and `py`. Keep it under 0.5 radians for a walk, and up to 1 for a jump.

## 4. Light

- **One soft lamp, from the upper left.** It is fixed in the engine, so mirror a character with `sx: -1` only for a few poses: its light changes sides.
- **Shadows give the depth.** `drop` is the distance and the blur; `shadow`, how dark it is.

| Distance to what is behind | `drop` | `shadow` |
|---|---|---|
| Touching: a cheek, a button | `[2, 3, 4]` | 0.2 to 0.35 |
| A head in front of a body | `[8, 14, 16]` | 0.5 |
| Letters over the set | about a twentieth of their size | 0.55 |
| Sky, moon, blurred things | none | 0 |

- **Dark wool goes warm.** Shadows drift towards plum, never towards black.
- **White is not white.** Cream for animals, pale blue for snow, so that the light side still has somewhere to go. Pure white loses its fibres.
- **Night.** Keep the pieces in their daytime colours, and change what is behind them: deep blue, a pale glow around the moon, and a lighter horizon.

## 5. Movement

| Move | Poses at 12 per second | How |
|---|---|---|
| Trot | 9 to 12 in a cycle | diagonal legs together, body up 7 units twice a cycle |
| Jump | 9 | legs stretched, then a squash of 0.07 for one or two poses |
| Tail, scarf | slower than the legs | two pieces; the second one follows half a beat later |
| Travelling set | every pose | far 0.2, trees 0.5, ground 1, foreground 1.35 |
| Fuzz | 6 changes a second | on its own, with `versions: 3` |

Use `versions: 1` for the set and 3 for the characters: they look alive, and the ground stays quiet.

## 6. Quick test

1. **Squint:** can you count the pieces of the character?
2. **Edge:** is there a thin halo all around it, and does it show?
3. **Touch:** can you name three materials?
4. **Thickness:** is anything thinner than a pencil at that scale?
5. **Shadow:** does every piece leave one on the next?
