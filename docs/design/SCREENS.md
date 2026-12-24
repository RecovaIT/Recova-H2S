# How Recova screens are put together

Start here when you are asked for a page. Find the closest kind, use its order, and fill it with parts from
[COMPONENTS.md](./COMPONENTS.md). Do not invent a layout for something listed here.

## What comes first

Rank everything on the screen before placing it:

1. **What cannot wait.** Someone in danger, something overdue. If there is none, this space does not exist.
2. **How things are.** One number, face or sentence. The only large thing on the screen.
3. **What to do next.** One `main` button.
4. **What helps with that.** Two or three cards at most before scrolling.
5. **Everything else** goes behind a row, a tab or a sheet.

If two things look equally important, the ranking is not finished.

## The frame

| | Phone, below 1024 | Computer, from 1024 |
|---|---|---|
| Getting around | RecovaDock, 14 above the safe area | Sidebar in `nav-surface`, in named groups that fold |
| Header | The page's name, search and notices | The same, in one row |
| Sides | 16 | 24 to 34 |
| Bottom | 110 clear, so the dock covers nothing | 34 |
| Columns | One | RecovaSplit |

Opening the current place again goes to the top.

## The kinds of screen

**Home.** What cannot wait, how things are, next step, then today. A greeting is one line. Never a wall of numbers.

**List.** RecovaCounts, RecovaBar with search and filter, chips, then RecovaList or RecovaGrid.
Thirty at a time, then “Show more”. Coming back keeps the place and the filter.

**One person.** A harbour card with a 92 face, the name, how they are and two actions. Then RecovaTabs, with one subject
in each. Never everything known about someone on one page.

**Form.** One to six fields. More than six becomes RecovaSteps. What is always needed first, the rest under “More”.
On a computer, a card beside it fills in as they type. The main button is last and full width.

**Choosing.** RecovaSheet with RecovaPickPerson for people, RecovaChoices up to five, RecovaSelect for more.

**Sure about this?** RecovaSheet. The name says what will happen, the button says the action: “End this session”.
Never “Yes”, “OK” or “Are you sure?”.

**Settings.** Named groups of RecovaSwitch and rows. Separate from the person's profile. Every setting works.

**Messages.** The list, then the thread. Theirs on `surface-open`, ours on harbour with `on-brand` words. The dock hides
inside a thread, and the box to write in stays above the keyboard.

**Charts.** One question for each chart, answered in the sentence above it. One line or bar in `chart-primary`; the rest in
tide. Name the point that matters on the chart. No grid of lines, no legend when there is one thing. A gap in what is
known is a gap in the line, never a zero. Touching a point says its value.

**Sign in.** The wordmark, one sentence, the fields, one button. Recova's own scene behind it.

**Help now.** No holding, no steps, no sign-in. The way to reach a person is the biggest thing on the screen.

## Every screen has five states

| State | What shows |
|---|---|
| Loading | RecovaWaiting in the shape of the real page, then the sweep |
| Nothing yet | RecovaEmpty, saying what will fill it and how |
| Failed | RecovaError, with a way to try again. Never a zero |
| One, and far too many | One item does not look broken. A hundred stays quick and can be searched |
| Not allowed | Leave it out, or say who can |

Design all five before calling a screen finished.
