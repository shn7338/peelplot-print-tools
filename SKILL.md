---
name: peelplot-print-tools
description: Calculate sticker yields, compare grid and staggered or rotated layouts, prepare a Peelplot link or print Code 128 label sheets from per-SKU CSV quantities. Also use to check double-sided print alignment and calculate back-page offsets from four corner readings.
---

# Plan a sticker sheet

## Double-sided cards and game tokens

Use the [correct test sheet](README.md#fix-a-double-sided-print) for the requested paper and flip edge. Use only actual user measurements from the upright reverse, in millimetres. Count right and down as positive. If the measurements are missing, give the matching PDF and instructions. Never substitute the example readings.

Run `node print.mjs duplex` with four separate X,Y pairs in A to D order, optionally followed by four more pairs from a second uncorrected print. Report the signed movement of the back, the largest estimated remaining error on each axis and any repeat difference. If the correction is null, explain the warning. The [verification tool](https://peelplot.pages.dev/duplex-alignment-test) can put a shift on a test print. Apply it only once.

## Code 128 product labels

For a user-provided CSV or TSV with SKU, Qty and an optional Name, use [the label guide](README.md#print-a-different-number-of-labels-for-each-sku) to match the actual paper, label size and pitch. This workflow creates internal inventory labels. It cannot issue retail IDs. Preserve leading zeroes and report invalid rows without guessing a corrected value.

For ASCII product captions and a local file, `node batch.mjs a4 INPUT.csv OUTPUT.pdf` creates a new PDF. Replace `a4` with the matched stock. Use `--proof` for a numbered alignment test. Choose a new output path to avoid replacement. Report the returned sheet and copy counts and suggest an actual-size test. Keep the source and resulting PDF with the user.

For non-ASCII captions, use the [web editor](https://peelplot.pages.dev/barcode-label-maker). Its sample is for demonstration only. A URL does not contain an inventory list.

## Round and rectangular stickers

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
