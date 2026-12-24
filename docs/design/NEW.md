# Making something Recova does not have yet

A new part is welcome when nothing here can do the job. It is the last choice, because each one is something every
app has to carry.

## 1. Check that it is new

Go down this list and stop at the first yes.

1. Does a part in [COMPONENTS.md](./COMPONENTS.md) already do it? Use it.
2. Would two parts together do it? Put them together.
3. Would one more choice on an existing part do it, such as a new `tone`? Add that.
4. Is it only for one screen? Build it in that app from Recova's values, and do not name it `Recova…`.
5. Will two screens or two apps need it? Then it is a new part. Carry on.

## 2. Say what it is

Write these before drawing or coding anything. If one is hard to answer, the idea is not ready.

- What someone is trying to do, in one sentence.
- What they see first, second and third.
- When to use it, and the closest part it must not be confused with.
- Its name: `Recova` and the plainest word for it. `RecovaTimeline`, not `RecovaEventStreamViewer`.

## 3. Build it from what is here

| Decision | How to make it |
|---|---|
| Colour | Its surface: on the page it is `surface-open`; inside a card it is `surface-canvas`. Chosen is harbour with mint. Nothing gets a colour of its own |
| Corner | The nearest size in the table by how big it is: small 9, control 14 to 16, tile 18, field 20, block 22 to 26, card 28. Inside another thing: the outer corner minus the gap |
| Space | Inside a small thing 8 to 10, inside a card 14 to 18, between groups 28 to 34. Only numbers from the table |
| Height | Touched: at least 44. A row: 64. A field: 60 |
| Words | One of the styles in [VALUES.md](./VALUES.md). One large, the rest `row`, `small` or `note` |
| Icon | From `recova-ui/icons`, at 18, 20 or 22. In a tile: 42, corner 14 |
| Movement | Moving between choices: the `slide` spring. Arriving: `rise`. Leaving: `fall`. Touch: 0.97. Nothing loops |
| Depth | The `card` shadow or none. Never a border and a shadow |

**When no number fits,** use the nearest one and look at it. If it is truly wrong, the table is missing something: propose
the value in the same pull request, with the reason and a picture. Never leave a one-off number behind.

**When it is a new kind of idea,** such as a game, a map, a camera or a watch face, keep these five and be free with the
rest: Recova's colours, Montserrat, one large thing, the shapes in the corner table, and movement that starts and ends
softly. The most Recova-like answer is usually the one with a person or a picture in it and the fewest words.

## 4. Give it every state

Resting, touched, focused, chosen, off, busy, empty, wrong, one item, a hundred, a very long name. Light and dark. 320, 375
and 1366 wide. Largest text. Less movement. Only a keyboard. Only a screen reader. Leave out only what cannot happen.

## 5. Add it to the system

All of this goes in one pull request to `RecovaIT/recova-packages`:

1. The code, exported by name from `kit/src/components/recova/index.tsx`, with styles in `kit/src/app/recova-parts.css`.
2. Its entry in `design/components.mjs`: every size, state and movement, when not to use it, how it is on a phone app,
   and an example. `node design/build.mjs` fails if an entry is missing.
3. An example of it on the design page, `kit/src/components/recova/Gallery.tsx`.
4. Pictures in light and dark, on a phone and a computer.
5. `node kit/sync.mjs ../<app>` for each app that needs it.

Someone who has never seen it should be able to build it on another platform from its entry alone. If they would need to
ask you anything, the entry is not finished.
