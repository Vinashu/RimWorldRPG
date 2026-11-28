# Chapter 01 art prompts — Introduction & Core Mechanics

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 1. Chapter opener needed: yes. The Chapter 1 icons and flavour panels are in `chapter_01_icons_flavor.md`.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch01_intro_core_01` | opener | existing | P0 | raster |
| `ch01_colonist_roll_flow_01` | diagram | existing | P0 | svg |
| `ch01_day_quadrum_01` | diagram | existing | P0 | svg |
| `ch01_range_bands_01` | diagram | existing | P0 | svg |
| `ch01_what_is_this_game_01` | spot | existing | P0 | raster |
| `ch01_colonist_roll_example_01` | spot | existing | P0 | raster |
| `ch01_push_example_01` | spot | existing | P0 | raster |
| `ch01_caravan_movement_01` | spot | existing | P0 | raster |

---

### ch01_intro_core_01 — Chapter 1 opener
- **File:** `art/chapter_art/ch01_intro_core_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_01_core.md`, right after the heading "Chapter 1: Introduction & Core Mechanics"
- **Purpose:** Establish frontier survival tone and introduce the core cast.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md`; `prompts/Characters/Jax — The Hunter.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`, `images/official_references/Jax official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: fresh crash-landing on a rimworld; three colonists step out of smoking drop pods and survey a harsh but beautiful frontier.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
- Jax, shooter in patchwork armor with a rifle
Environment:
rocky plain, scattered debris, distant modular colony structures, low sun, light dust in the air.
Mood:
hopeful survival, light tension, not grimdark.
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

### ch01_colonist_roll_flow_01 — Colonist Roll flow
- **File:** `art/diagrams/ch01_colonist_roll_flow_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Clarify the roll flow and where the Story Die effects trigger.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 1, Colonist Roll and Tiers of Success.
- **Note:** Already produced at 1408x768 but not linked in the chapter, because the Colonist Roll list and the Tiers table cover the same ground. Optional to wire; keep it only if you want a picture here.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Roll 2d10: Base Die + red Story Die`
  - `+ Attribute`
  - `+ Skill Modifier`
  - `Total`
  - `Struggle: 11 or lower`
  - `Success: 12-16`
  - `Triumph: 17 or higher`
  - `Red die 1: Twist of Fate`
  - `Red die 10: Complication`
  - `Push: +1 Stress, add 1d6`
  - `A 1 on the Push die: Panic Check`
- **Layout:** Left-to-right flow (dice, Attribute, Skill Modifier, Total) ending in a three-step tier ladder on the right. The two red-die callouts hang under the dice; the Push note sits under the Total.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Roll one Base Die and one red Story Die` in `chapter_01_core.md`; `Tier 1 (Struggle)` in `chapter_01_core.md`; `12-16` in `chapter_01_core.md`; `17 or higher` in `chapter_01_core.md`; `roll 1d6 and add it` in `chapter_01_core.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch01_colonist_roll_flow_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch01_colonist_roll_flow_01`. No raster prompt is needed.

### ch01_day_quadrum_01 — The Day and the Quadrum
- **File:** `art/diagrams/ch01_day_quadrum_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_01_core.md`, before the line starting `**Edge cases**` "The Day"
- **Purpose:** Make time units immediately scannable.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 1, Time and Scale: The Day and The Quadrum.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Morning · 5 hours`
  - `Afternoon · 5 hours`
  - `Evening · 5 hours`
  - `Night · 8 hours (Sleep/Rest)`
  - `Aprimay · Spring`
  - `Jugust · Summer`
  - `Septober · Autumn`
  - `Decembary · Winter`
  - `Each Quadrum lasts 15 days`
- **Layout:** Two stacked panels with generous whitespace. Top: a horizontal day timeline with four blocks sized 5, 5, 5 and 8. Bottom: four season tiles in a row.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Morning: 5 hours` in `chapter_01_core.md`; `Night: 8 hours (Sleep/Rest)` in `chapter_01_core.md`; `Aprimay: Spring` in `chapter_01_core.md`; `Decembary: Winter` in `chapter_01_core.md`; `Each Quadrum lasts 15 days` in `chapter_01_core.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch01_day_quadrum_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch01_day_quadrum_01`. No raster prompt is needed.

### ch01_range_bands_01 — Range bands
- **File:** `art/diagrams/ch01_range_bands_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_01_core.md`, before the line starting `**Edge cases**` "Range Bands"
- **Purpose:** Show the four distance bands and which weapons suit each.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 1, Range Bands.
- **Note:** The existing image shows the four bands only. Chapter 1 now defines them by lane distance (0, 1, 2, 3 or more); remake as `_02` with the distances below if you want the picture to match the rule exactly.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Melee · distance 0`
  - `Close · distance 1`
  - `Medium · distance 2`
  - `Far · distance 3 or more`
  - `Shotgun, pistol, grenade`
  - `Assault rifle, minigun`
  - `Sniper rifle, artillery`
- **Layout:** A horizontal band scale, four equal blocks left to right (Melee to Far). Small plain pictograms of the weapon types sit under the band they suit best.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `At distance 0 use Melee, 1 Close, 2 Medium, and 3 or more Far` in `chapter_01_core.md`; `Shotguns, pistols, and grenades are strong here` in `chapter_01_core.md`; `Assault rifles and miniguns are optimal` in `chapter_01_core.md`; `Sniper rifles and artillery dominate` in `chapter_01_core.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch01_range_bands_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch01_range_bands_01`. No raster prompt is needed.

### ch01_what_is_this_game_01 — The Storyteller and the players at the table
- **File:** `art/spot/ch01_what_is_this_game_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_01_core.md`, at the end of the section "What Is This Game"
- **Purpose:** Reinforce the player and Storyteller conversation and break the intro text.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md`; `prompts/Characters/Jax — The Hunter.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`, `images/official_references/Jax official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small group at a table playing a tabletop game; Jax is the Storyteller and gestures at a map while Rurik and Mira, the players, lean in.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
- Jax, shooter in patchwork armor with a rifle
Environment:
simple tabletop with dice, a map and character sheets (blank paper); minimal background.
Mood:
friendly, collaborative, hopeful.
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

### ch01_colonist_roll_example_01 — Marla at the freezer door
- **File:** `art/spot/ch01_colonist_roll_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_01_core.md`, at the end of the section "Colonist Roll"
- **Purpose:** Visual anchor for the Colonist Roll example.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Marla Kade official references.png`
- **Note:** The existing image was made from an older prompt (Jax aiming from cover). The example now follows Marla at the freezer door. Optional remake as `_02` with this prompt; the old image still works as a general roll picture.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Marla pulls open a frost-rimed freezer door in a colony storeroom while the torn seal flaps and cold mist spills out; shelves of packaged food behind her.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Environment:
small colony storeroom, a metal freezer door, crates, soft light.
Mood:
practical, a little tense, hopeful.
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

### ch01_push_example_01 — Marla pushes her luck
- **File:** `art/spot/ch01_push_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_01_core.md`, at the end of the section "Pushing Your Luck"
- **Purpose:** Show the risk-reward moment of a Push.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Marla Kade official references.png`
- **Note:** The existing image shows Tala building a barricade. The chapter example is Marla at the freezer door. Optional remake as `_02`.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Marla strains to drag a heavy freezer door open, sweat on her brow, one hand already on the seal, a single die rolling on the crate beside her.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Environment:
scrappy colony storeroom, a few sandbags and tools, minimal background.
Mood:
urgent but hopeful, light tension.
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

### ch01_caravan_movement_01 — Caravan on the hex map
- **File:** `art/spot/ch01_caravan_movement_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_01_core.md`, at the end of the section "Caravan Movement (World Map)"
- **Purpose:** Make the hex-travel rule feel concrete and memorable.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md` and, once made, `images/official_references/Rurik official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small caravan crosses a simple hex-marked map; tiny figures with pack animals move along a road, Rurik leading a pack animal.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
Environment:
simplified map-like ground with a faint hex grid and a road; minimal background.
Mood:
steady, exploratory, frontier travel.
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
