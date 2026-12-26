# Peelplot 打印工具

[打开免费排版工具](https://peelplot.pages.dev/) · [English guide](README.md) · [工具目录](tools.json) · [纯文本说明](llms.txt)

**在 A4 上印 100 枚直径 50 毫米的圆贴，需要多少张纸？** 四边各留 6 毫米，贴纸之间留 2 毫米，普通网格每页 15 枚，需 7 页。用错排每页 20 枚，只需 5 页。

[直接打开这个布局](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1)，或[下载空白试印 PDF](examples/a4-round-test.pdf)。打印选择「实际大小」或 100%，先用普通纸量一下直径，再换贴纸纸张。

[![A4 圆贴排版预览，每张纸排下 20 枚](examples/layout-preview.png)](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1)

## 常见尺寸

| 预设 | 成品 | 间隔 | 页边距 | 网格 | 优化排版 | 试印 |
| --- | --- | --- | --- | ---: | ---: | --- |
| [A4 圆贴](https://peelplot.pages.dev/#sheet=1&paper=a4&shape=circle&unit=mm&width=50&gap=2&margin=6&layout=best&lines=1) | 直径 50 毫米 | 2 毫米 | 6 毫米 | 15 | 20 | [PDF](examples/a4-round-test.pdf) |
| [美式信纸标签](https://peelplot.pages.dev/#sheet=1&paper=letter&shape=rect&unit=in&width=2&height=1&gap=0.125&margin=0.25&layout=best&lines=1) | 2 × 1 英寸 | ⅛ 英寸 | ¼ 英寸 | 27 | 35 | [PDF](examples/letter-labels-test.pdf) |
| [A5 封口贴](https://peelplot.pages.dev/#sheet=1&paper=a5&shape=circle&unit=mm&width=35&gap=2&margin=5&layout=best&lines=1) | 直径 35 毫米 | 2 毫米 | 5 毫米 | 15 | 18 | [PDF](examples/a5-round-test.pdf) |

1. 打开预设，点击 **Add artwork**，在本地选择 PNG、JPEG 或 WebP 图片。工具按顺序重复排列，最多 12 张图片。
2. **Best fit** 会尝试错排圆形或旋转部分矩形。如果标签都要同一朝向，选 **Grid**。工具只比较有限种排列，预切标签纸还要核对刀模。
3. 点 **Test PDF** 下载轮廓样张，点 **Download PDF** 导出带图版本。用 **Share layout** 可以分享尺寸和排版，链接不含原图、文件名或订单数量。

## 同一张纸上印不同数量的商品条码

[打开条码标签工具](https://peelplot.pages.dev/barcode-label-maker) · [操作示例](https://peelplot.pages.dev/print-labels-by-quantity) · [示例 CSV](examples/inventory.csv) · [排版 PDF](examples/inventory.pdf) · [对齐试印页](examples/alignment.pdf)

松木皂 8 枚、香膏 7 枚、精油 6 枚，正好印满一张 21 格 A4。第一列填 SKU，第二列填数量，第三列可填品名。把 SKU 列设为文本，保留 `000032` 开头的零。这里的 Code 128 用于内部库存管理，不会分配商品零售编码。

网页可以直接粘贴表格，中文品名由设备字体渲染。也可用 Node.js 离线生成英文标签。下面的命令按顺序生成对齐试印页和正式标签，遇到同名文件会停止。

```sh
node batch.mjs a4 examples/inventory.csv test-sheet.pdf --proof
node batch.mjs a4 examples/inventory.csv my-labels.pdf
```

纸型可选 `a4`、`letter`、`narrow`、`cut`。两种美式信纸都是 30 格，横向间距分别为 2.75 和 2.7335 英寸。先用普通纸按 100% 打印，核对标签位置，抽扫条码再批量打印。输入限 96 KiB、200 行商品和 1,000 枚标签。SKU 使用可打印 ASCII 字符。PDF 含有商品信息，请自行妥善保管。

## 双面打印对不齐

卡牌或游戏棋子的正反面有偏移时，先按实际大小、纵向、双面打印一张。选择和打印设置相同的翻边方式。

| 纸张 | 像翻书一样左右翻 | 像台历一样上下翻 |
| --- | --- | --- |
| A4 | [长边 PDF](examples/peelplot-a4-long-base.pdf) | [短边 PDF](examples/peelplot-a4-short-base.pdf) |
| 美式 Letter | [长边 PDF](examples/peelplot-letter-long-base.pdf) | [短边 PDF](examples/peelplot-letter-short-base.pdf) |

先量正反面各一条 100 毫米的线。把有格子的背面朝向自己，文字朝上，对光看透过来的黑点。按 A、B、C、D 四角记录黑点相对中心的位置，每格 1 毫米。向右、向下为正，向左、向上为负。每对数据用英文逗号分隔水平和垂直读数。

```sh
node print.mjs duplex 1,-0.5 1.5,-0.5 2,-0.5 1.5,-0.5
```

这个例子需要把背面向右移 1.5 毫米、向上移 0.5 毫米。可继续追加第二张原始样张的四组读数。如果同角两次相差超过 0.5 毫米，或平移后任一方向预计仍会偏差超过 0.5 毫米，命令会提醒检查进纸稳定性。校正范围是每轴正负 4 毫米。

[在线验证工具](https://peelplot.pages.dev/duplex-alignment-test)会把建议的位移直接写进第二份 PDF 的背面。打印验证页时不要再叠加位移。

## 其他免费工具

- 印前检查可用[图片打印尺寸与 PPI](https://peelplot.pages.dev/print-size-calculator)、[出血及安全区 SVG](https://peelplot.pages.dev/sticker-bleed-calculator)和[100 毫米打印校准方框](https://peelplot.pages.dev/printer-calibration)。
- 小店可以[比较两种排版的成本](https://peelplot.pages.dev/sticker-cost-calculator?count=15&compare=20)，也可以下载[免费樱桃感谢贴](https://peelplot.pages.dev/free-printable-thank-you-stickers)。
- 桌游可用[编号棋子制作器](https://peelplot.pages.dev/token-maker)，免费版可排 8 组、共 24 枚。还可试玩[每日渡河谜题](https://peelplot.pages.dev/lantern-ferry?puzzle=daily)和[夜航四关](https://peelplot.pages.dev/night-routes)，附带[可打印教学卡和答案](https://peelplot.pages.dev/assets/night-lessons-a4.pdf)。

[九枚棋子 PDF](examples/nine-tokens.pdf) 和[对应的遭遇记录表](examples/encounter-tracker.pdf)可直接试印。每组单独编号，记录时要同时看名称和编号。示例为美式信纸，按 100% 打印，核对下方 50 毫米标尺。使用 A4 时请在[工具页](https://peelplot.pages.dev/token-maker)改纸型后重新导出两张表。

## 给浏览器 Agent 和本地脚本

支持本地技能的 Agent 可以查看 [SKILL.md](SKILL.md)，按成品尺寸和间距计算用纸张数。运行时保留整个仓库即可，无需读取用户的图片。

[在线 JSON 目录](https://peelplot.pages.dev/tools.json)列出每个工具的功能、输入、输出、限制、示例和按钮名。也有[纯文本目录](https://peelplot.pages.dev/llms.txt)。两者都可直接读取。生成新 PDF 需要支持 JavaScript 的浏览器。分享时请保留网址中以 `#sheet=1` 开头的参数。

在仓库目录使用 Node.js 18 或更新版本即可离线计算，无需安装其他包。

```sh
node print.mjs list
node print.mjs show tokens
node print.mjs example a4-round
node print.mjs layout --paper a4 --shape circle --width 50 --gap 2 --margin 6 --qty 100
node --test print.test.mjs
```

结果包含每页数量、所需张数、余量和可直接打开的链接。尺寸默认为毫米，使用英寸时加 `--unit in`，矩形用 `--shape rect` 并指定高度 `--height`。完整参数见[英文表格](README.md#browser-agents-and-local-scripts)。

网页为英文，以上功能免费且免注册。上传的图像在本机浏览器内处理。网站使用流量统计，部分页面设置有广告位，详见[隐私说明](https://peelplot.pages.dev/privacy)。额外素材、桌游离线增强功能和夜航扩展包单独销售，本仓库不含付费文件。介绍、算法和插图使用了 AI 辅助。
