# Deep Portfolio: Project Context

A personal portfolio for Deep Mehta (B.Tech CSE, SPIT Mumbai), built as **one
continuous scroll-driven world** that travels from a sunlit morning desk to a
starlit balcony. Everything lives at `/`.

## 1. The idea the whole site is built on

The page scrolls over a **single fixed atmosphere** — one sky, one sun, one
day. `src/world/dayCycle.js` holds seven keyframes (morning → late morning →
afternoon → golden → sunset → dusk → night) and samples them from scroll
progress, writing the result to CSS custom properties every frame. Every scene
reads those properties for its lighting.

This is what makes the sections feel like one place rather than seven: adjacent
scenes are never lit differently at their shared edge, because they are lit by
the same travelling sun. Windows cut into interior walls are **real holes** —
nothing is painted inside them — so the sky behind the page shows through
every one of them.

| Section | Place | Hour |
|---|---|---|
| `#home` | Desk at an open window over a valley | Morning |
| `#about` | The study | Late morning |
| `#skills` | The workshop | Afternoon |
| `#projects` | The village, one building per project | Golden hour |
| `#experience` | The research studio | Sunset |
| `#writing` | The reading corner | Dusk |
| `#contact` | The balcony | Night |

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
- one **paper-grain pass** over every scene (`.scene__grain`);
- one **lighting pass** per scene (`.scene__light` + `.scene__shade`), a warm
  pool where that room's window is and a cool falloff away from it.

The only raster asset on the critical path is the hero video.

### Hero video

`public/videos/no-watermark.mp4` (1672×940, 5 s, no watermark).

Its last frame does not match its first, so `AmbientVideo` runs **two copies a
hair out of phase and cross-fades through the seam** — a seamless loop with no
re-encoding. Measured seam before the fix: mean ΔRGB 14.5, max 246.

**The landing page no longer uses this video.** The hero is the painted scene in
`src/scenes/MorningWindow.jsx` (window over the valley, desk, sleeping cat), as
every other section is. The video file is still in `public/videos/` but nothing
references it, and the `AmbientVideo` crossfade-loop component was removed. The
loader's progress follows fonts and page load, not the video.

### Only 3D element

`src/components/three/DeskRobot.jsx` — a small matte robot on the workshop
bench whose head follows the pointer. Three.js is in its own lazy chunk and is
only fetched on a wide, fine-pointer, non-reduced-motion viewport once the
workshop scrolls into view. `RobotStill.jsx` is the painted fallback
everywhere else.

### Loading screen and soundtrack

`src/components/shared/Loader.jsx` is a sunrise over the same valley and the
same cat. Real load progress (fonts plus the hero clip's `readyState`) drives
one CSS variable, `--p`, which the sky, sun, stars, ridge colours and village
lamps all read. It never runs faster than 2.6 s, gives up waiting after 7 s,
and then offers **Enter with sound** or **Enter quietly**. That click is also
the user gesture browsers require before playing audio.

It plays once per browser session and is skipped for reduced-motion readers.
Add `?intro` to the URL to see it again. The page behind it is `inert`, scroll
is locked (Lenis stopped plus `html.is-loading`), the hero intro waits for
`entered` in `WorldProvider`, and deep links wait for it too.

`src/audio/AmbientScore.js` is a generative score synthesised with the Web
Audio API: no audio file. A slow pad holds each chord for 9 s while sparse
plucked notes wander over it through a convolution reverb. It follows the day:
a bright progression and open filter in the first three quarters of the
scroll, a lower one with a closing filter as the sky darkens. The nav has a
sound toggle; the score fades out over 1.1 s and suspends the context when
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

Every fact on the site already existed in this repository. Nothing has been
added, upgraded or invented.

- `src/data/writing.js` is **empty on purpose**. There are no published
  articles, so the section renders an honest empty state. The file documents
  the entry shape for when there are.
- `src/data/projects.js` has `links: []` for all three projects — no verified
  GitHub or demo URL exists, so the journal says so rather than inventing one.
- ISRO appears as one research internship. It is not the site's visual theme.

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

Only what the site actually uses:

| File | Size | Used by |
|---|---|---|
| `videos/no-watermark.mp4` | 3.0 MB | The hero |
| `resume.pdf` | 109 KB | Contact |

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
2. Reduced motion is implemented at every animation site and code-reviewed, but
   has not been exercised in a browser with the OS setting actually on.
3. `npm audit` findings not reviewed.
4. Project repository and demo links still needed — `links: []` in
   `src/data/projects.js` is deliberate until real URLs exist.
