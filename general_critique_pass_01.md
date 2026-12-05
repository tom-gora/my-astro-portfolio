# General Critique — Pass 01 (full sweep)

*Written by the agent in plan mode: the harness only permits writes to the plan directory. Move this file to project root (`/home/tomeczku/Projects/astro_portfolio/general_critique_pass_01.md`) when switching to a build agent.*

- **Date:** 2026-12-05
- **Method:** dual-agent (A: ses_db8b09aaeffeo8uhEi07z4CgUI · B: ses_db8b09aabffe8WbUG2Z7hysFGD)
- **Target:** full site via dev server (http://localhost:4321) — `/`, `/work/`, `/work/jsoon/`, `/about/`, 404; viewports 1280×800 + 390×844; light theme captures (headless default), dark theme evaluated statically from CSS.
- **Run notes:** Detector overlay visualization skipped (no injection path, read-only run; fallback = CLI + URL scans). Detector declines HTTP-error URLs by design → 404 page has visual review only. Dev-only Astro dev toolbar visible in captures; not a site defect (`bounce-easing` finding on it = false positive, 0 occurrences in source).

**Scope decision after this pass (user):** further work is design-only iteration (visual design, hierarchy, typography, color/contrast, states, motion, imagery) — content quality, CV reachability, and conversion-channel issues are out of scope unless stated. Steel-blue world is kept; fixes happen at token/element level. Full findings below preserved for later review.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Lazy images paint as blank panes, no placeholder (F22, F16 → 4) |
| 2 | Match System / Real World | 3 | Dates as "2026 - 02 - 08"; private-joke summaries (F1, F9, F35, F30 → 4) |
| 3 | User Control and Freedom | 3 | Case studies are dead ends; mobile menu traps (F14, F21 → 4) |
| 4 | Consistency and Standards | 3 | Heading-level skips, three CV labelings, casing drift (F13, F19, F20, F26, F30, F31 → 4) |
| 5 | Error Prevention | 2 | Invalid frontmatter date silently renders wrong (F8 → 3; F8 + missing-image guard → 4) |
| 6 | Recognition Rather Than Recall | 3 | Icon-only nav actions (F1, F17 → 4) |
| 7 | Flexibility and Efficiency | n/a | Portfolio/marketing surface per rubric mode rule |
| 8 | Aesthetic and Minimalist Design | 2 | 22-pill wall, filler copy, inline-styled h2s (F2, F19, F26 → 3; + copy-noise cleanup → 4) |
| 9 | Error Recovery | 3 | Silent wrong data; contact dead end (F8, F4, F22 → 4) — the 404 page itself is a 4 |
| 10 | Help and Documentation | n/a | No product features requiring docs |
| **Total** | | **22/32** | **Acceptable (≈69% — just under the Good band)** |

## Design Specificity Verdict

**Authored — not category-interchangeable.** Hexagonal portrait with matching hard offset shadow, layered wave backdrop pair (light/dark × header/footer) with noise overlay, hanging-bulb theme toggle that swings and glows, gradient-stroke 404 illustration, frosted-pill language shared by nav/cards/skills. Where specificity fails is **content architecture, not pixels**: generic section headers and taglines could sit on anyone's site.

**Deterministic scan:** CLI source scan of all markup: **0 findings**. Rendered-page scans (8 succeeded): **32 findings**, 7 rules. Detector caught what the review missed: nav links at 2.9–3.6:1 over gradient underlay (warning, 4 scans), skills paragraph 2.5:1, "CSS" pill 1.2:1 on mobile; rendered line lengths 88–108 chars; h2→h4 heading skip; 24/24 heading rhythm; 1.10 line-height blockquote. False positive: `bounce-easing` on the Astro dev toolbar.

## Overall Impression

The world didn't drift — the standards did. The steel-blue identity is cohesive and clearly authored, but the redesign's gradient/wash surfaces broke WCAG AA contrast where people look first (nav, pills, skills box), placeholder/typo copy shipped into credibility-critical positions, and every visit funnels into a `mailto:` dead end. Biggest opportunity: the site argues "candor is the differentiator" but packages it as *Disclaimers* — reframe it as the flex it is.

## What's Working

1. **A real identity system, not a theme pick** — hexagon portrait, wave pair, noise, frosted washes, one rose accent; cohesive nav to footer.
2. **The 404 page** — custom gradient illustration, "Lost?", one obvious recovery CTA.
3. **The bulb theme toggle** — the switch literally lights the page; on-brand, memorable.

## Priority Issues

1. **[F4, F36 · P1] The journey ends in silence.** Email exists only inside the `mailto:` href; on locked laptops the single conversion button does nothing; CV link has no format hint, same-tab.
   **Fix:** render `goratomasz@outlook.com` as selectable text + LinkedIn second channel; "Download CV (PDF)" + `target="_blank"`. → `/impeccable harden`
2. **[F2, F3, F10, F22 · P1] Proof of work hides behind a 22-chip wall.** Two viewports of pills before any work; title+image-only cards; blank gray panes on cold cache. Contradicts "work speaks first".
   **Fix:** ≤8 pills, Featured Projects above skills, description/tags/year on cards, intrinsic sizes + shimmer. → `/impeccable layout`
3. **[F39–F42, F29 · P1] The redesign's gradients broke AA contrast.** Nav links 2.9–3.6:1 over waves, skills paragraph 2.5:1, one pill 1.2:1; dark theme likely collapses portrait/shadow separation.
   **Fix:** raise ink/surface tokens above AA on gradient zones or add scrim; verify both themes. → `/impeccable polish`
4. **[F5, F6, F7, F11 · P1] Credibility copy shipped broken.** "About Tom Gora Lorem Ipsum" meta; garbled Education paragraph; jsoon typos; "The big return" as SEO summary.
   **Fix:** proofread + real meta/summary copy. → `/impeccable clarify`
5. **[F12, F13, F14, F45–F46 · P2] Case studies apologize before they impress — and dead-end.** "Disclaimers" opens every case (with h2→h4 skip), sub-44px scattered links, no prev/next, no arc.
   **Fix:** Problem → Built → How → What I'd do differently; grouped chip-buttons; prev/next row. → `/impeccable typeset` + `/impeccable clarify`

## Persona Red Flags

**Priya — skimming hiring manager (90s after application):** pills delay evidence ~2 viewports; title-only cards, blank panes on cold cache; case study → "The big return" → "Disclaimers" → typos → garbled About sentence; unlabeled CV glyph; mailto dead end.
**Casey — mobile, one thumb, 4G:** first viewport is a dark hexagon (name ~530px down; hexagon clipped at edge); pills ~11px effective; 866KB PNGs, 2.7MB poster-less MP4s. FAB + low CTA placement instincts are right.
**Riley — stress tester:** invalid date renders plausible wrong data (no schema); mobile menu: no Esc/focus/scroll-lock; footer layout by title-sniffing.
**Marco — small-business client:** never told what Tom is hireable for; case studies written for developers; one mailto path; no availability/process.

## Minor Observations

- Dates: spaced ISO format (F9); invalid month silently rolls over (F8) — add zod schema.
- No skip link; hero+skills outside `<main>` (F23). Bulb animation ignores reduced-motion (F24).
- About uses remote Unsplash stock (F34); skills as pills on home but bare 13-bullet list on About (F19); CV labeled three ways (F20); "linkedin" lowercase (F30).
- No og:image/og:title (F18). Google Fonts hotlinked (F31).
- 4 backdrop SVGs always in DOM, 2 hidden per theme (F38); footer/404 title-sniffing (F32); leftover `_demo-blog.md` + dead CSS (F33); dangling "or …" (F35).
- Detector advisories: three last-line orphans → `text-wrap: pretty`.

## Questions to Consider

1. A recruiter's phone shows the first viewport as a dark hexagon, a power icon, and "Tom Gora" — what did they learn, and why does proof of work sit behind a 22-chip wall on a site whose principle is "work speaks first"?
2. The candor is the stated differentiator — why is it packaged as "Disclaimers" (an apology) instead of "How it was built" (a flex)?
3. If a locked-down laptop silently does nothing when someone clicks the single conversion button, where does the pipeline go?

## All Findings (47: 10 × P1, 22 × P2, 15 × P3)

| ID | P | H | Where | What | Fix |
|----|---|---|-------|------|-----|
| F1 | P1 | 2/6 | ThemeToggle.astro | Power on/off glyph doesn't say "theme"; reads as shutting the site down | Bulb/sun-moon icon; label "Switch to dark theme" tied to `aria-pressed` |
| F2 | P1 | 8 | index.astro hero | 22 tech pills fill first 2 screens before any work | ≤8 curated pills, rest behind "Also fluent in…"; Featured Projects above skills |
| F3 | P1 | 3 | Hero.astro (all pages) | No primary CTA in any hero | Hero CTA pair on `/`: "View my work" + "Download CV" |
| F4 | P1 | 9 | ContactCTA.astro | Email only inside `mailto:` href; uncopyable; dead end on locked laptops | Render address as text + LinkedIn second channel |
| F5 | P1 | 4 | about.astro:10 | Meta description = "About Tom Gora Lorem Ipsum" | Real one-sentence description |
| F6 | P1 | copy | about.astro Education | Garbled duplicated sentence, "by a attaining" | Rewrite paragraph |
| F7 | P1 | copy | jsoon.md | Typos: "gihub", "workign", "ucoming", broken sentence | Proofread; keep voice, remove errors |
| F8 | P2 | 5 | demo-gym.md frontmatter | `publishDate: 2023-14-05` silently renders "2024 - 02 - 05" | Fix date; add zod `z.date()` schema |
| F9 | P2 | 2 | [...slug].astro formatDate | Dates as "2026 - 02 - 08" | `toLocaleDateString('en-GB', …)` |
| F10 | P2 | 8 | PortfolioPreview.astro | Cards = title + image only | Clamped description + 3 tags + year per card |
| F11 | P2 | copy | jsoon.md description | "The big return" as page/SEO summary | Factual one-liner |
| F12 | P2 | copy | all case studies | Open with "Disclaimers"; no arc; end on unexplained video | Problem → Built → How → What I'd do differently |
| F13 | P2 | 4 | jsoon.md Disclaimers list | Bullets manually prefixed "1:", "2:" | Ordered list or strip numbers |
| F14 | P2 | 3 | [...slug].astro | Dead end: no prev/next, ~20px "← Go Back" only at top | End-of-article prev/next row; ≥44px back link |
| F15 | P2 | 2/8 | jsoon.md links row | Scattered sub-44px text links, `margin-left: 4rem` hack | Grouped chip-buttons under the intro |
| F16 | P2 | perf | PortfolioPreview + media | 100–866KB PNGs (no dimensions/srcset), 2.7–5MB MP4s (no poster/preload) | `astro:assets`; poster + `preload="none"` |
| F17 | P2 | 6 | Nav.astro iconLinks | Icon-only GitHub/LinkedIn/CV | Visible labels on desktop; tooltips |
| F18 | P2 | 4/share | MainHead.astro | Generic title/description; no og:image/title/url | "Tom Gora — Web Things Creator" + og card |
| F19 | P2 | 4 | about.astro Skills | 13-item bare bullet list vs pills on home | Reuse Pill markup, grouped |
| F20 | P2 | 4 | Nav/Footer/About | CV labeled three different ways | Standardize "Download CV" |
| F21 | P2 | 3/a11y | Nav.astro mobile menu | No Esc, no focus management, background scrollable | Esc + focus trap/restore + scroll lock |
| F22 | P2 | 1 | PortfolioPreview.astro img | No placeholder for lazy images → blank gray panes | Intrinsic dimensions + shimmer + fade-in |
| F23 | P3 | a11y | global.css/BaseLayout | No skip link; hero+skills outside `<main>` | Skip link + single `main` per page |
| F24 | P3 | a11y/motion | ThemeToggle.astro | Bulb swing/glow ignores `prefers-reduced-motion` | Gate in `no-preference` block |
| F25 | P3 | mobile | HeroImage.astro | Hexagon bleeds off 390px edge; 100vw/translate hack | Size wrapper to artwork; drop hack |
| F26 | P3 | 8 | index.astro:42,60 | `<h2>`s inline-styled to 18px, below body size | Real label/overline class in token scale |
| F27 | P3 | 8 | work.astro + index.astro | Filler section headers | Outcome copy |
| F28 | P3 | states | CallToAction.astro | Faint hover, no `:active`, near-invisible focus | Strong `:focus-visible` ring + active nudge |
| F29 | P3 | dark (static) | HeroImage + global.css | Dark portrait on near-black shadow; separation likely collapses (unverified visually) | Dark-theme rim stroke or lighter shadow |
| F30 | P3 | 4 | Nav.astro:16 | "linkedin" lowercase | "LinkedIn" |
| F31 | P3 | fonts/i18n | MainHead.astro | Google Fonts hotlinked; casing drift ("Javascript", "GIT", "C Sharp") | Self-host woff2; casing standard |
| F32 | P3 | 4 | Footer.astro + 404.astro | Footer pinning sniffs `document.title`; white band at short viewports | `<BaseLayout fullBleed>` prop |
| F33 | P3 | hygiene | _demo-blog.md, index.astro | Leftover demo entry + dead `.mention-card` CSS | Remove both |
| F34 | P2 | identity | about.astro image | Remote Unsplash stock of someone else's desk | Photo of Tom in hexagon treatment, self-hosted |
| F35 | P3 | copy | about.astro tagline | Ends mid-sentence, dangling "or …" | Complete the sentence |
| F36 | P2 | 9 | CV links (nav/footer/about) | No format hint; same-tab navigation away | "Download CV (PDF)" + `target="_blank"` |
| F37 | P2 | positioning | home + About | Never states what Tom is hireable for | Concrete offer line under tagline |
| F38 | P3 | 1/perf | BackdropWaves.astro | 4 large inline SVGs always in DOM (2 hidden) + full-page noise | Render active theme pair only |
| F39 | P1 | 1/a11y | Nav links, all pages (detector) | 2.9–3.6:1 over gradient underlay (warning, 4 scans) | Raise link token above AA or scrim behind nav |
| F40 | P1 | 1/a11y | Skills box paragraph (home) | 2.5–2.6:1 on gradient (warning) | Darker text or lighter wash |
| F41 | P1 | 1/a11y | "CSS" pill, mobile home | 1.2:1 — nearly invisible (warning) | Pill text token above AA on wash |
| F42 | P3 | 1 | "Degree educated" h2, mobile | 4.3:1 (advisory) | Ink token |
| F43 | P2 | 8 | jsoon ¶1–2 | Rendered ~88–91 chars/line vs 65ch intent | Enforce 65–75ch on case-study body |
| F44 | P2 | 8 | about ¶s | ~102–108 chars/line | Same measure |
| F45 | P2 | 4/semantics | jsoon headings | h2→h4 skip at "Disclaimers"; h4 rhythm 24/24 binds wrong | h3 level; space above > below |
| F46 | P2 | 8 | jsoon blockquote (mobile) | line-height 1.10× | ≥1.3 |
| F47 | P3 | 8 | 3 paragraphs (about/jsoon) | Last-line one-word orphans (advisory) | `text-wrap: pretty` |

*Design-scoped items carried into pass 02: F1, F2, F10, F16, F22, F23–F30, F32, F38, F39–F47 (visual/typographic/contrast/states/imagery). Content-only items (F5–F8, F11–F14 copy, F17 labels, F18, F20, F31 casing, F33, F35, F36, F37) are parked.*
