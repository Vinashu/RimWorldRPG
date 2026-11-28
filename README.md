[![RimWorld RPG](./images/logo/RimWorldRPG.png)](https://vinashu.github.io/RimWorldRPG/)
# RimWorld RPG
### *A Tabletop Roleplaying Game of Survival, Drama, and Colony Management*

![Version](https://img.shields.io/badge/version-0.3.0-blue.svg)
![Status](https://img.shields.io/badge/status-ready%20for%20playtest-orange.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Read it online:** [HTML rulebook](https://vinashu.github.io/RimWorldRPG/) · [Greyhook Ridge playtest packet](docs/greyhook.html) · [Character sheet](docs/sheets/character_sheet.html) · [Colony sheet](docs/sheets/base_sheet.html)
**Working on it:** [Completion plan](RPG_COMPLETION_PLAN.md) · [Project instructions and specialist skills](AGENTS.md) · [Latest audit changes](CHANGES_AUDIT2.md)

---

> *"You are stranded. You are lightyears from the glitterworlds, on a lawless frontier planet known as a Rimworld. There is no government here, no safety net, and no faster-than-light travel to take you home."*

**RimWorld RPG** is a fan-made tabletop roleplaying game based on Ludeon Studios' colony sim. Three to five players each control a colonist, and one person is the Storyteller. Together they build a home on the Rim, keep it fed and sane, and survive what the Storyteller sends.

## Status (v0.3.0)

* **Rules:** All nine chapters and the glossary are complete and cross-checked against `data/`. The test suite replays the worked examples it has fixtures for.
* **Playtest:** The one-shot *Greyhook Ridge* (Chapter 9) is ready to run. **Observed human sessions: 0.** All balance figures in [playtest/BALANCE_RESULTS.md](playtest/BALANCE_RESULTS.md) come from dice enumeration and seeded simulation. Record real sessions in the [field packet](playtest/GREYHOOK_FIELD_PACKET.md).
* **Art:** Chapters 1–4 are illustrated. Chapters 5–9 still use placeholders. The complete art plan is ready: read [art_prompts/ART_BRIEF.md](art_prompts/ART_BRIEF.md) first, then the per-chapter prompt files and the [image wishlist](art_prompts/IMAGE_WISHLIST.md). `npm run art:check` verifies the plan, `npm run art:wire` links finished images into the chapters, and five older diagrams are marked for regeneration because they show retired rules.

## Rules at a glance

* **The roll.** Roll 2d10: a white Base Die plus a red Story Die. Add an Attribute (Vigor, Dexterity, Mind or Spirit, from +2 to −1) and the skill modifier (skill points ÷ 10, rounded down). The total sets the result:
  * **11 or lower: Struggle.** You succeed, but pay a Major Cost.
  * **12–16: Success.**
  * **17 or higher: Triumph.**

  Every roll moves the story. A plain fail appears only in a few fixed-DC procedures. ([Ch1](chapters/chapter_01_core.md), [Ch3](chapters/chapter_03_skills_and_checks.md))
* **The red die.** A 1 on the Story Die is a **Twist of Fate**, which you can bank as an Inspiration Point. A 10 is a **Complication**.
* **Modifiers.** **Edge** adds 2 and **Bane** subtracts 2, and the two cancel each other. **Pushing** costs 1 Stress and adds a d6. Pain, Fatigued, withdrawal and Chain conditions together add **at most one Bane**.
* **Lifepath characters.** You build a colonist in this order ([Ch2](chapters/chapter_02_character_creation.md)):
  1. Spread +2, +1, +0 and −1 across the four Attributes.
  2. Roll a Childhood, then up to four adult career Terms. These give skills, scars and possibly an addiction to a named drug, with three doses.
  3. Take **two Passions**. You can mark one again as **Burning**.
  4. Note the work groups you are **Incapable** of, for example Violent, Caring or Dumb Labor.
  5. Roll positive and negative traits.
* **Mood and mental breaks.** Needs, Passion work, traits and events move your Mood. Mood shifts your personal threshold, which starts at 6: −2 at Mood −6 or below, up to +2 at Mood +6 or above. At the end of a scene, if your Stress rose and now meets the threshold, roll a Panic Check (1d10 + Stress − Threshold). The result sends you to a Minor, Major or Extreme break table. ([Ch4](chapters/chapter_04_combat_and_survival.md))
* **Combat.** Each turn you get 4 Action Points. Distance uses range bands on a numbered lane. Armour reduces damage, but a solid hit still costs at least 1 HP and a critical hit at least 2. Damaging Triumphs roll Major Injuries.
  * Raiders ignore a **Downed** colonist. Only Predators and a Murderous Rage attack the Downed. Human raiders **Carry Off** a casualty instead, which leaves a **Captive** for a Rescue quest.
  * A mechanoid drop lands with a signal console that the colonists can wreck to send it home.
* **The colony.** A day has four periods: Morning, Afternoon, Evening and Night. During the day you assign work, build facilities with Construction Points, research technology from Neolithic to Spacer, and spend a Defense Pool. You also recruit colonists and grow **Wealth**, which scales the raids. ([Ch6](chapters/chapter_06_colony.md))
* **The Storyteller.** There are three personas: Cassandra Classic, Randy Random and Phoebe Chillax. Events are graded Minor, Major or Extreme, and quests are drawn from tables. Raids are built from Wealth-based Raid Points under legal composition rules, and no more enemies act at once than there are active colonists. A lost fight wrecks facilities and costs Wealth. ([Ch8](chapters/chapter_08_storyteller.md))

### Design inspirations

* **[RimWorld](https://rimworldgame.com/)** by Ludeon Studios is the source of the setting and the colony and storyteller simulation. Rules are checked against the [RimWorld Wiki](https://rimworldwiki.com/).
* **[Draw Steel](https://mcdmproductions.com/)** inspired the tiered results, where every roll produces something.
* **[Traveller](https://www.mongoosepublishing.com/collections/traveller-rpgs)** inspired the lifepath character generation.
* **[Alien RPG](https://freeleaguepublishing.com/games/alien/)** inspired the push-your-luck Stress mechanics.

## Rulebook contents

| Chapter | Covers |
| :--- | :--- |
| **[1: Introduction & Core Mechanics](chapters/chapter_01_core.md)** | The Story Die, tiers, modifiers, Pushing, time and range bands. |
| **[2: Character Creation](chapters/chapter_02_character_creation.md)** | Attributes, Childhood and career Terms, Passions, Incapable work, traits and arrival. |
| **[3: Skills & Checks](chapters/chapter_03_skills_and_checks.md)** | Skill checks, Edge and Bane, fixed DCs, teamwork, and the twelve skills. |
| **[4: Survival & Combat](chapters/chapter_04_combat_and_survival.md)** | Needs, Mood, Stress, mental breaks, AP combat, injuries, Downed and Captive, and caravans. |
| **[5: Equipment & Economy](chapters/chapter_05_equipment.md)** | Silver, quality, weapons, armour, medicine, drugs and bionics. |
| **[6: Colony Management](chapters/chapter_06_colony.md)** | The day loop, construction, power, defence, research, Wealth and recruits. |
| **[7: The Rim](chapters/chapter_07_world.md)** | Factions and goodwill, biomes, the bestiary and the encounter roster. |
| **[8: The Storyteller](chapters/chapter_08_storyteller.md)** | Personas, scenarios, events, quests, raid building and a runnable event calendar. |
| **[9: Greyhook Ridge](chapters/chapter_09_quickstart.md)** | A one-day crash-site one-shot for 3–5 pregenerated colonists. |
| **[Glossary](chapters/ZZ_Glossary.md)** | Every defined term, generated from `glossary/glossary.yml`. |

## Repository layout

| Path | What lives there |
| --- | --- |
| `chapters/` | The rulebook source, one Markdown file per chapter plus the glossary. |
| `data/` | The rule tables as JSON (weapons, armour, items, buildings, bestiary, factions, events, lifepaths and game data). The sheets and the checks use them. |
| `glossary/` | `glossary.yml`, its schema, and the glossary builder. |
| `sheets/` | Source for the interactive character and colony sheets (HTML, CSS and JavaScript). |
| `docs/` | The published site, built by `npm run build`: the HTML reader, the Greyhook packet, and copies of `sheets/`, `data/` and `images/`. |
| `output/` | Build output: the single-file HTML rulebook and the print PDF. |
| `scripts/` | Build, export, simulation and test tools (listed below). |
| `styles/` | `pdf_styles.css`, the print design for `npm run pdf`. |
| `art/`, `images/` | Illustrations, diagrams, icons, portraits and the logo. |
| `art_prompts/` | Start with [ART_BRIEF.md](art_prompts/ART_BRIEF.md) (workflow, output sizes, naming, text policy, checklist). Then the per-chapter prompt files, the [image wishlist](art_prompts/IMAGE_WISHLIST.md), `art_manifest.json` (machine-readable plan) and `templates/diagram_template.svg`. |
| `playtest/` | Balance results and the Greyhook field packet. |
| `prompts/` | Agent system prompt and character reference prompts for art. |
| `.github/skills/` | The project's specialist agent skills (rules, writing, RimWorld lore). |
| `_legacy/` | Retired documents kept for history. Nothing reads them (see [_legacy/README.md](_legacy/README.md)). |

Guides for contributors: [STYLE_GUIDE.md](STYLE_GUIDE.md) for prose, [CHAPTER_TEMPLATE.md](CHAPTER_TEMPLATE.md), [ART_STYLE_GUIDE.md](ART_STYLE_GUIDE.md), [ART_PRODUCTION_CHECKLIST.md](ART_PRODUCTION_CHECKLIST.md), [rulebook_toc.md](rulebook_toc.md), [EDITORIAL_MAP.md](EDITORIAL_MAP.md), [FIX_PLAN.md](FIX_PLAN.md) and [FUTURE_ENHANCEMENTS.md](FUTURE_ENHANCEMENTS.md).

## Build, test and print

You need **Node.js 22.12 or newer** (Puppeteer requires it; tested with Node 24) and **Python 3** (for the simulations in `npm test`). Windows, macOS and Linux all work.

```bash
git clone https://github.com/Vinashu/RimWorldRPG.git
cd RimWorldRPG
npm install            # Puppeteer, Paged.js and the print fonts (dev only)
npm run build          # glossary + HTML reader + docs/ site
npm test               # all release checks
npm run pdf            # print rulebook -> output/RimWorldRPG_Rulebook.pdf
```

* **`npm run build`** validates and builds the glossary, then renders three outputs: `output/RimWorldRPG_Rulebook.html`, the `docs/` site (the reader, `greyhook.html`, and the sheets with their data), and the tool list in this README. It needs no network. Add `node scripts/build_rulebook.js --strict` to fail on missing illustrations.
* **`npm test`** runs these checks:
  * data validation, consistency, and the rule fixtures
  * the lifepath generator, and the sheet calculations
  * a headless browser check of both sheet folders
  * the Python balance, combat and needs simulations

  Set `PYTHON` to pick the Python executable. The browser check is skipped if Puppeteer is not installed. `npm run check:sheets` forces it.
* **`npm run pdf`** builds the print edition with [Paged.js](https://pagedjs.org/) in headless Chrome. It contains:
  * a cover and a credits page
  * a table of contents with page numbers
  * chapter openers, a two-column body, and a three-column glossary
  * example boxes and sidebars, table styles, running heads and page numbers

  Variants:
  * `npm run pdf:a4` prints on A4.
  * `npm run pdf:proof` draws placeholders for missing art and saves sample pages as PNGs in `output/print/`.

  Flags for `node scripts/export_pdf.js`: `--a4`, `--placeholders`, `--html` (keeps the intermediate HTML), `--png 1,5,12`, and `--out file.pdf`. By default, missing images are left out and listed in a warning.
* **Chrome for the PDF.** `npm install` normally downloads Chrome for Puppeteer. If your npm skipped install scripts, run `npm run pdf:setup`. Otherwise, set `CHROME_PATH` to an installed Chrome or Edge. On Windows, the script finds Chrome or Edge in the usual places by itself.
* **Fonts.** The print fonts are [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed), [Barlow](https://fonts.google.com/specimen/Barlow) and [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4). They are installed from npm (`@fontsource`) and are all under the SIL Open Font License 1.1.

## Interactive sheets

Open either sheet directly in the checkout or serve it over HTTP. Run `npm run build:sheets` to refresh the offline catalogue and the sheet pages in `docs/sheets/`. The hosted sheets read from `docs/data/`. You can preview them locally with the following command.

```bash
python -m http.server 8000 --directory docs
# open http://localhost:8000/sheets/character_sheet.html  or  /sheets/base_sheet.html
```

* **Character sheet.** It has these features:
  * Attributes and HP.
  * Twelve skills with Passion and Burning boxes. A skill with either box can go past 30 points, up to 40.
  * The Incapable work groups, which grey out the skills they bar.
  * Status: Ready, Downed, Captive or Mental break.
  * Mood with today's Passion bonus, which gives the Mood band and threshold.
  * Condition Banes, capped at one.
  * The break tables, wounds, scars and addictions.
  * Weapon and armour cards, and import from the lifepath generator.

  The sheet autosaves in the browser. **Save**, **Load** and **Print** use a `.rimworld-character.json` file.
* **Colony sheet.** It covers resources, Wealth and tier, Colonist Points (including captives), facilities and defences with power, and the tech tree with RP costs. Facilities can be marked wrecked and repaired. It also gives a raid preview. **Save**, **Load** and **Print** use a `.rimworld-colony.json` file.

## Run Greyhook Ridge

Open the [HTML playtest packet](docs/greyhook.html) (or `docs/greyhook.html` after a build) and print it from your browser. It holds the pregens, the map, the scenario, the observation log and the continuation sheets. The source is [playtest/GREYHOOK_FIELD_PACKET.md](playtest/GREYHOOK_FIELD_PACKET.md). Sessions take an estimated 2.5–4 hours. No observed sessions have been recorded yet, and four are planned before the balance figures are treated as confirmed.

## Included tools

<!-- tools:start -->
- `scripts/art_check.js` — Check the art plan: `art_manifest.json` against the prompt files, chapters (Verify strings, anchors, [Art:] briefs) and any images on disk (size, aspect, alpha).
- `scripts/art_wire.js` — Link finished images from `art/` into the chapters at their planned place (dry run by default, `--write` applies).
- `scripts/balance_fixtures.py` — Enumerate dice and Chain odds and replay colony ledgers.
- `scripts/build_rulebook.js` — Build both HTML readers, the print packet and the tool list.
- `scripts/combat_sim.py` — Simulate seeded raids and Greyhook fights to the end, counting deaths and captives.
- `scripts/consistency_check.js` — Compare chapter tables, terms, examples and links with the data.
- `scripts/export_pdf.js` — Render the rulebook to a print PDF (cover, contents, two columns) with Paged.js in headless Chrome.
- `scripts/lifepath_generator.js` — Generate colonists and replay fixed career rolls.
- `scripts/needs_sim.py` — Simulate 22 days of work, Mood, Recreation, Pushes and mental breaks from the ch4 tables.
- `scripts/render_art.js` — Render the SVG diagrams in `art_prompts/diagrams_src/` to print-ready PNGs with the bundled fonts.
- `scripts/rule_fixtures.js` — Replay worked examples and check lifepath distributions.
- `scripts/sheet_browser_check.js` — Load both sheet folders in headless Chrome and check console errors, data, Mood, Banes, Incapable, Captive, save/load, print and wrecked facilities.
- `scripts/sheet_fixtures.js` — Check sheet calculations, generator imports and printed defaults.
- `scripts/storyteller_sim.js` — Run the three calendars, compose legal raids, and resolve them with the tactical model, counting deaths, captives and Wealth lost.
- `scripts/test.js` — Run all release checks using Node.js and Python.
- `scripts/validate_data.js` — Validate rule tables, equipment references and trait ranges.
<!-- tools:end -->

## Credits

* **Design and writing:** Rogério de Leon Pereira.
* **Setting:** RimWorld © Ludeon Studios. Reference: the [RimWorld Wiki](https://rimworldwiki.com/).
* **Software:** [markdown-it](https://github.com/markdown-it/markdown-it) (vendored, MIT), [Paged.js](https://pagedjs.org/) (MIT), [Puppeteer](https://pptr.dev/) (Apache-2.0), and [Fontsource](https://fontsource.org/) packages for fonts under the SIL OFL 1.1.

## 🤖 AI Assistance Disclosure

This project was developed with the assistance of **Google Antigravity** and various AI agents (primarily **Gemini**). These tools were used to:

*   Refine and organize the rulebook content
*   Check grammar and spelling
*   Ensure consistency across chapters
*   Verify alignment with the source material ([RimWorld Wiki](https://rimworldwiki.com/))

The core game design, creative decisions, and overall vision remain the work of the human author.

## 📄 License & Legal

### Code
The project's original scripts, including every tool listed above, are available under the MIT License. The bundled Markdown renderer carries its own license in its vendor directory.

### Game Content & IP
This project is a fan-made Tabletop RPG adaptation of **RimWorld**.

> Portions of the materials used to create this content/mod are trademarks and/or copyrighted works of Ludeon Studios Inc. All rights reserved by Ludeon. This content/mod is not official and is not endorsed by Ludeon.

This project is **non-commercial** and free to use. It is not affiliated with Ludeon Studios.
