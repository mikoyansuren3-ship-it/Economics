# Visual & Interaction Design System
### Principles of Microeconomics — Khan-Academy-style learning platform
**Status:** specification. No application code is written here.
**Supersedes:** the ad-hoc CSS in `/Users/Suro/Economics/site/legacy-reference.html` lines 10–330.
**Companions:** `docs/recon-content-inventory.md`, `docs/recon-pedagogy-gaps.md`, `docs/recon-bank-audit.md`

---

## 0. What I actually looked at, and what I concluded

I ran the legacy site at `http://localhost:4173/legacy-reference.html` and drove it at 1280×860 and 375×812.

**Measured facts (not estimates):**

| Observation | Measurement |
|---|---|
| Quiz graph SVG viewBox | `0 0 420 300`, fixed for all 10 `GRAPHS` entries |
| Rendered graph width at a 375px viewport | **285px** → uniform scale **0.679** |
| `.lbl` declared 11px → renders at | **7.46 CSS px** |
| `.lbl.sm` declared 9.5px → renders at | **6.45 CSS px** |
| Verdict colors in the practice engine | `.pr-verdict.ok` = `--supply` (teal), `.pr-verdict.no` = `--demand` (crimson) |
| Persisted state | none — `stats` and `sess` are plain JS objects, gone on reload |
| Nav rail | 250px, `position:sticky`, collapses to a "MENU" disclosure below 860px |
| Answer types in the bank | 392/392 are 4-option MCQ |

**Four conclusions that drive this whole document:**

1. **The editorial character lives in three things** — the `#f1f4f6` paper with the 26px grid, the Bricolage/Source Serif/IBM Plex triad, and the razor-thin 3–4px radii. All three survive. Everything else is negotiable.
2. **Verdict color must be decoupled from curve color.** Right now a wrong answer is outlined in the *same crimson as the demand curve sitting directly above it*, and a right answer is the *same teal as supply*. On the 65 graph questions this is actively confusing. §1.4 fixes it.
3. **Radius is the register signal.** Paper things stay at 3–4px. App chrome moves to 8–12px. This is the cheapest possible way to say "this is an app now" without repainting anything.
4. **The 375px graph is the single hardest problem in the build.** 7.46px axis labels are unreadable. §6.4 specifies a counter-scaling fix that costs about twelve lines of JS and no dependencies.

---

# 1. Design tokens

All tokens live in one `:root` block. Dark theme is a `[data-theme="dark"]` attribute override plus a `prefers-color-scheme` default, so the toggle can win in both directions.

## 1.1 Color — light theme (default)

```css
:root {
  color-scheme: light;

  /* ---- surfaces: the paper stack ---- */
  --paper:        #f1f4f6;   /* page background, unchanged from legacy */
  --paper-grid:   #d3dde5;   /* 26px ruled grid, unchanged */
  --surface:      #ffffff;   /* cards, exercise card, choice buttons */
  --surface-sunk: #e7edf1;   /* code, chain diagrams, inset wells */
  --surface-alt:  #f8fafb;   /* zebra rows, table headers, choice default fill */
  --scrim:        rgba(14,22,30,.46);  /* modal / sheet backdrop */

  /* ---- rail (inverted region) ---- */
  --rail-bg:      #16232f;
  --rail-fg:      #c9d6de;
  --rail-fg-mute: #7f95a3;
  --rail-hover:   rgba(255,255,255,.055);
  --rail-active:  rgba(255,255,255,.10);
  --rail-rule:    rgba(255,255,255,.10);

  /* ---- ink ---- */
  --ink:        #16232f;   /* body text, headings */
  --ink-soft:   #516272;   /* secondary prose, captions, explanations */
  --ink-faint:  #5f7280;   /* mono eyebrows, meta — AA-safe at 4.52:1 */
  --ink-ghost:  #788a97;   /* NON-TEXT ONLY: empty rings, disabled glyphs, dividers */
  --ink-invert: #ffffff;

  /* ---- rules & tracks ---- */
  --rule:       #d5dee5;   /* 1px card borders */
  --rule-soft:  #e4ebf0;   /* table row separators */
  --rule-strong:#b6c4ce;   /* dashed exam-convention boxes */
  --track:      #dbe3e9;   /* progress-bar / meter troughs */

  /* ---- CURVE SEMANTICS (never used for verdicts) ---- */
  --demand:      #b02b60;  /* was #c0326b — darkened 1 step to clear AA on white */
  --demand-wash: #b02b6014;
  --demand-tint: #f7e9ef;
  --supply:      #0d6a5d;  /* was #12796b — darkened 1 step */
  --supply-wash: #0d6a5d14;
  --supply-tint: #e4f0ee;
  --curve-ink:   #33475a;  /* MC, ATC, AVC, axes — the neutral firm-side curves */
  --curve-dash:  #7a8d9b;  /* Q*/P* dropline guides */

  /* ---- PROVENANCE / EDITORIAL (amber family, corrections only) ---- */
  --flag:        #8f5409;  /* was #a56410 — darkened to clear AA */
  --flag-wash:   #8f540914;
  --flag-tint:   #fbf1e0;
  --flag-border: #e0c391;

  /* ---- VERDICT SEMANTICS (green/red family, chrome only) ---- */
  --correct:        #12703f;
  --correct-tint:   #e7f4ec;
  --correct-border: #8dc9a7;
  --correct-solid-fg: #ffffff;

  --incorrect:        #b02b17;
  --incorrect-tint:   #fbebe8;
  --incorrect-border: #e0a698;
  --incorrect-solid-fg: #ffffff;

  /* ---- HINT (tinted ink — deliberately NOT a new hue) ---- */
  --hint:        #3d5f7a;
  --hint-tint:   #eaf1f6;
  --hint-border: #a9c2d4;

  /* ---- MASTERY RAMP (violet — the only place violet appears) ---- */
  --m-empty:      #788a97;  /* not started — ring stroke, no fill */
  --m-attempted:  #7266ae;
  --m-familiar:   #5a49b0;
  --m-proficient: #43349b;
  --m-mastered:   #2e2378;
  --m-empty-fill:      transparent;
  --m-attempted-fill:  #ded9f2;
  --m-familiar-fill:   #c6bfeb;
  --m-proficient-fill: #a599de;
  --m-mastered-fill:   #2e2378;

  /* ---- STREAK (borrows the correct-green; the goal burst borrows mastery) ---- */
  --streak-pip-empty: #dbe3e9;
  --streak-pip-full:  #12703f;
  --streak-goal:      #2e2378;

  /* ---- focus ---- */
  --focus-ring:   #b02b60;             /* crimson, inherited from legacy */
  --focus-halo:   rgba(176,43,96,.22);
}
```

## 1.2 Color — dark theme

```css
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { /* …block below… } }
:root[data-theme="dark"] { /* …same block… */ }
```

```css
{
  color-scheme: dark;

  --paper:        #0e161e;
  --paper-grid:   #1b2732;   /* grid drops to a whisper — 1.32:1, intentional */
  --surface:      #17222d;
  --surface-sunk: #101a23;
  --surface-alt:  #1c2833;
  --scrim:        rgba(0,0,0,.62);

  --rail-bg:      #0a1119;   /* darker than paper so the rail still reads as a rail */
  --rail-fg:      #c3d2dc;
  --rail-fg-mute: #78909f;
  --rail-hover:   rgba(255,255,255,.05);
  --rail-active:  rgba(255,255,255,.09);
  --rail-rule:    rgba(255,255,255,.09);

  --ink:        #e8eff4;
  --ink-soft:   #a8bac7;
  --ink-faint:  #8296a5;
  --ink-ghost:  #6b8194;
  --ink-invert: #0e161e;

  --rule:       #2c3b49;
  --rule-soft:  #232f3b;
  --rule-strong:#3d5061;
  --track:      #26323f;

  --demand:      #f2789f;
  --demand-wash: #f2789f1f;
  --demand-tint: #35181f;
  --supply:      #3ec6ae;
  --supply-wash: #3ec6ae1f;
  --supply-tint: #10312c;
  --curve-ink:   #9fb6c6;
  --curve-dash:  #6d8496;

  --flag:        #e2a34e;
  --flag-wash:   #e2a34e1f;
  --flag-tint:   #33270f;
  --flag-border: #6b5427;

  --correct:        #4bcc86;
  --correct-tint:   #143326;
  --correct-border: #2c6b49;
  --correct-solid-fg: #0e161e;

  --incorrect:        #ff8874;
  --incorrect-tint:   #3a1d18;
  --incorrect-border: #7d3f33;
  --incorrect-solid-fg: #0e161e;

  --hint:        #8fb6d4;
  --hint-tint:   #1b2a36;
  --hint-border: #3c576d;

  --m-empty:      #5d7386;
  --m-attempted:  #958bd3;
  --m-familiar:   #ab9ff2;
  --m-proficient: #c4baff;
  --m-mastered:   #e0daff;
  --m-empty-fill:      transparent;
  --m-attempted-fill:  #2c2748;
  --m-familiar-fill:   #3a3363;
  --m-proficient-fill: #4b4185;
  --m-mastered-fill:   #e0daff;

  --streak-pip-empty: #26323f;
  --streak-pip-full:  #4bcc86;
  --streak-goal:      #c4baff;

  --focus-ring:   #f2789f;
  --focus-halo:   rgba(242,120,159,.26);
}
```

**Dark-mode paper texture.** The 26px ruled grid stays, but at `--paper-grid:#1b2732` it is a 1.3:1 whisper rather than a visible grid. The `body::before` radial white bloom is replaced by `radial-gradient(ellipse at 30% -10%, #1d2b38 0%, transparent 62%)`. Without that the dark theme reads as a flat void and the paper metaphor dies.

## 1.3 Contrast audit — computed, not eyeballed

Ratios computed with the WCAG 2.x relative-luminance formula. **AA = 4.5:1 normal text, 3:1 large text (≥18.66px bold or ≥24px) and non-text UI.**

### Light theme

| Token | Hex | on `--paper` #f1f4f6 | on `--surface` #ffffff | Verdict |
|---|---|---|---|---|
| `--ink` | #16232f | **14.45** | **15.96** | AAA |
| `--ink-soft` | #516272 | **5.69** | **6.29** | AA (AAA for large) |
| `--ink-faint` | #5f7280 | **4.52** | **4.99** | AA — *raised from legacy #8a9aa6, which was 2.42:1 and failed* |
| `--ink-ghost` | #788a97 | 3.23 | 3.57 | **Non-text / large only.** Never body copy. |
| `--demand` | #b02b60 | **5.66** | **6.25** | AA |
| `--supply` | #0d6a5d | **5.87** | **6.49** | AA |
| `--flag` | #8f5409 | **5.53** | **6.10** | AA |
| `--correct` | #12703f | **5.57** | **6.15** | AA |
| `--incorrect` | #b02b17 | **5.93** | **6.55** | AA |
| `--hint` | #3d5f7a | **6.10** | **6.74** | AA |
| `--m-attempted` | #7266ae | **4.50** | **4.97** | AA (at threshold on paper — use on `--surface` for text) |
| `--m-familiar` | #5a49b0 | **6.31** | **6.97** | AA |
| `--m-proficient` | #43349b | **8.63** | **9.53** | AAA |
| `--m-mastered` | #2e2378 | **11.68** | **12.90** | AAA |

White text on solid fills: `--ink` 15.96 · `--correct` 6.15 · `--incorrect` 6.55 · `--demand` 6.25 · `--supply` 6.49 · `--flag` 6.10 · `--hint` 6.74 · `--m-mastered` 12.90. **All AA.**

Text on tinted washes: `--ink` on `--correct-tint` 14.10 · on `--incorrect-tint` 13.80 · on `--hint-tint` 13.99 · on `--flag-tint` 14.26. `--ink-soft` on the same four: 5.55 / 5.43 / 5.51 / 5.62. **All AA.**

### Dark theme

| Token | Hex | on `--paper` #0e161e | on `--surface` #17222d | Verdict |
|---|---|---|---|---|
| `--ink` | #e8eff4 | **15.70** | **13.88** | AAA |
| `--ink-soft` | #a8bac7 | **9.12** | **8.07** | AAA |
| `--ink-faint` | #8296a5 | **5.95** | **5.26** | AA |
| `--ink-ghost` | #6b8194 | 4.51 | 3.98 | Non-text / large only |
| `--demand` | #f2789f | **6.91** | **6.11** | AA |
| `--supply` | #3ec6ae | **8.59** | **7.59** | AAA |
| `--flag` | #e2a34e | **8.32** | **7.35** | AAA |
| `--correct` | #4bcc86 | **8.92** | **7.89** | AAA |
| `--incorrect` | #ff8874 | **7.83** | **6.93** | AAA |
| `--hint` | #8fb6d4 | **8.51** | **7.53** | AAA |
| `--m-attempted` | #958bd3 | **6.00** | **5.30** | AA |
| `--m-familiar` | #ab9ff2 | **7.51** | **6.64** | AAA |
| `--m-proficient` | #c4baff | **9.53** | **8.42** | AAA |
| `--m-mastered` | #e0daff | **12.68** | **11.21** | AAA |

Dark ink on dark-theme solid fills: `#0e161e` on `--correct` 8.92 · on `--incorrect` 7.83 · on `--supply` 8.59 · on `--demand` 6.91 · on `--m-mastered` 12.68. **All AA.**

### Three honest limitations, and what compensates for them

1. **Adjacent mastery tiers are NOT distinguishable by color alone.** Computed CR between neighbours: empty↔attempted 1.39, attempted↔familiar 1.40, familiar↔proficient 1.37, proficient↔mastered 1.35. Nothing near the 3:1 you'd want. **Compensation:** the tier is *primarily* encoded as arc geometry (0° / 90° / 180° / 360° of stroked ring, plus solid fill only at Mastered) and *always* has a text label or `aria-label`. Color is the third channel, not the first. See §3.3.
2. **Hairline rules are 1.30–1.48:1** (`--rule` #d5dee5 on white = 1.36). This is fine: WCAG 1.4.11 applies to components needed to *identify state*, not to decorative separators. Anywhere a border carries state — a selected choice, a correct choice — the border color is `--ink` (15.96), `--correct` (6.15) or `--incorrect` (6.55), all far over 3:1.
3. **Progress-bar troughs are decorative** (`--track` #dbe3e9 = 1.30 on white). The *fill* carries the information and is `--ink` (12.30 against the trough) or `--m-proficient` (7.34 against the trough). Every bar additionally carries a numeric label, so the bar is never the only channel.

### Non-negotiable a11y rules baked into the tokens
- Focus ring is `2.5px solid var(--focus-ring)` + `offset 2px` + `0 0 0 5px var(--focus-halo)`. Ring vs paper = 5.66:1, vs surface = 6.25:1. Applied via `:focus-visible` only.
- Verdict is **never** color alone: every correct/incorrect state carries a glyph (✓ / ✕ drawn as SVG paths, not font characters) **and** a text label.
- Minimum touch target 44×44 CSS px on every interactive element below 768px; 36×36 above.
- `--ink-ghost` is compile-time forbidden in any `color:` rule on a text node. Lint rule: grep for `color:var(--ink-ghost)` and reject unless the selector matches `svg|::before|::after|[disabled]`.

## 1.4 The verdict-vs-curve separation rule

This is the most important color decision in the document.

| | Curve semantics | Verdict semantics |
|---|---|---|
| Colors | crimson `--demand` (hue ≈ 338), teal `--supply` (hue ≈ 172) | red `--incorrect` (hue ≈ 8), green `--correct` (hue ≈ 148) |
| Where they may appear | **inside `<svg>` only** | **outside `<svg>` only** — banners, choice borders, buttons, chips |
| Render style | thin strokes, 2.4px, no fill | solid fills or 12%-opacity washes with a 1.5px border |
| Redundant channel | curve is labelled `D1`, `S2`, `MC`, `ATC` in-graph | glyph + text label |

Two rules follow:
- **A verdict never paints an SVG.** When a graph question is answered, the graph does not turn green. Instead the *relevant geometry* is emphasized in-place with `--ink`: the correct droplines get 2.5px solid, wrong regions get 40% opacity. Emphasis, not verdict.
- **A curve color never appears in the exercise chrome.** The only exception is the tiny curve-key legend, which is a diagram artifact.

Practical result: on the monopoly graph question (`P*=$22`, `ATC=$14`, `Q*=6`), a wrong answer gives a brick-red `#b02b17` banner and choice border, which does not read as "related to the pink demand curve" the way the current `#c0326b` does.

## 1.5 Type

Keep the triad. Add metric-adjusted fallbacks so the CDN being slow or blocked never shifts layout.

```css
:root {
  --font-display: "Bricolage Grotesque", "Bricolage Fallback", "Helvetica Neue", Arial, sans-serif;
  --font-body:    "Source Serif 4", "Source Serif Fallback", Georgia, "Times New Roman", serif;
  --font-mono:    "IBM Plex Mono", "Plex Fallback", ui-monospace, SFMono-Regular, Menlo, monospace;
}
@font-face { font-family:"Bricolage Fallback"; src:local("Helvetica Neue"),local("Arial");
             size-adjust:97%; ascent-override:96%; descent-override:24%; }
@font-face { font-family:"Source Serif Fallback"; src:local("Georgia"),local("Times New Roman");
             size-adjust:102%; ascent-override:92%; descent-override:26%; }
@font-face { font-family:"Plex Fallback"; src:local("Menlo"),local("Consolas");
             size-adjust:94%; }
```

Load the Google Fonts `<link>` with `media="print" onload="this.media='all'"` so it never blocks first paint, and set `&display=swap`. The site must be legible with zero network.

### Scale

`--fs-base` is fluid once, at the root, and everything else is a fixed multiple of it. Base is 16.5px at ≤767px and 17px at ≥768px.

| Token | Size | Line-height | Family | Used for |
|---|---|---|---|---|
| `--fs-3xs` | 10px | 1.4 | mono | eyebrows, axis micro-labels, provenance chips |
| `--fs-2xs` | 11px | 1.45 | mono | verdict caps, `QUESTION 3 OF 10`, table headers |
| `--fs-xs` | 12.5px | 1.5 | mono | buttons, skill meta, timestamps |
| `--fs-sm` | 14px | 1.55 | body/mono | table cells, dense lists, hint body |
| `--fs-base` | 16.5 / 17px | 1.62 | body | all prose |
| `--fs-md` | 18.5px | 1.5 | body | standfirst, choice text, worked-solution steps |
| `--fs-lg` | 21px | 1.35 | display 600 | `h3`, card titles, exercise prompt on mobile |
| `--fs-xl` | 25px | 1.24 | display 700 | exercise prompt on desktop, `h2` |
| `--fs-2xl` | 31px | 1.15 | display 700 | unit-page title, dashboard section heads |
| `--fs-3xl` | 40px | 1.06 | display 800 | results score, mastery percentage |
| `--fs-4xl` | `clamp(34px, 5.2vw, 54px)` | 1.02 | display 800 | course-home hero, unit hero |

Tracking: display ≥31px → `-0.032em`; display 21–30px → `-0.018em`; display <21px → `-0.01em`; mono uppercase eyebrows → `+0.16em`; mono buttons → `+0.09em`.

**The exercise prompt is the one deliberate deviation from the editorial voice.** Prompts render in `--font-display` at 600 weight, 25px/1.24 — not the serif. Reason: a prompt is an instruction, not prose, and the sans reads as UI. The *explanation* below it reverts to serif at `--fs-md`. That switch alone does more to make the thing feel like an app than any color change.

Measure caps: prose `68ch`, standfirst `58ch`, exercise prompt `44ch`, choice text `52ch`, hint body `50ch`.

## 1.6 Spacing

4px base unit. Only these values exist.

```css
--sp-0:0; --sp-1:4px; --sp-2:8px; --sp-3:12px; --sp-4:16px; --sp-5:20px;
--sp-6:24px; --sp-8:32px; --sp-10:40px; --sp-12:48px; --sp-16:64px;
--sp-20:80px; --sp-24:96px;
```

Layout constants:
```css
--rail-w:264px;          /* up from 250 — mastery bars need the room */
--rail-w-collapsed:64px;
--content-max:820px;     /* prose */
--content-max-wide:1120px; /* dashboard, course map */
--player-max:720px;      /* exercise card — deliberately narrower than prose */
--gutter:20px;           /* <768px */
--gutter-lg:34px;        /* ≥768px */
--topbar-h:60px;
--tabbar-h:58px;         /* mobile bottom nav */
--actionbar-h:72px;      /* mobile exercise action bar */
```

Vertical rhythm inside an exercise card: prompt → `--sp-5` → graph → `--sp-5` → choices (gap `--sp-2`) → `--sp-6` → hint accordion → `--sp-4` → action bar.

## 1.7 Radii — the register signal

```css
--r-xs:3px;    /* provenance chips, code, `.src` tags, mono badges */
--r-sm:5px;    /* inputs, choice buttons, small controls */
--r-md:8px;    /* exercise card, dashboard cards, lesson rows */
--r-lg:12px;   /* sheets, modals, the fullscreen graph viewer */
--r-pill:999px;/* mastery chips, streak pips, player buttons, progress bars */
```

**The rule:** anything that is *content reproduced from the course* keeps the papery 3–4px (`.card`, `.rule`, `.flag`, `.exam`, `figure svg`, tables). Anything that is *the learning app talking to you* uses 8–12px (exercise card, mastery meter, dashboard tiles, lesson rows, sheets). Buttons inside the exercise player are pills; buttons in reference pages stay 3px rectangles. A reader will never consciously notice this and will absolutely feel it.

## 1.8 Elevation

```css
--shadow-1: 0 1px 2px rgba(22,35,47,.055), 0 1px 1px rgba(22,35,47,.035);
--shadow-2: 0 2px 4px rgba(22,35,47,.05), 0 6px 16px rgba(22,35,47,.07);
--shadow-3: 0 10px 34px rgba(22,35,47,.14), 0 2px 6px rgba(22,35,47,.06);
--shadow-inset-top: inset 0 1px 0 rgba(255,255,255,.7);
```

Dark theme:
```css
--shadow-1: 0 1px 2px rgba(0,0,0,.45);
--shadow-2: 0 2px 6px rgba(0,0,0,.5), 0 8px 22px rgba(0,0,0,.42);
--shadow-3: 0 12px 40px rgba(0,0,0,.62);
--shadow-inset-top: inset 0 1px 0 rgba(255,255,255,.05);
```

Usage: `--shadow-1` on lesson rows and dashboard cards at rest; `--shadow-2` on hover-lift and on the exercise card; `--shadow-3` on the mobile bottom sheet, the fullscreen graph viewer, and the unit-test confirm dialog. Nothing else is elevated — a paper site with floating boxes everywhere stops being a paper site.

In dark mode shadows carry almost no information, so **every elevated surface additionally gets a 1px `--rule` border and `--shadow-inset-top`.** Elevation in dark = border + a 1px top highlight; the drop shadow is decoration.

## 1.9 Motion tokens

```css
--dur-instant:90ms;   /* pip fill, checkbox tick, chip select */
--dur-fast:140ms;     /* hover, focus ring, button press */
--dur-base:200ms;     /* accordion, choice state change, tooltip */
--dur-slow:320ms;     /* view transition, sheet slide, meter fill */
--dur-xslow:520ms;    /* mastery tier promotion */
--dur-draw:900ms;     /* SVG curve stroke-dashoffset draw-on */

--ease-out:      cubic-bezier(.2,.8,.28,1);    /* default for enters */
--ease-in:       cubic-bezier(.5,0,.9,.4);     /* exits */
--ease-standard: cubic-bezier(.4,0,.2,1);      /* moves and resizes */
--ease-spring:   cubic-bezier(.22,1.18,.36,1); /* mastery pop, streak goal */
--ease-draw:     cubic-bezier(.5,0,.2,1);      /* curve draw, inherited from legacy */
```

## 1.10 Z-index

```css
--z-grid:0; --z-content:1; --z-sticky-graph:20; --z-topbar:30;
--z-rail:40; --z-tabbar:45; --z-actionbar:46; --z-scrim:60;
--z-sheet:61; --z-toast:70; --z-focus-trap:80;
```

---

# 2. Layout & navigation

## 2.1 The shell

Three shells, chosen by route.

| Shell | Routes | Rail | Top bar | Bottom |
|---|---|---|---|---|
| **Browse** | `#/`, `#/unit/*`, `#/lesson/*`, `#/progress`, `#/ref/*`, `#/search` | yes (desktop) / tab bar (mobile) | yes | tab bar on mobile |
| **Player** | `#/exercise/*`, `#/test/*`, `#/challenge` | **hidden at every width** | slim player bar | action bar on mobile |
| **Sheet** | fullscreen graph viewer, solution overlay on mobile | — | close affordance only | — |

Hiding the rail in the player is the single strongest "this is an app" move available and it costs nothing.

## 2.2 Rail (desktop, ≥1024px)

264px, `position:sticky; top:0; height:100dvh; overflow-y:auto;` background `--rail-bg`.

```
┌──────────────────────────────┐
│ Principles of Microeconomics │  display 800 / 19px / #fff
│ MCGLASSON · SPRING SEMESTER  │  mono 10.5px / --rail-fg-mute
├──────────────────────────────┤
│ ▓▓▓▓▓▓▓▓░░░░░░░░  41%        │  course mastery bar, 4px, --m-proficient
│ 26 of 63 skills               │  mono 10px
├──────────────────────────────┤
│ Course home                   │
│ My progress                   │
│ Course challenge        ◔     │
├─ MARKETS ────────────────────┤   mono 10px / .16em / --rail-fg-mute
│ 02  Demand              ●●●○  │   unit + 4-segment unit-mastery strip
│ 03  Supply              ●●○○  │
│ 04  Equilibrium         ●○○○  │
│ 05  Elasticity          ○○○○  │
│ 06  Surplus & DWL       ○○○○  │
├─ FIRMS ──────────────────────┤
│ 07  Short-run costs     ○○○○  │
│ 08  Perfect competition ○○○○  │
│ 09  Monopoly            ○○○○  │
│ 10  Monopolistic comp.  ○○○○  │
│ 11  Market failure      ○○○○  │
├─ REFERENCE ──────────────────┤
│ Formula sheet                 │
│ Structure comparison          │
│ Graphing rules                │
│ Glossary                      │
│ Source corrections      ⚠ 10  │  amber count badge
│ Source index                  │
├──────────────────────────────┤
│ ◐ Theme      ⌘K Search        │
└──────────────────────────────┘
```

- Active row: `background:--rail-active`, `border-left:2px solid var(--focus-ring)`, label `#fff`, number `--demand`. Inherited from legacy `.navlink.on`, kept verbatim.
- The 4-segment strip is the unit mastery summary: each segment is one quartile of the unit's skills, filled at the ramp color of the *median* tier. On hover, a tooltip: `Demand — 3 of 5 skills at Proficient or better`.
- Module 1 appears in the list, greyed, non-clickable, with the meta `no notes — out of coverage`. The recon notes are explicit that the gap must be visible rather than silently absent.
- 1024–1279px: rail collapses to `--rail-w-collapsed` 64px, numbers only (`02`,`03`…), mastery strip becomes a single 3px vertical bar on the left edge of each row. Expands on hover to 264px as an overlay with `--shadow-3`.

## 2.3 Mobile navigation (<768px)

**No hamburger.** A fixed bottom tab bar, 58px + `env(safe-area-inset-bottom)`, `background:--surface`, `border-top:1px solid --rule`.

| Tab | Icon | Route |
|---|---|---|
| Course | stacked-bars glyph | `#/` |
| Practice | target glyph | `#/practice` |
| Progress | rising-line glyph | `#/progress` |
| Reference | book glyph | `#/ref` |

Active tab: icon and label at `--ink`, plus a 2px `--focus-ring` bar across the top of the cell. Inactive: `--ink-faint`. Labels are mono `--fs-3xs` uppercase. Targets are the full 1/4 width × 58px.

Search moves into the top bar as a persistent field at `#/` and `#/ref`, and collapses to a magnifier icon-button elsewhere.

768–1023px: rail becomes a left drawer, opened by a hamburger in the top bar, overlaid with `--scrim`, 300px wide, slides in over `--dur-slow`. Tab bar is hidden at this width.

## 2.4 Screen: Course home — `#/`

**Header** (inside the scroll, not sticky):
- eyebrow mono: `PRINCIPLES OF MICROECONOMICS`
- `h1` `--fs-4xl`: `Two diagrams carry the whole course.` — keep the legacy hero line verbatim; it is genuinely the best sentence on the site.
- standfirst `--fs-md --ink-soft`, 58ch: the existing "Modules 2 through 6 are all one graph…" paragraph.
- The two hero SVGs (market diagram / firm diagram) side by side ≥720px, stacked below.

**Body, in order:**

1. **"Up next" card.** Full width, `--r-md`, `--shadow-2`, 1px `--rule`, left edge 4px `--focus-ring`. The only strongly-affordanced thing above the fold.
   ```
   PICK UP WHERE YOU LEFT OFF
   Deadweight loss                            ◑ Familiar
   Unit 6 · Surplus & deadweight loss · Exercise · ~6 min
   You got 3 of 5 last time. 4 in a row levels this up.
   [ Practice ]  [ Read the article instead ]
   ```
   Selection rule: lowest-tier skill in the most recently touched unit; ties break toward the earliest module. If a unit test is unlocked and unattempted, it wins.

2. **Course mastery meter.** §3.4. Row of five counts under it: `Not started 37 · Attempted 9 · Familiar 8 · Proficient 6 · Mastered 3`.

3. **The unit grid.** `repeat(auto-fill, minmax(268px, 1fr))`, gap `--sp-3`. Each unit card:
   ```
   ┌─────────────────────────────────┐
   │ UNIT 6                     ◕ 62%│
   │ Surplus & deadweight loss       │  display 700 / --fs-lg
   │ 5 skills · 2 articles · 44 exs  │  mono --fs-3xs / --ink-faint
   │ ▓▓▓▓▓▓▓▓▓▓▓░░░░░░░              │  4px pill bar
   │ ⚠ 1 source correction           │  amber chip, only if the unit has one
   └─────────────────────────────────┘
   ```
   Hover: `translateY(-2px)`, `border-color:--ink`, `--shadow-2`. Inherited from legacy `.mod:hover`, kept.

4. **Course challenge strip.** Full-width, `--rail-bg` background, inverted text — a deliberate dark bar breaking the paper. `30 questions from all ten units. Unlocks at 40% course mastery.` With a lock glyph and a mini bar when locked.

5. **"What the course got wrong" strip.** Amber-bordered, `--flag-tint`. `Ten errors were found in the course's own materials — a $5,000 shortage that is really 4,000 units, an ATC of $8 that is really $7, and two elasticity answers that contradict the video's own rule. They are preserved here, not corrected away. → Read all ten`. This is a first-class feature of the product, so it gets first-class placement.

**Empty state (zero progress):** the Up-next card reads
> **START HERE**
> **Demand vs. quantity demanded**
> Unit 2 · Demand · Article · ~4 min
> Nothing tracked yet. This first one is a read, not a quiz.
> `[ Start reading ]`

and the mastery meter is replaced by a single line: `63 skills across 10 units. None started.`

## 2.5 Screen: Unit page — `#/unit/m6`

**Header block** (paper, not a card):
- back link: `← All units`, mono `--fs-xs`
- eyebrow: `UNIT 6`
- `h1` `--fs-4xl`: `Surplus & deadweight loss`
- standfirst, 58ch: the module's one-paragraph framing, lifted from the notes.
- **Unit mastery meter** (§3.4) at full width, with the tier legend under it.
- A row of chips: `5 SKILLS` · `44 EXERCISES` · `⚠ 1 CORRECTION` · `SOURCES: MCGLASSON, OPENSTAX`

**Body — the lesson list.** This is the heart of the app and must not look like a table of contents. Each row is `--r-md`, `--surface`, 1px `--rule`, `--shadow-1`, min-height 76px, `--sp-4` padding, grid `[dot 28px] [body 1fr] [meta auto] [chevron 20px]`.

```
┌──────────────────────────────────────────────────────────────┐
│  ◕   Consumer surplus                            Proficient  ›│
│      Article · 4 min · then 9 exercises            m6.cs      │
├──────────────────────────────────────────────────────────────┤
│  ◑   Producer surplus                              Familiar  ›│
│      Article · 3 min · then 7 exercises            m6.ps      │
├──────────────────────────────────────────────────────────────┤
│  ◔   Social surplus and efficiency                Attempted  ›│
│      Article · 3 min · then 8 exercises           m6.soc      │
├──────────────────────────────────────────────────────────────┤
│  ○   Ceilings and floors                        Not started  ›│
│      Article · 5 min · then 10 exercises           m6.cf      │
├──────────────────────────────────────────────────────────────┤
│  ○   Deadweight loss                            Not started  ›│
│      Article · 6 min · then 10 exercises  ⚠        m6.dwl     │
└──────────────────────────────────────────────────────────────┘
```

Skill IDs (`m6.cs`) render in mono `--fs-3xs` `--ink-faint`, right-aligned under the tier. They are shown deliberately: this student's notes are ID-organized and the recon docs use them as the canonical handle.

Expanding a row (click anywhere except the chevron) reveals the sub-items inline, indented 40px, each a 44px row: `Article`, `Exercise: 9 questions`, `Worked example: the hats market`. The chevron rotates 90° over `--dur-base`.

**Unit footer**, in order:
1. **Unit test card** — `--rail-bg`, inverted. `Unit 6 test · 12 questions · no hints · counts toward mastery`. Locked state: `Unlocks when 3 of 5 skills reach Familiar. You're at 2.` with the lock glyph and a 3px bar.
2. **Source corrections for this unit** — amber card, always expanded, quoting the correction verbatim:
   > ⚠ **The deadweight loss screencast says the shortage is "$5,000."**
   > It is **4,000**, and a shortage is a **quantity**, not a dollar amount.
   > *Source: McGlasson, deadweight loss screencast. Recorded in `source-corrections.md`.*
3. **Next unit** link — the legacy `.nextmod` component, kept as-is.

**Empty state (unit untouched):** the meter is replaced by `Nothing started in this unit yet.` and the first lesson row gets a `START HERE` mono chip in `--focus-ring`.

## 2.6 Screen: Lesson / article — `#/lesson/m6.cs`

Prose-first. This is where the editorial style is fully preserved — it *should* look like the legacy site here, because here it is a reading.

**Sticky sub-header**, 52px, `--paper` at 94% + `backdrop-filter:blur(8px)`, `border-bottom:1px solid --rule`:
`← Unit 6` · **Consumer surplus** · `◕ Proficient` · `[ Practice this skill ]` (pill, `--ink` fill, right)

**Body:** `--content-max` 820px. All the legacy prose components survive untouched: `.card`, `.dcard`/`.scard` with their curve-colored left edges, `.rule` (inverted memorize-this box), `.flag` (amber correction), `.exam` (dashed McGlasson-convention box), `.chain` (mono flowchart), `.tw` tables, `figure`+`figcaption`.

Two additions:

- **Provenance chips** on every figure and worked example, mono `--fs-3xs`, `--r-xs`:
  | Chip | Border / text | Meaning |
  |---|---|---|
  | `🔒 COURSE` | `--rule-strong` / `--ink-soft` | traceable to a named course source |
  | `🧠 DERIVED` | `--hint-border` / `--hint` | Claude-derived, labelled as such in the notes |
  | `🧪 INVENTED` | `--rule-strong` dashed / `--ink-faint` | built for the quiz engine, not course numbers |
  | `⚠ CORRECTION` | `--flag-border` / `--flag` | a known error in the source |
  These carry over the presence/verification codes from `recon-content-inventory.md` directly into the UI.

- **Inline check.** After each major section, a single-question inline exercise in a `--r-md` card — not a link to a quiz, the question itself. Correct → the card collapses to a one-line `✓ Consumer surplus is the triangle above P* and below D, out to Q*.` and the reader continues. This is the Khan article/exercise interleave.

**Footer of the lesson:** `[ Practice all 9 exercises ]` primary pill, full-width on mobile, plus `Next: Producer surplus →`.

## 2.7 Screen: Exercise player — `#/exercise/m6.cs`

Rail hidden. Page background `--paper` with the grid. Content column `--player-max` 720px, centered, `padding-top:--sp-8`.

**Player bar** (sticky, 60px, `--surface`, `border-bottom:1px solid --rule`, `--shadow-1`):
```
[×]   Consumer surplus                       ●●●○○○○○○○      ◆◆◆◆◇  4
      Unit 6 · Surplus & deadweight loss     3 of 10          streak
```
- `[×]` exits with confirm if ≥1 answered: *"Leave this round? Your answers so far are saved and count toward mastery."* `[ Leave ]` `[ Keep going ]`
- Progress dots: 10 dots, 7px, gap 5px. Answered-correct = `--correct` filled. Answered-incorrect = `--incorrect` filled. Current = `--ink` filled + 2px `--ink` ring, scaled 1.3. Unanswered = `--track`. Never a bar — dots make the round feel finite and short.
- Streak pips: §3.9.

**Body: the exercise card.** `--surface`, `--r-md`, 1px `--rule`, `--shadow-2`, padding `--sp-6` (`--sp-5` on mobile).

Vertical order:
1. Skill chip row — `m6.dwl` mono, plus `⚠ SOURCE CORRECTION` if the item touches a flagged fact.
2. Graph, if any (§6.4).
3. Prompt — display 600, `--fs-xl`, 44ch, `--ink`.
4. Answer region — one of six types (§3.6–3.11).
5. Hint accordion (§3.12) — collapsed.
6. Feedback region — empty until Check.
7. Action bar (§3.15).

**Below the card:** a single mono `--fs-3xs` link, `--ink-faint`, right-aligned: `Report a problem with this question`. Given that this product's stated purpose includes surfacing errors in the source material, the affordance to report a *new* one belongs in the player.

**Empty state:** unreachable — a skill with zero questions never renders a Practice button. If a focused round is requested for a skill with fewer than 4 items, the player pads from the parent unit and says so in the intro: `Only 3 questions are tagged Deadweight loss. Adding 4 more from Unit 6.`

## 2.8 Screen: Unit test intro & results — `#/test/m6`

Same player shell. See §3.16.

## 2.9 Screen: Progress dashboard — `#/progress`

`--content-max-wide` 1120px. Grid of cards, `repeat(auto-fit,minmax(300px,1fr))`, gap `--sp-4`.

**Header:** eyebrow `PROGRESS`, `h1` `Where you stand`, standfirst `Everything is stored in this browser. Nothing leaves the device.` plus `[ Export a backup ]` `[ Import ]` — honest and necessary, since the legacy engine lost everything on reload.

**Cards, in this order:**

1. **Course mastery** (spans 2 columns). The big meter, `--fs-3xl` percentage, the five-tier stacked bar, and the tier legend with counts.
2. **Streak & activity.** Current streak in days, best streak, and a 7-column × 5-row dot calendar of the last 35 days. Dot opacity by exercises answered: 0 → `--track`; 1–4 → 35% `--m-familiar`; 5–14 → 65%; 15+ → 100%. Never a green GitHub grid; it uses the mastery violet so the palette stays closed.
3. **Needs another pass.** Up to 5 rows, lowest accuracy first, each `[mastery dot] [skill name] [4/11] [Practice ›]`. Header count in `--flag`.
   *Empty:* `Nothing is flagged. Every skill you've attempted is at Familiar or better.`
4. **Recently mastered.** Up to 5, with the date. *Empty:* `No skills mastered yet. Mastered means five clean answers with no hints, spread over at least two sessions.`
5. **Unit breakdown.** Ten rows, each `[02] [Demand] [────────░░ 74%] [◕]`, clickable.
6. **Question types.** A small horizontal bar per answer type — `Multiple choice 84% · Numeric 61% · Click-on-graph 47% · Dropdown 78% · Multi-select 55% · Drag 70%`. Diagnostic, and it justifies having built six answer types.
7. **Test history.** Unit tests taken, score, date, `[ Retake ]`.

**Whole-page empty state** (nothing ever answered): all cards suppressed, replaced by one centered block —
> **Nothing tracked yet.**
> Finish one exercise and this page starts filling in.
> `[ Start with Demand ]`

## 2.10 Search

`⌘K` / `/` opens a centered overlay panel, 640px, `--r-lg`, `--shadow-3`, `--scrim` behind. Field is mono `--fs-md`. Results are the legacy `.hit` rows, upgraded with a mastery dot and a type chip (`ARTICLE` / `SKILL` / `GLOSSARY` / `FORMULA` / `CORRECTION`). Arrow keys move, Enter opens, Esc closes.

Empty state: `No match for "elastisity". Try "elasticity", "shutdown", "deadweight loss", or "pull effect".` — the suggestion list is drawn from the 57-term glossary, so it is always real vocabulary.

---

# 3. Component specs

Every state is enumerated. Unless stated, transitions use `--dur-fast` / `--ease-out`.

## 3.1 Lesson-item row

Grid: `28px 1fr auto 20px`, gap `--sp-3`, min-height 76px, `--r-md`, `--surface`, `1px solid --rule`, `--shadow-1`.

| State | Spec |
|---|---|
| **default** | as above; title `--font-display` 600 `--fs-md` `--ink`; meta mono `--fs-3xs` `--ink-faint` |
| **hover** | `border-color:--ink`; `--shadow-2`; `translateY(-1px)`; chevron `--ink`, `translateX(2px)` |
| **focus-visible** | focus ring; no translate (avoids the ring jumping) |
| **active/pressed** | `translateY(0)`; `--shadow-1`; `background:--surface-alt` |
| **expanded** | chevron rotated 90°; bottom radius 0; sub-list below shares the border; `background:--surface-alt` on the header |
| **current** (the Up-next target) | 4px left edge `--focus-ring`; `START HERE` chip if tier is empty |
| **locked** | `opacity:.55`; cursor default; lock glyph replaces the chevron; tooltip `Read the article first.` |
| **out of coverage** (Module 1) | `--surface-alt`, no shadow, no chevron, dashed 1px `--rule-strong`; meta reads `no notes — out of coverage` |
| **has correction** | a `⚠` glyph in `--flag` immediately before the skill ID |

Mobile: min-height 68px, meta wraps to two lines, the tier word is replaced by the dot alone (the dot keeps its `aria-label`).

## 3.2 Mastery dot

A 24px SVG. Radius 9, stroke 2.5. **Tier is geometry first, color second.**

| Tier | Arc | Fill | Stroke color | Center glyph |
|---|---|---|---|---|
| Not started | 0° (full ring at 1.5px, dashed 3-2) | none | `--m-empty` | — |
| Attempted | 90° | `--m-attempted-fill` | `--m-attempted` | — |
| Familiar | 180° | `--m-familiar-fill` | `--m-familiar` | — |
| Proficient | 270° | `--m-proficient-fill` | `--m-proficient` | — |
| Mastered | 360° solid | `--m-mastered-fill` | `--m-mastered` | ✓ in `--surface`, 1.8px stroke |

Arc starts at 12 o'clock, sweeps clockwise, `stroke-linecap:round`. Text equivalents used everywhere: `Not started` / `Attempted` / `Familiar` / `Proficient` / `Mastered`. `role="img"` + `aria-label="Consumer surplus: Proficient"`.

Sizes: 24px in lesson rows and the dashboard; 16px in the rail and search results; 32px in the lesson sub-header.

**Decayed variant:** if a skill has dropped a tier, the arc is rendered with `stroke-dasharray:2 2` and gains a small `↓` in `--ink-faint` at 4 o'clock. Tooltip: `Was Proficient. Dropped after two misses on 12 Mar.`

## 3.3 Progress bar

Pill, `--r-pill`, height 6px (4px in the rail, 10px for the course meter). Trough `--track`. Fill `--ink` for "round progress", `--m-proficient` for "mastery progress", `--correct` for "questions correct". `transition:width var(--dur-slow) var(--ease-standard)`.

| State | Spec |
|---|---|
| **empty** | trough only; a 1px `--rule` inset so the trough is findable in dark mode |
| **partial** | fill from left; `min-width:6px` so 1% is still visible as a dot |
| **complete** | fill 100%; a 1px `--correct` ring appears over `--dur-fast` |
| **indeterminate** | not used — every bar in this app knows its denominator |
| **segmented** (unit strips) | 4 segments, 2px gaps, each independently colored by tier |

Always paired with a text label. `role="progressbar"` with `aria-valuenow/min/max` and `aria-valuetext="26 of 63 skills"`.

## 3.4 Mastery meter

The stacked, five-tier version of the bar. Height 12px, `--r-pill`, segments in ramp order left→right with 1px `--surface` dividers.

```
Course mastery                                         41%
▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▒▒▒▒▒▒▒▒▒░░░░░░░░░░░░░░░░░░░░░░░░░░░░
● Mastered 3   ● Proficient 6   ● Familiar 8   ● Attempted 9   ○ Not started 37
```

Percentage formula (state it in the UI on hover): `(2×mastered + 1.5×proficient + 1×familiar + 0.5×attempted) / (2 × total skills)`. Mastery is not "questions right"; it is weighted tier occupancy, and the tooltip says so: `Weighted: Mastered counts 2, Proficient 1.5, Familiar 1, Attempted 0.5.`

| State | Spec |
|---|---|
| **zero** | full-width `--track`; label `63 skills. None started.`; legend hidden |
| **animating in** | segments grow left→right, `--dur-slow`, staggered 40ms per segment |
| **tier gained** | the gaining segment flashes `--ease-spring` scaleY 1→1.35→1 over `--dur-xslow`; the percentage number rolls (§4) |
| **hover on a segment** | that segment lifts to full opacity, others to 55%; tooltip lists the skills in that tier |

## 3.5 Exercise card

`--surface`, `--r-md`, `1px solid --rule`, `--shadow-2`, padding `--sp-6`.

| State | Spec |
|---|---|
| **fresh** | as above |
| **answering** | unchanged — the card must not react to selection, only the choice does |
| **checked-correct** | left edge grows to 4px `--correct` over `--dur-base`; card border stays `--rule` |
| **checked-incorrect** | left edge 4px `--incorrect`; **no shake, no red flash on the whole card** — the wrong choice alone carries it |
| **solution-open** | card grows; solution block appended with a `--surface-sunk` background |
| **transitioning out** | `opacity 1→0`, `translateY(0→-8px)`, `--dur-base --ease-in` |
| **transitioning in** | `opacity 0→1`, `translateY(10px→0)`, `--dur-slow --ease-out` |

The card never changes height abruptly. Feedback and solution regions animate `grid-template-rows: 0fr → 1fr` over `--dur-base`, which is the dependency-free way to animate to auto height.

## 3.6 Choice button (multiple choice)

`display:grid; grid-template-columns:26px 1fr 22px;` min-height 52px (60px mobile), `--r-sm`, padding `--sp-3 --sp-4`, text `--font-body --fs-md`, left-aligned. The letter (`A`–`D`) is mono `--fs-2xs` `--ink-faint`. The right cell holds the verdict glyph.

| State | Border | Background | Text | Letter | Glyph |
|---|---|---|---|---|---|
| **default** | 1px `--rule` | `--surface-alt` | `--ink` | `--ink-faint` | — |
| **hover** | 1px `--ink` | `--surface` | `--ink` | `--ink-soft` | — |
| **focus-visible** | 1px `--rule` + focus ring | `--surface` | `--ink` | `--ink-soft` | — |
| **selected (pre-check)** | **2px `--ink`** | `--surface` | `--ink` | `--ink`, letter cell gets a 22px `--ink` filled circle with `--surface` letter | — |
| **correct** | 2px `--correct` | `--correct-tint` | `--ink` | `--correct` | ✓ `--correct`, SVG path, draws over `--dur-base` |
| **incorrect** (what you picked) | 2px `--incorrect` | `--incorrect-tint` | `--ink` | `--incorrect` | ✕ `--incorrect` |
| **missed-correct** (the right one you didn't pick) | 2px dashed `--correct` | `--correct-tint` at 50% | `--ink` | `--correct` | ✓ outline only |
| **eliminated** (dimmed after check) | 1px `--rule` | `--surface-alt` | `--ink-soft` | `--ink-ghost` | — |
| **disabled** | 1px `--rule-soft` | `--surface-alt` | `--ink-ghost` | `--ink-ghost` | — |
| **struck** (user's own elimination, right-click / long-press) | 1px `--rule` | `--surface-alt` | `--ink-ghost`, `text-decoration:line-through` | `--ink-ghost` | — |

Semantics: `<button role="radio">` inside `role="radiogroup"`. Keys `1`–`4` and `A`–`D` select; arrows move; Enter checks. **The border weight jump 1px→2px is compensated by a 1px padding reduction** so nothing shifts.

## 3.7 Multi-select

Same button, but a 20px square `--r-xs` checkbox in the left cell instead of a letter, and `role="checkbox"`. Checked: `--ink` fill, white tick drawn over `--dur-instant`. Post-check, each row independently shows ✓/✕ against the key, and a summary line appears: `You got 3 of 5. You missed "P = MC" and wrongly included "accounting profit is zero."` Note the precision — it names both directions of error.

Prompt convention: multi-select prompts always end with `Select all that apply.` in `--ink-soft`.

## 3.8 Numeric input with unit suffix

```
┌───────────────────────────────┐
│ $  16,000                     │   ← prefix chip inside the field
└───────────────────────────────┘
  Round to the nearest dollar.
```

Field: `--r-sm`, 1px `--rule`, `--surface`, height 52px (56 mobile), `--font-mono --fs-lg`, `text-align:left`, `padding-left` = prefix width + `--sp-3`. Prefix/suffix chips (`$`, `%`, `units`, `hats`) are mono `--fs-sm` `--ink-faint` on `--surface-sunk`, `--r-xs`, non-selectable, inside the field bounds.

`inputmode="decimal"`, `enterkeyhint="done"`, `autocomplete="off"`. Commas and `$` typed by the student are stripped before comparison. Tolerance is declared per item (`±0.5%` for elasticity, exact for integers like `Q* = 6`).

| State | Spec |
|---|---|
| **empty** | placeholder is the *format*, not the answer: `0` or `0.00` in `--ink-ghost` |
| **focus** | focus ring; border `--ink` |
| **filled** | value `--ink` |
| **invalid format** (letters typed) | border `--flag`, helper text swaps to `Numbers only — no units, the $ is already there.` No blocking; Check stays enabled |
| **checked-correct** | border 2px `--correct`, background `--correct-tint`, ✓ pinned right |
| **checked-incorrect** | border 2px `--incorrect`, background `--incorrect-tint`, ✕ right; and **the correct value appears beneath in mono**: `Correct answer: $16,000` |
| **near-miss** | if within 10× or off by a sign, a `--flag` helper line: `You're off by a factor of 2 — check whether you halved the triangle.` |
| **disabled** | `--surface-alt`, `--ink-ghost` |

Helper text sits below at `--fs-sm --ink-soft` and always states rounding and units before the answer is given.

## 3.9 Dropdown-in-sentence

The sentence renders as body serif at `--fs-md`, with inline `<select>`-styled buttons.

> If demand ▾**rises**▾ and supply ▾**falls**▾, then equilibrium quantity is ▾**ambiguous**▾ and equilibrium price ▾**rises**▾.

Each control: inline-flex, `--r-xs`, 1.5px bottom border `--ink-soft`, background `--surface-alt`, padding `2px --sp-2`, `--font-display` 600, min-height 34px (44px mobile via extra vertical padding), a 10px caret in `--ink-faint`.

| State | Spec |
|---|---|
| **unset** | text is the placeholder `choose…` in `--ink-ghost`, italic |
| **open** | native `<select>` on mobile; a custom `--r-sm --shadow-2` popover on desktop, 200ms fade |
| **set** | `--ink`, bottom border `--ink` |
| **correct** | bottom border 2px `--correct`, background `--correct-tint`, ✓ 12px trailing |
| **incorrect** | bottom border 2px `--incorrect`, background `--incorrect-tint`; **the correct token is shown struck-through beside it**: `~~falls~~ rises` |
| **disabled** | `--ink-ghost`, no border |

Partial credit is shown per blank, and the summary line reads e.g. `Three of four blanks right. Quantity is the ambiguous one here, not price.`

## 3.10 Click-on-graph

A transparent `<g>` of hit targets over the diagram.

- **Point targets** (`click where MR = MC`): invisible `<circle r="18">` in user units (≈26px rendered at desktop scale), `pointer-events:fill`.
- **Region targets** (`click the deadweight-loss triangle`): `<path>` matching the region exactly, `fill:transparent`.

| State | Spec |
|---|---|
| **idle** | targets invisible; cursor `crosshair` over the plot; a mono `--fs-3xs` instruction sits above the plot: `Click the graph.` |
| **hover** (desktop) | region fills at 10% `--ink`; point targets show a 6px `--ink-ghost` ring |
| **placed** | a 9px `--ink` crosshair marker with 1px droplines to both axes; a readout chip top-right of the plot in mono: `P = $14 · Q = 6` |
| **placed, region** | region fills 18% `--ink`, outline 2px dashed `--ink` |
| **correct** | marker/region recolors to `--correct`; the *target* region is outlined 2px solid `--correct` |
| **incorrect** | your marker stays `--incorrect` with a ✕; the correct region animates in at 18% `--correct` with a 2px solid outline over `--dur-slow`; a leader line connects the two with the label `about 4 units and $8 of price apart` |
| **disabled** | `pointer-events:none`, plot at 70% opacity |

Snapping: to the nearest gridline within 8 user units; the readout always shows the snapped value so the student learns to read gridlines.

## 3.11 Drag (matching / ordering)

Used for e.g. *"Order these four steps of McGlasson's analysis"* and *"Drag each determinant to Demand-side or Supply-side."*

Chips: `--r-pill`, `--surface`, 1.5px `--rule`, `--font-body --fs-sm`, min-height 40px (44 mobile), a 6-dot grip glyph in `--ink-ghost` on the left.

| State | Spec |
|---|---|
| **idle** | as above |
| **hover** | border `--ink`, `--shadow-1`, cursor `grab` |
| **lifted** | `--shadow-3`, `scale(1.03)`, `rotate(-1deg)`, cursor `grabbing`; original position leaves a 1px dashed `--rule-strong` ghost |
| **over a valid drop zone** | zone background `--hint-tint`, 2px dashed `--hint`; a 3px `--ink` insertion line for ordered lists |
| **over an invalid zone** | zone unchanged; chip gets `cursor:no-drop` |
| **dropped** | chip settles with `--ease-spring` over `--dur-base` |
| **correct** | 2px `--correct`, `--correct-tint`, ✓ |
| **incorrect** | 2px `--incorrect`, `--incorrect-tint`; correct position indicated by a `--correct` dashed outline in the slot it should have gone to |

**Mandatory non-drag path.** Every drag interaction also works as *tap-to-select then tap-to-place*, and as keyboard (Space lifts, arrows move, Space drops, Esc cancels). Drag is never the only way. On mobile the tap path is the default and dragging is the affordance for people who reach for it.

## 3.12 Hint accordion

Collapsed: a full-width button, 48px, `--r-sm`, `background:transparent`, `1.5px dashed --hint-border`, text `--font-mono --fs-xs` `--hint`, uppercase, `+.09em`: `NEED A HINT?  ·  3 AVAILABLE`. A lightbulb-less design on purpose — a bulb glyph would be the most saccharine thing on the page. Left icon is a 14px question-mark-in-circle in `--hint`.

Expanded, one hint at a time:

```
┌ 1.5px dashed --hint-border, --hint-tint, --r-sm ─────┐
│ HINT 1 OF 3                                          │  mono --fs-3xs --hint
│ Which side of the graph is "willingness to pay"      │  body --fs-sm --ink
│ read from — the vertical axis or the horizontal?     │
│                                    [ Next hint → ]   │  ghost pill
└──────────────────────────────────────────────────────┘
```

| State | Spec |
|---|---|
| **collapsed** | as above |
| **hover** | border solid `--hint`, background `--hint-tint` |
| **hint 1..n−1 shown** | previous hints stay visible, stacked, previous ones at `--ink-soft`; the newest at `--ink` |
| **last hint shown** | `Next hint` is replaced by the line `That's the last hint. The full solution is below when you want it.` in `--ink-soft --fs-sm` |
| **exhausted + still wrong** | the Show-solution button in the action bar promotes from ghost to solid |
| **disabled** (unit test / course challenge) | the whole accordion is replaced by one mono line: `No hints on a unit test.` in `--ink-faint` |

Reveal animation: `grid-template-rows:0fr→1fr` + `opacity 0→1`, `--dur-base --ease-out`. Hint use is recorded and affects mastery (a hinted correct counts, but does not advance a streak).

**Hint-writing rule for the content team: a hint asks a question or names the tool. It never states a fact that is the answer.** Three-rung ladder for `m6.cs`:
1. `Which axis tells you the most a buyer would pay?`
2. `Consumer surplus is a triangle. What are its three boundaries?`
3. `Base = Q*. Height = (demand intercept − P*). You have both numbers.`

## 3.13 Step-by-step solution reveal

Triggered by `Show me why`. Renders inside the exercise card, `--surface-sunk`, `--r-sm`, padding `--sp-5`, separated by a `--sp-5` margin and a 1px `--rule` above.

```
WORKED SOLUTION                                          [ collapse ]

  1  Read the two intercepts off the graph.
     Demand hits the price axis at $18. Supply hits at $2.

  2  Find equilibrium.
     P* = $10, Q* = 4,000 hats.

  3  Consumer surplus is the triangle above P* and below D.
     Base = Q* = 4,000. Height = $18 − $10 = $8.

  4  Apply the formula.
     CS = ½ × base × height
        = ½ × 4,000 × 8
        = $16,000                                        ← underlined

  ─────────────────────────────────────────────────────────
  🔒 COURSE   McGlasson, "Consumer Surplus" screencast — the hats market.
  Exam note: McGlasson wants the formula line written out before the number.
```

- Steps are a numbered list; the number is mono `--fs-2xs` in a 22px `--ink` filled circle, `--surface` text.
- Step titles are `--font-display` 600 `--fs-sm`; step bodies are serif `--fs-md`.
- Formula lines are mono `--fs-md` on `--surface`, `--r-xs`, indented.
- **The final answer is underlined** — `text-decoration: underline; text-underline-offset:3px; text-decoration-thickness:2px`. This is not decoration; `graphing-conventions.md` says McGlasson grades underlined answers, so the app models the format she wants.
- Every solution ends with a provenance line and, where one exists, an **exam note** in the dashed `.exam` style.
- If the item touches a source correction, the solution ends with the amber `.flag` block instead, quoting the error verbatim.

| State | Spec |
|---|---|
| **hidden** | not in the DOM |
| **revealing** | steps stagger in, 60ms apart, `opacity 0→1` + `translateY(6px→0)`, `--dur-base` |
| **shown** | as above; the action-bar button becomes `Next question` |
| **collapsed again** | `grid-template-rows→0fr`, `--dur-base`; the button returns to `Show me why` |
| **on a test** | available only after the test is submitted, in the review screen |

## 3.14 Streak indicator

Five pips, 9px, `--r-pill`, gap 5px, in the player bar; plus the count in mono `--fs-2xs`.

| State | Spec |
|---|---|
| **0** | five `--streak-pip-empty` pips; count hidden |
| **1–4** | n pips `--streak-pip-full`; each fills with `scale(0→1)` `--ease-spring` `--dur-instant`; count shown |
| **4** | the fifth empty pip gets a 1.5px `--streak-pip-full` ring and a slow 1.6s `--ease-in-out` opacity pulse .55↔1 |
| **5 (goal)** | all five recolor to `--streak-goal` over `--dur-fast`, scale 1→1.25→1 with `--ease-spring`, then the row collapses to a single pill chip `5 IN A ROW` in `--streak-goal` for 2.2s and resets to 0 pips |
| **broken** | filled pips drain right→left, 50ms apart, `--dur-instant` each, to `--streak-pip-empty`. **No red. No shake.** The message lives in the feedback text, not the pips. |
| **hint used** | the pip does *not* fill; a 1.5px `--hint` ring is drawn on the pip that would have filled, with the tooltip `Hinted answers don't extend a streak.` |
| **reduced motion** | pips change color instantly; no pulse, no scale |

The 5-in-a-row goal is what advances a tier (see §5 mastery strings).

## 3.15 The button ladder

One primary action at a time. Bottom of the exercise card on desktop; a fixed 72px action bar on mobile (`--surface`, `border-top:1px solid --rule`, `--shadow-2` upward, `padding-bottom:env(safe-area-inset-bottom)`).

Sequence:

| Phase | Left (ghost) | Right (primary) |
|---|---|---|
| nothing selected | `Skip for now` | **`Check`** — disabled |
| selected, unchecked | `Skip for now` | **`Check`** — enabled |
| checked, correct | — | **`Next question`** |
| checked, correct, last item | — | **`Finish round`** |
| checked, incorrect, attempt 1 | `Show me why` | **`Try again`** |
| checked, incorrect, attempt 2 | — | **`Show me why`** (promoted to primary) |
| solution shown | — | **`Next question`** |
| test mode | `Flag for review` | **`Next`** (never `Check` — tests grade at the end) |

Primary button: `--r-pill`, height 48px (52 mobile), `--font-mono --fs-xs` uppercase `+.09em`, `--ink` fill, `--ink-invert` text, `padding:0 --sp-6`. Mobile: full width, ghost stacked above at 44px.

| State | Spec |
|---|---|
| **default** | as above |
| **hover** | background lightens to `#24384a` (light) / `#22303d` (dark) |
| **focus-visible** | focus ring, offset 3px |
| **active** | `scale(.985)`, `--dur-instant` |
| **disabled** | `opacity:.38`, cursor default, `aria-disabled="true"` (kept focusable so a screen reader can find it) |
| **loading** | never — everything is local and synchronous |
| **correct-primary** (`Next question` after a right answer) | fill stays `--ink`; a 3px `--correct` underline sits beneath the pill. The button is **not** green — green is the verdict's, not the navigation's. |

Keyboard: `Enter` fires the primary throughout. `Enter` again on the results screen starts the next round. This makes a ten-question round drivable with number keys and Enter only, which matters more than any animation in this document.

## 3.16 Unit test — intro and results

### Intro screen

Player shell, no dots, no streak. Centered, 560px.

```
        UNIT 6 TEST
        Surplus & deadweight loss              display 800 / --fs-2xl

        12 questions · about 15 minutes

        ┌──────────────────────────────────┐
        │  ○  No hints, and no feedback     │   --surface, --r-md,
        │     until you finish.             │   rows separated by --rule-soft
        │  ○  Counts toward mastery on all  │
        │     five skills in this unit.     │
        │  ○  Leave any time — answers save │
        │     as you go.                    │
        │  ○  You can retake it. The best   │
        │     attempt is the one that counts│
        └──────────────────────────────────┘

        Skills covered
        ◕ Consumer surplus   ◑ Producer surplus   ◔ Social surplus
        ○ Ceilings and floors   ○ Deadweight loss

                    [ Start the test ]
                 Not yet — practice more
```

Locked variant: primary is disabled, and above it — `Unlocks when 3 of the 5 skills reach Familiar. You're at 2.` with a 2-of-3 segmented bar and `[ Practice Ceilings and floors ]` as the primary instead.

Resume variant: `You're 7 of 12 into this test. [ Resume ] [ Start over ]`.

### Results screen

```
        UNIT 6 TEST · COMPLETE

        10 / 12                                display 800 / --fs-3xl / --ink
        83%. Unit 6 is now Proficient.         --fs-md --ink-soft

        ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓░░░  Unit mastery 62% → 78%
                                                (the meter animates the delta)

        BY SKILL
        ◕→◕  Consumer surplus            3/3   ▓▓▓▓▓▓▓▓
        ◑→◕  Producer surplus            2/2   ▓▓▓▓▓▓▓▓   ↑ Proficient
        ◔→◑  Social surplus & efficiency 2/3   ▓▓▓▓▓░░░   ↑ Familiar
        ○→◔  Ceilings and floors         2/2   ▓▓▓▓▓▓▓▓   ↑ Attempted
        ○→○  Deadweight loss             1/2   ▓▓▓▓░░░░

        WORTH ANOTHER PASS
        Deadweight loss — you took the shortage as a dollar amount both times.
        That is the exact error in the source screencast; the shortage is a
        quantity, 4,000 units, not $5,000.
                                          [ Practice deadweight loss ]

        [ Review all 12 questions ]   [ Back to Unit 6 ]
```

Score color: **the big number is always `--ink`**, never green or red. A test score is information, not a verdict on the person. The *subline* carries the tone. This is a deliberate departure from the legacy `.pr-big.good/.mid/.bad` coloring, which paints a 5/10 in the same crimson as a wrong answer and reads as a scold.

Review screen: all 12 items in a vertical list, each collapsed to `[✓/✕] [prompt, 1 line] [skill chip]`, expanding to the full item with your answer, the key, and the worked solution.

## 3.17 Dashboard cards

Base card: `--surface`, `--r-md`, `1px --rule`, `--shadow-1`, padding `--sp-5`. Header row: mono `--fs-3xs` uppercase `--ink-faint` label on the left, an optional count chip on the right.

| Card | States |
|---|---|
| **Course mastery** | *zero* → single line, no meter · *partial* → meter + legend · *complete* → meter fully `--m-mastered` + a mono line `All 63 skills mastered. That is the whole course.` |
| **Streak & activity** | *no activity* → 35 empty dots + `Nothing yet this month.` · *active* → dots + `4-day streak · best 11` · *streak broken today* → `Last studied 3 days ago. Streaks reset after a day off — the mastery doesn't.` |
| **Needs another pass** | *empty* → `Nothing is flagged. Every skill you've attempted is at Familiar or better.` · *populated* → up to 5 rows, count chip in `--flag` |
| **Recently mastered** | *empty* → the definition (see §2.9) · *populated* → rows with dates |
| **Unit breakdown** | always 10 rows; untouched units render at `--ink-faint` with an empty bar |
| **Question types** | hidden entirely until ≥20 questions answered, then fades in — a chart of six near-zero bars is noise |
| **Test history** | *empty* → `No unit tests taken yet. Unit 2's test unlocks first.` |

All dashboard cards are also **print-friendly**: `@media print` drops shadows, forces `--surface` to white, and expands every card. The legacy site's print stylesheet is good and gets extended, not replaced — this student prints things.

## 3.18 Toast

Bottom-center on mobile (above the action bar), bottom-left on desktop. `--r-pill`, `--rail-bg`, `--rail-fg` text, `--shadow-3`, `--fs-sm`, padding `--sp-3 --sp-5`, max 420px. Auto-dismiss 4s, pauses on hover/focus, dismissible. Used only for: mastery tier gains, progress export/import, and `Streak restored — the source is wrong on that one` (§5).

---

# 4. Motion

## 4.1 What animates, and for exactly how long

| # | Thing | Property | Duration | Easing | Notes |
|---|---|---|---|---|---|
| 1 | Route change | `opacity 0→1`, `translateY 10px→0` | `--dur-slow` 320ms | `--ease-out` | inherited from legacy `@keyframes fade`, extended from 6px to 10px |
| 2 | Choice hover | `border-color`, `background` | `--dur-fast` 140ms | `--ease-out` | |
| 3 | Choice select | `border-width` via inset shadow | `--dur-instant` 90ms | `--ease-out` | shadow, not border, so no reflow |
| 4 | Verdict glyph draw | `stroke-dashoffset` | `--dur-base` 200ms | `--ease-out` | ✓ is a 2-segment path; ✕ two paths, 60ms apart |
| 5 | Feedback region open | `grid-template-rows 0fr→1fr` + `opacity` | `--dur-base` 200ms | `--ease-out` | |
| 6 | Hint accordion | same | `--dur-base` 200ms | `--ease-out` | |
| 7 | Solution steps | staggered `opacity` + `translateY 6px` | `--dur-base` each, 60ms stagger | `--ease-out` | caps at 6 steps of stagger, then all at once |
| 8 | Progress dot fill | `background-color`, `scale 1→1.3` on current | `--dur-instant` 90ms | `--ease-spring` | |
| 9 | Streak pip fill | `scale 0→1` | `--dur-instant` 90ms | `--ease-spring` | |
| 10 | Streak goal | `scale 1→1.25→1` + color | `--dur-slow` 320ms | `--ease-spring` | then the chip holds 2.2s |
| 11 | Streak break | pips drain right→left | `--dur-instant` each, 50ms apart | `--ease-in` | |
| 12 | Progress bar fill | `width` | `--dur-slow` 320ms | `--ease-standard` | |
| 13 | Mastery meter delta | `width` per segment, 40ms stagger | `--dur-slow` 320ms | `--ease-standard` | |
| 14 | Mastery tier promotion | dot `scale 1→1.35→1`, arc `stroke-dashoffset` sweep | `--dur-xslow` 520ms | `--ease-spring` | one ripple ring, `scale 1→2.1`, `opacity .35→0`, same duration. **One ring. Not confetti.** |
| 15 | Number roll (score, %) | integer tween | `--dur-slow` 320ms | `--ease-out` | only for values that changed |
| 16 | SVG curve draw-on | `stroke-dashoffset 600→0` | `--dur-draw` 900ms | `--ease-draw` | inherited from legacy `.draw`; second curve delayed 280ms. **Only on first view of a diagram**, tracked per diagram id — a curve that redraws every time you scroll is a distraction |
| 17 | Graph correct-region reveal | `opacity 0→.18` + outline `stroke-dashoffset` | `--dur-slow` 320ms | `--ease-out` | |
| 18 | Card exit / enter | see §3.5 | 200 / 320ms | `--ease-in` / `--ease-out` | exit completes before enter starts; total 520ms between questions |
| 19 | Sheet / modal | `translateY 100%→0` (mobile) or `scale .97→1` + `opacity` (desktop) | `--dur-slow` 320ms | `--ease-out` | scrim `opacity` `--dur-base` |
| 20 | Rail hover-expand (1024–1279px) | `width 64→264px` | `--dur-base` 200ms | `--ease-standard` | 120ms open delay, 240ms close delay |
| 21 | Toast | `translateY 12px→0` + `opacity` | `--dur-base` 200ms | `--ease-out` | |
| 22 | Chevron rotate | `transform rotate(0→90deg)` | `--dur-base` 200ms | `--ease-out` | |
| 23 | Button press | `scale(.985)` | `--dur-instant` 90ms | `--ease-out` | |
| 24 | Theme switch | `background-color`, `color`, `border-color` on `:root` | `--dur-base` 200ms | `--ease-standard` | applied via a temporary `.theme-transition` class on `<html>`, removed after 260ms, so it never taxes ordinary interactions |

## 4.2 What must never animate

- The whole exercise card on a wrong answer. No shake, no red flash, no buzz. A shake on a wrong answer is the difference between a tool and a slot machine.
- Layout width/height directly (except the two named cases above, both `grid-template-rows`).
- Anything on scroll. No parallax, no scroll-linked reveals. The legacy site has none; keep it that way.
- The paper grid background. Ever.
- Font size.

## 4.3 Reduced motion

The legacy rule is a blunt global kill (`animation-duration:.001ms !important`). Replace it with a graded fallback, because *some* motion carries meaning and removing it removes information.

```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --dur-instant:0ms; --dur-fast:0ms; --dur-base:0ms;
    --dur-slow:0ms; --dur-xslow:0ms; --dur-draw:0ms;
  }
  html { scroll-behavior:auto; }
  /* transforms are the problem, not opacity */
  *, *::before, *::after {
    animation-duration:1ms !important;
    animation-iteration-count:1 !important;
    transition-duration:1ms !important;
  }
}
```

Then the meaning-carrying cases are restored deliberately:

| Effect | Reduced-motion substitute |
|---|---|
| Curve draw-on (#16) | curves render complete, immediately |
| Streak goal burst (#10) | pips change color instantly; the toast still fires |
| Mastery promotion ripple (#14) | no ripple; the dot changes tier instantly and the toast fires |
| Route change (#1) | instant swap; focus still moves to the `h1` |
| Card exit/enter (#18) | instant; a 200ms `aria-live` delay is kept so screen readers aren't cut off |
| Solution stagger (#7) | all steps at once |
| Number roll (#15) | final value directly |
| Sheet (#19) | appears in place; scrim instant |
| Streak break drain (#11) | pips clear at once |

**Two things stay animated even under reduce, because they are opacity-only and communicate state that has no other channel:** the 1.6s pulse on the fifth streak pip becomes a static 1.5px ring (not animated), and the progress-bar width change becomes instant but keeps its `aria-valuetext` announcement. Everything that could induce vestibular discomfort — translate, scale, rotate — is removed without exception.

---

# 5. Voice

## 5.1 The register

The legacy engine's voice is already good: dry, competent, understated. `"Solid. Nothing here needs another pass."` That is the baseline and it should not be traded for Khan's warmth wholesale. The rule:

> **Warm in the moment, dry in the summary.** Correct/incorrect feedback may be encouraging. Scores, meters and dashboards stay factual.

Hard bans: exclamation marks (one exception, §5.5), "Awesome", "Great job", "Oops", "Uh oh", "You've got this", emoji as reaction, second-person praise about ability ("you're smart"). Praise the *work* or the *reasoning*, never the person.

Every incorrect message follows a fixed four-part shape:
1. **A soft verdict** — never the word "Wrong."
2. **What your answer would mean** — take it seriously as a claim.
3. **The rule that decides it** — stated in course vocabulary.
4. **Where it lives** — the skill, the source, or the formula.

## 5.2 Correct

Default, ~70% weight: `Correct.`

Contextual variants (deterministic, not random — each is triggered by a condition):

| Condition | String |
|---|---|
| second consecutive correct | `That's it.` |
| third+ consecutive | `Correct.` (back to plain — the streak pips carry the momentum, not the words) |
| correct after a miss on the same skill | `There it is.` |
| correct with no hints on an item the bank marks hard | `Clean — no hints on that one.` |
| correct on a skill that was previously flagged as weak | `That one used to trip you up. Not anymore.` |
| correct on the exact distractor pair the notes call a trap | `Right — and you dodged the trap. Q = 3 has the same profit per unit, but MR = MC says stop at 4.` |
| correct on a numeric item | `$16,000. Correct.` — echo the value; it confirms the format too |
| correct on a source-correction item | `Correct — and note the course itself gets this one wrong. See the flag below.` |

Explanation body after a correct answer is **still shown**, always, at `--fs-md --ink-soft`. Khan does this and it matters: getting it right by luck and getting it right by reasoning look identical to the app, so the app explains either way.

## 5.3 Incorrect

Real strings, drawn from real items in the bank and notes:

**Elasticity shape** (`m5.cls`, the first question in the current mixed round):
> **Not quite.**
> **Steep** is what *inelastic* looks like — a big price move buys only a small quantity move.
> Elastic demand is **relatively flat**: a small price change produces a large quantity response.
> *Rule: elastic means %ΔQD > %ΔP.*

**Shift vs. movement** (`m2.sm`):
> **That's the classic mix-up.**
> A change in the good's **own price** never shifts the curve — it moves you **along** it.
> Shifts come from the non-price determinants: income, related goods, tastes, expectations, number of buyers.
> *McGlasson calls these "non-income determinants," which is a slip — see the flag on this skill.*

**Shutdown rule** (`m8.shut`):
> **Close, but that's the wrong comparison.**
> Comparing **P to ATC** tells you whether the firm is making a profit. It does not tell you whether to keep the doors open.
> The shutdown decision compares **P to AVC**, because fixed costs are sunk in the short run and get paid either way.
> *P ≥ AVC → keep operating. P < AVC → shut down.*

**Deadweight loss units** (`m6.dwl`):
> **Not quite — check the units.**
> A shortage is a **quantity**, not a dollar amount. At the $6 ceiling, QD = 6,000 and QS = 2,000, so the shortage is **4,000 hats**.
> *The screencast says "$5,000" here. Both the number and the unit are wrong; this is a recorded source error.*

**Consumer surplus arithmetic** (`m6.cs`, numeric entry, answer $32,000 given):
> **You doubled it.**
> $32,000 is **total** surplus — consumer plus producer. Consumer surplus alone is the triangle **above P\* and below demand**: ½ × 4,000 × ($18 − $10) = **$16,000**.

**Off-by-a-factor near-miss** (numeric, any):
> **You're off by a factor of 2.** Check whether you took the half of the triangle.

**Cost curve identity** (`m7.avg`):
> **Not quite.**
> AFC is **FC ÷ Q**, and FC never changes — so AFC only ever falls. It is an asymptote; it never turns back up.
> The U-shaped ones are **AVC** and **ATC**.
> *The vertical gap between ATC and AVC is AFC. That gap narrows as Q rises.*

**Second wrong attempt on the same item:**
> **Still not it.** Take the hint, or open the worked solution — this one is worth reading through rather than guessing at.

**Skipped:**
> **Skipped.** It'll come back later in the round. Here's the answer for now.

## 5.4 Hint reveal

- On opening: no message. The hint speaks for itself.
- Under hint 1: `Hints don't cost you anything, but a hinted answer won't extend a streak.` — shown **once per session**, then suppressed.
- After the last hint: `That's the last hint. The full solution is below when you want it.`
- On a test, replacing the accordion: `No hints on a unit test.`

## 5.5 Mastery gain

Delivered as a toast plus the dot animation.

| Transition | String |
|---|---|
| — → Attempted | *(silent — no toast; the dot just fills. Attempting something is not an achievement.)* |
| Attempted → Familiar | `Familiar — Consumer surplus.` |
| Familiar → Proficient | `Proficient — Consumer surplus. Two clean rounds and it's mastered.` |
| Proficient → Mastered | `Mastered. Consumer surplus is done.` |
| Last skill in a unit reaches Proficient | `Unit 6 is Proficient. The unit test is open.` |
| Every skill in a unit Mastered | `Unit 6, all five skills mastered.` |
| Every skill in the course Mastered | `That's all 63 skills. The whole course is mastered.` — **the one place an exclamation mark would be earned, and it still doesn't get one.** |
| Tier regression | `Back to Familiar on Deadweight loss. The meter tracks recent work, not your best day.` |

Definition text, shown on first tier gain and on the dashboard: `Mastered means five clean answers with no hints, across at least two separate sessions.`

## 5.6 Streaks

| Event | String |
|---|---|
| goal reached | `Five in a row.` (chip) + toast `Consumer surplus → Proficient.` if it triggered a tier |
| at 4 | *(no words — the fifth pip pulses)* |
| broken | `Streak reset at 4. The last one was Reading shift direction — worth one more look.` |
| broken by a hint | *(nothing; the pip just doesn't fill, and the tooltip explains)* |
| broken on a flagged item where the source key is wrong | `That one doesn't count against you — the course's answer key is wrong here. Streak restored.` + the amber flag block. |

That last one is a small thing and it is the most on-brand string in the whole app. The product's thesis is that the source material has errors and the student shouldn't be punished for them; the streak logic should reflect the thesis.

## 5.7 Round results

Header is always factual, never graded by color:

- 9–10/10: `9 of 10. Nothing here needs another pass.`
- 6–8/10: `7 of 10. Two topics are worth a second look.`
- ≤5/10: `4 of 10. No single topic stands out — the whole round was shaky. Another pass would help.` *(inherited verbatim from the legacy engine; it's already right)*
- Focused round complete, improved: `8 of 10, up from 4. Deadweight loss is off the flag list.`
- Focused round complete, not improved: `5 of 10. Deadweight loss stays flagged. Try the article first — it's a six-minute read.`

Follow-up buttons keep the legacy copy: `Practice these topics` / `Another mixed round` / `Another round anyway`.

## 5.8 Empty and edge states — the full list

| Where | String |
|---|---|
| Dashboard, no data | `Nothing tracked yet. Finish one exercise and this page starts filling in.` |
| Up-next, no data | `Nothing tracked yet. This first one is a read, not a quiz.` |
| Unit not started | `You haven't opened this unit. Start with the article — it's about a four-minute read.` |
| No weak skills | `Nothing is flagged. Every skill you've attempted is at Familiar or better.` |
| Nothing mastered | `No skills mastered yet. Mastered means five clean answers with no hints, across at least two sessions.` |
| No tests taken | `No unit tests taken yet. Unit 2's test unlocks first.` |
| Search, no result | `No match for "elastisity". Try "elasticity", "shutdown", "deadweight loss", or "pull effect".` |
| Course challenge locked | `Unlocks at 40% course mastery. You're at 26%.` |
| Module 1 | `Module 1 predates these notes. There is nothing here — the gap is real, not an omission in this site.` |
| Skill with too few questions | `Only 3 questions are tagged Deadweight loss. Adding 4 more from Unit 6.` |
| Storage unavailable (private mode) | `This browser won't let the site save progress. You can still practice — nothing will be remembered after you close the tab.` |
| Import a bad backup file | `That file isn't a progress backup. Nothing was changed.` |
| Offline / fonts failed | *(silent — the fallback stack handles it)* |

---

# 6. Responsive

## 6.1 Breakpoints

Four, named after what changes, not after devices.

| Name | Range | What happens |
|---|---|---|
| `phone` | ≤ 599px | single column; bottom tab bar; fixed action bar in the player; graph sticky-pinned; base 16.5px; gutter 20px |
| `phone-lg` | 600–767px | same shell; two-up unit grid; graph no longer sticky (there's room) |
| `tablet` | 768–1023px | rail becomes an overlay drawer + hamburger; tab bar gone; gutter 34px; base 17px; two-up dashboard |
| `laptop` | 1024–1279px | rail persistent but collapsed to 64px, hover-expands |
| `desktop` | ≥ 1280px | rail persistent at 264px; three-up dashboard; graph and choices can go side-by-side in the player (§6.5) |

Container queries are used for the exercise card and dashboard cards (`@container (min-width: …)`) so a card behaves the same whether it sits in a 720px player or a 1120px dashboard. Baseline support is fine and the fallback is the phone layout.

## 6.2 What collapses, in order of width lost

| Element | ≥1280 | 1024–1279 | 768–1023 | ≤767 |
|---|---|---|---|---|
| Rail | 264px fixed | 64px, hover-expand | drawer + scrim | replaced by bottom tab bar |
| Curve-key legend in the top bar | shown | shown | shown | hidden (already true in legacy) |
| Search | inline field, 420px | inline field | icon → overlay | icon → overlay |
| Unit grid | 3–4 up | 3 up | 2 up | 1 up |
| Dashboard | 3 up | 2 up | 2 up | 1 up |
| Lesson row meta | tier word + skill id + duration | tier word + duration | dot + duration | dot only |
| Exercise: graph & choices | side-by-side if the graph is wide (§6.5) | stacked | stacked | stacked, graph sticky |
| Action bar | inline in the card, right-aligned | inline | inline | fixed bottom bar, full width |
| Solution steps | numbered circles in a left gutter | same | numbers inline | numbers inline, 20px indent |
| Tables | full | full | full | horizontal scroll inside `.tw` with a 24px right fade mask + `Scroll →` mono hint |
| Provenance chips | full text `🔒 COURSE` | full | glyph + first word | glyph only, with `aria-label` |

## 6.3 Touch

- 44×44 minimum below 768px, 36×36 above. Choice buttons are 60px tall on phone, dropdown-in-sentence controls get 44px of vertical padding-box even though their visual height is 34px.
- No hover-only affordances anywhere. Every tooltip has a tap equivalent (tap → popover, tap-outside → dismiss).
- `touch-action: manipulation` on all buttons to kill the 300ms delay; `touch-action: none` only on the drag surface and the graph canvas.
- Long-press (450ms) on a choice = strike it out. Long-press on a graph = open the fullscreen viewer.
- No swipe-to-advance in the player. An accidental swipe that submits an answer is unforgivable in a study tool.

## 6.4 Graph exercises at 375px — the hard problem, solved

Measured baseline: a `0 0 420 300` viewBox rendered into 285px of available width scales by **0.679**, so `.lbl` at 11px renders at **7.46px** and `.lbl.sm` renders at **6.45px**. Both are unreadable. Four coordinated fixes:

### (a) Counter-scaled labels

Set a CSS variable equal to the render scale and divide every SVG font size by it, so rendered label size is scale-invariant.

```css
figure svg { --svg-scale: 1; }
.lbl    { font-size: calc(11px   / var(--svg-scale)); }
.lbl.sm { font-size: calc(9.5px  / var(--svg-scale)); }
.ttl    { font-size: calc(10.5px / var(--svg-scale)); }
/* stroke widths get the same treatment so hairlines don't vanish */
.gx { stroke-width: calc(1px / var(--svg-scale)); }
```

A single `ResizeObserver` over all `svg[data-responsive]` sets `--svg-scale = clientWidth / viewBoxWidth`, clamped to `[0.6, 1]` — above 1 (large desktop) labels are allowed to grow with the graph, below 0.6 the counter-scaling would overflow the plot, and that's what fix (b) is for. Twelve lines, no dependency.

At 0.679 the `.lbl` computed size becomes `11 / 0.679 = 16.2` user units, which renders at exactly 11 CSS px. Problem solved for the 375–599px band.

### (b) A phone viewBox variant, only where it's needed

Counter-scaled labels are physically larger *in user units*, so on a dense graph they will collide. Each of the 10 `GRAPHS` entries therefore declares two attributes:

```
data-vb="0 0 420 300"          /* the existing layout */
data-vb-narrow="0 0 300 260"   /* plot area identical, gutters widened, minor ticks dropped */
```

Under 600px the SVG swaps to `data-vb-narrow` and gains `data-density="low"`, which hides `.lbl.minor` (every other axis tick) via CSS. On the monopoly graph, the x-axis goes from `2 4 6 8 10 12 14` to `2 6 10 14`, and the y-axis from `9 18 27 36` to `18 36` — while `$22`, `$14`, `MR=MC` and `Q*=6`, the four labels the *question* is about, all stay. Authoring cost is one extra attribute and a `class="minor"` on about eight `<text>` nodes per graph.

### (c) Sticky graph, capped height

```css
@media (max-width: 599px) {
  .ex-fig {
    position: sticky; top: var(--topbar-h); z-index: var(--z-sticky-graph);
    max-height: 38vh; margin-inline: calc(-1 * var(--sp-5)); /* full-bleed the card */
    background: var(--surface);
    border-block: 1px solid var(--rule); border-radius: 0;
    box-shadow: 0 6px 12px -8px rgba(22,35,47,.25);  /* only once stuck */
  }
  .ex-fig svg { max-height: calc(38vh - 16px); width: auto; margin-inline: auto; }
}
```

The graph pins under the player bar while the prompt and choices scroll beneath it. On an iPhone 13 (812px tall) that leaves ~430px for prompt + choices, enough for the prompt and two full choices — which is the right amount, because it forces scrolling and scrolling is how you notice there are four options. The stuck shadow appears only when stuck, via an `IntersectionObserver` sentinel.

### (d) Tap to expand

A 36×36 expand button in the graph's top-right corner (mono `⤢`, `--surface` fill, `--rule` border, `--r-xs`). Also triggered by long-press anywhere on the plot.

Fullscreen viewer: `position:fixed; inset:0;` `--surface`, `--r-lg` on the inner frame, `--shadow-3`, `--z-sheet`. Contains the **wide** viewBox at full device width in landscape orientation-lock-free layout, pinch-zoom enabled (`touch-action:pinch-zoom`), pan by drag, double-tap to reset, and a `Close` pill at the bottom. The prompt text repeats at the top in `--fs-sm` so you don't lose the question. Closing returns scroll position exactly.

### (e) Click-on-graph on a phone

The interaction that is hardest to get right, specified fully:

1. The graph is **not** sticky in click-on-graph mode — it gets the full card width and up to 52vh, because precision beats context here.
2. **Tap places a provisional marker.** The marker renders as a 10px `--ink` crosshair, but is drawn **28px above the actual touch point** with a 1px leader line down to it, so the finger never covers the thing being placed.
3. A **readout chip** pins to the plot's top-right: mono `--fs-2xs`, `P = $14 · Q = 6`, snapped to the nearest gridline within 8 user units.
4. A **nudge pad** appears below the graph: four 44×44 arrow buttons in a plus arrangement, each moving the marker one gridline. This is the precision path, and it is also the keyboard path (arrow keys do the same thing) and the screen-reader path.
5. **Nothing submits on tap.** The `Check` button in the action bar is the only submit. A student can place, nudge, re-place, and re-nudge indefinitely.
6. For **region** targets, tapping fills the region at 18% `--ink` with a 2px dashed outline, and the readout chip names it: `Region selected: 4 corners`. Regions smaller than 44×44 rendered px get an invisible expanded hit path.
7. `aria`: the plot is `role="application"` with `aria-label="Monopoly cost and revenue graph. Use arrow keys to move the marker, Enter to place."` and a visually-hidden live region announcing `Price 14 dollars, quantity 6` on every nudge.

### (f) Numeric and dropdown on a phone

- Numeric: `inputmode="decimal"` gives the number pad. The field is 56px tall and sits **above** the fold relative to the action bar; when the soft keyboard opens, the action bar rides above it via `env(keyboard-inset-height)` where supported, and via a `visualViewport` resize listener where not.
- Dropdown-in-sentence: below 600px, controls use the **native** `<select>`, which gets the platform wheel picker. A custom popover is worse on every phone.

## 6.5 One desktop-only affordance

At ≥1280px, when an exercise has a graph *and* four short choices, the player switches to a two-column layout: graph left at 420px, prompt + choices right at 300px, both inside the 720px card widened to 800px. Condition: every choice string is ≤ 28 characters (which is true for all the read-off-the-graph items — `4`, `6`, `8`, `11`). Otherwise it stays stacked. This is the only layout that exists solely for large screens, and it exists because reading a value off a graph while the options sit beside it is genuinely how the task works on paper.

---

# 7. What carries over verbatim from the legacy site

For the implementer: do not redesign these. They are already right.

| Thing | Where in `legacy-reference.html` |
|---|---|
| `.rule` — the inverted "memorize this" box | line 199 |
| `.flag` — the amber source-correction box | line 208 |
| `.exam` — the dashed McGlasson-convention box | line 216 |
| `.chain` — the mono cause-effect flowchart | line 220 |
| `.dcard` / `.scard` — curve-tinted left-edge cards | line 196 |
| `.src` — the source provenance tag | line 148 |
| SVG curve classes `.cd .cs .ck .cq .gx .ax .lbl .ttl .pt` | lines 172–184 |
| `.draw` / `@keyframes draw` — curve draw-on | line 185 |
| `.nextmod` — the next-module footer link | line 300 |
| `.navlink.on` — the active rail treatment | line 66 |
| The whole `@media print` block | lines 320–331 |
| The hero copy `Two diagrams carry the whole course.` | line 384 |
| `No single topic stands out, but the round was shaky overall. Another pass would help.` | line 2435 |

## 7.1 What changes, and why — the short version

| Change | Reason |
|---|---|
| `--ink-faint` #8a9aa6 → #5f7280 | old value was 2.42:1 on paper — failed AA for text |
| `--demand` #c0326b → #b02b60, `--supply` #12796b → #0d6a5d, `--flag` #a56410 → #8f5409 | one step darker each, to clear 4.5:1 on white; hue and character unchanged |
| Verdicts move off the curve colors onto green/red | crimson-wrong next to a crimson demand curve is a real confusion, observed live |
| Radii split into paper (3–4px) vs app (8–12px) | register signal |
| Rail hidden in the exercise player | focus |
| Bottom tab bar replaces the mobile "MENU" disclosure | the disclosure hides navigation behind a tap and reads as a document TOC |
| A dark theme exists | there wasn't one |
| Results score is `--ink`, not green/amber/crimson | a 5/10 painted the same crimson as a wrong answer reads as a scold |
| The reduced-motion rule becomes graded rather than a blanket kill | some motion carries information that has no other channel |
| SVG labels counter-scale | 7.46px rendered labels, measured |

---

# 8. Implementation notes

- **One stylesheet, one `:root`.** Every value in §1 is a custom property. No hard-coded colors anywhere else in the codebase; a grep for `#[0-9a-f]{6}` outside the token block should return only the `@font-face` fallbacks and the SVG source data.
- **Theme resolution order:** `localStorage.theme` → `data-theme` on `<html>` set before first paint by an inline script in `<head>` (prevents flash) → `prefers-color-scheme`. The toggle writes `localStorage` and flips the attribute.
- **`aria-live="polite"`** on the feedback region only. Never `assertive` — a wrong answer interrupting a screen-reader user mid-sentence is hostile.
- **Focus management:** on route change, focus moves to the view's `h1` (`tabindex="-1"`). On Check, focus moves to the feedback region heading. On Next, focus moves to the new prompt. A ten-question round should be completable with no mouse and no lost focus.
- **The SVG token bridge.** SVGs must use `var(--demand)` etc. and never literal hex, so dark mode works without a second set of diagrams. That means diagrams are inline SVG in the document, not `<img src>`, which is already true of the legacy site.
- **Print.** Extend the existing print stylesheet to cover the new screens: the dashboard prints as a one-page mastery report; the exercise player prints as the question plus the worked solution (useful for the QR assignments this course grades on handwritten work); the mastery dots print as their text labels, since the ramp is invisible in greyscale.
