# Chapter 05 art prompts — Equipment & Economy

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It holds the output sizes, naming, character refs, the text policy and the acceptance checklist. Every entry below is already assembled: copy the fenced block as the prompt. Do not paraphrase or shorten it. Diagram entries are built as SVG instead; follow their Build line.

Planned art for Chapter 5. Chapter opener needed: yes.

Status: **existing** means the file was already produced (keep it unless its note says otherwise); **regenerate** means the existing file is stale or wrong and must be replaced; **new** means it has not been made yet. Priority: **P0** is the planned set (produce first), then P1, P2, P3 from the wishlist.

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch05_equipment_economy_01` | opener | new | P0 | raster |
| `ch05_market_value_01` | diagram | new | P0 | svg |
| `ch05_trading_prices_01` | diagram | new | P0 | svg |
| `ch05_quality_ladder_01` | diagram | new | P0 | svg |
| `ch05_economy_gear_01` | spot | new | P0 | raster |
| `ch05_grenade_blast_01` | spot | new | P0 | raster |
| `ch05_armor_reduces_damage_01` | spot | new | P0 | raster |
| `ch05_prosthetic_fitting_01` | spot | new | P0 | raster |

---

### ch05_equipment_economy_01 — Chapter 5 opener
- **File:** `art/chapter_art/ch05_equipment_economy_01.png`
- **Class:** opener — 1536x1024 (3:2) or larger; 16:9 also accepted (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, right after the heading "Chapter 5: Equipment & Economy"
- **Purpose:** Establish the tools-and-trade tone of the chapter.
- **Attach these character refs:** `prompts/Characters/Rurik — The Rugged Colonist.md`; `prompts/Characters/Mira — The Medic.md`; `prompts/Characters/Tala — The Engineer.md` and, once made, `images/official_references/Rurik official references.png`, `images/official_references/Mira official references.png`, `images/official_references/Tala official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: colonists trading gear at a simple colony stockpile table with visible weapons, medicine and silver coins: Rurik inspects a crate, Mira holds a medicine pack, Tala counts silver.
Characters (match the attached reference sheets exactly):
- Rurik, rugged colonist with short beard and tool belt
- Mira, medic/researcher in a light sci-fi coat holding a tablet/scanner
- Tala, engineer with utility backpack and gloves
Environment:
scrappy storage area, stacked crates, minimal background.
Mood:
practical, resource-focused, hopeful survival.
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

### ch05_market_value_01 — Market value of an unlisted craft
- **File:** `art/diagrams/ch05_market_value_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `| Stockpile unit` "Market Value"
- **Purpose:** Make the market value rule instantly scannable.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Market Value (the Knife row of the Melee Weapons table is the worked example).
- **Note:** The older prompt used 60 Steel and 100 CP. Use the Knife instead, because its listed value of 30 comes out of the same rule.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Market value of an unlisted craft`
  - `The materials’ Silver values`
  - `+ half the required CP`
  - `then apply quality`
  - `Example: Knife`
  - `15 Steel = 15 Silver`
  - `30 CP ÷ 2 = 15`
  - `Value 30 Silver`
  - `CP pays for labour and is never currency at the stall`
- **Layout:** A single-line equation across the top (materials + half the CP, then quality), with a worked-example card for the Knife underneath: two small boxes adding up to the final value.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `add its materials' Silver values and half its required CP` in `chapter_05_equipment.md`; `CP pays for labour on the project and is never a currency at the stall` in `chapter_05_equipment.md`; `Knife | 3 | 2 | 30 | 15 Steel/Wood | 30` in `chapter_05_equipment.md`; `Ore | Mine | Five Steel or five Blocks | 5` in `chapter_05_equipment.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch05_market_value_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch05_market_value_01`. No raster prompt is needed.

### ch05_trading_prices_01 — Trading prices
- **File:** `art/diagrams/ch05_trading_prices_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `| Relationship` "Trading Prices"
- **Purpose:** Clarify the base buy and sell rates, the Social bonus and the limits.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Trading Prices.
- **Note:** The older prompt said the Social bonus reaches plus or minus 40%. The chapter caps the bonus at 40 points but then applies limits (neutral 105% / 90%, ally 100% / 95%), so the real range is much smaller.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `A willing Neutral trader sells at 140% of value`
  - `and buys at 60% of value`
  - `Each Social point improves both rates by 2 points, up to 40 points`
  - `Neutral limits: you pay at least 105%, you sell for at most 90%`
  - `Ally: another 10 points, limits 100% and 95%`
  - `Hostile factions decline ordinary trade`
- **Layout:** Two bars side by side (the trader sells at 140, the trader buys at 60) with a bonus arrow pushing each toward 100, stopping at a limit marker. A small two-row table of limits under the bars.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `buys from the colony at 60% of value and sells at 140%` in `chapter_05_equipment.md`; `Improve each rate by 2 percentage points per Social point, up to 40 points of improvement` in `chapter_05_equipment.md`; `Neutral | 105% | 90%` in `chapter_05_equipment.md`; `Ally | 100% | 95%` in `chapter_05_equipment.md`; `Hostile factions decline ordinary trade` in `chapter_05_equipment.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch05_trading_prices_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch05_trading_prices_01`. No raster prompt is needed.

### ch05_quality_ladder_01 — Crafting quality ladder
- **File:** `art/diagrams/ch05_quality_ladder_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `**Edge cases**` "Crafting Quality Roll"
- **Purpose:** Show the Tier to Quality mapping at a glance.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Crafting Quality Roll.
- **Note:** The older prompt called the top step Critical and used wrong value multipliers. Use the table below: it is Triumph with a total of 22 or more.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Tier 1 (11 or lower) · Normal · standard stats`
  - `Tier 2 (12–16) · Good · +1 Damage or +1 Armor`
  - `Tier 3 (17+) · Masterwork · +2, value ×1.5`
  - `Triumph, total 22+ · Legendary · +3, value ×2, gains Art/Name`
- **Layout:** A vertical ladder of four steps rising from Normal to Legendary, each with its quality name large and the bonus beside it.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Tier 1 (11-) | Normal | Standard stats.` in `chapter_05_equipment.md`; `Tier 2 (12–16) | Good | +1 Damage (Weapons) or +1 Armor (Apparel)` in `chapter_05_equipment.md`; `Tier 3 (17+) | Masterwork | +2 to the same equipment rating. Value ×1.5` in `chapter_05_equipment.md`; `Triumph, total 22+ | Legendary | +3 to the same equipment rating. Value ×2. Gain Art/Name.` in `chapter_05_equipment.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch05_quality_ladder_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch05_quality_ladder_01`. No raster prompt is needed.

### ch05_economy_gear_01 — Basic gear on a crate
- **File:** `art/spot/ch05_economy_gear_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, right after the heading "Economy"
- **Purpose:** Add a visual anchor for tools and trade.
- **Attach these character refs:** `prompts/Characters/Oren Pell — The Trader.md` and, once made, `images/official_references/Oren Pell official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a small pile of basic gear laid out on a crate: a knife, a parka and a few silver coins, with Oren’s hands sorting them.
Characters (match the attached reference sheets exactly):
- Oren Pell’s hands only (warm golden-tan skin, mustard cuff); no full figure needed
Environment:
minimal stockpile corner; simple background.
Mood:
practical, resourceful.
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

### ch05_grenade_blast_01 — Grenade blast on a combat map
- **File:** `art/spot/ch05_grenade_blast_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `| Grenade` "Grenades"
- **Purpose:** Visualise the area blast without gore.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Grenades (the blast hits up to three figures).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `up to three figures` in `chapter_05_equipment.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a top-down combat map tile with a stylised ring of dust and sparks and three small round tokens inside the ring.
Characters:
- none
Environment:
minimal combat map tile with a faint grid.
Mood:
technical, instructional.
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

### ch05_armor_reduces_damage_01 — Armour reduces damage
- **File:** `art/spot/ch05_armor_reduces_damage_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, at the end of the section "Armor Basics"
- **Purpose:** Show armour reducing damage in a simple picture.
- **Attach these character refs:** none (no recurring character appears)

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a thick arrow-shaped strike hits a flak vest on a stand and only a thin sliver of it gets through the other side.
Characters:
- none
Environment:
minimal infographic-style spot, no characters.
Mood:
clean, instructional.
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

### ch05_prosthetic_fitting_01 — Fitting a prosthetic
- **File:** `art/spot/ch05_prosthetic_fitting_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (not produced yet) · **Priority:** P0 (planned set, produce first)
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, at the end of the section "Bionics and Implants"
- **Purpose:** Reinforce the idea of prosthetics upgrading colonists.
- **Attach these character refs:** `prompts/Characters/Ivo Thorne — The Medic.md` and, once made, `images/official_references/Ivo Thorne official references.png`
- **Rules source:** Chapter 5, Bionics and Implants (Prosthetic Arm, Bionic Eye).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Prosthetic Arm` in `chapter_05_equipment.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Ivo fits a sleek prosthetic arm to a seated colonist; a parts tray beside them holds a small bionic eye.
Characters (match the attached reference sheets exactly):
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
- a seated colonist receiving the arm (original character, not from the cast)
Environment:
small medbay corner; minimal background.
Mood:
hopeful, clinical, not grimdark.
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
