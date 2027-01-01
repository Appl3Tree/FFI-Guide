import type {
  ChronodiaVariant,
  LabyrinthChallenge,
  LabyrinthFloorGroup,
  LegacyEditionMatrixRow,
  LegacyExclusiveGear,
  LegacyRuleNote,
  SoulOfChaosDungeon,
} from '../types/guide';

export const LEGACY_EDITION_MATRIX: readonly LegacyEditionMatrixRow[] = [
  {
    edition: 'GBA — Dawn of Souls (2004)',
    soulOfChaos: true,
    labyrinthOfTime: false,
    note: 'Introduced all four Soul of Chaos dungeons (75 floors and 16 guest bosses from Final Fantasy III–VI). Does not include the Labyrinth of Time.',
  },
  {
    edition: 'PSP — 20th Anniversary Edition (2007)',
    soulOfChaos: true,
    labyrinthOfTime: true,
    note: 'Includes all four Soul of Chaos dungeons (with remixed guest boss music and the Defend command) plus the Labyrinth of Time (30 trial rooms and 8 Chronodia forms).',
  },
  {
    edition: 'Delisted Old iOS / Windows Phone / Japan-Only 3DS (2010–2015)',
    soulOfChaos: true,
    labyrinthOfTime: true,
    note: 'Ports of the PSP 20th Anniversary Edition containing both Soul of Chaos and the Labyrinth of Time. Old iOS and Windows Phone releases were delisted in 2021; the 3DS eShop release was Japan-only.',
  },
  {
    edition: 'Delisted 2012 Android Port (2012–2021)',
    soulOfChaos: false,
    labyrinthOfTime: false,
    note: 'Frequently confused with the old iOS version, but the delisted 2012 Android port removed both Soul of Chaos and the Labyrinth of Time.',
  },
  {
    edition: 'Final Fantasy Pixel Remaster (2021–present)',
    soulOfChaos: false,
    labyrinthOfTime: false,
    note: 'Current release on PC, Mobile, PS4, Switch, Xbox, and Apple Arcade. Focuses on the core NES adventure and omits both bonus dungeons.',
  },
  {
    edition: 'NES / MSX2 / WonderSwan Color / PS1 Origins (1987–2003)',
    soulOfChaos: false,
    labyrinthOfTime: false,
    note: 'Earlier releases that predate the GBA and PSP bonus dungeons.',
  },
];

export const SOUL_OF_CHAOS_RULES: readonly LegacyRuleNote[] = [
  {
    id: 'soc-rule-no-escape',
    title: 'No Backtracking or Escape Magic',
    detail:
      'Once you step past the entrance floor, you cannot walk back up, and Exit, Teleport, and Emergency Exit are disabled. Stock up on Hi-Potions, X-Potions, Phoenix Downs, Remedies, and spell-casting gear before entering.',
  },
  {
    id: 'soc-rule-no-gameover',
    title: 'No Game Over on Defeat',
    detail:
      'Losing a battle inside any Soul of Chaos dungeon never triggers a Game Over. Your party wakes up outside the entrance with 1 HP each, keeping every point of EXP, Gil, and treasure earned on that run.',
  },
  {
    id: 'soc-rule-preset-floors',
    title: '128 Preset Floor Configurations',
    detail:
      'Each dungeon picks from 128 preset orders of pre-built maps when you enter. Because the deepest chest slots only open when a high-chest map lands on that floor, chasing specific rare-floor gear may take several re-entries.',
  },
  {
    id: 'soc-rule-chest-respawns',
    title: 'Respawning Floor Chests vs. 4 One-Time Boss Chests',
    detail:
      'Random-floor chests refill on every new visit, letting you farm stat-plus items, Apples, Elixirs, and random-floor gear freely. Only the four chests sitting behind final bosses are one-time pickups: Megalixir (Earthgift Shrine B5), the 4th Ribbon (Hellfire Chasm B10), Hero\'s Shield (Lifespring Grotto B20), and Ultima Weapon (Whisperwind Cove B40).',
  },
  {
    id: 'soc-rule-repeatable-bosses',
    title: 'Repeatable Bosses & Repeat-Drop Caveat',
    detail:
      'All 16 guest bosses respawn on re-entry, award 0 EXP and 0 Gil, and have a 100% guaranteed drop on your first victory. Player reports conflict on whether repeat wins against the same Soul of Chaos boss drop its unique equipment a second time, so do not count on farming duplicate boss drops.',
  },
  {
    id: 'soc-rule-gba-vs-psp',
    title: 'GBA vs. PSP Edition Differences',
    detail:
      'Floor counts, boss HP, stats, weaknesses, drops, and chest tables match across GBA Dawn of Souls and PSP 20th Anniversary Edition. PSP adds remixed guest boss music (including Clash on the Big Bridge for Gilgamesh), the Defend command, and a fixed Intelligence of 45 on Fang items. Maximillian is not a Soul of Chaos item — it belongs exclusively to the Labyrinth of Time.',
  },
  {
    id: 'soc-rule-angels-ring-bug',
    title: "Unobtainable Item Bug: Angel's Ring",
    detail:
      "Angel's Ring sits in Whisperwind Cove B33 Chest 10, which requires the 10-chest Undead Castle map on B33. Because none of the 128 preset floor configurations ever place Undead Castle on B18 or B33, Angel's Ring is legitimately unobtainable in both GBA and PSP versions.",
  },
];

export const SOUL_OF_CHAOS_DUNGEONS: readonly SoulOfChaosDungeon[] = [
  {
    id: 'soc-earthgift-shrine',
    name: 'Earthgift Shrine',
    element: 'earth',
    cameoLabel: 'Final Fantasy III Dark Crystal Guardians',
    floors: 5,
    overworldLocation:
      'Mountain cave northwest of Cornelia, halfway between Castle Cornelia and the Chaos Shrine (reachable on foot).',
    unlockTrigger: 'Defeat Lich (Fiend of Earth) in the Cavern of Earth.',
    perRunBossRule:
      '1 boss per run on B5 (4 chambers; beating one locks the way back and opens the exit portal). Minimum 4 runs to fight all four bosses; unlimited re-entry.',
    minRunsForAllBosses: 4,
    oneTimeBossChest: 'Megalixir (behind Ahriman on B5)',
    standoutTreasures: [
      'Kenpogi (B2 Chest 4 — Body Armor, Defense 28, +3 Strength; Monk / Master)',
      'Black Cowl (B3 Chest 4 — Helm, Defense 8, +3 Strength/Agility/Stamina, +10 Evasion, resists Sleep; Thief / Ninja)',
      'Elven Cloak (B4 Chest 4 — Shield slot, Defense 9, +1 Agility, +1 Intelligence; all jobs except Monk / Master)',
      'Silver Apple (B4 Chest 3), Red/White/Vampire Fangs, and Blue/White Curtains',
      'Megalixir (B5 one-time chest behind Ahriman)',
    ],
    specialFloors: [
      {
        name: 'Ur Cave 1 & 2',
        chests: '2–3 chests',
        summary:
          'Compact caverns styled after Final Fantasy III\'s Altar Cave with straightforward routes to the stairs.',
      },
      {
        name: 'Dark Forest',
        chests: '4 chests',
        summary:
          'Forest maze patrolled by zombie soldiers that trigger fixed battles in tight corridors. Follow an anticlockwise spiral toward the center exit.',
      },
      {
        name: 'Endless Desert',
        chests: '4 chests',
        summary:
          'Looping desert where triangles of three palm trees point toward the oasis exit. Stay healed in case the rare 1-in-64 Abyss Worm appears.',
      },
    ],
    bosses: [
      {
        id: 'soc-boss-cerberus',
        bestiaryNo: '130',
        name: 'Cerberus',
        cameoGame: 'FF III',
        floorAndRule: 'B5 — Pick 1 of 4 chambers per run',
        hp: '4,000',
        statsSummary: 'Attack 40 / Defense 50 / Magic Defense 60 / Evasion 50',
        weaknesses: 'None',
        resistances:
          'All 14 elements and statuses (Quake, Fire, Lightning, Ice, Time, Stone, Paralysis, Poison, Darkness, Sleep, Silence, Confusion, Mind, Death)',
        signatureMoves: 'Thunderbolt (~300 party-wide Lightning damage) and physical attacks.',
        strategy:
          'Cast NulShock on Turn 1 to cut Thunderbolt down to size, then stack Haste and Temper on your lead attacker while keeping the party topped off with Healara.',
        guaranteedDrop:
          'Kotetsu (Katana — Attack 22, Accuracy 20; Warrior / Knight / Thief / Ninja / Red Mage / Red Wizard)',
      },
      {
        id: 'soc-boss-two-headed-dragon',
        bestiaryNo: '132',
        name: 'Two-Headed Dragon',
        cameoGame: 'FF III',
        floorAndRule: 'B5 — Pick 1 of 4 chambers per run',
        hp: '4,500',
        statsSummary: 'Attack 60 / Defense 50 / Magic Defense 50 / Evasion 30 (Dragon)',
        weaknesses: 'None',
        resistances: 'All 14 elements and statuses',
        signatureMoves:
          'Pure heavy physical strikes (~500 damage, enough to fell under-leveled characters in one blow).',
        strategy:
          'Vulnerable to Slowra, which slashes its hit count and damage. Layer Blink and Invisira on top, then finish quickly with Haste and Temper.',
        guaranteedDrop: "Bard's Tunic (Body Armor — Defense 20, resists Silence; all jobs)",
      },
      {
        id: 'soc-boss-echidna',
        bestiaryNo: '129',
        name: 'Echidna',
        cameoGame: 'FF III',
        floorAndRule: 'B5 — Pick 1 of 4 chambers per run',
        hp: '4,800',
        statsSummary: 'Attack 50 / Defense 50 / Magic Defense 70 / Evasion 1',
        weaknesses: 'None',
        resistances: 'All 14 elements and statuses',
        signatureMoves:
          'Death (single-target instant knockout), Quake / Earthquake (party-wide instant defeat), and rare Flare.',
        strategy:
          'Equip Protect Rings or Ribbons — or cast NulDeath right away — to stop Death and Earthquake, then rush her down with Haste and Temper.',
        guaranteedDrop: 'X-Potion',
      },
      {
        id: 'soc-boss-ahriman',
        bestiaryNo: '131',
        name: 'Ahriman',
        cameoGame: 'FF III',
        floorAndRule: 'B5 — Pick 1 of 4 chambers per run',
        hp: '5,000',
        statsSummary: 'Attack 60 / Defense 50 / Magic Defense 100 / Evasion 25',
        weaknesses: 'None',
        resistances: 'All 14 elements and statuses',
        signatureMoves:
          'Blaze (heavy party-wide Fire), Quake / Earthquake (party-wide instant defeat), and Cura (minor self-heal).',
        strategy:
          'Cast NulBlaze on Turn 1 while wearing Death and Quake protection (Protect Rings, Ribbons, or NulDeath), then burst him down with Haste and Temper.',
        guaranteedDrop: 'Dry Ether',
        oneTimeChest: 'Megalixir (one-time chest behind Ahriman on B5)',
      },
    ],
  },
  {
    id: 'soc-hellfire-chasm',
    name: 'Hellfire Chasm',
    element: 'fire',
    cameoLabel: 'Final Fantasy IV Archfiends',
    floors: 10,
    overworldLocation:
      'Southernmost middle marshland island of the Cardia Islands (requires the Airship).',
    unlockTrigger: 'Defeat Marilith (Fiend of Fire) in Mount Gulg.',
    perRunBossRule:
      '1 boss on B5 (North = Scarmiglione OR South = Cagnazzo, then exit or continue) and 1 boss on B10 (West = Rubicante OR East = Barbariccia). Minimum 2 runs to defeat all four Archfiends; unlimited re-entry.',
    minRunsForAllBosses: 2,
    oneTimeBossChest: '4th Ribbon (behind Rubicante on B10)',
    standoutTreasures: [
      "Bard's Tunic (B2 Chest 5 — all jobs)",
      "Sage's Surplice (B3 Chest 5 — Body Armor, Defense 25, +5 Intelligence; all Mage and Wizard jobs)",
      "Thief's Gloves (B6 Chest 5 — Gloves, Defense 6, +5 Agility, +10 Evasion; Thief / Ninja)",
      'Twist Headband (B7 Chest 5 — Helm; Monk / Master)',
      "Sage's Mitre (B8 Chest 5 — Helm, Defense 5, +5 Intelligence, +10% Max MP; White/Black Mage & Wizard)",
      'War Hammer (B9 Chest 5 — Hammer, Attack 30; Knight / Ninja / White Wizard)',
      'Stat-Plus items (Power, Stamina, Speed, Mind, Luck Plus), Silver Apple (B4), Soma Drop (B9), and Curtains',
      '4th Ribbon (B10 one-time chest behind Rubicante — equips on all jobs and resists all 14 elements and statuses)',
    ],
    specialFloors: [
      {
        name: 'Volcano A–D',
        chests: '2–5 chests',
        summary:
          'Mount Gulg-style lava caverns. Walking across lava deals step damage but disables random battles while you stay on lava tiles.',
      },
      {
        name: 'Ruined Shrine / Fire Shrine',
        chests: '4 chests',
        summary:
          'Red hazard tiles deal continuous damage over time even when standing still; white tiles are safe. Swarming bats clog narrow halls while random battles stay active.',
      },
      {
        name: 'Tunnel & Patrols',
        chests: '3–4 chests',
        summary:
          'Waterfall Cavern-style mazes. Patrols has no random encounters — instead, sparkling tiles trigger fixed battles while patrolling guards block the clear lanes.',
      },
      {
        name: 'Miniature World Map (3 variants; 1 per run)',
        chests: '5 chests',
        summary:
          'Overworld puzzle floor: board the ship, talk to pirate Thule, inspect the lone desert tree to raise an airship, loot the chests, and head to the Marsh-Cave-style exit.',
      },
    ],
    bosses: [
      {
        id: 'soc-boss-scarmiglione',
        bestiaryNo: '133 / 134',
        name: 'Scarmiglione (Form 1 & Form 2)',
        cameoGame: 'FF IV',
        floorAndRule: 'B5 North — Pick 1 of 2 on B5 (back-to-back 2-form fight)',
        hp: 'Form 1: 4,000 / Form 2: 7,046',
        statsSummary: 'Magic Defense 140 on both forms (Form 2 is Undead)',
        weaknesses: 'Form 1: None / Form 2: Fire, Dia',
        resistances:
          'Form 1: Quake, Time, Stone, Poison, Death / Form 2: Ice plus Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Form 1 casts Thunder (~250 single-target). Form 2 uses Poison Gas (~500 party-wide damage that Nul spells cannot block) plus poison physical hits.',
        strategy:
          'Cast NulShock for Form 1 if needed, and equip Ribbons for Form 2\'s Poison Gas. Because his 140 Magic Defense blunts Fire and Dia, Haste plus Temper physical attacks drop both forms faster.',
        guaranteedDrop: 'Form 1: None / Form 2: Lunar Curtain',
        sourceCaveat:
          'One older boss guide lists Form 1 Magic Defense as 160; most guides and bestiary tables verify 140.',
      },
      {
        id: 'soc-boss-cagnazzo',
        bestiaryNo: '135',
        name: 'Cagnazzo',
        cameoGame: 'FF IV',
        floorAndRule: 'B5 South — Pick 1 of 2 on B5',
        hp: '7,968',
        statsSummary: 'Defense 20 / Magic Defense 180 (Aquatic; immune to Slowra)',
        weaknesses: 'Lightning',
        resistances: 'Ice, Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Tsunami (~300 party-wide water damage with no Nul spell to block it), Haste, and Curaga.',
        strategy:
          'Wear Ribbons and heal after Tsunami with Healara or Healaga. His tiny 20 Defense makes Haste plus Temper physicals tear through him much faster than Thundaga against his 180 Magic Defense.',
        guaranteedDrop: 'Light Curtain',
      },
      {
        id: 'soc-boss-barbariccia',
        bestiaryNo: '136',
        name: 'Barbariccia',
        cameoGame: 'FF IV',
        floorAndRule: 'B10 East — Pick 1 of 2 on B10',
        hp: '12,954',
        statsSummary: 'Attack 88 / Defense 10',
        weaknesses: 'None',
        resistances: 'Lightning, Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Cyclone (~300–350 party-wide wind damage, sometimes back to back), Ray (low-accuracy single-target petrify), and heavy physical strikes.',
        strategy:
          'Keep Healaga flowing every round to stay ahead of double Cyclones. With only 10 Defense, buffed attackers using Haste and Temper shred her rapidly.',
        guaranteedDrop:
          'Braveheart (Sword — Attack 30, Accuracy 52, casts Confuse; Warrior / Knight / Ninja)',
      },
      {
        id: 'soc-boss-rubicante',
        bestiaryNo: '137',
        name: 'Rubicante',
        cameoGame: 'FF IV',
        floorAndRule: 'B10 West — Pick 1 of 2 on B10',
        hp: '15,000',
        statsSummary: 'Attack 88 / Accuracy 150 (Spellcaster; immune to Slowra)',
        weaknesses: 'None',
        resistances: 'Fire, Ice, Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'All magic is Fire: Scorch (~500 single-target), Firaga (~300 party-wide), Fira, plus hard physical hits.',
        strategy:
          'Cast NulBlaze or use a Red Curtain on Turn 1 alongside Ice Shields or Ribbons, then pair Healaga every turn with Haste, Temper, and Saber (Giant\'s Gloves).',
        guaranteedDrop:
          'Kikuichimonji (Katana — Attack 35, +5 Strength; Warrior / Knight / Thief / Ninja / Red Mage / Red Wizard)',
        oneTimeChest: '4th Ribbon (one-time chest behind Rubicante on B10)',
      },
    ],
  },
  {
    id: 'soc-lifespring-grotto',
    name: 'Lifespring Grotto',
    element: 'water',
    cameoLabel: 'Final Fantasy V Superbosses',
    floors: 20,
    overworldLocation:
      'Ocean whirlpool just outside the Dwarven canal off the coast of Mount Duergar, east of Melmond (sail into it by Ship).',
    unlockTrigger: 'Defeat Kraken (Fiend of Water) in the Sunken Shrine.',
    perRunBossRule:
      'Mandatory Gilgamesh on B5 (may exit or continue), mandatory Atomos on B10 (may exit or continue), and choose 1 of 2 on B20 (Omega OR Shinryu). Minimum 2 runs for all four bosses; many players grab Judgment Staff on B10 early and return for Omega and Shinryu after Whisperwind Cove.',
    minRunsForAllBosses: 2,
    oneTimeBossChest: "Hero's Shield (behind Shinryu on B20)",
    standoutTreasures: [
      'Standard Chests (1–5): Tiger Mask (B3), Orichalcum (B11), Asura (B15 — Katana Attack 25), Sage\'s Mitre (B17), Feathered Cap (B18), Sage\'s Surplice (B19)',
      'Flying Castle Chests (6–10): Genji Shield (B2 Chest 10), Crystal Ring (B6 & B18), Deathbringer (B9 — Red Wizard sword casting Death), Power Vest (B12 — Monk/Master +15 Strength)',
      'Flying Castle Chests (6–10): Gaia Gear (B14), Kenpogi (B16), Crystal Shield & Gigantaxe (B17)',
      "Hero's Shield (B20 one-time chest behind Shinryu — Knight / Ninja shield resisting all 14 elements and statuses like a Ribbon)",
    ],
    specialFloors: [
      {
        name: 'B5 Seahold (Fixed Boss Floor)',
        chests: 'Fixed floor',
        summary:
          'Mermaid village puzzle preceding Gilgamesh. Speak to the mermaids for hints to pinpoint Gilgamesh\'s randomized hiding spot, which is often disguised as a treasure chest.',
      },
      {
        name: "Dragon Caves / Dark Dragon King's Challenge",
        spoilerName: "Dragon Caves / Dark Bahamut's Challenge",
        chests: 'Up to 5 chests',
        summary:
          'No random encounters; the Dark Dragon King tasks you with defeating dragon guards standing across the floor before moving on.',
      },
      {
        name: 'Flying Castle / Vanishing Walkways',
        chests: '10 chests (only 10-chest map)',
        summary:
          'Intermittently vanishing bridges guard Chests 6–10 for whichever floor this layout lands on — the sole source of Lifespring Grotto\'s rarest random-floor gear.',
      },
      {
        name: 'Non-Combat Puzzle Maps & Classic Caverns',
        chests: 'Up to 5 chests',
        summary:
          'Mixes calm puzzle rooms (Flooded Village canoe maze, Dancing Girls Village, Library) with Sunken Shrine, Cavern of Ice (spike-damage tiles), Flying Fortress, Marsh Cave, and Chaos Shrine maps.',
      },
    ],
    bosses: [
      {
        id: 'soc-boss-gilgamesh',
        bestiaryNo: '138',
        name: 'Gilgamesh',
        cameoGame: 'FF V',
        floorAndRule: 'B5 Seahold — Mandatory (1 boss)',
        hp: '8,888',
        statsSummary: 'Heavy physical hitter with Protect and NulAll',
        weaknesses: 'None',
        resistances: 'Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Brutal physical strikes (~700+ damage), Wind Slash (party-wide wind), Protect, NulAll, and Excalipur (deals 1 damage).',
        strategy:
          'Put your strongest attacker in slot 4 so they take fewer hits, stack Haste with Temper and Saber (Giant\'s Gloves), and revive anyone who falls.',
        guaranteedDrop:
          'Genji Gloves (Gloves — Defense 9, Evasion 15, resists Stone and Poison; Warrior / Knight / Ninja)',
      },
      {
        id: 'soc-boss-atomos',
        bestiaryNo: '141',
        name: 'Atomos',
        cameoGame: 'FF V',
        floorAndRule: 'B10 — Mandatory (1 boss)',
        hp: '13,000',
        statsSummary: 'Spell-focused boss with light physical attacks',
        weaknesses: 'None',
        resistances: 'Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Wormhole (single-target instant defeat), Comet (~450 single-target), Firaga (~250 party-wide), and light physicals.',
        strategy:
          'Cast NulDeath and NulBlaze (or equip Ribbons) to neutralize Wormhole and Firaga, then finish him with Haste, Temper, and Saber.',
        guaranteedDrop:
          'Judgment Staff (Staff — Attack 25, +3 Intelligence, casts Flare for free when used in battle; Black Wizard only to equip, usable from inventory by anyone)',
        sourceCaveat:
          'One early boss guide left Atomos resistances blank; bestiary tables confirm the standard Quake, Time, Stone, Poison, and Death resistances.',
      },
      {
        id: 'soc-boss-omega',
        bestiaryNo: '139',
        name: 'Omega',
        cameoGame: 'FF V',
        floorAndRule: 'B20 — Pick 1 of 2 on B20 (harder than the final boss)',
        hp: '35,000',
        statsSummary:
          'Attack 115 / Accuracy 200 / Defense 190 / Evasion 95 / Magic Defense 220',
        weaknesses: 'Lightning',
        resistances: 'All other 13 elements and statuses',
        signatureMoves:
          'Massive physical blows (~800+ damage), Wave Cannon (~350 party-wide), and Earthquake (party-wide instant defeat).',
        strategy:
          'Immediately stack Blink (Defender) and Invisira (White Robes) so his physicals miss, keep Ribbons or NulDeath up against Earthquake, heal every turn with Healaga, and break through 190 Defense with Thundaga, Judgment Staff Flare, and heavily Saber/Temper-stacked attackers.',
        guaranteedDrop:
          'Murasame (Katana — Attack 50, Critical 50, Evasion 40, +5 Strength/Intelligence/Stamina, -5 Agility, casts Protect; Ninja only)',
      },
      {
        id: 'soc-boss-shinryu',
        bestiaryNo: '140',
        name: 'Shinryu',
        cameoGame: 'FF V',
        floorAndRule: 'B20 — Pick 1 of 2 on B20 (harder than the final boss)',
        hp: '35,000',
        statsSummary: 'Attack 220 / Accuracy 200 / Defense 60 / Agility 87 (Dragon)',
        weaknesses: 'None',
        resistances: 'Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Relentless party-wide spells — Flare, Tidal Wave, Thunderbolt, Ice Storm — plus crushing physical attacks.',
        strategy:
          'Equip Ribbons to halve his elemental blasts, cast NulAll or Light Curtain, heal every single round with Healaga, Rune Staff, or Megalixirs, and pile Haste, Giant\'s Gloves (Saber), and Temper onto your physical attackers — his 60 Defense melts fast once buffed.',
        guaranteedDrop:
          'Ragnarok (Sword — Attack 55, Accuracy 40, Evasion 30, +7 Strength/Intelligence/Stamina, +3 Agility, casts Flare; Knight only)',
        oneTimeChest: "Hero's Shield (one-time chest behind Shinryu on B20)",
      },
    ],
  },
  {
    id: 'soc-whisperwind-cove',
    name: 'Whisperwind Cove',
    element: 'wind',
    cameoLabel: 'Final Fantasy VI Bosses',
    floors: 40,
    overworldLocation:
      'Narrow river system northeast of the Cavern of Ice — take the southern/eastern branch at the final river fork before Cavern of Ice (requires the Canoe).',
    unlockTrigger: 'Defeat Tiamat (Fiend of Wind) in the Flying Fortress.',
    perRunBossRule:
      'Linear run allowing all 4 bosses in a single trip: B10 Typhon, B20 Orthros, B30 Phantom Train, and B40 Death Gaze (an exit portal appears after each boss). Unlimited re-entry.',
    minRunsForAllBosses: 1,
    oneTimeBossChest: 'Ultima Weapon (behind Death Gaze on B40)',
    standoutTreasures: [
      "Standard Chests (1–6): Tiger Mask (B1), Wizard's Hat (B7 & B23), Megalixir (B12, B28, B39), Zephyr Cape (B35), Viking Axe (B36)",
      'Undead Castle Chests (7–10): Genji Helm (B1), Crystal Mail (B3), Dark Claymore (B5), Black Cowl (B8), Enhancer (B9), Orichalcum (B11), Light Robe & Mage Masher (B13), Crystal Helm (B14), Thief\'s Armlet (B16)',
      "Undead Castle Chests (7–10): Assassin Dagger (B17 Chest 10), Red Cap (B21 Chest 9 — +25% Max HP for Red Mage/Wizard), Crystal Gloves (B23), Braveheart (B24), Genji Armor (B25 Chest 10), Sage's Staff (B26 Chest 10 — +15 Intelligence, casts Life)",
      'Undead Castle Chests (7–10): Crystal Shield (B27), Black Garb (B29 & B35), Red Jacket (B32), Rune Axe (B34 Chest 10 — casts Curaga), Asura & Kikuichimonji (B39)',
      'Ultima Weapon (B40 one-time chest behind Death Gaze — all 6 promoted classes)',
    ],
    specialFloors: [
      {
        name: 'Mage Village — Mysidia (Non-Combat Shop Floor)',
        chests: 'Inn + full magic & gear shops',
        summary:
          "Rest at the Inn and buy every Level 1–8 White and Black Magic spell in the game plus key spell-casting gear and Curtains: Wizard's Staff (50,000 Gil), Thor's Hammer (40,000), Healing Staff (25,000), Mage's Staff (25,000), White/Black Robe (25,000), Protect Cloak (20,000), Protect Ring (16,000), Gauntlets (15,000), and Light Axe (10,000).",
      },
      {
        name: 'River Village — Rivertown (Depth-Scaled Shop Floor)',
        chests: 'Inn + depth-scaled shop',
        summary:
          "Sells Soul of Chaos gear scaled by floor depth: B1–9 (Duel Rapier, Gladius, Bard's Tunic), B11–19 (Viking Axe, Mage Masher, Sage's Surplice), B21–29 (Kotetsu, Kenpogi, Zephyr Cape, Wizard's Hat), and B31–39 (War Hammer, Ogrekiller, Sage's Mitre, Elven Cloak, Hermes' Shoes).",
      },
      {
        name: 'Undead Castle / Flooded Western Keep',
        chests: '10 chests (only 10-chest map)',
        summary:
          "Unlocks Chests 7–10 for whichever floor it spawns on, holding Crystal gear, Genji Armor, Red Cap, Sage's Staff, Assassin Dagger, Black Garb, Red Jacket, and Rune Axe. Never spawns on B18 or B33.",
      },
      {
        name: 'Quest & Minigame Floors',
        chests: 'Up to 6 chests',
        summary:
          'Includes Dwarven Colony (translate dwarven speech to deliver items), Robot Village (gather parts for a broken robot), Kids Town (hair-color hide-and-seek via warp doors), Beaver Cave (sort beavers left/right), Feyhome (fairies either full-heal HP/MP or drop you to 1 HP), and Field of Souls (talk to monster spirits, including fixed battles against Astos and Vampire).',
      },
      {
        name: 'B30 Cursed Town (Fixed Boss Floor)',
        chests: 'Fixed floor',
        summary:
          'Undead village boss floor; speak to the guard on the center island to battle Phantom Train, lift the town\'s curse, and unlock the northeast stairs to B31.',
      },
    ],
    bugWarning:
      "Angel's Ring is placed in B33 Chest 10, which requires the 10-chest Undead Castle map. None of the 128 preset floor configurations ever put Undead Castle on B18 or B33, so Angel's Ring is unobtainable in both GBA and PSP editions.",
    bosses: [
      {
        id: 'soc-boss-typhon',
        bestiaryNo: '142',
        name: 'Typhon (Chupon)',
        cameoGame: 'FF VI',
        floorAndRule: 'B10 — Mandatory',
        hp: '10,000',
        statsSummary: 'Moderate physical (~250 damage); easiest Whisperwind boss',
        weaknesses: 'Ice',
        resistances: 'Fire, Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Snort (single-target instant defeat that bypasses both Ribbon and Protect Ring) and moderate physicals.',
        strategy:
          'Place your strongest attacker in slot 4, stack Haste with Temper and Saber, and revive anyone blown away by Snort.',
        guaranteedDrop:
          'Genji Helm (Helm — Defense 9, +3 Intelligence, Evasion 15, resists Stone and Poison; Warrior / Knight / Thief / Ninja)',
      },
      {
        id: 'soc-boss-orthros',
        bestiaryNo: '143',
        name: 'Orthros (Ultros)',
        cameoGame: 'FF VI',
        floorAndRule: 'B20 — Mandatory',
        hp: '17,000',
        statsSummary: 'Very hard physical hitter (~800 damage; Aquatic)',
        weaknesses: 'Fire, Lightning',
        resistances: 'Ice, Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Crushing physical hits (~800 damage) and Ink (party-wide Darkness, mostly harmless once buffed).',
        strategy:
          'Stack Protera, Invisira, and Blink right away until his physical attacks whiff, then tear through him with Haste, Temper, and Saber.',
        guaranteedDrop:
          'Rune Staff (Staff — Attack 25, +10 Intelligence, casts Healara for free when used in battle; White Wizard only to equip, usable from inventory by anyone)',
      },
      {
        id: 'soc-boss-phantom-train',
        bestiaryNo: '144',
        name: 'Phantom Train',
        cameoGame: 'FF VI',
        floorAndRule: 'B30 Cursed Town — Mandatory',
        hp: '9,999',
        statsSummary: 'Attack 200 / Accuracy 50 / Magic Defense 180 (Undead)',
        weaknesses: 'Fire, Dia',
        resistances: 'Quake, Time, Stone, Poison, Death',
        signatureMoves:
          'Hard but inaccurate physicals (~600 damage at 50 Accuracy) and Acid Rain (~300 party-wide water damage).',
        strategy:
          'Roughly four casts of Invisira (White Robe) or Blink make its physicals miss reliably. Heal after Acid Rain and burn down its modest 9,999 HP.',
        guaranteedDrop: 'Megalixir',
        sourceCaveat:
          'One older boss guide lists Magic Defense as 160; bestiary tables and wikis verify 180.',
      },
      {
        id: 'soc-boss-death-gaze',
        bestiaryNo: '145',
        name: 'Death Gaze',
        cameoGame: 'FF VI',
        floorAndRule: 'B40 — Mandatory final boss',
        hp: '30,000',
        statsSummary:
          'Accuracy 200 / Defense 150 / Agility 95 / Magic Defense 220 / Evasion 30 (Undead)',
        weaknesses: 'Fire, Dia',
        resistances: 'Ice, Quake, Time, Stone, Poison, Death',
        signatureMoves: 'Accurate physical attacks, Dispel, Death, and Kill.',
        strategy:
          'Keep Ribbons or NulDeath equipped against Death and Kill, stack Invisira and Blink (refreshing after Dispel), dedicate a healer to Healaga or Rune Staff, and push through 150 Defense with Haste, Temper, Saber, and Judgment Staff Flare.',
        guaranteedDrop:
          'Lightbringer (Sword — Attack 48, Accuracy 40, Evasion 50, +7 to all stats, casts Holy; Red Wizard only)',
        oneTimeChest: 'Ultima Weapon (one-time chest behind Death Gaze on B40)',
        sourceCaveat:
          'One older boss guide lists Evasion as 50; bestiary tables and wikis verify 30.',
      },
    ],
  },
];

export const LABYRINTH_OF_TIME_OVERVIEW: {
  readonly unlockTrigger: string;
  readonly portalSteps: readonly string[];
  readonly exitRules: string;
  readonly universalChronodiaTraits: string;
  readonly completeChronodiaStrategy: readonly string[];
  readonly completionTips: readonly string[];
} = {
  unlockTrigger:
    'Defeat all Four Fiends (Lich, Marilith, Kraken, and Tiamat) to restore all four Crystals. You do not need to defeat the final boss first — the Labyrinth opens right after Tiamat falls.',
  portalSteps: [
    '(Optional) Visit Cornelia and speak to the hooded figure beside the town fountain; he delivers a cryptic warning and departs.',
    'Enter the ruined Chaos Shrine northwest of Cornelia (where you fought Garland) and save your game before stepping inside, because saving is disabled throughout the Labyrinth.',
    'Follow the hooded figure to the north-center back wall of 1F behind the central chamber, where he reveals a hidden doorway.',
    'Stand at that exact back wall tile and press Confirm to open the secret door and enter the Labyrinth Entrance room.',
  ],
  exitRules:
    'Saving, Exit, Teleport, and Emergency Exit are disabled inside the Labyrinth, and a full party defeat triggers a true Game Over (unlike Soul of Chaos). Once you pass the Entrance room, the only ways to leave without beating Chronodia are taking the red portal inside an Inner Sanctum rest room or accepting the hooded figure\'s random exit offer at the start of a floor.',
  universalChronodiaTraits:
    'All 8 Chronodia forms share Accuracy 200, Agility 120, Intelligence 70, Magic Defense 200, 1 EXP, 1 Gil, and a 100% guaranteed equipment drop. Every form has zero weaknesses, resists all 14 elements and statuses (Dia misses), and mixes heavy multi-hit physical attacks with Haste, Slow, Stop, Warp, and Seal (cast every 5th turn for 0 damage, locking Fight, Magic, or Item party-wide for 4 turns; only one command stays locked at a time). Some older guides also mention Comet, though detailed spell-cycle tables do not list Comet on any form.',
  completeChronodiaStrategy: [
    'Use one of the two full-restore healing pots in Space in Time before approaching Chronodia. Equip a Ribbon (or Hero\'s Shield on Knight/Ninja) and a Protect Ring on every character to block Ink, Slow, Stop, Kill, and Warp while halving elemental attacks.',
    "Pack cast-from-inventory gear so Seal never stalls your party: 4x White Robes (Invisira — 1 in Flying Fortress, 3 buyable in Whisperwind Cove's Mysidia), 2–4x Rune Staves (Healara, from Orthros), 2–4x Judgment Staves (Flare, from Atomos), Giant's Gloves (Saber), Defender (Blink), plus plenty of X-Potions, Elixirs, Hi-Potions, Ethers, and Phoenix Downs.",
    'Cap Evasion in the first two rounds: cast Invisira 7 times (4x White Robes on Turn 1 and 3x on Turn 2, or Blink via Defender on your front two slots) to hit the +255 Evasion cap and defuse Chronodia\'s Hasted physicals. Add Protera, NulAll / Light Curtain, and Giant\'s Tonic (for 999 HP) for extra safety.',
    "Work around the steady 5-turn Seal cycle: Seal lasts 4 turns, giving you one full-command turn before Chronodia spends her next turn re-casting Seal for 0 damage. When Fight is sealed, stack Saber with Giant's Gloves or fire Judgment Staff (Flare) and Lightbringer (Holy). When Magic is sealed, heal with Rune Staff, X-Potions, or Elixirs and buff with Giant's Gloves, Hermes' Shoes, or Strength Tonics. When Item is sealed, rely on Healaga, Curaga, Haste, and Temper.",
    "Break through Complete Chronodia's 190 Defense by stacking Haste plus 2–3 casts of Saber (Giant's Gloves) and Temper on your main attackers for 2,000–4,000+ damage per turn, while holding HP above 800 with Healaga or Rune Staff to absorb party-wide Flare.",
  ],
  completionTips: [
    "Infinite reruns and repeatable drops: you can challenge any Chronodia form as many times as you like and earn its 100% equipment drop every win (letting you farm multiple Barbarian's Swords or Maximillians). Only the 13 floor chests are one-time pickups.",
    'Filling all 8 Bestiary entries (#196–#203) and collecting every Chronodia drop takes at least 8 runs and a minimum of 59 trial rooms using the shortest verified seal routes.',
    'Time Chamber (Extra menu): unlocks on the title screen after defeating Chronodia once and saving. It lets you replay any of the 30 challenges whose Blue Seal you broke, using a flat 10:00 timer and no ability sacrifices (press Cancel + Select on PSP to exit). You cannot save in the Time Chamber, so EXP, chests, and bestiary entries earned there never carry over.',
    'Exiting after Chronodia shows your clear time, battle count, and a flavor rank title (such as Ultimate Seraph, or Cactuar for 65+ flees) — purely cosmetic and not saved.',
  ],
};

export const LABYRINTH_SACRIFICE_OPTIONS: readonly {
  readonly name: string;
  readonly note: string;
}[] = [
  {
    name: 'Fight',
    note: 'Grants a large time bonus while locking the Fight command for the floor.',
  },
  {
    name: 'Magic',
    note: 'Locks both White and Black Magic (cannot be paired with sacrificing White Magic or Black Magic separately).',
  },
  {
    name: 'White Magic',
    note: 'Locks White Magic spells only (mutually exclusive with Magic and Black Magic).',
  },
  {
    name: 'Black Magic',
    note: 'Locks Black Magic spells only (mutually exclusive with Magic and White Magic).',
  },
  {
    name: 'Item',
    note: 'Disables the Item command completely in battles and menus, including spell-casting gear (mutually exclusive with Recovery items and Attack items).',
  },
  {
    name: 'Recovery items',
    note: 'Locks Potions, Ethers, and recovery consumables, but spell-casting gear like Rune Staff and Rune Axe still works in battle.',
  },
  {
    name: 'Attack items',
    note: 'Locks Fangs and offensive consumables, but spell-casting gear like Judgment Staff still works in battle.',
  },
  {
    name: 'Flee',
    note: 'Grants a large time bonus while disabling escape from battle. Keep Flee active on Challenge #26 (Labyrinth of Trials), where random battles stay on during the puzzle.',
  },
  {
    name: 'Dash',
    note: 'Grants a large time bonus while disabling running. Ideal free sacrifice on careful walking puzzles, especially Challenge #25 (Slay or Be Slain).',
  },
  {
    name: 'Attack halved',
    note: 'Cuts physical Attack in half for the floor.',
  },
  {
    name: 'Defense halved',
    note: 'Cuts physical Defense in half for the floor.',
  },
  {
    name: 'Accuracy halved',
    note: 'Cuts physical Accuracy in half for the floor.',
  },
  {
    name: 'Evasion halved',
    note: 'Cuts Evasion in half for the floor.',
  },
  {
    name: 'Intelligence halved',
    note: 'Cuts Intelligence in half for the floor. There is no armor/equipment sacrifice and no HP or MP halving option.',
  },
];

export const LABYRINTH_MECHANICS_RULES: readonly LegacyRuleNote[] = [
  {
    id: 'lot-rule-light-of-time',
    title: 'Light of Time & Inverse Level Scaling',
    detail:
      'Before every trial floor, speak to the pink Light of Time orb to trade 1 up to the floor\'s maximum sacrifices (1–8) for countdown time starting from 0:00. Abilities sacrificed on the previous floor return first, giving you a clean window to heal. Time gained scales inversely with your party\'s average level: Level 99 parties get the smallest bonus (still enough for every Blue Seal), while lower average levels receive 2–3x as much time.',
  },
  {
    id: 'lot-rule-timer-miasma',
    title: 'Timer, Miasma & PSP Sleep Mode',
    detail:
      'The timer runs continuously during puzzles, menus, and battles; on PSP, putting the console into Sleep Mode is the only way to pause it (on the delisted old iOS port, closing the app inside an Inner Sanctum resumes there). Random battles stay off in puzzle areas while time remains (except Challenge #26). At 0:00, dense Miasma fog narrows visibility, drains 1 HP and 1 MP roughly every second while walking (stopping at 1 HP so it cannot kill you, and pausing during battles, menus, and dialogue), and restarts random encounters in the puzzle area.',
  },
  {
    id: 'lot-rule-second-chance',
    title: 'Emergency Second-Chance Orb',
    detail:
      'If time hits 0:00, you can walk back to the Light of Time orb near the start of the floor once per floor to sacrifice one more ability, regain countdown time, and clear the Miasma. Solving the puzzle before this second timer expires still awards the Blue Seal.',
  },
  {
    id: 'lot-rule-hooded-gifts',
    title: 'Hooded Figure Random Gifts',
    detail:
      'Sometimes at the start of a floor, the hooded figure offers one of four gifts: an item (Potion, Elixir, Apple, Soma Drop, or Stat Plus), extra time (+60 to +240 seconds), removal of all random encounters for that floor (even during Miasma; fixed battles stay), or an immediate exit from the Labyrinth.',
  },
  {
    id: 'lot-rule-seals-and-graph',
    title: 'Blue vs. Red Seals, 7–13 Trial Floors & Rest Rooms',
    detail:
      'Solving a puzzle before 0:00 breaks the Blue Seal (opens the blue exit and unlocks that challenge in the Time Chamber after saving; letting time run out on the walk to the exit after solving still counts as Blue). Solving after 0:00 breaks the Red Seal (red exit; no Time Chamber unlock). Your Blue/Red Seal choices steer you through a branching path of 7 to 13 trial floors across 6 floor groups, with Inner Sanctum rest rooms (full-restore healing pot, blue continue portal, red exit portal) leading to Space in Time (two healing pots before Chronodia).',
  },
  {
    id: 'lot-rule-chests-and-chamber',
    title: '13 One-Time Chests & Time Chamber Caveat',
    detail:
      'Only 13 treasure chests exist across all 30 challenges (inside Challenges #4, #16, #17, and #24), and every one is a permanent one-time pickup that stays empty on future runs. Remember that nothing earned inside the title-screen Time Chamber can be saved.',
  },
];

export const LABYRINTH_FLOOR_GROUPS: readonly LabyrinthFloorGroup[] = [
  'Modern Maze',
  'Medieval Dungeon',
  'Ancient Catacomb',
  'Primeval Pit',
  'Original Chaos',
  'Netherworld Crypt',
];

export const LABYRINTH_CHALLENGES: readonly LabyrinthChallenge[] = [
  {
    id: 'lot-trial-01',
    number: 1,
    name: "Faeries' Frolic",
    floorGroup: 'Modern Maze',
    maxSacrifices: 1,
    tip: 'Memorize one faerie\'s 5-direction dance (Up/Down/Left/Right), then pick her out from 5 dancing faeries. Keep her dialogue box open until you finish jotting down the pattern.',
  },
  {
    id: 'lot-trial-02',
    number: 2,
    name: "Faeries' Farce",
    floorGroup: 'Modern Maze',
    maxSacrifices: 1,
    tip: '3x3 chest grid where 7 faeries share clues (6 tell the truth and 1 lies). Opening a wrong chest halves your remaining time, so write every clue down and use PSP Sleep Mode to work out the safe chest.',
  },
  {
    id: 'lot-trial-03',
    number: 3,
    name: 'Neat and Tidy',
    floorGroup: 'Modern Maze',
    maxSacrifices: 7,
    tip: 'Push 8 white blocks onto the 8 northern squares while dodging roaming robots that erase moved blocks on contact. Speak to a robot to reset erased blocks; blocks already seated on squares stay locked.',
  },
  {
    id: 'lot-trial-04',
    number: 4,
    name: 'The Guardian',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 1,
    tip: 'Stealth maze with 3 chests (1 randomly holds the key) patrolled by dragons whose 3-tile front sight sends you back to the start; opened chests stay open.',
    oneTimeChests: '1 one-time chest: Mind Plus',
  },
  {
    id: 'lot-trial-05',
    number: 5,
    name: 'Path of Light',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 2,
    tip: 'Watch a glowing light trace a route across the floor, then walk those exact tiles. Missteps reset you to the start with the exact same path intact.',
  },
  {
    id: 'lot-trial-06',
    number: 6,
    name: 'Labyrinth of Darkness',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 2,
    tip: 'Dark maze (1-tile vision) with candles that briefly widen sight; open the center chest. Hug the left wall continuously to reach the chest without lighting a single candle.',
  },
  {
    id: 'lot-trial-07',
    number: 7,
    name: 'Scavenger Hunt',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 3,
    tip: 'Hot-and-cold digging puzzle: the tablet reports grid steps (horizontal plus vertical) to a buried light. Press Confirm to dig and narrow in; wrong digs occasionally trigger a fleeable Dark Fighter battle.',
  },
  {
    id: 'lot-trial-08',
    number: 8,
    name: 'March of Souls',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 3,
    tip: 'Around 9 figures (bat, beaver, broom, dancer, dragon, dwarf, elf, faerie, mermaid, pirate) parade rapidly past; answer 3 order questions using shorthand notes.',
    warning:
      'Red Seal tip: dialogue stalls the timer at 0:01, so wait for the clock to reach 0:00 before speaking to the hooded figure if you are aiming for a Red Seal.',
  },
  {
    id: 'lot-trial-09',
    number: 9,
    name: 'The Bat Cave',
    floorGroup: 'Medieval Dungeon',
    maxSacrifices: 7,
    tip: 'Walk left to right while tallying moving bats, stationary bats, and total bats, then answer 1 question at the far end. Huge time budget.',
  },
  {
    id: 'lot-trial-10',
    number: 10,
    name: 'Bat-a-bing!',
    floorGroup: 'Ancient Catacomb',
    maxSacrifices: 2,
    tip: 'Bats fly clockwise along the outer wall and turn 90 degrees right on hitting rocks or your party. Stand along their lane to bounce them into the center rock enclosure; trace backwards from the gap to find your standing tile.',
  },
  {
    id: 'lot-trial-11',
    number: 11,
    name: 'Trial by Fire',
    floorGroup: 'Ancient Catacomb',
    maxSacrifices: 3,
    tip: '4x5 Lights-Out candle puzzle (20 candles; toggling flips the candle and its four straight neighbors). Reset until only candles 1-4, 1-5, 2-3, and 2-4 are lit, then hit 1-2, 3-1, 4-3, and 3-5.',
    warning:
      'Unsolvable layout warning: the starting board with only candles 1-1 and 3-1 lit cannot be solved — step away from the tablet to reset immediately.',
  },
  {
    id: 'lot-trial-12',
    number: 12,
    name: 'Fire Drill',
    floorGroup: 'Ancient Catacomb',
    maxSacrifices: 5,
    tip: '4x4 candle picture-logic grid where row and column tablets state how many candles must be lit and whether they sit together or apart. Solve "all" and "none" rows first.',
  },
  {
    id: 'lot-trial-13',
    number: 13,
    name: 'Specter Inspector',
    floorGroup: 'Ancient Catacomb',
    maxSacrifices: 5,
    tip: 'Five rounds of spot-the-difference where 3 to 10 characters leave and return with one altered look or facing direction. A wrong pick starts a fight but keeps you on the same round and answer.',
  },
  {
    id: 'lot-trial-14',
    number: 14,
    name: 'Beat the Heat',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 5,
    tip: 'Cross a crumbling lava bridge, touching every light point without stepping on any tile twice (tiles vanish moments after stepping). Plan your full single-pass path before starting.',
  },
  {
    id: 'lot-trial-15',
    number: 15,
    name: 'Thunder Alley',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 6,
    tip: 'Maze with a chest where white screen flashes warn of lightning a few steps later (resetting you to the start unless you are within 1 tile of a lightning tower). Pace right beside a tower until the bolt lands.',
  },
  {
    id: 'lot-trial-16',
    number: 16,
    name: 'Mechanical Madness',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 6,
    tip: 'Robot-pushing puzzle to open a lane to the right exit. Talk to the red robot to reset the layout if you trap a piece.',
    oneTimeChests: '1 one-time chest: Speed Plus',
  },
  {
    id: 'lot-trial-17',
    number: 17,
    name: 'Stone Trap',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 6,
    tip: 'Rock maze where wall switches clear stone walls for 10 steps at a time. Avoid wasted steps and plan tight turns.',
    oneTimeChests:
      '8 one-time chests: Power Plus, X-Potion, Dry Ether, Speed Plus, Mind Plus, Elixir, Cottage, Staff',
  },
  {
    id: 'lot-trial-18',
    number: 18,
    name: 'Flower Sale',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 7,
    tip: 'The hooded figure gives you exact Gil; buy flowers from roaming sellers to spend every last Gil down to zero. Record all prices and use PSP Sleep Mode plus a calculator to pick the exact combination.',
  },
  {
    id: 'lot-trial-19',
    number: 19,
    name: 'Breakout',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 6,
    tip: '5x6 grid of 30 small rooms connected by rock gates toggled by center floor switches (some off-screen). Very difficult blind — track toggles carefully or use a 39-step switch route.',
  },
  {
    id: 'lot-trial-20',
    number: 20,
    name: 'Mirror-image',
    floorGroup: 'Primeval Pit',
    maxSacrifices: 8,
    tip: 'Four rounds of mirroring a robot\'s left/right steps (while matching up/down steps) on the opposite square. Turn auto-dash off and trail slightly behind the robot.',
  },
  {
    id: 'lot-trial-21',
    number: 21,
    name: 'Marching Orders',
    floorGroup: 'Original Chaos',
    maxSacrifices: 4,
    tip: 'March inside a soldier formation moving right, then left. Whistles cue starts, while stops have no sound cue — touching the soldier ahead or behind resets you. Auto-dash on helps keep pace.',
  },
  {
    id: 'lot-trial-22',
    number: 22,
    name: 'Twin Statues',
    floorGroup: 'Original Chaos',
    maxSacrifices: 3,
    tip: 'Push and rotate 4 pairs of identical statues so each pair sits adjacent and facing each other. Tight timer; park pairs in open corners, as resetting via the robot resets every pair.',
  },
  {
    id: 'lot-trial-23',
    number: 23,
    name: 'Note for Note',
    floorGroup: 'Original Chaos',
    maxSacrifices: 4,
    tip: 'Three rounds of memory repeat on 8 musical floor tiles (5, 7, then 12 notes). Number the tiles 1 through 8 and write down each note as it sounds.',
  },
  {
    id: 'lot-trial-24',
    number: 24,
    name: 'The Path to Peace',
    floorGroup: 'Original Chaos',
    maxSacrifices: 4,
    tip: 'Escort a slow robot across a maze by pushing white blocks aside and clearing dragons (fleeing from the Holy Dragons still removes them from the path).',
    oneTimeChests: '3 one-time chests: Speed Plus, Elixir, Golden Apple',
  },
  {
    id: 'lot-trial-25',
    number: 25,
    name: 'Slay or Be Slain',
    floorGroup: 'Original Chaos',
    maxSacrifices: 5,
    tip: 'Hardest trial in the Labyrinth: 3 rounds of slaying exact counts of specific dragon sprite types (0, 2, or 4 horns; short or long wings; short or long tail — all appear as Red Dragons in battle). Write shorthand like horns-wings-tail and sacrifice Dash for maximum time.',
    warning:
      'Fleeing warning: do not flee from wrong dragons (fleeing counts as an automatic fail), and fleeing from target dragons does not count as a kill.',
  },
  {
    id: 'lot-trial-26',
    number: 26,
    name: 'Labyrinth of Trials',
    floorGroup: 'Original Chaos',
    maxSacrifices: 8,
    tip: 'Combines robot pushing, 10-step rock wall switches, and a force-field button in one large trial room.',
    warning:
      'Random encounter rule: this is the ONLY puzzle room where random encounters stay active inside the puzzle area before time expires — keep Flee.',
  },
  {
    id: 'lot-trial-27',
    number: 27,
    name: 'Labyrinth of Disasters',
    floorGroup: 'Netherworld Crypt',
    maxSacrifices: 7,
    tip: 'Combines dark-maze candles, lightning flashes and towers, and roaming robots that trigger a fleeable Warmech battle on contact. Towers and robots remain visible in the dark.',
  },
  {
    id: 'lot-trial-28',
    number: 28,
    name: 'Step by Step',
    floorGroup: 'Netherworld Crypt',
    maxSacrifices: 7,
    tip: 'Cross a room filled with robots that move 1 tile per step; touching one triggers Warmech (32,000 EXP — also the fastest Level 99 training spot in the game if you choose to fight them).',
  },
  {
    id: 'lot-trial-29',
    number: 29,
    name: 'Trick Statues',
    floorGroup: 'Netherworld Crypt',
    maxSacrifices: 7,
    tip: 'Three statue pairs (one of each pair fixed in a wall niche) plus step-moving monsters (Vampire, Vampire Lord, Black Goblin, Knocker, Black Dragon). Pairing a statue set despawns its linked monster type.',
  },
  {
    id: 'lot-trial-30',
    number: 30,
    name: 'Traveling Salesman',
    floorGroup: 'Netherworld Crypt',
    maxSacrifices: 8,
    tip: 'Eight specific characters parade past first — only those 8 sell flowers (talking to anyone else triggers a Revenant fight). Sum all 8 prices, subtract your given Gil, and skip the single seller whose price equals that difference.',
  },
];

export const CHRONODIA_VARIANTS: readonly ChronodiaVariant[] = [
  {
    id: 'chronodia-196',
    bestiaryNo: '196',
    formLabel: 'Base Chronodia',
    attachmentsSafe: 'None (Base Form — no Fiends attached)',
    shortestRoute: 'R, R, R, R, R, R, R (7 floors — only route)',
    hp: '30,000',
    statsSummary:
      'Attack 130 / Defense 150 / Evasion 100 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves:
      'Base Time kit only: multi-hit physical, Seal (every 5th turn), Stop, Haste, Warp, Slow',
    guaranteedDrop: 'Maximillian',
    dropStats:
      'Body Armor — Defense 55, +5 Strength, +10 Stamina, -10 Evasion; Warrior / Knight / Red Mage / Red Wizard',
  },
  {
    id: 'chronodia-197',
    bestiaryNo: '197',
    formLabel: 'Chronodia (Lich)',
    attachmentsSafe: 'Lich attached',
    shortestRoute: 'B, R, R, R, R, R, R (7 floors)',
    hp: '33,000',
    statsSummary:
      'Attack 120 / Defense 160 / Evasion 110 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Blizzaga, Flare, Kill',
    guaranteedDrop: 'Lust Dagger',
    dropStats:
      'Dagger — Attack 50, Accuracy 90, +20 Agility, Critical 20; Thief / Ninja / Black Mage / Black Wizard',
  },
  {
    id: 'chronodia-198',
    bestiaryNo: '198',
    formLabel: 'Chronodia (Marilith)',
    attachmentsSafe: 'Marilith attached',
    shortestRoute: 'B, B, R, R, R, R, R (7 floors)',
    hp: '33,000',
    statsSummary:
      'Attack 120 / Defense 160 / Evasion 110 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Firaga',
    guaranteedDrop: 'Golden Staff',
    dropStats: 'Staff — Attack 30, Accuracy 30, +20 Intelligence; White Mage / White Wizard',
  },
  {
    id: 'chronodia-199',
    bestiaryNo: '199',
    formLabel: 'Chronodia (Kraken)',
    attachmentsSafe: 'Kraken attached',
    shortestRoute: 'B, B, R, R, R, R, B, R (8 floors)',
    classicRoute: 'B, R, R, R, R, R, B, B, R (9 floors)',
    hp: '33,000',
    statsSummary:
      'Attack 120 / Defense 160 / Evasion 110 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Ink (party-wide Darkness)',
    guaranteedDrop: 'Master Shield',
    dropStats:
      'Shield — Defense 19, Evasion 30, +1 Agility, +1 Intelligence; Warrior / Knight / Red Mage / Red Wizard',
    sourceCaveat:
      'Two Japanese guides swap the #199 and #201 drops (listing Lordly Robes here), whereas most English and Japanese guides verify #199 drops Master Shield. Full elemental and status resistance on Master Shield is reported on one wiki and not confirmed in all guides.',
  },
  {
    id: 'chronodia-200',
    bestiaryNo: '200',
    formLabel: 'Chronodia (Tiamat)',
    attachmentsSafe: 'Tiamat attached',
    shortestRoute: 'B, B, B, B, R, R, R, R (8 floors)',
    classicRoute: 'B, B, B, R, R, R, R, R (8 floors)',
    hp: '33,000',
    statsSummary:
      'Attack 120 / Defense 160 / Evasion 110 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Thundaga, Thunderbolt, Poison Gas, Icestorm, Blaze',
    guaranteedDrop: 'Shadow Mask',
    dropStats: 'Helm — Defense 3, Evasion 4, +30 Agility; Thief / Ninja',
  },
  {
    id: 'chronodia-201',
    bestiaryNo: '201',
    formLabel: 'Chronodia (Lich & Marilith)',
    attachmentsSafe: 'Lich + Marilith attached',
    shortestRoute: 'B, B, B, B, B, R, R, R (8 floors)',
    classicRoute: 'B, R, B, B, R, R, R, R, B, R (10 floors)',
    hp: '36,000',
    statsSummary:
      'Attack 130 / Defense 170 / Evasion 120 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Blizzaga, Firaga, Flare, Kill',
    guaranteedDrop: 'Lordly Robes',
    dropStats:
      'Body Armor — Defense 37, net Evasion +4 (base 5 minus 1 Weight), +20 Intelligence, restores 10% max HP per turn, resists Death and Stone; White Mage / White Wizard',
    sourceCaveat:
      'Two Japanese guides swap the #199 and #201 drops (listing Master Shield here), while most English and Japanese guides verify #201 drops Lordly Robes.',
  },
  {
    id: 'chronodia-202',
    bestiaryNo: '202',
    formLabel: 'Chronodia (Kraken & Tiamat)',
    attachmentsSafe: 'Kraken + Tiamat attached',
    shortestRoute: 'B, B, B, B, B, B, R (7 floors)',
    hp: '36,000',
    statsSummary:
      'Attack 130 / Defense 170 / Evasion 120 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves: 'Base kit + Thundaga, Ink, Thunderbolt, Poison Gas, Icestorm',
    guaranteedDrop: 'Survival Vest',
    dropStats:
      'Body Armor — Defense 45, +15 Agility, +15 Stamina, -1 base Evasion (+14 net with Agility); Thief / Ninja / Monk / Master',
  },
  {
    id: 'chronodia-203',
    bestiaryNo: '203',
    formLabel: 'Complete Chronodia',
    attachmentsSafe: 'All 4 Fiends + Final Boss Crown + extra weapons',
    attachmentsSpoiler: "All 4 Fiends + Chaos's Head + extra weapons",
    shortestRoute: 'B, B, B, B, B, B, B (7 floors)',
    hp: '42,000',
    statsSummary:
      'Attack 120 / Defense 190 / Evasion 140 / Accuracy 200 / Agility 120 / Magic Defense 200',
    addedMoves:
      'Base kit + Blizzaga, Flare, Firaga, Thundaga, Ink, Thunderbolt, Poison Gas, Icestorm (does not cast Kill)',
    guaranteedDrop: "Barbarian's Sword",
    dropStats:
      'Sword — Attack 125 (134 net with Strength), Accuracy 20, +18 Strength, +13 Stamina, Critical ~6; Warrior / Knight / Red Mage / Red Wizard',
  },
];

export const LEGACY_EXCLUSIVE_GEAR: readonly LegacyExclusiveGear[] = [
  // Earthgift Shrine (5)
  {
    id: 'legacy-gear-kotetsu',
    name: 'Kotetsu',
    kind: 'Weapon',
    source: 'Earthgift Shrine',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Cerberus (B5); also sold in Whisperwind Cove Rivertown (B21–29).',
    statsAndEffect: 'Katana — Attack 22, Accuracy 20.',
    eligibleClasses: 'Warrior / Knight / Thief / Ninja / Red Mage / Red Wizard',
  },
  {
    id: 'legacy-gear-bards-tunic',
    name: "Bard's Tunic",
    kind: 'Body Armor',
    source: 'Earthgift Shrine',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Guaranteed drop from Two-Headed Dragon (B5); also Hellfire Chasm B2 Chest 5 and Rivertown (B1–9).',
    statsAndEffect: 'Defense 20; resists Silence.',
    eligibleClasses: 'All jobs',
  },
  {
    id: 'legacy-gear-kenpogi',
    name: 'Kenpogi',
    kind: 'Body Armor',
    source: 'Earthgift Shrine',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Earthgift Shrine B2 Chest 4; also Lifespring Grotto B16 (Flying Castle) and Rivertown (B21–29).',
    statsAndEffect: 'Defense 28, +3 Strength.',
    eligibleClasses: 'Monk / Master',
  },
  {
    id: 'legacy-gear-black-cowl',
    name: 'Black Cowl',
    kind: 'Helm',
    source: 'Earthgift Shrine',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Earthgift Shrine B3 Chest 4; also Whisperwind Cove B8 (Undead Castle).',
    statsAndEffect: 'Defense 8, +3 Strength, +3 Agility, +3 Stamina, +10 Evasion; resists Sleep.',
    eligibleClasses: 'Thief / Ninja',
  },
  {
    id: 'legacy-gear-elven-cloak',
    name: 'Elven Cloak',
    kind: 'Shield',
    source: 'Earthgift Shrine',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Earthgift Shrine B4 Chest 4; also Whisperwind Cove Rivertown (B31–39).',
    statsAndEffect: 'Shield slot — Defense 9, +1 Agility, +1 Intelligence.',
    eligibleClasses: 'All jobs except Monk / Master',
  },

  // Hellfire Chasm (5)
  {
    id: 'legacy-gear-sages-surplice',
    name: "Sage's Surplice",
    kind: 'Body Armor',
    source: 'Hellfire Chasm',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Hellfire Chasm B3 Chest 5; also Lifespring Grotto B19 and Whisperwind Cove Rivertown (B11–19).',
    statsAndEffect: 'Defense 25, +5 Intelligence.',
    eligibleClasses: 'All Mage and Wizard jobs',
  },
  {
    id: 'legacy-gear-sages-mitre',
    name: "Sage's Mitre",
    kind: 'Helm',
    source: 'Hellfire Chasm',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Hellfire Chasm B8 Chest 5; also Lifespring Grotto B17 and Whisperwind Cove Rivertown (B31–39).',
    statsAndEffect: 'Defense 5, +5 Intelligence, +10% Max MP.',
    eligibleClasses: 'White Mage / White Wizard / Black Mage / Black Wizard',
  },
  {
    id: 'legacy-gear-braveheart',
    name: 'Braveheart',
    kind: 'Weapon',
    source: 'Hellfire Chasm',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Guaranteed drop from Barbariccia (B10 East); also Whisperwind Cove B24 (Undead Castle).',
    statsAndEffect: 'Sword — Attack 30, Accuracy 52; casts Confuse when used as an item.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-kikuichimonji',
    name: 'Kikuichimonji',
    kind: 'Weapon',
    source: 'Hellfire Chasm',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition:
      'Guaranteed drop from Rubicante (B10 West); also Whisperwind Cove B39 (Undead Castle).',
    statsAndEffect: 'Katana — Attack 35, +5 Strength.',
    eligibleClasses: 'Warrior / Knight / Thief / Ninja / Red Mage / Red Wizard',
  },
  {
    id: 'legacy-gear-fourth-ribbon',
    name: '4th Ribbon',
    kind: 'Helm',
    source: 'Hellfire Chasm',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'One-time chest directly behind Rubicante on Hellfire Chasm B10 West.',
    statsAndEffect:
      'Resists all 14 elements and status effects, completing a full 4-Ribbon party alongside the 3 main-game Ribbons.',
    eligibleClasses: 'All jobs',
    caveat: 'One-time boss-floor chest; does not respawn on re-entry.',
  },

  // Lifespring Grotto (10)
  {
    id: 'legacy-gear-genji-gloves',
    name: 'Genji Gloves',
    kind: 'Gloves',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Gilgamesh (B5 Seahold).',
    statsAndEffect: 'Defense 9, Evasion 15; resists Stone and Poison.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-judgment-staff',
    name: 'Judgment Staff',
    kind: 'Weapon',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Atomos (B10).',
    statsAndEffect:
      'Staff — Attack 25, +3 Intelligence; casts Flare for free when used from inventory in battle.',
    eligibleClasses: 'Black Wizard only to equip (usable in battle by anyone)',
  },
  {
    id: 'legacy-gear-genji-shield',
    name: 'Genji Shield',
    kind: 'Shield',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Lifespring Grotto B2 Chest 10 (requires the 10-chest Flying Castle map on B2).',
    statsAndEffect: 'Defense 14, Evasion 50; resists Stone and Poison.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-crystal-ring',
    name: 'Crystal Ring',
    kind: 'Gloves',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Lifespring Grotto B6 & B18 Chests 6–10 (Flying Castle map).',
    statsAndEffect: 'Defense 9, +5 Agility; resists Paralysis and Sleep.',
    eligibleClasses: 'Knight / Ninja / Master / Red Wizard',
  },
  {
    id: 'legacy-gear-deathbringer',
    name: 'Deathbringer',
    kind: 'Weapon',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Lifespring Grotto B9 Chests 6–10 (Flying Castle map).',
    statsAndEffect: 'Sword — Attack 33, +5 to all stats; casts Death when used in battle.',
    eligibleClasses: 'Red Wizard only',
  },
  {
    id: 'legacy-gear-power-vest',
    name: 'Power Vest',
    kind: 'Body Armor',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Lifespring Grotto B12 Chests 6–10 (Flying Castle map).',
    statsAndEffect: 'Defense 38, +15 Strength, +1 Agility, +5 Stamina.',
    eligibleClasses: 'Monk / Master',
  },
  {
    id: 'legacy-gear-gigantaxe',
    name: 'Gigantaxe',
    kind: 'Weapon',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Lifespring Grotto B17 Chests 6–10 (Flying Castle map).',
    statsAndEffect: 'Axe — Attack 42, +4 Strength, -4 Intelligence.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-murasame',
    name: 'Murasame',
    kind: 'Weapon',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Omega (B20).',
    statsAndEffect:
      'Katana — Attack 50, Critical 50, Evasion 40, +5 Strength/Intelligence/Stamina, -5 Agility; casts Protect.',
    eligibleClasses: 'Ninja only',
  },
  {
    id: 'legacy-gear-ragnarok',
    name: 'Ragnarok',
    kind: 'Weapon',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Shinryu (B20).',
    statsAndEffect:
      'Sword — Attack 55, Accuracy 40, Evasion 30, +7 Strength/Intelligence/Stamina, +3 Agility; casts Flare.',
    eligibleClasses: 'Knight only',
  },
  {
    id: 'legacy-gear-heros-shield',
    name: "Hero's Shield",
    kind: 'Shield',
    source: 'Lifespring Grotto',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'One-time chest directly behind Shinryu on Lifespring Grotto B20.',
    statsAndEffect:
      'Defense 16, Weight 0, Evasion 40; resists all 14 elements and statuses like a Ribbon.',
    eligibleClasses: 'Knight / Ninja',
    caveat: 'One-time boss-floor chest; does not respawn on re-entry.',
  },

  // Whisperwind Cove (12)
  {
    id: 'legacy-gear-genji-helm',
    name: 'Genji Helm',
    kind: 'Helm',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Typhon (B10); also Whisperwind Cove B1 (Undead Castle).',
    statsAndEffect: 'Defense 9, +3 Intelligence, Evasion 15; resists Stone and Poison.',
    eligibleClasses: 'Warrior / Knight / Thief / Ninja',
  },
  {
    id: 'legacy-gear-rune-staff',
    name: 'Rune Staff',
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Orthros (B20).',
    statsAndEffect:
      'Staff — Attack 25, +10 Intelligence; casts Healara for free when used from inventory in battle.',
    eligibleClasses: 'White Wizard only to equip (usable in battle by anyone)',
  },
  {
    id: 'legacy-gear-crystal-mail',
    name: 'Crystal Mail',
    kind: 'Body Armor',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B3 Chests 7–10 (Undead Castle map).',
    statsAndEffect: 'Defense 44, +3 Intelligence; resists Stone, Darkness, and Silence.',
    eligibleClasses: 'Knight / Ninja',
  },
  {
    id: 'legacy-gear-assassin-dagger',
    name: 'Assassin Dagger',
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B17 Chest 10 (Undead Castle map).',
    statsAndEffect:
      'Dagger — Attack 30, Accuracy 40, Evasion 10, +3 Agility, +2 Intelligence; casts Kill.',
    eligibleClasses: 'Warrior / Knight / Thief / Ninja / Red Mage / Red Wizard / Black Wizard',
  },
  {
    id: 'legacy-gear-red-cap',
    name: 'Red Cap',
    kind: 'Helm',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B21 Chest 9 (Undead Castle map).',
    statsAndEffect: 'Defense 8, +4 Strength, +3 Agility, +2 Stamina, +25% Max HP.',
    eligibleClasses: 'Red Mage / Red Wizard only',
  },
  {
    id: 'legacy-gear-genji-armor',
    name: 'Genji Armor',
    kind: 'Body Armor',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B25 Chest 10 (Undead Castle map).',
    statsAndEffect:
      'Defense 35, +5 Strength, +3 Agility, +3 Intelligence, +2 Stamina; resists Stone, Death, and Poison.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-sages-staff',
    name: "Sage's Staff",
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B26 Chest 10 (Undead Castle map).',
    statsAndEffect:
      'Staff — Attack 20, +15 Intelligence; casts Life in battle (also boosts Holy damage when equipped in PSP).',
    eligibleClasses: 'All Mage and Wizard jobs',
  },
  {
    id: 'legacy-gear-black-garb',
    name: 'Black Garb',
    kind: 'Body Armor',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B29 & B35 Chests 7–10 (Undead Castle map).',
    statsAndEffect: 'Defense 40, +1 Strength, +10 Agility.',
    eligibleClasses: 'Thief / Ninja',
  },
  {
    id: 'legacy-gear-rune-axe',
    name: 'Rune Axe',
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Whisperwind Cove B34 Chest 10 (Undead Castle map).',
    statsAndEffect: 'Axe — Attack 40, +3 Intelligence; casts Curaga when used in battle.',
    eligibleClasses: 'Warrior / Knight / Ninja',
  },
  {
    id: 'legacy-gear-lightbringer',
    name: 'Lightbringer',
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Guaranteed drop from Death Gaze (B40).',
    statsAndEffect: 'Sword — Attack 48, Accuracy 40, Evasion 50, +7 to all stats; casts Holy.',
    eligibleClasses: 'Red Wizard only',
  },
  {
    id: 'legacy-gear-ultima-weapon',
    name: 'Ultima Weapon',
    kind: 'Weapon',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'One-time chest directly behind Death Gaze on Whisperwind Cove B40.',
    statsAndEffect:
      'Sword — Attack equals current HP divided by 10 (up to 99 at 999 HP), Critical 50.',
    eligibleClasses: 'All 6 promoted jobs (Knight, Ninja, Master, Red Wizard, White Wizard, Black Wizard)',
    caveat:
      'One-time boss-floor chest (does not respawn). Some guides list flat Accuracy 100 while one wiki lists Accuracy equal to current HP divided by 10.',
  },
  {
    id: 'legacy-gear-angels-ring',
    name: "Angel's Ring",
    kind: 'Gloves',
    source: 'Whisperwind Cove',
    editionAvailability: 'GBA / PSP / Old iOS / WP / JP 3DS',
    acquisition: 'Assigned to Whisperwind Cove B33 Chest 10 (Undead Castle map).',
    statsAndEffect: 'Defense 8.',
    eligibleClasses: 'Mage and Wizard jobs',
    caveat:
      'Unobtainable in normal play on both GBA and PSP due to a floor-table bug: none of the 128 preset floor layouts ever place Undead Castle on B33 (or B18).',
  },

  // Labyrinth of Time — All 8 Chronodia Drops (8)
  {
    id: 'legacy-gear-maximillian',
    name: 'Maximillian',
    kind: 'Body Armor',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Base Chronodia (#196); repeatable on future runs.',
    statsAndEffect: 'Defense 55, +5 Strength, +10 Stamina, -10 Evasion.',
    eligibleClasses: 'Warrior / Knight / Red Mage / Red Wizard',
    caveat: 'Labyrinth of Time exclusive — not available in GBA Soul of Chaos or Pixel Remaster.',
  },
  {
    id: 'legacy-gear-lust-dagger',
    name: 'Lust Dagger',
    kind: 'Weapon',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Chronodia with Lich (#197); repeatable on future runs.',
    statsAndEffect: 'Dagger — Attack 50, Accuracy 90, +20 Agility, Critical 20.',
    eligibleClasses: 'Thief / Ninja / Black Mage / Black Wizard',
  },
  {
    id: 'legacy-gear-golden-staff',
    name: 'Golden Staff',
    kind: 'Weapon',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Chronodia with Marilith (#198); repeatable on future runs.',
    statsAndEffect: 'Staff — Attack 30, Accuracy 30, +20 Intelligence.',
    eligibleClasses: 'White Mage / White Wizard',
  },
  {
    id: 'legacy-gear-master-shield',
    name: 'Master Shield',
    kind: 'Shield',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Chronodia with Kraken (#199); repeatable on future runs.',
    statsAndEffect: 'Defense 19, Evasion 30, +1 Agility, +1 Intelligence.',
    eligibleClasses: 'Warrior / Knight / Red Mage / Red Wizard',
    caveat:
      'Two Japanese guides swap the #199 and #201 drops; full elemental and status resistance is reported on one wiki and not confirmed in all guides.',
  },
  {
    id: 'legacy-gear-shadow-mask',
    name: 'Shadow Mask',
    kind: 'Helm',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Chronodia with Tiamat (#200); repeatable on future runs.',
    statsAndEffect: 'Defense 3, Evasion 4, +30 Agility.',
    eligibleClasses: 'Thief / Ninja',
  },
  {
    id: 'legacy-gear-lordly-robes',
    name: 'Lordly Robes',
    kind: 'Body Armor',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Chronodia with Lich & Marilith (#201); repeatable on future runs.',
    statsAndEffect:
      'Defense 37, net Evasion +4 (base 5 minus 1 Weight), +20 Intelligence, restores 10% max HP per turn; resists Death and Stone.',
    eligibleClasses: 'White Mage / White Wizard',
    caveat:
      'Two Japanese guides swap the #199 and #201 drops; most guides confirm Lordly Robes drops from #201.',
  },
  {
    id: 'legacy-gear-survival-vest',
    name: 'Survival Vest',
    kind: 'Body Armor',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition:
      '100% drop from Chronodia with Kraken & Tiamat (#202); repeatable on future runs.',
    statsAndEffect:
      'Defense 45, +15 Agility, +15 Stamina, -1 base Evasion (+14 net with Agility).',
    eligibleClasses: 'Thief / Ninja / Monk / Master',
  },
  {
    id: 'legacy-gear-barbarians-sword',
    name: "Barbarian's Sword",
    kind: 'Weapon',
    source: 'Labyrinth of Time',
    editionAvailability: 'PSP / Old iOS / WP / JP 3DS Only',
    acquisition: '100% drop from Complete Chronodia (#203); repeatable on future runs.',
    statsAndEffect:
      'Sword — Attack 125 (134 net with Strength), Accuracy 20, +18 Strength, +13 Stamina, Critical ~6.',
    eligibleClasses: 'Warrior / Knight / Red Mage / Red Wizard',
  },
];

export const ALL_LEGACY_BOSS_IDS: readonly string[] = [
  ...SOUL_OF_CHAOS_DUNGEONS.flatMap((dungeon) => dungeon.bosses.map((boss) => boss.id)),
  ...CHRONODIA_VARIANTS.map((variant) => variant.id),
];
