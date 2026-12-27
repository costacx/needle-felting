---
name: needle-felting
description: >-
  Builds needle felting animations, videos and illustrations in code: soft wool characters and lettering made of thousands
  of fibres, fuzzy edges, felt leaves, curly yarn moss and a stop-motion miniature set, exported as MP4 (vertical 9:16 or
  any size). Use when something should look like needle felting, felted wool, felt, a wool toy, yarn, plush or a handmade
  felt stop-motion, or when the user asks for fieltro, lana, lana cardada or amigurumi look. Not for real felting patterns
  or for turning a photo into wool.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Needle Felting

Felted wool is **a soft volume covered with fibres that never quite lie flat**. You give a silhouette and a colour; `assets/felt.js` puffs it up, combs thousands of fibres over it and lets the fuzz grow out of the edge. `assets/stage.js` is the set and the clock, and `assets/scene.js` a finished example. A second one, `assets/fox.js`, has an animal that walks and jumps while the set slides past: start from it for animals, journeys and snow.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Everything is a separate piece.** Head, visor, each eye, each petal. Pieces sit on top of one another and cast a small shadow.
2. **Round and simple.** Wool cannot hold sharp corners or thin details. If a part is thinner than 10 units, make it thicker or make it a bead.
3. **Two materials at least:** round wool for characters, flat felt (`flat: 1`) for leaves, wings and clothes, and curly yarn (`bumps`) for ground.
4. **Fibres follow the form:** up a trunk, out from the centre of a petal, down a cap. Use `dir`. Left free, they swirl, which suits heads and bodies.
5. **Dyed-wool colours:** warm, a little muted, five or six in total. No pure white, no pure black.
6. **It is tiny.** Out-of-focus background, near things slightly cropped, a real object such as the needle or a glass bead to show the scale.
7. **It moves by hand:** 12 poses a second, small tilts and squashes, and the fuzz changes a little all the time.

## Steps

1. **Break the subject into pieces** on a list, back to front, with a colour and a material for each one.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Define the pieces once** at the top of the file with `wool()`, in the position they have in the finished picture (720x1280).
4. **Place them in every pose** with `place()`, and move whole characters with `at()`.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. Read `references/style.md` before choosing materials, edges, volume and shadows, or when a piece looks like plastic or like fur.

## How it moves

- **Making it:** `loose` goes from 1 (raw wool) to 0 (felted), one piece per stage, with a jab of the needle between one and the next.
- **Appearing:** `s: pop(t, start)` for small pieces, and `sy` from the ground for tall ones.
- **Alive:** tilts of 0.02 to 0.05 radians with `sin(t)`, a blink every two seconds, an arm that turns at the shoulder (`px`, `py`).
- **Squash:** `sy: 0.93, sx: 1.07` for one pose when something lands or gets poked.
- **Never build a piece inside the paint function.** It takes a tenth of a second and its fibres would jump. Only placing is cheap.

## Before rendering

- [ ] The character reads as a silhouette, and its edge is fuzzy against the background.
- [ ] There are visible fibres on the light side as well as in the shade.
- [ ] Every piece throws a shadow on what is behind it.
- [ ] The letters do not touch: raise `gap` if they do.
- [ ] The background is out of focus and the foreground is sharp.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Put a wool texture over a flat drawing. The volume, the direction of the fibres and the edge are what makes it felt.
- Reproduce a character or a scene from a known film or toy. Create the user's own.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The fonts are included, so it works offline.
