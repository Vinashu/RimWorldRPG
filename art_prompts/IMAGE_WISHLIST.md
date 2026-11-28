# Image wishlist

**Production update, 28 November 2026.** All 66 wishlist PNGs are available at their listed paths. The 13 diagrams have editable SVGs in `art_prompts/diagrams_src/`. The manifest keeps the original `new` classification so the strict image checks still apply.

> **Read [ART_BRIEF.md](ART_BRIEF.md) first.** It is the single entry point for anyone (or any AI) producing art: workflow, exact output sizes, naming, character references, the text policy and the acceptance checklist. This file only lists the extra images.

This list holds the images worth adding **on top of** the planned set. The planned set (chapter openers, diagrams and spots for chapters 1–9 and the glossary) lives in `chapter_01_prompts.md` to `chapter_09_prompts.md`, `chapter_01_icons_flavor.md` and `glossary_prompts.md`. Produce the planned set first, then this list by priority.

**Priority.** **P1**: the book teaches or plays worse without it (16 images). **P2**: a clear readability or atmosphere gain (36). **P3**: nice to have (14).

**How the entries work.** Each entry is a block with its output file, class (size and format), status, where it goes in the book, which character references to attach, the rules source, and then either a complete prompt in a fenced block (copy it verbatim) or, for diagrams, exact `Labels` plus a Build line. `art_prompts/art_manifest.json` holds the same data for the scripts. Run `npm run art:check` after any edit.

**Placement.** Each entry names the chapter file and the exact heading it follows. After you drop a finished image in `art/` or `images/`, run `npm run art:wire` to link it into the chapter. The print edition then handles each folder automatically: `chapter_art` becomes the chapter banner, `icons` float in the text column, `spot`, `flavour` and `diagrams` sit at column width, and `portraits` and `storytellers` become round portraits.

## Not on this list, on purpose

- **Character sheet and base sheet previews.** They would be screenshots of `sheets/character_sheet.html` and `sheets/base_sheet.html`, which the sheets already are. Add them by hand if wanted.
- **Per-creature bestiary plates.** The earlier idea of one image per creature is replaced by four plate sheets (animals, insects, mechanoids, human threats), because a single image per group keeps the style and scale consistent.
- **A separate quickstart roll diagram.** Not needed: Chapter 9 reuses the Chapter 1 roll flow.

---

## Front matter, glossary and status icons

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `status_downed_01` | icon | new | P2 | raster |
| `status_captive_01` | icon | new | P2 | raster |
| `status_bleeding_01` | icon | new | P2 | raster |
| `status_burning_01` | icon | new | P2 | raster |
| `status_mental_break_01` | icon | new | P2 | raster |
| `status_stunned_01` | icon | new | P2 | raster |
| `back_cover` | cover | new | P3 | raster |
| `front_contents_01` | flavour | new | P3 | raster |

### status_downed_01 — Downed status icon
- **File:** `art/icons/status_downed_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a figure lying prone on its side, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### status_captive_01 — Captive status icon
- **File:** `art/icons/status_captive_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a figure with wrists bound in front, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### status_bleeding_01 — Bleeding status icon
- **File:** `art/icons/status_bleeding_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a single bold drop, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### status_burning_01 — Burning status icon
- **File:** `art/icons/status_burning_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a flame rising from a standing figure, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### status_mental_break_01 — Mental break status icon
- **File:** `art/icons/status_mental_break_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a head in profile with a crack running across it, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### status_stunned_01 — Stunned status icon
- **File:** `art/icons/status_stunned_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Small status icon for the glossary, the PDF and the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all six in one session. The glossary is generated and the sheets are HTML, so these are not auto-wired. Must stay readable at 6 mm.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: three small stars circling a head, in a flat circular badge; same badge style for all six.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### back_cover — Back cover
- **File:** `images/_RimWorld TTRPG Back Cover.png`
- **Class:** cover — 1536x2304 (2:3) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** Last page of the PDF, automatically, when the file `images/_RimWorld TTRPG Back Cover.png` exists.
- **Purpose:** A blurb panel and a hook for the print edition. The PDF exporter adds it as a last page automatically when this exact file name exists.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Leave the top third as calm sky for blurb text. Do not put text in the image.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: dusk over a small walled colony in a valley, smoke from a cook fire, a crashed shuttle half-buried on the ridge and three colonists on the wall looking at distant drop-pod streaks.
Characters (match the attached reference sheets exactly):
- three colonists on the wall seen from behind as small silhouettes (original characters)
Environment:
valley, ridge, wall, long shadows.
Mood:
hopeful but harsh.
Composition:
portrait 2:3, 1536x2304 px or larger, important content inside the middle 85% of the height (the page crops a little top and bottom).
No text, letters, numbers or logos anywhere.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### front_contents_01 — Contents page vignette
- **File:** `art/flavour/front_contents_01.png`
- **Class:** flavour — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** Bottom of the contents page of the PDF, automatically, when the file exists.
- **Purpose:** Breaks up the two text-only contents pages.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** The PDF exporter adds it at the bottom of the contents page automatically when this file exists.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a wide strip of colony life seen from above, like a skyline: a farm plot, a workbench, a bedroll, a turret and a muffalo in a row. Keep everything in the middle third of the frame, with plain backdrop above and below, because the page crops the image to a wide strip.
Characters:
- none
Environment:
plain light backdrop with soft edges.
Mood:
charming, tidy.
Composition:
small flavour panel, clear silhouettes, minimal background.
Landscape 3:2, 1536x1024 px or larger, subject kept in the middle 80% of the height. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

---

## Chapter 2 · Character Creation

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch02_passion_flame_01` | icon | new | P1 | raster |
| `ch02_burning_passion_01` | icon | new | P1 | raster |
| `ch02_incapable_groups_01` | diagram | new | P1 | svg |
| `viper` | portrait | new | P2 | raster |
| `renn` | portrait | new | P2 | raster |
| `brin` | portrait | new | P2 | raster |
| `vale` | portrait | new | P2 | raster |
| `ch02_addiction_doses_01` | spot | new | P3 | raster |
| `ch02_trait_cards_01` | flavour | new | P3 | raster |

### ch02_passion_flame_01 — Passion flame icon
- **File:** `art/icons/ch02_passion_flame_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, right after the heading "Passions"
- **Purpose:** RimWorld-style single-flame Passion icon. Shows Passion at a glance and can be reused on the character sheet.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Passions.
- **Note:** Make this and the Burning Passion icon as a matched pair (same line weight, same orange).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Burning Passion` in `chapter_02_character_creation.md`

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: one orange flame, drawn with a single bold outline.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch02_burning_passion_01 — Burning Passion icon
- **File:** `art/icons/ch02_burning_passion_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, right after the heading "Passions"
- **Purpose:** Burning Passion icon, the double-flame partner of the Passion icon.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Passions (+2 Mood for a Burning Passion).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `+2 Mood for a Burning Passion` in `chapter_02_character_creation.md`

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: two overlapping flames, brighter orange-red, with the same outline weight as the single flame.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch02_incapable_groups_01 — Incapable work groups
- **File:** `art/diagrams/ch02_incapable_groups_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `| Childhood |` "Incapable work"
- **Purpose:** The nine groups and the work each bars. Skilled Labor bars five skills and Dumb Labor bars none, which surprises readers.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 2, Incapable work (first table).
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Incapable work groups`
  - `Violent: Melee, Shooting, hunting, intimidation`
  - `Caring: Medical`
  - `Animals: Animals`
  - `Social: Social`
  - `Intellectual: Intellectual`
  - `Artistic: Artistic`
  - `Cooking: Cooking`
  - `Skilled Labor: Mining, Construction, Plants, Crafting, Cooking`
  - `Dumb Labor: bars no skill`
- **Layout:** Nine rounded tiles in a 3 by 3 grid, each with the group name as a heading and the barred work under it. Skilled Labor and Dumb Labor are tinted orange so they stand out. No icons are needed.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Melee, Shooting, hunting and intimidation` in `chapter_02_character_creation.md`; `Mining, Construction, Plants, Crafting, Cooking` in `chapter_02_character_creation.md`; `Bars no skill` in `chapter_02_character_creation.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch02_incapable_groups_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch02_incapable_groups_01`. No raster prompt is needed.

### viper — Viper portrait
- **File:** `art/portraits/viper.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `Viper's War Refugee` "Passions"
- **Purpose:** A face for a recurring rules-example character.
- **Attach these character refs:** `prompts/Characters/Viper — The Scout.md` and, once made, `images/official_references/Viper official references.png`
- **Note:** Attach the finished character reference sheet so the face matches.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Viper on a muted sage backdrop, calm expression, facing slightly left.
Characters (match the attached reference sheets exactly):
- Viper, caravan scout and sharpshooter, deep warm-brown skin, black locs tied with a red band, scar through the left eyebrow, sand duster over steel-gray armor, short-barrel shotgun with a laser sight
Mood:
friendly but characterful, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### renn — Renn portrait
- **File:** `art/portraits/renn.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `John is the Storyteller` "Chapter 2: Character Creation"
- **Purpose:** A face for a recurring rules-example character.
- **Attach these character refs:** `prompts/Characters/Renn — The Drifter.md` and, once made, `images/official_references/Renn official references.png`
- **Note:** Attach the finished character reference sheet so the face matches.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Renn on a muted sage backdrop, calm expression, facing slightly left.
Characters (match the attached reference sheets exactly):
- Renn, eighteen-year-old drifter, light beige skin, ash-brown chin-length waves, jaw scar, ash-gray pilot jacket with a dusty-rose scarf
Mood:
friendly but characterful, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### brin — Brin portrait
- **File:** `art/portraits/brin.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `Brin rolls childhood` "Four terms and an empty landing site"
- **Purpose:** A face for a recurring rules-example character.
- **Attach these character refs:** `prompts/Characters/Brin — The Builder-Orphan.md` and, once made, `images/official_references/Brin official references.png`
- **Note:** Attach the finished character reference sheet so the face matches.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Brin on a muted sage backdrop, calm expression, facing slightly left.
Characters (match the attached reference sheets exactly):
- Brin, broad industrial orphan builder (they), dark reddish-brown skin, black buzz cut, cheek scar, cobalt-blue overalls, big wrench
Mood:
friendly but characterful, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### vale — Vale portrait
- **File:** `art/portraits/vale.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `Vale has Abrasive` "Trait Notes"
- **Purpose:** A face for a recurring rules-example character.
- **Attach these character refs:** `prompts/Characters/Vale — The Negotiator.md` and, once made, `images/official_references/Vale official references.png`
- **Note:** Attach the finished character reference sheet so the face matches.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Vale on a muted sage backdrop, calm expression, facing slightly left.
Characters (match the attached reference sheets exactly):
- Vale, guarded guest negotiator in her late thirties, medium-brown skin, black bob with a white streak, charcoal coat with ice-blue trim, hand radio
Mood:
friendly but characterful, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch02_addiction_doses_01 — The doses in a pack
- **File:** `art/spot/ch02_addiction_doses_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, before the line starting `**Edge cases**` "Scars and Addictions"
- **Purpose:** Shows the rule that the generator names the drug and gives three doses.
- **Attach these character refs:** `prompts/Characters/Viper — The Scout.md` and, once made, `images/official_references/Viper official references.png`
- **Rules source:** Chapter 2, Scars and Addictions.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `arrive with 3 doses` in `chapter_02_character_creation.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Viper’s open pack on a crate: three small identical jars of dried leaf beside a worn medkit, her hand hesitating above them.
Characters (match the attached reference sheets exactly):
- Viper, caravan scout and sharpshooter, deep warm-brown skin, black locs tied with a red band, scar through the left eyebrow, sand duster over steel-gray armor, short-barrel shotgun with a laser sight
Environment:
minimal background; crate and pack.
Mood:
quiet, slightly uneasy. No drug-use glamour.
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

### ch02_trait_cards_01 — Trait card strip
- **File:** `art/flavour/ch02_trait_cards_01.png`
- **Class:** flavour — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_02_character_creation.md`, right after the heading "Step 4: Personality"
- **Purpose:** A visual hook for the long trait tables.
- **Attach these character refs:** none (no recurring character appears)

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: four tilted playing cards fanned out on a table, each with a simple bold emblem: a shield, an open hand, a flame and a jittery spiral.
Characters:
- none
Environment:
plain table, soft light.
Mood:
playful, tidy.
Card backs are muted and blank. The emblems are the only marks on the cards.
Composition:
small flavour panel, clear silhouettes, minimal background.
Landscape 3:2, 1536x1024 px or larger, subject kept in the middle 80% of the height. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

---

## Chapter 3 · Skills & Checks

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch03_skill_shooting_01` | icon | new | P2 | raster |
| `ch03_skill_melee_01` | icon | new | P2 | raster |
| `ch03_skill_construction_01` | icon | new | P2 | raster |
| `ch03_skill_mining_01` | icon | new | P2 | raster |
| `ch03_skill_cooking_01` | icon | new | P2 | raster |
| `ch03_skill_plants_01` | icon | new | P2 | raster |
| `ch03_skill_animals_01` | icon | new | P2 | raster |
| `ch03_skill_crafting_01` | icon | new | P2 | raster |
| `ch03_skill_artistic_01` | icon | new | P2 | raster |
| `ch03_skill_medical_01` | icon | new | P2 | raster |
| `ch03_skill_social_01` | icon | new | P2 | raster |
| `ch03_skill_intellectual_01` | icon | new | P2 | raster |
| `ch03_working_together_01` | spot | new | P3 | raster |

### ch03_skill_shooting_01 — Shooting skill icon
- **File:** `art/icons/ch03_skill_shooting_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Shooting (Dexterity)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a crosshair over a small circle, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_melee_01 — Melee skill icon
- **File:** `art/icons/ch03_skill_melee_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Melee (Vigor)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a knife with its blade pointing up, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_construction_01 — Construction skill icon
- **File:** `art/icons/ch03_skill_construction_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Construction (Vigor)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a hammer crossed with a plank, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_mining_01 — Mining skill icon
- **File:** `art/icons/ch03_skill_mining_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Mining (Vigor)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a pickaxe, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_cooking_01 — Cooking skill icon
- **File:** `art/icons/ch03_skill_cooking_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Cooking (Dexterity)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a cooking pot with steam, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_plants_01 — Plants skill icon
- **File:** `art/icons/ch03_skill_plants_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Plants (Mind)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a sprout with two leaves, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_animals_01 — Animals skill icon
- **File:** `art/icons/ch03_skill_animals_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Animals (Spirit)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a paw print, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_crafting_01 — Crafting skill icon
- **File:** `art/icons/ch03_skill_crafting_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Crafting (Dexterity)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a gear with a wrench through it, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_artistic_01 — Artistic skill icon
- **File:** `art/icons/ch03_skill_artistic_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Artistic (Spirit)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a paintbrush, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_medical_01 — Medical skill icon
- **File:** `art/icons/ch03_skill_medical_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Medical (Mind)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a plain cross, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_social_01 — Social skill icon
- **File:** `art/icons/ch03_skill_social_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Social (Spirit)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: two overlapping speech bubbles, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_skill_intellectual_01 — Intellectual skill icon
- **File:** `art/icons/ch03_skill_intellectual_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Intellectual (Mind)"
- **Purpose:** One icon per skill, reused on the character sheet and in the Skill List headings.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all twelve in one session. Approve the first one, then attach it as a style reference for the other eleven.

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: an open book with an atom above it, a single silhouette in the same line weight and two colours as the other skill icons.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch03_working_together_01 — Working together
- **File:** `art/spot/ch03_working_together_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_03_skills_and_checks.md`, right after the heading "Working together"
- **Purpose:** Assist and Aid: two colonists on one job.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md`; `prompts/Characters/Ivo Thorne — The Medic.md` and, once made, `images/official_references/Marla Kade official references.png`, `images/official_references/Ivo Thorne official references.png`
- **Rules source:** Chapter 3, Working together (Marla leads, Ivo holds the level).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Ivo spends the period holding the level while Marla works against the storm` in `chapter_03_skills_and_checks.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Ivo holds a spirit level steady against a roof beam while Marla drives a peg into it, a storm gathering in the sky behind them.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
Environment:
half-built wooden wall at the colony edge, a lamp hung nearby.
Mood:
practical teamwork.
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

---

## Chapter 4 · Survival & Combat

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch04_mood_bands_01` | diagram | new | P1 | svg |
| `ch04_downed_targets_01` | diagram | new | P1 | svg |
| `ch04_carry_off_01` | spot | new | P2 | raster |
| `ch04_condition_bane_cap_01` | diagram | new | P2 | svg |
| `ch04_break_minor_01` | spot | new | P2 | raster |
| `ch04_break_major_01` | spot | new | P2 | raster |
| `ch04_break_extreme_01` | spot | new | P2 | raster |
| `ch04_lane_board_01` | diagram | new | P2 | svg |
| `ch04_minimum_damage_01` | diagram | new | P3 | svg |
| `ch04_recreation_01` | spot | new | P3 | raster |

### ch04_mood_bands_01 — Mood bands and threshold shift
- **File:** `art/diagrams/ch04_mood_bands_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `At day end, record the following sources` "Mood and Stress"
- **Purpose:** The new Mood bands and the threshold shift each gives.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Mood and Stress (Renn: Pessimist and a Painful Scar).
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Threshold = 6 + Mood shift`
  - `Mood −6 or lower · shift −2`
  - `Mood −5 to −2 · shift −1`
  - `Mood −1 to +1 · shift 0`
  - `Mood +2 to +5 · shift +1`
  - `Mood +6 or higher · shift +2`
  - `Renn at −1: threshold 6`
- **Layout:** A vertical thermometer-style ladder of five bands from deep blue-gray (lowest Mood) through neutral sand to sage green (highest Mood). Each band carries its Mood range and shift. A small marker flag on the −1 to +1 band reads Renn at −1.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `−6 or lower|−5 to −2|−1 to +1|+2 to +5|+6 or higher` in `chapter_04_combat_and_survival.md`; `Threshold shift|−2|−1|0|+1|+2` in `chapter_04_combat_and_survival.md`; `Threshold = 6 + Mood shift` in `chapter_04_combat_and_survival.md`; `bring her to −1` in `chapter_04_combat_and_survival.md`; `Her threshold rises from 5 to 6` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_mood_bands_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_mood_bands_01`. No raster prompt is needed.

### ch04_downed_targets_01 — Who attacks the Downed
- **File:** `art/diagrams/ch04_downed_targets_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Carry Off.**` "Death and Downed"
- **Purpose:** The core RimWorld-fidelity change: raiders ignore a Downed colonist; Predators and Murderous Rage do not; human raiders Carry Off.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Death and Downed (Who attacks the Downed; Carry Off).
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Raiders ignore a Downed colonist`
  - `Predators keep attacking the Downed`
  - `A colonist in Murderous Rage keeps attacking too`
  - `Human raiders Carry Off when no colonist is standing`
  - `Carried off: Captive, then a rescue quest`
- **Layout:** Three panels with simple top-down tokens, each showing a Downed colonist: (1) a raider steps past toward a standing colonist, grey arrow; (2) a warg lunges at the casualty, red arrow; (3) with no colonist standing, a raider lifts the casualty toward the far edge, orange arrow. Panel titles are the first three labels, the fourth and fifth go under panel 3.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Enemies ignore Downed colonists and choose a standing target` in `chapter_04_combat_and_survival.md`; `a Predator` in `chapter_04_combat_and_survival.md`; `a colonist in Murderous Rage` in `chapter_04_combat_and_survival.md`; `Human raiders kidnap` in `chapter_04_combat_and_survival.md`; `as a Captive` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_downed_targets_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_downed_targets_01`. No raster prompt is needed.

### ch04_carry_off_01 — Carried off
- **File:** `art/spot/ch04_carry_off_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Field Tend under pressure.**` "Death and Downed"
- **Purpose:** Makes the kidnapping hook vivid.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Death and Downed (Carry Off).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Human raiders kidnap` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: at dusk, with every defender down, a tribal raider hauls a limp colonist over one shoulder toward the tree line while a relief party is just cresting the hill in the background, too late.
Characters (match the attached reference sheets exactly):
- a tribal raider in hide armour carrying an unconscious colonist in a plain jumpsuit (original characters, not from the cast)
Environment:
dusk, tree line, ridge, scattered dropped gear.
Mood:
urgent, not gory.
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

### ch04_condition_bane_cap_01 — Condition Banes cap at one
- **File:** `art/diagrams/ch04_condition_bane_cap_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Condition Banes cap at one.**` "Major Injuries"
- **Purpose:** Pain, Fatigued, withdrawal and Chain steps funnel into a single Bane.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Major Injuries (Condition Banes cap at one).
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Pain`
  - `Fatigued`
  - `Drug withdrawal`
  - `Chain step`
  - `At most one Bane on a roll`
  - `Cover, missing parts, Organ Damage and traits still count normally`
- **Layout:** Four small condition boxes on the left with arrows funnelling into one dark Bane disc on the right. The cap label sits on the disc; the last label runs underneath as a note.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Condition Banes cap at one.` in `chapter_04_combat_and_survival.md`; `Pain, Fatigued, drug withdrawal and Chain steps are Condition Banes` in `chapter_04_combat_and_survival.md`; `at most one Bane on a roll` in `chapter_04_combat_and_survival.md`; `Cover, missing parts, Organ Damage, traits and other sources still count normally` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_condition_bane_cap_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_condition_bane_cap_01`. No raster prompt is needed.

### ch04_break_minor_01 — Minor break: a Food Binge
- **File:** `art/spot/ch04_break_minor_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Minor Break**` "Panic Check (Mental Break)"
- **Purpose:** One vignette per break grade.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Panic Check: Minor table.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Food Binge` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a colonist sits on a crate devouring a pile of meals while others watch with raised eyebrows.
Characters (match the attached reference sheets exactly):
- colonists in plain work clothes (original characters, not from the cast; no faces needed beyond simple readable expressions)
Environment:
simple colony interior or yard, minimal background.
Mood:
comic in tone and readable, no gore.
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

### ch04_break_major_01 — Major break: a Tantrum
- **File:** `art/spot/ch04_break_major_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Major Break**` "Panic Check (Mental Break)"
- **Purpose:** One vignette per break grade.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Panic Check: Major table.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Tantrum` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a colonist kicks over a half-built wall, planks and sandbags tumbling, a friend jumping clear.
Characters (match the attached reference sheets exactly):
- colonists in plain work clothes (original characters, not from the cast; no faces needed beyond simple readable expressions)
Environment:
simple colony interior or yard, minimal background.
Mood:
comic in tone and readable, no gore.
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

### ch04_break_extreme_01 — Extreme break: Berserk
- **File:** `art/spot/ch04_break_extreme_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Extreme Break**` "Panic Check (Mental Break)"
- **Purpose:** One vignette per break grade.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Panic Check: Extreme table.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Berserk` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a colonist in a berserk rage, held back by two others, a dropped tool on the ground.
Characters (match the attached reference sheets exactly):
- colonists in plain work clothes (original characters, not from the cast; no faces needed beyond simple readable expressions)
Environment:
simple colony interior or yard, minimal background.
Mood:
comic in tone and readable, no gore.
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

### ch04_lane_board_01 — Lane board (play mat)
- **File:** `art/diagrams/ch04_lane_board_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_01_core.md`, before the line starting `**Edge cases**` "Range Bands"
- **Purpose:** A printable play mat for the Chapter 1 lane rule: tokens sit on numbered positions and distance is the difference between positions.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 1, Range Bands.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `0`
  - `1`
  - `2`
  - `3`
  - `4`
  - `5`
  - `6`
  - `Distance 0 · Melee`
  - `Distance 1 · Close`
  - `Distance 2 · Medium`
  - `Distance 3 or more · Far`
  - `Cover`
- **Layout:** A long horizontal lane of seven square positions numbered 0 to 6, each with an empty token circle, plus two cover icons (a sandbag stack and a wall) at positions 2 and 4. Under the lane a ruler legend maps distance to band. Landscape and printable.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `The distance is the absolute difference between positions` in `chapter_01_core.md`; `At distance 0 use Melee, 1 Close, 2 Medium, and 3 or more Far` in `chapter_01_core.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_lane_board_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_lane_board_01`. No raster prompt is needed.

### ch04_minimum_damage_01 — Minimum damage against armour
- **File:** `art/diagrams/ch04_minimum_damage_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**A knife against a Scyther.**` "Damage and Armor"
- **Purpose:** The knife against the Scyther example: armour stops a weak hit, a solid hit still costs 1 and a critical hit 2.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Damage and Armor (A knife against a Scyther).
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Knife: Damage 3`
  - `Scyther Armor 3`
  - `Weak hit: 1 − 3 = 0`
  - `Solid hit: 3 − 3 = 0, raised to 1`
  - `Critical hit: 4 − 3 = 1, raised to 2`
- **Layout:** Three knife-strike bars (weak, solid, critical) against one armour plate; the raised minimums are highlighted in orange.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `A Knife has Damage 3 and the Scyther Armor 3` in `chapter_04_combat_and_survival.md`; `A solid hit deals 3 − 3 = 0, raised to the minimum 1` in `chapter_04_combat_and_survival.md`; `A critical hit deals 4 − 3 = 1, raised to 2` in `chapter_04_combat_and_survival.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch04_minimum_damage_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch04_minimum_damage_01`. No raster prompt is needed.

### ch04_recreation_01 — Horseshoes outside the barracks
- **File:** `art/spot/ch04_recreation_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_04_combat_and_survival.md`, before the line starting `**Edge cases**` "Relieving Stress"
- **Purpose:** Recreation as routine work.
- **Attach these character refs:** `prompts/Characters/Viper — The Scout.md` and, once made, `images/official_references/Viper official references.png`
- **Rules source:** Chapter 4, Relieving Stress (Viper plays horseshoes).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `She spends the evening playing horseshoes` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Viper pitches horseshoes outside the barracks under an open sky while a pale colonist peeks out of a doorway.
Characters (match the attached reference sheets exactly):
- Viper, caravan scout and sharpshooter, deep warm-brown skin, black locs tied with a red band, scar through the left eyebrow, sand duster over steel-gray armor, short-barrel shotgun with a laser sight
- a pale colonist in the doorway (original character, not from the cast)
Environment:
colony yard, a low barracks, evening light.
Mood:
warm and restorative.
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

---

## Chapter 5 · Equipment & Economy

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch05_weapon_lineup_01` | diagram | new | P2 | plate+svg |
| `ch05_flak_vest_cover_01` | diagram | new | P2 | svg |
| `ch05_drug_shelf_01` | spot | new | P3 | raster |
| `ch05_packaged_meal_01` | icon | new | P3 | raster |
| `ch05_pemmican_01` | icon | new | P3 | raster |

### ch05_weapon_lineup_01 — Weapons by tech level
- **File:** `art/diagrams/ch05_weapon_lineup_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** text-free raster plate from the prompt below, then an SVG overlay with the exact labels (`npm run art:render`)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `### Weapon Stats` "Weapons"
- **Purpose:** Silhouettes of the book’s weapons grouped by tech level.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Melee Weapons and Ranged Weapons (Tech column).
- **Note:** The older wishlist put the Knife under Industrial. It is Neolithic 1.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Neolithic`
  - `Medieval`
  - `Industrial`
  - `Spacer`
  - `Club`
  - `Knife`
  - `Short Bow`
  - `Great Bow`
  - `Longsword`
  - `Revolver`
  - `Bolt-Action Rifle`
  - `Assault Rifle`
  - `Charge Rifle`
- **Layout:** Place the plate as the SVG background. Four tinted bands across the top: Neolithic over the first four weapons, Medieval over the longsword, Industrial over the next three, Spacer over the charge rifle. Each weapon name sits under its silhouette.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Club | 4 | 2 | 20 | 20 Wood/Stone | 20 | Neolithic 1` in `chapter_05_equipment.md`; `Knife | 3 | 2 | 30 | 15 Steel/Wood | 30 | Neolithic 1` in `chapter_05_equipment.md`; `Short Bow | 3 | Close | 2 | 20 | 20 Wood | 20 | Neolithic 1` in `chapter_05_equipment.md`; `Great Bow | 5 | Medium | 3 | 60 | 40 Wood | 40 | Neolithic 3` in `chapter_05_equipment.md`; `Longsword | 6 | 2 | 120 | 80 Steel | 80 | Medieval 3` in `chapter_05_equipment.md`; `Revolver | 4 | Close | 2 | 100 | 30 Steel, 2 Comp | 60 | Industrial 1` in `chapter_05_equipment.md`; `Bolt-Action Rifle | 6 | Far | 2 | 180 | 60 Steel, 3 Comp | 100 | Industrial 2` in `chapter_05_equipment.md`; `Assault Rifle | 5 | Medium | 2 | 350 | 70 Steel, 5 Comp | 180 | Industrial 4` in `chapter_05_equipment.md`; `Charge Rifle | 8 | Medium | 2 | 1000 | 50 Plasteel, 10 Comp | 300 | Spacer 2` in `chapter_05_equipment.md`

**Plate prompt (copy everything in the block; the labels are added later in the SVG):**

```text
Rulebook diagram background plate, clean infographic style,
simple shapes, limited colors, clean line art,
slightly desaturated muted palette, RimWorldRPG rulebook aesthetic.

Scene: a horizontal lineup of plain flat weapon silhouettes standing in a row on a light background, left to right in nine groups of equal height: a club, a knife, a short bow, a great bow, a longsword, a revolver, a bolt-action rifle, an assault rifle and a charge rifle. Leave a clear empty strip under every weapon and a clear band across the top for labels. Each weapon is a single flat colour with a thin outline; the first four are warm brown tones, the longsword steel gray, the next three dark gray, the charge rifle ice blue. Save as 2816x1536 (11:6) or larger.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch05_flak_vest_cover_01 — Flak Vest vital cover
- **File:** `art/diagrams/ch05_flak_vest_cover_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `Hats and coats grant` "Using the equipment list"
- **Purpose:** What a Flak Vest guards, and what it does not.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Using the equipment list (Vital cover); Armor Table.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Flak Vest: vital cover`
  - `Guards the neck, torso and internal organs`
  - `Does not guard the head`
  - `Major Injury roll of 7 or 8 (Organ Damage): reroll once and keep the second result`
- **Layout:** A front-view body outline built from simple shapes. The torso, neck and an inner organ outline are filled sage, the head is outlined only, arms and legs are pale. Callouts run from each zone to a label.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `A Flak Vest guards the neck, torso and internal organs, not the head` in `chapter_05_equipment.md`; `When a Major Injury roll shows 7 or 8 (Organ Damage), reroll it once and keep the second result` in `chapter_05_equipment.md`; `Flak Vest | 2 | - | 113` in `chapter_05_equipment.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch05_flak_vest_cover_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch05_flak_vest_cover_01`. No raster prompt is needed.

### ch05_drug_shelf_01 — The drug shelf
- **File:** `art/spot/ch05_drug_shelf_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_05_equipment.md`, before the line starting `**Example: Drugs**` "Drugs"
- **Purpose:** The four common drugs as recognisable items.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 5, Drugs (Smokeleaf, Wake-up, Go-Juice, Yayo).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Smokeleaf (15)` in `chapter_05_equipment.md`; `Wake-up (25)` in `chapter_05_equipment.md`; `Go-Juice (50)` in `chapter_05_equipment.md`; `Yayo (40)` in `chapter_05_equipment.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a crude shelf in a storeroom holding a bundle of dried-leaf joints, a small pill bottle, a vial of glowing orange liquid and a tin of white powder, set a little apart so each stands out as its own item.
Characters:
- none
Environment:
storeroom wall, dim warm light.
Mood:
matter-of-fact, slightly grimy.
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

### ch05_packaged_meal_01 — Packaged Meal icon
- **File:** `art/icons/ch05_packaged_meal_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Starting Supplies"
- **Purpose:** Simple meal quality, used in Chapter 9’s supplies.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, Starting Supplies (A Packaged Meal is Simple quality).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `A Packaged Meal is Simple quality` in `chapter_09_quickstart.md`

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a sealed foil survival pack with a small tear notch, with one filled pip above it to show a Simple quality meal.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch05_pemmican_01 — Pemmican icon
- **File:** `art/icons/ch05_pemmican_01.png`
- **Class:** icon — 1024x1024 (1:1), transparent or flat cream (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** Not wired automatically: see the note.
- **Purpose:** Poor meal quality (raw food or pemmican).
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 4, Core Needs (Poor: raw food or pemmican).
- **Note:** No heading in the book needs it yet. Optional: place it beside the meal-quality line in Chapter 4, Core Needs, with `![](../art/icons/ch05_pemmican_01.png)`.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Poor (raw food or pemmican)` in `chapter_04_combat_and_survival.md`

**Prompt (copy everything in the block):**

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.

Subject: a wrapped brick of pemmican tied with twine, with one empty pip above it to show a Poor quality meal.
One bold centred shape that fills about 80% of a square 1:1 canvas (1024x1024 px), on a transparent or flat cream (#f5f0e6) background.
No letters, no digits, no text, no drop shadow, readable at 15 mm.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

---

## Chapter 6 · Colony Management

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch06_colony_layout_01` | diagram | new | P1 | svg |
| `ch06_wrecked_facility_01` | spot | new | P2 | raster |

### ch06_colony_layout_01 — Starter colony layout
- **File:** `art/diagrams/ch06_colony_layout_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_06_colony.md`, before the line starting `| Facility` "Facilities (Rooms)"
- **Purpose:** A top-down plan of a small colony. Each room carries its Wealth points.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 6, Building Points and Defense Wealth tables.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Barracks · 2`
  - `Kitchen · 4`
  - `Workshop · 6`
  - `Research Lab · 8`
  - `Hospital · 8`
  - `Rec Room · 5`
  - `Sandbags · 0.5`
  - `Mini Turret · 5`
  - `Points count toward Wealth Score`
- **Layout:** A top-down plan on a 10 by 8 grid with clearly separated rooms drawn as rounded rectangles: Barracks, Kitchen, Workshop, Research Lab, Hospital and Rec Room inside a wall line; a few sandbags and one Mini Turret at the gate. An unlabelled farm patch sits outside the wall. Each room name is followed by its point value.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Barracks | 2` in `chapter_06_colony.md`; `Kitchen | 4` in `chapter_06_colony.md`; `Workshop | 6` in `chapter_06_colony.md`; `Research Lab | 8` in `chapter_06_colony.md`; `Hospital | 8` in `chapter_06_colony.md`; `Rec Room | 5` in `chapter_06_colony.md`; `Sandbags | 0.5` in `chapter_06_colony.md`; `Mini Turret | 5` in `chapter_06_colony.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch06_colony_layout_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch06_colony_layout_01`. No raster prompt is needed.

### ch06_wrecked_facility_01 — A wrecked facility
- **File:** `art/spot/ch06_wrecked_facility_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_06_colony.md`, at the end of the section "Construction Points (CP)"
- **Purpose:** The result of losing the field: a smashed workshop that needs half its Building CP to repair.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md`; `prompts/Characters/Brin — The Builder-Orphan.md` and, once made, `images/official_references/Marla Kade official references.png`, `images/official_references/Brin official references.png`
- **Rules source:** Chapter 8, Threat Points System (Losing the field).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `repaired for half its Building CP` in `chapter_08_storyteller.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: the morning after a raid: a workshop with a collapsed bench, scorched walls and scattered tools; Marla surveys it and Brin clears debris.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
- Brin, broad industrial orphan builder (they), dark reddish-brown skin, black buzz cut, cheek scar, cobalt-blue overalls, big wrench
Environment:
colony workshop interior and yard, early light.
Mood:
setback, determination.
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

---

## Chapter 7 · The Rim

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch07_insect_example_01` | spot | new | P2 | raster |
| `ch07_signal_console_01` | spot | new | P1 | raster |
| `ch07_human_threats_01` | spot | new | P2 | raster |
| `ch07_world_map_01` | diagram | new | P3 | svg |

### ch07_signal_console_01 — The mechanoid signal console
- **File:** `art/spot/ch07_signal_console_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, at the end of the section "Encounter roster"
- **Purpose:** The console at position 3, beside the drop site, shuts linked mechanoids down. It is the non-combat exit.
- **Attach these character refs:** `prompts/Characters/Tess Rook — The Researcher.md`; `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Tess Rook official references.png`, `images/official_references/Marla Kade official references.png`
- **Rules source:** Chapter 7, Encounter roster (Lancer / Scyther / Centipede row).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Guard the signal console at position 3, beside the drop site` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a drop-pod crater with a waist-high signal console beside it, cables running to a dormant Scyther; Tess crouches at the console screen while Marla stands guard.
Characters (match the attached reference sheets exactly):
- Tess Rook, scrappy researcher about twenty-one, fair rosy skin, pale-straw spiky hair, moss-green jacket with copper trim, brass goggles on her forehead, datapad
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Environment:
crater at dusk, scorched ground, the console lit.
Mood:
tense, clever.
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

### ch07_insect_example_01 — Insect plates
- **File:** `art/spot/ch07_insect_example_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Example: Insect**` "Insects"
- **Purpose:** Insects come only from an Infestation, so the plates sit in a hive scene.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Insects; Chapter 8, Threat Points System (insects arrive only through an Infestation).
- **Note:** Order left to right: megascarab, spelopede, megaspider. Do not label them.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `| Megascarab |` in `chapter_07_world.md`; `| Spelopede |` in `chapter_07_world.md`; `| Megaspider |` in `chapter_07_world.md`; `Insects arrive only through an Infestation or hive event, never as a raid` in `chapter_08_storyteller.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three insects emerging from a dark hive tunnel mouth at the edge of a rocky hill, left to right: a small megascarab, a mid-size spelopede and a big armoured megaspider, each clearly separated so the three silhouettes read at a glance.
Characters:
- none
Environment:
hive tunnel, glowing resin walls, rocky ground.
Mood:
creepy but not gory, readable.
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

### ch07_human_threats_01 — Human threat plates
- **File:** `art/spot/ch07_human_threats_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `**Edge cases**` "Human Threats"
- **Purpose:** Tribal Warrior, Pirate Gunner and Elite Mercenary side by side.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Human Threats.
- **Note:** Order left to right: Tribal Warrior, Pirate Gunner, Elite Mercenary (rising threat). Do not label them.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `| Tribal Warrior |` in `chapter_07_world.md`; `| Pirate Gunner |` in `chapter_07_world.md`; `| Elite Mercenary |` in `chapter_07_world.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: three standing figures ordered left to right by threat: a tribal warrior with an ikwa short spear and hide armour, a pirate gunner with a rifle and patchwork flak, and an elite mercenary in marine-style armour with a charge rifle.
Characters (match the attached reference sheets exactly):
- original human raiders, not from the cast
Environment:
plain muted backdrop, a simple faction emblem painted on the ground at each pair of feet (shapes only).
Mood:
serious but stylised.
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

### ch07_world_map_01 — World map sketch
- **File:** `art/diagrams/ch07_world_map_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_07_world.md`, before the line starting `| Biome` "Biomes"
- **Purpose:** A hex map showing biomes and faction settlements at the travel scale.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 7, Biomes and Major Factions; Chapter 1, Caravan Movement.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Temperate Forest`
  - `Arid Shrubland / Desert`
  - `Boreal Forest / Tundra`
  - `Tropical Rainforest`
  - `Mountain`
  - `Civil Outlander Union`
  - `Rough Pig Union`
  - `Savage Tribe`
  - `The Shattered Empire`
  - `Pirate Gangs`
  - `1 hex is roughly 1 day of travel`
- **Layout:** A hex grid of about seven by five hexes tinted by biome (five tints), five settlement markers each with its faction name, and a dotted caravan route across several hexes. Legend with the scale in a corner.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `| Temperate Forest |` in `chapter_07_world.md`; `| Mountain |` in `chapter_07_world.md`; `Civil Outlander Union` in `chapter_07_world.md`; `Pirate Gangs` in `chapter_07_world.md`; `1 Hex is roughly 1 day of travel` in `chapter_01_core.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch07_world_map_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch07_world_map_01`. No raster prompt is needed.

---

## Chapter 8 · The Storyteller

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `ch08_cassandra_01` | portrait | new | P1 | raster |
| `ch08_randy_01` | portrait | new | P1 | raster |
| `ch08_phoebe_01` | portrait | new | P1 | raster |
| `ch08_raid_legality_01` | diagram | new | P2 | svg |
| `ch08_losing_field_01` | spot | new | P2 | raster |
| `ch08_rescue_quest_01` | spot | new | P3 | raster |

### ch08_cassandra_01 — Cassandra Classic portrait
- **File:** `art/storytellers/ch08_cassandra_01.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, right after the heading "Cassandra Classic"
- **Purpose:** Each Storyteller persona gets a face, as in the game’s storyteller picker.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all three in one session and attach the first as a style reference for the others.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of a composed woman with a steady gaze, dark hair swept back and a faint rising-arc motif woven into her collar, an original character on a matching muted backdrop with a soft oval frame feel.
Characters (match the attached reference sheets exactly):
- Cassandra Classic: a composed woman with a steady gaze, dark hair swept back and a faint rising-arc motif woven into her collar (original character)
Mood:
characterful and friendly; unified palette and line work across all three portraits; none may copy the RimWorld game portraits.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch08_randy_01 — Randy Random portrait
- **File:** `art/storytellers/ch08_randy_01.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, right after the heading "Randy Random"
- **Purpose:** Each Storyteller persona gets a face, as in the game’s storyteller picker.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all three in one session and attach the first as a style reference for the others.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of a grinning man in a loud patterned shirt with small dice charms on a cord, an original character on a matching muted backdrop with a soft oval frame feel.
Characters (match the attached reference sheets exactly):
- Randy Random: a grinning man in a loud patterned shirt with small dice charms on a cord (original character)
Mood:
characterful and friendly; unified palette and line work across all three portraits; none may copy the RimWorld game portraits.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch08_phoebe_01 — Phoebe Chillax portrait
- **File:** `art/storytellers/ch08_phoebe_01.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, right after the heading "Phoebe Chillax"
- **Purpose:** Each Storyteller persona gets a face, as in the game’s storyteller picker.
- **Attach these character refs:** none (no recurring character appears)
- **Note:** Make all three in one session and attach the first as a style reference for the others.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of a relaxed woman with a cup of tea in her hands and a soft wave pattern on her scarf, an original character on a matching muted backdrop with a soft oval frame feel.
Characters (match the attached reference sheets exactly):
- Phoebe Chillax: a relaxed woman with a cup of tea in her hands and a soft wave pattern on her scarf (original character)
Mood:
characterful and friendly; unified palette and line work across all three portraits; none may copy the RimWorld game portraits.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch08_raid_legality_01 — What makes a raid legal
- **File:** `art/diagrams/ch08_raid_legality_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_08_storyteller.md`, before the line starting `| Wealth` "Threat Points System"
- **Purpose:** The raid composition rules as a one-glance checklist.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Threat Points System.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `A legal raid`
  - `Use one roster group`
  - `Insects only from an Infestation, never a raid`
  - `Days 1–30: at most one Lancer and one Predator`
  - `Below Wealth 75: at most one Veteran, no Elite or Boss`
  - `Wealth 75 or more: up to two Veteran or higher`
  - `Mechanoid raids land with the signal console at position 3`
  - `Enemies on the field: no more than the active PCs`
- **Layout:** A clipboard-style checklist with seven tick boxes, one rule per line, a short heading on top.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Use one roster group` in `chapter_08_storyteller.md`; `Insects arrive only through an Infestation or hive event, never as a raid` in `chapter_08_storyteller.md`; `field at most one Lancer and at most one Predator` in `chapter_08_storyteller.md`; `Below Wealth 75 field at most one Veteran token and no Elite or Boss token` in `chapter_08_storyteller.md`; `From Wealth 75 field up to two tokens of Veteran or higher` in `chapter_08_storyteller.md`; `Every mechanoid raid lands with its signal console at position 3` in `chapter_08_storyteller.md`; `Cap simultaneous enemies at the number of active PCs` in `chapter_08_storyteller.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch08_raid_legality_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch08_raid_legality_01`. No raster prompt is needed.

### ch08_losing_field_01 — Losing the field
- **File:** `art/spot/ch08_losing_field_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, at the end of the section "Threat Points System"
- **Purpose:** Colonists withdraw as raiders loot. Carries the Captive and Wealth-loss consequences.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Threat Points System (Losing the field).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `The raiders wreck one facility or defense of the Storyteller` in `chapter_08_storyteller.md`; `A Captive is held alive at the raiders` in `chapter_08_storyteller.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: night, seen from the treeline: colonists drag a wounded ally away while raiders pry open a storeroom. On the right, a raider pulls a bound colonist toward the edge of the frame on a canvas groundsheet.
Characters (match the attached reference sheets exactly):
- colonists in plain work clothes and raiders in patchwork armour (original characters, not from the cast)
Environment:
colony edge at night, firelight, storeroom door.
Mood:
loss with a promise of return.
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

### ch08_rescue_quest_01 — Rescue quest
- **File:** `art/spot/ch08_rescue_quest_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_08_storyteller.md`, before the line starting `**2. Trade Request**` "Quest Types"
- **Purpose:** A captive at the raider camp, as a quest hook.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 8, Quest Types (Rescue Mission).
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `A faction member is captured or injured` in `chapter_08_storyteller.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a raider camp at dawn: a captive colonist sits tied to a post near a smouldering fire, with silhouettes of rescuers on the ridge above.
Characters (match the attached reference sheets exactly):
- a captive colonist in a plain jumpsuit and raiders in patchwork armour (original characters, not from the cast)
Environment:
camp tents, fire pit, ridge line.
Mood:
hopeful tension.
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

---

## Chapter 9 · Greyhook Ridge

| Id | Class | Status | Priority | Method |
| --- | --- | --- | --- | --- |
| `marla_kade` | portrait | new | P1 | raster |
| `ivo_thorne` | portrait | new | P1 | raster |
| `sana_voss` | portrait | new | P1 | raster |
| `oren_pell` | portrait | new | P1 | raster |
| `tess_rook` | portrait | new | P1 | raster |
| `ch09_finale_lane_01` | diagram | new | P1 | svg |
| `ch09_pregen_cards_01` | diagram | new | P2 | svg |
| `ch09_cheat_sheet_01` | flavour | new | P3 | raster |
| `ch09_bell_gate_01` | spot | new | P3 | raster |

### marla_kade — Marla Kade pregen portrait
- **File:** `art/portraits/marla_kade.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Marla Kade - Tough Builder"
- **Purpose:** A new-style pregen portrait that matches the art bible. It replaces the old 2:3 portrait, which the PDF crops to a circle at the chest.
- **Attach these character refs:** `prompts/Characters/Marla Kade — The Builder.md` and, once made, `images/official_references/Marla Kade official references.png`
- **Replaces:** `images/old/MarlaKade.png` (art_wire swaps the link when the new file exists)
- **Note:** Make all five in one session so the backdrop and line weight match. Attach the finished reference sheet.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Marla Kade on a muted frozen-forest backdrop tint, three-quarter view, calm and characterful.
Characters (match the attached reference sheets exactly):
- Marla Kade, tough builder in her early forties, deep ebony skin, cropped silver-streaked coils, maroon jacket, welding visor on her forehead, fiddle strapped to a toolkit satchel
Mood:
friendly, determined, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ivo_thorne — Ivo Thorne pregen portrait
- **File:** `art/portraits/ivo_thorne.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Ivo Thorne - Calm Medic"
- **Purpose:** A new-style pregen portrait that matches the art bible. It replaces the old 2:3 portrait, which the PDF crops to a circle at the chest.
- **Attach these character refs:** `prompts/Characters/Ivo Thorne — The Medic.md` and, once made, `images/official_references/Ivo Thorne official references.png`
- **Replaces:** `images/old/IvoThorne.png` (art_wire swaps the link when the new file exists)
- **Note:** Make all five in one session so the backdrop and line weight match. Attach the finished reference sheet.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Ivo Thorne on a muted frozen-forest backdrop tint, three-quarter view, calm and characterful.
Characters (match the attached reference sheets exactly):
- Ivo Thorne, calm medic in his late fifties, fair skin, silver-white combed-back hair, round spectacles, oatmeal and sage coat, wooden spoon in the breast pocket, medkit strap
Mood:
friendly, determined, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### sana_voss — Sana Voss pregen portrait
- **File:** `art/portraits/sana_voss.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Sana Voss - Bloodlust Hunter"
- **Purpose:** A new-style pregen portrait that matches the art bible. It replaces the old 2:3 portrait, which the PDF crops to a circle at the chest.
- **Attach these character refs:** `prompts/Characters/Sana Voss — The Hunter.md` and, once made, `images/official_references/Sana Voss official references.png`
- **Replaces:** `images/old/SanaVoss.png` (art_wire swaps the link when the new file exists)
- **Note:** Make all five in one session so the backdrop and line weight match. Attach the finished reference sheet.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Sana Voss on a muted frozen-forest backdrop tint, three-quarter view, calm and characterful.
Characters (match the attached reference sheets exactly):
- Sana Voss, hunter in her mid twenties, light olive skin, chestnut hair in two pinned braids, plum jacket with a bone scarf, long bolt-action rifle
Mood:
friendly, determined, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### oren_pell — Oren Pell pregen portrait
- **File:** `art/portraits/oren_pell.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Oren Pell - Smooth Talker (Optional 4th)"
- **Purpose:** A new-style pregen portrait that matches the art bible. It replaces the old 2:3 portrait, which the PDF crops to a circle at the chest.
- **Attach these character refs:** `prompts/Characters/Oren Pell — The Trader.md` and, once made, `images/official_references/Oren Pell official references.png`
- **Replaces:** `images/old/OrenPell.png` (art_wire swaps the link when the new file exists)
- **Note:** Make all five in one session so the backdrop and line weight match. Attach the finished reference sheet.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Oren Pell on a muted frozen-forest backdrop tint, three-quarter view, calm and characterful.
Characters (match the attached reference sheets exactly):
- Oren Pell, smooth trader in his mid thirties, warm golden-tan skin, black waves, thin mustache, mustard jacket, wide-brim hat, trade satchel
Mood:
friendly, determined, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### tess_rook — Tess Rook pregen portrait
- **File:** `art/portraits/tess_rook.png`
- **Class:** portrait — 1024x1024 (1:1), head and shoulders (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Tess Rook - Scrappy Researcher (Optional 5th)"
- **Purpose:** A new-style pregen portrait that matches the art bible. It replaces the old 2:3 portrait, which the PDF crops to a circle at the chest.
- **Attach these character refs:** `prompts/Characters/Tess Rook — The Researcher.md` and, once made, `images/official_references/Tess Rook official references.png`
- **Replaces:** `images/old/TessRook.png` (art_wire swaps the link when the new file exists)
- **Note:** Make all five in one session so the backdrop and line weight match. Attach the finished reference sheet.

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: head-and-shoulders portrait of Tess Rook on a muted frozen-forest backdrop tint, three-quarter view, calm and characterful.
Characters (match the attached reference sheets exactly):
- Tess Rook, scrappy researcher about twenty-one, fair rosy skin, pale-straw spiky hair, moss-green jacket with copper trim, brass goggles on her forehead, datapad
Mood:
friendly, determined, not grimdark.
Composition:
head-and-shoulders portrait, square 1:1, 1024x1024 px or larger, face centred a little above the middle, shoulders cut by the bottom edge,
plain muted backdrop, everything important inside the inscribed circle (the page crops it to a circle). No text.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch09_finale_lane_01 — Night finale lane
- **File:** `art/diagrams/ch09_finale_lane_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P1
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_09_quickstart.md`, before the line starting `### Option 1 - Manhunter Pack` "The Night Threat (Finale)"
- **Purpose:** The finale as a lane board: camp, stock pen with gate, far bell and the safe exit one band away.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, The Night Threat (Finale), Option 1.
- **Note:** `images/TheCrashSite.png` shows the whole valley, not the fight.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Camp · bedrolls and fire`
  - `Stock pen and gate`
  - `Far bell`
  - `Safe exit one band away`
  - `First pair of dogs at Close`
  - `The rest mill at the pen`
- **Layout:** A top-down night board drawn as a numbered lane of squares: the camp with bedrolls and a fire at one end, the stock pen with its gate in the middle, a bell on a post at the far end, a marked safe-exit square one band from the camp. Two dog tokens sit at Close, the rest cluster at the pen. Dark blue-gray ground with warm fire light.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `State a safe exit one band away` in `chapter_09_quickstart.md`; `Start the first pair at Close` in `chapter_09_quickstart.md`; `The rest mill at the pen` in `chapter_09_quickstart.md`; `opening the stock gate and ringing the far bell` in `chapter_09_quickstart.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch09_finale_lane_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch09_finale_lane_01`. No raster prompt is needed.

### ch09_pregen_cards_01 — Pregen cards (blank frames)
- **File:** `art/diagrams/ch09_pregen_cards_01.png`
- **Class:** diagram — 2816x1536 (11:6), rendered from SVG (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P2
- **Method:** SVG built from `art_prompts/templates/diagram_template.svg`, rendered with `npm run art:render` (text is exact)
- **Place:** `chapters/chapter_09_quickstart.md`, at the end of the section "Pregenerated Colonists (3–5)"
- **Purpose:** Printable cut-out card frames for the pregens. The stat lines stay in the book; these frames are for table notes.
- **Attach these character refs:** none (no recurring character appears)
- **Rules source:** Chapter 9, Pregenerated Colonists.
- **Labels (exact, every one must appear in the diagram and no other number or rule word may):**
  - `Vigor`
  - `Dexterity`
  - `Mind`
  - `Spirit`
  - `Skills`
  - `Passions`
  - `Incapable`
  - `Gear`
  - `HP`
  - `Mood`
  - `Stress`
- **Layout:** Five vertical cards side by side in a 5-up print layout. Each card has an empty portrait circle at the top, an empty name banner, four attribute boxes, a skills area, a Passions row with two empty flame shapes, an Incapable box, a gear line, and tracks for HP, Mood and Stress. Field names only, no values.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `Passions:` in `chapter_09_quickstart.md`; `Incapable:` in `chapter_09_quickstart.md`; `Gear:` in `chapter_09_quickstart.md`; `Skills:` in `chapter_09_quickstart.md`; `Attributes:` in `chapter_09_quickstart.md`

**Build.** Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/ch09_pregen_cards_01.svg`, replace the labels with the exact strings above, keep text at 80 px or larger, then run `npm run art:render -- ch09_pregen_cards_01`. No raster prompt is needed.

### ch09_cheat_sheet_01 — Cheat sheet header strip
- **File:** `art/flavour/ch09_cheat_sheet_01.png`
- **Class:** flavour — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Storyteller Cheat Sheet"
- **Purpose:** A visual signpost for the Storyteller Cheat Sheet page.
- **Attach these character refs:** `prompts/Characters/Jax — The Hunter.md` and, once made, `images/official_references/Jax official references.png`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: a Storyteller’s hand-drawn style desk strip: a folded map, a handful of dice, event tokens and a pencil, seen from above.
Characters (match the attached reference sheets exactly):
- no figures; hands optional
Environment:
plain table, soft light.
Mood:
organised, friendly.
Composition:
small flavour panel, clear silhouettes, minimal background.
Landscape 3:2, 1536x1024 px or larger, subject kept in the middle 80% of the height. No text, letters or numbers.
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo

```

### ch09_bell_gate_01 — The bell and the gate
- **File:** `art/spot/ch09_bell_gate_01.png`
- **Class:** spot — 1536x1024 (3:2) or larger (see ART_BRIEF.md §3)
- **Status:** new (produced) · **Priority:** P3
- **Method:** raster image model (no text in the image)
- **Place:** `chapters/chapter_09_quickstart.md`, right after the heading "Option 1 - Manhunter Pack"
- **Purpose:** The open-the-gate-and-ring-the-bell exit is a key choice.
- **Attach these character refs:** `prompts/Characters/Sana Voss — The Hunter.md` and, once made, `images/official_references/Sana Voss official references.png`
- **Rules source:** Chapter 9, Option 1 - Manhunter Pack.
- **Verify (strings that must stay in the cited chapter; `npm run art:check` enforces them):** `opening the stock gate and ringing the far bell` in `chapter_09_quickstart.md`

**Prompt (copy everything in the block):**

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.

Scene: Sana swings open a rough stock-pen gate with one hand while pulling the cord of a bell on a post with the other, dogs bunched at the far end of the pen.
Characters (match the attached reference sheets exactly):
- Sana Voss, hunter in her mid twenties, light olive skin, chestnut hair in two pinned braids, plum jacket with a bone scarf, long bolt-action rifle
Environment:
night, snow, a fence and a bell post.
Mood:
tense, clever.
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

---

## Production order

1. Make the nine missing character reference sheets (ART_BRIEF.md, step 1).
2. Make every **P0 new** and **P0 regenerate** entry in `chapter_05_prompts.md` to `chapter_09_prompts.md`, and replace the five stale diagrams: `ch02_term_sequence_02`, `ch03_skill_point_bands_02`, `ch03_edge_bane_map_02`, `ch04_panic_check_flow_02`, `ch04_combat_loop_ap_02`.
3. Then this list: **P1** first: Mood bands, who attacks the Downed, Passion icons, the Incapable chart, the colony layout, the signal console, the three Storyteller portraits, the five pregen portraits and the finale lane.
4. Then P2, then P3.
5. After each batch: `npm run art:wire`, `npm run art:check -- --images`, `npm run pdf`, and look at the pages.
