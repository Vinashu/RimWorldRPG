# Image wishlist

New images worth adding to the book, chapter by chapter. Nothing here repeats an image that already exists in `art/` or `images/` (checked against the current image inventory: 4 chapter openers for ch1–4, 12 diagrams, 2 flavour pieces, 7 icons and 17 spots, all for ch1–4, plus the old pregen portraits, the four style-guide reference characters, `images/TheCrashSite.png`, the logo and the two covers).

The chapter prompt files (`chapter_05_prompts.md` to `chapter_09_prompts.md`, `glossary_prompts.md`) already plan openers, diagrams and spots for ch5–9 that have not been produced yet. This list does **not** repeat those either. Produce them first; this list is what to add on top.

**Priority.** **P1**: the book teaches or plays worse without it. **P2**: a clear readability or atmosphere gain. **P3**: nice to have.
**Placement.** "Zone A" means just after the section heading, "Zone B" after the section's main table, "Sidebar" means a boxed aside. The print edition (`npm run pdf`) handles every art folder automatically, as follows:
- `chapter_art` becomes the chapter banner.
- `icons` float in the text column.
- `spot`, `flavour` and `diagrams` sit at column width.
- `images/old` portraits become round stat-block portraits.

**Prompts.** Each prompt below is the scene or content line only. Before it, put the matching header from [ART_STYLE_GUIDE.md](../ART_STYLE_GUIDE.md), the same header the chapter prompt files use:
- **Illustration header:** "Stylized sci-fi illustration in a RimWorld-like universe, semi-cartoon, clean line art, soft cel shading, pleasant color palette, slightly desaturated tones, readable shapes, graphic-novel style, top-down or isometric friendly design, game-concept-art style."
- **Diagram header:** "Rulebook diagram, clean infographic style, simple shapes, limited colors, readable labels. Visual style: clean line art, slightly desaturated muted palette, RimWorldRPG rulebook aesthetic."

After it, add the standard **Negative Prompt** block. Use the book's cast (Marla, Ivo, Sana, Oren, Tess, Viper, Renn, Brin, Vale) for rules examples, and the style-guide cast (Rurik, Mira, Jax, Tala) for general scenes.

---

## Front and back matter

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| F1 | Back cover | `art/covers/back_cover_01.png` | A blurb panel and a hook for the print edition. | Back cover (PDF last page, optional) | P3 |
| F2 | Contents-page vignette | `art/flavour/front_contents_01.png` | Breaks up the two text-only contents pages. | Contents, bottom | P3 |

**F1 prompt.** Scene: dusk over a small walled colony in a valley, smoke from a cook fire, a crashed shuttle half-buried on the ridge, three colonists on the wall looking at distant drop-pod streaks. Leave the top third as calm sky for the blurb text. Mood: hopeful but harsh.

**F2 prompt.** Scene: a narrow strip of colony life seen from above: a farm plot, a workbench, a bedroll, a turret and a muffalo, in a row like a skyline. Composition: wide and low, about 6:1, with soft edges.

---

## Chapter 1 · Introduction & Core Mechanics

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 1.1 | Story Die faces card | `art/diagrams/ch01_story_die_faces_01.png` | The red die's 1 (Twist) and 10 (Complication) next to the tier thresholds, as a cut-out reference. | Story Die Effects, Zone A | P2 |
| 1.2 | Inspiration token | `art/icons/ch01_inspiration_token_01.png` | A recognisable icon for banked Inspiration, reused on the sheets. | Inspiration Points, Zone A | P3 |

**1.1 prompt.** Content: a 2d10 roll laid out left to right: a white d10, a red d10, "+ Attribute + Skill", then a horizontal bar split ≤11 Struggle / 12–16 Success / 17+ Triumph. Under the red die, two callouts: "1 = Twist of Fate" (soft blue) and "10 = Complication" (dusty orange). Layout: a single wide strip.

**1.2 prompt.** Content: a round brass token with a stylised spark, flat and readable at 15 mm, no text.

---

## Chapter 2 · Character Creation

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 2.1 | Passion flames | `art/icons/ch02_passion_flames_01.png` | RimWorld's single-flame and double-flame passion icons, adapted. Shows Passion against Burning Passion at a glance, and can be reused on the character sheet. | Passions, Zone A | **P1** |
| 2.2 | Incapable work groups chart | `art/diagrams/ch02_incapable_groups_01.png` | The nine groups and the skills each bars. Skilled Labor bars five skills and Dumb Labor bars none, which surprises readers. | Incapable work, Zone B | **P1** |
| 2.3 | Example-cast portraits | `images/cast/viper.png`, `renn.png`, `brin.png`, `vale.png` | The four recurring rules-example characters in ch1's Cast table have no faces. | Ch1 Cast of examples and ch2 examples, as round portraits | P2 |
| 2.4 | Addiction and dose spot | `art/spot/ch02_addiction_doses_01.png` | Shows the new rule: the generator names the drug and gives three doses. | Scars and Addictions, Zone A | P3 |
| 2.5 | Trait card strip | `art/flavour/ch02_trait_cards_01.png` | A visual hook for the long trait tables (Tough, Kind, Pyromaniac, Neurotic). | Step 4: Personality, Zone A | P3 |

**2.1 prompt.** Content: two small flat icons on a transparent background. Left, one orange flame ("Passion"). Right, two overlapping flames, brighter orange-red ("Burning Passion"). Same line weight as the existing icons set; readable at 8 mm.

**2.2 prompt.** Content: nine rounded tiles in a 3×3 grid, each with a work-group name and its barred skills as small skill icons: Violent (Melee, Shooting), Caring (Medical), Animals, Social, Intellectual, Artistic, Cooking, Skilled Labor (Mining, Construction, Plants, Crafting, Cooking), Dumb Labor (hauling and cleaning, no skill). A red diagonal "no" stroke marks each tile.

**2.3 prompt.** Scene: four head-and-shoulders portraits on a matching muted backdrop:
- **Viper:** a caravan scout with a scarf and a rifle sling.
- **Renn:** a young drifter medic with a patched coat.
- **Brin:** a broad-shouldered industrial orphan in work overalls with a hammer.
- **Vale:** a guest negotiator with a sharp, guarded expression.

Each portrait has a circular crop-safe framing, so the PDF's round portraits fit.

**2.4 prompt.** Scene: a colonist's open pack on a crate. Three labelled jars of smokeleaf joints (or a pill tin) sit beside a worn medkit, with a hand hesitating over them. Mood: quiet, slightly uneasy. No drug-use glamour.

**2.5 prompt.** Content: four tilted playing-card shapes with simple emblems: a shield (Tough), an open hand (Kind), a flame (Pyromaniac), a jittery spiral (Neurotic). Muted card backs, no rules text.

---

## Chapter 3 · Skills & Checks

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 3.1 | Twelve skill icons | `art/icons/ch03_skill_<name>_01.png` (12 files) | One icon per skill, reused on the character sheet and in the Skill List headings. | Skill List, one per skill heading | P2 |
| 3.2 | Working together | `art/spot/ch03_working_together_01.png` | Assist and Aid: two colonists on one job. | Working together, Zone A | P3 |

**3.1 prompt.** Content: twelve flat icons, one silhouette each: crosshair (Shooting), knife (Melee), hammer and plank (Construction), pickaxe (Mining), pot (Cooking), sprout (Plants), paw (Animals), gear and wrench (Crafting), brush (Artistic), cross (Medical), speech bubbles (Social), book with atom (Intellectual). Uniform 1:1 frame and line weight.

**3.2 prompt.** Scene: Marla steadies a roof beam while Brin drives a peg, with a lamp hung nearby for good light. Mood: practical teamwork.

---

## Chapter 4 · Survival & Combat

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 4.1 | Mood band ladder | `art/diagrams/ch04_mood_bands_01.png` | The new bands (≤−6, −5…−2, −1…+1, +2…+5, ≥+6) and the threshold shift each gives. | Mood and Stress, Zone B | **P1** |
| 4.2 | Who attacks the Downed | `art/diagrams/ch04_downed_targets_01.png` | The core RimWorld-fidelity change: raiders ignore a Downed colonist; Predators and Murderous Rage don't; human raiders Carry Off. | Death and Downed, Zone A | **P1** |
| 4.3 | Carry Off and rescue | `art/spot/ch04_carry_off_01.png` | Makes the kidnapping hook vivid. | Death and Downed, after Carry Off | P2 |
| 4.4 | Condition Bane cap | `art/icons/ch04_condition_bane_cap_01.png` | Pain, Fatigued, withdrawal and Chain marks funnel into a single Bane. | Condition Banes cap paragraph | P2 |
| 4.5 | Mental break vignettes | `art/spot/ch04_break_minor_01.png`, `_major_01.png`, `_extreme_01.png` | One per break grade: Food Binge, Tantrum, Berserk. | Panic Check, beside each break table | P2 |
| 4.6 | Lane board | `art/diagrams/ch04_lane_board_01.png` | A printable play mat for the ch1 lane rule: tokens sit on numbered positions, and distance is the difference between positions. | Ch1 Range Bands, or ch4 Turns and Rounds, Zone B | P2 |
| 4.7 | Minimum damage | `art/diagrams/ch04_minimum_damage_01.png` | The ch4 knife-against-Scyther example: armour stops a weak hit, a solid hit still costs 1 and a critical hit 2. | Damage and Armor, beside the knife example | P3 |
| 4.8 | Cabin Fever and recreation | `art/spot/ch04_recreation_01.png` | Recreation as routine work and the new Cabin Fever row. | Relieving Stress, Zone A | P3 |

**4.1 prompt.** Content: a vertical thermometer-style ladder of five bands from deep blue-grey (≤−6, threshold −2) through neutral sand (−1 to +1, ±0) to sage green (≥+6, threshold +2). Each band is labelled with its Mood range and threshold shift. A small marker shows Renn at −1 Mood.

**4.2 prompt.** Content: three panels with a Downed colonist token in each:
1. A raider steps past the casualty toward a standing colonist (grey arrow, "ignored").
2. A warg lunges at the casualty (red arrow, "Predator").
3. Once no colonist stands, a raider lifts the casualty toward the far edge (orange arrow, "Carry Off → Captive → Rescue quest").

Simple top-down tokens.

**4.3 prompt.** Scene: at dusk, with every defender down, a tribal raider hauls a limp colonist over one shoulder toward the tree line. In the background a relief party is just cresting the hill, too late. Mood: urgent, not gory.

**4.4 prompt.** Content: four small condition icons (lightning for Pain, a z for Fatigued, a pill for withdrawal, chain links for Chain) with arrows funnelling into one dark "Bane" disc labelled "max 1".

**4.5 prompt.**
- Minor: a colonist sits on a crate, devouring a pile of meals.
- Major: a colonist kicks over a half-built wall.
- Extreme: a colonist in berserk rage, held back by two others.

Keep each comic in tone and readable, with no gore.

**4.6 prompt.** Content: a long horizontal lane of numbered squares 0–6, with empty token circles and sandbag and wall cover icons. Underneath, a ruler legend reads: distance 0 = Melee, 1 = Close, 2 = Medium, 3+ = Far. Top-down, printable at A4 landscape.

**4.7 prompt.** Content: three knife-strike bars (Damage 3) against a plate labelled "Scyther Armor 3". Weak hit 1 → 0. Solid hit 3 → 0, raised to 1. Critical hit 4 → 1, raised to 2. The raised minimums are highlighted in orange.

**4.8 prompt.** Scene: colonists pitch horseshoes outside the barracks under an open sky, while a pale colonist peeks from a doorway. Mood: warm and restorative.

---

## Chapter 5 · Equipment & Economy

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 5.1 | Weapon plate by tech level | `art/diagrams/ch05_weapon_lineup_01.png` | Silhouettes of the book's weapons from Neolithic to Spacer, to scale. | Weapons, Zone A | P2 |
| 5.2 | Flak Vest coverage | `art/diagrams/ch05_flak_vest_cover_01.png` | The vest's vital cover: torso, neck and internal organs are shaded; the head is not. | Armor Basics, beside the Flak Vest paragraph | P2 |
| 5.3 | Drug shelf | `art/spot/ch05_drug_shelf_01.png` | The four drugs (Smokeleaf, Wake-up, Go-Juice, Yayo) as recognisable items. | Drugs, Zone A | P3 |
| 5.4 | Packaged Meal and Pemmican | `art/icons/ch05_meals_01.png` | Simple against Poor meal quality, used in ch9's supplies. | Medicine / meals table | P3 |

**5.1 prompt.** Content: a horizontal lineup on a light background, grouped Neolithic (club, short bow, great bow), Medieval (longsword), Industrial (knife, revolver, bolt-action rifle, assault rifle), Spacer (charge rifle). Each item has a thin label underneath, with a muted colour band per tech level.

**5.2 prompt.** Content: a front-view body outline. Torso, neck and an inner organ outline are shaded sage, the head is outlined only, and arms and legs are pale. Callouts read "Vital cover" and "Not the head".

**5.3 prompt.** Scene: a crude shelf in a storeroom holding a bundle of smokeleaf joints, a pill bottle, a vial of glowing orange liquid and a small powder tin, each with a hand-written tag. Mood: matter-of-fact, slightly grimy.

**5.4 prompt.** Content: two icons, a sealed foil survival pack ("Packaged Meal: Simple") and a wrapped brick of pemmican ("Pemmican: Poor"), each with a quality pip.

---

## Chapter 6 · Colony Management

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 6.1 | Annotated starter colony | `art/diagrams/ch06_colony_layout_01.png` | A top-down layout of a 30-day colony: barracks, kitchen and freezer, workshop, lab, sandbags and turret, farm plot. Labels show each room's Wealth points. | Facilities (Rooms), Zone A | **P1** |
| 6.2 | Wrecked facility | `art/spot/ch06_wrecked_facility_01.png` | The ch8 "Losing the field" result: a smashed workshop that needs half its CP to repair. | Construction and Infrastructure, or ch8 Threat Points | P2 |
| 6.3 | Base sheet preview | `art/diagrams/ch06_base_sheet_preview_01.png` | Shows where Wealth, the Defense Pool and the construction queue live on the colony sheet. Produce it from a screenshot of `sheets/base_sheet.html`. | Base Stats, Zone A | P3 |

**6.1 prompt.** Content: an isometric-friendly top-down plan of a small walled colony on a 10×8 tile grid with clearly separated rooms: Barracks, Kitchen + Freezer, Workshop, Research Lab, Hospital, a Rec Room corner, a farm plot outside the wall, sandbags and a mini turret at the gate. Each room has a small number tag for its Wealth points.

**6.2 prompt.** Scene: the morning after a raid. A workshop has a collapsed bench, scorched walls and scattered tools. Tala surveys it with a clipboard while Rurik clears debris. Mood: setback, determination.

---

## Chapter 7 · The Rim

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 7.1 | Bestiary plates: animals | `art/bestiary/ch07_<id>_01.png` for muffalo, warg, boomalope, thrumbo, boar, feral dog, wolf and alpaca | One small portrait per stat block. Predators (Warg, Wolf) get a red claw badge. | Animals, beside each stat block | **P1** |
| 7.2 | Bestiary plates: insects | `art/bestiary/ch07_megascarab_01.png`, `spelopede`, `megaspider` | Insects come only from an Infestation, so the plates sit in a hive scene. | Insects | P2 |
| 7.3 | Bestiary plates: mechanoids | `art/bestiary/ch07_lancer_01.png`, `scyther`, `centipede` | Mech threat silhouettes. | Mechanoids | **P1** |
| 7.4 | Mechanoid signal console | `art/spot/ch07_signal_console_01.png` | The console at position 3, beside the drop site, which shuts linked mechs down. It is the non-combat exit. | Encounter roster, Mechanoids row | **P1** |
| 7.5 | Human threats lineup | `art/bestiary/ch07_humans_01.png` | Tribal Warrior, Pirate Gunner and Elite Mercenary side by side. | Human Threats | P2 |
| 7.6 | World map sketch | `art/diagrams/ch07_world_map_01.png` | A hex map showing biomes, faction settlements and a caravan route at 1 hex = travel scale. | Biomes, Zone A | P3 |

**7.1 prompt.** Content: a set of matching creature plates, each on a plain muted circle backdrop with a 3/4 view and a clear silhouette:
- muffalo (shaggy, docile)
- warg (lean, snarling)
- boomalope (with a glowing chemfuel sac)
- thrumbo (huge, white, horned)
- boar
- feral dog
- wolf
- alpaca

Warg and Wolf carry a small red claw badge marked "Predator".

**7.3 prompt.** Content: three mechanoid plates in matching frames:
- **Lancer:** a slim biped with a long charge lance.
- **Scyther:** a fast blade-armed biped in a crouch.
- **Centipede:** a heavy segmented crawler with a turret.

Metallic but muted palette, with glowing sensor eyes kept subtle.

**7.4 prompt.** Scene: a drop-pod crater with a waist-high signal console beside it, cables running to a dormant Scyther. Tess crouches at the console screen while Marla stands guard. Mood: tense, clever.

**7.5 prompt.** Content: three standing figures:
- a tribal warrior with a spear and hide armour
- a pirate gunner with a rifle and patchwork flak
- an elite mercenary in marine-style armour with a charge rifle

They are ordered left to right by threat, with small faction emblems at their feet.

---

## Chapter 8 · The Storyteller

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 8.1 | Storyteller portraits | `art/storytellers/ch08_cassandra_01.png`, `ch08_randy_01.png`, `ch08_phoebe_01.png` | The three personas need faces, as in the game's storyteller picker. | Each persona heading, as round portraits | **P1** |
| 8.2 | Raid legality checklist | `art/diagrams/ch08_raid_legality_01.png` | The composition rules as a one-glance checklist: one roster group, at most one Lancer and one Predator in days 1–30, no Elite or Boss and at most one Veteran below Wealth 75, single-species manhunters, and insects only from an Infestation. | Threat Points System, Zone B | P2 |
| 8.3 | Losing the field | `art/spot/ch08_losing_field_01.png` | Colonists withdraw as raiders loot. It carries the new Captive and Wealth-loss consequences. | Threat Points System, after "Losing the field" | P2 |
| 8.4 | Rescue quest | `art/spot/ch08_rescue_quest_01.png` | A captive at the raider camp, as a quest hook. | Quest Types | P3 |

**8.1 prompt.** Scene: three head-and-shoulders portraits in matching oval frames, an original take on RimWorld's storytellers:
- **Cassandra Classic:** a composed woman with a steady gaze and a rising-arc motif.
- **Randy Random:** a grinning man with a loud shirt and dice motifs.
- **Phoebe Chillax:** a relaxed woman with a cup of tea and wave motifs.

The palette and line work are unified, and none of them copies the game's portraits.

**8.2 prompt.** Content: a clipboard checklist with seven tick boxes and small icons (one banner, one lance, one claw, a "W75" lock over an elite helmet, a chevron cap, a single paw, a hive "Infestation only").

**8.3 prompt.** Scene: night, from the treeline. Colonists drag a wounded ally away while raiders pry open a storeroom and one raider carries a bound colonist toward the edge of the frame. Mood: loss with a promise of return.

**8.4 prompt.** Scene: a raider camp at dawn, a captive colonist tied to a post near a fire, with silhouettes of rescuers on the ridge above. Mood: hopeful tension.

---

## Chapter 9 · Greyhook Ridge

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| 9.1 | New-style pregen portraits | `images/pregens/marla.png`, `ivo.png`, `sana.png`, `oren.png`, `tess.png` | Replacements for `images/old/*` so the pregens match the art bible. They drop into the PDF's round stat-block portraits. | Pregenerated Colonists | **P1** |
| 9.2 | Night finale lane | `art/diagrams/ch09_finale_lane_01.png` | The finale as a lane board: camp and bedrolls, the stock pen and its gate, the far bell, and the safe exit one band away. `TheCrashSite.png` shows the whole valley, not the fight. | The Night Threat (Finale), Zone A | **P1** |
| 9.3 | Pregen cards sheet | `art/diagrams/ch09_pregen_cards_01.png` | Printable cut-out cards: portrait, stats, two Passions and gear. | Pregenerated Colonists, end | P2 |
| 9.4 | Cheat-sheet header strip | `art/flavour/ch09_cheat_sheet_01.png` | Visual signpost for the Storyteller Cheat Sheet page. | Storyteller Cheat Sheet, Zone A | P3 |
| 9.5 | Bell and gate | `art/spot/ch09_bell_gate_01.png` | The "open the gate, ring the bell" exit is a key choice. | Option 1 - Manhunter Pack | P3 |

**9.1 prompt.** Scene: five matching head-and-shoulders portraits, crop-safe for circles:
- **Marla Kade:** a tough builder with a tool belt, a scar and a determined look.
- **Ivo Thorne:** a calm medic with a medkit strap, gentle and unarmed.
- **Sana Voss:** a hunter with a bolt-action rifle and a fierce grin.
- **Oren Pell:** a smooth trader with a satchel and an easy smile.
- **Tess Rook:** a scrappy researcher with goggles and a datapad.

All five share a frozen-forest backdrop tint.

**9.2 prompt.** Content: a top-down night board laid out as a numbered lane:
- the camp with bedrolls and a fire
- the stock pen with its gate
- a bell on a post at the far end
- a marked safe exit one band from the camp

The treeline is to the west, the rock outcrop to the north and the ruined shack to the east, matching the Crash Site description. A pair of dogs is shown at Close, with the rest milling by the pen. A small legend sits in a corner. The board is printable.

**9.3 prompt.** Content: five vertical cards in a 5-up print layout. Each card has a portrait circle, a name banner, four attribute pips, three skill bars, two flame icons for Passions, an Incapable stamp and a gear line. Leave empty tracks for HP, Mood and Stress.

---

## Glossary and sheets

| # | Image | File | Purpose | Placement | Priority |
|---|---|---|---|---|---|
| G1 | Status icons | `art/icons/status_<name>_01.png` | Small icons reused in the glossary, the PDF and the character sheet's Status field. | Glossary entries; character sheet | P2 |
| G2 | Character sheet preview | `art/diagrams/ch02_character_sheet_preview_01.png` | Points new players to the sheet's fields, including Passion and Burning, Incapable, Mood today and the Condition Banes. Produce it from a screenshot of `sheets/character_sheet.html`. | Ch2 Lifepath Overview, Zone A | P3 |

The G1 statuses are Downed, Captive, Bleeding, Burning, Mental break and Stunned.

**G1 prompt.** Content: six flat circular icons in one style:
- **Downed:** a prone figure.
- **Captive:** a figure with bound wrists.
- **Bleeding:** a drop.
- **Burning:** a flame on a figure.
- **Mental break:** a cracked head.
- **Stunned:** stars.

They should be readable at 6 mm.

---

## Production order (suggested)

1. Do these **P1** images first:
   - 4.1 Mood ladder and 4.2 Who attacks the Downed (the rules changes readers must not miss)
   - 2.1 Passion flames and 2.2 Incapable chart
   - 7.1, 7.3 and 7.4: the bestiary plates and the console
   - 8.1 Storyteller portraits
   - 9.1 pregen portraits and 9.2 finale map
   - 6.1 colony layout
2. Then the planned but unproduced images in `chapter_05_prompts.md` to `chapter_09_prompts.md`.
   - **Before producing ch9's**, update its prompts. Several still point at the retired quickstart variant: "Quickstart Rules (Simplified)", "Edge and Bane (Quickstart Variant)" and "Dawn/Midday/Dusk/Night".
3. P2, then P3.
