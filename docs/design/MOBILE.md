# Recova on phones, and anything else that is not a website

The design is the same. Same names, same numbers, same words. Someone moving from the website to the app should not notice
a different hand.

## Set up

1. From `recova-packages`, run `node kit/sync.mjs ../your-app --as flutter` (or `react-native`, `swift`, `kotlin`).
   It brings these guides, the instructions agents read, and the values for your platform:

   | Platform | File |
   |---|---|
   | Flutter | `lib/design/recova_tokens.dart` |
   | React Native | `src/design/recova-tokens.ts` |
   | Swift | `Recova/Design/RecovaTokens.swift` |
   | Kotlin | `app/src/main/java/com/recova/design/RecovaTokens.kt` |

2. Bundle Montserrat 500, 600, 700 and 800 from `fonts/`. Never let the system font show.
3. Build the parts in `design/recova/`, one file each, with the names in [COMPONENTS.md](./COMPONENTS.md). `RecovaButton` in
   Flutter is a widget called `RecovaButton`, with the same looks: `main`, `quiet`, `mint`, `danger`.
4. Screens use only those parts and the token file. No `Color(0xFF…)`, no `#hex`, no bare numbers in a screen.

Before building a screen, look in `design/recova/`. If the part you need is not there yet, build it from its entry first.

## Reading the numbers

One unit is 1 pt on iOS and 1 dp on Android. Letter spacing is worked out in the token files already.
Sizes with “from 640” or “from 1024” are for tablets and foldables.

## What a phone adds

| | How |
|---|---|
| Edges | Everything stays inside the safe area. Colour runs to the edge |
| Text size | Follow the phone's setting, up to 200%. Let things grow taller. Never cut words |
| Light and dark | Follow the phone, unless the person chose in Settings |
| Back | The gesture always works. It closes a sheet before it leaves a page |
| Haptics | Light when chosen, medium when done, a warning only for something wrong. Never on scrolling |
| Keyboard | Pushes the page up. The field and the main button both stay in sight |
| Less movement | Follow the phone's setting: fade in 150 ms instead of moving |
| Lists | Draw only what is on screen, at 60 frames a second on a cheap Android phone |
| Offline | Show what was last known and when. Queue what they did, and say so |
| Notices | Nothing private on a locked screen. Never a diagnosis, a substance or a test result |

## What not to take from the system

Not its buttons, switches, pickers, tab bar, alert boxes, spinners or snack bars. Ours replace them all. Do keep the
system's share sheet, camera, photo picker, biometrics, permissions and text selection.

## Checking it

`node scripts/recova-design.mjs` finds raw colours, system parts and small text in Dart, Swift, Kotlin and TypeScript too.
Then look at each screen on a small Android phone and a large iPhone, in light and dark.
