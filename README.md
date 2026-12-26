# Quilt Block Studio

Design a patchwork quilt block, repeat it across a bed-size quilt and get the exact fabric cutting list.

**Live site:** https://vadym-rogynskyi.github.io/quilt-block-studio/

![Screenshot of Quilt Block Studio](cover.jpg)

## What it does

- Paint squares, half-square triangles and flying geese on a 4×4 to 8×8 block
- Four symmetry modes that mirror as you paint
- Live quilt preview with rotation, sashing and border
- Cutting list with fabric yardage worked out from real seam allowances
- Twelve classic starter blocks and SVG export

## How it is built

Plain HTML, CSS and JavaScript with no framework, no build step and no tracking. Fonts are open source and hosted in this repository. To run it locally, serve the folder (for example `python3 -m http.server`) and open `index.html`.

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and text |
| `style.css` | Layout, type and color |
| `app.js` | All the behaviour specific to this site |
| `kit.js` | Small helper functions |

Built by Vadym Rogynskyi with Claude.
