# Deep Portfolio: Project Context

A personal portfolio for Deep Mehta (B.Tech CSE, SPIT Mumbai), built as **one
continuous scroll-driven world** that travels from a sunlit morning desk to a
starlit balcony. Everything lives at `/`.

## 1. The idea the whole site is built on

The page scrolls over a **single fixed atmosphere**: one sky, one sun, one day.
`src/world/dayCycle.js` holds seven hours (morning to night). Each section is
painted in the light of its own hour (`sceneLight(id)`), and `Sky.jsx`
crossfades seven finished skies behind the page as you travel. Windows cut into
interior walls are **real holes**, so that sky shows through every one of them.

### The performance rule

**Scenes are painted once, then only moved with `transform` and `opacity`.**
No CSS variable is written per scroll frame, and there is no `mix-blend-mode`
or `backdrop-filter` over a scene. The earlier version did both and repainted
every SVG on every frame.

Measured with headless Chrome on this laptop (Intel UHD, 1536x864): scrolling
went from **8-11 fps to 50-60 fps** depending on the section. Re-measure before
adding anything that paints during scroll.

Motion is built from `Scene.jsx` (camera push and pointer parallax by
`depth`), `Seam.jsx` (the branch between two places), `RevealHeading.jsx`,
`Reveal.jsx`, `Tilt.jsx` and `src/world/pointer.js` (one eased pointer that
the scenes, the balcony cat and the robot share). A scene's loops run only
while it is on screen (`data-onscreen`), and its layers are hidden once it is
more than a screen away (`data-awake`).

Cards, text and headings enter through `src/lib/arrive.js`: ScrollTrigger picks
the moment and the browser's compositor runs the transform and opacity. Do not
go back to 3D folds, elastic easing or animated `box-shadow` on cards; they
redraw text every frame and read as stutter. Hover effects on cards wait for
the pointer to rest, because cards slide under a still pointer during a scroll.

| Section | Place | Hour |
|---|---|---|
| `#home` | Desk at an open window over a valley | Morning |
| `#about` | The study | Late morning |
| `#skills` | The workshop | Afternoon |
| `#projects` | The village walked sideways, one project per screen, then the postcard gallery | Golden hour |
| `#experience` | The research studio | Sunset |
| `#writing` | The reading corner | Dusk |
| `#contact` | The balcony | Night |

### Phones and low-powered machines

`src/lib/lite.js` adds `is-lite` to `<html>` on touch devices and machines with 4 or fewer cores or 4 GB. There the paintings hold still (no motion inside drawings, no scroll parallax); sky, clouds, birds and entrances still move.

Do not use SVG `<animate>` (SMIL): one blinking light forced a full repaint and re-layerize of the page every frame, on every device, and CSS cannot pause it off screen.

## 2. Artwork

All scene artwork is **hand-authored layered SVG** in `src/scenes/`, composed
from a shared part library in `src/scenes/parts/` (foliage, objects,
creatures). No raster scene art is generated or shipped.

Why SVG rather than generated images: each scene needs to split into real
parallax planes, animate per element (the cat breathes, leaves sway, lanterns
flicker, fireflies drift), and hold the exact palette. A scene is ~15 KB
instead of ~800 KB and stays editable.

Consistency across seven separately drawn rooms comes from three shared
things, all in `src/scenes/parts/WorldDefs.jsx` and `src/styles/scenes.css`:

- the `wet` / `wet-soft` displacement filters, which knock every contour off
  true so nothing looks like it came out of a vector tool;
- one **finish pass** per scene (`.scene__finish`): light, shade and paper grain
  flattened into a single overlay.

No raster scene art is on the critical path.

### Hero

The hero is the painted scene in `src/scenes/MorningWindow.jsx`, by choice, not
a video. `public/videos/no-watermark.mp4` is still in the repository but
nothing references it.

### Only 3D element

`src/components/three/DeskRobot.jsx` — a small matte robot on the workshop
bench whose head follows the pointer. Three.js is in its own lazy chunk, only
fetched on a wide, fine-pointer, non-reduced-motion viewport once the reader has
arrived and stopped scrolling: opening a WebGL context stalls the page, for about
850 ms when it happened during load. It renders only while it is near the screen.
`RobotStill.jsx` is the painted fallback everywhere else.

### Loading screen and soundtrack

`Loader.jsx` with `LoaderScene.jsx` is a sunrise over the valley with the same
cat. There is nothing to click: when the page is ready the camera flies over
the hills into the light and lands at the desk. A click or a key press skips
ahead. It lasts about 6 s, never less than 3 s of sunrise, and stops waiting
for the network after 7 s.

Behind it, `Journey.jsx` mounts the sections one at a time so the sunrise keeps
moving, and the sun's height follows that real progress plus fonts and page
load. Every plane is painted once in dawn colours; night is a dark veil that
lifts.

It plays once per browser session and is skipped for reduced-motion readers.
Add `?intro` to the URL to see it again. The page behind it is `inert`, scroll
is locked (Lenis stopped plus `html.is-loading`), the hero intro waits for
`entered` in `WorldProvider`, and deep links wait for it too.

`src/audio/AmbientScore.js` is a generative score synthesised with the Web
Audio API: no audio file. A slow pad holds each chord for 9 s while sparse
plucked notes wander over it through a convolution reverb. It follows the day:
a bright progression and open filter in the first three quarters of the
scroll, a lower one with a closing filter as the sky darkens. The nav has a
sound toggle, which is the only way the score starts; it fades out over 1.1 s and suspends the context when
muted or when the tab is hidden. Output was measured (RMS about 0.026 at
`LEVEL` 0.5, since raised to 0.7); it has not been auditioned by ear.

## 3. Palette and type

Pinned palette unchanged (`src/styles/tokens.css`). Two colours were **added**,
not changed:

- `--coral-press: #c04f28` and `--coral-ink: #a93c1b`.

Reason: white on the pinned `#E8714A` measures **2.87:1** and on `#D15F3A`
**3.72:1**, both below the 4.5:1 body-sized button text needs. The two new
values take white on a button to 4.5:1 and coral text on cream to 5.1:1. The
bright pinned corals still do every decorative job — lantern light, underlines,
seals, active tints.

Type is Fraunces + Karla as pinned. Fraunces is loaded **with its `SOFT` and
`WONK` axes**; WONK swaps in the splayed, hand-cut letterforms that carry the
storybook voice, so the page needs no third decorative face.

### Type, gallery and content rules (24 Dec 2026)

Display face is Gambarino (one weight), body is Synonym, both from Fontshare and named once as `--font-display` / `--font-body` in `tokens.css` and in `tailwind.config.js`. Fontshare returns only one family per CSS request, so each needs its own `<link>`. Restart the dev server after editing the Tailwind config.

`components/projects/VillageWalk.jsx` shows the featured three, one per screen, each with View more and GitHub. `components/projects/Gallery.jsx` holds every other project. Both use `hooks/useSidewaysPin.js`: scroll-driven on laptops and upright phones (where a sideways swipe also steps one project), a native swipe row on sideways phones, very short windows and reduced motion. A journal is its own history entry, so the back button closes it. Anything that scrolls while page scrolling is paused (journal, menu) needs `data-lenis-prevent`.

Skills are exactly the four groups on the resume. The aerosol and isotope work is unpublished: the site describes method only, with no results or dataset names.

### Welcome card

`components/greeter/` holds the waving pixel portrait of Deep: a monitor on the morning desk on laptops (`Greeter.jsx`), a short closable card on phones (`WelcomeCard.jsx`). Both appear once the loading screen has lifted. The art is plain text in `sprite.js`, one letter per pixel; styles are in `styles/greeter.css`. The photos it was drawn from are not part of the repository.

## 4. Structure

```
src/
  world/        dayCycle, Sky, Scene/Layer/Stage, WorldProvider
  scenes/       one file per place + parts/ (shared drawing vocabulary)
  sections/     one file per section, content only
  components/   nav/ projects/ shared/ three/
  data/         profile, projects, experience, skills, writing
  styles/       tokens, scenes, ui, sections
```

`SceneStage` is the pinned-room pattern: `position: sticky` plus a negative
margin, so a room stays framed while its content scrolls through it and takes
no height of its own. `.scene` uses `overflow: clip` (not `hidden`, which
would make the section a scroll container and break stickiness).

Routing: `/` is the whole experience. The five old routes redirect —
`/research` → `/#experience`, `/projects` → `/#projects`, `/about` → `/#about`,
`/contact` → `/#contact`, anything else → `/`. All verified.

## 5. Content rules

Every fact comes from Deep's December 2026 resume (`public/resume.pdf`) or was
already on the site. Nothing has been upgraded or invented.

- `src/data/writing.js` is **empty on purpose**. There are no published
  articles, so the section renders an honest empty state. The file documents
  the entry shape for when there are.
- `src/data/projects.js` features ArchLens, CausalTwin and SignBridge, each
  linked to its public repository. Every other project is in the postcard
  gallery. Aarogya Sampark was removed at Deep's request.
- "Quasar 4.0" and "IIT Hyderabad" come from the earlier site; the resume lists
  both wins without those names.
- ISRO appears as one of two internships. It is not the site's visual theme.

## 6. Gotchas worth knowing

- **A CSS transform animation replaces an SVG `transform` attribute
  outright.** Putting both on one element throws it to its own origin. Every
  animated part therefore splits placement (outer `<g transform>`) from
  animation (inner `<g class>`). This caused leaves and paper to float in the
  sky before it was fixed.
- `.scene-layer` is exactly the stage box. Oversizing it changes how each
  slice-scaled scene is cropped and silently moves every composition.
- Scenes keep their content inside a safe zone and draw walls far past the
  viewBox, because `preserveAspectRatio="… slice"` crops differently at every
  aspect ratio.

## 7. Running locally

```bash
npm install
npm run dev
```

## 8. What `public/` holds

| File | Size | Used by |
|---|---|---|
| `videos/no-watermark.mp4` | 3.0 MB | Nothing, kept until Deep decides |
| `resume.pdf` | 859 KB | Contact |

The old media was deleted on 2026-11-02: `scene.splinecode` (6.2 MB, left over
from the abandoned 3D build), `hero-bg.mp4` (4.9 MB), `hero-bg-loop.mp4`
(2.2 MB), `hero-desk-test.png` (1.5 MB) and `page-bg-leafy.webp`. Nothing
referenced any of them. Build output went from 19 MB to **4.3 MB**.

Two of those survive as copies under `docs/images/` if they are ever wanted
back: `hero-desk-generated.png` is the same file as the old `hero-desk-test.png`,
and `page-background.webp` the same as `page-bg-leafy.webp`. The two `hero-bg`
videos have no copy anywhere — `no-watermark.mp4` supersedes both.

## 9. Known gaps

1. No image/video tooling on this machine (no ffmpeg, no converter), so video
   cannot be re-encoded or cropped here.
2. Reduced motion was checked in Chrome with the preference emulated, not with
   the OS setting.
3. `npm audit` findings not reviewed.
4. On a browser's very first visit the first second or two of the loader can
   stutter while the graphics driver compiles shaders. Later visits do not.
