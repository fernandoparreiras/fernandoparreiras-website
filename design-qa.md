# Design QA — Conhecimento / Modelo 3

## Evidence

- Source visual truth: `/Users/parreiras/.codex/generated_images/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/exec-d9b726d3-75ee-42ee-a0a2-f2678d17e9c1.png`
- Source pixels: 1374 × 1145 at density 1.
- Desktop implementation after production-baseline reconciliation: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/knowledge-version-reconciliation/local-knowledge-corrected-full.png`
- Desktop CSS viewport: 1374 × 1145 at device scale factor 1.
- Mobile implementation: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/knowledge-build/model3-implementation-mobile.png`
- Mobile CSS viewport: 390 × 844 at device scale factor 1; full-page capture 390 × 5127.
- Combined comparison: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/knowledge-build/model3-design-comparison.png`
- Validated production home: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/knowledge-version-reconciliation/production-home.png`
- Reconciled local home: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/knowledge-version-reconciliation/local-home-production-baseline.png`
- State: landing page, unfiltered. Article detail, search result and selected-track states were verified separately.
- Normalization: source and implementation first viewport were compared side by side at equal displayed width. Trilhas and Carta do Fernando were compared in a second, bottom-aligned focused pair.

## Full-view comparison

The implementation preserves the selected Personal Journal composition: charcoal editorial surface, signal-lime accents, split author hero, search-and-filter rail, serif featured essay, compact article rows, four guided tracks and a closing author letter. The existing Fernando Parreiras header and approved repository portrait were retained as product constraints.

The implementation is taller than the visual concept because it presents five complete recent-article rows with real metadata and tags rather than compressing or inventing reading-progress data. This is an intentional product-content adaptation and does not change the selected hierarchy or interaction model.

## Focused-region comparison

- Hero and search: source and implementation share the same split, author-first framing, headline hierarchy, image art direction and immediate discovery controls.
- Featured essay and recent list: serif display type, minimal separators, lime labels and row-based density match the reference direction. The production title and metadata use the actual editorial dataset.
- Trilhas and Carta do Fernando: the focused bottom comparison confirms four equal editorial columns and the newsletter conversion band.
- Image fidelity: the visible portrait uses the supplied WebP repository asset; no placeholder or fabricated person was introduced.

## Required fidelity surfaces

- Fonts and typography: Raleway Variable remains the product font; Georgia/system serif is restricted to the journal signature and featured essay. Weight, tracking, line height and wrapping preserve the source hierarchy.
- Spacing and layout rhythm: sharp borders, grid alignment, narrow labels and compact article rows reproduce the source grammar. The responsive layout removes columns cleanly without horizontal overflow.
- Colors and visual tokens: black, charcoal, white and `#d8ff57` match both the source and the existing site identity.
- Image quality and asset fidelity: the approved portrait remains sharp and uses a face-preserving crop on desktop and mobile.
- Copy and content: all Portuguese copy is production-oriented and tied to the four real editorial tracks. No placeholder text or false reading-progress state remains.

## Comparison history

### Model 3 pass 1

- No actionable P0, P1 or P2 visual mismatches were found in the combined first-viewport and focused lower-section comparison.
- Accepted product constraints: existing site header, actual article titles, real metadata and a scrollable full catalog instead of the concept's compressed single-artboard density.
- Post-pass evidence: `model3-design-comparison.png`, `model3-implementation-desktop.png` and `model3-implementation-mobile.png`.

### Production-baseline reconciliation

- [P1] The first preview had been assembled on local `main` at `5cc3751`, 13 commits behind the production baseline `181e443`, so `/` rendered the retired home composition.
- Fix: preserved the dirty local checkout and recreated the Conhecimento work on isolated branch `codex/knowledge-model-3`, based directly on `origin/main` at `181e443`.
- Post-fix evidence: the local and production H1 are identical; the hero and all home sections have zero source diff against `origin/main`; navigation differs only by the intentional `Conhecimento` entry.
- Post-fix visual evidence: `production-home.png`, `local-home-production-baseline.png` and `local-knowledge-corrected-full.png`.

### Header interaction refinement

- Added a one-pixel signal-lime underline that expands from the center on hover and keyboard focus; active routes retain the underline and lime label.
- Added the search icon only to `Conhecimento`, on desktop and mobile. Applying icons to every item was rejected because it would add visual noise to the compact primary navigation and compete with the main CTA.
- Motion follows the existing reduced-motion preference, and the original visible focus outline remains intact.
- Post-pass evidence: `header-hover-audit/02-header-hover-negocios.png`, `header-hover-audit/03-header-hover-conhecimento.png`, `header-hover-audit/04-header-conhecimento-ativo.png` and `header-hover-audit/05-mobile-menu.png`.

## Interaction and browser verification

- Search for `jovens` returned two articles and persisted `?q=jovens`.
- Track filter `Carreira com IA` returned two articles, persisted `?trilha=carreira-ia` and set `aria-pressed=true`.
- Article detail rendered the feedback and sharing utilities.
- Helpful feedback set `aria-pressed=true` and announced the response.
- Copy link announced `Link copiado.` using the canonical article URL.
- Mobile layout at 390 × 844 reported `clientWidth=390` and `scrollWidth=390`.
- Browser console check on the article route returned no warnings or errors.
- The reconciled home and Conhecimento route both reported `clientWidth=390` and `scrollWidth=390` at the mobile breakpoint.
- Header rest, hover, active and mobile-menu states were visually verified after the navigation refinement.

## Findings

No actionable P0, P1 or P2 findings remain.

## Follow-up polish

- [P3] Unique key visuals may be commissioned for future essays. The current version deliberately reuses approved photography.
- [P3] The newsletter form contract is implemented, but production submission remains to be verified after deployment.

## Implementation checklist

- [x] Exact selected Model 3 implemented in the existing product.
- [x] Desktop and mobile visual comparison completed.
- [x] Search, filters, article feedback and copy sharing verified.
- [x] Static article HTML, metadata, RSS, sitemap and LLM output regenerated.
- [x] P0/P1/P2 visual gate cleared.
- [x] Minimal header hover, active state and Conhecimento icon verified on desktop and mobile.

## Share icon controls — 26 Aug 2026

### Evidence

- Source visual truth: `/var/folders/pb/dxb4gdl15ps8r4t_lzzv25d00000gn/T/codex-clipboard-61395277-c6da-4da2-a3c9-fd03a65b34af.png`.
- Source pixels: 868 × 180 at density 1.
- Desktop implementation viewport: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/share-icons/article-desktop-viewport.png`, 1280 × 900 CSS pixels at density 1.
- Focused desktop implementation: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/share-icons/share-icons-desktop-crop.jpg`, 868 × 180 pixels at density 1.
- Mobile implementation: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/share-icons/article-mobile-viewport.jpg`, 390 × 844 CSS pixels at density 1.
- Hover implementation: `/Users/parreiras/.codex/visualizations/2026/08/25/01a03ada-a5a5-75b1-b21b-5b9f23ca0f29/share-icons/article-share-hover-desktop.jpg`, 1280 × 900 CSS pixels at density 1.
- State: article detail with the share section visible; hover state was also captured for the first control.
- Normalization: the source and focused implementation use the same 868 × 180 pixel canvas. The implementation keeps the original article container alignment and captures the same share region without browser chrome.

### Full-view comparison

The article structure, black background, lime uppercase heading, sharp one-pixel borders and eight-pixel control spacing remain unchanged. The six labeled controls were reduced to consistent 44 × 44 icon controls, which preserves the original action order while removing the second row on desktop.

### Focused-region comparison

- Icons: the five existing action glyphs were retained from the site's established Lucide set; the Instagram caption action now uses the distinct Instagram glyph rather than repeating the copy symbol.
- Interaction: hover changes border and icon to signal lime and displays the action name in a compact tooltip. Keyboard-focus styling uses the existing two-pixel lime focus ring and exposes the same tooltip.
- Accessibility: every control has an explicit Portuguese accessible name and a visually hidden label. All six measured 44 × 44 CSS pixels.
- Responsive behavior: at 390 × 844, all six controls remain on one row with `clientWidth=390` and `scrollWidth=390`.

### Required fidelity surfaces

- Fonts and typography: the Raleway heading, weight, size, line height and tracking are unchanged; control labels appear only in tooltips.
- Spacing and layout rhythm: heading gap, control gap and border treatment match the source. Icon-only controls use a uniform square footprint and a 44-pixel touch target.
- Colors and visual tokens: black, white opacity, border opacity and `#d8ff57` remain mapped to the existing site tokens.
- Image quality and asset fidelity: no raster assets were required. Icons come from the existing production icon library; no inline SVG, emoji or CSS drawing was introduced.
- Copy and content: actions, URLs, share text, Instagram caption, analytics events and live status messages were preserved.

### Comparison history

#### Icon-control pass 1

- No actionable P0, P1 or P2 mismatch was found in the equal-size focused comparison.
- The intended product change is the removal of persistent labels; tooltips preserve discoverability on hover/focus without reversing that decision.
- Browser verification confirmed all six accessible names, 44 × 44 targets, no mobile horizontal overflow, successful `Link copiado.` feedback and no console warnings or errors.

### Findings

No actionable P0, P1 or P2 findings remain.

### Follow-up polish

- [P3] If future usability data shows lower recognition for the generic speech-bubble WhatsApp glyph, the icon library can be revisited as a separate brand-icon decision.

### Implementation checklist

- [x] Visible text removed from all six share controls.
- [x] Distinct Instagram icon implemented.
- [x] Hover, keyboard focus, tooltips and accessible names preserved.
- [x] Desktop and mobile layouts visually verified.
- [x] Copy action and browser console verified.
- [x] Automated tests, lint and production build passed.

final result: passed

---

# Design QA — Rodapé, refinamento editorial

## Evidence

- Source visual truth: `/var/folders/pb/dxb4gdl15ps8r4t_lzzv25d00000gn/T/codex-clipboard-6903bf53-9544-496b-879b-ce4b57e59f4d.png` (2048 × 1047 px).
- Implementation: `http://127.0.0.1:4173/livro-ser`, browser-rendered in the Codex in-app browser.
- Implementation capture: footer at rest, 1024 px-wide viewport, standard density; captured after rebuilding the production bundle on 2026-09-12.
- Normalization: review limited to the footer content region, excluding page header, mobile CTA, and browser chrome that are outside the visual target.

## Comparison history

- [P1] First implementation drifted from the approved composition: the POR.life statement was oversized, column separators and visible arrows were missing at the review viewport, utility navigation was not centered, and social destinations had no icons.
  - Fix: reduced the statement hierarchy; restored verse rule, persistent lime arrows, centered navigation with dividers, and the three-column hairline grid. Added minimal Lucide icons for each social, media and ecosystem link.
  - Post-fix evidence: the final browser capture shows all three groups separated by hairlines and every destination paired with its own icon and arrow.

## Required fidelity surfaces

- Fonts and typography: Raleway uses a restrained 2xl/4xl signature statement, compact uppercase group labels and readable body-size links. POR.life remains lime without overpowering the footer.
- Spacing and layout rhythm: the statement, verse, three groups, centered navigation and copyright are separated by deliberate hairlines and consistent vertical intervals. The grid keeps dividers from the tablet breakpoint upward and stacks cleanly below it.
- Colors and visual tokens: near-black ground, muted white labels, fine white-opacity rules and `#d8ff57` directional marks remain consistent with the source.
- Image quality and asset fidelity: no image assets are required by the source. Social and destination affordances use the existing Lucide icon library, never hand-drawn SVG or text approximations.
- Copy and content: all requested destinations remain present; headings and the POR.life/Jó 8:7 signature match the approved content.

## Interaction and browser verification

- External links retain protected new-tab behavior and accessible text labels.
- Social, media and ecosystem links each render a visible minimal icon and a lime directional arrow.
- Browser console inspection after the rebuild reported no warnings or errors.

## Findings

No actionable P0, P1 or P2 differences remain.

## Follow-up polish

- [P3] If official platform marks are supplied later, the generic minimal media metaphors can be swapped for licensed brand artwork without changing the layout.

final result: passed

---

# Design QA — Rodapé da Comunidade

## Comparison target

- Source visual truth: `/Users/parreiras/.codex/generated_images/01a090fa-7aef-7862-96a1-b09d01116d8c/exec-1411badf-674c-49c7-9f35-e5b4db9d122a.png`
- Source dimensions: 1911 × 823 px
- Implementation: `http://127.0.0.1:3003/` in the Codex in-app browser
- Implementation capture: browser-rendered desktop view, 1280 × 720 CSS px, standard density; footer inspected after closing the community modal and using End/PageUp to reach the same route state.
- State: homepage, desktop, dark theme, static footer.

## Full-view comparison

The implementation preserves the selected quiet-manifesto structure: centered POR.life statement, restrained Jó 8:7 marker, three evenly weighted link groups, and a subdued navigation/copyright line. It intentionally retains the current site header and the Epitáfio link, which are outside the selected footer visual but existing site navigation.

Focused-region comparison was not required: the footer contains typography, links, hairline dividers and Lucide interaction icons only; no image, logo, illustration or decorative asset from the reference is reproduced as an approximation.

## Required fidelity surfaces

- Fonts and typography: uses the site's Raleway-based sans serif, with a light display statement, small uppercase group labels and stronger link weight. The POR.life emphasis uses the established lime token.
- Spacing and layout rhythm: generous vertical signature area, a three-column desktop grid, and a single low-emphasis utility row recreate the reference's breathing room. Mobile collapses to one column through the existing responsive grid.
- Colors and visual tokens: black base, white/white-opacity hierarchy, #d8ff57 emphasis and white/10 dividers match the selected direction and existing site tokens.
- Image quality and asset fidelity: no raster, logo, illustration or non-standard visual asset is introduced. Arrow affordances use the existing Lucide library rather than custom graphics.
- Copy and content: includes the user-supplied social, Spotify, TED Talks, Livros, Jornada Cast, SER Talks and POR.life destinations; the closing line reads “Todas as iniciativas fazem parte da POR.life.” and “Jó 8:7”.

## Findings

No actionable P0, P1 or P2 differences found in the browser-rendered desktop review.

## Interaction checks

- All three link groups expose accessible link names in the browser accessibility tree.
- External destinations open in a new tab with `noopener noreferrer`.
- The existing internal navigation, privacy link and Epitáfio link remain reachable.

## Follow-up polish

- P3: Review the final mobile viewport after a future production preview if link density or footer height is adjusted elsewhere on the homepage.

## Final result

passed

---

# Design QA — Livro SER

## Evidence

- Source visual truth: `/Users/parreiras/projects/Codex Image Sep 12, 2026, 11_14_21 PM.png`.
- Source pixels: 1200 × 1320 at density 1.
- Additional source for the requested letter section: `/var/folders/pb/dxb4gdl15ps8r4t_lzzv25d00000gn/T/codex-clipboard-fcd45c53-6645-4498-9456-20fa036dcc4d.png`.
- Implementation: `http://127.0.0.1:4173/livro-ser` rendered in the Codex in-app browser at 1273 CSS px wide, standard density.
- State: desktop landing at rest; reflection capture modal open as the primary secondary-CTA state.
- Normalization: the reference and browser-rendered implementation were visually compared in the same desktop composition review. The supplied reference is taller than one browser viewport, so the hero and the letter were additionally compared as focused browser regions.

## Full-view comparison

The implementation keeps the approved visual hierarchy: restrained letterspaced top line, dark editorial desk photograph, real SER cover on the left, large serif question on the right, lime Amazon action, secondary reflection action, three themes and the closing journey quote. The only added page section is “Uma carta para você”; the reflection capture stays in a modal so it does not add visual density to the landing.

## Focused-region comparison

- Hero: the real cover replaces the image-generated cover mock, preserving the product's actual artwork and the approved left/right composition. The desk, plant, mug and notebook are a dedicated photographic asset with no rasterized text.
- Letter: the implementation keeps the two-column letter rhythm and uses a system signature-family stack for Fernando Parreiras, as requested.
- Capture: “Receber uma reflexão do SER” opens an accessible modal with name, e-mail, explicit consent, error and success states; it does not displace the approved page composition.

## Required fidelity surfaces

- Fonts and typography: Raleway remains the navigation and UI face; the existing serif display face provides the editorial headline and letter hierarchy. The signature uses `Snell Roundhand` with legible cursive fallbacks.
- Spacing and layout rhythm: a two-column hero, deliberate empty desk space, sharp hairlines, three evenly weighted themes and a single separated letter section match the selected rhythm. Mobile collapses the hero and letter grids without horizontal scrolling.
- Colors and visual tokens: near-black, muted white, hairline borders and the established `#d8ff57` signal color match the reference and the site.
- Image quality and asset fidelity: the book uses the approved repository cover; the generated desk background has no text or identity-bearing asset and preserves the reference's low-key photographic direction.
- Copy and content: the hero, three themes, quote and letter follow the user-approved copy; no price, testimonial, rating or unsupported purchase claim is introduced.

## Interaction and browser verification

- “Conhecer o livro na Amazon” retains the direct Amazon destination in a new, protected tab.
- “Receber uma reflexão do SER” opened the modal successfully in the browser.
- The modal exposes a close control, keyboard Escape close, focus containment, required e-mail and consent controls, and a success state.
- Browser review after the final source change had no new console warnings or errors. Earlier `fetchPriority` warning was removed before this pass.

## Findings

No actionable P0, P1 or P2 findings remain.

## Follow-up polish

- [P3] The signature uses platform-dependent cursive fallbacks. A licensed, approved Fernando signature asset could replace it later if one is supplied.

## Implementation checklist

- [x] Faithful dark photographic hero assembled with the actual SER cover.
- [x] Existing header becomes minimal only on the book route.
- [x] Three-theme and journey-quote composition implemented.
- [x] One additional letter section added with a signature treatment.
- [x] Amazon click and book-reflection conversion paths work.
- [x] Lead, CRM, e-mail and attribution contracts implemented for the book origin.
- [x] Automated tests, lint and production build passed.

final result: passed
