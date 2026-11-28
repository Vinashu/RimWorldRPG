# Chapter 09 art prompts — Greyhook Ridge

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 9. Chapter 9 is the Greyhook Ridge quickstart: the cast is the five pregenerated colonists, not the style-guide four.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch09_quickstart_01` | opener | new | P0 | raster |
| `ch09_premise_crash_01` | spot | new | P0 | raster |
| `ch09_first_choice_flow_01` | diagram | new | P0 | svg |
| `ch09_day_loop_01` | diagram | new | P0 | svg |
| `ch09_crash_site_vignette_01` | spot | new | P0 | raster |
| `ch09_night_threat_01` | spot | new | P0 | raster |

---

### ch09_quickstart_01 — Chapter 9 opener
- **File:** `art/chapter_art/ch09_quickstart_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Chapter 9: Greyhook Ridge"
- **Purpose:** Set the quickstart tone and the crash-survival premise.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md`; `prompts/Characters/Ivo Thorne — The Medic.md`; `prompts/Characters/Sana Voss — The Hunter.md` and, once made, `images/official_references/Marla Kade official references.png`, `images/official_references/Ivo Thorne official references.png`, `images/official_references/Sana Voss official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a shuttle wreck at the edge of a frozen forest with colonists scrambling to gather supplies: Marla and Ivo salvage crates while Sana scans the treeline for threats.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
- Sana Voss, hunter in her mid twenties, light olive skin, chestnut hair in two pinned braids, plum jacket with a bone scarf, long bolt-action rifle
Environment:
snow-dusted pines, scattered debris, low winter light.
Mood:
urgent, hopeful survival, not grimdark.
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

### ch09_premise_crash_01 — The crash premise
- **File:** `art/spot/ch09_premise_crash_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, before the line starting `**One-Sentence Goal**` "Quickstart Overview"
- **Purpose:** Reinforce the crash-site survival setup.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md`; `prompts/Characters/Ivo Thorne — The Medic.md` and, once made, `images/official_references/Marla Kade official references.png`, `images/official_references/Ivo Thorne official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small crashed shuttle fragment with smoke rising; Marla carries a crate and Ivo holds a medkit as they gather essentials.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
Environment:
frozen forest edge, minimal background.
Mood:
urgent but hopeful.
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

### ch09_first_choice_flow_01 — The first choice
- **File:** `art/diagrams/ch09_first_choice_flow_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_09_quickstart.md`, at the end of the section "The First Choice (Morning)"
- **Purpose:** Clarify the morning choice and its outcomes.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, The First Choice (Morning).
- **Note:** The older prompt called this the Dawn choice and used a different set of period names. Chapter 9 uses Morning, Afternoon, Evening and Night.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `The First Choice (Morning)`
  - `Repair the ruin`
  - `Build the lean-to`
  - `One capable lead rolls once under the storm`
  - `One helper who can contribute gives one Edge`
  - `Struggle: weak shelter`
  - `Success: sound shelter`
  - `Triumph: sound shelter and one free barricade`
- **Layout:** Two branches (Repair the ruin, Build the lean-to) merge into one roll box, which feeds a three-step outcome ladder on the right (Struggle, Success, Triumph).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `The First Choice (Morning)` in `chapter_09_quickstart.md`; `Repair the ruin` in `chapter_09_quickstart.md`; `Build the lean-to` in `chapter_09_quickstart.md`; `Roll once under the approaching storm` in `chapter_09_quickstart.md`; `One helper who can contribute gives one Edge` in `chapter_09_quickstart.md`; `On a Struggle mark weak shelter, on Success sound shelter, on Triumph sound shelter and one free barricade` in `chapter_09_quickstart.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch09_first_choice_flow_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch09_first_choice_flow_01`. No raster prompt is needed.

### ch09_day_loop_01 — The four-period day loop
- **File:** `art/diagrams/ch09_day_loop_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_09_quickstart.md`, before the line starting `**Common Actions**` "Periods and Actions"
- **Purpose:** Show the day loop at a glance.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, Periods and Actions.
- **Note:** The older prompt used a different set of period names. Chapter 9 uses Morning, Afternoon, Evening and Night.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Morning`
  - `Afternoon`
  - `Evening`
  - `Night`
  - `Each colonist chooses one major action per period`
- **Layout:** A clean horizontal timeline of four blocks with a looping arrow from Night back to Morning and the note underneath.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Morning, Afternoon, Evening, Night` in `chapter_09_quickstart.md`; `Each colonist chooses one major action per period` in `chapter_09_quickstart.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch09_day_loop_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch09_day_loop_01`. No raster prompt is needed.

### ch09_crash_site_vignette_01 — The crash site, top-down
- **File:** `art/spot/ch09_crash_site_vignette_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, at the end of the section "The Map"
- **Purpose:** A small cue for the terrain features of the crash site.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, The Map (treeline west, rock outcrop north, ruined shack east).
- **Note:** `images/TheCrashSite.png` already shows the whole valley and is linked above this spot. This one is a small terrain cue; make it only if the page needs it.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `a treeline to the west, a rock outcrop to the north, and a ruined shack to the east` in `chapter_09_quickstart.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a top-down mini terrain vignette of a shallow valley: a treeline on the west side, a rock outcrop on the north side and a ruined shack with three walls and a roof on the east side, a crashed shuttle fragment in the middle.
Characters:
- none
Environment:
map-style top-down mini scene; snow-dusted ground, minimal detail.
Mood:
informative, exploratory.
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

### ch09_night_threat_01 — The night threat
- **File:** `art/spot/ch09_night_threat_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "The Night Threat (Finale)"
- **Purpose:** Visually cue the two finale options: manhunters or raiders.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, The Night Threat (Option 1 Manhunter Pack, Option 2 Desperate Raiders).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Option 1 - Manhunter Pack` in `chapter_09_quickstart.md`; `Option 2 - Desperate Raiders` in `chapter_09_quickstart.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: two groups facing off at night with a faint campfire glow between them: a pack of feral dogs on one side and a few raiders on the other, shown as clean silhouettes.
Characters (match the attached reference sheets exactly):
- feral dogs and human raiders as dark silhouettes (original characters, not from the cast)
Environment:
minimal night backdrop, snowy ground.
Mood:
tense, decisive.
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
