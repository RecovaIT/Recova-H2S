# Every Recova value

<!-- Made by design/build.mjs in RecovaIT/recova-packages. Do not edit: change design/tokens.json there. -->

One unit is 1 CSS px at normal text size, 1 pt on iOS and 1 dp on Android. If a number you need is not here, use the
nearest one that is. Do not add a number of your own.

## Colour

| Name | Light | Dark | Use |
|---|---|---|---|
| `--recova-brand-deep-harbor` | `#004263` | `#004263` | Main buttons, the chosen item, headers with weight |
| `--recova-brand-recovery-mint` | `#aeff9a` | `#aeff9a` | Words and icons on harbour, progress, small signals. Never words on a light surface |
| `--recova-brand-quiet-tide` | `#d7e6ed` | `#203c47` | Soft tiles, icon backgrounds, empty states |
| `--recova-brand-surface` | `#004263` | `#123b49` | A large block in the brand colour |
| `--recova-surface-canvas` | `#f0f6f9` | `#081820` | The page, and quiet blocks inside a card |
| `--recova-surface-open` | `#fafdff` | `#0e242d` | Cards, sheets, docks |
| `--recova-surface-subtle` | `#f8fbfc` | `#112a34` | A quiet step between canvas and open |
| `--recova-surface-clear` | `#ffffff` | `#132b35` | The brightest surface, for something lifted |
| `--recova-ink-night` | `#011621` | `#f2f7f9` | Words |
| `--recova-text-steady` | `#4a697c` | `#b7c9d0` | Supporting words |
| `--recova-text-soft` | `#a8c4d4` | `#89a4af` | Decoration and switched-off controls. Never words on a light surface |
| `--recova-slate-depth` | `#2a4558` | `#d6e3e8` | Resting icons in the dock |
| `--recova-border-hairline` | `#e2edf2` | `#284550` | The rare line that separates |
| `--recova-link` | `#004263` | `#aeff9a` | Icons and links that sit on a surface |
| `--recova-on-brand` | `#fafdff` | `#f7fbfc` | Words on harbour |
| `--recova-on-accent` | `#011621` | `#011621` | Words on mint or caution |
| `--recova-nav-surface` | `#011621` | `#0b2028` | The sidebar |
| `--recova-nav-text` | `#fafdff` | `#dbe8ed` | Words on the sidebar |
| `--recova-chart-primary` | `#004263` | `#aeff9a` | The main line or bar in a chart |
| `--recova-status-success` | `#1a7a0a` | `#8ee18a` | Done, saved, doing steady |
| `--recova-status-warning` | `#92400e` | `#ffd27a` | Words that ask for attention |
| `--recova-status-danger` | `#ef4444` | `#ff8585` | Marks and tints for late, urgent or broken |
| `--recova-status-danger-words` | `#b91c26` | `#ff8585` | Words that say something is wrong |
| `--recova-alarm` | `#c4262e` | `#c4262e` | Solid fill for overdue and urgent, with white words |
| `--recova-caution` | `#ffbd59` | `#ffbd59` | Solid fill for keep an eye on, with on-accent words |

Checked on every build, light and dark, at 4.5 to 1 or better: ink-night on surface-canvas, ink-night on surface-open, ink-night on brand-quiet-tide, text-steady on surface-canvas, text-steady on surface-open, text-steady on brand-quiet-tide, link on surface-canvas, link on surface-open, link on brand-quiet-tide, brand-recovery-mint on brand-deep-harbor, brand-recovery-mint on brand-surface, on-brand on brand-deep-harbor, on-accent on brand-recovery-mint, on-accent on caution, surface-clear on alarm, nav-text on nav-surface, status-success on surface-open, status-warning on surface-open, status-danger-words on surface-open, status-danger-words on surface-canvas.
Use only these pairs for words.

## Type

Montserrat, bundled with the app. A phone uses the smaller size where there are two.

| Style | Size | Line height | Weight | Letter spacing | Use |
|---|---|---|---|---|---|
| `number` | 30 to 46 | 1 | 760 | -0.07em | The one big number on a screen |
| `page` | 24 to 30 | 1.12 | 760 | -0.055em | The page's name |
| `title` | 21 | 1.2 | 750 | -0.045em | The name above a list, and of a sheet |
| `card` | 19 | 1.25 | 740 | -0.04em | The name of a card |
| `field` | 16 | 1.5 | 620 | -0.02em | What someone types |
| `body` | 16 | 1.55 | 500 | -0.02em | Reading |
| `row` | 15 | 1.35 | 680 | -0.025em | The main words of a row |
| `button` | 15 | 1.35 | 650 | -0.015em | Buttons |
| `note` | 14 | 1.45 | 500 | 0em | A supporting sentence |
| `small` | 13 | 1.45 | 500 | 0em | The second line of a row, hints |
| `label` | 12 | 1.5 | 580 | 0em | The smallest label. Nothing is smaller |

On the web: `font: var(--recova-type-card); letter-spacing: var(--recova-track-card);`

## Space

| Token | Size |
|---|---|
| `--recova-gap-1` | 4 |
| `--recova-gap-2` | 6 |
| `--recova-gap-3` | 8 |
| `--recova-gap-4` | 10 |
| `--recova-gap-5` | 14 |
| `--recova-gap-6` | 18 |
| `--recova-gap-7` | 22 |
| `--recova-gap-8` | 28 |
| `--recova-gap-9` | 34 |
| `--recova-gap-10` | 48 |

## Corners

| Token | Size |
|---|---|
| `--recova-round-joined` | 6 |
| `--recova-round-tag` | 9 |
| `--recova-round-small` | 11 |
| `--recova-round-control` | 14 |
| `--recova-round-button` | 16 |
| `--recova-round-tile` | 18 |
| `--recova-round-field` | 20 |
| `--recova-round-block` | 22 |
| `--recova-round-list` | 26 |
| `--recova-round-card` | 28 |
| `--recova-round-sheet` | 28 |

A thing inside another has the outer corner minus the gap between them. A 22 block holding a tile 4 away gives 18.

## Sizes

| Token | Size |
|---|---|
| `--recova-size-touch` | 44 |
| `--recova-size-button` | 48 |
| `--recova-size-button-large` | 54 |
| `--recova-size-field` | 60 |
| `--recova-size-row` | 64 |
| `--recova-size-dock` | 62 |
| `--recova-size-icon-small` | 18 |
| `--recova-size-icon` | 20 |
| `--recova-size-icon-large` | 22 |
| `--recova-size-avatar-small` | 30 |
| `--recova-size-avatar` | 44 |
| `--recova-size-avatar-large` | 58 |
| `--recova-size-avatar-hero` | 92 |
| `--recova-size-content` | 1280 |
| `--recova-size-form` | 1080 |
| `--recova-size-sheet` | 512 |

Layouts change at 640 (two columns of cards) and 1024 (sidebar in, dock out).

## Movement

| Token | Time | Curve | Use |
|---|---|---|---|
| `--recova-move-press` | 180 ms | 0.2, 0, 0, 1 | A button giving way under a finger: scale to 0.97 |
| `--recova-move-colour` | 200 ms | 0.2, 0, 0, 1 | A colour changing |
| `--recova-move-rise` | 440 ms | 0.2, 1, 0.3, 1 | A sheet coming up |
| `--recova-move-fall` | 250 ms | 0.4, 0, 1, 1 | A sheet going away |
| `--recova-move-settle` | 460 ms | 0.16, 1, 0.3, 1 | Something finding its place, such as the dock's highlight |
| `--recova-move-sweep` | 1250 ms | 0.45, 0.05, 0.3, 1 | The shine that uncovers a loaded page |

Springs: slide (stiffness 420, damping 36) for a highlight moving between choices; drum (stiffness 760, damping 49, mass 0.75) for numbers rolling.
With reduced motion on, things fade in 150 ms or simply change.

## Depth

| Token | Down | Blur | Light | Dark | Use |
|---|---|---|---|---|---|
| `--recova-shadow-card` | 12 | 34 | #004263 at 0.07 | none | Under a card |
| `--recova-shadow-dock` | 10 | 30 | #011621 at 0.14 | #011621 at 0.5 | Under the dock |
| `--recova-shadow-sheet` | 24 | 70 | #011621 at 0.34 | #000000 at 0.5 | Under a sheet |

Behind a sheet: #011621 at 0.38, with no blur.
