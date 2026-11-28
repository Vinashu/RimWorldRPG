# Chapter 04 art prompts — Survival & Combat

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 4. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch04_survival_combat_01` | opener | existing | P0 | raster |
| `ch04_panic_check_flow_02` | diagram | regenerate | P0 | svg |
| `ch04_combat_loop_ap_02` | diagram | regenerate | P0 | svg |
| `ch04_critical_effects_01` | diagram | existing | P0 | svg |
| `ch04_core_needs_01` | spot | existing | P0 | raster |
| `ch04_stress_die_01` | spot | existing | P0 | raster |
| `ch04_spending_ap_01` | spot | existing | P0 | raster |
| `ch04_ambushes_01` | spot | existing | P0 | raster |

---

### ch04_survival_combat_01 — Chapter 4 opener
- **File:** `art/chapter_art/ch04_survival_combat_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, right after the heading "Chapter 4: Survival & Combat"
- **Purpose:** Establish the survival and combat tone and stakes.
- **Attach these character refs:** `prompts/Characters/Jax — The Hunter.md`; `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Jax official references.png`, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: two colonists defend a scrappy colony edge while one treats a wounded ally nearby: Jax aims from low cover, Rurik braces beside him, Mira tends a wound.
Characters (match the attached reference sheets exactly):
- Jax, shooter in patchwork armor with a rifle
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
sandbags, simple barricade, modular wall pieces, light dust in the air.
Mood:
hopeful survival, tense but not grimdark.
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

### ch04_panic_check_flow_02 — Panic Check flow
- **File:** `art/diagrams/ch04_panic_check_flow_02.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** regenerate (the existing file shows stale rules or the wrong content) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Minor Break**` "Panic Check (Mental Break)"
- **Purpose:** Show how Stress triggers a Panic Check and how the roll maps to the break grades.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Panic Check (Mental Break); Mood and Stress.
- **Note:** `ch04_panic_check_flow_01.png` was made from the old rule (a plain d6 roll with different bands). Do not use it. It is not linked in the chapter.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Trigger: a Stress Die shows 1 after an action`
  - `Trigger: scene end, Stress rose and still meets the Threshold`
  - `Threshold = 6 + Mood shift`
  - `Roll 1d10 + (Stress − Threshold)`
  - `3 or less: Anxious, keep your Stress`
  - `4–7: Minor Break`
  - `8–10: Major Break`
  - `11+: Extreme Break`
  - `Then roll 1d6 on that break table`
  - `Finish a break: gain Catharsis, Stress resets to 0`
- **Layout:** Left-to-right flow: the two triggers merge into the roll box, which branches into a four-step result ladder on the right (Anxious, Minor, Major, Extreme). The Catharsis note sits under the ladder.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Roll 1d10 + (Stress − Threshold)` in `chapter_04_combat_and_survival.md`; `At 3 or less, mark Anxious` in `chapter_04_combat_and_survival.md`; `4–7 roll a Minor Break, 8–10 Major, 11+ Extreme` in `chapter_04_combat_and_survival.md`; `Roll 1d6 on the named table` in `chapter_04_combat_and_survival.md`; `gain Catharsis and reset Stress to 0` in `chapter_04_combat_and_survival.md`; `Threshold = 6 + Mood shift` in `chapter_04_combat_and_survival.md`; `a Stress Die showed 1` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_panic_check_flow_02.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_panic_check_flow_02`. No raster prompt is needed.

### ch04_combat_loop_ap_02 — Combat turn flow and Action Points
- **File:** `art/diagrams/ch04_combat_loop_ap_02.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** regenerate (the existing file shows stale rules or the wrong content) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, at the end of the section "Turns and Rounds"
- **Purpose:** Show initiative, alternating turns and where the four Action Points go.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Initiative; Turns and Rounds; Action Points (AP).
- **Note:** `ch04_combat_loop_ap_01.png` was made from an older team-by-team turn loop. Turns now alternate one character at a time. Do not use the old image. It is not linked in the chapter.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Initiative: roll one d10 for the whole encounter`
  - `6–10: the players choose the first colonist`
  - `1–5: the Storyteller chooses the first enemy`
  - `The opening side picks one ready character`
  - `That character takes a whole turn`
  - `Then play passes to the other side`
  - `Every turn starts with 4 AP`
  - `One Attack action per turn`
  - `Move: 1 AP`
  - `Aim: 1 AP`
  - `Take Cover: 1 AP`
  - `Attack: the weapon’s AP (default 2)`
- **Layout:** Top: the initiative box splitting into two start branches. Middle: a two-box loop (one side acts, then the other) with a return arrow. Bottom or right: a turn card reading 4 AP with the four action chips.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `one ordinary d10 for the whole encounter` in `chapter_04_combat_and_survival.md`; `On 6–10 the players choose the first colonist to act` in `chapter_04_combat_and_survival.md`; `On 1–5 the Storyteller chooses the first enemy` in `chapter_04_combat_and_survival.md`; `The opening side chooses one ready participant` in `chapter_04_combat_and_survival.md`; `starts their turn with 4 AP` in `chapter_04_combat_and_survival.md`; `Take one Attack action per turn` in `chapter_04_combat_and_survival.md`; `The default is 2 AP` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_combat_loop_ap_02.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_combat_loop_ap_02`. No raster prompt is needed.

### ch04_critical_effects_01 — Critical hits and conditions
- **File:** `art/diagrams/ch04_critical_effects_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Make the cover reduction and the three conditions scannable.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Damage and Armor step 4; Critical Effects and Conditions.
- **Note:** Already produced but not linked, because the chapter has a table for these. Optional.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Triumph: reduce cover one step`
  - `Heavy → Light → None`
  - `Stunned: next turn, 0 AP`
  - `Slowed: each move costs 1 extra AP`
  - `Paralyzed: no actions or movement`
- **Layout:** A Critical Hit box feeding a three-step cover ladder on the left; three condition cards stacked on the right.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Heavy → Light → None` in `chapter_04_combat_and_survival.md`; `Mark the next turn spent, with 0 AP` in `chapter_04_combat_and_survival.md`; `Each movement action costs 1 extra AP` in `chapter_04_combat_and_survival.md`; `No actions or movement` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_critical_effects_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_critical_effects_01`. No raster prompt is needed.

### ch04_core_needs_01 — Daily survival needs
- **File:** `art/spot/ch04_core_needs_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, at the end of the section "Core Needs"
- **Purpose:** Break up the needs table with a simple picture of daily survival.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md` and, once made, `images/official_references/Rurik official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Rurik eats a simple meal on a stool beside a bed and a small heater.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
Environment:
minimal interior corner with a bed, a stool and a tiny heater; uncluttered background.
Mood:
quiet, practical survival.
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

### ch04_stress_die_01 — The Stress Die shows a 1
- **File:** `art/spot/ch04_stress_die_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, at the end of the section "Stress Die"
- **Purpose:** Show the Stress Die triggering a Panic Check.
- **Attach these character refs:** `prompts/Characters/Oren Pell — The Trader.md` and, once made, `images/official_references/Oren Pell official references.png`
- **Note:** The existing image shows Mira rolling a die labelled Stress. The chapter example is Oren. Optional remake as `_02`.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Oren rolls a single d6 on a crate; the die shows one pip, and he looks tense but composed.
Characters (match the attached reference sheets exactly):
- Oren Pell, smooth trader in his mid thirties, warm golden-tan skin, black waves, thin mustache, mustard jacket, wide-brim hat, trade satchel
Environment:
minimal tabletop with a small token for stress.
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

### ch04_spending_ap_01 — One turn of four AP
- **File:** `art/spot/ch04_spending_ap_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, at the end of the section "Action Points (AP)"
- **Purpose:** Anchor Move, Take Cover and Attack in one turn.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Marla Kade official references.png`
- **Note:** The existing image shows Jax. The chapter example is Marla. Optional remake as `_02`.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Marla dashes toward a low sandbag wall, drops behind it and fires her rifle in one clear action beat.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Environment:
simple sandbag cover and open ground; minimal background.
Mood:
focused, tactical.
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

### ch04_ambushes_01 — Scouting ahead for an ambush
- **File:** `art/spot/ch04_ambushes_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** existing (already produced; keep unless the note says otherwise) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, at the end of the section "Ambushes"
- **Purpose:** Illustrate scouting and ambush risk on a caravan.
- **Attach these character refs:** `prompts/Characters/Sana Voss — The Hunter.md`; `prompts/Characters/Rurik — The Rugged Colonist.md` and, once made, `images/official_references/Sana Voss official references.png`, `images/official_references/Rurik official references.png`
- **Note:** The existing image shows Tala. The chapter example is Sana. Optional remake as `_02`.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small caravan pauses while Sana scouts ahead and spots distant movement along a ridge; Rurik holds a pack animal’s lead in the background.
Characters (match the attached reference sheets exactly):
- Sana Voss, hunter in her mid twenties, light olive skin, chestnut hair in two pinned braids, plum jacket with a bone scarf, long bolt-action rifle
- Rurik, rugged colonist with short beard and tool belt
Environment:
simple world-map style terrain with a faint path; minimal background.
Mood:
alert, exploratory.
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
