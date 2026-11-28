# Changes for AUDIT_2 (repo3)

Written 2026-11-28 (EST, America/Toronto). Working copy: `/workspace/rimworld-rpg/repo3`, a copy of repo2 with a `baseline` commit (d322bfe). `repo` and `repo2` were not touched. Nothing is committed beyond the baseline, so `git diff baseline` shows every change.

**Verification.** `npm run build` exits 0. `npm test` exits 0: "All nine release checks passed." The combat, storyteller and needs gates fail the build when a target is missed, and there are no exemptions. The three scripts in `/workspace/rimworld-rpg/analysis/` re-run with exit 0 and reproduce their stored outputs exactly. They model the rules as they stood before FIX_PLAN, so they record history and do not check the new rules. No human playtests have been run yet.

Wiki sources (rimworldwiki.com): [Downed](https://rimworldwiki.com/wiki/Downed), [Raid](https://rimworldwiki.com/wiki/Raid), [Predator](https://rimworldwiki.com/wiki/Predator), [Skills / Passion](https://rimworldwiki.com/wiki/Skills#Passion), [Work](https://rimworldwiki.com/wiki/Work), [Mental break](https://rimworldwiki.com/wiki/Mental_break), [Thoughts](https://rimworldwiki.com/wiki/Thoughts), [Undergrounder](https://rimworldwiki.com/wiki/Undergrounder), [Flak vest](https://rimworldwiki.com/wiki/Flak_vest), [Randy Random](https://rimworldwiki.com/wiki/Randy_Random), [Phoebe Chillax](https://rimworldwiki.com/wiki/Phoebe_Chillax), [Armor](https://rimworldwiki.com/wiki/Armor), [Drug addiction](https://rimworldwiki.com/wiki/Drug_addiction).

## Must-haves

### 1. Merciless Execute replaced
- **ch4, Death and Downed.**
  - Enemies ignore Downed colonists and pick a standing target.
  - Only a **Predator** (Warg, Wolf) or a colonist in Murderous Rage attacks a casualty. Area attacks still hit everyone in the band.
  - **Carry Off:** once no colonist stands, a human raider at Melee may carry a casualty off at 2 AP per band. Leaving past Far makes them a **Captive**, which is a rescue hook.
  - Execute is a colonist-only action.
- **ch7.** Predator legend added, and Warg and Wolf are marked. The Warg exit now attacks the Downed.
- **ch8.** "Losing the field": the raiders wreck a facility and Wealth drops. A Captive leads to a Rescue quest.
- **Data.** `bestiary.json` loses `merciless` and gains `predator` and `carriesOff`. `combat_sim.py` uses the same rules.
- **Gates.**
  - The death exemption is deleted.
  - Every printed ch8 composition must keep final colonist death ≤10% and capture ≤15%.
  - The fight runs to the end. The old sim stopped counting at round 3 and had a bleed-out deadline bug.
- **Simulator fixes found along the way.**
  - Withdrawn enemies kept their reserve slots.
  - The clear check sat inside the wrong block, so 4+ tribals counted as "lost" 35–96% of the time.
- **Legal compositions (ch8).**
  - One roster group per raid, and one human faction.
  - At most one Lancer and one Predator.
  - No Elite or Boss tokens below Wealth 75 in days 1–30. One Veteran below Wealth 75, two from 75.
  - A manhunter pack is one species. Insects come only from an Infestation.
- **ch8 W50 example changed** so that it is legal. It was Scyther, Warg and Megascarab, which mixes three roster groups. It is now seven Tribal Warriors, three on the field and four in reserve. The W15, W30, W41 and W100 rows were already legal and are unchanged.

### 2. Mechanoid console placed
- ch7 roster and ch8 legality: every mech drop lands with its signal console at position 3, beside the drop site.
- A colonist spends 2 AP and rolls Mind + Intellectual there. `combat_sim` models it.

### 3. Honest simulators
- **combat_sim.py**
  - Counts final death, Captive and Lost (withdrew or not cleared).
  - `--raid` prints all six figures.
  - `--maximal` reports the costliest legal raids.
  - `--baseline` reports the old rosters.
- **storyteller_sim.js** (rewritten)
  - Raids are composed legally and resolved through combat_sim (400 fights per roster).
  - Death or capture costs 10 Wealth until a Captive is rescued.
  - A lost field sends the best facility to a rebuild queue.
  - Siege and Infestation force an evacuation.
  - Colony rolls are real: one per PC on raid days.
  - Gates:
    - grade drift ≤1.5 points
    - no early Extreme
    - Relief
    - Randy's Extreme campaigns ≤30% and threat gap ≤15
    - Phoebe's windows
    - death campaigns ≤10%, and no wipe-outs
    - rolls per 5 days ≤8 at p95
    - Wealth must drop somewhere (the old tautological assertion is gone)
- **needs_sim.py** (rewritten, rules-driven)
  - Breaks are rolled on the ch4 tables.
  - A scenario covers ground nights, bedrooms, pressure days, raids and visitors.
  - Passion work and Recreation both count.
  - `--check` fails on any missed target.
  - **Neurotic is no longer a net benefit:** −0.74 work periods against Neutral (was +17.2), and Very Neurotic −3.93.

### 4. Two Passions at creation
- **ch2 Passions section.**
  - Mark one Passion from childhood (the skill with the most points) and one from the first career.
  - A repeat makes a **Burning Passion**.
  - A day with a work period in a Passion skill gives +1 Mood, or +2 if Burning. This is scaled from the game's +8 / +14 "passion for my work" thoughts.
- Also updated:
  - ch4 Mood table, ch6 routine work and the ch9 pregens (two Passions each).
  - Renn and Brin examples.
  - Generator: `passions` and `burning`.
- Colonists with 2+ Passions: **90.4%** (was 4.2%).

### 5. Incapable groups per the wiki Work page
| Group | Covers |
|---|---|
| Skilled Labor | Mining, Construction, Plants, Crafting, Cooking |
| Dumb Labor | hauling and cleaning, so no skill |
| Caring | Medical |
| Animals | Animals (new group) |
| Social | Social (new group) |
| Violent | Melee, Shooting |
| Intellectual | Intellectual |
| Artistic | Artistic |
| Cooking | Cooking |

- Backstory tags changed: Noble Scion → Skilled Labor, Feral Child → Social, Planetary Miner → Animals, Assassin → Social.
- Incapable incidence: 30.7%.

### 6. Stress relief and the scar drip
- Recreation is routine work: one period removes 1 Stress (once a day) and gives +1 Mood (ch4, ch6).
- A Painful Scar is −1 Mood only and never adds Stress (ch4, ch6).

### 7. Penalty cap
- ch4 "Condition Banes cap at one": Pain, Fatigued, drug withdrawal and Chain steps together give at most one Bane.
- Chain step 3 now reads: one Bane, no Push, indoor work only.

### 8. Quickstart (ch9)
- Line 6 is deleted.
- Rule 4 has minimum damage. Rule 5 has Downed and Captive.
- The cheat sheet adds the red-face table, the Panic table, a combined 1d6 break table and a talk-down line.
- Packaged Meal is Simple quality (one Meal, 0 Mood). Pemmican is Poor (ch5, ch9, glossary).

## Should-haves

- **Breaks (ch4, game_data.json, ch9).**
  - Only base-game names are used.
  - Fixation, Hoarding, Abrasive Lashing and Sadistic Outburst are removed.
  - Added Targeted Insulting Spree, Insults Turn to Blows, Bedroom Tantrum, Social Drug Binge, Corpse Obsession, Catatonic Breakdown, Slaughterer, Jailbreaker, and Given Up and Leaving (8+ colonists only).
  - A small-colony rule makes Murderous Rage and Run Wild rarer. A Pyromaniac's Extreme break is a Fire Starting Spree. Berserk switches target once its target is Downed.
  - The audit suggested Crying and Dark Visions. Those come from the Biotech and Anomaly expansions, so they are left out.
  - `rule_fixtures.js` now fails if the ch4 tables, `game_data.json` and the ch9 cheat sheet disagree.
- **Addiction (ch2, ch5).**
  - On Mishap 5–6, roll again: Addicted on 6+, otherwise a scar.
  - The generator names the drug on a d6: Smokeleaf ×3, Wake-up, Go-Juice, Yayo.
  - The colonist starts with three doses, except in Naked Brutality.
  - ch5 adds "Getting doses".
  - Addicted: **21%** (was 35%).
- **Randy and Phoebe (ch8, storyteller_sim).**
  - Randy: the raid size is multiplied by a d6 (½, ¾, 1, 1, 1¼, 1½), matching his 0.5–1.5 range. A Major is forced after 13 quiet days.
  - Phoebe: On windows start on day 13, 8 days on and 8 off, with one major threat per window.
  - Relief applies to Cassandra and Randy only.
  - `rule_fixtures` uses Phoebe dates [11, 20, 21].
- **Base sheet.** The stale Efficiency and Comfort boxes are removed (sheets/ and docs/sheets/). The sheet's Mood bands now match ch4.
- **Cabin Fever** (ch4 Mood table): −1 after three or more days in a row with no outdoor period. Undergrounders never get it.
  - The −1 matches the game's first stage, "Stuck indoors" (−1).
  - The three-day trigger is a tabletop pacing choice.
- **Undergrounder** (ch2, two places): defined from the wiki's +3 indoors / −3 outdoors, scaled.
- **Flak Vest** (ch5, armor.json): vital cover. It covers neck, torso and internal organs but not the head.
  - On a Major Injury, the chance of an internal-organ result falls from 20% to 4%.
- **Low-damage weapons** (ch4, ch9).
  - If multiplied damage is above 0, a Success costs at least 1 HP and a Triumph at least 2.
  - A knife against a Scyther at +2: tiers 36 / 43 / 21%, and 0.85 HP per attack (was 0.21).
- **Mood bands** (ch4, sheet, sim):

  | Mood | Threshold shift |
  |---|---|
  | ≤−6 | −2 |
  | −5 to −2 | −1 |
  | −1 to +1 | 0 |
  | +2 to +5 | +1 |
  | ≥+6 | +2 |

  The old bands were ±4 / ±8, so single thoughts did nothing. The Pessimist/Optimist ratio is now 1.57 (target ≥1.40; was 1.34).
- **Docs.**
  - README break examples and tool descriptions updated.
  - Field packet records deaths and Captives instead of executions.
  - BALANCE_RESULTS rewritten (v0.3.0 section).
  - Glossary changes:
    - Removed: Merciless.
    - Added: Predator, Carry Off, Captive, Signal Console, Condition Bane, Cabin Fever, Packaged Meal, Recreation, Burning Passion.
    - Updated: Execute, Pain, Passion.
  - `consistency_check.js` term list follows the glossary changes.
- **Not done:** reformatting the ch8 calendar as one table per persona. It is optional.

## Before / after numbers

**Final colonist death by fight, 3 PCs, 10,000 fights, printed ch8 rosters (only W50 changed):**

| Wealth | Before (Merciless rules, fight run to the end) | After (new rules) |
|---|---|---|
| W15 | 27% | 9.8% (4 PCs 6.8%) |
| W30 | 56% | 0.1% |
| W41 | 56%, 85% captured or executed | 0.1%, 13.1% captured |
| W50 | 99.8% | 0% |
| W100 | 52% | 5.3% |

- Down by round 3 for the same fights: 65.7 / 32.7 / 49.2 / 0 / 75.7%.
- The pre-FIX_PLAN rosters (`--baseline`) still kill 51% / 53% / 45% at W30 / W50 / W100 under the new rules. All three break the new legality rules.

**Greyhook**

| Finale | Down by round 3 (3 / 5 PCs) | Death |
|---|---|---|
| Dogs | 21.9 / 30.0% | 0 |
| Raiders | 39.3 / 42.0% | 0 |

**Storyteller, 30 days, 1,000 seeds**

| Persona | Death campaigns | Lost field | Wealth drops |
|---|---|---|---|
| Cassandra | 0.5% | 19.6% | 206 |
| Phoebe | 0.5% | 14.5% | 148 |
| Randy | 0.5% | 23.0% | 249 |

- No wipe-outs.
- Before, all three personas showed identical Wealth curves and no losses.

**Needs, adaptive Recreation**

| | Neutral | Pessimist | Optimist | Neurotic | Very Neurotic |
|---|---|---|---|---|---|
| Breaks / 15 days | 0.78 | 1.05 | 0.67 | 2.40 | 2.61 |

- Neurotic net work: −0.74 (was +17.2).

**Generator**

| Measure | Before | After |
|---|---|---|
| Colonists with 2+ Passions | 4.2% | 90.4% |
| Addicted | 35% | 21% |
| Incapable | — | 30.7% |
| Earned points, 1–4 terms | — | 13.6 / 26.2 / 33.2 / 40.1 |

## Mini-playthrough

**Creation.** Three generated colonists from fixed seeds (mulberry32), using `generateCharacter`:

- **Seed 1128, one term.** Caveworld Tender, then Tribal Elder.
  - Mining 10, Plants 15, Social 5, Animals 5.
  - Passions: Mining (childhood) and Animals (career).
  - Traits: Undergrounder, Tough, Nervous, and Addicted (drug: Wake-up).
  - Naked Brutality arrival, so no doses. The ch5 "Getting doses" paragraph tells the table how to find more.
- **Seed 2026, two terms.**
  - Shooting 10, Construction 5, Intellectual 5.
  - Passions: Shooting and Intellectual.
  - Traits: Dull, Pretty, Great Memory, Depressive (Mood −4, threshold shift −1).
  - Mishap: Discharged.
- **Seed 77, three terms.**
  - Plants 14, Mining 10, Shooting 9, Construction 7, Animals 5.
  - Passions: Shooting and Plants.
  - Traits include Addicted, with 3 Smokeleaf in gear.
  - Painful Scar (−1 Mood only). Mood −5.

All three have two Passions and a named drug where Addicted. The Incapable tags draw from the corrected groups (none rolled here).

**Scyther raid.** Hand-traced with the Greyhook pregens: Marla with a knife, Sana with the bolt-action rifle, and Ivo (Incapable Violent). The dice are chosen to show each rule. The Scyther has 23 HP, Armor 3, Blades +4 for 8 damage at 2 AP, and Frenzy. It starts at position 3 next to its signal console.

- **Initiative.** d10 = 8, so the players open.
- **Round 1.**
  - Sana Takes Cover (1), Aims (1) and shoots (2). Augmented, keeping 7 + 6, +5 for 18: Triumph. 9 − 3 = **6**, so the Scyther drops to 17. Injury d10 5: Slowed.
  - The Slowed Scyther's Rush costs 3 AP. It reaches Close to Sana and cannot attack.
  - Marla moves to Melee (1) and stabs (2). 13 + 2 = 15: Success. 3 − 3 = 0 is raised to the **minimum 1**, so the Scyther is at 16.
  - Ivo can't fight. He Rushes two bands toward the console.
- **Round 2.**
  - Sana Aims and shoots: 13, Success. 6 − 3 = 3, so the Scyther is at 13.
  - The Scyther moves into Melee (Slowed, 2 AP) and attacks Sana (2). No cover against melee. 14 + 4 = 18: Triumph, 12 damage. Sana drops 17 → 5. Injury 3: Bleeding.
  - Had that hit Downed her, the Scyther would turn to Marla next round instead of finishing her.
  - Marla Flanks (1), since the Scyther is engaged with Sana, and stabs with the Edge: 9 + 4 = 13, Success, minimum 1. The Scyther is at 12.
  - Ivo Moves to position 3 (1) and works the console (2). Mind + Intellectual = +2: 12 + 2 = **14**, Success. Every linked mechanoid shuts down.
- **After.** Ivo Field Tends Sana's bleeding after the fight.
- **Result.** No deaths. The colonist who cannot fight ended the raid. Under the old rules the console had no position, so this exit could not happen.
- **Sim check.** `combat_sim --raid scyther --pcs 3`: Down 32.7%, death 0.12%, Lost 0.56%.

## Suggested cuts (recommendations only, not implemented)

- **Merge Beauty and Comfort into the Mood Room source.** Needs would keep only Food and Rest as Stress.
- **Drop Pain.** HP and Major Injuries already do its work, and the Condition Bane cap now limits it anyway.
- **One tech track for the core book** (Neolithic, Medieval, Industrial, Spacer). The detailed Tech Points / RP version would become optional.
- **Fold Defense Wealth into Wealth**, with turrets counting double for raid size.
- **Make 1–2 lifepath terms the default** and 3–4 an advanced option.

## Decisions for Rogério

1. **Recreation-free play.** If the table never takes Recreation (`needs_sim --policy routine`), Neurotic nets +4.63 work periods and suffers early Extreme breaks in 11% of colonies. The gate assumes players use Recreation when Stress is near the threshold. Should Neurotic lose its extra activity entirely, as the audit suggested?
2. **Very Neurotic** is modelled as an extra activity every second day, without RimWorld's +40% work speed. Is that acceptable?
3. **W50 example is trivial.** Seven tribals against five DP and a turret Down nobody (0%). The strongest legal W50 raid, three Pirate Gunners, Downs someone 16% of the time. Keep the tribal example (it shows reserves), or switch to gunners?
4. **Mood bands.** The new narrower bands (±2 / ±6) change existing thresholds for Sanguine, Depressive, Pessimist and Optimist characters. Are they acceptable?
5. **Elite rule.** No Elite or Boss tokens below Wealth 75 in the first 30 days. It was added because Elite Mercenaries captured colonists 48% of the time at W50.
6. **Dumb Labor** bars no skill now: it means no hauling or cleaning. Oren keeps it.
7. **The character sheet has no Burning Passion marker.** Only a Passion checkbox exists. Add one?
8. **Addicted at 21%** (34% after four terms) is still well above the vanilla backstory rate. Lower it further (for example, a 7+ roll)?
9. **Greyhook scripting.** Greyhook keeps the printed enemy order, and the raiders take Ivo's payment and leave once a colonist is Downed. Without the scripted order the dog fight is 19.2% Down, under the 20% floor.
10. **Manhunters and the Downed.** The audit listed manhunters among the attackers of the Downed. I found no wiki text supporting that, so only Predators and Murderous Rage attack casualties. Confirm against your own play.
11. **Cabin Fever trigger.** The current game drives it from the Outdoors need, and an older wiki section lists 7 days. The book uses three days without an outdoor period.
12. **Cautious-party withdrawals.** A cautious party withdraws a lot against the W15 Lancer and the W100 Centipede (25% / 23% Lost with three PCs). Losing the field costs a facility and Wealth. Is that the intended pressure?
