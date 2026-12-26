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

## Pick a tool by the job

| Task | Free result |
| --- | --- |
| [Fit an image into a print box](https://peelplot.pages.dev/print-size-calculator) | Fitted size and effective PPI. A 1200 × 900 image in a 4 × 4 inch box prints at 4 × 3 inches and 300 PPI. |
| [Compare print costs](https://peelplot.pages.dev/sticker-cost-calculator?count=15&compare=20) | Sheets, spares and unit cost for two different yields. Replace the example prices with your own. |
| [Diagnose a small print](https://peelplot.pages.dev/printer-calibration) | A 100 mm calibration square and a check for unequal scaling. |
| [Set bleed and a safe area](https://peelplot.pages.dev/sticker-bleed-calculator) | An SVG guide and minimum pixel dimensions. |
| [Try a thank-you sticker](https://peelplot.pages.dev/free-printable-thank-you-stickers) | One cherry design as a transparent PNG or a ready-to-print PDF. |
| [Print RPG tokens](https://peelplot.pages.dev/token-maker) | Up to 24 numbered figures in eight groups, a tracker PDF or a transparent PNG. |
| [Play the daily ferry puzzle](https://peelplot.pages.dev/lantern-ferry?puzzle=daily) | A river crossing puzzle with an optional printable solution. |
| [Try four night crossings](https://peelplot.pages.dev/night-routes) | Four illustrated puzzles with extra rules. [A4 lessons](https://peelplot.pages.dev/assets/night-lessons-a4.pdf) and [US Letter lessons](https://peelplot.pages.dev/assets/night-lessons-letter.pdf) include answers. |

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

This repository contains the independent layout calculator, directory, examples and tests. Separate paid downloads include extra artwork, offline token features and 24 more puzzles. Those files are sold separately and are unnecessary for these examples. The guide, calculations and illustrations were developed with AI assistance.
