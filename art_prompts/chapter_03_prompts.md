# Chapter 03 art prompts — Skills & Checks

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 3. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch03_skills_checks_01` | opener | existing | P0 | raster |
| `ch03_skill_check_flow_01` | diagram | existing | P0 | svg |
| `ch03_skill_point_bands_02` | diagram | regenerate | P0 | svg |
| `ch03_edge_bane_map_02` | diagram | regenerate | P0 | svg |
| `ch03_intro_skill_check_01` | spot | existing | P0 | raster |
| `ch03_edge_bane_example_01` | spot | existing | P0 | raster |
| `ch03_augmented_example_01` | spot | existing | P0 | raster |
| `ch03_push_example_01` | spot | existing | P0 | raster |

---

### ch03_skills_checks_01 — Chapter 3 opener
- **File:** `art/chapter_art/ch03_skills_checks_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Chapter 3: Skills & Checks"
- **Purpose:** Establish the skills-and-checks training tone.
- **Attach these character refs:** `prompts/Characters/Jax — The Hunter.md`; `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Jax official references.png`, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three colonists practising skills at a small colony training area (target range, workbench, research table), implying checks and skill variety: Jax aims at a simple target, Rurik works at a bench, Mira reviews notes on a tablet.
Characters (match the attached reference sheets exactly):
- Jax, shooter in patchwork armor with a rifle
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
compact colony yard with modular structures; minimal background clutter.
Mood:
focused, practical, hopeful.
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

### ch03_skill_check_flow_01 — Skill Check flow
- **File:** `art/diagrams/ch03_skill_check_flow_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Standard Skill Check sequence and Story Die callouts.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 3, Skill Check; Chapter 1, Colonist Roll.
- **Note:** Already produced but not linked: it repeats the Chapter 1 flow. Optional.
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
- **Layout:** Same layout as ch01_colonist_roll_flow_01 without the Push note.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `11 or lower` in `chapter_03_skills_and_checks.md`; `12-16` in `chapter_03_skills_and_checks.md`; `17 or higher` in `chapter_03_skills_and_checks.md`; `Story Die can trigger a Twist of Fate or Complication` in `chapter_03_skills_and_checks.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch03_skill_check_flow_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch03_skill_check_flow_01`. No raster prompt is needed.

### ch03_skill_point_bands_02 — Skill Points to Skill Modifier
- **File:** `art/diagrams/ch03_skill_point_bands_02.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** regenerate (the existing file shows stale rules or the wrong content) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, before the line starting `**Edge cases**` "Skill Modifiers"
- **Purpose:** Make the Skill Points to Modifier table scannable.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 3, Skill Modifiers.
- **Replaces:** `art/diagrams/ch03_skill_point_bands_01.png` (art_wire swaps the link when the new file exists)
- **Note:** The existing file was previously named `ch03_modifiers_map_01.png`, which did not describe the skill-point bands it shows. Rename it to `ch03_skill_point_bands_01.png` (see the on-disk rename list). It was made from an older prompt that stopped at 30 points and lacks the +3 and +4 bands, so replace it with this `_02` file.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Skill Points · Modifier`
  - `0–9 · +0`
  - `10–19 · +1`
  - `20–29 · +2`
  - `30–39 · +3`
  - `40 (Passion advancement) · +4`
- **Layout:** A compact ladder or five bars rising left to right, one per band, each with its points range under it and the modifier above it. The +3 and +4 bands use the orange tint.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `0–9 | +0` in `chapter_03_skills_and_checks.md`; `10–19 | +1` in `chapter_03_skills_and_checks.md`; `20–29 | +2` in `chapter_03_skills_and_checks.md`; `30–39 | +3` in `chapter_03_skills_and_checks.md`; `40 (Passion advancement) | +4` in `chapter_03_skills_and_checks.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch03_skill_point_bands_02.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch03_skill_point_bands_02`. No raster prompt is needed.

### ch03_edge_bane_map_02 — How Edge, Bane and tier shifts combine
- **File:** `art/diagrams/ch03_edge_bane_map_02.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** regenerate (the existing file shows stale rules or the wrong content) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, at the end of the section "Augmented and Impaired"
- **Purpose:** Clarify how modifiers stack, cancel and shift tiers.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 3, Edge and Bane through Augmented and Impaired.
- **Replaces:** `art/diagrams/ch03_edge_bane_map_01.png` (art_wire swaps the link when the new file exists)
- **Note:** The existing file was previously named `ch03_skill_modifiers_01.png`, which did not describe the Edge/Bane map it shows. Rename it to `ch03_edge_bane_map_01.png` (see the on-disk rename list). It was made from an older prompt (it says one Edge removes one Bane and shows the wrong shift rule), so replace it with this `_02` file.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Edge: +2 to the roll`
  - `Bane: subtract 2 from the total`
  - `Cancel in pairs: one Edge cancels one Bane`
  - `One source left: change the total by 2`
  - `Two or more left: shift the tier one step`
  - `Double Edge: tier up one, at most Triumph`
  - `Double Bane: tier down one, at least Struggle`
  - `Augmented: 3d10, keep the highest 2`
  - `Impaired: 3d10, keep the lowest 2`
  - `Augmented or Impaired replaces Edge and Bane`
- **Layout:** A grid of four boxes with simple arrows: (1) Edge and Bane, (2) Cancel in pairs with the one-source and two-or-more results, (3) Double Edge and Double Bane, (4) Augmented and Impaired.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Edge adds +2 to the roll` in `chapter_03_skills_and_checks.md`; `Bane reduces the total by 2` in `chapter_03_skills_and_checks.md`; `Cancel sources in pairs` in `chapter_03_skills_and_checks.md`; `A single surviving source changes the total by 2` in `chapter_03_skills_and_checks.md`; `Double Edge shifts the final numeric tier up one step` in `chapter_03_skills_and_checks.md`; `Double Bane shifts it down one step` in `chapter_03_skills_and_checks.md`; `Roll 3d10 (keep highest 2)` in `chapter_03_skills_and_checks.md`; `Roll 3d10 (keep lowest 2)` in `chapter_03_skills_and_checks.md`; `Either mode replaces Edge and Bane` in `chapter_03_skills_and_checks.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch03_edge_bane_map_02.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch03_edge_bane_map_02`. No raster prompt is needed.

### ch03_intro_skill_check_01 — Roll a check
- **File:** `art/spot/ch03_intro_skill_check_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Chapter 3: Skills & Checks"
- **Purpose:** Visual anchor for uncertain outcomes, so roll a check.
- **Attach these character refs:** `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Mira official references.png`
- **Note:** The older prompt asked for a sheet labelled Skill Check; remake as `_02` if the existing lettering is garbled.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Mira tosses two dice, one white and one red, beside a blank character sheet.
Characters (match the attached reference sheets exactly):
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
minimal tabletop with dice and the sheet; no busy background.
Mood:
focused, instructional.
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

### ch03_edge_bane_example_01 — Edge and Bane cancel out
- **File:** `art/spot/ch03_edge_bane_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, at the end of the section "Edge and Bane"
- **Purpose:** Visualise Edge and Bane cancelling out.
- **Attach these character refs:** `prompts/Characters/Viper — The Scout.md` and, once made, `images/official_references/Viper official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Viper aims her shotgun in dim light; a red laser line from its sight cuts the dark, and a small upward arrow and a small downward arrow hover above her and cancel each other out.
Characters (match the attached reference sheets exactly):
- Viper, caravan scout and sharpshooter, deep warm-brown skin, black locs tied with a red band, scar through the left eyebrow, sand duster over steel-gray armor, short-barrel shotgun with a laser sight
Environment:
minimal background, a hint of darkness.
Mood:
calm tactical focus.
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

### ch03_augmented_example_01 — Augmented surgery
- **File:** `art/spot/ch03_augmented_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, at the end of the section "Augmented and Impaired"
- **Purpose:** Show a major advantage check in action.
- **Attach these character refs:** `prompts/Characters/Ivo Thorne — The Medic.md` and, once made, `images/official_references/Ivo Thorne official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Ivo performs a careful surgery with a compact glitterworld kit that glows softly.
Characters (match the attached reference sheets exactly):
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
Environment:
small improvised medbay corner; minimal background.
Mood:
precise, hopeful, high-skill.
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

### ch03_push_example_01 — Tess pushes
- **File:** `art/spot/ch03_push_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, at the end of the section "Pushing Your Luck"
- **Purpose:** Capture the risk-reward moment of a Push.
- **Attach these character refs:** `prompts/Characters/Tess Rook — The Researcher.md` and, once made, `images/official_references/Tess Rook official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Tess hesitates, then rolls one small extra die beside a pair of dice that already show a good total.
Characters (match the attached reference sheets exactly):
- Tess Rook, scrappy researcher about twenty-one, fair rosy skin, pale-straw spiky hair, moss-green jacket with copper trim, brass goggles on her forehead, datapad
Environment:
minimal tabletop with dice and a small token for stress.
Mood:
tense but controlled.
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
