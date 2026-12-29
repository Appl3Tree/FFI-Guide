# Final Fantasy I — Bespoke 100% Guide Specification

## Visual & Menu Identity
- **Game-Authentic Shell:** Classic Final Fantasy I Cornelian Royal-Blue Bevel Window (`#142a7a → #0b1644`, crisp double ivory-silver frame `#d7e3ff`, Four-Crystal Orb emblem in top command rail, 4-Hero status ribbon).
- **Dual Themes (Pre-Paint FOUC-Free via `public/theme-init.js`):**
  - **Midnight Cornelia (Dark, default):** Deep royal-indigo command windows on obsidian starlight (`#060a18`), crystal gold (`#f4c95d`), Earth emerald, Fire crimson, Water cyan, Wind jade accents.
  - **Cornelia Chronicle (Light):** Illuminated parchment (`#f7f3e8`) with Cornelian cobalt window headers (`#173082`), slate ink (`#111a2e`), and warm antique gold (`#9a6f14`) rules.
- **Typography:** `@fontsource/cinzel` (display headings & crystal headers), `@fontsource/inter` (body copy), `@fontsource/jetbrains-mono` (exact HP, Gil, chest counters, and bestiary numbers).

## Completion Scope & Edition Baseline
- **Primary:** *Final Fantasy Pixel Remaster* (Steam / PS4 / Switch / Xbox / Mobile) — **249 treasure chests** across 17 locations, **128 Bestiary entries** (`#001 Goblin` → `#128 Chaos`), **64 spells** (32 White + 32 Black, Vancian max 3-of-4 per tier), **Class Change** (Citadel of Trials → Bahamut), **15-Puzzle** minigame, **24 achievements/trophies** (23 on Xbox omitting `Master of I`, 0 system trophies on Switch).
- **Secondary Edition Delta:** Dedicated toggle & reference tab noting **GBA Dawn of Souls / PSP 20th Anniversary** bonus content (*Soul of Chaos* 4 dungeons, PSP *Labyrinth of Time* & Chronodia, MP pool vs Vancian charges, 4th Ribbon).
- **Spoiler-Safe Mode ON by default:** Redacts late-game plot revelations (Garland/Chaos time loop, Four Fiends revival in Chaos Shrine Past, Bahamut's Dragon Caves promotion) with global toggle + per-item click-to-reveal without ever hiding prep gates or pickup steps.

## Phase 5 Companion Features (Day 1 Built-In)
1. **Local-only Companion Store (`ff-guides:companion:ff1`)** strictly isolated from `ff1Guide.state.v2` Firestore cloud sync (`firestore.rules` untouched).
2. **Playstyle Mode Selector** (`Story / Casual · Zero Missables` | `Platinum / Achievements` | `True 100%`).
3. **Focus / Current Step Companion Mode + Native Screen Wake Lock (`useWakeLock`)**.
4. **Live `"Before You Leave / Safe to Advance?"` Pre-Cutoff & Preparation Gates** enforcing the `True 100%` Gate Release Invariant over every chest sweep, Mystic Key unlock, Class Change, Warmech rare spawn, and 15-Puzzle check.
5. **Compact Mid-Combat Boss Quick-Cards**, **Inline Town & Magic Shop Recommendations**, **Zero-Redirect Inline Collapsible Walkthrough Dossiers**, and **Explicit Recovery Status Badges**.

## Custom Validated Inline SVGs
1. **Four-Crystal Orb Crest (`FourCrystalCrest.tsx`):** Earth (Amber-Emerald), Fire (Crimson), Water (Sapphire), Wind (Celadon) glowing orbs in a royal Cornelian bezel.
2. **Verified FF I Progression & World Flow Schematic (`WorldRouteSchematic.tsx`):** Explicitly labeled schematic showing verified node connections from Cornelia → Chaos Shrine → Pravoka → Elfheim/Marsh/Western Keep → Mystic Key Sweep & Mt. Duergar → Cavern of Earth (Earth Crystal) → Crescent Lake & Mt. Gulg (Fire Crystal) → Cavern of Ice → Airship & Citadel of Trials/Bahamut → Onrac & Sunken Shrine (Water Crystal) → Lufenia & Mirage Tower/Flying Fortress (Wind Crystal) → Chaos Shrine Past.
3. **Class Change Promotion Crest Diagram (`ClassPromotionSchematic.tsx`):** All 6 starter jobs → promoted jobs with magic & gear milestones.
