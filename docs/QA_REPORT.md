# Final Fantasy I — Automated & Browser QA Report (`FFI-Guide`, slug: `ff1`)

## 1. Automated Gate Results
- **`npm run typecheck` (`tsc -b`):** PASS (0 errors)
- **`npm run lint` (`eslint .`):** PASS (0 errors, 0 warnings)
- **`npm test` (`vitest run`):** PASS (`25/25` unit tests across `storage.test.ts`, `syncEngine.test.ts`, and `companionMode.test.ts` — covering `schemaVersion: 2`, prototype-pollution rejection, 1 MiB UTF-8 byte cap, 64,000-char joined-keys cap, C0/C1/BiDi sanitization, safe `updatedAt` bounds, IPv4 auth-domain rejection, `isSameProgress` conflict elimination, and `ff-guides:companion:ff1` cloud-sync isolation)
- **`npm run audit:data`:** PASS — 18 steps (249 chests), 17 chest locations (249 chests / 27 Mystic Key), 128 Bestiary entries (37 structured drops), 116 Reference Encyclopedia items (40 weapons, 40 armor, 19 consumables, 17 key items with 37 bidirectional `Dropped By` links), 64 Vancian spells (48 recommended + 16 `spell-opt-*` for 1:1 `FF-Guides` Hub parity) across 8 town shops, 12 spell-casting items, 6 jobs, 4 party presets, 24 achievements (23 Xbox), 312 unique progress IDs (`296` True 100% canonical trackables)
- **`npm run audit:missables`:** PASS — 8 Pre-Cutoff / Preparation Gates verified; `True 100%` Gate Release Invariant verified across every required check; Story (`42`) / Platinum (`236`) / True 100% (`296`) separation verified
- **`npm run audit:search`:** PASS — 405 indexed entries across 6 categories, zero spoiler leaks in `spoilerSafe=true` (including `Present & Past`, `Finale Past`, `Rematch`, `Four Fiends`, `2,000 Years Ago`, `Chaos`, `Bahamut`)
- **`npm run build`:** PASS (`dist/index.html` + `dist/404.html` generated; initial entry `index-*.js` `189.5 kB` / `55.5 kB` gzip; `firebase-*.js`, `encyclopedia-bestiary-*.js`, `encyclopedia-items-*.js`, and 6 secondary views code-split cleanly; Latin font subsets only)
- **`npm audit --omit=dev --audit-level=moderate`:** PASS (`0` vulnerabilities)

## 2. Real Headless Chromium & Visual SVG Verification
Verified against `vite preview` across **Midnight Cornelia (Dark)** and **Cornelia Chronicle (Light)** at **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, **Mobile (`390×844`)**, and **Narrow Mobile (`320×844`)**:
- **Zero horizontal overflow** across all 8 theme × viewport combinations (`scrollWidth <= innerWidth`).
- **Zero runtime `[style]` attributes** in DOM and strict production CSP (`style-src 'self'; font-src 'self'; img-src 'self'`) verified with **0 console errors**, **0 uncaught page errors**, and **0 failed local asset requests** (including `/FFI-Guide/favicon.svg`).
- **Custom Inline SVGs visually inspected (`01-hub-dark.png`, `02-party-svg-dark.png`, `03-hub-light.png`, `04-mobile-walkthrough-dark.png`):**
  1. `FourCrystalCrest`: Crisp Earth/Fire/Water/Wind crystal orbs in royal Cornelian octagonal bezel, `useId()` scoped `<defs>` (0 duplicate DOM IDs).
  2. `WorldRouteSchematic`: Explicitly labeled schematic route across all 18 stops summing to `249/249` chests, curated ≤16-char node titles, >110px legend clearance, live `DONE` state on checked stops.
  3. `ClassPromotionSchematic`: Clean 6-row Starter → Promoted tree (`Warrior → Knight` through `Black Mage → Black Wizard`) with promotion gains and click-to-inspect wiring.
- **Interactive Flows Verified:** Navigation across all 7 views, Playstyle Mode switching & reload persistence (`ff-guides:companion:ff1`), Walkthrough checkbox persistence (`ff1Guide.state.v2:guest`), Focus Mode + Wake Lock, clickable `Dropped By #012 Garland` → `Bestiary` jump, `Ctrl+K` Command Palette (`Warmech`) + `Escape` focus restore, Backup/Export & Auth/Sync modals + `Escape` close, and live Hub telemetry emission.

---

## 3. T3-01 Fenced Legacy Edition Bonus Dungeons Verification (Post-Final-Edit)
- **Automated Checks (All Green):**
  - `npm run typecheck` (`tsc -b`): **PASS** (`0` errors)
  - `npm run lint` (`eslint .`): **PASS** (`0` errors, `0` warnings)
  - `npm test` (`vitest run`): **PASS** — **4 test files, 37/37 tests passed** (including 10 new tests in `tests/legacyBonusDungeons.test.ts` covering data integrity, 296/312 PR isolation, spoiler safety, plain 13+ voice, and `legacyBonusStorage` security/resilience)
  - `npm run audit:data`: **PASS** — `312` total / `296` True 100% untouched Pixel Remaster IDs, `ALLOWED_LEGACY_BOSS_IDS === ALL_LEGACY_BOSS_IDS` (`24`), `4` Soul of Chaos shrines (`75` floors, `16` bosses), `30` Labyrinth trials, `8` Chronodia variants, `40` legacy gear items, `0` ID collisions
  - `npm run audit:missables`: **PASS** (`8` gates verified)
  - `npm run audit:search`: **PASS** (`504` indexed entries across `7` categories, `0` spoiler leaks including dynamically harvested legacy spoiler fields)
  - `npm run build` + `postbuild`: **PASS** (`dist/404.html` verified; `legacy-bonus-dungeons` `18.95 kB` gz & `LegacyBonusView` `7.42 kB` gz cleanly isolated)
  - `node ff-guides-orchestration/scripts/audit-player-voice.mjs FFI-Guide --check`: **PASS** (`0 copy candidates`)
- **Real Headless Chromium 4-Viewport QA (`1440×900`, `1024×768`, `768×1024`, `390×844` @ `http://127.0.0.1:4192/FFI-Guide/`):**
  - **Cold-Load Bundle Isolation:** Confirmed `0` requests for `legacy-bonus-dungeons-*.js` or `LegacyBonusView-*.js` on initial Hub load.
  - **19/19 Viewport & Sub-Tab Sweeps:** `overflow: 0`, `leaks: []`, `danglingAriaControls: []` (including 0-match trial filter state), **0 console errors · 0 page errors · 0 failed requests**.
  - **Interactive Verification:** AchievementsView → Labyrinth of Time deep-link (`block: 'start'`), Command Palette lazy search (`Slay or Be Slain` → auto-expanded `#lot-trial-25`), inline `SpoilerText` reveal → global Spoiler-Safe OFF → ON re-hide round-trip (`true`), local-only legacy boss tracker reload persistence (`2 / 24 Bosses`) with Pixel Remaster save untouched (`0/296 (0%)`), and visual screenshots verified in Dark & Light modes across `1440×900` & `390×844`.
