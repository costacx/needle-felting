# Needle Felting

**A needle felting animation skill for AI agents.** Soft wool characters built from thousands of fibres, fuzzy edges, felt leaves and a miniature set. All in code: no image generator, no filter, no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A needle pokes a loose ball of wool until it becomes a robot; a flower and a mushroom grow, a bee flies in, and a felt curtain closes"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A needle pokes a ball of loose wool, and with every jab it gets firmer and squarer until it is a head. The face comes next, and the head jumps up. In the second row it already stands on its new body while a flower and a mushroom grow and a bee comes to visit. Then two sheets of felt close like a curtain, and the robot signs in front of them.

## Install

```bash
npx skills add costacx/needle-felting
```

Or copy `skills/needle-felting/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the needle-felting skill. Make a vertical 8-second video: a loose ball of orange wool is poked by a needle until it becomes a sleeping fox. Then it opens one eye and yawns. Autumn leaves of flat felt around it.

> Use the needle-felting skill. Turn my logo into fluffy wool letters that pop in one by one on a sheet of navy felt. 4 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/needle-felting/MANUAL.md). Fibres, edges, volume and light are in the [style reference](skills/needle-felting/references/style.md).

## How a character is built

<p align="center"><img src="media/build-up.jpg" width="700" alt="A hedgehog in six numbered steps, from flat paper shapes to a finished wool character in an autumn set"></p>

1. Break the character into simple shapes, one colour each. Every shape will be a separate piece.
2. Start from loose wool, with stray fibres everywhere.
3. Felt it. Each piece becomes a firm volume, and throws a shadow on the one behind.
4. Give each part its material: curly yarn for the back, combed wool for the face, patches of dyed wool.
5. Add the small things at the end: a leaf of flat felt, the ear, the nose, a glass bead for the eye.
6. Put it on the set, between things out of focus and things that are close.

## What it does

- **Any silhouette becomes wool:** it gets volume, thousands of combed fibres, needle marks and a halo of fuzz.
- **Three materials:** round felted wool, flat sheets of felt with creases, and curly yarn.
- **From raw wool to character:** loose fibres that tighten with every jab of the needle.
- **Fuzz that breathes**, as in real stop-motion, because each piece has several versions of its fibres.
- **Fat wool lettering**, letter by letter.
- **Miniature look:** out-of-focus garden, soft shadows and warm light.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The needle shaping a ball of loose wool](media/frame-1.jpg) | ![The finished robot in the garden, with the bee](media/frame-2.jpg) | ![The signature on a felt curtain](media/frame-3.jpg) |

## Second example: First Snow

<p align="center"><img src="media/fox.webp" width="300" alt="A wool fox with a striped scarf trots through a snowy forest, jumps over a log, sneezes when a snowflake lands on its nose, and looks out of a heap of snow"></p>

<p align="center"><a href="media/fox.mp4">Watch the full video with sound</a></p>

The same wool, on the move. In the garden everything happens in one place; here the fox trots and jumps over a log while hills, trees and snow slide past, each layer at its own speed. The legs, the tail and the scarf are separate pieces that turn at the joint. A snowflake on the nose brings a sneeze, and the sneeze brings down all the snow for the signature.

| | | |
|---|---|---|
| ![The fox jumping over a snowy log](media/fox-frame-1.jpg) | ![The fox with a snowflake on its nose, in front of a robin](media/fox-frame-2.jpg) | ![The fox looking out of the snow with the robin on its head, and the signature](media/fox-frame-3.jpg) |

All ten moments are in its [storyboard](media/fox-storyboard.jpg), and the code is in [`fox.js`](skills/needle-felting/assets/fox.js).

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/needle-felting/scripts/requirements.txt
python3 skills/needle-felting/scripts/capture.py skills/needle-felting/assets sheet   # contact sheet
python3 skills/needle-felting/scripts/capture.py skills/needle-felting/assets video   # 1080x1920 MP4
```

For the second example, a fox in the snow, add `--page fox.html` to either command.

To play it live, run `python3 -m http.server -d skills/needle-felting/assets` and open `http://localhost:8000`. It needs a few seconds to make the wool.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com). Same family: [pixel-art](https://github.com/costacx/pixel-art), [linocut](https://github.com/costacx/linocut), [cubism](https://github.com/costacx/cubism) and [claymation](https://github.com/costacx/claymation).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
