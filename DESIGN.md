---
name: Ting
colors:
  background: "oklch(0.975 0.008 245)"
  foreground: "oklch(0.27 0.045 250)"
  primary: "oklch(0.42 0.11 248)"
  primary-foreground: "oklch(0.985 0.007 245)"
  secondary: "oklch(0.93 0.024 245)"
  muted: "oklch(0.94 0.015 245)"
  muted-foreground: "oklch(0.48 0.032 250)"
  accent: "oklch(0.91 0.13 95)"
  accent-foreground: "oklch(0.29 0.04 85)"
  border: "oklch(0.86 0.019 245)"
  destructive: "oklch(0.48 0.17 27)"
typography:
  body:
    fontFamily: "Nunito Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  heading:
    fontFamily: "Nunito Sans"
    fontSize: "48px"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  chinese:
    fontFamily: "Noto Sans SC"
    fontSize: "64px"
    fontWeight: 400
    lineHeight: 1.5
spacing:
  unit: "4px"
  small: "8px"
  medium: "16px"
  large: "24px"
  section: "40px"
rounded:
  control: "12px"
  surface: "24px"
shadows:
  floating: "0 16px 40px oklch(0.27 0.045 250 / 0.12)"
---

# A conversation, not a scoreboard

**Mode:** Operate on every learning route, Read on the guide and policies.

**Scene:** A learner fits Chinese into a quiet morning at the kitchen table or a train ride, on a phone in daylight. Mist-blue paper and legible navy ink work in both scenes; a derived dark scheme supports evening practice.

**Mechanism:** Recall a word, meet it in a sentence, hear it, say it, and retrieve it later.

**The rut:** A game-like map of locked circles and invented streaks. Ting instead puts the next real conversation and its actual study material in view.

**Audience world:** A blue language-exchange notebook, a transit ticket, a yellow bookmark, a library listening booth, a cafe conversation and a bilingual phrasebook. These span paper, textiles, architecture and speech rituals. The language-exchange notebook carries the mechanism: small daily entries become a conversation.

**Color posture:** Restrained navy and tinted blue neutrals, with a citrus bookmark used only for the current lesson and the current sentence. No cream/serif nostalgia, neon, gradients or ornamental glows.

**Type:** Nunito Sans has open, friendly counters without making dense lesson text childish. Noto Sans SC gives Mandarin stable, highly readable forms. Only these two faces; compared figures use tabular numerals. The heading maximum is 48px, fluid down to 32px on phones.

**Atoms:** 12px controls, 24px primary surfaces, hairlines before cards. Floating dialogs alone receive a tinted shadow. Lucide outlines are the sole icon system.

**Signature:** A six-part 30-minute lesson itinerary beside an oversized real Mandarin phrase. Within the lesson, a learner moves from seeing the phrase to hearing and producing it. The accent names the active step, never a fake progress statistic.

**Motion:** Keyboard-driven navigation and question changes are immediate. Buttons press to 0.96 scale over 150ms with cubic-bezier(0.23, 1, 0.32, 1), only when motion is allowed and never on disabled controls or popup triggers. Answer options, selects and tabs do not press. Occasional overlays settle in 200ms and exit in 150ms. With reduced motion they only cross-fade, without zoom or slide. Hover and selection colour changes use the same 150ms ease. No perpetual animation.

**Phone tradeoff:** The sidebar becomes a five-destination bottom navigation. Settings moves to the top bar and the word library to the footer. Secondary study context moves below the primary task. Chinese text stays large, options span the width, audio controls stay explicit, and safe-area padding protects the bottom action.

**Mirror test:** An exam prep dashboard would usually use green completion rings or a playful locked trail. Ting deliberately uses a notebook-like open course ledger, navy/mist-blue and a sentence-led lesson ticket instead.

**Copy and honesty:** Actual syllabus counts are labeled as such. New accounts show zero real progress. Videos, browser voices and recognition limitations are attributed and explained. No testimonials or missing-material slots are needed.

## Review record

Final independent verdict: **APPROVE / SHIP**, confirmed in the second fixes-only round. Axe reports zero WCAG A/AA violations across the phone route renders and dark home screen.

Static sloplint: no failures, reflexes or warnings. The motion scanner cannot trace a shadcn Dialog call site to its owned DialogContent. It reports those call sites as untransitioned and mislabels centered modals as dropdowns. The actual backdrop and popup use tokenized 200ms enter and 150ms exit motion. Keyboard operations deliberately remain immediate. Selects align the chosen item with the trigger and open without animation, like a native menu.

Real Chrome review covered every route at 1440px and 390px, plus tablet widths, a dark scheme, and a 320px no-spill assertion. Fifteen keyboard stops on desktop and phone all had names and visible rings; Escape dismissal and return focus were exercised. Session changes now focus the new activity heading and client-side route changes announce the new heading. Physical screen-reader behavior remains unverified.

The independent fresh-context reviewer judged Ting product-specific and approved shipping. Its refinements were applied together: vocabulary distinguishes repeated grammar-block sessions, Mandarin is more prominent during recall, lesson entry carries the real sentence and itinerary, and mock explanations are paginated five at a time.

Rendering found a real contrast defect on primary links: an unlayered inherited anchor color overrode the themed button foreground. Excluding button links from that rule restores 8.09:1 contrast. A 320px tab overflow was fixed with existing spacing tokens, and the lesson completion result is scoped to its actual level/session.

No material placeholders remain. Google cloud setup is deliberately unavailable rather than imitated; the quota and owner-credential steps are documented in README.md.

### Refine pass, 0.0.3

The look is kept as found: palette, radius scale, the single floating shadow, both typefaces, density and voice. The changes below make the existing system render as written.

- **Cascade.** Element defaults (`*`, `body`, `a`, headings, `p`, focus) were unlayered, so they beat every Tailwind utility and app class. They now live in `@layer base`. This corrects four things:
  - `.text-link` now renders in primary (7.29:1 on the sidebar, 7.81:1 on the page). It was inheriting the ink colour.
  - Inactive sidebar items now render muted-foreground (5.66:1). They were full ink.
  - Ghost icon buttons lose a stray hairline border. Text buttons that showed that border now use the outline variant on purpose, so they look as before. So do the stage-row arrows, because each is its row's only control.
  - Inputs and selects use the `--input` border, as `.option` already did.
- **Non-text contrast.** Input and select borders measured 1.42:1 (light) and 1.78:1 (dark) against the page. With `--input` they measure 3.51:1 and 5.30:1, which passes WCAG 1.4.11.
- **Text contrast.** No failing text pairs before or after, in light and dark, on every route at 1440 and 390 (build `contrast.mjs`). The primary button's 80% hover fill keeps 4.95:1 with its label.
- **Controls.**
  - Inputs, tabs and default buttons share `--control-height` (44px, 48px on phones).
  - The dialog close button is 44px.
  - Overlays contain their own scroll.
- **Links.**
  - Prose links on Guide, Privacy and Terms are underlined. Their blue measures only 1.78:1 against body text, so colour alone did not mark them (WCAG 1.4.1).
  - Links inside a sentence render inline instead of as 44px boxes, so they keep the line spacing. WCAG 2.5.8 exempts inline targets.
  - The library's License link uses `.text-link`, like the credit beside it.
  - "Jump to a question" has a chevron that turns when the question map opens.
- **Navigation.** On phones and tablets the word library had no way in, because the sidebar is hidden at 900px and narrower. The footer now links it on every screen, and Review's empty state links "the library" it mentions. A top-bar icon would not fit at 320px.
- **Layout.**
  - On phones, the level-row arrow sits beside its title instead of wrapping below the progress bar.
  - The mock-exam answered counter takes its own row above Previous and Next.
  - Reading questions get space above them.
  - The doubled hairline above the footer is removed, and the footer tagline is centred with its links.
  - "Word library" gets its own icon instead of sharing the course book.

Kept on purpose: the hand-tuned OKLCH palette and its literals, the absence of card shadows, and immediate keyboard changes. Chinese sentences still break between any two characters, as standard Chinese typesetting does. Word-aware breaking (for example with `Intl.Segmenter`) is a possible follow-up.
