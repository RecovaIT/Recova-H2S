# Every Recova component

<!-- Made by design/build.mjs in RecovaIT/recova-packages. Do not edit: change design/components.mjs there. -->

Ask for a part by its name and you get the finished thing, colours and all:

```tsx
import { RecovaButton, RecovaCard, RecovaList } from "@/components/recova";
```

On Flutter, Swift, Kotlin or React Native, build the part once with the same name, from the exact numbers here and the
token file for your platform. See [MOBILE.md](./MOBILE.md). See the parts live at `/design-system` in Recova-Admin.

**Doing:** [RecovaButton](#recovabutton), [RecovaButtons](#recovabuttons), [RecovaIconButton](#recovaiconbutton), [RecovaLink](#recovalink), [RecovaHoldButton](#recovaholdbutton)

**Layout:** [RecovaPage](#recovapage), [RecovaBar](#recovabar), [RecovaSplit](#recovasplit), [RecovaGrid](#recovagrid), [RecovaCard](#recovacard)

**Showing:** [RecovaList](#recovalist), [RecovaListItem](#recovalistitem), [RecovaCounts](#recovacounts), [RecovaTabs](#recovatabs), [RecovaTag](#recovatag), [RecovaAvatar](#recovaavatar), [RecovaPersonCard](#recovapersoncard), [RecovaProgress](#recovaprogress), [RecovaItemCard](#recovaitemcard), [RecovaWelcome](#recovawelcome), [RecovaHero](#recovahero), [RecovaFacts](#recovafacts), [RecovaVoiceNote](#recovavoicenote), [RecovaPhoto](#recovaphoto), [RecovaLogoPicture](#recovalogopicture)

**Asking:** [RecovaFields](#recovafields), [RecovaField](#recovafield), [RecovaInput](#recovainput), [RecovaTextArea](#recovatextarea), [RecovaSelect](#recovaselect), [RecovaDate](#recovadate), [RecovaChoices](#recovachoices), [RecovaSwitch](#recovaswitch), [RecovaCheckbox](#recovacheckbox), [RecovaSlider](#recovaslider), [RecovaVoiceRecorder](#recovavoicerecorder), [RecovaSearch](#recovasearch), [useRecovaFilter](#userecovafilter), [RecovaPickPerson](#recovapickperson), [RecovaSteps](#recovasteps), [RecovaPhotoEditor](#recovaphotoeditor)

**Answering back:** [RecovaSheet](#recovasheet), [RecovaLoader](#recovaloader), [RecovaEntrance](#recovaentrance), [RecovaNotice](#recovanotice), [RecovaEmpty](#recovaempty), [RecovaError](#recovaerror), [RecovaWaiting](#recovawaiting), [RecovaHost](#recovahost)

**Getting around:** [RecovaDock](#recovadock), [RecovaRefresh](#recovarefresh), [RecovaFrame](#recovaframe), [RecovaLogo](#recovalogo)

## Doing

### RecovaButton

The button, in four looks.

- **Use it** for anything a person does. `main` is the one thing this screen is for.
- **Not** two `main` buttons on one screen, buttons in capitals, or more than three words.

| Exactly |  |
|---|---|
| Height | 48, or 54 with `large` |
| Side padding | 20 |
| Corner | 16 |
| Words | `button`: 15 / 650 / -0.015em. `large`: 16 |
| Icon | 20, 9 before the words |
| `main` | `brand-deep-harbor` with `brand-recovery-mint` words |
| `quiet` | `surface-canvas` with `ink-night` words |
| `mint` | `brand-recovery-mint` with `on-accent` words, on harbour surfaces |
| `danger` | `status-danger` at 10% with danger words |

- **States:** off is 50% see-through; `busy` puts RecovaLoader in place of the words, keeps the size and blocks a second tap; focus shows a 3 ring in `link`, 2 away.
- **Moves:** gives to 0.97 for 180 ms under a finger. Its icon moves when touched.
- **Everyone can use it:** a real button or link with words. `busy` is announced.
- **On a phone app:** full width at the bottom of a form, above the safe area, with a light tap of haptics.

```tsx
<RecovaButton icon={Plus} onClick={add}>Add a patient</RecovaButton>
<RecovaButton look="quiet" href="/patients">See everyone</RecovaButton>
<RecovaButton busy={saving} type="submit" large wide>Save</RecovaButton>
```

### RecovaButtons

Two or three buttons together.

- **Use it** at the end of a card or sheet, with `fill` so they share the width.
- **Not** for more than three. Put the rest in a sheet.

| Exactly |  |
|---|---|
| Gap | 8 |
| With `fill` | each at least 130 wide, then they stack |

- **States:** none of its own.
- **Moves:** nothing.
- **Everyone can use it:** the lesser button comes first, the main one last.
- **On a phone app:** a row with equal widths.

```tsx
<RecovaButtons fill><RecovaButton look="quiet">Not now</RecovaButton><RecovaButton>Accept</RecovaButton></RecovaButtons>
```

### RecovaIconButton

A button that is only an icon.

- **Use it** for close, filter, back, call and other icons everyone knows.
- **Not** for anything that needs explaining. Use words.

| Exactly |  |
|---|---|
| Size | 44 by 44 |
| Corner | 14 |
| Icon | 20 |
| Fill | its own colour at 9%, or harbour and mint with `strong` |

- **States:** off is 50% see-through; focus shows a 3 ring in `link`, 2 away.
- **Moves:** gives to 0.92.
- **Everyone can use it:** `label` is required, and says what it does, not what it looks like.
- **On a phone app:** the same size. Never smaller than 44.

```tsx
<RecovaIconButton icon={Phone} label="Call Ada" onClick={call} />
```

### RecovaLink

A small link in words.

- **Use it** for the lesser way forward, such as “See all”.
- **Not** for the main thing to do.

| Exactly |  |
|---|---|
| Height | 44 |
| Words | 14 / 650 in `link` |
| Icon | 18, 7 away |

- **States:** focus shows a 3 ring in `link`, 2 away.
- **Moves:** nothing.
- **Everyone can use it:** the words make sense alone. Never “Click here”.
- **On a phone app:** the same, with the full 44 height.

```tsx
<RecovaLink href="/tasks">See all tasks</RecovaLink>
```

### RecovaHoldButton

Hold it down and it fills like water.

- **Use it** for signing out, and other things that are a nuisance if touched by mistake.
- **Not** for help in a crisis. That must be instant.

| Exactly |  |
|---|---|
| Hold | 3.5 seconds |
| Wave | 7 high along the filling edge |

- **States:** letting go early drains it.
- **Moves:** the fill follows the hold. With less movement on it fills flat.
- **Everyone can use it:** holding Space or Enter works too.
- **On a phone app:** a small haptic at the start and a firm one when full.

```tsx
<RecovaHoldButton seconds={3.5} icon={<LogOut size={20} />} label="sign out" onComplete={signOut} />
```

## Layout

### RecovaPage

The body of every page.

- **Use it** around everything below the header. `form` keeps forms from growing too wide.
- **Not** nested in another.

| Exactly |  |
|---|---|
| Space between parts | 18, and 22 from 1024 |
| Edge of a phone | 16 |
| Widest | 1280, or 1080 with `form` |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** one per page, inside `main`.
- **On a phone app:** a scroll view with 16 at the sides, and 110 at the bottom so the dock never covers anything.

```tsx
<RecovaPage><RecovaBar title="Patients" />…</RecovaPage>
```

### RecovaBar

The name above a list, with its tools.

- **Use it** above any list. Search comes first, then the filter, then add.
- **Not** to repeat the page's name from the header.

| Exactly |  |
|---|---|
| Height | 44 |
| Name | `title`: 21 / 750 / -0.045em |
| Gap | 8 |

- **States:** the name fades while search is open.
- **Moves:** search grows leftwards in 280 ms.
- **Everyone can use it:** the name is a heading.
- **On a phone app:** the same row.

```tsx
<RecovaBar title="Everyone">
  <RecovaSearch value={find} onChange={setFind} label="Search patients" />{filter.button}
</RecovaBar>
```

### RecovaSplit

A wide column beside a narrow one.

- **Use it** for the main thing and what goes with it.
- **Not** for three columns.

| Exactly |  |
|---|---|
| From 1024 | 1.65 to 1, or equal with `even` |
| Gap | 14, and 18 from 1024 |
| Below 1024 | one column, wide part first |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** the reading order matches the phone.
- **On a phone app:** one column on phones, two on tablets from 1024.

```tsx
<RecovaSplit><RecovaCard title="Today">…</RecovaCard><RecovaCard title="Care team">…</RecovaCard></RecovaSplit>
```

### RecovaGrid

Cards of the same kind.

- **Use it** for people, plans or resources that deserve a card each.
- **Not** for plain rows. Use RecovaList.

| Exactly |  |
|---|---|
| Each card | at least 300 wide |
| Gap | 10, and 14 from 640 |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** same order as on screen.
- **On a phone app:** one column on phones.

```tsx
<RecovaGrid>{people.map((person) => <RecovaCard key={person.id} title={person.name}>…</RecovaCard>)}</RecovaGrid>
```

### RecovaCard

One surface with one job.

- **Use it** to hold one subject. `deep` for the most important card on the screen, `tide` for a gentle aside.
- **Not** a card inside a card, more than one `deep` on a screen, or a border.

| Exactly |  |
|---|---|
| Corner | 28 |
| Padding | 20, and 26 from 1024 |
| Space inside | 16 |
| Name | `card`: 19 / 740 / -0.04em |
| Note | 14 in `text-steady`, 3 below |
| Fill | `surface-open`, `brand-deep-harbor` or `brand-quiet-tide` |
| Shadow | `card` in light, none in dark |

- **States:** none of its own. Loading uses RecovaWaiting.
- **Moves:** nothing on hover.
- **Everyone can use it:** its name labels the region.
- **On a phone app:** the same numbers. Android uses the shadow, not elevation tint.

```tsx
<RecovaCard title="This week" note="Four check-ins" action={<RecovaIconButton icon={ArrowRight} label="Open" href="/week" />}>…</RecovaCard>
```

## Showing

### RecovaList

Rows held in one rounded block.

- **Use it** for anything a person reads down.
- **Not** lines between rows, or a table on a phone.

| Exactly |  |
|---|---|
| Block corner | 20 inside a card, 26 on the page |
| Between rows | 3 |
| Row corner | 6 |

- **States:** nothing in it: show RecovaEmpty. Loading: RecovaWaiting.
- **Moves:** nothing.
- **Everyone can use it:** a real list with a `label`.
- **On a phone app:** a lazy list. Draw only the rows on screen.

```tsx
<RecovaList label="Care team">{team.map((one) => <RecovaListItem key={one.id} face={one} title={one.name} note={one.role} href={one.link} />)}</RecovaList>
```

### RecovaListItem

One row.

- **Use it** with a face for a person, or an icon for a thing.
- **Not** more than two lines of words, or two things at the end.

| Exactly |  |
|---|---|
| Height | at least 64 |
| Padding | 11 and 14, or 14 and 18 on the page |
| Face | 44 |
| Icon tile | 42, corner 14, icon 20 in `link` |
| Gap | 14 |
| Name | `row`: 15 / 680 / -0.025em |
| Second line | `small`: 13 in `text-steady` |
| Arrow | 18, when it goes somewhere |

- **States:** a mouse over it tints it with `brand-quiet-tide` at 60%; focus shows a 2 ring in `link`, just inside.
- **Moves:** nothing.
- **Everyone can use it:** the whole row is the target.
- **On a phone app:** swipe actions are extra, never the only way.

```tsx
<RecovaListItem icon={Calendar} title="Session with Dr Bello" note="Tomorrow at 10" href="/sessions/4" />
```

### RecovaCounts

Big numbers that are also the filter.

- **Use it** at the top of a list, two to five across.
- **Not** for numbers nobody can act on, or for a request that failed.

| Exactly |  |
|---|---|
| Block | corner 26, padding 5 |
| Each | 82 high, 106 from 1024, corner 21 |
| Number | `number`: 26 to 46 / 760 / -0.07em |
| Words | 12, or 14 from 640 |

- **States:** chosen is harbour with mint. `urgent` numbers are in danger words.
- **Moves:** the highlight slides on the `slide` spring.
- **Everyone can use it:** a group of toggle buttons.
- **On a phone app:** the same, with a selection haptic.

```tsx
<RecovaCounts value={show} onChange={setShow} items={[{ key: "all", label: "Everyone", count: 42 }, { key: "help", label: "Need help", count: 3, urgent: true }]} />
```

### RecovaTabs

Sections of one page.

- **Use it** for two to five parts of the same subject.
- **Not** to go to another page. That is the dock's job.

| Exactly |  |
|---|---|
| Block | corner 20, padding 5 |
| Each | 46 high, corner 15, 16 at the sides |
| Words | 14 / 650 |
| With icons on a phone | icon over label, 58 high, words 12 |

- **States:** chosen is harbour with mint. A count sits in a 20 high tag.
- **Moves:** the highlight slides on the `slide` spring, and the chosen one scrolls into view.
- **Everyone can use it:** a group of toggle buttons.
- **On a phone app:** swiping the page changes the tab too.

```tsx
<RecovaTabs value={part} onChange={setPart} items={[{ key: "about", label: "About", icon: User }, { key: "notes", label: "Notes", icon: FileText, count: 2 }]} />
```

### RecovaTag

A word or two about how something stands.

- **Use it** for a state, beside a name.
- **Not** as a button, in capitals, or with a colour's name in it.

| Exactly |  |
|---|---|
| Height | 28 |
| Corner | 9 |
| Padding | 10 |
| Words | 13 / 620 |
| `good` | mint at 45% |
| `watch` | `caution` with `on-accent` |
| `alarm` | `alarm` with white |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** the words carry the meaning. The colour only helps.
- **On a phone app:** the same.

```tsx
<RecovaTag tone="alarm" icon={Clock}>2 days late</RecovaTag>
```

### RecovaAvatar

A person's photo, or their initials when there is none.

- **Use it** wherever a person is named.
- **Not** square, or with a made-up face.

| Exactly |  |
|---|---|
| Sizes | 30 in a line, 44 in a row, 58 to choose from, 92 at the top of a profile |
| Shape | round |
| Initials | two letters at a third of the size, never under 12 |
| Overlapping | 10 over, with a 2 ring in the surface colour |

- **States:** a photo that will not load becomes initials.
- **Moves:** nothing.
- **Everyone can use it:** hidden from screen readers, as the name is beside it.
- **On a phone app:** keep photos in a cache.

```tsx
<RecovaAvatar name="Ada Obi" src={person.photo} size={58} />
```

### RecovaPersonCard

One person as a card.

- **Use it** in a RecovaGrid, for people you look after.
- **Not** for a long plain list of names. Use RecovaList.

| Exactly |  |
|---|---|
| Padding | 20 |
| Corner | 26 |
| Face | 56, with a 3 gap and a 3 ring |
| Name | 17, weight 700 |
| Reason | 15, one or two lines |
| Readings | up to 3, 18 tall, weight 740 |

- **States:** the ring is `help`, `watch`, `steady` or `quiet`. A reading that was never given shows a dash.
- **Moves:** sinks to 0.985 when pressed. Its shadow grows under a mouse.
- **Everyone can use it:** the whole card is one link named after the person. The reason says in words what the ring shows.
- **On a phone app:** the same card.

```tsx
<RecovaPersonCard name="Ada Example" href="/patients/1" standing="watch" note="Checked in today" says="Keep an eye on them. Sleep is getting worse." readings={[{ label: "Mood", value: "6" }]} end={<>Day <b>14</b></>} />
```

### RecovaProgress

How far along something is.

- **Use it** for a plan, a goal or an upload.
- **Not** to grade a person, or without words.

| Exactly |  |
|---|---|
| Bar | 10 high, corner 5 |
| Track | `brand-quiet-tide` |
| Fill | `chart-primary` |
| Words | 14, 9 above |

- **States:** 0 shows an empty track. Unknown is not 0: leave it out.
- **Moves:** fills in 460 ms on `settle`.
- **Everyone can use it:** a progress bar with its value.
- **On a phone app:** the same.

```tsx
<RecovaProgress label="Recovery plan" value={60} note="6 of 10 steps" />
```

### RecovaItemCard

One thing as a card: a centre, a project, a form.

- **Use it** in a RecovaGrid, when each thing has a state worth seeing.
- **Not** for a person. Use RecovaPersonCard. Not for plain rows either. Use RecovaList.

| Exactly |  |
|---|---|
| Padding | 20 |
| Corner | 26 |
| Icon tile | 56, corner 18, icon 24 |
| Name | 17, weight 700 |
| Reason | 15, one or two lines |
| Readings | up to 3, 18 tall, weight 740 |

- **States:** the tile is `help`, `watch`, `steady` or `quiet`, as on a person card.
- **Moves:** sinks to 0.985 when pressed. Its shadow grows under a mouse.
- **Everyone can use it:** the whole card is one link or button named after the thing. The reason says in words what the tile shows.
- **On a phone app:** the same.

```tsx
<RecovaItemCard name="Harbour House" icon={Building2} note="Lagos" standing="watch" says="Its plan ends in 6 days" readings={[{ label: "Patients", value: 42 }]} href="/centres/1" />
```

### RecovaWelcome

The blue side of a sign-in page: night, a harbour circle, a thin mint ring, the Recova mark and one short line.

- **Use it** on every sign-in, sign-up, reset and invitation page.
- **Not** inside the app. Never swap it for a photograph or a drawing.

| Exactly |  |
|---|---|
| Page | exactly one screen, never scrolls. Put `rv-way` on the page. Ask long questions in steps |
| Height on a phone | what the form leaves, at least 98 |
| Height from 1024 | the screen less 32, corner 36, 16 from the edges |
| Line | 28 to 36, or 40 to 60 from 1024, weight 760, -0.055em |
| Logo | 150 by 27, top left |

- **States:** the same in light and dark. Wrap the word that matters in `<em>` and it turns mint.
- **Moves:** nothing.
- **Everyone can use it:** the shapes are hidden from readers.
- **On a phone app:** the same, edge to edge at the top.

```tsx
<RecovaWelcome href="/">Good care starts with <em>being heard.</em></RecovaWelcome>
```

### RecovaHero

The one big thing on a page, on harbour with two soft hills.

- **Use it** once, at the top of a page that has an answer to give.
- **Not** as decoration, or twice on a page. Never put a form in it.

| Exactly |  |
|---|---|
| Height | at least 236, or 300 from 1024 |
| Padding | 24 by 22, or 36 by 38 |
| Corner | 30 |
| Words | 30 to 50, weight 770, -0.062em |
| Small line | 15, above |
| Sentence | 16, at most 44 letters wide |

- **States:** wrap the word that matters in `<em>` and it turns mint.
- **Moves:** nothing.
- **Everyone can use it:** its words are the page's first heading.
- **On a phone app:** the same, edge to edge less 16.

```tsx
<RecovaHero small="Tuesday" title={<><em>2 centres</em> need you</>} actions={<RecovaButton look="mint" href="/centres">Look</RecovaButton>}>Their plans have ended.</RecovaHero>
```

### RecovaFacts

Names on the left, answers on the right.

- **Use it** for the details of one thing, usually in a sheet.
- **Not** for anything a person can change. Use fields.

| Exactly |  |
|---|---|
| Row | at least 50 high |
| Name | 15 in `text-steady` |
| Answer | 15, weight 660, on the right |
| Between rows | a 1 line in `border-hairline` |

- **States:** an answer that was never given is left out.
- **Moves:** nothing.
- **Everyone can use it:** a description list, so each answer is read with its name.
- **On a phone app:** the same.

```tsx
<RecovaFacts items={[["Plan", "Standard"], ["Renews", "4 March"]]} />
```

### RecovaVoiceNote

A voice note to play, with its real shape.

- **Use it** in conversations and anywhere a recording is heard.
- **Not** the browser's or phone's own player.

| Exactly |  |
|---|---|
| Play | 50 by 50, corner 17 |
| Shape | 38 bars, 34 high |
| Width | 290 at most |

- **States:** played bars are solid, the rest 30%. Starting one stops any other.
- **Moves:** the fill follows the sound.
- **Everyone can use it:** the shape is a slider that says the time. Speed is 1, 1.5 or 2.
- **On a phone app:** the same, and it keeps playing when the screen locks.

```tsx
<RecovaVoiceNote file={blob} src={address} label="Voice note from Amaka" />
```

### RecovaPhoto

Makes a face open large when it is touched, with the name under it.

- **Use it** around the face of the person a page, a sheet or a conversation is about.
- **Not** around faces inside a link, a button or a list row: there, touching opens the person.

| Exactly |  |
|---|---|
| Frame | 440 at most, corner 36. A small picture is made larger to fill it |
| Name bar | harbour, corner 24 |

- **States:** no picture, no button. It hides when the window loses focus, on Print Screen, and when printing. There is no save, no drag and no long press. The name of the person looking and the date are laid faintly over it, except on their own. A web page cannot stop every screenshot, so never promise that.
- **Moves:** rises from the bottom.
- **Everyone can use it:** the button says whose picture it is. Escape closes.
- **On a phone app:** the same, and turn screenshots off for this screen: FLAG_SECURE on Android, and cover it on iPhone when the screen is being recorded.

```tsx
<RecovaPhoto name={name} src={src}><RecovaAvatar name={name} src={src} size={92} /></RecovaPhoto>
```

### RecovaLogoPicture

A centre's logo in its frame, with no empty edge.

- **Use it** wherever a centre's own logo shows.
- **Not** for the Recova logo. Use RecovaLogo.

| Exactly |  |
|---|---|
| Nearly square | fills the frame |
| Longer than 1.6 to 1 | only from before the editor. Shown whole |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** give `alt` unless the name is beside it.
- **On a phone app:** the same.

```tsx
<RecovaLogoPicture src={centre.logo} />
```

## Asking

### RecovaFields

Fields in one or two columns.

- **Use it** around every group of fields.
- **Not** for more than six at once. Use RecovaSteps.

| Exactly |  |
|---|---|
| Each column | at least 250 wide |
| Gap | 10, and 22 between rows of a form page |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** order matches the order people think in.
- **On a phone app:** one column.

```tsx
<RecovaFields><RecovaInput label="First name" /><RecovaInput label="Last name" /></RecovaFields>
```

### RecovaField

The name above a control, the box around it and the hint below.

- **Use it** only when the control inside is one of your own, such as a file or a phone number.
- **Not** around the named fields. They have it already.

| Exactly |  |
|---|---|
| Everything | as RecovaInput |

- **States:** as RecovaInput.
- **Moves:** as RecovaInput.
- **Everyone can use it:** it is the label of what is inside.
- **On a phone app:** the same box.

```tsx
<RecovaField label="Phone" hint="With the country code"><PhoneNumber value={phone} onChange={setPhone} /></RecovaField>
```

### RecovaInput

A white box with its name above it.

- **Use it** for a short answer.
- **Not** with a placeholder in place of a label.

| Exactly |  |
|---|---|
| Name | 15 / 670 / -0.025em in `ink-night`, 9 above the box |
| Box | 60 high, corner 18, a 1.5 line in `text-steady` at 46% |
| Fill | `surface-clear`, never grey: grey looks switched off |
| What is typed | 17 / 620 / -0.025em |
| Example | 17 / 460 in `text-steady` |
| Padding | 18 each side |
| Icon | 21 in `link`, straight in the box with no tile |
| Hint | 14, 9 below |
| Between fields | 20 down, 14 across |

- **States:** typing in it: the line is `link` with a soft 4 mint edge. `error`: the line is `status-danger-words`, the fill has a hint of red, and a small sign and a few words below say what to do.
- **Moves:** the line fades in over 200 ms.
- **Everyone can use it:** the label is tied to the field, and the error is announced.
- **On a phone app:** set the right keyboard and autofill type. Never under 16, or iOS zooms the web view.

```tsx
<RecovaInput label="Email" icon={Mail} type="email" autoComplete="email" error={wrong && "Check the address"} />
```

### RecovaTextArea

Room for a longer answer.

- **Use it** for notes and messages.
- **Not** for one line.

| Exactly |  |
|---|---|
| Height | from 116, growing with the words |
| Words | 17 / 500, line 1.5 |
| The rest | as RecovaInput |

- **States:** as RecovaInput.
- **Moves:** grows as people type.
- **Everyone can use it:** as RecovaInput.
- **On a phone app:** stops growing at 40% of the screen, then scrolls.

```tsx
<RecovaTextArea label="What happened?" value={note} onChange={(event) => setNote(event.target.value)} />
```

### RecovaSelect

Choose one from a list.

- **Use it** for six choices or more.
- **Not** for people. Use RecovaPickPerson. Never the browser's own dropdown.

| Exactly |  |
|---|---|
| Field | as RecovaInput |
| Search | appears past 8 choices |
| Each choice | at least 44 high |

- **States:** chosen has a tick. Nothing found says so.
- **Moves:** opens from the field.
- **Everyone can use it:** arrow keys, typing a letter, Escape.
- **On a phone app:** a sheet from the bottom, not a system picker.

```tsx
<RecovaSelect label="Reason" value={reason} onChange={setReason} options={[{ value: "cbt", label: "Talking therapy" }]} />
```

### RecovaDate

A day, a time, or both.

- **Use it** for every date and time. `type` is `date`, `time` or `datetime-local`.
- **Not** the browser's or the phone's own picker.

| Exactly |  |
|---|---|
| Field | as RecovaInput, 68 high |
| Day | a 46 calendar leaf, corner 13: the month in mint on harbour, the number 19 / 760 below. The weekday goes under the date in 13 |
| Time | a 46 clock whose hands show the time. The part of the day goes under it in 13 |
| Each day | at least 44 |
| Drums | spin and settle on a number |

- **States:** today is marked, the chosen day is harbour with mint, days out of range are off.
- **Moves:** drums roll with weight and stop on a value. The hands of the clock turn to the new time in 600 ms.
- **Everyone can use it:** arrow keys move by day, Page Up and Down by month.
- **On a phone app:** build the same calendar and drums, with a tick of haptics for each number.

```tsx
<RecovaDate label="Starts" type="time" value={time} onChange={setTime} />
```

### RecovaChoices

A question with its answers on show.

- **Use it** for two to five short answers.
- **Not** for more than six.

| Exactly |  |
|---|---|
| Each answer | at least 58 high, corner 18, white with the same line as a field |
| Gap | 8 |
| Question | 15 / 670, 9 above |
| Answer | 15 / 650, with a 13 note |

- **States:** chosen is harbour with mint. An error outlines every answer.
- **Moves:** colour changes in 200 ms.
- **Everyone can use it:** radio buttons in a named group.
- **On a phone app:** a selection haptic.

```tsx
<RecovaChoices label="How will you meet?" value={how} onChange={setHow} items={[{ value: "video", label: "Video" }, { value: "person", label: "In person" }]} />
```

### RecovaSwitch

Something you turn on or off.

- **Use it** for a setting that works straight away. Several sit under each other with a hairline between.
- **Not** for something that needs saving. Use a checkbox.

| Exactly |  |
|---|---|
| Row | at least 68 high, straight on the card with no fill |
| Switch | 54 by 32, corner 11 |
| Knob | 24, corner 8, 4 from the edge |
| On | `brand-deep-harbor` with a mint knob |
| Off | `text-soft` with a white knob |

- **States:** cannot be used: 60% see-through, with a note that says why.
- **Moves:** the knob springs across in 300 ms.
- **Everyone can use it:** the words are part of the target.
- **On a phone app:** ours, not the system switch.

```tsx
<RecovaSwitch label="Evening reminder" note="At 8 every night" checked={on} onChange={setOn} />
```

### RecovaCheckbox

One thing to tick.

- **Use it** for agreeing, or picking several.
- **Not** for one of a few. Use RecovaChoices.

| Exactly |  |
|---|---|
| Row | 48 high |
| Gap | 14 |
| Empty | an open outline |
| Ticked | filled mint with a dark tick |

- **States:** partly ticked shows a dash; focus shows a 3 ring in `link`, 2 away.
- **Moves:** the tick draws itself.
- **Everyone can use it:** Space works.
- **On a phone app:** the same, not the system's.

```tsx
<RecovaCheckbox label="I agree to share this" checked={yes} onChange={(event) => setYes(event.target.checked)} />
```

### RecovaSlider

A number on a scale.

- **Use it** for how someone feels, from 0 to 10.
- **Not** for an exact number.

| Exactly |  |
|---|---|
| Target | 44 high |
| Number | rolls above the thumb |
| Ends | 13, in words |

- **States:** not answered yet shows a dash, never 0.
- **Moves:** follows the finger at once. The number rolls on the `drum` spring.
- **Everyone can use it:** arrow keys. Says the number and what it means.
- **On a phone app:** a haptic on each whole number.

```tsx
<RecovaSlider label="How strong is the craving?" min={0} max={10} value={level} onChange={(event) => setLevel(event.target.valueAsNumber)} ends={["None", "Very strong"]} />
```

### RecovaVoiceRecorder

What shows while someone records a voice note: their voice moving and the time, then delete, pause and send. Paused, they can listen to it and carry on.

- **Use it** in place of the message box while the microphone is on.
- **Not** beside an open message box, or with a separate screen to listen first.

| Exactly |  |
|---|---|
| Card | corner 26, harbour. It never grows with the sound |
| Time | 28, bold |
| Voice | 52 high, bars 3 wide with 3 between, cut off softly on the left |
| Buttons | 52 high, corner 17: a 52 bin, then Pause and Send. Send is mint |
| Paused | RecovaVoiceNote takes the place of the bars, and Pause becomes Carry on |

- **States:** after 4 seconds of silence it says it cannot hear. It pauses by itself at 5 minutes. The microphone hears nothing while paused.
- **Moves:** rises 14 in 340 ms. The bars follow the real voice. The buttons keep their size.
- **Everyone can use it:** every button says what it does. Recording and paused are announced.
- **On a phone app:** the same. Ask for the microphone only when the button is pressed.

```tsx
<RecovaVoiceRecorder stream={stream} seconds={seconds} paused={paused} clip={clip} onDelete={drop} onPause={pause} onResume={resume} onSend={send} />
```

### RecovaSearch

Search that rests as one icon.

- **Use it** at the right of RecovaBar, on every page with a list.
- **Not** as an open box taking up the page.

| Exactly |  |
|---|---|
| Resting | 44 by 44 |
| Open | up to 380 wide |

- **States:** stays open while it has words.
- **Moves:** opens in 280 ms.
- **Everyone can use it:** Escape clears and closes it.
- **On a phone app:** the same, and it closes when the list is scrolled.

```tsx
<RecovaSearch value={find} onChange={setFind} label="Search patients" />
```

### useRecovaFilter

A filter for any list: one button, one sheet, live counts.

- **Use it** beside search on every list a person looks through.
- **Not** a row of dropdowns.

| Exactly |  |
|---|---|
| Button | 44, with a count when on |
| Sheet | up to 88% of the screen, 640 wide at most |
| Main button | 58 high, says how many it will show |

- **States:** what is on shows as chips that can be removed.
- **Moves:** chips spring in and out.
- **Everyone can use it:** the count is announced as it changes.
- **On a phone app:** the same sheet.

```tsx
const filter = useRecovaFilter({ name: "patients", items: people, noun: ["patient", "patients"], groups: [
  { kind: "range", key: "days", label: "Days sober", read: (one) => one.days },
] });
// filter.button beside search, {filter.chips} above the list, {filter.sheet} at the end, filter.items in the list
```

### RecovaPickPerson

Choose one person, by face.

- **Use it** whenever the answer is a person.
- **Not** a dropdown of names.

| Exactly |  |
|---|---|
| Field | as RecovaInput, 68 high, with a 44 face |
| Each person | a 48 face, a name and one note |
| Sheet | up to 82% of the screen, 560 wide at most |
| At first | 60 people, then “Show more” |

- **States:** loading, nobody found and could not load all have their own words.
- **Moves:** rises as a sheet.
- **Everyone can use it:** arrow keys move through people. Enter picks the only match.
- **On a phone app:** the same sheet.

```tsx
<RecovaPickPerson label="Patient" title="Choose a patient" items={people} show={(one) => ({ id: one.id, name: one.name, url: one.photo })} noun={["patient", "patients"]} value={who} onChange={setWho} />
```

### RecovaSteps

Where you are in a form of several steps.

- **Use it** for two to five steps.
- **Not** for one step.

| Exactly |  |
|---|---|
| Step | a 36 circle with its number, 15 / 720 |
| Path | 4 high between them, 6 clear of each circle |
| Words | 13 / 600, 7 below |

- **States:** done is harbour with a mint tick, now is mint with a soft edge, next is `brand-quiet-tide`.
- **Moves:** colour changes in 300 ms.
- **Everyone can use it:** the current step is announced. Done steps can be tapped.
- **On a phone app:** swiping back goes one step back, not out of the form.

```tsx
<RecovaSteps names={["About", "Care", "Check"]} at={step} onBack={setStep} />
```

### RecovaPhotoEditor

A pop-up between choosing a picture and saving it: move, zoom, turn, flip, brighten, and see it at the sizes people will.

- **Use it** every time a face or a centre's logo is uploaded. Check the file with `photoProblem` first.
- **Not** for a picture sent in a message, or a document.

| Exactly |  |
|---|---|
| Frame | 320 at most. A circle for a face, a soft square of 28% with `logo` |
| Zoom | 1 to 4 |
| Saved as | 900 by 900, JPG, or PNG when it is see-through |
| Seen at | 76, 48 and 32 for a face, 76 and 40 for a logo |

- **States:** the picture always fills its frame, so there is never an empty edge. Nothing is ever put behind a logo: it is exactly what they added and adjusted. What went wrong shows above Save and nothing is lost.
- **Moves:** rises from the bottom like every sheet. The picture follows the finger.
- **Everyone can use it:** arrow keys move it, plus and minus zoom, and every tool has words.
- **On a phone app:** the same, with two fingers to zoom and turn.

```tsx
{file && <RecovaPhotoEditor file={file} name={name} onSave={upload} onClose={() => setFile(null)} />}
```

## Answering back

### RecovaSheet

Anything that opens over a page.

- **Use it** for a form, a choice or a warning.
- **Not** a box in the middle of the screen, a sheet over a sheet, or something that needs a whole page.

| Exactly |  |
|---|---|
| Corner | 28 at the top on a phone, all round from 640 |
| Padding | 22 top, 20 sides and bottom |
| Widest | 512 |
| Tallest | 82% of the screen, then it scrolls |
| From the bottom | 0 on a phone, 24 from 640 |
| Name | `title`: 21 / 750 |
| Close | 44, at the top right |
| Behind it | `#011621` at 38%, no blur |

- **States:** rises above the keyboard. Asks before losing something typed.
- **Moves:** up in 440 ms on `rise`, down in 250 on `fall`.
- **Everyone can use it:** focus goes in, stays in and comes back. Escape closes it.
- **On a phone app:** can be dragged down to close, with a 36 by 5 handle at the top.

```tsx
<RecovaSheet open={open} onClose={close} title="Move this session" note="Ada will be told." actions={<><RecovaButton look="quiet" onClick={close}>Keep it</RecovaButton><RecovaButton onClick={move}>Move it</RecovaButton></>}>…</RecovaSheet>
```

### RecovaLoader

Two curves from the Recova mark, chasing each other, reaching and letting go.

- **Use it** by doing nothing: `watchSaving(apiClient)` from `lib/saving` puts it on every button that starts something: saving, sending, loading, downloading, opening a page. A `RecovaButton` whose `onClick` returns a promise shows it too, even for work done on the device. Use the part itself only in a small space with no button.
- **Not** for a whole page. Use RecovaWaiting. Never another spinner, or words such as “Saving…” in its place.

| Exactly |  |
|---|---|
| In a button | 26, or 58% of a small button |
| On its own | 24, or `size` |
| Each curve | a round head with a tail that thins out over 172 degrees |
| Shows after | 140 ms, so a quick answer does not flicker, and stays at least 420 |
| Colour | the button's own words: mint on harbour |

- **States:** the button keeps its size and cannot be pressed twice. `data-quiet-save` leaves out a place, such as a message box.
- **Moves:** one turn in 1.45 seconds, each curve with its own rhythm. With less movement on, it breathes in place.
- **Everyone can use it:** the button is marked busy and keeps its words for screen readers.
- **On a phone app:** draw the same two curves. One light haptic when it finishes well.

```tsx
watchSaving(apiClient); // once, where the app talks to the API
```

### RecovaEntrance

Coming in after signing in: the loader is in the sign-in button, then its curves swing outwards from that spot with the app showing inside them.

- **Use it** once in the root layout. Call `await enterRecova(button)` when someone is let in, before going to the app.
- **Not** between pages, or before the server has said yes. Never a screen of its own with a loader in the middle.

| Exactly |  |
|---|---|
| Starts | at the middle of the button, at the size of its loader |
| Opens | 1050 ms, a round opening with a thin mint ring |

- **States:** the sign-in page stays still, its button turning, until the app has its shape, even if that is only its skeleton. It opens after 7 seconds whatever happens.
- **Moves:** as above. With less movement on it fades.
- **Everyone can use it:** hidden from screen readers. The page behind is read as usual.
- **On a phone app:** the same: keep a picture of the sign-in screen on top and cut the round opening out of it.

```tsx
<RecovaEntrance />
```

### RecovaNotice

A line that says what happened, beside what it happened to.

- **Use it** for something saved, a warning, or a request that failed in one place.
- **Not** for good news nobody needs, or stacked up.

| Exactly |  |
|---|---|
| Height | at least 64 |
| Corner | 20 |
| Icon tile | 42, corner 14 |
| Words | 15 / 600 |
| Fill | tide, or a tint of mint, caution or danger |

- **States:** `info`, `good`, `watch`, `problem`.
- **Moves:** nothing.
- **Everyone can use it:** `problem` interrupts, the rest wait their turn.
- **On a phone app:** the same, in the page. Not a system toast.

```tsx
<RecovaNotice tone="problem" action={<RecovaLink onClick={retry}>Try again</RecovaLink>}>That didn’t save.</RecovaNotice>
```

### RecovaEmpty

Nothing here, said kindly.

- **Use it** when a list truly has nothing.
- **Not** when it failed to load.

| Exactly |  |
|---|---|
| Corner | 28, or 20 in a card |
| Padding | 44 and 24 |
| Icon tile | 72, corner 24, icon 30 |
| Words | 17 / 680, up to 22 letters wide |
| Fill | `brand-quiet-tide` |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** read in order.
- **On a phone app:** in the middle of the space the list would fill.

```tsx
<RecovaEmpty icon={Users} title="People you add will show here"><RecovaButton icon={Plus}>Add someone</RecovaButton></RecovaEmpty>
```

### RecovaError

The page could not load.

- **Use it** whenever a request fails.
- **Not** showing 0, an empty list or a code.

| Exactly |  |
|---|---|
| Looks | as RecovaEmpty, with one button |

- **States:** none.
- **Moves:** nothing.
- **Everyone can use it:** announced at once.
- **On a phone app:** also covers being offline, and tries again by itself when back.

```tsx
<RecovaError retry={refetch}>We couldn’t load your patients.</RecovaError>
```

### RecovaWaiting

The shape of the page while its first data arrives.

- **Use it** on every page. Match `counts` and `cards` to the real page.
- **Not** a spinner, or “Loading…” on an empty page.

| Exactly |  |
|---|---|
| Bones | `brand-quiet-tide` at 72%, corner 9 |
| Shimmer | 1.5 seconds |
| When ready | one shine sweeps across in 1.25 seconds and uncovers the page |

- **States:** none.
- **Moves:** as above. Still with less movement on.
- **Everyone can use it:** says “Loading” once.
- **On a phone app:** the same shapes and the same sweep.

```tsx
if (!people) return <RecovaWaiting counts={3} cards={6} />;
```

### RecovaHost

Lets any part of an app ask “are you sure?” with `askRecova`, or say a few words with `tellRecova`.

- **Use it** once, in the root layout. Ask before anything that cannot be undone. Tell when something worked and the page does not already show it.
- **Not** the browser's alert or confirm. Never put the only copy of something in a message, because it leaves.

| Exactly |  |
|---|---|
| Question | a RecovaSheet with two buttons |
| Message | 440 wide at most, corner 18, 92 above the bottom on a phone and 28 on a computer |
| Stays | 4.2 seconds, or 7 for a problem |

- **States:** `danger` turns the yes button red. `tellRecova(words, "problem")` turns the icon red.
- **Moves:** a message rises and springs into place.
- **Everyone can use it:** a question is an alert dialog and starts on Cancel. Messages are read out politely, problems at once.
- **On a phone app:** the same, from one host at the root of the app.

```tsx
if (await askRecova("Delete this form?", { note: "This can’t be undone.", yes: "Delete", danger: true })) { await remove(); tellRecova("Deleted"); }
```

## Getting around

### RecovaDock

The floating dock on a phone.

- **Use it** for the four most used places, and More.
- **Not** over 1024 wide, for more than five, or during a chat or a call.

| Exactly |  |
|---|---|
| Size | 62 high, 356 wide at most, 16 from each side |
| From the bottom | 14 above the safe area |
| Corner | 18, padding 6 |
| Each place | 50 high, 44 to 52 wide |
| Highlight | corner 13, `brand-deep-harbor` with mint |
| Icon | 22 |
| Words | 13 / 650, only on the chosen one |
| Mark | a 9 dot in `status-danger` |
| Fill | `surface-open` at 92%, blur 26 |

- **States:** chosen shows its name. New things show a dot.
- **Moves:** the highlight slides and the name opens in 460 ms on `settle`.
- **Everyone can use it:** each place has a name even when it is hidden.
- **On a phone app:** ours, not the system tab bar. It hides while the keyboard is up.

```tsx
<RecovaDock at={0} items={[{ href: "/", label: "Home", icon: Home }, { href: "/messages", label: "Messages", icon: MessageCircle, mark: unread > 0 }]} />
```

### RecovaRefresh

Pull down to refresh, with the Recova helper.

- **Use it** around the body of every page that shows live things.
- **Not** on a form.

| Exactly |  |
|---|---|
| Starts | at the very top of the page only |

- **States:** hangs on, strains, rolls while it loads, then sighs with relief.
- **Moves:** follows the finger, harder the further it goes.
- **Everyone can use it:** there is always another way to refresh.
- **On a phone app:** build the same helper. Do not use the system spinner.

```tsx
<RecovaRefresh>{children}</RecovaRefresh>
```

### RecovaFrame

Everything around a page: sidebar and header on a computer, header, dock, trays and More on a phone.

- **Use it** once per app, around every page of a signed-in person. A section with one page goes straight there: use it for the page people need most.
- **Not** at sign-in or on a public page. Do not build a sidebar or header of your own.

| Exactly |  |
|---|---|
| Sidebar | 76 closed, 248 open |
| Sidebar row | 44 high, corner 14 |
| Header | 68 high, or 80 from 1024 |
| Page | 1200 wide at most, 16 to 32 from the edges |
| Tray | 356 wide, corner 28, tiles 98 high |
| Changes at | 1024 |

- **States:** give a place a `count` and the number shows on its icon, its section and the dock.
- **Moves:** the sidebar opens in 320 ms on `settle`. A tray grows out of the dock.
- **Everyone can use it:** `main` and every menu are named. The place you are on is marked. Escape closes trays.
- **On a phone app:** the dock, trays and More. There is no sidebar.

```tsx
<RecovaFrame name="Recova Admin" home={home} sections={sections} extras={extras} at="/centres" person={{ name: "Ada Example" }} onSignOut={signOut}>{children}</RecovaFrame>
```

### RecovaLogo

The Recova wordmark. `RecovaGlyph` is the mark alone.

- **Use it** at sign-in and the top of the sidebar.
- **Not** redrawn, tilted, stretched, or in another colour.

| Exactly |  |
|---|---|
| Shape | 621 by 108 |
| Clear space | its own height on every side |
| Smallest | 96 wide |
| Curves | always mint |
| Letters | `ink-night`, or `surface-open` on harbour with `variant="light"` |

- **States:** none.
- **Moves:** only in the opening of an app.
- **Everyone can use it:** says “Recova”.
- **On a phone app:** use the file in `brand/assets`.

```tsx
<RecovaLogo width={160} height={28} />
```
