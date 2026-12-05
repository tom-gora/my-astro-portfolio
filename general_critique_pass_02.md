# Design-Scoped Critique — Pass 02

*Written in plan mode (harness permits only plan-directory writes). Move to project root alongside pass 01 when switching to a build agent.*

- **Date:** 2026-12-05
- **Method:** dual-agent (A: ses_db8992050ffevUXIZ2tO8YJZq3 · B: ses_db899204cffesRxuSH12VcfYy4)
- **Scope (user brief):** design iteration only — hierarchy, composition, typography, color/contrast, tokens, states, motion, imagery, responsive. Content/copy, meta/SEO, IA of written content, CV reachability, contact channels parked. Steel-blue world kept; token/element-level refinement. Owner question: is the pseudo-glassmorphism pill effect too much, and what are stronger treatments for featuring skills?
- **Run notes:** Same 5 URLs × 2 viewports, light theme; dark theme static CSS analysis. Detector overlay skipped (no injection path). Dev toolbar excluded. Detector declines no URLs this pass (404 not scanned by design instruction). Advisory-only scans exit 0 despite findings.

## The pill verdict

**The effect is not too much — the recipe is broken and the dosage undocumented.**
- Working glass = translucency over something real: pills over wave bands (`color-mix` see-through), card chips (`backdrop-filter: blur(6px)` over imagery).
- Broken flagship: Skills box / Nav pill / cards layer translucent wash OVER the dark `--pill-border` border-box gradient → gradient bleeds through interior; Skills slab ~60% lightness, body text ~2.7:1 (detector: 2.5–2.6:1). P0.
- Frost over plain canvas degenerates to gray box + border → placement question, not quantity.
- No dose ladder: opacities 0.55/0.45/0.4/0.75 inline, two mechanisms, no `--surface-1..3`.
- Owner instinct confirmed: repair recipe, tokenize doses, concentrate translucency where there is something to see through.

### Alternative treatments for featuring skills (in-world)
1. **One instrument panel** — single full-width frosted console (repaired nav-pill recipe: wash ~0.85, ring via mask outside fill, blur 12px, --shadow-md), 1px hairline dividers, rose gradient icons, Rubik heading --text-xl, body --ink-soft.
2. **Numbered editorial rows** — 01/02/03 oversized numerals (outline or accent-ink), 1px --edge rules, heading + dek + right-aligned chips; hover lifts wash to 0.5 and fills the numeral with accent gradient. Strongest de-escalation; glass stays scarce.
3. **Hexagon badges** — three small hex badges (signature clip-path, steel ring, hard offset shadow from --portrait-shadow, no fill), rose gradient icons inside, in a shallow arc beside the portrait; shape carries emphasis instead of boxes.

## Within-world craft verdict

**Intent A−, execution C+.** Token architecture correct (12-step role ramp, semantic aliases, per-theme flip, tokenized transitions). Leaks: raw step numbers in components (body/.section-header = --neutral-4, .back-link = --neutral-2); undefined tokens referenced (--bg-image-subtle-1/2 → dead Featured-Projects backdrop band); dead tokens (--edge, --ink-strong, --gradient-accent) + orphaned .mention-card; CTA hand-copied in 404 with extra shadow; 4 inline font-size/margin hacks; 2 scale:0.8 hacks; 4 !important.

## Design Health Score (design lens; NOT comparable to pass 01)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Hover-only states; no pressed/active (F8 → 3) |
| 4 | Consistency and Standards | 2 | Broken recipe, 3 imagery systems, 2 CTAs, h2 ×4 sizes (F1, F9, F13 → 3) |
| 6 | Recognition Rather Than Recall | 3 | Conventional nav recognition OK |
| 8 | Aesthetic and Minimalist | 2 | Noise-on-noise, murky slab, dead band, identical-element walls (F1, F2, F5 → 3) |
| 9 | Error Recovery | 3 | 404 good, undercut by backdrop clamp (F12 → 4) |
| 2,3,5,7,10 | — | n/a | Out of scope for design pass / surface rule |
| **Total** | | **12/20 (60%)** | **Acceptable across the 5 in-scope heuristics** |

## Deterministic scan

Source scan (src/pages, src/layouts, src/components): **0 findings**. URL scans (4 URLs × 2 viewports, all rendered): 32 instances, 7 rules. Agreement: skills paragraph 2.5:1/2.6:1 ↔ A2 F1; nav links 2.9–3.6:1 ↔ A2 F4; "CSS" pill 1.2:1 (detector-only → F21); "Degree educated" h2 4.3:1 (→ F22); line-length jsoon ~88–91 / about ~102–108 (→ F23/F24); heading-rhythm h4 24/24 (→ F25); skipped-heading h2→h4 (→ F26); tight-leading 1.10 (→ F27); stragglers ×3 (→ F28). False positive: bounce-easing on astro-dev-toolbar (0 in source). Detector quirk: advisory-only output exits 0.

## Priority Issues

1. **[F1 · P0] Frosted recipe broken at flagship** — wash-over-gradient bleed; Skills body ~2.7:1. Fix: ring outside fill, --surface-1..3 dose tokens, verify composited AA both themes. → /impeccable polish
2. **[F2, F5, F12 · P1] Atmosphere pasted, not continuous** — wave seams ~3% luminance step, grain amplitude shift, dead backdrop band (undefined tokens), 404 backdrop clamped at fold. Fix: transparent SVG fills, soft edge masks, uniform noise, min-height. → /impeccable polish
3. **[F3, F16, F20 · P1] Mobile execution** — hexagon amputated by inline width/height hacks; scale:0.8 pill text ~11px; hero center→left zigzag. Fix: aspect-ratio wrapper, real sizing, left-aligned heroes. → /impeccable adapt
4. **[F7, F23–F27 · P2] Case-study reading design is unstyled markdown** — poster-scale h2s, stacked headers, 88–108ch lines, 1.10 leading, skipped levels. Fix: scoped reading scale, 65–75ch, ≥1.3 leading, h3 subheads. → /impeccable typeset
5. **[F8, F9, F10, F11 · P2] Interaction surface + dark dosage** — no focus/pressed states; 3 image treatments + unstyled video; *(static)* dark = 6 solid rose chips. Fix: focus ring + pressed, one editorial frame + poster, frosted chips in dark, gate animations. → /impeccable polish

## Persona visual red flags

**Skimming hiring manager:** Skills (credibility moment) looks broken/unreadable (F1); case pages less crafted than homepage (F7, F9); scattered links + right-edge orphan date read unfinished (F19).
**Mobile Casey:** amputated hexagon first thing seen (F3); ~11px pills (F16); 32px toggle beside 48px FAB (F18); FAB collides with body text scrolling. Bottom-sheet menu: right call; no horizontal overflow.

## Minor observations

F6 (CTA dead zone + missing ring), F13 (hand-copied CTA, h2 ×4 meanings), F14/F15 (inline labels, dead tokens), F17 (bulb reads as stray wire; *(static)* glow detached), F18 (32px hit area), F22 (4.3:1 advisory), F28 (orphans).

## Provocative questions

1. If a frosted surface has nothing behind it, is it glass — or a gray box with a border? Reserve translucency for surfaces overlapping waves/imagery; frameless-typographic on plain canvas?
2. Hexagon and wave never meet. Would the system get more distinctive if the hexagon became the container motif (badges, frames, masks) and waves stayed atmospheric?
3. Accent spent in 5 places (nav chip, CTAs, skill icons, 4px frames, toggle). Keep only the two that change a hiring manager's next click — what must frames and icons become to still feel finished?

## All Findings (28: 1 × P0, 3 × P1, 16 × P2, 8 × P3)

| ID | P | Aspect | Where | What | Fix |
|----|---|--------|-------|------|-----|
| F1 | P0 | color/contrast | Skills.astro .box (same recipe: Nav .nav-items, PortfolioPreview .card) | Wash layered over dark border-box gradient bleeds through → ~60%-lightness slab; body text ~2.7:1 | Ring outside fill (mask/border-image); tokenize doses; verify composited ≥4.5:1 |
| F2 | P1 | backdrop | BackdropWaves.astro + BaseLayout.astro | ~3% luminance seams at wave SVG edges; grain amplitude changes; 404 bands guillotined | Transparent SVG fills + soft edge masks; one uniform noise layer |
| F3 | P1 | responsive | HeroImage.astro @390px | Inline 500px width + 400px !important height amputate hexagon vertex + shadow | aspect-ratio wrapper, width min(100vw,500px), delete fixed height |
| F4 | P1 | contrast | Nav.astro inactive links | --ink-muted at --text-sm over wash over darkest wave → ~4.2:1, ~2.5:1 thin spots | Inactive links → --ink-soft; muted only on plain canvas |
| F5 | P2 | tokens | index.astro .with-background::before | Undefined --bg-image-subtle-1/2 → Featured-Projects band silently renders nothing | Define tokens or delete; lint unresolved var() targets |
| F6 | P2 | composition | ContactCTA.astro desktop | space-between vs margin-inline:auto → floating button + dead zone; no gradient ring | justify-self:end; ring+wash treatment; align baselines |
| F7 | P2 | typography | work/[...slug].astro .content | Display ladder applied to markdown: poster-scale h2s in 65ch; stacked double headers | Scoped reading scale (.content h1→3xl, h2→2xl/1.25, h3→xl) |
| F8 | P2 | states | all interactive elements | No :focus-visible design, no :active/pressed anywhere | One focus treatment (2px accent ring, offset, radius) + pressed scale/wash |
| F9 | P2 | imagery | [...slug], about, PortfolioPreview | 3 coexisting image treatments + unstyled black video player | One editorial frame; radius+frame+poster on video |
| F10 | P2 | accent *(static, dark)* | PortfolioPreview .title | Dark theme: solid rose fill on all 6 card chips — scarcity collapses | Keep frosted chip in dark; accent for hover/active only |
| F11 | P2 | motion | ThemeToggle, PortfolioPreview | bulb-swing + menu morph ungated; transition: all | Gate animations; enumerate properties |
| F12 | P2 | composition | Footer.astro script + 404 | .backgrounds JS-clamped to 100dvh → backdrop stops at fold; lower 43% dead flat | min-height:100dvh + sticky/flex footer |
| F13 | P2 | consistency | 404 CTA + heading system | Hand-copied CTA w/ extra shadow; h2 at 4 sizes; inline-shrunk About CV label | One CTA component + variants; named heading roles |
| F14 | P3 | typography | index.astro pill-field labels | Inline margin-top/h2-styled-down labels, asymmetric rhythm | .field-label overline class |
| F15 | P3 | tokens | global.css + components | Dead tokens; raw-step colors; orphaned .mention-card | Alias text roles; delete dead; lint custom props |
| F16 | P3 | responsive | .tech-stack, .tags | scale:0.8 hacks → ~11px pill text, asymmetric margins | Real small-screen sizing |
| F17 | P3 | composition | ThemeToggle bulb ornament | Reads as stray wire; *(static)* glow detached from toggle | Shorten cord next to toggle, or retire from header |
| F18 | P3 | touch | ThemeToggle button | 32px hit area beside 48px FAB | 44px on coarse pointers |
| F19 | P3 | composition | [...slug] details row | Short description dangles at right margin | Left-align details under tags |
| F20 | P2 | typography | Hero.astro mobile | align="start" no-op <50em → center→left zigzag | Left-align heroes except deliberate home moment |
| F21 | P2 | contrast | "CSS" pill, mobile home (detector) | 1.2:1 on gradient — nearly invisible | Pill text token above AA on wash |
| F22 | P3 | contrast | "Degree educated" h2, mobile (detector) | 4.3:1 advisory | Ink token |
| F23 | P2 | measure | jsoon ¶1–2 (detector) | Rendered ~88–91 chars/line | Enforce 65–75ch prose container |
| F24 | P2 | measure | about ¶s (detector) | ~102–108 chars/line | Same measure |
| F25 | P2 | rhythm | jsoon h4s (detector) | 24px above = 24px below — binds wrong | Space above > below |
| F26 | P2 | semantics | jsoon headings (detector) | h2→h4 skip ("Disclaimers") | h3 level |
| F27 | P2 | leading | jsoon blockquote, mobile (detector) | line-height 1.10× | ≥1.3 |
| F28 | P3 | detail | 3 paragraphs (advisory) | Last-line one-word orphans | text-wrap: pretty |
