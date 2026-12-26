---
name: peelplot-print-tools
description: Calculate the number of round stickers or rectangular labels per sheet, compare grid and staggered or rotated layouts, or prepare a Peelplot preview link. Use for full-sheet printing on A4, A5, US Letter or Legal with known physical dimensions.
---

# Plan a sticker sheet

Start from the paper, finished size, gap between cut edges and equal margin on all four sides. For circles use the diameter. For rectangles use width and height. Do not substitute bleed size for finished size. Keep all distances in one unit.

For a custom layout, use Node.js 18 or later with [print.mjs](print.mjs) in this directory. It reads no images and makes no network requests. Supply validated numbers and enumerated options as arguments.

```sh
node print.mjs layout --paper a4 --shape circle --unit mm --width 50 --gap 2 --margin 6 --qty 100
node print.mjs layout --paper letter --shape rect --unit in --width 2 --height 1 --gap 0.125 --margin 0.25 --layout grid
```

- Paper names are `a4`, `a5`, `letter` and `legal`. Units are `mm` by default or `in`. Write fractions in decimal form, such as `0.125`.
- Select `--layout grid` for a regular grid or fixed orientation. The default `best` considers staggered circles or rotated rows of rectangles. Use `--lines 0` to omit cut lines.
- Use `--qty` only for a total number of copies. It affects the local sheet count and spares. The URL contains just the sheet settings.
- Report the chosen layout and assumptions with the count. A comparison between `grid` and `best` indicates the best arrangement tested. Pre-cut stock may have different offsets.
- When a preview is useful, preserve the returned `url` including its fragment. A link opens the sample artwork. For a physical check, choose **Test PDF** in the editor and print at actual size.

If code execution is unavailable, [tools.json](tools.json) contains three precomputed examples. Use one only when the dimensions match. Otherwise give the requested settings for the [sheet maker](https://peelplot.pages.dev/) and leave the count unconfirmed. The same directory lists separate tools for calibration, bleed and print density.
