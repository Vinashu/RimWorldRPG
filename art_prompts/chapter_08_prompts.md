# Chapter 08 art prompts — The Storyteller

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 8. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch08_storyteller_01` | opener | new | P0 | raster |
| `ch08_pacing_split_01` | diagram | new | P0 | svg |
| `ch08_personas_timeline_01` | diagram | new | P0 | svg |
| `ch08_threat_points_01` | diagram | new | P0 | svg |
| `ch08_storyteller_role_01` | spot | new | P0 | raster |
| `ch08_event_cards_01` | spot | new | P0 | raster |
| `ch08_quest_types_01` | spot | new | P0 | raster |

---

### ch08_storyteller_01 — Chapter 8 opener
- **File:** `art/chapter_art/ch08_storyteller_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, right after the heading "Chapter 8: The Storyteller (GM Section)"
- **Purpose:** Set the Storyteller-as-director tone and inspire confident facilitation.
- **Attach these character refs:** `prompts/Characters/Jax — The Hunter.md`; `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Jax official references.png`, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a Storyteller figure (Jax) stands over a simple colony map placing event tokens while Rurik and Mira react off to the side.
Characters (match the attached reference sheets exactly):
- Jax, shooter in patchwork armor with a rifle
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
minimal tabletop with a map, dice and event tokens; soft light.
Mood:
focused, dramatic, not grimdark.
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

### ch08_pacing_split_01 — Colony Phase and Crisis Phase
- **File:** `art/diagrams/ch08_pacing_split_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_08_storyteller.md`, before the line starting `**Example: Pacing**` "Pacing and Tone"
- **Purpose:** Show the 60/40 balance of colony and crisis play.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Pacing and Tone.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Colony Phase · 60%`
  - `Crisis Phase · 40%`
  - `Colony Phase (downtime): 3–7 in-game days per session`
  - `Crisis Phase (events): 1–2 hours of real-time play`
  - `Aim for 60/40 (colony/crisis)`
- **Layout:** One stacked bar split 60 to 40 (sage and orange), with the two time notes beneath their halves.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `3–7 in-game days per session` in `chapter_08_storyteller.md`; `1–2 hours of real-time play` in `chapter_08_storyteller.md`; `Aim for 60/40 (colony/crisis)` in `chapter_08_storyteller.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch08_pacing_split_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch08_pacing_split_01`. No raster prompt is needed.

### ch08_personas_timeline_01 — Storyteller event cadence
- **File:** `art/diagrams/ch08_personas_timeline_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_08_storyteller.md`, before the line starting `**Example: Phoebe**` "Phoebe Chillax"
- **Purpose:** Compare the event rhythm of Cassandra, Randy and Phoebe.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Storyteller Personas.
- **Note:** Phoebe now has fixed On windows; the older prompt only gave her a gap.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Cassandra Classic · events every 4–6 days`
  - `Days 1–10: Minor only`
  - `Days 11–20: Minor and Major`
  - `Day 21 on: all types, weighted by wealth`
  - `Randy Random · event check every 2–3 days`
  - `d20: 1–5 Minor, 19 Major, 20 Extreme at Wealth 50 or above`
  - `Phoebe Chillax · events every 8–12 days`
  - `Days 1–12: Minor only`
  - `One Major in each On window: days 13–20, 29–36, 45–52, then every 16 days`
- **Layout:** Three side-by-side or stacked mini timelines, one per persona, with their cadence marks (steady ramp, random spikes, long gaps with highlighted windows).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Events every 4–6 days` in `chapter_08_storyteller.md`; `Days 1–10: Minor events only` in `chapter_08_storyteller.md`; `Days 11–20: Mix of Minor and Major events` in `chapter_08_storyteller.md`; `Roll for an event every 2–3 days` in `chapter_08_storyteller.md`; `20: Extreme at Wealth 50 or above, otherwise Major` in `chapter_08_storyteller.md`; `Events every 8–12 days` in `chapter_08_storyteller.md`; `Days 1–12: Minor events only` in `chapter_08_storyteller.md`; `days 13–20, 29–36, 45–52, and every 16 days after` in `chapter_08_storyteller.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch08_personas_timeline_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch08_personas_timeline_01`. No raster prompt is needed.

### ch08_threat_points_01 — Wealth to raid budget to enemies
- **File:** `art/diagrams/ch08_threat_points_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_08_storyteller.md`, before the line starting `During days 1–30` "Threat Points System"
- **Purpose:** Show Wealth Score becoming a raid budget that buys enemy tokens.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Threat Points System; Chapter 7, Encounter roster.
- **Note:** The older prompt omitted the days 1–30 reduction.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Wealth Score`
  - `Days 1–30: budget is three quarters of Wealth, rounded down (at least 15, or Wealth if lower)`
  - `Day 31 on: budget is whole Wealth`
  - `Raid Points per token`
  - `Tribal Warrior · 5`
  - `Pirate Gunner · 10`
  - `Elite Mercenary · 25`
  - `Lancer · 15`
  - `Scyther · 20`
  - `Centipede · 60`
- **Layout:** Left to right: Wealth Score box, an arrow into a budget box with the two rules, then a token strip with the six costs.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `budget three quarters of Wealth rounded down, with a minimum budget of 15 or current Wealth, whichever is lower` in `chapter_08_storyteller.md`; `From day 31 use whole Wealth rounded down` in `chapter_08_storyteller.md`; `Tribal Warrior / Pirate Gunner / Elite Mercenary | 5 / 10 / 25` in `chapter_07_world.md`; `Lancer / Scyther / Centipede | 15 / 20 / 60` in `chapter_07_world.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch08_threat_points_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch08_threat_points_01`. No raster prompt is needed.

### ch08_storyteller_role_01 — Director of drama
- **File:** `art/spot/ch08_storyteller_role_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, at the end of the section "Your Role as Storyteller"
- **Purpose:** Reinforce the director-of-drama idea.
- **Attach these character refs:** `prompts/Characters/Jax — The Hunter.md`; `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md` and, once made, `images/official_references/Jax official references.png`, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Jax gestures over a map while Rurik and Mira react to an event token that has just been placed.
Characters (match the attached reference sheets exactly):
- Jax, shooter in patchwork armor with a rifle
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
Environment:
minimal tabletop with a map and tokens.
Mood:
engaged, dramatic, constructive.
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

### ch08_event_cards_01 — Minor, Major and Extreme events
- **File:** `art/spot/ch08_event_cards_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, at the end of the section "Extreme Events"
- **Purpose:** A visual anchor for the three event tiers.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** The chapter has its [Art:] brief at the end of Extreme Events, which is where art_wire places it.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three event cards fanned out on a table, getting larger left to right: a small card with a crate emblem, a larger card with a skull emblem and the largest with a lightning bolt emblem.
Characters:
- none
Environment:
minimal tabletop background.
Mood:
informative, playful tension.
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

### ch08_quest_types_01 — The four quest types
- **File:** `art/spot/ch08_quest_types_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, at the end of the section "Quest Types"
- **Purpose:** Visually cue the four quest types.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Quest Types (Rescue Mission, Trade Request, Raid Assistance, Artifact Recovery).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Rescue Mission` in `chapter_08_storyteller.md`; `Trade Request` in `chapter_08_storyteller.md`; `Raid Assistance` in `chapter_08_storyteller.md`; `Artifact Recovery` in `chapter_08_storyteller.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: four plain quest emblems in a row on a table, left to right: an open hand (rescue), a crate (trade), a shield (raid aid) and an ancient glowing chip (artifact).
Characters:
- none
Environment:
minimal background.
Mood:
clear, instructional.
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
