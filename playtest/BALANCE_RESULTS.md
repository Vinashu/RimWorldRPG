# Balance results

## v0.3.0 verification (AUDIT_2 fixes)

**Observed human sessions: 0.** Everything below comes from dice enumeration or seeded simulation (seed 20261128). Record dates, groups and timings in the field packet after actual play. Rerun every number with `npm test`; the gates that fail the build are listed under each table.

### What changed in the model

* **Nobody executes the Downed.** Enemies ignore a Downed colonist and move on, as raiders do in RimWorld. Human raiders who reach a Downed colonist Carry Off instead: the colonist becomes a Captive and the colony gets a Rescue hook. Only Predators (Warg, Wolf) and a Murderous Rage break attack a Downed colonist. Sources: [Downed](https://rimworldwiki.com/wiki/Downed), [Raid](https://rimworldwiki.com/wiki/Raid), [Predator](https://rimworldwiki.com/wiki/Animals#Predators).
* **Death is counted for the whole fight, not round three.** The old figures only looked at the first three rounds and missed a bleed-out deadline bug. Each fight now runs until the colony clears the map, the raid leaves, or the colonists withdraw. The release gate is a final colonist death rate of 10% or less, and a capture rate of 15% or less, for every printed composition, mechanoids included. No exemptions.
* **Mechanoid drops carry a Signal Console** at range position 3 (ch7, ch8). Wrecking it sends the drop home.
* **Minimum damage.** A Success that beats armour deals at least 1 damage and a Triumph at least 2, so low-damage weapons can wear down armour, as armour in RimWorld sometimes fails to stop a hit ([Armor](https://rimworldwiki.com/wiki/Armor)).
* **Legal compositions.** One roster group per raid, one human faction, at most one Lancer, at most one Predator, no Elite or Boss tokens below Wealth 75 in days 1–30, and one Veteran below Wealth 75 (two from 75). A manhunter pack is one species, and insects come only from an Infestation.

### Simulated tactical results

10,000 fights per cell, cautious party policy, the defences listed in ch8 for each Wealth. **Down** = at least one colonist Downed by round three. **Death**, **Captive** and **Lost** are final results for the whole fight; Lost means the colonists withdrew or the raid was not cleared in fifteen rounds (the colony then loses the field, see ch8).

| Wealth | Force (ch8 example) | 3 PCs: Down / Death / Captive / Lost | 4 PCs: Down / Death / Captive / Lost | Mean clear rounds (3 / 4) |
| ---: | --- | --- | --- | --- |
| 15 | One Lancer | 65.7 / 9.8 / 0 / 25.0 | 62.3 / 6.8 / 0 / 21.3 | 3.0 / 2.8 |
| 30 | One Scyther | 32.7 / 0.1 / 0 / 0.6 | 46.7 / 0.1 / 0 / 3.2 | 2.7 / 2.7 |
| 41 | Three Pirate Gunners, two DP | 49.2 / 0.1 / 13.1 / 13.8 | 33.3 / 0 / 1.0 / 2.9 | 3.1 / 2.6 |
| 50 | Seven Tribal Warriors, five DP and a turret | 0 / 0 / 0 / 0 | 0 / 0 / 0 / 0 | 2.9 / 2.6 |
| 100 | Centipede and Lancer, five DP and a turret | 75.7 / 5.3 / 0 / 23.1 | 72.9 / 3.3 / 0 / 19.5 | 3.2 / 3.2 |

No cell had all colonists Downed by round three. Gates: Down between 30% and 80% at Wealth 15–41 and at most 80% above; final death ≤10%; captured ≤15%. All pass.

**A reckless party** (no cover-seeking, always aims) dies less often in the Lancer fights because it ends them sooner: W15 8.2% / 0.6% death (3 / 4 PCs), W41 1.7% death and 4.3% captured, W100 4.7% / 0.5%.

**The costliest legal alternatives** (`python scripts/combat_sim.py --maximal`). At Wealth 15–30 a four-muffalo manhunter pack is the deadliest legal pick (9.8% death with three PCs), then alpacas (5.6%). With W50's five DP and turret, three Pirate Gunners Down someone in 16% of fights (death 0%, captured 0.3%), the most of any legal W50 raid. The printed seven tribals are the easiest: see the decision list in `CHANGES_AUDIT2.md`.

**Defences still matter.** At Wealth 41 three colonists facing three gunners had a 66.6% Down rate bare, 49.2% with two DP and 35.7% with two DP and a powered turret.

**Before these fixes.** The same printed rosters under the old Merciless rules, with the bleed-out bug fixed and fights run to the end, killed a colonist in 27% (W15), 56% (W30), 56% (W41, 85% captured or executed), 99.8% (W50, then Scyther, Warg and Megascarab) and 52% (W100) of three-PC fights. The pre-FIX_PLAN rosters (`--baseline`) still kill 51%, 53% and 45% at W30, W50 and W100 under the new rules. Each mixes roster groups or brings more Veterans than its Wealth allows, so none is a legal example.

For the campaign comparison, Sana has the rifle and Marla has the revolver and flak vest. The four-person fixture gives the fourth colonist a revolver. The cautious party takes light cover, focuses a nearby opponent, assigns Ivo to aid or stabilise, carries a Downed ally toward the exit, and withdraws once every colonist on the field is Downed or carried. Enemies act in a shuffled order each round. A completed break costs one turn. Armour ratings are fixed and long-term recovery is omitted. These choices limit how far the estimates transfer to a different party or battlefield.

### Greyhook at the contested ruin

10,000 fights per cell with the printed pregens, the enemy side opening, and the printed enemy order (the dogs enter in pairs). The raiders break when the lookout falls. They came for a price: once a colonist is Downed, Ivo pays and the raiders leave, which is the scene's printed exit.

| Party | Dogs: Down by round 3 / final death | Raiders: Down by round 3 / final death / captured |
| --- | --- | --- |
| Three | 21.9% / 0% | 39.3% / 0% / 0.06% |
| Five | 30.0% / 0% | 42.0% / 0% / 0% |

Gate: Down between 20% and 80%, death ≤10%, captured ≤15%. All pass. Paying the raiders' demand before the fight ends the standoff without an attack. With the warning at the lean-to, a colonist at the gate can spend 2 AP to open it and 2 AP to ring the bell before the dogs act.

One unarmoured 17-HP target in the open had a 36% risk from a Lancer shot. Spending one DP to reduce a Triumph to Success reduced that risk to 0%. The unassisted results in light and heavy cover were 21% and 0%.

**Minimum damage, knife against a Scyther.** At +2 the tiers are 36 / 43 / 21%. Under the old rules a knife averaged 0.21 HP per attack against the Scyther's armour; with the minimum it averages 0.85.

**Flak Vest.** It now covers the vitals: on a Major Injury the chance of an internal-organ result falls from 20% to 4% ([Flak vest](https://rimworldwiki.com/wiki/Flak_vest): neck, torso and internal organs, not the head).

### Mood and work

2,000 three-person colonies over 22 days (`python scripts/needs_sim.py --check`). The scenario: sleeping on the ground on nights 1–2, bedrooms from day 10, pressure, watch and ugly-room days from day 8, raid days 11 / 16 / 21, and visitors fed every third day. The breaks are rolled on the ch4 tables. Passion work gives +1 Mood. The party follows the **adaptive** Recreation policy: a colonist spends a work period on Recreation when Stress is within 1 of their threshold. Recreation removes 1 Stress.

| Trait | Breaks in 15 days | Early Extreme | Work periods in 22 days | Minor / Major / Extreme |
| --- | ---: | ---: | ---: | --- |
| Neutral | 0.780 | 0 | 57.45 | 1.05 / 0.65 / 0.06 |
| Pessimist | 1.052 | 0 | 56.55 | 1.40 / 0.92 / 0.09 |
| Optimist | 0.670 | 0 | 58.58 | 0.93 / 0.57 / 0.05 |
| Neurotic | 2.401 | 0 | 56.72 | 2.45 / 1.68 / 0.50 |
| Very Neurotic | 2.611 | 0 | 53.53 | 2.66 / 1.89 / 0.53 |

Gates: no Extreme break in the first week, Pessimist/Optimist break ratio ≥1.40 (measured 1.57), and Neurotic and Very Neurotic must not gain net work (measured −0.74 and −3.93 periods against Neutral). All pass. Under the old model Neurotic gained +17.2 periods and the ratio was 1.34; that model also never counted the extra activity against the colonist's Stress.

**Sensitivity: a party that never takes Recreation** (`--policy routine`, report only, not gated). Neutral 0.457 breaks, but Neurotic 3.10 and Very Neurotic 3.84 breaks with an early Extreme in 11–12% of colonies, and Neurotic nets **+4.63** periods. A Neurotic colonist pays off only if the table ignores their Stress. This is listed for Rogério's decision.

Mood bands are narrower than before (ch4): ≤−6 shifts the threshold −2, −5 to −2 shifts −1, −1 to +1 is neutral, +2 to +5 shifts +1, ≥+6 shifts +2. With the old ±4 / ±8 bands a single Mood thought rarely moved the threshold, and the Pessimist/Optimist gap could not reach the target.

### Thirty-day Storyteller campaigns

1,000 seeds per persona (`node scripts/storyteller_sim.js`). The three Crashlanded colonists start at 38 Wealth with 30 Meals. Each raid is composed legally from the day's budget and resolved with the tactical simulator (400 fights per roster). A death or a capture removes a colonist (−10 Wealth) until a Captive is rescued at the next quest offer. A lost field wrecks the most valuable facility, which goes into a rebuild queue. A Siege or Infestation forces an evacuation: a lost work day, no fight.

| Persona | Campaigns with a death | With a Captive | Lost field | Wealth drops (mean size) | Wealth day 15 / 30 (mean) | Campaigns with Extreme | Colony rolls per 5 days (p95 / max) |
| --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| Cassandra | 0.5% | 1.4% | 19.6% | 206 (9.5) | 50.7 / 58.5 | 11.9% | 3 / 4 |
| Phoebe | 0.5% | 0.4% | 14.5% | 148 (9.8) | 51.0 / 58.7 | 10.5% | 3 / 4 |
| Randy | 0.5% | 1.7% | 23.0% | 249 (9.4) | 50.4 / 58.4 | 19.7% | 3 / 7 |

No campaign was wiped out. No Extreme event fell before day 7. Gates: every grade within 1.5 points of the printed dice, no early Extreme, Relief after every Major or Extreme for Cassandra and Randy, Randy's Extreme campaigns ≤30% and longest gap between threats ≤15 days (measured 15: the forced threat after 13 quiet days, [Randy](https://rimworldwiki.com/wiki/Randy_Random)), Phoebe one threat per On window with the first window always used (1.26 windows per campaign before day 30, [Phoebe](https://rimworldwiki.com/wiki/Phoebe_Chillax)), death campaigns ≤10%, no wipe-outs, colony rolls per five days at p95 ≤8, and at least one Wealth drop. All pass. Randy's raid size is multiplied by a d6 (½, ¾, 1, 1, 1¼, 1½), matching the 0.5–1.5 range Randy uses in RimWorld.

The old campaign table showed identical Wealth for all three personas because raids never cost anything and deaths were not counted. The Wealth curve now dips after raids that are lost or that take a colonist.

### Lifepath calibration

40,000 generated characters. Earned skill points beyond childhood for one to four terms: 13.65 / 26.24 / 33.23 / 40.13; Mishaps 0.50 / 0.95 / 1.35 / 1.74. At least one Incapable group appeared on 30.7% of characters. Two or more Passions at creation: 90.4% (was 4.2%). Addicted: 21% overall (was 35%), 10% after one term and 34% after four, and the generator names the drug and adds three starting doses unless the scenario is Naked Brutality.

### Setting checks

The break tables use only names from the base game's [Mental break](https://rimworldwiki.com/wiki/Mental_break) list. Minor: Sad Wander, Hide in Room, Food Binge, Insulting Spree, Targeted Insulting Spree, Insults Turn to Blows. Major: Daze, Tantrum, Targeted Tantrum, Bedroom Tantrum, Sadistic Rage, Social Drug Binge, Corpse Obsession as a fallback. Extreme: Berserk, Catatonic Breakdown, Murderous Rage, Run Wild, Hard Drug Binge, Slaughterer, Jailbreaker, Given Up and Leaving. 

Crying, Giggling, Dark Visions and Insane Ramblings belong to the Biotech and Anomaly expansions and are left out. Murderous Rage and Run Wild are much rarer in small colonies, Given Up and Leaving needs eight or more colonists, and a Pyromaniac's Extreme break is a Fire Starting Spree, as in the game. Fixation, Hoarding, Abrasive Lashing and Sadistic Outburst were invented for the tabletop and are gone.

The work groups follow [Work](https://rimworldwiki.com/wiki/Work); Passion Mood follows [Skills](https://rimworldwiki.com/wiki/Skills#Passion). Season names describe northern temperate latitudes. [Backstories](https://rimworldwiki.com/wiki/Backstories) · [Time](https://rimworldwiki.com/wiki/Time)

### Four continuing settlements, on paper

Each row follows the named arrival through the same 22 days, with ordinary work results and a neutral visitor on day 5. The highest Social spends that morning's job, rolls 13 and offers the visitor the open slot. The new Specialist joins for supper and begins work tomorrow.

On day 12 a public thank-you raises Loyalty from 2 to 3. The leading worker Pushes once on day 15 (11 plus a 4), marks 1 Stress, then spends a job on Recreation on day 16 and removes it. We hold other Stress triggers neutral and assume bedrolls or prepared ground; these are worked campaign snapshots, not random events.

Book one job per worker per period. Cook each 2 Food into 3 Meals. Hunt for 2 Food when the pantry is short. Earlier-period outputs can fund later work. After rations, cut timber, reserve and complete enough lean-tos for three sleepers each, convert 15 Ore into 75 Steel, and reserve 25 Wood and the Steel for the lab. Building adds 5 CP per period. The lab unlocks at 100 CP, then one researcher per period can earn 50 RP. Spare hands hunt or rest.

Bank any research beyond the single named target for the following project. Resource cells show **Meals / raw Food**, and the Lab cell shows completed CP out of 100. Wealth includes the recruit, a finished lab and any purchased level.

| Arrival | Day | Pantry | Lean-tos / lab CP | Target (banked RP) | Lead Stress / recruit Loyalty | Wealth |
| --- | ---: | --- | --- | --- | --- | ---: |
| Crashlanded | 1 | 24 / 0 | 1 / 0 | working toward Industrial 3 (0) | 0 / — | 38 |
| Crashlanded | 15 | 8 / 2 | 2 / 100 | working toward Industrial 3 (1650) | 1 / 3 | 51 |
| Crashlanded | 22 | 9 / 0 | 2 / 100 | bought Industrial 3 (900) | 0 / 3 | 55 |
| Naked Brutality | 1 | 1 / 0 | 0 / 0 | working toward Neolithic 2 (0) | 0 / — | 11 |
| Naked Brutality | 15 | 2 / 2 | 1 / 100 | bought Neolithic 2 (50) | 1 / 3 | 25 |
| Naked Brutality | 22 | 4 / 0 | 1 / 100 | bought Neolithic 2 (1050) | 0 / 3 | 25 |
| Rich Explorer | 1 | 1 / 0 | 0 / 0 | working toward Spacer 2 (0) | 0 / — | 18 |
| Rich Explorer | 15 | 2 / 2 | 1 / 100 | working toward Spacer 2 (250) | 1 / 3 | 31 |
| Rich Explorer | 22 | 4 / 0 | 1 / 100 | working toward Spacer 2 (1250) | 0 / 3 | 31 |
| Lost Tribe | 1 | 90 / 0 | 2 / 0 | working toward Medieval 1 (0) | 0 / — | 54 |
| Lost Tribe | 15 | 12 / 2 | 2 / 100 | bought Medieval 1 (1600) | 1 / 3 | 67 |
| Lost Tribe | 22 | 12 / 2 | 2 / 100 | bought Medieval 1 (2650) | 0 / 3 | 67 |

## Observed sessions

Zero sessions recorded for this revision. Use the [field record](GREYHOOK_FIELD_PACKET.md) for the three-player Greyhook game, the same group’s continuation and the two independent tables. Timing, enjoyment and observed balance await those games.

## Earlier manuscript baseline

The following fixtures describe the preceding revision. Use the v0.3.0 results above when the rules differ.


Reproduce with `python scripts/balance_fixtures.py`. All records below are enumerations or simulations. Human sessions recorded here: 0.

| Rule | Struggle | Success | Triumph | Red 1 / 10 |
| --- | ---: | ---: | ---: | --- |
| -1 | 64 | 30 | 6 | 10 10 |
| +0 | 55 | 35 | 10 | 10 10 |
| +2 (also mixed Edge) | 36 | 43 | 21 | 10 10 |
| +5 | 15 | 40 | 45 | 10 10 |
| Augmented | 290 | 477 | 233 | 100 100 |
| Impaired | 785 | 192 | 23 | 100 100 |
| Double Edge | 0 | 55 | 45 | 10 10 |
| Double Bane | 90 | 10 | 0 | 10 10 |

On 11 a Push produces five Successes and one Triumph across six faces. One Success triggers Panic. At Stress 0 or 5, pay to reach 1 or 6. A fixed Panic die of 3 gives 4 or 9 respectively. Check personal threshold at scene end.

| Greyhook group | Weak | Decent | Barricaded | All dogs acting → one pair, enemy AP ceiling |
| --- | ---: | ---: | ---: | --- |
| 3 | 3.71% | 38.36% | 57.93% | 24 → 8 |
| 5 | 1.52% | 35.66% | 62.82% | 40 → 8 |

## Matched tactical probes

**One changed parameter.** Compare the same quickstart dog pack, opening range, initiative, two 2-AP noise jobs and four AP per actor. Change simultaneous dogs from the entire pack to two. The table above measures available AP before opponents act. A single 4-AP lookout can ring and open before activation at the lean-to. At the ruin the first pair acts before the crew. Reinforcements enter next round. These ceilings measure exposure, not predicted damage.

| PCs / events / site | Midday and dusk ledger (other workers rest) | Finale and dawn |
| --- | --- | --- |
| 3 / A+B / ruin, decent | Ivo tends with guest's dose, Sana hunts 2 Food. At dusk cook +3 Meals and buy 2 for 10. | Raiders open talking. Ivo offers scrap. Keep roof, 5 Meals after eating 6, 20 Silver, no scrap, guest saved. Win. Both sides had 12/8 AP capacity, no attacks. |
| 3 / B+C / weak lean-to | Spend scrap, repair in a job, hunt 2, cook 3. Trader sells two Meals for 10. | Pack. Ivo uses warning to open gate and ring bell. PCs/dogs 12/8 AP available per round, 4/0 spent before it ends. Three alive, shelter, 5 Meals, 20 Silver. Win. |
| 5 / A+C / ruin, decent | Save guest, hunt twice (+4 Food), cook twice (+6 Meals). Hold scrap. | Pack opens. In the casualty variant Sana starts Downed at 0 with a live clock. Ivo tends, the guest rings and Marla opens. Four able PCs/one pair have 16/8 AP. Five living, 6 Meals after eating 10, 30 Silver, retained scrap. Win if casualty stabilised. |
| 5 / B+C / damaged lean-to | Frame costs scrap. Trade Oren's goods for 20, buy heater for 20. Shelter abandoned before repairs. | Raiders. In the repeat with one PC Downed Ivo carries them to safety. Leave stores and heater. Five escape, no shelter or Meals, no defended site. Four able PCs/four raiders had 16/16 AP. Lose this site. Negotiate its return tomorrow. |

Use the matched variants at either size: an unavailable fighter reduces the party's ceiling by 4 AP. A damaged shelter takes a job that could have yielded two Food. Ivo can buy the standoff, handle the bell or carry a casualty. The table has yet to establish actual spotlight or time.

## Meals, research and a raid

Three workers, nine assignments, standard yields: hunt twice for 4 Food and 2 Textile, cook twice for 6 Meals, eat 6. Five jobs remain. With one worker resting, two jobs remain. In a poor field two Struggle harvests and one ordinary cook yield 3 Meals. Hunt for 2 Food and cook again for 3. Five jobs feed three, leaving one for recovery when a worker is absent. Choose hunting when exposed travel is acceptable. The higher yield gives up shelter work.

Industrial 1 → 2 costs 1,200 RP. At an available bench this takes 24 work periods: 24 days at one/day, 12 at two, 8 at three. A 50-RP Greyhook reward removes one period. A Sage adds 1 per day. The new level permits the ship-chart project; those 24 jobs could instead supply 120 building CP on funded projects. For a new low-tech lab see Ch. 6's timber, ore and 100-CP ledger.

Use the same one-round retreat probe at each budget. Budget includes three active PCs only where their Wealth fits; the 15-point probe has one. Order one standard tier-2 attack by each on-map foe, apply to an exposed casualty at 1 HP first. Everyone else has full HP. Alternate turns. Ready allies choose cover or Carry after the opening hit. Exposed remaining PCs receive later hits before their exit. The casualty is unarmoured and the other targets have full HP. In the solo case loss of the only PC ends the probe. Each tier-2 hit after the first targets a different full-HP PC. For the defense repeat add two wood walls (+1 Wealth, +2 dawn DP); keep identical rosters/draws and spend on earliest Successes. A wall's half-point raises wealth even when its reaction has been spent.

| Initial budget / roster | Initial / defended Wealth | Rounds / enemy attacks in either case | Downed / rescues without → with walls | DP spent |
| --- | --- | --- | --- | --- |
| 15 / 15 | 15 / 16 | 1 / 1 | 1 / 0 → 0 / 0 | 1 |
| 30 / 20 + 5 + 5 | 30 / 31 | 1 / 3 | 1 / 1 → 0 / 0 | 2 |
| 50 / 15 + 15 + 15 | 50 / 51 | 1 / 3 | 1 / 1 → 0 / 0 | 2 |
| 100 / 60 + 20 + 20 | 100 / 101 | 1 / 3 | 1 / 1 → 0 / 0 | 2 |

## Twenty-two-day food and shelter simulation

For each manifest run seeds 0–99 independently through day 15 and seven further days. Each colonist supplies three work periods. Work resolves by period, using stock from earlier periods. On day 15 the colony yields up to one day of ready rations to raiders and the first worker loses two periods to tending a casualty. Protect today's rations first, then cut 10/20/30 Wood and build a 5-CP lean-to costing 10 Wood, then replenish a two-day pantry. Ordinary +0 rolls for every worker. Gathering yields 1/2/4 raw Food, outdoor cooking turns 2 Food into 2/3/4 Meals. One pemmican ration counts as one Meal. Shelter in this measure means one three-person lean-to. A missing ration day is an exposure flag. Model no deaths, trade, hunger penalties, personal Mood, incidental red effects or night threats. Thus these figures measure work capacity under a defined policy, not survival odds. A recovery is an exposed colony that feeds everyone on day 22; a clean finish has no short day and holds a shelter.

| Start (PCs, Meals, Wealth) | Clean finishes | Exposed then fed | Still short on day 22 | Median pantry d15 / d22 | Sheltered by d22 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Crashlanded (3, 30, 38) | 75 | 25 | 0 | 1 / 7 | 100 |
| Naked Brutality (1, 0, 11) | 36 | 64 | 0 | 0 / 3 | 100 |
| Rich Explorer (1, 0, 18) | 36 | 64 | 0 | 0 / 3 | 100 |
| Lost Tribe (5, 100, 54) | 86 | 14 | 0 | 2 / 11 | 100 |

**Continuation probes for each arrival.** At the first lean-to each colony has unlocked shelter. Take a subsequent social scene with one open slot: 13 at neutral DC 13 recruits a Specialist at Loyalty 2. Public recognition brings Loyalty to 3. Add the recruit's 5 Wealth: 43 / 16 / 23 / 59 in manifest order before other improvements. For the same known Push at starting Stress 0 and 5, the paid values are 1 and 6. A Recreation period removes 1 Stress, leaving 0 or 5 if Panic did not change Stress. An Excellent bed resets either value to 0. These fixed snapshots are distinct from the food simulation.

**Advanced fork.** A capped builder uses Construction 30 on the hull. Preserve the completed drive, lab and charts on a launch Struggle. Spend the Ch. 8 replacement Meals and 5 repair CP before the next attempt. If the crew stays, spend the very same builder period on a private room for the recruit and carry the ready ship forward. Record training in a different used skill with room. The opportunity cost is a night's stores, one work period and the promise the colony chose to keep.
