# Chapter 06 art prompts — Colony Management

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 6. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch06_colony_management_01` | opener | new | P0 | raster |
| `ch06_day_loop_01` | diagram | new | P0 | svg |
| `ch06_defense_pool_01` | diagram | new | P0 | svg |
| `ch06_wealth_score_01` | diagram | new | P0 | svg |
| `ch06_base_stats_01` | spot | new | P0 | raster |
| `ch06_resources_01` | spot | new | P0 | raster |
| `ch06_facilities_01` | spot | new | P0 | raster |
| `ch06_research_process_01` | spot | new | P0 | raster |
| `ch06_create_recruit_01` | spot | new | P0 | raster |

---

### ch06_colony_management_01 — Chapter 6 opener
- **File:** `art/chapter_art/ch06_colony_management_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, right after the heading "Chapter 6: Colony Management"
- **Purpose:** Establish the colony-building and systems-management tone.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Tala — The Engineer.md`; `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Tala official references.png`, `images/official_references/Mira official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small colony in progress with visible work zones (a farm plot, a workshop, a research bench): Rurik supervises construction, Tala adjusts a generator, Mira reviews plans at a research table.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Tala, engineer with utility backpack and gloves
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
modular structures, storage crates, soft daylight; minimal clutter.
Mood:
productive, hopeful, frontier survival.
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

### ch06_day_loop_01 — The day loop
- **File:** `art/diagrams/ch06_day_loop_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `**Edge cases**` "Daily Planning"
- **Purpose:** Visualise the four daily periods and task assignment.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 6, Daily Planning.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Morning`
  - `Afternoon`
  - `Evening`
  - `Night`
  - `Each player assigns one task per Period`
  - `Night is usually used for Rest/Sleep`
- **Layout:** A clean wide timeline of four blocks with generous whitespace. The Night block is dark blue-gray. The two notes sit under the timeline.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `The day is divided into 4 Periods: Morning, Afternoon, Evening, Night` in `chapter_06_colony.md`; `Each player assigns one task per Period` in `chapter_06_colony.md`; `Night is usually used for Rest/Sleep` in `chapter_06_colony.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch06_day_loop_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch06_day_loop_01`. No raster prompt is needed.

### ch06_defense_pool_01 — Defense Pool
- **File:** `art/diagrams/ch06_defense_pool_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `**Edge cases**` "Defense Pool"
- **Purpose:** Clarify how Defense Points are spent.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 6, Defense Pool.
- **Note:** The older prompt listed three spends (1 DP negates a Tier 2 hit, 2 DP reduces damage, 3 DP prevents structure damage). The chapter has one: 1 DP lowers an enemy attack tier by one step, at most 1 DP per attack.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Defense Pool (DP)`
  - `After you see an enemy attack tier, spend 1 DP to lower it one step`
  - `Triumph becomes Success`
  - `Success becomes Struggle`
  - `Struggle deals 0 damage`
  - `At most 1 DP per attack`
  - `Refresh at dawn`
  - `At 0 DP the perimeter is breached`
- **Layout:** A DP pool box on the left with an arrow into a three-step tier ladder on the right (Triumph to Success to Struggle to 0 damage). Three small notes along the bottom.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `spend 1 DP to lower it one step` in `chapter_06_colony.md`; `Triumph becomes Success, Success becomes Struggle, and Struggle deals 0 damage` in `chapter_06_colony.md`; `Spend at most 1 DP per attack` in `chapter_06_colony.md`; `Refresh at dawn` in `chapter_06_colony.md`; `At 0 remaining DP the perimeter is breached` in `chapter_06_colony.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch06_defense_pool_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch06_defense_pool_01`. No raster prompt is needed.

### ch06_wealth_score_01 — Wealth Score
- **File:** `art/diagrams/ch06_wealth_score_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `**Edge cases**` "Wealth Score"
- **Purpose:** Make the Wealth Score formula and its parts easy to scan.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 6, Wealth Score and its four point tables.
- **Note:** The older prompt called two of the parts Defense and Colonists. Use the chapter names: Defense Wealth and Colonist Points.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Wealth Score`
  - `Tech Points`
  - `Building Points`
  - `Defense Wealth`
  - `Colonist Points`
  - `Example: 10 + 12 + 15 + 30 = 67`
- **Layout:** Four component boxes on the left feed with arrows into one Wealth Score total on the right; the example strip runs underneath.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Wealth Score = Tech Points + Building Points + Defense Wealth + Colonist Points` in `chapter_06_colony.md`; `Tech 10, Buildings 12, Defense Wealth 15, Colonists 30. Wealth Score = 67` in `chapter_06_colony.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch06_wealth_score_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch06_wealth_score_01`. No raster prompt is needed.

### ch06_base_stats_01 — The colony planning board
- **File:** `art/spot/ch06_base_stats_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `**Edge cases**` "Base Stats"
- **Purpose:** A quick picture of the colony overview: Security and Wealth.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Marla Kade official references.png`
- **Rules source:** Chapter 6, Base Stats (Security and Wealth Score only).
- **Note:** The older prompt showed four icons (four colony scores). The chapter has only Security and Wealth, so show two.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `There are no separate Efficiency or Comfort scores` in `chapter_06_colony.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Marla stands at a planning board and points at one of two tiles: a shield tile and a stack-of-coins tile.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Environment:
minimal planning board; clean background.
Mood:
organised, managerial.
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

### ch06_resources_01 — The five stockpiles
- **File:** `art/spot/ch06_resources_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `**Edge cases**` "Resources"
- **Purpose:** Anchor the five resource categories with a visual.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 6, Resources (Food, Textile, Ore, Components, Medicine).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Food: raw meat or vegetables` in `chapter_06_colony.md`; `Textile: Leather, cloth, wool` in `chapter_06_colony.md`; `Ore: Steel, plasteel, gold` in `chapter_06_colony.md`; `Components: Machinery parts, electronics` in `chapter_06_colony.md`; `Medicine: Herbal meds, glitterworld meds` in `chapter_06_colony.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: five small crates in a row in a stockpile corner, each clearly different at a glance by its contents: raw vegetables and meat, rolled cloth and leather, chunks of ore, gears and circuit boards, and medicine packs.
Characters:
- none
Environment:
simple stockpile corner; minimal background.
Mood:
practical, tidy.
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

### ch06_facilities_01 — The Rec Room
- **File:** `art/spot/ch06_facilities_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `A private bedroom includes a simple bed` "Facilities (Rooms)"
- **Purpose:** Break up the facilities table with a room snapshot and its Mood bonus.
- **Attach these character refs:** `prompts/Characters/Brin — The Builder-Orphan.md` and, once made, `images/official_references/Brin official references.png`
- **Rules source:** Chapter 6, Facilities (Rec Room).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Rec Room | 60 | 50 Wood, 10 Cloth` in `chapter_06_colony.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Brin relaxes in a small rec room, seated at a table with a game board, a simple wall hanging behind them.
Characters (match the attached reference sheets exactly):
- Brin, broad industrial orphan builder (they), dark reddish-brown skin, black buzz cut, cheek scar, cobalt-blue overalls, big wrench
Environment:
minimal interior, clean silhouettes.
Mood:
calm, restorative.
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

### ch06_research_process_01 — Research at the bench
- **File:** `art/spot/ch06_research_process_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, at the end of the section "Research Process"
- **Purpose:** Show research work during a period.
- **Attach these character refs:** `prompts/Characters/Tess Rook — The Researcher.md` and, once made, `images/official_references/Tess Rook official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Tess at a research bench with a glowing screen showing abstract shapes and a row of small progress lights.
Characters (match the attached reference sheets exactly):
- Tess Rook, scrappy researcher about twenty-one, fair rosy skin, pale-straw spiky hair, moss-green jacket with copper trim, brass goggles on her forehead, datapad
Environment:
compact research nook; minimal background.
Mood:
focused, curious.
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

### ch06_create_recruit_01 — Choosing a recruit’s role
- **File:** `art/spot/ch06_create_recruit_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, at the end of the section "Creating a Recruit"
- **Purpose:** Visualise choosing a recruit role.
- **Attach these character refs:** `prompts/Characters/Sana Voss — The Hunter.md` and, once made, `images/official_references/Sana Voss official references.png`
- **Rules source:** Chapter 6, Recruit Roles (Specialist, Retainer, Sage).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Specialist (Crafter / Worker)` in `chapter_06_colony.md`; `Retainer (Guard / Hunter)` in `chapter_06_colony.md`; `Sage (Researcher / Advisor)` in `chapter_06_colony.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three plain emblem tokens on a table, a wrench for the Specialist, a rifle for the Retainer and an open book for the Sage, with Sana pointing at the rifle token.
Characters (match the attached reference sheets exactly):
- Sana Voss, hunter in her mid twenties, light olive skin, chestnut hair in two pinned braids, plum jacket with a bone scarf, long bolt-action rifle
Environment:
minimal tabletop planning scene.
Mood:
decisive, collaborative.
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
