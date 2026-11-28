# Chapter 07 art prompts — The Rim

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 7. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch07_world_factions_01` | opener | new | P0 | raster |
| `ch07_goodwill_meter_01` | diagram | new | P0 | svg |
| `ch07_biomes_01` | diagram | new | P0 | svg |
| `ch07_stat_block_legend_01` | diagram | new | P0 | svg |
| `ch07_major_factions_01` | spot | new | P0 | raster |
| `ch07_desert_01` | spot | new | P0 | raster |
| `ch07_animal_example_01` | spot | new | P0 | raster |
| `ch07_mechanoid_example_01` | spot | new | P0 | raster |

---

### ch07_world_factions_01 — Chapter 7 opener
- **File:** `art/chapter_art/ch07_world_factions_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, right after the heading "Chapter 7: The Rim (World & Factions)"
- **Purpose:** Establish the wider world tone: factions, biomes and threats.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Jax — The Hunter.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Jax official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a wide frontier vista with a small colony in the distance and a caravan approaching, varied terrain beyond; Rurik and Jax in the foreground scan the horizon.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Jax, shooter in patchwork armor with a rifle
Environment:
mixed terrain (forest edge and arid plain), faint silhouettes of distant factions.
Mood:
expansive, cautious, adventurous.
Composition:
cinematic but readable, clear silhouettes, rulebook chapter art.
Landscape 3:2, 1536x1024 px or larger. Keep everything important inside the central horizontal band, because the page crops the top and bottom. No text, letters, numbers or logos.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch07_goodwill_meter_01 — Goodwill meter
- **File:** `art/diagrams/ch07_goodwill_meter_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Edge cases**` "Goodwill"
- **Purpose:** Make the −100 to +100 relationship bands easy to scan.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Goodwill.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Goodwill −100 to +100`
  - `Hostile · −100 to −10`
  - `Neutral · −9 to +74`
  - `Ally · +75 to +100`
  - `Hostile: will attack on sight, cannot trade`
  - `Neutral: will trade, will not attack unprovoked`
  - `Ally: will send military aid, allied trade rates`
- **Layout:** One horizontal bar with three coloured bands (blue-gray, sand, sage) sized to their ranges, threshold ticks at −10 and +75, and the three effect notes under their bands.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Ally | +75 to +100` in `chapter_07_world.md`; `Neutral | -9 to +74` in `chapter_07_world.md`; `Hostile | -100 to -10` in `chapter_07_world.md`; `Will send military aid.` in `chapter_07_world.md`; `Will attack on sight. Cannot trade.` in `chapter_07_world.md`; `Will trade. Will not attack unprovoked.` in `chapter_07_world.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch07_goodwill_meter_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch07_goodwill_meter_01`. No raster prompt is needed.

### ch07_biomes_01 — Biome pressures
- **File:** `art/diagrams/ch07_biomes_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `| Biome` "Biomes"
- **Purpose:** Summarise the five biome pressures at a glance.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Biomes table.
- **Note:** The older prompt showed four biomes with generic icons. The chapter has five, including Mountain, and gives specific numbers.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Temperate Forest: ordinary work and travel`
  - `Arid Shrubland / Desert: two Banes farming, one Bane foraging, +1 Security`
  - `Boreal Forest / Tundra: one Bane farming in winter, +1 Security`
  - `Tropical Rainforest: farming Edge, one Bane on disease resistance, −1 Security`
  - `Mountain: mining Edge, two Banes farming, +2 Security`
- **Layout:** Five tiles, three on top and two below, each tinted for its biome with the name as a heading and the pressure text under it.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Ordinary work and travel` in `chapter_07_world.md`; `Two Banes farming, one Bane foraging, +1 Security` in `chapter_07_world.md`; `One Bane farming in winter, +1 Security` in `chapter_07_world.md`; `Farming Edge, one Bane on disease resistance` in `chapter_07_world.md`; `−1 Security` in `chapter_07_world.md`; `Mining Edge, two Banes farming, +2 Security` in `chapter_07_world.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch07_biomes_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch07_biomes_01`. No raster prompt is needed.

### ch07_stat_block_legend_01 — Stat block legend
- **File:** `art/diagrams/ch07_stat_block_legend_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Edge cases**` "Stat Block Legend"
- **Purpose:** Make the stat block columns immediately understandable.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Stat Block Legend and the creature tables.
- **Note:** The older prompt left out the Threat and Atk columns.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Vig/Dex/Mnd/Spt: Vigor / Dexterity / Mind / Spirit`
  - `HP: 15 + (Vigor × 2)`
  - `Armor`
  - `Attack: Weapon (Damage | Band | AP)`
  - `Skills`
  - `Notes`
  - `Threat: Grunt, Regular, Veteran, Elite, Boss`
  - `Atk: the printed attack modifier`
  - `Predator: keeps attacking a Downed target`
  - `Frenzy: a second Attack action at one Bane`
- **Layout:** One stat card drawn as a table row with the nine column heads across it, with callout lines to short explanations below.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Attributes: Vigor / Dexterity / Mind / Spirit` in `chapter_07_world.md`; `HP: 15 + (Vigor × 2)` in `chapter_07_world.md`; `Attack: Weapon (Damage | Band | AP)` in `chapter_07_world.md`; `Frenzy permits a second Attack action with one Bane` in `chapter_07_world.md`; `Predator (Warg, Wolf) keeps attacking a Downed target` in `chapter_07_world.md`; `+2 for Grunt, +3 for Regular, +4 for Veteran, +5 for Elite and +6 for Boss` in `chapter_07_world.md`; `| Creature | Vig/Dex/Mnd/Spt | HP | Armor | Attack | Skills | Notes | Threat | Atk |` in `chapter_07_world.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch07_stat_block_legend_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch07_stat_block_legend_01`. No raster prompt is needed.

### ch07_major_factions_01 — The five faction banners
- **File:** `art/spot/ch07_major_factions_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Edge cases**` "Major Factions"
- **Purpose:** Add flavour and tell faction types apart.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Major Factions (five factions).
- **Note:** The older prompt drew three banners. The chapter lists five.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Civil Outlander Union` in `chapter_07_world.md`; `Rough Pig Union` in `chapter_07_world.md`; `Savage Tribe` in `chapter_07_world.md`; `The Shattered Empire` in `chapter_07_world.md`; `Pirate Gangs` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: five small banners on stakes standing in a row on open ground, each a different faction at a different tech level: a tidy settler banner, a pig-snout banner on patched cloth, a hide banner with feathers, a refined imperial banner and a ragged black pirate flag.
Characters:
- none
Environment:
minimal background; simple ground line.
Mood:
informative, atmospheric.
Composition:
spot illustration, clear silhouettes, minimal background, readable at 88 mm wide.
Landscape 3:2, 1536x1024 px or larger. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch07_desert_01 — Desert heat and gear
- **File:** `art/spot/ch07_desert_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, at the end of the section "Arid Shrubland and Desert"
- **Purpose:** Reinforce the heat and gear requirement.
- **Attach these character refs:** `prompts/Characters/Viper — The Scout.md` and, once made, `images/official_references/Viper official references.png`
- **Rules source:** Chapter 7, Biomes (a duster or cowboy hat grants one Edge on daytime heat checks).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `A duster or cowboy hat grants one Edge on daytime heat Chain checks` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Viper in her sand duster and a wide hat shields her eyes from the sun in a sparse desert.
Characters (match the attached reference sheets exactly):
- Viper, caravan scout and sharpshooter, deep warm-brown skin, black locs tied with a red band, scar through the left eyebrow, sand duster over steel-gray armor, short-barrel shotgun with a laser sight
Environment:
minimal desert background with heat haze.
Mood:
harsh but manageable.
Composition:
spot illustration, clear silhouettes, minimal background, readable at 88 mm wide.
Landscape 3:2, 1536x1024 px or larger. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch07_animal_example_01 — Animal plates
- **File:** `art/spot/ch07_animal_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Example: Animal**` "Animals"
- **Purpose:** One matching plate sheet for the eight animals in the creature table.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Animals; Stat Block Legend (Predator).
- **Note:** One image holds all eight animals (4 by 2). The reader matches them by the order in the table: muffalo, warg, boomalope, thrumbo, boar, feral dog, wolf, alpaca. Do not label them.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Predator (Warg, Wolf)` in `chapter_07_world.md`; `| Muffalo |` in `chapter_07_world.md`; `| Thrumbo |` in `chapter_07_world.md`; `| Alpaca |` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a plate sheet of eight creatures in a 4 by 2 grid, each in a 3/4 view on its own plain muted circle with a clear silhouette. Top row left to right: a shaggy docile muffalo, a lean snarling warg, a boomalope with a glowing chemfuel sac, a huge white horned thrumbo. Bottom row: a boar, a feral dog, a wolf, an alpaca. The warg and the wolf each wear a small red claw-mark badge on their circle (a shape only).
Characters:
- none
Environment:
plain light background between the circles.
Mood:
neutral, instructional, slightly charming.
Composition:
spot illustration, clear silhouettes, minimal background, readable at 88 mm wide.
Landscape 3:2, 1536x1024 px or larger. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch07_mechanoid_example_01 — Mechanoid plates
- **File:** `art/spot/ch07_mechanoid_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Example: Mechanoid**` "Mechanoids"
- **Purpose:** Differentiate the three mechanoid threats visually.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Mechanoids (Lancer, Scyther, Centipede).
- **Note:** One image, three plates in matching frames, in the table order: Lancer, Scyther, Centipede. Do not label them.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `| Lancer |` in `chapter_07_world.md`; `| Scyther |` in `chapter_07_world.md`; `| Centipede |` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three mechanoid plates in matching frames, left to right: a slim biped with a long charge lance, a fast blade-armed biped in a crouch, and a heavy segmented crawler with a turret.
Characters:
- none
Environment:
plain muted backdrop in each frame.
Mood:
threatening but readable; metallic but muted palette, glowing sensor eyes kept subtle.
Composition:
spot illustration, clear silhouettes, minimal background, readable at 88 mm wide.
Landscape 3:2, 1536x1024 px or larger. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```
