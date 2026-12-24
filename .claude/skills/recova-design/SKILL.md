---
name: recova-design
description: The Recova design system. Use for any work a person will see, on web or mobile, such as a page, screen, component, button, colour, layout, copy, chart, email or animation, even when the request does not mention design.
---

The paths below are from the top of the repository.

## Recova design system: follow this for anything a person will see

This covers every screen, component, colour, word, email, chart and animation, on web, mobile or anywhere else. It applies
even when the request does not mention design. Do not ask the user what something should look like: the answer is in these
files.

1. **Read first:** [`DESIGN.md`](../../../DESIGN.md) for the rules, then [`docs/design/SCREENS.md`](../../../docs/design/SCREENS.md) for the kind of
   screen you are making.
2. **Use the named parts.** Web: `import { RecovaButton, RecovaList, RecovaDock } from "@/components/recova"`. Other platforms: the
   same names in `design/recova/`. What each is for, with every size, is in [`docs/design/COMPONENTS.md`](../../../docs/design/COMPONENTS.md).
   When someone says “add a Recova button”, they mean `RecovaButton`.
3. **Use the named values.** Every colour, size, space, corner, shadow and speed is in
   [`docs/design/VALUES.md`](../../../docs/design/VALUES.md). Never write a hex colour or make up a number.
4. **Nothing fits?** Follow [`docs/design/NEW.md`](../../../docs/design/NEW.md) before making anything new.
   On a phone app, read [`docs/design/MOBILE.md`](../../../docs/design/MOBILE.md) too.
5. **Never** use the browser's or phone's own dropdowns, date pickers, alerts or spinners, pill shapes, capitals, text under 12,
   colour names for risk, made-up data, or zero for something that failed.
6. **Before you finish:** run `node scripts/recova-design.mjs`, then look at the screen at 320, 375 and 1366 wide, in light and
   dark, and work through “Before you call it done” in `DESIGN.md`.

### Where it comes from: `recova-packages`

[`RecovaIT/recova-packages`](https://github.com/RecovaIT/recova-packages) is the design system. What you need from it is already in
this repository, so there is nothing to install.

```tsx
// Do this
import { RecovaButton, RecovaCard, RecovaInput } from "@/components/recova";

<RecovaCard title="Your details">
  <RecovaInput label="Full name" value={name} onChange={(event) => setName(event.target.value)} />
  <RecovaButton onClick={save}>Save</RecovaButton>
</RecovaCard>

// Not this: <button className="rounded-full bg-[#004263] …">, <div className="rounded-2xl border bg-white …">,
// or anything from components/ui, @recova/ui, shadcn, Material or Cupertino
```

- **Changing or adding a part:** do it in `recova-packages`, run `node design/build.mjs`, then `node kit/sync.mjs ../<app>` for each app.
  `DESIGN.md`, `docs/design/`, `components/recova/`, `components/recova-ui/` and `app/recova-*.css` are copies. An edit made here
  is lost at the next copy.
- **Touching an older screen:** move the piece you are working on to the named parts, then run
  `node scripts/recova-design.mjs --settle` so it cannot slip back.
- **The check runs on every pull request** and fails when new work brings its own buttons, fields, pop-ups or colours.

### Checks: nothing is merged without them

This is for people and for AI agents alike. There are no exceptions for small changes.

1. **Before you say you are done**, run `node scripts/recova-ready.mjs`. It runs what GitHub runs: the rules, the design, types, lint,
   tests, the build, and opening the real pages. In a repository without that file, run `node scripts/recova-rules.mjs` and its tests.
2. **Open a pull request.** Never push to `main`. Fill in every part of the template, with only what you really did and saw.
3. **Merge only when “Ready to merge” and “Explained” are green.** Pending is not green. If one is red, read it, fix the cause and push again.
4. **Never** make a check pass by weakening it: no switched-off tests, no `@ts-ignore`, no `continue-on-error`, no edited copies of the
   check files, no lower standard in `allowed.json`. If a check is wrong, say so and change it in `recova-packages`.
5. If one line truly has to break a rule, end it with `recova-allow: why`, and mention it in the pull request.
