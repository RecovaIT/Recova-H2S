---
name: Recova
description: One calm, human design system for everything Recova makes, on the web, on phones and anywhere else.
colors:
  deep-harbor: "#004263"
  quiet-tide: "#d7e6ed"
  recovery-mint: "#aeff9a"
  night-ink: "#011621"
  clear-white: "#ffffff"
  open-surface: "#fafdff"
  calm-canvas: "#f0f6f9"
  subtle-surface: "#f8fbfc"
  hairline: "#e2edf2"
  steady-copy: "#4a697c"
  soft-detail: "#a8c4d4"
  slate-depth: "#2a4558"
  success: "#1a7a0a"
  danger: "#ef4444"
  warning: "#92400e"
typography:
  family: "Montserrat (self-hosted), Arial, sans-serif"
  page: "clamp(1.4rem, 5vw, 1.9rem) / 1.15 / 720 / -0.05em"
  panel: "1.1875rem / 1.25 / 700 / -0.045em"
  body: "1rem / 1.55 / 500 / -0.02em"
  small: "0.8125rem / 1.45 / 500"
  smallest: "0.75rem"
rounded: { tag: "9px", control: "14px", button: "16px", tile: "18px", field: "18px", block: "22px", card: "28px", sheet: "28px" }
spacing: [4, 6, 8, 10, 14, 18, 22, 28, 34, 48]
targets: { minimum: "44px", button: "48px", field: "60px" }
---

# The Recova design system

Everything Recova makes follows this, whoever or whatever makes it: a person or an agent, a website or a phone app. You
should not need to ask anyone how something ought to look.

| You want | Go to |
|---|---|
| The rules | This page |
| A part by name, such as `RecovaButton`, with every size | [docs/design/COMPONENTS.md](./docs/design/COMPONENTS.md) |
| An exact colour, size, corner, shadow or speed | [docs/design/VALUES.md](./docs/design/VALUES.md) |
| How to lay out a page | [docs/design/SCREENS.md](./docs/design/SCREENS.md) |
| To make something that does not exist yet | [docs/design/NEW.md](./docs/design/NEW.md) |
| A phone app | [docs/design/MOBILE.md](./docs/design/MOBILE.md) |
| To see it all live | `/design-system` in Recova-Admin |

These files are the same in every Recova repository. `RecovaIT/recova-packages` holds the master copy. Change it there,
then copy it out. When two files disagree, the most exact one is right: values, then components, then this page.

## 1. What it should feel like

A calm harbour. Someone in recovery, or someone caring for them, opens Recova on a hard day. They should know
within a few seconds how things are and what to do next.

- **People before data.** Show the person's photo. Use initials only when there is no photo.
- **One big thing, then little.** Give each view one large number, face or sentence. The rest stays quiet.
- **Few words.** Labels are a word or two. Write as you would speak to a tired friend.
- **Colour with a reason.** Mint is hope and action. Red is only for something that cannot wait.
- **Always a next step.** Every state, even an empty or broken one, says what to do now.

A plain stack of white cards full of text is a failed design, however tidy. Look at every screen before showing it,
and redo it if it is crowded, wordy, cut off or dull.

## 2. Colour

Use the tokens, never raw hex. A raw value needs a comment that says why.

| Token | Light | Use |
|---|---|---|
| `--recova-brand-deep-harbor` | `#004263` | Main buttons, the chosen item, headers with weight |
| `--recova-brand-recovery-mint` | `#aeff9a` | Text and icons on harbour, progress, small signals |
| `--recova-brand-quiet-tide` | `#d7e6ed` | Soft tiles, icon backgrounds |
| `--recova-surface-canvas` | `#f0f6f9` | The page, and quiet blocks inside a panel |
| `--recova-surface-open` | `#fafdff` | Panels, sheets, docks |
| `--recova-ink-night` | `#011621` | Words |
| `--recova-text-steady` | `#4a697c` | Supporting words |
| `--recova-link` | harbour, mint in the dark | Icons and links on a surface |
| `--recova-status-danger` | `#ef4444` | Late, urgent, broken |

- Every token has a dark value. Check each screen in both.
- `--recova-link` is the only safe colour for an icon that sits on a surface. Harbour disappears in the dark.
- Colour never works alone. Pair it with an icon or words.
- **Never print the words red, amber or green.** Say "Needs help now", "Keep an eye on" or "Doing steady".
- Overdue is solid red, with how late it is.

## 3. Type

Montserrat everywhere, self-hosted, set on `<html>`. Large words are tight (-0.045em or tighter), small ones looser.

- Sizes are in `rem`, so Settings and the browser can make them larger. Never fix a text size in `px`.
- Nothing under 0.75rem. Fields are at least 16px on touch screens, or phones zoom the page in.
- Nothing is in capitals. Headings use sentence case.
- Big is good. Huge is not. A name should fit a 320px screen without breaking mid-word.

## 4. Shape and depth

- **No pill shapes.** Only faces, dots, switches and progress tracks are fully round.
- Corners grow with the thing: tag 9, icon button 14, button 16, tile and field 18, block 22 to 26, card and sheet 28.
- One soft shadow (`--panel-shadow`) under panels. No glows and no border plus shadow together.
- 10px between related cards, 14 to 18 inside a group, 28 to 34 between groups. Nothing touches the screen edge.

## 5. The parts

Everything has a name, and the name brings the whole thing with it, colours and all:

```tsx
import { RecovaButton, RecovaCard, RecovaDock, RecovaList } from "@/components/recova";
```

[COMPONENTS.md](./docs/design/COMPONENTS.md) lists them all. Use the part before you style anything yourself. If there is
none, follow [NEW.md](./docs/design/NEW.md). Icons are in `recova-ui/icons`, one file each, and move when their button is touched.

Rules that go with them:

- **Any list a person looks through** has search and a filter. **Any list a person picks from** has them too.
- **A field looks like a field:** its name in bold above, a white box with a line around it, and an example inside. Never a grey slab.
  Show the answer where you can: a face for a person, a calendar leaf for a day, a clock for a time.
- **A list of choices never covers the form.** On a phone it rises from the bottom with the field's name on it. With more room it opens
  under its field and stays inside the pop-up it belongs to. A voice note uses `RecovaVoiceRecorder` and `RecovaVoiceNote`, never the
  browser's player.
- Put the fields people always need first. Fold the rest under "More".
- A phone gets the dock with trays. A PC gets the whole sidebar in sections.
- Sign-in pages are blue, with `RecovaWelcome`: a circle, a thin ring, the mark and one line. Never a photograph. They fill
  exactly one screen and never scroll, so long forms are asked in steps. Announcements stay off them
  unless something is badly wrong.
- The header shows the page's name. The body does not repeat it.

## 6. Movement

Things arrive the way they would in a hand: a short rise, a soft spring, under half a second. Nothing loops by itself.

- Loading shows the page's real shape. When it is ready, a shine sweeps across and uncovers it (`useSweep`).
- Ask `useReducedMotion` or `lessMotion` from `lib/device-settings`, never framer's or the media query directly.
  They also know about the switch in Settings.

## 7. Words

- Short, plain and true: "Add a patient", "That didn't save. Try again."
- No jargon, codes, exclamation marks or pressure.
- An error says what happened and the next step. An empty list says what will fill it.
- Never show a failed request as zero, and never invent data to make a screen look full.
- A setting that does nothing must not be shown.

## 8. Before you call it done

1. Look at it at 320, 375 and 1366 wide, in light and dark.
2. Nothing is cut off, squeezed, overlapping or scrolling sideways.
3. Turn on the largest text and stronger contrast in Settings and look again.
4. Every target is at least 44px, has a name, and shows focus. Text meets WCAG AA.
5. Try it with no data, a hundred items, a very long name and a failed request.
6. Ask honestly whether it is beautiful. If not, it is not finished.
