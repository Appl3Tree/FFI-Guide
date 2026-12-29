# Final Fantasy I — Content & Ground-Truth Verification Log

**Primary Baseline:** *Final Fantasy Pixel Remaster* (PC / PS4 / Switch / Xbox / Mobile)  
**Secondary Edition Delta:** *Dawn of Souls* (GBA) & *20th Anniversary Edition* (PSP)  
**Verification Standard:** Every Bestiary stat, treasure chest count, shop price, spell effect, boss pattern, trophy/achievement condition, and edition delta in `src/data/*` was cross-checked across ≥2 independent authoritative sources.

---

## 1. Key Discrepancies Audited & Resolved

| Topic | Conflicting Claims Found | Verified Ground Truth (Pixel Remaster) | Resolution Sources |
|---|---|---|---|
| **Total Treasure Chests** | `250` (`ff1pixelwalkthrough.com`) vs `249` (in-game PR counter) | **`249` chests across 17 locations** (`27` Mystic Key locked). **`Adamantite`** on Flying Fortress 2F is a separate Key Item pickup excluded from the PR chest counter. Also, **Chaos Shrine Present (6) + Past (7)** share a single in-game `13`-chest counter. Zero chests are empty in PR. | Vorxu (`X/249` screenshots), PSNProfiles (`16574`/`16575`), GameFAQs `faqs/82566`, XboxAchievements, The Wayside, Steam `2568950225` |
| **Outdated Steam Chest Guide Errors** | Steam `2568950225` (Aug 2021) omits Cavern of Earth B4 (8 chests), lists Past 3F as 45,000/65,000 Gil, and cites empty chests | Cavern of Earth has **24** chests (B1: 5, B2: 6, B3: 5, B4: 8); Chaos Shrine Past 3F holds **`Dry Ether` & `Elixir`**; zero chests are empty in PR. | Vorxu walkthrough chapters, GameFAQs `faqs/82566`, PSNProfiles `16575` |
| **Bestiary Numbering** | Common memory/older guides misnumber several iconic monsters (`#116` Warmech, `#112` Iron Golem, `#095` Tyrannosaur, `#065` Ochre Jelly) | True PR numbering (128 total): **`#118` Warmech** (`#116` is Vampire Lord), **`#123` Iron Golem** (`#112` is Death Knight), **`#103` Tyrannosaur** (`#095` is Deepeyes), **`#044` Ochre Jelly** (`#065` is Fire Gigas), **`#027` Green Slime**, **`#032` Piscodemon**, **`#070` Mindflayer**, **`#091` Nightmare**, **`#107` Blue Dragon**, **`#108` Green Dragon** (classic Gas Dragon), **`#121` Death Eye**. | GCGX PR datamine (`monster.html`), PSNProfiles `16574`, Steam `2567260207`, Vorxu Bestiary, FF Wiki |
| **Warmech (#118) Spawn Rate** | `3/64` (GameFAQs Q&A / NES guides) vs `1/64` vs `1%` | **1% (`1/100`) in Pixel Remaster** on Flying Fortress 5F bridge. `3/64` was **US NES only**; Famicom/WSC/Origins/GBA/PSP used `1/64`. Uses `Nuke` (~48.08% AI) and regens 100 HP/turn. | GCGX (`death_machine.html`), FF Wiki `Warmech_(Final_Fantasy)`, Vorxu |
| **Iron Golem (#123) Rarity** | Infamously rare (`1/64`) on NES | **Boosted to 13% combined** (7% ×1 + 6% ×2) on Chaos Shrine Finale B4 in Pixel Remaster. | GCGX (`iron_golem.html`), PSNProfiles, Steam `2567260207` |
| **Shop & Magic Pricing** | RPG Site lists Lv.1 magic at `100 Gil` (NES pricing) | Pixel Remaster uses *Origins* Easy Mode prices: **50 / 250 / 1,000 / 2,500 / 4,000 / 13,000 / 30,000 / 40,000 Gil**. Melmond & Lufenia have **no Item Shop** (Melmond also has no Chapel). | Vorxu Shops, GameFAQs `faqs/82566`, SoloPlayGuide, GCGX (`magic.html`) |
| **PR Equipment Names & Spell-Casting Count** | Classic NES names (`Zeus`, `Defense`, `Bane`) vs PR names | Exactly **12 spell-casting items** in PR (all GBA/PSP bonus items removed): **`Gauntlets`** (Thundara), **`Defender`** (Blink), **`Razer`** (Scourge), plus Healing Staff, Mage's Staff, Wizard's Staff, Thor's Hammer, Light Axe, White Robe, Black Robe, Healing Helm, and Giant's Gloves. | FF Wiki `Final_Fantasy_item_magic`, Vorxu Weapons, GCGX |
| **PR Spell Fixes & Quirks** | NES bugs on `Int`, `Temper`, `Saber`, `Focus`, `Focara` | `Int` scaling, `Temper`, `Saber`, `Focus`, and `Focara` are **fixed** in PR. However, **`Fear` has zero effect** (Morale removed) and **`Dispel` fails on bosses**. `NulDeath` was buffed to block statuses + Earth/Spirit/Poison/Time/Death. | FF Wiki `Magic_bugs`, GCGX (`magic.html`), SoloPlayGuide, GameFAQs `faqs/57009` |
| **Final Boss HP & Earthquake** | NES `2,000 HP` / PS1 `4,000 HP` vs `20,000 HP` | **20,000 HP** in Pixel Remaster (un-cycled flat AI rolls). `Earthquake` (2% chance) is an **Earth-element instant KO** that `Protect Ring` does **not** block—requires **Ribbon** (3 total in PR) or **`NulAll` / `NulDeath`** on the 4th hero. | FF Wiki `Chaos_(Final_Fantasy_boss)`, Vorxu Walkthrough, GCGX |
| **Platform Achievements & Missables** | Platform count variance (24 vs 23 vs 0) | **PS4 / Steam / Android: 24** (1 Plat, 7 Gold, 6 Silver, 10 Bronze); **Xbox: 23 (1,000G)** omitting `Master of I`; **Switch: 0** system trophies. **0 permanent missables** across all chests, bestiary entries, locations, and trophies; PR 0x–4x Boosts and Encounter Toggle do **not** disable achievements. | PSNProfiles `21820`/`16574`, Steam App `1173770`, XboxAchievements, TrueAchievements, Exophase |
| **15-Puzzle Minigame** | Timed Megalixir/Elixir rewards (GBA/PSP) vs 100 Gil (NES) | Pixel Remaster **removed the timer and item/Gil prizes**; launching aboard the Ship (hold Confirm + tap Cancel 55×) immediately unlocks **`Hidden Game`**. | FF Wiki `15_Puzzle`, TheGamer, PSNProfiles `16574` |

---

## 2. Automated Integrity Audits

All data invariants are continuously verified by three Node ESM scripts in `scripts/`:
- `node scripts/audit-data.mjs` — verifies 128 sequential Bestiary entries (including Warmech 3.85% Flee, Iron Golem 7%+6% split, and Chaos PR AI percentages), exact `249` chest sums across both `CHEST_LOCATIONS` (17 locations, 27 Mystic Key) and `WALKTHROUGH_STEPS` (18 stops), Flame Sword Fire + Undead/Regenerative Slayer tags, 64 spells (exact 3-of-4 recommended per school/tier across 9 shops: 8 towns + Caravan with verified Inn/Sanctuary pricing), 12 enriched spell-casting gear items, 6 jobs carrying Gate 0 structured `initialStats`/`spellAccessMatrix`/`maxMpCharges`/`equippableWeapons`/`equippableArmor`, 4 presets, 24 achievements (23 Xbox), legacy 15-Puzzle comparison table, zero duplicate IDs, and zero broken cross-references.
- `node scripts/audit-missables.mjs` — verifies valid `RecoveryStatus` on all locations/pickups and enforces the **`True 100%` Gate Release Invariant** across every `PreCutoffGate` (holding whenever even one required check is unchecked, releasing when all are complete, and isolating Story mode from Warmech/rare-spawn gating).
- `node scripts/audit-search.mjs` — verifies all 6 search categories, zero duplicate search IDs, **zero spoiler leaks** when `spoilerSafe === true`, and full discoverability when `spoilerSafe === false`.

---

## 3. Authoritative Source URLs

### Primary Walkthrough, Shops, Chests, Classes & Bosses
1. **Vorxu — *Final Fantasy 1 Pixel Remaster* Complete Guide (Walkthrough w/ `X/249` Screenshots, Shops, Classes, Bestiary, Magic, Trophy Guide, Weapons, Armor, Key Items):**
   - https://vorxu.com/final-fantasy-1-pixel-remaster
   - https://vorxu.com/final-fantasy-1-pixel-remaster/shops
   - https://vorxu.com/final-fantasy-1-pixel-remaster/magic
   - https://vorxu.com/final-fantasy-1-pixel-remaster/classes
   - https://vorxu.com/final-fantasy-1-pixel-remaster/bestiary
   - https://vorxu.com/final-fantasy-1-pixel-remaster/trophy-guide
   - https://vorxu.com/final-fantasy-1-pixel-remaster/weapons
   - https://vorxu.com/final-fantasy-1-pixel-remaster/armor
   - https://vorxu.com/final-fantasy-1-pixel-remaster/key-items
   - https://vorxu.com/final-fantasy-1-pixel-remaster/tips
   - Walkthrough chapters:
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/cornelia-and-chaos-shrine
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/pravoka-and-matoyas-cave
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/elfheim-and-marsh-cave
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/melmond-and-the-cavern-of-earth
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/crescent-lake-and-mount-gulg
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/cavern-of-ice-and-the-airship
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/citadel-of-trials-and-dragon-caves
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/gaia-onrac-and-the-waterfall-cavern
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/sunken-shrine
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/lufenia
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/mirage-tower-and-flying-fortress
     - https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough/chaos-shrine

### Datamined Bestiary, Weaknesses, Drops & Mechanics
2. **GCGX — *FF1 Pixel Remaster* Datamined Tables:**
   - https://gcgx.games/ff1/re/monster.html
   - https://gcgx.games/ff1/re/element.html
   - https://gcgx.games/ff1/re/drop.html
   - https://gcgx.games/ff1/re/magic.html
   - https://gcgx.games/ff1/re/death_machine.html
   - https://gcgx.games/ff1/re/iron_golem.html
   - https://gcgx.games/ff1/re/trophy.html

### Final Fantasy Wiki (Fandom) — Cross-Edition & System Ground Truth
3. **Final Fantasy Wiki:**
   - https://finalfantasy.fandom.com/wiki/Bestiary_(Final_Fantasy)
   - https://finalfantasy.fandom.com/wiki/Magic_(Final_Fantasy)
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_item_magic
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_weapons
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_armor
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_items
   - https://finalfantasy.fandom.com/wiki/Magic_bugs
   - https://finalfantasy.fandom.com/wiki/Chaos_(Final_Fantasy_boss)
   - https://finalfantasy.fandom.com/wiki/Warmech_(Final_Fantasy)
   - https://finalfantasy.fandom.com/wiki/15_Puzzle
   - https://finalfantasy.fandom.com/wiki/Mount_Duergar
   - https://finalfantasy.fandom.com/wiki/Broom
   - https://finalfantasy.fandom.com/wiki/Soul_of_Chaos_(Final_Fantasy)
   - https://finalfantasy.fandom.com/wiki/Labyrinth_of_Time
   - https://finalfantasy.fandom.com/wiki/Chronodia
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_version_differences

### Trophies, Achievements & Platform Verification
4. **PSNProfiles:**
   - https://psnprofiles.com/trophies/21820-final-fantasy
   - https://psnprofiles.com/guide/16574-final-fantasy-trophy-guide
   - https://psnprofiles.com/guide/16575-final-fantasy-pixel-remaster-walkthrough
5. **Steam Official & Community Guides (App 1173770):**
   - https://steamcommunity.com/stats/1173770/achievements
   - https://steamcommunity.com/sharedfiles/filedetails?id=2567260207 *(100% Bestiary by Ashoka)*
   - https://steamcommunity.com/sharedfiles/filedetails?id=2576296631 *(100% Achievements by ErickaUnlimited)*
   - https://steamcommunity.com/sharedfiles/filedetails?id=2568950225 *(All 249 Chests by Ashoka — discrepancies noted above)*
6. **Xbox, Google Play & Independent Guides:**
   - https://www.xboxachievements.com/game/final-fantasy-pixel-remaster/guide
   - https://www.trueachievements.com/news/final-fantasy-pixel-remaster-xbox-achievements
   - https://www.exophase.com/game/final-fantasy-android/achievements
   - https://thewayside.no/guides/trophies/final-fantasy-i-pixel-remaster
   - https://www.thegamer.com/final-fantasy-pixel-remaster-hidden-game-achievement-unlock-guide

### GameFAQs, SoloPlayGuide, RPG Site & Discrepancy Checks
7. **GameFAQs:**
   - https://gamefaqs.gamespot.com/ps4/402324-final-fantasy-pixel-remaster/faqs/82566/what-has-changed *(PR Walkthrough by Mullinsc6197)*
   - https://gamefaqs.gamespot.com/ps4/391321-final-fantasy-pixel-remaster-ff35th-anniversary-edition/faqs/35093 *(Shop FAQ by Dinob0t)*
   - https://gamefaqs.gamespot.com/ps4/402324-final-fantasy-pixel-remaster/faqs/57009 *(Mechanics Guide by AstralEsper)*
   - https://gamefaqs.gamespot.com/boards/323458-final-fantasy-pixel-remaster/76771066 *(Spell recommendations)*
8. **SoloPlayGuide, RPG Site & FF1 Pixel Walkthrough:**
   - https://www.soloplayguide.com/games/final-fantasy-pixel-remaster/magic
   - https://www.rpgsite.net/feature/11431-the-final-fantasy-pixel-remasters-are-almost-definitive-but-this-is-the-missing-content-from-other-versions
   - https://www.rpgsite.net/feature/11511-final-fantasy-1-magic-list-all-ff1-spells-their-effects-how-to-get-more-magic *(flagged: NES double magic pricing)*
   - https://ff1pixelwalkthrough.com/chests *(discrepancy check: 250 incl. Adamantite vs 249 in-game PR counter)*

---

## 4. Reference Encyclopedia & Datamine Source Citations

The full Pixel Remaster Reference Encyclopedia (`src/data/itemsEncyclopedia.ts` — **116 entries**: 40 Weapons, 40 Armor, 19 Consumables, 17 Key Items — and `src/data/bestiary.ts` — **128 entries** with structured `exp`/`gil`/`attack`/`defense`, separated `elementalResistances` vs. `statusImmunities`, and **37 bidirectional enemy drop links** across 28 unique items) was cross-verified across at least two independent PR sources per entry.

### Additional Encyclopedia Discrepancies Audited & Resolved
- **`#097 Sea Scorpion` HP (`148`):** GCGX lists `147`, whereas Vorxu, Jinsoku, FF Wiki, and FF Kingdom all confirm **`148`** (`148` used).
- **`#027 Green Slime` Weaknesses & Resistances:** GCGX's summary table mistakenly listed Ice in both Weak and Resists; Vorxu, Jinsoku, and FF Wiki verify **Weak: Fire, Ice** and **Elemental Resistances: Lightning, Earth, Spirit, Instant Death**.
- **`#049 Lich` EXP (`2,200`):** Verified as **`2,200`** across GCGX, Vorxu, and FF Wiki (Jinsoku lists `2,400`).
- **Poison (Element) vs. Poison (Status) Separation:** In PR, only the Four Fiends (`#049`, `#067`, `#102`, `#119`, `#124`–`#127`) and Chaos (`#128`) resist the **Poison element** (Scourge/Break), whereas status-immune regular foes resist **Poison status** only. All 128 Bestiary entries cleanly separate `elementalResistances` from `statusImmunities`.
- **PR Key Item Count (`17`) & GBA/PSP Consumable Exclusions:** PR has **17** Key Items (including **Earth Rod** alongside Lute, Crown, Crystal Eye, Jolt Tonic, Mystic Key, Nitro Powder, Star Ruby, Canoe, Levistone, Rat's Tail, Bottled Faerie, Oxyale, Rosetta Stone, Chime, Warp Cube, and Adamantite) and **19** Consumables (`Power Drink` is localized as **`Strength Tonic`**; *Dawn of Souls* items such as Emergency Exit, Turbo Ether, Megalixir, and Faerie Tonic are absent in PR).
- **`Giant's Gloves` Equippability:** Confirmed equippable by **Warrior/Knight, Ninja, Red Wizard** across GCGX, Vorxu, SoloPlayGuide, and Jinsoku (Fandom omits Warrior).

### Encyclopedia & Equipment Reference URLs
1. **GCGX — *FF1 Pixel Remaster* Datamine Tables (Weapons, Armor, Items, Shops, Drops, 15 Puzzle):**
   - https://gcgx.games/ff1/re/
   - https://gcgx.games/ff1/re/weapon.html
   - https://gcgx.games/ff1/re/protector.html
   - https://gcgx.games/ff1/re/item.html
   - https://gcgx.games/ff1/re/shop.html
   - https://gcgx.games/ff1/re/monster.html
   - https://gcgx.games/ff1/re/element.html
   - https://gcgx.games/ff1/re/drop.html
   - https://gcgx.games/ff1/re/15puzzle.html
2. **Vorxu — *Final Fantasy 1 Pixel Remaster* Reference Pages:**
   - https://vorxu.com/final-fantasy-1-pixel-remaster/weapons
   - https://vorxu.com/final-fantasy-1-pixel-remaster/armor
   - https://vorxu.com/final-fantasy-1-pixel-remaster/key-items
   - https://vorxu.com/final-fantasy-1-pixel-remaster/shops
   - https://vorxu.com/final-fantasy-1-pixel-remaster/bestiary
3. **Final Fantasy Wiki (Fandom):**
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_weapons
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_armor
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_items
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_shops
   - https://finalfantasy.fandom.com/wiki/Bestiary_(Final_Fantasy)
   - https://finalfantasy.fandom.com/wiki/Final_Fantasy_version_differences
4. **Jinsoku PR Database & SoloPlayGuide PR:**
   - https://jinsoku.net/ff1/item/buki.html
   - https://jinsoku.net/ff1/item/items.html
   - https://jinsoku.net/ff1/item/key_items.html
   - https://www.soloplayguide.com/games/final-fantasy-pixel-remaster/equipment
   - https://www.soloplayguide.com/games/final-fantasy-pixel-remaster/items

---

## 5. GameFAQs Top-Guide TOC Parity Matrix

Cross-checked against Mullinsc6197's Pixel Remaster FAQ (`faqs/82566`), Dark_Vortex's comprehensive PSP reference (`faqs/51490`), GCGX PR datamine job/shop/equipment tables (`gcgx.games/ff1/re/{knight,ninja,monk,red,white,black,shop,magic,weapon,protector}`), and Final Fantasy Wiki PR mechanics references.

| Priority | Parity Target | Verified PR Ground Truth Implemented | Local Implementation |
|---|---|---|---|
| **P0** | **Structured Class Progression, Initial Stats & Promotion Changes** | Exact Lv.1 stats for all 6 starter jobs (Warrior 35/10/8/1/15/8, Thief 30/5/15/1/5/15, Monk 33/12/5/1/10/5, Red Mage 30/5/10/10/5/5, White Mage 33/5/5/15/8/5, Black Mage 25/3/5/20/2/10), explicit promotion gains, and Vancian MP caps (`4/4/4` Knight, `4/4/4/4` Ninja with Lv.42 promotion cutoff for Lv.50 maxing, `9/9/9/9/9/8/8/0` Red Wizard, `9`×8 White/Black Wizards). | `src/types/guide.ts`, `src/data/equipmentAndChests.ts`, `src/components/views/PartyAndJobsView.tsx` |
| **P0** | **Exact Per-Class Spell-Access Matrix** | Complete Base vs. Promoted-Only vs. Excluded partition of all 4 spells/tier: Knight White Lv.1–3 (excludes Dia/Diara/Heal), Ninja all 16 Black Lv.1–4, Red Mage vs. Red Wizard White/Black Lv.1–7 (adds 7 White + 4 Black; never Lv.8), White Mage Lv.6 Exit & Lv.7 Curaja/Diaja + Lv.8 Wizard-only, Black Mage Lv.5 Teleport & Lv.7 Break/Saber + Lv.8 Wizard-only. | `src/data/equipmentAndChests.ts` (`JOB_CLASSES[*].spellAccessMatrix`), `PartyAndJobsView.tsx` (`Per-Class Spell Access` tab), `scripts/audit-data.mjs` |
| **P0** | **12-Class Equipment Matrix** | Filterable 6-job-line (Base + Promoted-Only) matrix covering all 40 PR weapons and all 40 PR armor/shields/helms/gloves cross-validated against `ITEMS_ENCYCLOPEDIA`. | `src/data/equipmentAndChests.ts` (`equippableWeapons`/`equippableArmor`), `PartyAndJobsView.tsx` (`Equipment Matrix` tab), `scripts/audit-data.mjs` |
| **P0** | **Monk / Master Exact PR Unarmed & Per-Slot Armor-Drop Formulas** | `Monk ATK = floor((STA+1)×3/4) + floor(STR/2)`, `Master ATK = STA + floor(STR/2)`, Crit = Level%, 2× unarmed hits from Lv.10+, empty Helm/Gloves `floor(STA/8)`, empty Body `floor(STA×3/8)` Monk / `floor(STA/2)` Master, independent slot evaluation (Ribbon & Protect Ring CAN stay equipped), PR fixed Master M.Def growth, plus computed Lv.10/30/50/99 checkpoints. | `src/data/equipmentAndChests.ts` (`MONK_UNARMED_FORMULAS`), `PartyAndJobsView.tsx` (`Monk/Master Unarmed Formulas` tab) |
| **P0** | **Flame Sword Slayer Correction** | Corrected `item-weapon-flame-sword` to **Element: Fire; Slayer: Undead, Regenerative** (verified against GCGX PR weapon & species tables). | `src/data/itemsEncyclopedia.ts`, `scripts/audit-data.mjs` |
| **P1** | **Caravan Battle Tonics & Town Inn / Sanctuary Prices** | Added `shop-caravan` post-Bottled Faerie tonics (`Strength Tonic` 1,000, `Giant's Tonic` 1,500, `Protect Drink` 1,000, `Speed Drink` 1,000) and exact Inn / Sanctuary prices on all 9 shop cards (Cornelia 30/40, Pravoka 50/80, Elfheim 100/200, Melmond 100/None, Crescent Lake 200/400, Onrac 300/750, Gaia 500/750, Caravan None/None, Lufenia None/None). | `src/data/magicAndShops.ts`, `src/components/views/MagicAndShopsView.tsx`, `src/data/walkthrough.ts`, `scripts/audit-data.mjs` |
| **P1** | **Enriched 12 Battle-Usable Spell Gear Cards** | Displayed exact spell target, exact power/effect (+ INT scaling), and eligible equipper classes together alongside Battle → Item no-equip guidance for all 12 PR items. | `src/data/equipmentAndChests.ts`, `src/components/views/ChestsAndGearView.tsx`, `scripts/audit-data.mjs` |
| **P1** | **Chaos PR Random AI vs. Legacy GBA/PSP Cycles** | Added exact PR flat probabilities (Attack 40%, Blizzara 10%, Haste 6%, Firaga/Slowra/Thundaga/Blizzaga/Flare/Blaze/Tsunami/Cyclone 5% ea, Curaja 2%, Earthquake 2% — Earth KO blocked by Ribbon/NulAll/NulDeath, NOT Protect Ring) contrasted with legacy GBA/PSP deterministic magic & ability cycles. | `src/data/bestiary.ts`, `src/data/walkthrough.ts`, `src/components/ui/BossQuickCardPanel.tsx`, `src/data/achievementsAndEditions.ts`, `src/components/views/AchievementsView.tsx` |
| **P1** | **Warmech PR 3.85% Flee & Iron Golem 7%+6% Split** | Added Warmech PR `48.08% Attack / 48.08% Nuke / 3.85% Flee` AI table (vs. pre-PR 75%/25% no flee) and Iron Golem B4 `7% single + 6% double = 13%` split with MDef 143. | `src/data/bestiary.ts`, `src/data/walkthrough.ts`, `src/data/achievementsAndEditions.ts` |
| **P1** | **Legacy GBA/PSP 15-Puzzle Prize Table vs. PR** | Structured legacy timed prize table (`≤0:30` Megalixir, `0:30–1:00` Elixir/Remedy/Hermes' Shoes/Emergency Exit/Turbo Ether, `1:00–2:00` Spider's Silk/Fangs/Curtains/Cockatrice Claw + random basic completion prize; NES 100 Gil) while keeping PR no-timer / no-prize `Hidden Game` launch accuracy explicit. | `src/data/achievementsAndEditions.ts`, `src/data/walkthrough.ts`, `src/components/views/AchievementsView.tsx` |
| **P2** | **Consolidated PR Core Mechanics & Fixes Tab** | Dedicated 10-card reference covering INT spell & item scaling, fixed Temper/Saber/Focus/Focara, Fear morale no-op, boss Dispel immunity, randomized AI, Sleep turn-0 wake, flat 9-enemy cap & 1,000-value encounter table, Peninsula removal & universal item shops, Vancian promotion cutoff, and 2 collector drop caveats. | `src/data/equipmentAndChests.ts` (`PR_CORE_MECHANICS`), `PartyAndJobsView.tsx` (`PR Core Mechanics & Fixes` tab) |
