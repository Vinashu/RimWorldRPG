# Chapter 02 art prompts — Character Creation

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 2. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch02_character_creation_01` | opener | existing | P0 | raster |
| `ch02_lifepath_overview_01` | diagram | existing | P0 | svg |
| `ch02_term_sequence_02` | diagram | regenerate | P0 | svg |
| `ch02_mental_break_threshold_01` | diagram | existing | P0 | svg |
| `ch02_lifepath_theme_01` | spot | existing | P0 | raster |
| `ch02_attributes_assignment_01` | spot | existing | P0 | raster |
| `ch02_childhood_roll_01` | spot | existing | P0 | raster |
| `ch02_first_term_example_01` | spot | existing | P0 | raster |
| `ch02_arrival_scenarios_01` | spot | existing | P0 | raster |

---

### ch02_character_creation_01 — Chapter 2 opener
- **File:** `art/chapter_art/ch02_character_creation_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, right after the heading "Chapter 2: Character Creation"
- **Purpose:** Establish the character-creation tone and the lifepath focus.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md`; `prompts/Characters/Tala — The Engineer.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`, `images/official_references/Tala official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three colonists reviewing character dossiers and gear on a makeshift table, hinting at their pasts and future roles: Rurik scans a profile card, Mira points at a data tablet, Tala holds a starter kit.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
- Tala, engineer with utility backpack and gloves
Environment:
colony planning nook with scattered blank papers, dice and a simple holo-screen showing only abstract shapes; minimal background.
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

### ch02_lifepath_overview_01 — Lifepath overview
- **File:** `art/diagrams/ch02_lifepath_overview_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `**Edge cases**` "Lifepath Overview"
- **Purpose:** Flowchart of the six lifepath steps.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Lifepath Overview.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `1 · Assign Attributes`
  - `2 · Choose or roll a Childhood`
  - `3 · Take 1–4 Terms of Adulthood`
  - `4 · Roll Personality traits`
  - `5 · Optional: swap one trait for a Neutral/Mixed trait`
  - `6 · Choose an Arrival Scenario as a group`
- **Layout:** Single-column vertical flow of six rounded boxes joined by arrows; the numbers sit in orange circles at the left.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Assign Attributes.` in `chapter_02_character_creation.md`; `Choose or roll a Childhood.` in `chapter_02_character_creation.md`; `Take 1–4 Terms of Adulthood.` in `chapter_02_character_creation.md`; `Roll Personality traits.` in `chapter_02_character_creation.md`; `Optionally swap one trait for a Neutral/Mixed trait.` in `chapter_02_character_creation.md`; `Choose an Arrival Scenario as a group.` in `chapter_02_character_creation.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch02_lifepath_overview_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch02_lifepath_overview_01`. No raster prompt is needed.

### ch02_term_sequence_02 — Term sequence
- **File:** `art/diagrams/ch02_term_sequence_02.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** regenerate (the existing file shows stale rules or the wrong content) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `**Edge cases**` "Term Sequence"
- **Purpose:** Show the term loop, the Survival roll and what the red Story Die adds.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Term Sequence.
- **Note:** `ch02_term_sequence_01.png` was made from an older prompt that used a DC 12 roll and had the red 1 and 10 effects the wrong way round. Do not use it. It is not linked in the chapter.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `1 · Choose a career`
  - `2 · Roll Survival: Base Die + red Story Die + career Attribute`
  - `12 or more: Promotion, take the next title`
  - `11 or less: Hard years, roll 1d6 on the Mishap table`
  - `Red die 1: Twist, also roll a positive trait (Table A)`
  - `Red die 10: Complication, also roll a negative trait (Table B)`
  - `4 · Gain skills: +5 to each of two skills`
  - `5 · Roll a separate event d10`
  - `6 · Age: after terms three and four, remove 5 skill points`
  - `Each skill holds 0–30 points`
- **Layout:** Left-to-right loop. Steps 1 and 2 on the left, a two-way split (12 or more / 11 or less) in the middle with the two red-die callouts under it, then steps 4, 5 and 6 on the right. A thin arrow returns from the end to step 1.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Choose a career.` in `chapter_02_character_creation.md`; `Total of 12 or more` in `chapter_02_character_creation.md`; `Total of 11 or less` in `chapter_02_character_creation.md`; `Roll one positive trait on Table A` in `chapter_02_character_creation.md`; `Roll one negative trait on Table B` in `chapter_02_character_creation.md`; `Add 5 points to each` in `chapter_02_character_creation.md`; `Roll a separate event d10` in `chapter_02_character_creation.md`; `remove 5 points from skills of your choice` in `chapter_02_character_creation.md`; `0–30 points` in `chapter_02_character_creation.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch02_term_sequence_02.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch02_term_sequence_02`. No raster prompt is needed.

### ch02_mental_break_threshold_01 — Mental Break Threshold gauge
- **File:** `art/diagrams/ch02_mental_break_threshold_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `**Edge cases**` "Mental Break Threshold"
- **Purpose:** Make the stress threshold trigger easy to scan.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Mental Break Threshold; Chapter 4, Mood and Stress.
- **Note:** The existing image shows a threshold of 6 only. The rule now adds the Mood shift (threshold = 6 + Mood shift). Optional remake as `_02` with the labels below.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Stress 0 to 10`
  - `Default threshold: 6 Stress`
  - `Scene end, Stress rose and at or above the threshold: Panic Check`
  - `Traits can raise or lower the threshold`
  - `Mood shifts it: threshold = 6 + Mood shift`
- **Layout:** A horizontal gauge with eleven ticks (0 to 10), the tick at 6 highlighted orange and a bracket from 6 upward. Two note cards under the gauge.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Default Threshold: 6 Stress before the` in `chapter_02_character_creation.md`; `Traits in Tables A and B can increase or decrease the threshold` in `chapter_02_character_creation.md`; `Threshold = 6 + Mood shift` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch02_mental_break_threshold_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch02_mental_break_threshold_01`. No raster prompt is needed.

### ch02_lifepath_theme_01 — No blank slate
- **File:** `art/spot/ch02_lifepath_theme_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, right after the heading "Chapter 2: Character Creation"
- **Purpose:** Reinforce the no-blank-slate lifepath theme.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md` and, once made, `images/official_references/Rurik official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Rurik beside a small crate that holds a few symbolic items of a mixed past: a faded uniform patch, a makeshift tool and an old datapad.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
Environment:
minimal background; a small table or crate.
Mood:
reflective but hopeful.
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

### ch02_attributes_assignment_01 — Choosing Attributes
- **File:** `art/spot/ch02_attributes_assignment_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, at the end of the section "Step 1: Attributes"
- **Purpose:** Visualise assigning the Attribute array on a character sheet.
- **Attach these character refs:** `prompts/Characters/Renn — The Drifter.md` and, once made, `images/official_references/Renn official references.png`
- **Note:** The older prompt asked for bar labels on the sheet, which image models garble. If the existing image has garbled lettering, remake as `_02` with this prompt (blank sheet, no writing). The chapter example now follows Renn.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Renn sits at a table filling in a blank character sheet with a pencil; four short bars on the sheet are filled to different lengths.
Characters (match the attached reference sheets exactly):
- Renn, eighteen-year-old drifter, light beige skin, ash-brown chin-length waves, jaw scar, ash-gray pilot jacket with a dusty-rose scarf
Environment:
minimal background; tabletop with the sheet and pencil, a couple of dice.
Mood:
focused, collaborative.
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

### ch02_childhood_roll_01 — Rolling a Childhood
- **File:** `art/spot/ch02_childhood_roll_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, at the end of the section "Step 2: Childhood"
- **Purpose:** Anchor the Childhood roll table with a quick visual cue.
- **Attach these character refs:** `prompts/Characters/Tala — The Engineer.md` and, once made, `images/official_references/Tala official references.png`
- **Note:** The older prompt asked for a table card titled Childhood, which image models garble. Remake as `_02` if the existing card text looks wrong.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Tala rolls a d10 beside a plain table card of short ruled lines (blank lines only) and looks at where the die lands.
Characters (match the attached reference sheets exactly):
- Tala, engineer with utility backpack and gloves
Environment:
minimal background; small tabletop with dice and the card.
Mood:
curious, exploratory.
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

### ch02_first_term_example_01 — Renn’s first term
- **File:** `art/spot/ch02_first_term_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `### Scars and Addictions` "Step 3: Adulthood (Terms)"
- **Purpose:** Show the feel of a career term and the Survival roll.
- **Attach these character refs:** `prompts/Characters/Renn — The Drifter.md` and, once made, `images/official_references/Renn official references.png`
- **Note:** The existing image shows Jax. The chapter example is Renn the Drifter earning the title Vagabond. Optional remake as `_02`.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Renn on a rugged frontier trail, checking a small survival pack and glancing at a worn drifter badge pinned to her jacket.
Characters (match the attached reference sheets exactly):
- Renn, eighteen-year-old drifter, light beige skin, ash-brown chin-length waves, jaw scar, ash-gray pilot jacket with a dusty-rose scarf
Environment:
minimal background; frontier terrain hints.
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

### ch02_arrival_scenarios_01 — Choosing an Arrival Scenario
- **File:** `art/spot/ch02_arrival_scenarios_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `**Edge cases**` "Step 6: Arrival Scenario"
- **Purpose:** Make the scenario choice feel tangible.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md`; `prompts/Characters/Tala — The Engineer.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`, `images/official_references/Tala official references.png`
- **Note:** Chapter 2 has the [Art:] brief for this image but no image line, so it stays out of the book until `npm run art:wire -- --write` links it.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Rurik, Mira and Tala in a small huddle pointing at a simple map with four distinct tokens: a crashed drop pod, a crate of gold bars, a hide tent and a lone empty-handed figure.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
- Tala, engineer with utility backpack and gloves
Environment:
minimal background; tabletop with a map and tokens.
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
