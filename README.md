# Peelplot print tools

[Open the free sheet maker](https://peelplot.pages.dev/) · [中文说明](README.zh-CN.md) · [Tool directory](tools.json) · [Plain text](llms.txt)

**How many 50 mm round stickers fit on A4?** With a 6 mm margin and a 2 mm gap, a grid holds 15. Stagger the columns and 20 fit. For an order of 100, that saves two sheets.

[Try this exact layout](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1) or [print the outlines](examples/a4-round-test.pdf) on plain paper. Choose **Actual size / 100%**. Check a circle with a ruler before using label stock.

[![A4 sheet with twenty 50 mm circles. Best fit adds five stickers.](examples/layout-preview.png)](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1)

## Start with the paper you have

| Open a layout | Finished size | Gap | Edge margin | Grid | Best fit | Test PDF |
| --- | --- | --- | --- | ---: | ---: | --- |
| [A4 round stickers](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1) | 50 mm | 2 mm | 6 mm | 15 | 20 | [A4](examples/a4-round-test.pdf) |
| [US Letter labels](https://peelplot.pages.dev/#sheet=1&paper=letter&shape=rect&unit=in&width=2&height=1&gap=0.125&margin=0.25&layout=best&lines=1) | 2 × 1 in | ⅛ in | ¼ in | 27 | 35 | [Letter](examples/letter-labels-test.pdf) |
| [A5 seals](https://peelplot.pages.dev/#sheet=1&paper=a5&shape=circle&unit=mm&width=35&gap=2&margin=5&layout=best&lines=1) | 35 mm | 2 mm | 5 mm | 15 | 18 | [A5](examples/a5-round-test.pdf) |

1. Choose a layout above. **Best fit** tries staggered circles or rotated rows of rectangles. Choose **Grid** if every label must face the same way.
2. Select **Add artwork** to use your own PNG, JPEG or WebP. The editor repeats the images in sequence. Use **Download PDF** for the illustrated page or **Test PDF** for outlines.
3. Choose **Share layout** to pass on the settings. The other person supplies their own artwork. A link contains no files, names, prices or order quantities.

The calculator checks a set of arrangements. It cannot guarantee an optimal packing or alignment with pre-cut labels. The counts assume plain sheets and the margins shown.

## Print a different number of labels for each SKU

[Barcode label maker](https://peelplot.pages.dev/barcode-label-maker) · [How to set up the spreadsheet](https://peelplot.pages.dev/print-labels-by-quantity) · [Sample CSV](examples/inventory.csv) · [21 labels on A4](examples/inventory.pdf) · [Alignment test](examples/alignment.pdf)

Eight pine soaps, seven balms and six oils fill one 21-up sheet. Keep the SKU column as text so `000032` stays intact. These Code 128 symbols carry internal inventory IDs. They do not assign a retail product identifier.

```csv
SKU,Qty,Name
PINE-01,8,Pine soap
F-204,7,Fern balm
000032,6,Sage oil
```

The [web editor](https://peelplot.pages.dev/barcode-label-maker) handles local CSV files and pasted cells. For unattended offline use, the following Node.js commands create a numbered proof and a printable PDF in new files. No install or external service is required.

```sh
node batch.mjs a4 examples/inventory.csv test-sheet.pdf --proof
node batch.mjs a4 examples/inventory.csv my-labels.pdf
```

| Stock | Labels | Width × height | Horizontal pitch |
| --- | ---: | --- | --- |
| `a4` | 21 | 63.5 × 38.1 mm | 66.04 mm |
| `letter` | 30 | 2.625 × 1 in | 2.75 in |
| `narrow` | 30 | 2.5935 × 1 in | 2.7335 in |
| `cut` | 24 | 60 × 32 mm | 64 mm |

Use `--first 4` to start at the fourth position. Use `--x -1 --y 0.5` for a 1 mm left shift and a 0.5 mm downward shift. Print a plain-paper proof at actual size, check the spacing and scan a few test labels before a larger run. Use fresh stock as directed by the manufacturer.

CSV and TSV inputs support 200 product rows, 1,000 copies in total and a 96 KiB file limit. Use printable ASCII for SKUs. Long codes that would produce narrow bars are rejected. The CLI accepts ASCII captions. Use the browser for other writing systems. The CLI prints counts without listing product data. The PDF contains the actual labels and should stay private when the source is private.

## Pick a tool by the job

| Task | Free result |
| --- | --- |
| [Fit an image into a print box](https://peelplot.pages.dev/print-size-calculator) | Fitted size and effective PPI. A 1200 × 900 image in a 4 × 4 inch box prints at 4 × 3 inches and 300 PPI. |
| [Compare print costs](https://peelplot.pages.dev/sticker-cost-calculator?count=15&compare=20) | Sheets, spares and unit cost for two different yields. Replace the example prices with your own. |
| [Diagnose a small print](https://peelplot.pages.dev/printer-calibration) | A 100 mm calibration square and a check for unequal scaling. |
| [Align card fronts and backs](https://peelplot.pages.dev/duplex-alignment-test) | A two-page target sheet and a second PDF to check the back-page offset. |
| [Set bleed and a safe area](https://peelplot.pages.dev/sticker-bleed-calculator) | An SVG guide and minimum pixel dimensions. |
| [Try a thank-you sticker](https://peelplot.pages.dev/free-printable-thank-you-stickers) | One cherry design as a transparent PNG or a ready-to-print PDF. |
| [Print RPG tokens](https://peelplot.pages.dev/token-maker) | Up to 24 numbered figures in eight groups, a tracker PDF or a transparent PNG. |
| [Play the daily ferry puzzle](https://peelplot.pages.dev/lantern-ferry?puzzle=daily) | A river crossing puzzle with an optional printable solution. |
| [Try four night crossings](https://peelplot.pages.dev/night-routes) | Four illustrated puzzles with extra rules. [A4 lessons](https://peelplot.pages.dev/assets/night-lessons-a4.pdf) and [US Letter lessons](https://peelplot.pages.dev/assets/night-lessons-letter.pdf) include answers. |

## Print a tabletop encounter

[![Token Press with two numbered fox scouts, a mushroom and an owl](examples/token-press.png)](https://peelplot.pages.dev/token-maker)

[Print nine tokens](examples/nine-tokens.pdf) · [Matching encounter tracker](examples/encounter-tracker.pdf) · [Customize in Token Press](https://peelplot.pages.dev/token-maker)

The two US Letter sheets use the same roster. Numbering starts again for each group, so **Fox scout 2** and **Night owl 2** have separate rows. Print at 100% and check the 50 mm rule. The figures are one inch across. For A4, select A4 in the editor and export the sheet and tracker from the same roster. For online play, select a single figure and save a transparent PNG.

## Fix a double-sided print

If a card back lands outside the trim line, print a single test sheet before changing the layout. Each PDF has two pages. Use portrait orientation, actual size and the same flip edge as the file.

| Paper | Turn like a book | Turn like a calendar |
| --- | --- | --- |
| A4 | [Long edge](examples/peelplot-a4-long-base.pdf) | [Short edge](examples/peelplot-a4-short-base.pdf) |
| US Letter | [Long edge](examples/peelplot-letter-long-base.pdf) | [Short edge](examples/peelplot-letter-short-base.pdf) |

Hold the **grids toward you**, upright, with light behind the sheet. Check the 100 mm bars on both faces. Each small square measures 1 mm. Write down the front dot’s position relative to the centre of each grid, A to D. Count right and down as positive. Use a period for decimals and a comma between X and Y.

```sh
node print.mjs duplex 1,-0.5 1.5,-0.5 2,-0.5 1.5,-0.5
```

The example calls for moving the back 1.5 mm right and 0.5 mm up. Append four more pairs from a second unadjusted print to compare feeding. The calculation centres the measured range on each axis and rounds to 0.1 mm. A remaining miss above 0.5 mm, or a change above 0.5 mm at one corner between sheets, returns `variable`. A shift over 4 mm returns `range`. In either case, check your printer before choosing an offset.

Use the [verification PDF tool](https://peelplot.pages.dev/duplex-alignment-test) to test the offset. It moves the back targets for you. Apply the shift just once when laying out your actual cards.

## Browser agents and local scripts

For an agent that supports local skills, [SKILL.md](SKILL.md) describes how to plan a print run with this calculator. The skill uses the files in this repository. It can calculate a yield without opening a website or reading your images.

The [live JSON directory](https://peelplot.pages.dev/tools.json) lists each task, accepted inputs, visible controls, outputs, limits, examples and direct URLs. A [short Markdown guide](https://peelplot.pages.dev/llms.txt) is also available. Both are static files. A text-only reader can return a prepared link. Rendering a sheet or saving a new PDF requires a browser with JavaScript.

For a custom size, use Node.js 18 or newer in a checkout of this repository. There are no packages to install. The local calculator uses the same layout code as the editor. It makes no network requests.

```sh
node print.mjs list
node print.mjs show tokens
node print.mjs example letter-labels
node print.mjs layout --paper a4 --shape circle --width 50 --gap 2 --margin 6 --qty 100
node --test print.test.mjs
```

The last calculation returns `perSheet` 20, `grid` 15, `best` 20, five sheets, zero spares and a `url` for the editor. Keep the fragment beginning with `#sheet=1` when sharing the URL. The optional quantity affects only the local calculation. Invalid input produces a JSON error and exit status 1.

| Setting | Accepted values |
| --- | --- |
| `--paper` | `a4`, `a5`, `letter` or `legal` |
| `--shape` | `circle` or `rect` |
| `--unit` | `mm` by default or `in` for all distances |
| `--width`, `--height` | Diameter for a circle. Width and height for a rectangle. Each finished dimension must be 5–500 mm or equivalent. |
| `--gap`, `--margin` | Required nonnegative edge-to-edge spacing and equal paper margins. A link must fit at least one sticker. |
| `--layout`, `--lines` | `best` or `grid`. Use `1` for cut lines or `0` to hide them. Defaults are `best` and `1`. |
| `--qty` | Optional positive whole number up to 1,000,000 |

## Scope and privacy

The web tools above work without an account. Images are processed in your browser. The site uses hosting and analytics services and some pages have advertising placements. See the [privacy details](https://peelplot.pages.dev/privacy).

This repository contains the layout calculator, Code 128 PDF generator, directory, examples and tests. Separate paid downloads include extra artwork, offline token features and 24 more puzzles. Those files are sold separately and are unnecessary for these examples. The guide, calculations and illustrations were developed with AI assistance.
