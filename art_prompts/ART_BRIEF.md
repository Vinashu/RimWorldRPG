# Art brief — read this first

This is the single entry point for producing art for the RimWorld RPG book, by hand or with an AI. Open it before `IMAGE_WISHLIST.md` or any `chapter_NN_prompts.md`. If anything below disagrees with an older note elsewhere, this file wins.

**The plan in one paragraph.** There are 147 images planned (106 new, 5 to regenerate because the old file is stale, 36 already produced). Every image has a block in a prompt file with its exact output file, class, size, place in the book, character references, and either a complete prompt or exact diagram labels. `art_manifest.json` holds the same data for the scripts, and `npm run art:check` fails if the two drift apart.

**Production update, 28 November 2026.** All 66 wishlist images and all nine rules-cast reference sheets are on disk. The counts above describe the original production plan. Run `npm run art:check -- --verbose` for the current file inventory.

## 0. The six rules

1. **Copy the prompt block verbatim.** Entries are already assembled (header + content + negative block). Do not paraphrase, shorten or "improve" them.
2. **No text in raster images.** Illustrations and icons contain no letters, digits, captions or logos. Image models garble them.
3. **Diagrams are built, not painted.** Every diagram is an SVG with exact labels, rendered to PNG by `npm run art:render`. A raster plate is allowed only as a text-free background.
4. **Every number comes from the chapter.** Each diagram and rules-bearing entry names its rules source and carries `Verify` strings that must still appear in that chapter. If a chapter changes, the entry changes.
5. **Attach the character references.** Any entry that lists characters needs their reference sheets attached, plus one or two style anchors (section 5).
6. **Use the exact file name and folder.** Wrong names or sizes do not print, or print badly. Check with `npm run art:check -- --images` before you finish.

## 1. Where everything is

| File | What it is |
| --- | --- |
| `art_prompts/ART_BRIEF.md` | This file. |
| `art_prompts/chapter_01_prompts.md` to `chapter_09_prompts.md`, `chapter_01_icons_flavor.md`, `glossary_prompts.md` | The **planned set** (priority P0): openers, diagrams, spots, icons per chapter. |
| `art_prompts/IMAGE_WISHLIST.md` | Extra images (P1 to P3) on top of the planned set. |
| `art_prompts/art_manifest.json` | Machine-readable plan: files, classes, sizes, character refs, wiring, verify strings, labels. |
| `art_prompts/templates/diagram_template.svg` | Starting point for every diagram. |
| `art_prompts/diagrams_src/` | Where you save each diagram as `<id>.svg` (create the folder when you make the first one). |
| `art_prompts/plates/` | Optional text-free raster plates for diagrams that need illustrated parts (create it when needed). |
| `prompts/Characters/` | One reference-sheet prompt per recurring character, and `_CAST_OVERVIEW.md`. |
| `images/official_references/` | The finished character reference sheets, named `<Name> official references.png`. |
| `ART_STYLE_GUIDE.md` | The art bible: look, palette, the original four characters. |

Scripts: `npm run art:check` (verify the plan and any images), `npm run art:render` (SVG to PNG), `npm run art:wire` (link finished images into the chapters), `npm run pdf` (see the book).

## 2. Workflow

**Step 0. Setup (once).** Run `npm install`, then `npm run art:check`. It must say `Art plan OK`. Read `ART_STYLE_GUIDE.md` and `prompts/Characters/_CAST_OVERVIEW.md`.

**Step 1. Character reference sheets (complete).** The nine rules-cast sheets are in `images/official_references/`. To reproduce a sheet, follow its original instructions. For each of Marla Kade, Ivo Thorne, Sana Voss, Oren Pell, Tess Rook, Viper, Renn, Brin and Vale, copy the prompt from the sheet in `prompts/Characters/` (everything above the `---` line), generate one landscape sheet, and save it as `images/official_references/<Name> official references.png` at 1536x1024 or larger. The looks are the book's facts plus proposed details (marked in each sheet's source notes); change a proposed look once, in the sheet, before generating. Do not start any entry that lists these characters until their sheet exists. `npm run art:check` prints which references are still missing.

**Step 2. Fix the stale images and make the planned set (P0).** Work in this order:

1. Replace the 5 stale diagrams: `ch02_term_sequence_02`, `ch03_skill_point_bands_02`, `ch03_edge_bane_map_02`, `ch04_panic_check_flow_02`, `ch04_combat_loop_ap_02`. They are marked `regenerate`. Their older files used old rules and must not be used.
2. Make every P0 `new` entry in `chapter_05_prompts.md` to `chapter_09_prompts.md`, chapter by chapter, then `glossary_prompts.md` if wanted.
3. P0 `existing` entries need nothing unless their Note offers an optional remake.

**Step 3. Then the wishlist.** `IMAGE_WISHLIST.md`, P1 first, then P2, then P3. The back cover and the contents vignette are P3.

**Step 4. For each image**, in this order:

1. Open its block. Read File, Class, Place, Attach, Rules source, Note.
2. Attach the character references and style anchors it names (section 5).
3. Raster entries: paste the fenced prompt unchanged, generate at the Class size (section 3), pick the best of the candidates and run the acceptance checklist (section 8). Diagrams: follow section 6.
4. Save to the exact `File` path, as PNG. Keep the old file of a `regenerate` entry; it stays unlinked.

**Step 5. Link it into the book.** `npm run art:wire` shows what it would insert. Then `npm run art:wire -- --write`. It never touches a chapter that already links the file and it keeps your line endings.

**Step 6. Verify.** Run `npm run art:check -- --images` (sizes, aspect ratios, transparency, plan consistency), `npm run build`, then `npm run pdf -- --png <page numbers>` and open `output/print/page-N.png` for every page with new art. Finally `npm test` must pass.

## 3. Output spec per image class

All files are PNG, sRGB. The print edition is US Letter (A4 also works), 16 mm side margins, two text columns of about 88 mm with a 7 mm gutter. Sizes below come from `scripts/export_pdf.js` and `styles/pdf_styles.css`; `art_check` enforces the minimums and aspect ratios.

| Class | Folder | Make it at | Print size and resolution |
| --- | --- | --- | --- |
| `opener` | `art/chapter_art/` | 1536x1024 (3:2) or larger; 16:9 also accepted | The banner prints about 184 x 92 mm (2:1) and crops the image to that shape, so 300 dpi would need 2172 px wide. 1536 px is about 210 dpi and acceptable; 2400+ is better. |
| `diagram` | `art/diagrams/` | 2816x1536 (11:6), rendered from SVG | Prints about 88 mm wide, so 1045 px is 300 dpi; 2816 px is about 810 dpi. |
| `icon` | `art/icons/` | 1024x1024 (1:1), transparent or flat cream | Prints 15 x 15 mm, so 177 px is 300 dpi; 1024 px leaves room. |
| `spot` | `art/spot/` | 1536x1024 (3:2) or larger | Prints about 88 x 59 mm (column width, 60 mm max height); 1045 px is 300 dpi. |
| `flavour` | `art/flavour/` | 1536x1024 (3:2) or larger | Prints about 88 x 55 mm and is cropped to about 1.6:1 at the sides of the page column; 1045 px is 300 dpi. |
| `portrait` | `art/portraits/`, `art/storytellers/` | 1024x1024 (1:1), head and shoulders | Prints as a 24 mm circle, so 283 px is 300 dpi; 1024 px leaves room. |
| `cover` | `images/_RimWorld TTRPG Back Cover.png` | 1536x2304 (2:3) or larger | Fills a 216 x 279 mm page (cover-fit, a little cropped top and bottom); 2550 x 3300 is 300 dpi. |

Per class details:

- `opener` (`art/chapter_art/chNN_<name>_01.png`): becomes the chapter banner, shown 184 mm wide by 92 mm tall (2:1) with `object-fit: cover`. A 3:2 image loses the top and bottom 12%. **Keep all important content in the middle 70% of the height** and keep heads and hands away from the edges. Opaque, no text.
- `diagram` (`art/diagrams/<id>.png`): always 2816x1536 from an SVG (section 6). Prints about 88 mm wide, maximum 95 mm tall. 1 px is 0.031 mm, so **body text must be 80 px or larger** (about 7 pt) and headings 100 to 130 px. Opaque background (paper `#f5f0e6`). Margin of 40 px inside the card.
- `icon` (`art/icons/<id>.png`): square. Prints 15 mm wide, floated right in the text column, so it must read at 15 mm: one bold shape, about 80% of the canvas, two colours, no thin lines. Transparent or flat cream (`#f5f0e6`) background. A wide image is centre-cropped to a square by the exporter, so older wide icons still work, but new ones must be square.
- `spot` (`art/spot/<id>.png`): landscape 3:2. Prints about 88 x 59 mm (60 mm maximum height). Opaque, no text. Plate sheets (several creatures in one image) are spot images too.
- `flavour` (`art/flavour/<id>.png`): landscape 3:2, shown 88 mm wide and at most 55 mm tall (cover-cropped to about 1.6:1). Keep the subject in the middle 80% of the height. The contents vignette is cropped to a wide strip: keep everything in the middle third.
- `portrait` (`art/portraits/<id>.png`, storytellers in `art/storytellers/`): square. Prints as a 24 mm circle with an orange ring. Head and shoulders, face centred a little above the middle, shoulders cut by the bottom edge, plain muted backdrop. **Everything important must sit inside the inscribed circle**; corners are cropped. Opaque.
- `cover` (`images/_RimWorld TTRPG Back Cover.png`): portrait 2:3, cover-fit on the whole page (a little cropped top and bottom). Keep content in the middle 85%, leave the top third calm for blurb text, no text in the image. The exporter adds it as the last page when the file exists.
- **Character reference sheets** (`images/official_references/<Name> official references.png`): landscape 3:2, 1536x1024 or larger, three views on a plain light background, no text. These are inputs, not printed.

Generators often return a size close to the spec but not exact. Use their largest output, do not upscale with a generic upscaler that changes the style, and never crop away required margins. If a model only does 1024x1024, make squares at that size and 3:2 at the closest ratio it offers; `art_check` will tell you if the result is below the minimum.

## 4. Prompt assembly

Every raster prompt is three parts, already joined in each entry's fenced block: **header**, **content**, **negative block**. If you ever need to rebuild one, use exactly these texts (the check enforces them).

Illustration header (`opener`, `spot`, `flavour`, `portrait`, `cover`):

```text
Stylized sci-fi frontier illustration in a RimWorld-like universe,
semi-cartoon style, clean line art, soft cel shading,
pleasant muted color palette, slightly desaturated,
graphic-novel / game concept art style.
```

Icon header (`icon`):

```text
Minimalist sci-fi icon,
flat design, clean lines,
2-color palette,
readable at small sizes,
consistent stroke width,
rulebook UI style.
```

Plate header (text-free background for a diagram that needs illustrated parts):

```text
Rulebook diagram background plate, clean infographic style,
simple shapes, limited colors, clean line art,
slightly desaturated muted palette, RimWorldRPG rulebook aesthetic.
```

Negative block (end of every raster prompt; it is the style guide's block plus one line that bans text):

```text
Negative Prompt:
photorealistic, hyper-realistic, ultra-detailed skin,
grimdark, horror, gore,
cyberpunk neon, anime sparkle eyes,
overly dramatic lighting,
blurry, messy composition,
dark muddy colors,
text, letters, numbers, captions, watermark, signature, logo
```

If your image tool has a separate negative-prompt field, put the lines after `Negative Prompt:` there; if it does not, leave them at the end of the prompt. Content lines follow the master template in `ART_STYLE_GUIDE.md`: Scene, Characters, Environment, Mood, Composition.

## 5. Consistency anchors: what to attach

Image models drift without references. For **every** raster entry:

- Attach each listed **character reference sheet** (`images/official_references/<Name> official references.png`). The prompt's Characters lines are only a reminder; the sheet is the truth. If a character has no finished sheet, stop and do Step 1. The sheet prompt is in `prompts/Characters/`.
- Attach **one or two style anchors** from the existing book art, so a new image looks like part of chapters 1 to 4:

| Class | Style anchors (existing files) |
| --- | --- |
| `opener` | `art/chapter_art/ch01_intro_core_01.png`, `art/chapter_art/ch04_survival_combat_01.png` |
| `spot` | `art/spot/ch01_what_is_this_game_01.png`, `art/spot/ch04_spending_ap_01.png` |
| `flavour` | `art/flavour/ch01_welcome_rim_01.png` |
| `icon` | `art/icons/ch01_story_die_system_01.png`, `art/icons/ch01_modifiers_01.png` |
| `portrait`, `cover` | the finished reference sheet of that character, or the cover images in `images/` |
| `diagram` | not needed (SVG), but look at `art/diagrams/ch01_day_quadrum_01.png` for the intended feel |

- When an entry makes a **set** (twelve skill icons, six status icons, five pregen portraits, three Storyteller portraits), generate the whole set in one session and attach the first approved image to the rest.
- Cast rule: general scenes use Rurik, Mira, Jax and Tala; rules examples use the person the chapter names (Marla, Ivo, Sana, Oren, Tess, Viper, Renn, Brin, Vale). Chapter 9 uses the pregens. Each entry already says who.
- Do not copy the look of RimWorld's own art or portraits. This is a fan project with its own style.
- Older images with rules cast (`existing` entries) were made before the reference sheets existed, so faces and outfits may differ from the sheets. That is acceptable; remake a few as `_02` only if it bothers you.

## 6. Text policy: illustrations, icons and diagrams

Image models cannot spell or hold numbers. The plan therefore never asks them to.

- **Illustrations** (`opener`, `spot`, `flavour`, `portrait`, `cover`): no text of any kind. Prompts describe shapes and emblems ("a shield tile", "a bell on a post"), never words. Pages, sheets, cards and screens in the picture are blank or show abstract marks.
- **Icons**: no letters and no digits. Plus, minus and arrow shapes are fine as bold geometric shapes. Meaning comes from the shape alone.
- **Diagrams**: every diagram is **built as SVG** so the words and numbers are exact, then rendered to PNG with the book's fonts:

  1. Copy `art_prompts/templates/diagram_template.svg` to `art_prompts/diagrams_src/<id>.svg` (id is the entry id, for example `ch06_wealth_score_01`).
  2. Replace the template's labels with the entry's **Labels**, character for character. Use only those words and numbers. The Layout line says how to arrange them; the entry's Rules source says where each number comes from.
  3. Keep the template's canvas (2816x1536), fonts (`Barlow Condensed` for headings, `Barlow` for text; no others), palette and the 80 px minimum text size. Prefer three to six big boxes to many small ones. Draw pictograms from simple shapes.
  4. Run `npm run art:render -- <id>`. It writes `art/diagrams/<id>.png`. Open the PNG and read every label against the entry.
  5. Diagrams with `plate+svg` need illustrated parts (for example the weapon silhouettes). Generate the text-free plate from the entry's fenced prompt, save it as `art_prompts/plates/<id>_plate.png`, and put it in the SVG as `<image href="../plates/<id>_plate.png" x="0" y="0" width="2816" height="1536" preserveAspectRatio="xMidYMid slice"/>` before the labels.

`npm run art:check` confirms each diagram entry's Labels appear in its block, and, if the SVG exists, in the SVG. It also checks that each `Verify` string still appears in the cited chapter, so a diagram cannot quietly go stale after a rules edit. If your AI cannot write SVG, have it write the label list and layout, and ask a person to build it from the template; do not ask an image model to draw the text.

## 7. Accuracy: every rules fact matches the chapter

- The chapters in `chapters/` are the only source of rules. Prompt files and this brief never override them.
- Every diagram and rules-bearing illustration names its **Rules source** (chapter and section) and carries **Verify** strings. If you change a rule in a chapter, change the entry and its labels in the same commit; `art:check` fails when a Verify string disappears.
- Never invent a number, band name, tier name or cost for a picture. If a fact you want is not in the chapter, leave it out.
- Names are exact: Struggle, Success, Triumph; Morning, Afternoon, Evening, Night; Edge and Bane; Defense Wealth; Colonist Points; Raid Points; Captive; Catharsis; the Range Band names Melee, Close, Medium, Far.
- Notes on entries explain what changed from older prompts. The old prompt text has been replaced, not kept beside the new one.

## 8. Acceptance checklist (per image)

Tick every line before saving the file. A generated candidate that fails any line is rejected, not patched.

- [ ] File name, folder and `.png` extension match the entry exactly.
- [ ] Size is at least the class minimum and the aspect ratio matches the class (section 3).
- [ ] No letters, digits, captions, logos or watermarks anywhere (diagrams: only the entry's Labels).
- [ ] Diagram: every label is spelled and numbered exactly as in the entry, text is at least 80 px, nothing is cut off at the edges.
- [ ] Characters match their reference sheets: face, hair, skin tone, outfit colours, signature item. No extra recurring characters.
- [ ] Style matches chapters 1 to 4: clean line art, soft cel shading, muted palette, no neon, no photorealism, no gore.
- [ ] Composition respects the class safe area: opener content in the middle 70% of the height; portrait inside the circle; icon one bold centred shape that still reads at 15 mm (shrink it on screen to check).
- [ ] The rules content matches the chapter (the entry's Rules source) and nothing extra was added.
- [ ] For a set, the images look like one family (same line weight, palette, framing).

## 9. Existing images and naming

- **existing**: already made. Keep it. Where the Note says it shows a different character from the current chapter example, a remake is optional.
- **regenerate**: the existing file contradicts the current rules. Make the new file named in the entry (it ends in `_02`), leave the old file where it is, and let `npm run art:wire --write` swap the chapter link when the entry has a `Replaces` line.
- Never overwrite a produced `_01` file with a different picture; a new version takes the next number.
- The caravan margin icon is `art/icons/ch01_caravan_icon_01.png` (id `ch01_caravan_icon_01`). The caravan spot illustration stays `art/spot/ch01_caravan_movement_01.png`. If you still have the older icon file `art/icons/ch01_caravan_movement_01.png`, rename it to `ch01_caravan_icon_01.png` so the names stay unique.
- The chapters' `[Art: ...]` lines are planning notes that the build strips. Every one has an entry in the manifest; `art_check` fails if one does not.

## 10. What stops drift

- One style: the header and negative block in section 4, unchanged, every time.
- One cast: the reference sheets, attached every time.
- One scale: the output spec in section 3, enforced by `npm run art:check -- --images`.
- One truth for rules: the chapters, enforced by Verify strings.
- Sets are made in one session. Do not restyle the book halfway: if the look must change, change `ART_STYLE_GUIDE.md` first and remake the anchors.
- Do not mix tools mid-set. If you change image models, remake the style anchors with the new model first.

## 11. What this process cannot guarantee

- A raster model can still draw a wrong hand, a drifting face or a stray mark. The checklist and a human look at every image are the safety net.
- Exact pixel sizes depend on the generator. The check tells you when a result is below the minimum; it cannot make a small model produce a large image.
- Writing diagram SVGs needs a tool or person who can write SVG. The labels and layout are fixed; the drawing is not automated.
- The proposed ages and looks in the nine new character sheets are suggestions. Change them before generating the references if you prefer others.
- The checker cannot judge whether a picture looks good; it checks names, sizes, plan consistency and chapter facts.

## 12. Command reference

```text
npm run art:check                 plan checks (fast)
npm run art:check -- --images     also fail on off-spec images that are present
npm run art:check -- --verbose    list every missing image
npm run art:render                render every SVG in art_prompts/diagrams_src to art/diagrams
npm run art:render -- <id>        render one diagram
npm run art:wire                  dry run: show the image lines it would add to the chapters
npm run art:wire -- --write       add them
npm run build                     rebuild docs/ (warns about missing art)
npm run pdf -- --png 7,8          export the PDF and render those pages to output/print/page-N.png
npm test                          full release checks (includes the art plan check)
```
