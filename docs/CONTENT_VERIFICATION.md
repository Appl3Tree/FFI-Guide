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
| **Mt. Gulg B4 Room 2 Gil Chest** | Jinsoku lists `1,750 Gil`; GCGX’s B4 list omits the chest. | **`1,760 Gil`** in Pixel Remaster at the first intersection on B4. The separate B2 chest also holds `1,760 Gil`. | [FF1 Pixel Walkthrough, B4 checklist](https://ff1pixelwalkthrough.com/chests/mount-gulg/) · [SoloPlayGuide, chest C-099](https://www.soloplayguide.com/games/final-fantasy-pixel-remaster/guide/12-mount-gulg) |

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

---

## 6. §1A Top 3–5 GameFAQs Walkthrough Parity Ledger

Per `FACT_CHECK_PROTOCOL.md §1A`, every single one of the **18 chronological stops** in `src/data/walkthrough.ts` was directly compared as a playable route (entry/setup, ordered room/floor directions, required actions/puzzle inputs, fixed encounter/trap warnings, chest-by-floor callouts, shops/services, exit/return path, and edition deltas) against the top GameFAQs walkthroughs listed on the [GameFAQs FF I Pixel Remaster Guides index](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs), corroborated with independent Pixel Remaster walkthroughs and datamines.

### 6.1 Sources Directly Inspected & Selection Basis

> **Pixel Remaster Native Coverage Note:** On the GameFAQs FF I Pixel Remaster guides index, only **1 full Pixel Remaster walkthrough** exists (`Mullinsc6197`). Accordingly, per §1A, all 5 top-listed/most-recommended cross-edition GameFAQs guides (+ 1 highest-rated mechanics reference) were directly inspected and cross-checked against **3 independent Pixel Remaster supplemental sources** (`Vorxu`, `PSNProfiles #16575`, and `GCGX` PR datamine/maps) plus Final Fantasy Wiki so zero legacy-only mechanics were imported into Pixel Remaster.

| # | Author | Guide & URL | Edition Covered | Selection Basis on GameFAQs Index |
|---|---|---|---|---|
| **1** | **Mullinsc6197** | [Final Fantasy Pixel Remaster Walkthrough](https://gamefaqs.gamespot.com/ps4/402324-final-fantasy-pixel-remaster/faqs/82566/introduction) (all 20 walkthrough chapters inspected) | PS4 Pixel Remaster (v1.1, 2026-05-31) | Only native PR full walkthrough on GameFAQs; PR chest tables/counts, room-by-room dungeon paths, and trophy routing. |
| **2** | **Dark_Vortex (Quan Jin)** | [Final Fantasy Anniversary Edition FAQ/Walkthrough](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs/51490) (canonical PSP listing) | PSP 20th Anniversary (v1.0, 2008) | Top *Most Recommended* PSP guide (584 KB); full room-by-room directions, bridge/lake transit, Soul of Chaos & Labyrinth of Time edition delta baseline. |
| **3** | **GhostOfLegault / DomZ Ninja** | [Final Fantasy Anniversary Edition FAQ/Walkthrough](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs/55625) (canonical PSP listing) | PSP 20th Anniversary (v1.0, 2013) | *Most Recommended* PSP guide (396 KB); independent cross-check of dungeon layouts, B2–B4 finale paths, and Soul of Chaos exclusion boundary. |
| **4** | **brian_sulpher** | [Final Fantasy Guide and Walkthrough](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs/25809) (canonical NES listing) | NES (v5.4, 2015) | #1 *Most Recommended* NES guide (280 KB); classic room layouts, NES Power Peninsula location, Hall of Giants spiked-tile baseline, and NES B4 side-approach chest-trap baseline. |
| **5** | **sephirosuy / Seph** | [Final Fantasy iPhone/iPod Touch FAQ/Walkthrough](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs/60049) (canonical iOS listing) | iOS Remake (v.SEP, 2010) | *FAQ of the Month Winner (May 2010)*; independent remake-era floor routing, touch 15-Puzzle input, and Labyrinth of Time secret-door delta confirmation. |
| **6** | **AstralEsper** | [Final Fantasy Game Mechanics Guide](https://gamefaqs.gamespot.com/pc/323458-final-fantasy-pixel-remaster/faqs/57009) (canonical NES listing) | NES Mechanics (v0.85, 2009) | *Highest Rated* In-Depth Mechanics Guide; legacy formation/spiked-square/party-order baseline (not used as a PR route). |
| **S1** | **Vorxu (Qasim)** | [FF1 Pixel Remaster Walkthrough (12 chapters w/ `X/249` screenshots)](https://vorxu.com/final-fantasy-1-pixel-remaster/walkthrough) | Pixel Remaster (2026) | Independent PR ground-truth verification of all 249 chest screenshots, PR Gil boosts, fixed chest guards, and exact overworld/dungeon routing. |
| **S2** | **PSNProfiles Team** | [FF1 Pixel Remaster Walkthrough (`guide/16575`)](https://psnprofiles.com/guide/16575-final-fantasy-pixel-remaster-walkthrough) | Pixel Remaster (2026) | Independent PR verification of chest positions, non-respawning finale guardians, and Flying Fortress `Exit` return behavior. |
| **S3** | **GCGX (Peche)** | [FF1 PR Charts, Dungeon Maps, `lvup.html`, `tips.html`, `15puzzle.html`, `worldmap.html`](https://gcgx.games/ff1/re/) | Pixel Remaster (2026) | Independent PR datamine & pixel floor maps (`marsh`, `sea_shrine01/02_2/05`, `caosep01/05/06/07`), PR fixed-encounter changes, and B5 encounter confirmation. |

### 6.2 Stop-by-Stop Playable Walkthrough Parity Ledger (All 18 Stops)

| Stop | Source Sections Compared | Playable Detail Previously Absent / Late / Imprecise | Upgrade Applied in `src/data/walkthrough.ts` | Status & Edition Conflict Resolution |
|---|---|---|---|---|
| **01 — Cornelia & Castle Cornelia** | Mullinsc6197 `starting-the-adventure`, GhostOfLegault `[0401]`, sephirosuy `sep03`, Vorxu `cornelia-and-chaos-shrine` | Missing internal town shop layout, exact Castle entry-guard audience path, and reminder to revisit Princess Sarah after Garland for the Lute. | Added exact town layout (SW Inn → Weapons/Armor → Magic → East Items/Sanctuary), exact Slot 1–4 hit distribution (50/25/12.5/12.5%), north castle entry-guard route to King, and post-Garland Sarah reminder. | **Verified** (PR 50 Gil Lv.1 magic & universal item shop noted vs. NES 100 Gil). |
| **02 — Chaos Shrine (First Visit)** | Mullinsc6197 `chaos-shrine-and-matoyas-cave`, GhostOfLegault `[0401]`, sephirosuy `sep03`, Vorxu `cornelia-and-chaos-shrine`, GCGX `chart01` | "Three unlocked western chests" lacked room-by-room order and overworld terrain cues. | Added NW forest/marsh/forest approach, exact room order (west → south SW room for Leather Cap; straight north to NW room for Potion + Tent; central hall for Garland), optional outdoor Tent recovery, and post-fight Sarah Lute pickup before crossing bridge. | **Verified** (100% spoiler-safe). |
| **03 — Matoya’s Cave & Pravoka Harbor** | Mullinsc6197 `chaos-shrine-and-matoyas-cave` + `pravoka`, Dark_Vortex `[5100]`, brian_sulpher `Walkthrough` + `Power Peninsula`, sephirosuy `sep03` + `sep04`, Vorxu `pravoka-and-matoyas-cave`, GCGX `tips` + `15puzzle` + `lvup`, FF Wiki `Broom` + `Peninsula_of_Power` | Broad overworld directions only; missing Matoya Broom reversed map-clue, exact Pravoka NW Pirate path, touch vs. gamepad 15-Puzzle inputs, and exact legacy scope/location of removed Peninsula of Power. | Added coast/river/peninsula route to Matoya, left-wall 3-chest callout, Broom full-map shortcut clue (revealing unvisited gray-dot locations), forest/desert/coast route to Pravoka, NW park Bikke approach, multi-platform 15-Puzzle input (Confirm+Cancel×55 or touch hold+55 taps), Bigeyes sea warning, and fenced NES/PS1/GBA/PSP Peninsula of Power & legacy 15-Puzzle prize notes. | **Verified** — Conflicts resolved: (1) Broom reversed string varies by platform (`Eno`/`Owt Ldna Lecnac` PS/PC, `Lzdna Lecnac` Switch, `TCELES B HSUP` NES), so worded platform-neutrally. (2) Peninsula of Power existed across NES/PS1/GBA/PSP before PR removal (`FF Wiki` + `GCGX lvup.html`). |
| **04 — Elfheim, Elven Castle & Western Keep** | Mullinsc6197 `elfland`, Dark_Vortex `[5200]`, GhostOfLegault `[0402]`, Vorxu `elfheim-and-marsh-cave`, GCGX `tips` | Missing Elven Castle Prince-room movement, Elfheim Lv.3/Lv.4 shop placement + Link headstone Easter egg, and mountain-pass route to Western Keep + throne-room entry. | Added Elfheim dock → Castle straight-north-then-west-north-door Prince route, central Lv.3 / east Lv.4 shop layout + graveyard Easter egg, due-west mountain pass → western wall → NW valley opening → north Western Keep route, and left/north throne-room entry. | **Verified**. |
| **05 — Marsh Cave (Crown Expedition)** | Mullinsc6197 `marsh-cave`, sephirosuy `sep03`, Vorxu `elfheim-and-marsh-cave`, GCGX `marsh` + `chart01` | Earlier text listed B2 North Broadsword (actually in B2 South!) and omitted exact B2 North/South room order and B3 4×4 grid room-by-room chest order. | Fixed Broadsword placement to B2 South; added full B1→B2 North (NE Dagger, W 1,180G, S Potion + 1,120G), B1→B2 South (W/S Potion, E Broadsword, E Potion, E-door chain to B3), and B3 Rows 1–3 room-by-room order with pre-Room-10 Piscodemon heal warning and Row 4 Mystic Key distinction. | **Verified** — Error fixed (`Broadsword` moved from B2 North to B2 South per Mullinsc6197, Vorxu, GCGX `marsh02_2.png`). |
| **06 — Western Keep (Astos), Matoya’s Cave & Elven Castle** | Mullinsc6197 `the-western-keep-and-a-treasure-hunt`, Dark_Vortex `[5200]`, sephirosuy `sep03`, Vorxu `elfheim-and-marsh-cave` | Lacked exact sea transit under Cornelia’s rebuilt bridge into the northern lake and Elven Castle Prince-room return path. | Added pre-Astos save/heal warning, exact sailing route under Cornelia Bridge → north lake dock → Matoya’s Cave, and return straight-north-then-west-north-door path to the Elf Prince’s Healer for the Mystic Key. | **Verified**. |
| **07 — Mystic Key World Sweep & Mount Duergar** | Mullinsc6197 `the-western-keep-and-a-treasure-hunt`, Dark_Vortex `[5200]`, GhostOfLegault `[0402]`, sephirosuy `sep03`, Vorxu `elfheim-and-marsh-cave`, GCGX `chart01` | Listed totals/rewards without local room routes for any of the 6 treasuries or Nerrick’s tunnel location. | Added step-by-step in-room paths for Elven Castle (outside east wall to NE vault), Western Keep (around throne room south to SW vault + #034/#035 ambush warning), Marsh Cave B3 Row 4 (left-to-right skipping empty Room 15; Anaconda/Piscodemon guards), Cornelia Castle (outer east gray path → rear → blue inner path to paired vaults), Chaos Shrine (SE Rune Blade, NE Werebuster/Gold Needle), and Mt. Duergar (2 free north chests, Smyth smithy landmark, west corridor south to 8-chest vault, east to green-capped Nerrick). | **Verified** (exact 50/249 cumulative chests). |
| **08 — Melmond & Cavern of Earth (B1–B3)** | Mullinsc6197 `cavern-of-earth`, Dark_Vortex `[5300]`, GhostOfLegault `[0402]`, brian_sulpher `Earth Cave`, sephirosuy `sep03`, Vorxu `melmond-and-the-cavern-of-earth`, PSNProfiles `16575`, GCGX `chart02` + `lvup`, FF Wiki `Cavern_of_Earth` | Compressed "Clear B1/B2/B3"; omitted exact B1/B2/B3 paths, Earth Elemental guarded chest calls, promoted-only `Teleport` restriction, and PR vs. legacy Hall of Giants delta. | Added Melmond approach, Wizard-only note on `Teleport`, Devil’s Tail isthmus route, full ordered B1 (north 1,975G; SE Antidote/795G; SW 880G/Potion; east stairs), B2 (NE Coral Sword/Tent/330G; SW 5,000G/Leather Shield/575G; SE/E stairs), and B3 (Sleeping Bag → Gold Needle → 3,400G → skip empty room → 1,020G → pre-Vampire heal warning → Star Ruby) paths plus fenced `editionNote`. | **Verified — Major Edition Conflict Resolved:** Legacy NES/GBA/PSP forced Hill Gigas battles on every tile step in B1’s western Hall of Giants; PR (`FF Wiki`, `GCGX lvup.html`, Steam PR verification) replaced those invisible spiked tiles with visible roving enemies respawning only on floor re-entry. Correctly fenced instead of importing legacy rule into PR. |
| **09 — Giant’s Cave, Sage’s Cave & Cavern of Earth (B4–B5)** | Mullinsc6197 `cavern-of-earth`, Dark_Vortex `[5300]`, brian_sulpher `Earth Cave`, sephirosuy `sep03`, Vorxu `melmond-and-the-cavern-of-earth`, PSNProfiles `16575`, GCGX `chart02` + `lvup` | Missing Giant’s Cave/Sage’s Cave local routes, B3 east door to Earth Rod stone slab, B4 two-branch chest route, B5 boss approach, and NES vs. PR chest-trap delta. | Added Giant’s Cave south 4-chest vault + NW exit stairs, Sage’s Cave second-room Sadda route, B3 Vampire chamber **east (right) door** to stone slab, B4 north 5-chest vault (4 guarded) → west/SW 3-chest vault (all 3 guarded) → leftmost/north path to NW stairs, B5 north-west-south Lich approach + exit warp, and fenced NES side-approach `editionNote`. | **Verified — Two Conflicts Resolved:** (1) B3 Earth Rod door confirmed **east (right)** of Vampire room across Vorxu, Dark_Vortex, and sephirosuy (Mullinsc6197 wrote "left"). (2) NES side-approach chest-trap bypass does NOT apply in PR where fixed encounters trigger on chest open (`GCGX lvup.html` + `chart02`). |
| **10 — Crescent Lake & Mount Gulg** | Mullinsc6197 `crescent-lake` + `mount-gulg`, Dark_Vortex `[5400]`, sephirosuy `sep03`, Vorxu `crescent-lake-and-mount-gulg`, PSNProfiles `16575`, GCGX `chart02` | Missing exact Canoe river-fork route to Mount Gulg, Wizard-only note on `Exit`, B2 18-chest vault order, B3–B4–B3 transit loop, B4 6-room chest order, and B5 Flame Mail + 3 Potions order. | Added bottom-right sage Canoe cue, Wizard-only `Exit` note, exact river-fork Canoe route (W → N → NE/right ignoring NW dead-end → immediate W/left → W to land SW of Gulg), B1 NW stairs, B2 second-door 18-chest route, B3→B4→B3→B4 transit, B4 Rooms 1–6 order (incl. Flame Shield + Ice Brand equip cue), and B5 west Flame Mail → NE/E/SE Potions → SW Marilith + altar exit. | **Verified** — Minor 10-Gil conflict on B4 Room 2 (`1,760 Gil` in Mullinsc6197/PSNProfiles/sephirosuy vs. `1,750 Gil` in Vorxu caption) intentionally avoided by calling it "single Gil chest" per §3. |
| **11 — Cavern of Ice & Raising the Airship** | Mullinsc6197 `cavern-of-ice`, sephirosuy `sep03`, Vorxu `cavern-of-ice-and-the-airship`, GCGX `chart02` | Missing Canoe river approach, B1→B2→B3→B2 transit, exact B2 cracked-room Clothes-then-Flame-Sword order + PR Dark Wizard chest guard, B3 spike/6-chest route, B1 upper 5-chest + crack drop, exact B2→B3→B1 NE exit walkout, and impossible pre-Lufenia `Flare` reference in Evil Eye tactics. | Added bay/4-way-split Canoe route, B1–B3–B2 transit, B2 Clothes (Dark Wizard guard) → Flame Sword → intentional crack drop, B3 door undead → W spikes (Ice Armor/Mythril Gloves) → SE spikes/S/W 6-chest Gil vault → E stairs to B1, B1 Ether → 10,000G → long room (9,500G/Sleeping Bag/Ice Shield) → pre-Evil Eye heal + crack drop → Levistone, exact walkout (B2 crack → B3 → B1 NE stairs) + Ryukahn Desert canoe route; removed premature `Flare` from Evil Eye boss card. | **Verified** — PR B3 chest confirmed `1,180 Gil` (vs. legacy `180 Gil`); Wizard-only `Exit` caveat clarified. |
| **12 — Citadel of Trials & Cardia Islands Sanctuary** | Mullinsc6197 `citadel-of-trials` + `dragon-caves`, Vorxu `citadel-of-trials-and-dragon-caves`, PSNProfiles `16575`, GCGX `chart03` + `map.png` | 2F teleporter sequence existed, but 3F chest hall order and Cardia cave-by-cave chest routes were compressed, and prior text misdirected players "northwest" to Cardia Islands. | Fixed compass direction to **southwest** of Citadel of Trials (`map.png`, `Mullinsc6197`, `PSNProfiles`, `GCGX`); added northern grass landing + SW desert approach, full 3F route (N Healing Staff → W hall Ruby Armlet/Ice Brand/Steel Gloves → S hall Gauntlets [Clay Golem]/Cottage/1,455G/7,340G → E Rat’s Tail → swap to Flame Sword before 2× Dragon Zombie → exit throne), full Cardia cave-by-cave sweep (East Forest 7, Marsh 3, West 3, Northern eastern cave for promotion), and immediate post-promotion spell sweep incl. `Teleport`/`Exit`. | **Verified — Compass Bug Fixed** (Cardia Islands are **SW** of Citadel, not NW; 100% spoiler-safe: "Dragon King" retained outside `spoilerTitle`). |
| **13 — Gaia, Desert Caravan, Onrac & Waterfall Cavern** | Mullinsc6197 `waterfall-cavern-and-the-fairy`, Dark_Vortex `[5700]`, Vorxu `gaia-onrac-and-the-waterfall-cavern`, PSNProfiles `16575`, GCGX `chart03` | Summarized Waterfall as "walk to back vault" and lacked exact Caravan landing/desert-patch location and Gaia town path to the northeast spring. | Added exact Caravan grass landing (S/SE desert edge between two forests → north to small desert patch beside northern forest), Gaia spring walk (west past Item Shop → N/E past big house → S/E/N to NE spring), and exact Waterfall Cavern maze (`N, W, N, W, N, NW`, then south to vault) + fixed guard warning + post-loot Warp Cube robot talk. | **Verified** — PR Waterfall Gil confirmed `6,400 Gil` across Vorxu, GCGX, and `CHEST_LOCATIONS` (Mullinsc6197 typo’d `6,450 Gil`). |
| **14 — Sunken Shrine (Water Crystal)** | Mullinsc6197 `sunken-shrine-and-the-elves`, Dark_Vortex `[5700]`, Vorxu `sunken-shrine`, GCGX `sea_shrine` (`sea_shrine01/02_2/05.png`) | Lacked room-by-room 3F–5F, lower 2F–4F–3F loop, 2F main 10-chest route, 1F boss corridor path, 5F zero-encounter confirmation, and 5F edge-wrap Rosetta Stone access. | Added Onrac SE footbridge dock, full 3F/4F 5-chest order, 5F encounter-free 13-chest sweep including **top-left west map-edge wrap** to the far-NE Rosetta Stone vault, Exit-and-re-dive option, NW 3F → 2F/3F/4F/3F 2-chest loop, 2F main 10-chest route (SE → SW Giant’s Gloves → W Light Axe → NE Ribbon #2 → NW stairs), and pixel-map-verified (`sea_shrine01.png`) 1F mid-height west bridge into the dark western chamber → NW weave → north exit to Kraken. | **Verified** — Corrected scout ledger’s "far NW" slip (`sea_shrine05.png` confirms far-NE room via top-left west edge wrap) and verified 1F east-side bridge entry (`sea_shrine01.png`). |
| **15 — Melmond (Dr. Unne), Lufenia & Yahnikurm Desert** | Mullinsc6197 `sunken-shrine-and-the-elves`, Vorxu `lufenia`, GCGX `chart03` + `tyrannosaurus` + `map.png` | Lacked exact Lufenia landing/peninsula approach, NE fence/tree opening to hidden Lv.8 magic shops, no-Inn/no-Sanctuary note, and Yahnikurm Desert landing strip. | Added NE Melmond graveyard Dr. Unne route, north-of-Lufenia grass landing (east of desert, south of Gaia) → E/S forest peninsula approach, NE tree/fence gap for hidden Full-Life/Flare shops, SE Chime NPC location, and south/west desert grass landing for #083 Allosaurus & #103 Tyrannosaur (9% PR vs. 1/64 NES). | **Verified**. |
| **16 — Mirage Tower & Flying Fortress** | Mullinsc6197 `mirage-tower` + `flying-fortress`, Dark_Vortex `[5800]`, GhostOfLegault `[0405]`, sephirosuy `sep03`, Vorxu `mirage-tower-and-flying-fortress`, PSNProfiles `16575`, GCGX `chart03`, FF Wiki `Flying_Fortress` | Summarized Mirage 1F–2F and Fortress 1F–3F by totals only without exact door/column/wall-gap/compass routes or PR exit/return caveats. | Added Mirage 1F door/column order (Tent → 5-chest center → E Healing Helm/1,300G → W door to 2F), Mirage 2F outer ring → inner wall gap → 10-chest vault → lower-right exit to 3F, Mirage 3F Blue Dragon + pre-warp `Exit` tip, Fortress 1F S/E/W/N hub order, 2F 6-room clockwise compass order (SW Adamantite), 3F observation window + N/E/W vault order + south portal, 4F 2-left/2-south (or 2-up/2-left) maze solution, 5F Warmech hunt & Tiamat + altar exit, and PR vs. PSP/NES `editionNote`. | **Verified — Conflicts Resolved:** (1) PR Fortress 1F chest confirmed `1,180 Gil` (Vorxu/GCGX/Mullinsc6197 vs. legacy `180 Gil`), Mirage 2F confirmed `7,600 Gil` + `7,900 Gil` (Mullinsc6197 listed `7,900` twice). (2) PSP Warp Cube 1F return-pad behavior fenced to `editionNote` rather than asserting unverified PR item-menu descent. |
| **17 — Mount Duergar (Excalibur) & Final Preparation** | Mullinsc6197 `flying-fortress`, GhostOfLegault `[0406]`, sephirosuy `sep03` + `sep04`, Vorxu `mirage-tower-and-flying-fortress`, PSNProfiles `16575` | Missing exact Mt. Duergar smithy room route, single-target `NulAll` vs. party-wide `NulDeath` distinction, and actionable inline GBA/PSP/iOS bonus-dungeon exclusion note. | Added Mt. Duergar entrance → north → west (left) adjacent smithy room for Smyth/Excalibur, clarified 3 Ribbons + `NulAll`/`NulDeath` Earth-KO defense, custom-sorting Battle → Item gear, Gaia/Onrac restock warning, and explicit inline `editionNote` fencing GBA/PSP/iOS Soul of Chaos & Labyrinth of Time as absent in PR. | **Verified**. |
| **18 — Chaos Shrine Finale & Final Confrontation** | Mullinsc6197 `return-to-chaos-shrine`, Dark_Vortex `[5900]`, GhostOfLegault `[0406]`, sephirosuy `sep03`, Vorxu `chaos-shrine`, PSNProfiles `16575`, GCGX `chart04` (`caosep01/05/06/07.png`) | Largest prior navigation gap: lacked exact 1F–3F–2F–1F–B1 stairs, B2 twin-door pre-boss treasure sweep, B3 pillar/three-tablet chain, B4 square-loop Masamune detour vs. NE boss route, and PR vs. PSP B5/Megalixir/Labyrinth deltas. | Added pixel-map-verified (`caosep01/05/06/07.png`) 1F SE stairs → 2F E stairs → 3F S/E/N pillars (Death Eye + 2 chests + Lute tablet) → 2F W/NW stairs → 1F top-hallway W to NW stairs → B1 outer N/E/S to SE orb; B2 N-door loop to red orb (skip!) → twin south doors (W Protect Ring → SW corridor Sasuke’s Blade; E Protect Cloak → E hall Elixir) → red orb; B3 upper-left room → 4-pillar hall → side C-shaped wing → central three-tablet room → south doors down pillared hall → bottom pillars E to SE blue orb; B4 NW→SW→SE loop + SE zigzag for Masamune (249/249) → backtrack to NW→NE loop boss; B5 south-door entry; fenced PR vs. NES/GBA/PSP/iOS `editionNote`. | **Verified — Major Edition Conflicts Resolved:** (1) B2 far-east chest is **Elixir** in PR (not GBA/PSP **Megalixir**). (2) PR **B5 retains random encounters** (`GCGX chart04`, correcting PSP `Dark_Vortex` "no enemies"). (3) Defeated finale guardians stay cleared on `Exit` in PR (`PSNProfiles`). (4) PSP/iOS Labyrinth of Time door fenced as absent in PR. (5) 100% spoiler-safe wording preserved. |

### 6.3 Remaining Evidence Gaps / Edition Boundaries Explicitly Logged

- **GBA/PSP/iOS Exclusive Dungeons (Out of Scope for PR Walkthrough):** Soul of Chaos (Earthgift Shrine, Hellfire Chasm, Lifespring Grotto, Whisperwind Cove) and PSP/iOS Labyrinth of Time (Chronodia) are intentionally **not** routed in the Pixel Remaster walkthrough; they are fenced in Steps 17–18 `editionNote` and summarized in `src/data/achievementsAndEditions.ts` (`EDITION_DELTAS`). Parity is claimed for the **Pixel Remaster main walkthrough (Steps 01–18)** only, not for GBA/PSP/iOS bonus dungeons.
- **Browser Spot-Check Pending Parent Verification:** Per Phase 3 Batch 1 parallel rules, full build/typecheck/lint/test/audit runs and browser spot-check evidence for changed walkthrough steps are executed by the parent integration owner after slice completion.

---

## Video Frame Verification Log (2026-12-31)

| Item | Verdict | On-Screen Observation | YouTube Source & Timestamp | Edition |
| --- | --- | --- | --- | --- |
| **Matoya’s Broom Secret World-Map Shortcut** | `FRAME_VERIFIED` (PC launch broom text) / Written multi-source (patched console/mobile bindings) | Early PC Pixel Remaster video directly shows `"Eno Ldna Lecnac. Swish-swish-aroo!"` (`"Cancel and L One"` launch typo) + `"Front-words, back-wards, any way you see!"`. Independent written reports (Steam discussions, GameFAQs PS4/Android Q&A, Dengeki Online, `wikiwiki.jp/ffdic`) confirm patched builds print `"Owt Ldna Lecnac"` (`Cancel + L2/LT/ZL`) and mobile prints `"Pam Dloh Dna Sserp"` (press and hold minimap), with controller input **Cancel + L2/LT/ZL** opening the unmarked-dot full map. | Video: `https://www.youtube.com/watch?v=MsWR_UXrNbA&t=196s` (`3:16`) & `t=228s` (`3:48`); Written: Steam App 1173770, GameFAQs `#80417431` / `#626178`, Dengeki Online, `wikiwiki.jp/ffdic` | Pixel Remaster (PC video; Console/Mobile written) |
| **#118 Warmech Bestiary & `Nuke` Attack** | `FRAME_VERIFIED` | Pixel Remaster Bestiary `#118 Warmech` displays `HP 2000`, `Attack 128`, `Defense 80`, `Accuracy 200`, `Agility 48`, `Intellect 50`, `Evasion 96`, `Magic Defense 200`, `Gil 32000`, `EXP 32000`, `Items: None`, `Type: Regenerative`, `Weakness: None`, and full resistance list; live battle cast banner reads **`Nuke`** (orange party-wide blast). | `https://www.youtube.com/watch?v=F68pudVeoPk&t=16s` (`0:16`), `t=26s` (`0:26`), `t=82s` (`1:22`) | Pixel Remaster (PS4/PS5) |

---

## Unknown / Unverified Data

Every verified stat, chest count, shop price, spell effect, drop rate, and boss AI roll in `src/data/*` is backed by ≥2 independent Pixel Remaster sources (with Matoya’s Broom shortcut and `#118 Warmech` Bestiary/`Nuke` corroborated directly via Pixel Remaster gameplay video frames). Remaining scope boundaries:

- **GBA/PSP/iOS Legacy Bonus Dungeons (Fenced Dedicated Guide — Out of PR 296 Scope):** Soul of Chaos (Earthgift Shrine, Hellfire Chasm, Lifespring Grotto, Whisperwind Cove) and PSP / delisted iOS / WP / JP 3DS Labyrinth of Time (Chronodia) remain strictly excluded from Pixel Remaster Steps 1–18 and the 296 True 100% progress IDs, and are now covered in full inside the dedicated, lazy-loaded `GBA / PSP Bonus` section (`src/data/legacyBonusDungeons.ts` + `src/components/views/LegacyBonusView.tsx`).
- **Keyboard-Only Custom Bindings for Matoya’s Secret Map:** Controller (`Cancel + L2/LT/ZL`) and mobile (`press and hold minimap`) inputs are verified; custom keyboard bindings follow whichever keys the player maps to Cancel + L2/Left Trigger.

---

## T3-01 GameFAQs Deepening Pass — Fenced Legacy Edition Bonus Dungeons (GBA Soul of Chaos & PSP Labyrinth of Time)

- **Live GameFAQs Index Counts Recorded:**
  - GBA *Final Fantasy I & II: Dawn of Souls* (`https://gamefaqs.gamespot.com/gba/920240-final-fantasy-i-and-ii-dawn-of-souls/faqs`): **337** total guides listed (including GBA-specific and merged FF1/FF2 guides).
  - PSP *Final Fantasy: 20th Anniversary Edition* (`https://gamefaqs.gamespot.com/psp/937909-final-fantasy/faqs`): **212** total guides listed.
- **Primary Authoritative Sources Cross-Checked (≥2 Independent Sources per Claim):**
  - `Terence` — *Soul of Chaos Guide* (`#33854`, v1.0, `https://gamefaqs.gamespot.com/psp/937909-final-fantasy/faqs/33854`) & *Equipment FAQ* (`#33707`)
  - `transience` — *Soul of Chaos Boss FAQ* (`#33809`, v1.0, `https://gamefaqs.gamespot.com/psp/937909-final-fantasy/faqs/33809`)
  - `Necrolesian` — *Labyrinth of Time Guide* (`#61397`, v1.1, `https://gamefaqs.gamespot.com/psp/937909-final-fantasy/faqs/61397`)
  - `KaonNemesis` — *Labyrinth of Time Guide* (`#49563`), `KurasuSoratobu` — *Bestiary FAQ* (`#46981`), `Flamefury` 2025 PSP ROM floor-routing table research (`#81076002`), Final Fantasy Wiki (`Soul of Chaos`, `Labyrinth of Time`, `Chronodia` `#196`–`#203`, `Final Fantasy version differences`), StrategyWiki (`Soul of Chaos` / `Hellfire Chasm`), and Japanese reference guides (`cour89.com`, `gameclue.jp`, `ffmaster.jp`, `opatil.com`).
- **Key Multi-Source Corrections & Edition Discrepancies Resolved:**
  - **2012 Delisted Android Port Correction:** Cross-verified via FF Wiki and `cour89.com` that the delisted 2012 Android port omitted **both** *Soul of Chaos* and *Labyrinth of Time* (unlike PSP, delisted iOS, Windows Phone, and JP 3DS).
  - **StrategyWiki Stub Error Rejected:** Confirmed across `Necrolesian` (#61397), `KaonNemesis` (#49563), FF Wiki, and `cour89.com` that `Exit`, `Teleport`, and `Emergency Exit` are **disabled** inside *Labyrinth of Time*.
  - **Item vs. Recovery/Attack Item Sacrifice Distinction:** Verified that sacrificing the full `Item` command (or having `Item` locked by Chronodia's `Seal`) disables the entire Battle `Item` menu including spell-casting gear; only `Magic`, `Recovery items`, or `Attack items` leaves spell-casting gear usable.
  - **Complete Verified Coverage (`src/data/legacyBonusDungeons.ts`):** All **4** *Soul of Chaos* shrines (`5 + 10 + 20 + 40 = 75` floors), all **16** guest bosses (`#129`–`#145`, including 2-form Scarmiglione), all **4** one-time boss-floor chests (`Megalixir`, `4th Ribbon`, `Hero's Shield`, `Ultima Weapon`), the **Angel's Ring** B33 Chest 10 unobtainable floor-table bug, all **14** *Labyrinth of Time* Light of Time sacrifices, all **30** puzzle rooms across **6** floor types (including all **13** one-time chests in `#4`/`#16`/`#17`/`#24`, `#11 Trial by Fire` unsolvable starting board, `#25 Slay or Be Slain` flee trap, and `#26 Labyrinth of Trials` active encounters), all **8** *Chronodia* variants (`#196`–`#203`, both shortest `Flamefury` and classic routes, with transparent `#199/#201` Japanese-site drop-swap and `Master Shield` resistance caveats), and **40** standout exclusive gear entries.
  - **Pixel Remaster Save & Progress Isolation:** `getPlaystyleIds('100%') === 296`, `ALL_PROGRESS_IDS === 312`, `storage.ts`, `syncEngine.ts`, and `firestore.rules` remain 100% untouched; optional local-only bonus boss checks live exclusively in `ff1-guide-legacy-bonus-v1`.
