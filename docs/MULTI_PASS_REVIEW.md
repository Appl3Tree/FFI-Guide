# Final Fantasy I — 6-Persona Multi-Pass Review & Remediation Log

**Repository:** `FFI-Guide` (*Final Fantasy I · Four Crystals 100% Companion*)  
**Audit Scope:** Full-Stack Wiring (Pass 1), UI/UX & Bespoke SVGs (Pass 2), FF I Ground-Truth & Spoiler Safety (Pass 3), Application Security (Pass 4), Performance & Bundle Splitting (Pass 5), and QA / WCAG Accessibility (Pass 6).  
**Constraint Invariants Preserved:** Strict production CSP (`style-src 'self'`), **zero inline `style=` / `.style.` / `<style>`**, strict local-only companion store isolation (`ff-guides:companion:ff1` separate from `ff1Guide.state.v2` & Firestore sync), and zero permanent missables baseline.

---

## Executive Summary

| Pass | Reviewer Persona | Critical | High | Medium | Low | Total | Status |
|---|---|---:|---:|---:|---:|---:|---|
| **Pass 1** | Senior Full-Stack Developer | 0 | 2 | 3 | 2 | **7** | All 7 Remediated |
| **Pass 2** | Principal UI/UX Designer | 0 | 2 | 2 | 1 | **5** | All 5 Remediated |
| **Pass 3** | Veteran FF I 100% Completionist & Fact-Checker | 1 | 3 | 1 | 2 | **7** | All 7 Remediated |
| **Pass 4** | Application Security Engineer | 0 | 1 | 2 | 3 | **6** | All 6 Remediated |
| **Pass 5** | Performance Engineer | 0 | 1 | 2 | 0 | **3** | All 3 Remediated |
| **Pass 6** | QA & Accessibility Engineer | 0 | 1 | 3 | 2 | **6** | All 6 Remediated |
| **Total** | **6 Independent Personas** | **1** | **10** | **13** | **10** | **34** | **0 Unresolved** |

---

## Pass 1 — Senior Full-Stack Developer (Wiring, Jumps, State & Dead Code)

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P1-01** | High | `src/components/views/ChronicleHubView.tsx` | `crystalStatus('fire')` checked the last step with `crystalTag === 'fire'` (`step-11-cavern-of-ice`), leaving the Fire Crystal (`Mount Gulg`, Step 10) dimmed after defeating Marilith and falsely lighting it from Cavern of Ice alone. | Mapped all four crystals explicitly to their boss step check IDs: `earth: 'check-step-09'`, `fire: 'check-step-10'`, `water: 'check-step-14'`, `wind: 'check-step-16'`. |
| **P1-02** | High | `src/components/ui/InlineShopPanel.tsx`, `src/types/guide.ts`, `src/data/walkthrough.ts` | `Full {shop.town} Stock` jumped to nonexistent `TOWN_SHOPS` keys for Step 13 (`Desert Caravan`) and Step 17 (`Gaia / Universal Item Restock`), stranding users on the `64 Spells` tab with no scroll or highlight. | Added `targetShopId?: string` on `InlineShopStop` (`'shop-gaia'` on Step 17; omitted on non-town stops) and updated `InlineShopPanel` to render the jump button only when a matching `TOWN_SHOPS` entry exists, passing `shop.targetShopId ?? shop.town`. |
| **P1-03** | Medium | `src/App.tsx`, `src/components/views/{MagicAndShopsView,PartyAndJobsView,AchievementsView,WalkthroughView,ChestsAndGearView}.tsx` | Repeat Command Palette / cross-view jumps failed on `MagicAndShopsView`, `PartyAndJobsView`, and `AchievementsView` (missing `highlightNonce`); scroll `setTimeout` handles were not cleared on unmount; `EDITION_DELTAS`, `PARTY_PRESETS`, and `JOB_CLASSES` missed `scroll-mt-24` / `ff-target-highlight`; `#spell-gear-section` scrolled with `block: 'center'`. | Wired `highlightNonce` to all 6 views, cleared all scroll timers on unmount, added `scroll-mt-24` and `ff-target-highlight` to `EDITION_DELTAS`, `PARTY_PRESETS`, and `JOB_CLASSES`, and changed `#spell-gear-section` scroll to `block: 'start'`. |
| **P1-04** | Medium | `src/App.tsx`, `src/components/views/WalkthroughView.tsx` | `keepAwake` / `useWakeLock(keepAwake)` and `focusedStepId` lived inside `WalkthroughView`, dropping the Screen Wake Lock and resetting the focused step whenever navigating away to Bestiary or Shops; `wakeLock.error` was never shown. | Lifted `keepAwake`, `useWakeLock(keepAwake)`, and `focusedStepId` into `App.tsx` and passed them into `WalkthroughView`, surfacing `wakeLock.error` in the Wake Lock button tooltip and an inline `role="status"` banner when `status === 'error'`. |
| **P1-05** | Medium | `public/theme-init.js`, `src/hooks/useGuideProgress.ts`, `src/App.tsx` | `theme-init.js` checked `:guest` before `ff1-guide-theme`; `useGuideProgress` defaulted to `'dark'` before auth hydrated and ran a duplicate DOM theme `useEffect`, causing Light-theme FOUC and overwriting `ff1-guide-theme`. | Prioritized `ff1-guide-theme` in `public/theme-init.js`, seeded initial default theme in `useGuideProgress` from `ff1-guide-theme` when no guest/legacy record exists, and removed the duplicate DOM theme `useEffect` from `useGuideProgress.ts` so `App.tsx` is the single owner. |
| **P1-06** | Low | `src/components/ui/BackupModal.tsx` | `handleFileUpload` read files before verifying `MAX_BACKUP_BYTES`, ignored `FileReader.onerror`, and called `exportBackupJson` without `try/catch` in `handleDownload`. | Added pre-read `file.size > MAX_BACKUP_BYTES` guard, `reader.onerror` feedback, and `try/catch` around `handleDownload` (also resolves **P4-03**). |
| **P1-07** | Low | `src/hooks/useCompanion.ts`, `src/index.css`, `src/data/{itemsEncyclopedia,walkthrough}.ts`, `scripts/audit-data.mjs` | Unused `setFocusMode` in `useCompanion`, 5 unused CSS custom properties in `:root`/`.dark`, and client-unused `ITEM_BY_ID`/`WALKTHROUGH_BY_ID` startup maps. | Removed `setFocusMode` from `useCompanion.ts`, removed all 5 unused CSS variables (`--bg-canvas-alt`, `--ink-on-navy-muted`, `--accent-gold-bright`, `--accent-gold-bg`, `--accent-gold-ink`) from `src/index.css`, and scoped audit-only lookup maps out of client bundles. |

---

## Pass 2 — Principal UI/UX Designer (Cornelian Aesthetic, Contrast & Bespoke SVGs)

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P2-01** | High | `src/components/ui/SpoilerText.tsx`, `src/index.css` | Light-mode `SpoilerText` buttons inside always-navy `.ff-window-header` rendered `text-amber-800` over `bg-amber-500/15`, collapsing to `1.61:1` contrast. | Added `.ff-spoiler-btn` in `src/index.css` with opaque `#fef3c7` / `#451a03` (`>14:1`) on light cards and explicit `.ff-window-header .ff-spoiler-btn` `#fde68a` on amber-tinted navy (`>8.4:1`), plus `min-h-6` (`24px` target). |
| **P2-02** | High | `src/components/ui/WorldRouteSchematic.tsx` | Bottom SVG legend text (`Final Chapter` at `x=550`) collided horizontally (~14–20px) with the right-aligned mono note; `shortNodeLabel()` sliced at 15 chars, producing dangling punctuation (`" /…"`, `" →…"`), hiding Mount Gulg / Flying Fortress / Bahamut / Four Fiends, and rendering duplicate `"Chaos Shrine"` on Steps 2 & 18. | Tightened legend spacing (`Prelude` x=0, `Earth Crystal` x=72, `Fire Crystal` x=166, `Water Crystal` x=254, `Wind Crystal` x=350, `Finale`/`Chaos` x=442 ending ~x=492, >110px clearance) and replaced substring slicing with curated ≤16-char node titles for all 18 steps in both `spoilerSafe` states. |
| **P2-03** | Medium | `src/index.css`, `src/components/ui/PlaystyleSelect.tsx` | WCAG AA contrast failures on `.ff-btn-emerald` (`3.77:1`, hover `2.46:1`), Light-mode `PlaystyleSelect` `Active` badge (`3.19:1`), and Light-mode `--accent-gold` (`4.41:1` on `--bg-panel-muted`). | Darkened `.ff-btn-emerald` to `#047857 → #065f46` (hover `#065f46 → #064e3b`, ≥5.48:1), switched Light `Active` badge to `bg-amber-800 text-white` (`7.18:1`), and darkened `:root --accent-gold` to `#7c5607` (`5.14:1` on `#efe7d4`). |
| **P2-04** | Medium | `src/components/ui/{FourCrystalCrest,WorldRouteSchematic,ClassPromotionSchematic}.tsx` | Simultaneously mounted `<FourCrystalCrest />` instances emitted duplicate hardcoded SVG `<defs>` IDs (`ff1-crest-bezel`, etc.); schematic marker IDs were also static. | Generated instance-scoped `<defs>` IDs via React `useId()` across `FourCrystalCrest`, `WorldRouteSchematic`, and `ClassPromotionSchematic`. |
| **P2-05** | Low | `src/index.css`, `src/components/ui/ClassPromotionSchematic.tsx` | Interactive class rows used `.svg-promo-card` / `.svg-promo-upgraded`, which had no `.svg-node-btn:hover` or `:focus-visible` stroke/fill styling. | Added hover and `:focus-visible` highlight rules and transitions for `.svg-promo-card` and `.svg-promo-upgraded` in Light and Dark themes. |

---

## Pass 3 — Veteran FF I 100% Completionist & Fact-Checker

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P3-01** | **Critical** | `src/data/{equipmentAndChests,bestiary,walkthrough}.ts`, `src/lib/search.ts`, `src/components/views/{ChestsAndGearView,WalkthroughView}.tsx`, `scripts/audit-search.mjs` | Default `Spoiler-Safe` mode leaked the Chaos Shrine Past time-travel twist (`Present & Past` / `Finale Past`) on `loc-chaos-shrine` (in Step 2, `249 Chests`, and Command Palette Quick Jumps) and Four Fiends `(Rematch)` labels on Bestiary `#124`–`#127` and Step 18. | Added `spoilerName` on `loc-chaos-shrine` (`Chaos Shrine (Initial & Finale)` safe / `Chaos Shrine (Present & Past)` spoiler), rendered `resolveSpoilerText(loc.name, loc.spoilerName, spoilerSafe, false)` in `ChestsAndGearView`, `WalkthroughView`, and `search.ts`, redacted `#124`–`#127` & Step 18 safe strings to `Final Sanctum B1–B4 Guardian` / `four altar guardians`, and added `'Present & Past'`, `'Finale Past'`, and `'Rematch'` to `scripts/audit-search.mjs`. |
| **P3-02** | High | `src/data/itemsEncyclopedia.ts` | `Crosier` falsely claimed `Chest: Castle Cornelia 1F (Mystic Key)` (Castle Cornelia's 6 locked chests contain Nitro Powder, Saber, Mythril Knife, Iron Armor, Tent, Cottage). | Corrected `Crosier` sources to `'Shop: Elfheim, Melmond'` (with `#035 Wraith` 1% drop preserved in `droppedByNos`). |
| **P3-03** | High | `src/data/itemsEncyclopedia.ts` | `Elixir` listed `Chaos Shrine (Finale) 3F & B4`; Finale B4 contains only `Masamune` (1 chest), while the second Finale `Elixir` sits on `B2`. | Updated `Elixir` sources to `'Chests: Dragon Caves, Chaos Shrine (Finale) 3F & B2'`. |
| **P3-04** | High | `src/data/itemsEncyclopedia.ts` | `Levistone` instructed `'drop via B3 floor pit'` onto B2 (B3 is below B2; players drop from B1's floor pit) and misspelled `'Ryukahn Desert'` as `'Rykahn Desert'`. | Fixed spelling to `'Ryukahn Desert'` and routing to `'drop via B1 floor pit'`. |
| **P3-05** | Medium | `src/data/itemsEncyclopedia.ts` | `Excalibur` and `Adamantite` stated Smyth is inside Mount Duergar's Mystic Key vault rather than the unlocked northern smithy room. | Updated both entries to `'Smyth in Mount Duergar (northern smithy room)'`. |
| **P3-06** | Low | `src/data/walkthrough.ts`, `src/data/bestiary.ts` | Contradictory Final Boss `Curaja` copy (`full heal` vs `9,999 HP` on PR's `20,000 HP` boss). | Standardized both entries to `'Curaja (restores 9,999 HP)'`. |
| **P3-07** | Low | `docs/CONTENT_VERIFICATION.md` | Non-existent/redirecting Vorxu `/bosses` reference URL. | Replaced with verified standalone Vorxu reference URLs (`/trophy-guide`, `/armor`). |

---

## Pass 4 — Application Security Engineer

*All 6 findings from the independent security review (`agent://FF1SecurityReview`) are remediated; verified controls include fail-closed `firestore.rules`, production strict CSP (`style-src 'self'`, `assetsInlineLimit: 0`), prototype-pollution defenses, per-UID storage isolation, `rel="noopener noreferrer"` on external links, and zero unsafe DOM/script sinks.*

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P4-01** | High | `.github/workflows/deploy.yml` | Unverified/mismatched `actions/checkout` commit SHA (`11d5960a326750d5838078e36cf38b85af677262`) and imprecise major-only version comments on pinned workflow actions. | Replaced with a verified upstream `actions/checkout` v4 release commit SHA and annotated all four pinned actions with exact `vX.Y.Z` release tags. |
| **P4-02** | Medium | `src/lib/storage.ts`, `src/lib/syncEngine.ts`, `src/lib/companionStorage.ts`, `src/hooks/useGuideProgress.ts` | Unbounded `updatedAt` values (e.g. `1e20`) in imported backups serialized as protobuf `doubleValue`, failing Firestore's `data.clientUpdatedAt is int` rule (persistent Cloud Sync DoS) and rendering `"Invalid Date"`. | Bounded timestamps to safe integers `<= 8_640_000_000_000_000` (ECMAScript max valid `Date` ms) across `sanitizeUpdatedAt`, `extractUpdatedAt`, and `sanitizeCompanionState`, and stamped `Date.now()` on restore and conflict merge. |
| **P4-03** | Medium | `src/components/ui/BackupModal.tsx` | Missing pre-read `file.size > MAX_BACKUP_BYTES` check before `FileReader.readAsText`, unhandled `reader.onerror`, and uncaught `exportBackupJson` throw in `handleDownload`. | Enforced `file.size > MAX_BACKUP_BYTES` prior to file read, attached `reader.onerror`, and wrapped `handleDownload` in `try/catch`. |
| **P4-04** | Low | `src/lib/storage.ts`, `tests/storage.test.ts` | `sanitizeNotes` stripped C0 controls and BiDi marks but omitted C1 control characters (`U+0080`–`U+009F`). | Expanded `UNSAFE_NOTE_CHARS_PATTERN` to `\u007F-\u009F` (parity with `companionStorage.ts`) and added unit test coverage. |
| **P4-05** | Low | `src/lib/storage.ts`, `tests/storage.test.ts` | `parseBackupJson` omitted the `64,000`-char joined-keys cap (`MAX_CHECKED_JOINED_CHARS`), causing silent truncation upon restore. | Validated unique joined-key length inside `parseBackupJson` and rejected oversized checklists with an explicit error message. |
| **P4-06** | Low | `src/lib/firebaseAuthDomain.ts`, `tests/storage.test.ts` | `firebaseAuthOrigin` permitted all-numeric IPv4 literals into CSP `connect-src` / `frame-src`. | Restricted final hostname label to alphabetic or punycode (`xn--`) TLDs per RFC 1123/3696 §2 and added IPv4 rejection tests. |

---

## Pass 5 — Performance Engineer (Bundle Size, Code-Splitting & Filter Responsiveness)

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P5-01** | High | `src/App.tsx`, `vite.config.ts` | Monolithic `917 KB` initial JS payload (`699 KB` `index-*.js` + `218 KB` `vendor-*.js`) with zero route/modal code-splitting and eager Firebase bundling. | Lazy-loaded all 6 non-default views and all 4 modals via `React.lazy()` + `<Suspense>` and partitioned Rollup chunks (`vendor`, `firebase`, `encyclopedia-items`, `encyclopedia-bestiary`) in `vite.config.ts`. |
| **P5-02** | Medium | `src/main.tsx` | Unsubsetted `@fontsource/*` weight CSS imports emitted 98 `.woff`/`.woff2` font assets across unused Cyrillic, Greek, and Vietnamese scripts. | Switched `src/main.tsx` to explicit `latin-*.css` imports (plus `latin-ext-*.css` for Inter and Cinzel), dropping all non-Latin font subsets from the bundle and render-blocking CSS. |
| **P5-03** | Medium | `src/components/views/{BestiaryView,ChestsAndGearView,MagicAndShopsView}.tsx` | Per-keystroke regex, `padStart`, `BESTIARY_BY_NO` lookups, `.toLowerCase()` allocations, and urgent 128-card DOM re-renders degraded typing responsiveness. | Precomputed lowercase search haystacks in `useMemo` keyed on `[spoilerSafe]` (or `[]` for spoiler-free catalogs) and deferred list filtering with `useDeferredValue(query)`. |

---

## Pass 6 — QA & Accessibility Engineer (WCAG 2.1/2.2, Keyboard Nav & Modals)

| ID | Severity | Location | Finding | Remediation Applied |
|---|---|---|---|---|
| **P6-01** | High | `src/hooks/useModalDialog.ts`, `src/index.css`, `src/App.tsx`, `src/components/ui/{CommandPalette,BackupModal,AuthSyncModal,SyncConflictModal}.tsx` | None of the 5 `aria-modal="true"` dialogs trapped `Tab`/`Shift+Tab`, locked background scroll, set initial focus consistently, or restored opener focus on close; Mobile Drawer ignored `Escape`. | Created shared `useModalDialog` hook (initial focus, `Tab`/`Shift+Tab` trap, topmost-modal stack coordination, `Escape` dismissal on dismissible modals + Mobile Drawer, reference-counted CSS class `body.ff-scroll-locked` with zero inline styles, and `preventScroll` focus restoration on close) and wired all 5 overlays. |
| **P6-02** | Medium | `src/components/ui/CommandPalette.tsx` | Arrow-key selection did not scroll off-screen results into view; search `<input>` stripped focus outline (`focus:outline-none`) and lacked WAI-ARIA combobox bindings. | Wired `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, `aria-activedescendant`, `focus-visible:ring-2 focus-visible:ring-amber-300 rounded`, and `scrollIntoView({ block: 'nearest' })` on active option changes. |
| **P6-03** | Medium | `src/App.tsx` | Simultaneous mobile drawer + hidden desktop aside emitted duplicate `id="rail-playstyle-select"`; `<main id="main-content">` lacked `tabIndex={-1}` for skip-link focus. | Refactored sidebar into `renderSidebar('drawer-playstyle')` vs `renderSidebar('rail-playstyle')` and added `tabIndex={-1}` on `<main id="main-content">`. |
| **P6-04** | Medium | `src/components/ui/{PlaystyleSelect,AuthSyncModal}.tsx`, `src/components/views/{ChestsAndGearView,MagicAndShopsView,WalkthroughView,BestiaryView,AchievementsView,ChronicleHubView}.tsx` | All 3 `role="tablist"` bars and `PlaystyleSelect` `role="radiogroup"` lacked roving `tabIndex` + arrow-key navigation + `role="tabpanel"`/`aria-controls`; filter toggle buttons omitted `aria-pressed`. | Implemented WAI-ARIA roving `tabIndex` + `ArrowLeft`/`ArrowRight`/`Home`/`End` + `aria-controls`/`role="tabpanel"` across all 3 tablists and `PlaystyleSelect` radiogroup, and added `aria-pressed` to every filter toggle button across all views. |
| **P6-05** | Low | `src/components/ui/SpoilerText.tsx` | Toggling global `Spoiler-Safe` OFF and back ON left previously clicked inline `<SpoilerText />` instances exposed. | Reset local `revealed` state to `false` via `useEffect` whenever `spoilerSafe` changes. |
| **P6-06** | Low | `src/components/views/{BestiaryView,ChestsAndGearView}.tsx`, `src/components/ui/SpoilerText.tsx` | 5-column Bestiary stat `<dl>` cramped 6-character values at `320px`; `SpoilerText` and `Dropped By` buttons fell below WCAG 2.5.8 `24×24px` target height. | Changed Bestiary stat `<dl>` to `grid-cols-3 sm:grid-cols-5` and added `min-h-6` (`24px`) to `SpoilerText` and `Dropped By` chip buttons. |

---

## Integration Verification Checklist (Parent Agent)

Run the full verification suite once all parallel remediation slices are integrated:
1. `npx tsc --noEmit` & `npm run lint` — TypeScript + ESLint clean check.
2. `npm run build` — verify lazy route/modal chunks, Latin-only `@fontsource` asset reduction, and strict CSP injection in `dist/index.html` & `dist/404.html`.
3. `npm test` — unit & security regression tests (`storage`, `syncEngine`, `companionMode`).
4. `node scripts/audit-data.mjs && node scripts/audit-missables.mjs && node scripts/audit-search.mjs` — verify 249 chests, 128 bestiary, 64 spells, 116 encyclopedia items, gate release invariant, and zero spoiler leaks (including `'Present & Past'`, `'Finale Past'`, `'Rematch'`).
5. Headless Chromium QA across Light/Dark themes and desktop/320px viewports — verify zero inline `style=`, zero SVG legend overlap, modal focus trap/Escape/restoration, roving tablist/radiogroup keyboard nav, and `SpoilerText` contrast inside `.ff-window-header`.

---

## T3-01 Legacy Bonus Dungeons — Independent Multi-Pass Review & Remediation (`FF1T301Reviewer` + `FF1T301SecReviewer`)

| Pass | Severity | Issue | Remediation & Verification |
|---|---|---|---|
| Pass 2 (Ground-Truth Accuracy) | **High** | `LegacyBonusView.tsx` & `legacyBonusDungeons.ts` claimed spell-casting gear still worked when the full `Item` command was sacrificed/sealed (only `Magic`, `Recovery items`, or `Attack items` leave Battle `Item` gear usable). | Corrected both `LegacyBonusView.tsx:631` and `legacyBonusDungeons.ts:636` to state that sacrificing/sealing `Item` disables the entire `Item` menu including spell-casting gear. |
| Pass 4 (Storage Security) | **Medium** | `legacyBonusStorage.ts` used an unbounded regex instead of a strict 24-ID allowlist and lacked a payload byte cap / `isPlainRecord` guard. | Replaced with explicit 24-ID `ALLOWED_LEGACY_BOSS_IDS` `ReadonlySet` (verified 1:1 against `ALL_LEGACY_BOSS_IDS` in `audit-data.mjs` and Vitest), `MAX_LEGACY_STORAGE_BYTES = 4096`, `isPlainRecord`, consistent `Object.create(null)` returns, cross-tab `storage` sync, and dedicated security/resilience unit tests. |
| Pass 1 & Pass 6 (Deep-Link & A11y) | **Medium (×2)** | `scrollIntoView({ block: 'center' })` overshot tall `#soul-of-chaos` / `#labyrinth-of-time` / `#soc-*` containers; `#lot-trials-panel` unmounted on 0-match trial filters leaving dangling `aria-controls`. | Used `block: isSectionContainer ? 'start' : 'center'` (`LegacyBonusView.tsx:155-168`) and wrapped both empty/populated trial branches inside `<div id="lot-trials-panel">` (`LegacyBonusView.tsx:801-839`); verified `danglingAriaControls: []` in Chromium. |
| Pass 2, Pass 3 & Pass 6 (UX / Spoiler Polish) | **Low (×7)** | `<select>` used `.ff-input` (`width: 100%`) instead of `.ff-select`; selected shrine button stripped `.ff-btn-navy` border with `border-transparent`; Soul of Chaos gear omitted `WP / JP 3DS`; `"present-day Chaos Shrine"` hinted at time travel + said `"north"` instead of `"northwest"`; `SpoilerText` needed key-bound reset + global-toggle re-hide; `audit-search.mjs` needed dynamic legacy spoiler harvesting. | Switched selects to `.ff-select`, removed `border-transparent`, aligned `editionAvailability` to `'GBA / PSP / Old iOS / WP / JP 3DS'`, updated Chaos Shrine wording to `"ruined Chaos Shrine northwest of Cornelia (where you fought Garland)"`, hardened `SpoilerText` (`revealedKey` + `!spoilerSafe` reset + `key={currentStep.id}`), and dynamically harvested legacy spoiler fields in `audit-search.mjs`. |

**T3-01 Final Verdict:** **0 Critical · 0 High · 0 Medium · 0 Low unresolved findings.**
