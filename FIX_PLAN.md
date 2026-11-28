# RimWorld RPG v0.2.0: fix plan

*Written 28 Nov 2026 (America/Toronto). Companion to `evaluation.md`. Every number marked "computed" comes from `analysis/fix_plan_odds.py` and `analysis/raid_and_terms_mc.py` (output in `analysis/fix_plan_odds_output.md`; Monte Carlo seed 20261128). Nothing in the repo copy was touched. All file paths below are relative to the repo root, and all chapter names are the files in `chapters/`.*

**How to use this plan.** It is written to be followed by you or by a coding agent, in phase order, in the style of your own `RPG_COMPLETION_PLAN.md`: each item has an ID, the issue, where to change it, the proposed rule text or numbers, the knock-on files, and a **Pass when…** check. Items marked **[DECISION Dn]** depend on a choice in §1. Where I recommend a choice, the item is written for the recommended option, and the alternative is stated in one line.

**Two honest limits.**
1. *Computed* targets are exact enumerations or fixed-seed Monte Carlo of the proposed rules. They prove the numbers do what I say, not that the game is fun. Targets labelled *tunable* are my starting guesses and will move after Phase 7 (real dice) and Phase 9 (human play).
2. RimWorld facts (break names and severities, incapability groups, quadrum seasons) come from my memory of the game and from `evaluation.md`. Items that depend on them say **verify against the RimWorld wiki before finalising**. You know the game better than I do and can settle these in minutes.

---

## 1. Decisions only you can make

Each has a recommendation. If you say "go with your recommendations", the plan is written for those options.

| # | Decision | Recommendation | Why | Affects |
|---|---|---|---|---|
| D1 | **What does Struggle mean?** (a) Always "success at a cost"; real failure exists only in *fixed-DC procedures*. (b) Add a fourth tier, Fail, at ≤7. | **(a)** | Keeps the Draw-Steel-style three tiers your whole book and every fixture are built on. Failure stays available where it is a real outcome (launch, ambush spotting, peace talks, term survival). | F-01, F-02, CL-07 |
| D2 | **Edge/Bane size**: keep ±2 or change to ±1 (a double still shifts a tier). | **Keep ±2.** | One Edge = 20 skill points of modifier, which is why advancement feels invisible. Raising XP (D6) fixes that more cheaply than changing every example and fixture. If playtest still shows Edge swamping skill, ±1 is the fallback (computed: ±1 gives 21/43/36 at +3 vs 15/40/45 for ±2). | F-03, PR-01 |
| D3 | **Term Survival red die**: (A) align with the core roll (red 1 = Twist = boon, red 10 = Complication = cost); (B) keep the inverted "documented exception". | **A** | Same dice, same meaning everywhere. The exception will be misread at the table. | F-04, lifepath script |
| D4 | **Combat package**: cap creature attack modifiers by threat tier (+2/+3/+4/+5/+6), Triumph ×1.5 instead of ×2, one Attack action per turn, a Downed colonist dies only to a Triumph or a 2-AP Execute. Alternative: raise colonist HP to `20 + 2×Vigor` and change nothing else. | **The package.** | Computed: Lancer one-shot chance on a 17-HP colonist falls from 72% to 36% (21% in light cover, 0% in heavy). Only the bestiary data and ch4 text change, and the pregens' HP stay valid. The HP-only fix does not stop Triumph chains and leaves Aim worse than a second attack. | Phase 1 |
| D5 | **Mood model**: (a) Mood shifts the Panic threshold in bands, and Panic is `1d10 + (Stress − Threshold)`; (b) delete Mood and use Stress only. | **(a)** | Gives Optimist, Pessimist, Sanguine, Dull, Smokeleaf and the "pretty room" a real effect. Computed tables in MD-01/MD-02. | Phase 2 |
| D6 | **XP pace**: 1 XP/session now. Choose 3 XP/session (recommended), or milestone advancement. Also decide whether skills may exceed 30 after the first campaign. | **3 XP/session; allow 31–40 only on skills with Passion, at 2 XP per point.** | Computed: 3 XP gives one +1 step in 3.3 sessions (2.5 with Passion) instead of 10. A character can still only reach 30 points in one skill after about 10 sessions. | PR-01 |
| D7 | **Lifepath risk**: add a Mishap table with a Discharged result and aging from term 3 (recommended), or leave terms free. | **Add them.** | Computed: four terms give 60 points today (4× one term) and 43 under the proposal (2.9×), with expected Mishaps 1.76 vs 1.99. Four terms stop being a free choice. | PR-02 |
| D8 | **Routine colony work**: (a) automatic Success unless pressured, with an optional gamble (recommended); (b) automatic, but the tier depends on skill (Struggle yield at total ≤ 0); (c) keep a roll per colonist per period. | **(a)** | Removes about 27–63 rolls per session (evaluation P6). Skill still matters in pressured work, gambles and Triumph chances. If you want skill to matter in routine output, choose (b). | CL-01 |
| D9 | **Incapable**: rolled from backstory entries (recommended), or player-chosen in exchange for Inspiration. | **Rolled, with the player-chosen option as a variant.** | Faithful to RimWorld, where backstories force incapabilities. | MF-01 |
| D10 | **Disease, fire, temperature**: write minimal rules (recommended) or cut every reference. | **Write them, on one shared "Chain" mechanic.** | Sickly, Super-Immune, Pyromaniac, Cold Snap, Toxic Fallout and Food Poisoning all want the same thing. One mechanic is cheaper than six. | MF-02, MF-03, MF-07 |
| D11 | **Doors and Beds**: add to ch6 and `buildings.json` (recommended) or cut from `rulebook_toc.md`. | **Add.** | Beds feed healing and the Downed pace. A door already appears in the ch4 worked example. | MF-05 |
| D12 | **Psychic Drone "Gender specific"**: drop the gender clause (recommended), or add a gender field to sheets. | **Drop it.** | Gender is not recorded anywhere. Misandrist/Misogynist can say "people the character reads as men / women". | MF-06 |
| D13 | **Quickstart**: retire the variant rules and run Greyhook on the core rules (recommended). | **Retire.** | The first thing a new group learns should not be replaced later. | Phase 6 |
| D14 | **Raid budget**: Raid Points = Wealth (today) or a fraction, such as ½ Wealth. | **Decide after TL-01/TL-02.** | Computed first-cut exposure at Wealth 50 and 100 is still very high for passive PCs (CB-10). The sim with PCs acting back must decide. | CB-10, CL-07 |
| D15 | **Bionics**: "Edge once per scene on that limb's tasks" (ch6 text, recommended) or a permanent Edge. | **Once per scene.** | A permanent Edge on a 1,000-Silver part is a large, always-on bonus. | CL-04 |
| D16 | **Break tables**: confirm or edit the draft break lists in MD-03 (I drafted them from memory of RimWorld). | **Confirm, then lock.** | Only you can judge fidelity quickly. | MD-03 |
| D17 | **Randy's Extreme gate** (Extreme becomes Major while Wealth < 50). | **Yes.** | Computed: P(≥1 Extreme draw in 30 days) falls from about 46% to about 26%, and the first-three-days risk from 5% to 0%. | CL-07 |
| D18 | **Delete `chapters/GLOSSARY.md`** and make `glossary/glossary.yml` the only source. | **Delete.** | Two glossaries already disagree (CP, Inspiration, DP). | F-05 |
| D19 | **Tech Points in Wealth** (ch6 *Technology Points* says "sum the highest unlocked level in each category", but every ledger in the book counts only the top level, e.g. Industrial 2 = 8). (A) Sum all categories (the current sentence). (B) **Tech Points = the best single value among unlocked levels** (points per level × level), never reduced when you advance. | **B** | B reproduces every existing ledger (Crashlanded 38, ch8's Wealth 41, the raid table) and cannot fall when a colony researches the next category. | CL-02 |

---

## 2. Phases, effort and order of work

Effort: S = under a day, M = 1–2 days, L = several days. Counted for one person (or one coding agent) with you reviewing.

| Phase | Name | Effort | One line |
|---|---|---|---|
| 0 | Core definitions | M | Struggle, difficulty, the one-adjustment rule, red die, one glossary, canonical terms. |
| 1 | Combat lethality | L | Threat table, Triumph ×1.5, one attack per turn, Downed and Execute, cover and Defense Pool, ranges, weapons, turrets. |
| 2 | Mood and breaks | M | Mood moves the threshold, a new Panic formula, three real break tables, Needs → Mood. |
| 3 | Progression and lifepath | M–L | 3 XP, Mishaps and aging, trait rebalance, recruit power. |
| 4 | Colony bookkeeping | L | Routine work, Tech Points, facilities, equipment, Storyteller rules, sheets' game logic. |
| 5 | Missing features and undefined terms | L | Incapable, a shared Chain mechanic (disease, exposure, toxins), fire, Doors and Beds, every undefined term. |
| 6 | Quickstart alignment | S–M | Greyhook on the core rules; pregens and examples agree. |
| 7 | Tooling | L | Real-dice combat sim, a Storyteller sim that runs raids, chapter-vs-JSON checker, sheets, README, build. |
| 8 | Writing and presentation | S–M | Break up the dense rule paragraphs, cast list, README and labels. |
| 9 | Human playtest | L | Designer-led, then outside groups, with pass gates. |

**Suggested sessions (about 8).** Phase 7 is interleaved because each rules phase needs a script check to prove it.

1. **Session 1:** Phase 0 (F-01 to F-06) plus the TL-03 skeleton (forbidden-term list), so every later phase is checked automatically.
2. **Session 2:** Phase 1 rules (CB-01 to CB-09) and the data changes in `bestiary.json` and `weapons.json`.
3. **Session 3:** TL-01 (real-dice combat sim) and the CB-10 tuning pass; settle D14.
4. **Session 4:** Phase 2 (mood, panic, breaks) plus TL-05 (Needs/Stress sim).
5. **Session 5:** Phase 3 (progression, lifepath) plus TL-04 (generator update).
6. **Session 6:** Phase 4 (colony, equipment, Storyteller) plus TL-02 (Storyteller sim with raids).
7. **Session 7:** Phase 5 (missing features and terms), then Phase 6 (quickstart) and the sheets (TL-06).
8. **Session 8:** Phase 8 and the rest of Phase 7 (README, build), then a full green run of every script. Then Phase 9.

**Rule of order:** Do not start a later phase's text until the earlier phase's definitions are merged. Phase 1 uses Phase 0's "Edge/Bane/Aid" and "Struggle" definitions. Phase 2 uses the Phase 1 Stress/Panic hooks. Phase 5's Chain mechanic is reused by Phase 4's temperature and food rules.

---

## 3. Coverage matrix: every issue in `evaluation.md` → plan ID

| Evaluation item | Plan IDs |
|---|---|
| P1 combat lethality, balance probes hide it | CB-01 to CB-10, TL-01 |
| P2 mood and breaks thin; reaching threshold always breaks; severity inverted; README Daze/Social Fight | MD-01 to MD-05, TL-07 |
| P3 quickstart is a different engine | QS-01 to QS-05 |
| P4 Struggle as failure, no difficulty lever | F-01, F-02 |
| P5 progression swamped; terms free; recruits outclass PCs | PR-01 to PR-05, F-03 |
| P6 colony bookkeeping heavy | CL-01, TL-06 |
| P7 Incapable, disease, fire/temperature, undefined terms, TOC promises | MF-01 to MF-09 |
| P8 contradictions | §3.1 below (all 20) |
| 5.1 notation drift, two DC readings | F-03 |
| 5.2 traits (Gourmand, Neurotic, voices/Ugly, Beautiful/Pretty, Dull, Fast Learner, Table B 16%) and red-die inversion | PR-04, F-04 |
| 5.3 progression and capped characters | PR-01, PR-05 |
| 5.4 AP and Aim, bands, crits and Head death, Downed pace, Needs loop, Fatigued flat −2, Defense Pool | CB-02, CB-03, CB-04, CB-05, CB-06, MD-04, F-03, TL-05 |
| 5.5 equipment, colony terms, Tech Points, Wealth, Storyteller escalation, sim has no raids | CL-02 to CL-09, F-06, TL-02 |
| 5.6 inspirations (Draw Steel durability, Traveller risk, Alien panic escalation); Quadrum label | CB-01, PR-02, MD-02, CL-09 |
| 5.7 dense prose, example cast, Sana header | WR-01, WR-02, QS-04 |
| 5.8 completion-plan gaps (orders 03, 05, 06, 07, 08, 09, 11, 12, 13, 14) | Phases 1–9 (each order's gap has an ID above) |
| 7 scripts: validator does not check chapters; `balance_fixtures.py` faked; sim has no raids; README overstated | TL-01, TL-02, TL-03, TL-07, TL-08 |
| 8 next steps 1–3 | Phases 1, 2, 0/4/5 |

### 3.1 The 20 contradictions (`evaluation.md` §6) → plan ID

| # | Contradiction | Fix item |
|---|---|---|
| C01 | Term Survival red die vs core | F-04 |
| C02 | Bionics: three different effects | CL-04 |
| C03 | Oren Abrasive vs Kind | F-01 (Abrasive trigger and example) |
| C04 | Tess Intellectual 10 vs 30 | QS-04 |
| C05 | Sana Crafting 10 vs unlisted | QS-04 |
| C06 | CP name, two glossaries | F-05 |
| C07 | Flat modifiers vs the one-adjustment rule | F-03 |
| C08 | "Always hits" vs "miss" vs "scatter on miss" | CB-05 |
| C09 | Tech Points example impossible | CL-02 |
| C10 | Facilities effect text vs stats | CL-03 |
| C11 | Day-period names | QS-02 (names fixed globally by F-06) |
| C12 | Quickstart Story Die extras | QS-01 |
| C13 | Wanderer Joins vs recruit template | CL-08 |
| C14 | Panic triggers (ch9 red 10) | QS-01 |
| C15 | README (Daze, Social Fight, tools list, licence) | TL-07, MD-03 |
| C16 | Character sheet "Level" and missing fields | TL-06 |
| C17 | Base sheet recommended defense, defaults, "Days: 5" | TL-06 |
| C18 | Item names (Bionic Hand/Jaw, Denture) | CL-05 |
| C19 | LMG referenced, not in ch5 | CL-05 |
| C20 | Pirate tech level (3 vs 2) | CB-01 |

---

## Phase 0: Core definitions (effort M)

Goal: every later rule can say "Struggle", "Edge", "Aid", "difficulty" and "CP" and mean one thing.

### F-01 Define Struggle, and where failure really exists   [DECISION D1]
- **Issue:** ch1 and ch3 say Struggle = "Success with a Major Cost", but ch4 *Ambushes* (Tier 1 = ambushed), ch7 *When a relationship changes* (peace-talk Struggle = −20 Goodwill) and ch8 *Optional ship escape* (Struggle = lands back on the pad) treat it as failure. Abrasive (ch2 Table B) triggers on a "failed Social check", which is undefined. Evaluation P4, C03.
- **Change in:** ch1 *Tiers of Success*; ch3 *Checks with a fixed DC* (becomes a table of procedures); ch4 *Ambushes*; ch7 *When a relationship changes*; ch8 *Optional ship escape*; ch2 Table B Abrasive and *Trait Notes* example; `glossary/glossary.yml`.
- **Proposed rule text.**
  - *ch1 Tiers of Success, Struggle:* "You do what you set out to do, and it costs you. The Storyteller picks one Major Cost from this menu, or invents one of equal size: **Time** (the task takes one more period, or a scene clock ticks), **Supplies** (spend one unit of the resource involved), **Harm** (1d4 HP or 1 Stress), **Exposure** (noise or attention: an enemy notices, a hazard advances), or **Reduced result** (half the yield, or damage ×½ in combat)."
  - *New rule in ch3:* "A roll never simply fails. Only a **Fixed-DC procedure** can fail. Each is listed in the table below with its Pass and Fail result. 'Failed check' in any rule means a Fail in that table."
  - *Fixed-DC table (ch3), starting entries:* Term Survival (DC 12), Recruitment (DC 13 neutral, 15 hostile), Shock Lance resist (see CB-09), **Ambush spotting (DC 12, Mind + Intellectual or Spirit + Animals; Pass: you spot it and may take cover first; Fail: you are ambushed)**, **Peace talks (DC 13 at Wary, DC 15 at Hostile; Pass: +50 Goodwill, a Triumph also grants safe passage; Fail: −20)**, **Ship launch (DC 13, Mind + Intellectual, crew may Aid; Pass: launch; Fail: lands back on the pad, lose 5 CP)**. The **Wimp** trait (ch2 Table B, DC 10, Stunned on a fail) is already a fixed-DC check and belongs in the table. Audit ch4 *Foraging and Rations* for further binary outcomes and add them.
  - *Abrasive:* "When you roll a **Struggle on a Social check**, you start a Social Fight unless you spend 1 Stress."
- **Knock-on:** ch2 *Trait Notes* example must not use Oren (he is Kind in ch9). Use a different named colonist (see WR-02). `data/events.json` and `data/factions.json` if they carry the peace-talk outcome. Glossary: Struggle, Major Cost, Fixed-DC procedure, Fail.
- **Verify. Pass when:**
  - `rg -n "Struggle"` in ch4, ch7 and ch8 shows no passage where Struggle is a failure, and every "fail" or "failed" in the chapters resolves to a row in the Fixed-DC table (TL-03 rule R-FAIL).
  - Peace-talk odds are printed by the odds script: at modifier +3 and DC 13 the Pass chance is 64%, at DC 15 it is 45% (computed).
  - ch2 Abrasive text and the example use different characters from the ch9 pregens.

### F-02 Add a difficulty lever
- **Issue:** ch3 *Difficulty Without DCs* only offers ±2 or harsher costs. Draw Steel-style games rely on difficulty that changes tiers. Evaluation P4.
- **Change in:** ch3 *Difficulty Without DCs* (rewrite), ch1 *Modifiers* (one pointer sentence), `glossary.yml`.
- **Proposed rule text (the ladder is applied by the Storyteller before the roll):**

| Difficulty | Effect | At +3 (Struggle / Success / Triumph) | At +5 |
|---|---|---|---|
| **Routine** | No roll. The task succeeds (see CL-01 for colony work). | n/a | n/a |
| **Standard** | No adjustment. | 28 / 44 / 28 | 15 / 40 / 45 |
| **Hard** | One Bane (circumstance). | 45 / 40 / 15 | 28 / 44 / 28 |
| **Severe** | Two Banes (tier shifts down; Triumph impossible). | 72 / 28 / 0 | 55 / 45 / 0 |
| **Impossible** | No roll. Change the situation first. | n/a | n/a |

  Add: "Difficulty only ever adds Banes. Preparation, tools and help earn Edges."
- **Knock-on:** ch3 *Skill List* examples that say "hard" or "very hard" should use the ladder words. Cross-check against CB-05 (cover as Banes).
- **Verify. Pass when:** the table's numbers match `core_odds.py` §B (they are the Plain, Bane and Double Bane rows); `rule_fixtures.js` has a fixture for one Hard and one Severe roll.

### F-03 One-adjustment rule, Aid, and Edge/Bane notation   [DECISION D2]
- **Issue:** ch1 step 3 says a roll gets a single Edge or Bane adjustment, but Fatigued −2 (ch4 *Core Needs*), Anxious −2 (ch4 Panic table), Hospital +2 on Medical (ch6 *Facilities*), Luciferium +2 on Attribute checks and Cowboy Hat +1 Social (ch5) are flat numbers outside that rule. Notation also drifts: "+1 Edge" (ch2), "Edge (+2)" (ch3), "+2 Edge" (ch5 bionics, Go-Juice) and "two Edge sources" (ch5 drugs). ch3 also has a second reading of the dice for fixed DCs. Evaluation C07, 5.1, 5.4.
- **Change in:** ch1 *Modifiers*; ch3 *Checks with a fixed DC*; ch2 trait text; ch4 Needs and Panic tables; ch5 gear, drugs, bionics; ch6 *Facilities*; `data/items.json`, `data/buildings.json`, `data/lifepath.json` where modifiers are stored.
- **Proposed rule text.**
  1. Vocabulary: "An **Edge** or **Bane** is a source. A source is never written '+1' or '+2'. Count your Edge sources and Bane sources. Cancel them one for one. The side left over gives one source (±2 to the total), two or more give a tier shift (as ch1 already says)."
  2. Add one new, small rule: "An **Aid** is a flat +1 or −1 from a minor item or condition. **Only the single largest Aid applies to a roll**, and it never shifts a tier and never counts as an Edge or Bane source."
  3. In **fixed-DC checks**, "Edge and Bane add or subtract 2 each (net count, at most two sources). There is no tier shift." (Removes the two-readings problem. Recruitment's Loyalty then uses the margin over the DC, not the tier: margin 0–3, 4–7, 8+.)
- **Conversion list (apply everywhere):**

| Today | New |
|---|---|
| Fatigued −2 to all rolls | **One Bane** on all rolls |
| Anxious −2 | **One Bane** on Dexterity and Shooting rolls |
| Hospital +2 on Medical | **One Edge** on Medical checks made in the Hospital |
| Luciferium +2 to Attribute checks | **One Edge** on Attribute-only checks for the dose duration |
| Cowboy Hat "+1 Social" | **Aid +1** on Social checks |
| Go-Juice "two Edge sources" | **One Edge** on Melee for the scene (a Double Edge, at +3, is 0/28/72; too strong for a 100-Silver drug) |
| Bionic "+2 Edge" | See CL-04 |
| "+1 Edge" (ch2 traits) | "one Edge" |
| Smokeleaf "two Banes" | Keep, but write "Double Bane (two sources)" and describe it |

- **Knock-on:** glossary (Edge, Bane, Aid, Source, Double Edge/Bane), ch2 worked examples, `scripts/rule_fixtures.js` fixtures that use flat numbers, `sheets/js` (modifier display), ch9 pregen text.
- **Verify. Pass when:** TL-03 rule R-NOTATION finds no match for `\+[12] (Edge|Bane)` or "Edge \(\+2\)", every flat bonus in the chapters either is an Aid (at most +1/−1) or an Edge/Bane, and `rule_fixtures.js` has a fixture where an Aid +1 and an Edge are both present (total +3 base +2 +1).

### F-04 Align the Term Survival red die with the core   [DECISION D3]
- **Issue:** ch2 *Term Sequence* and ch3's fixed-DC table: red 1 = Critical Failure (negative trait), red 10 = Critical Success (positive trait). In the core roll (ch1 *Colonist Roll* step 6), red 1 = Twist, red 10 = Complication. Evaluation C01, 5.2.
- **Change in:** ch2 *Term Sequence* and its worked examples (Renn, Brin); ch3 fixed-DC row; `data/lifepath.json` (if it stores the labels); `scripts/lifepath_generator.js`; `scripts/rule_fixtures.js` (Renn and Brin fixed draws).
- **Proposed rule text (Option A):** "On a Term Survival roll, a red **1** is a **Twist**: you gain a boon (a positive trait, or an extra item). A red **10** is a **Complication**: you gain a cost (a negative trait). The probabilities (10% each) are unchanged." Rename the labels "Critical Failure/Success" to "Twist/Complication" in the table.
- **Alternative (B):** keep the old meaning but print "**Reversed here**" in bold in the Term Survival table and in the glossary. I advise against it.
- **Knock-on:** re-run the Renn and Brin fixtures with the red values swapped so they still produce the same characters (their trait results swap sides). Update the quickstart's lifepath mention if any.
- **Verify. Pass when:** `node scripts/rule_fixtures.js` passes with the fixtures' red values mapped to the new meaning; `rg "Critical (Failure|Success)" chapters` returns nothing.

### F-05 One glossary   [DECISION D18]
- **Issue:** `chapters/GLOSSARY.md` and `chapters/ZZ_Glossary.md` disagree: CP is "Crafting Points" vs "Construction Points"; Inspiration is "reduce Stress" vs "grant Edge or Bane"; Defense Pool definitions differ. Evaluation C06, 5.8 (order 13).
- **Change in:** `glossary/glossary.yml` (single source), delete `chapters/GLOSSARY.md`, regenerate `ZZ_Glossary.md` with `glossary/build_glossary.js`, `rulebook_toc.md`, `scripts/build_rulebook.js` if it references the file.
- **Proposed decisions inside the merge:**
  - **CP = Construction Points.** ch3 and ch6 already use it for Building; retitle the ch5 *Crafting Points (CP)* heading to match, and say "CP also pays for crafted items" if that is how ch5 uses it. Verify how ch5 and ch6 use the unit before editing.
  - **Chapter text is the authority.** For Inspiration and DP, read ch1 and ch4/ch6 and make the glossary copy them.
  - Add every term from MF-06 and the vocabulary from F-01 to F-03 (Struggle, Major Cost, Fixed-DC procedure, Aid, Source, Chain, Execute, Frenzy, Threat tier).
- **Verify. Pass when:** `node glossary/build_glossary.js --validate` passes; `chapters/GLOSSARY.md` is gone; TL-03 rule R-TERMS finds no capitalised game term in the chapters that is missing from `glossary.yml`; `rg "Crafting Points"` returns nothing.

### F-06 Canonical vocabulary list (names, units, periods)
- **Issue:** Security, Defense, Defense Points, Defense Pool and DP are used loosely (ch6, ch7 biomes say "+1 Defense" and "+1 Security"). "Rations" vs "Meals" (ch2 Gourmand says "2 Rations per day", ch4 *Core Needs* says 2 Meals). Day periods (C11). "Poor meal" is undefined. Evaluation 5.5, 5.2, C11.
- **Change in:** ch6, ch7 biome table, ch4 *Core Needs* and *Foraging and Rations*, ch2 Table B, `data/game_data.json`, `data/buildings.json`, glossary.
- **Proposed canon:**
  - **Security** = the number printed on structures and biomes. **Defense Pool (DP)** = the spendable points a base has per raid (derived from Security). Replace all "Defense" and "Defense Points" with one of those two. State the Security → DP derivation once in ch6.
  - **Meals** = daily food unit for colonists. **Rations** = travel food only, defined in ch4 *Foraging and Rations*.
  - **Day periods** = Morning, Afternoon, Evening, Night (ch1, ch6). ch9 will be fixed in QS-02.
  - **Meal quality:** Poor (raw or pemmican) / Simple / Fine / Luxury. Define "Poor meal" as the lowest, with its Mood effect in MD-04.
- **Verify. Pass when:** TL-03 rules R-TERMS and R-FAIL report zero uses of "Defense Points", "Dawn", "Midday", "Dusk" and a mixed "Rations/Meals" in non-travel text.

---

## Phase 1: Combat lethality (effort L)   [DECISION D4]

Target numbers below are all *computed* (`fix_plan_odds_output.md` §1–§3, §13). Baseline facts: HP is `15 + 2×Vigor` (ch4 *Death and Downed*), so colonists have 13–21 HP; Downed lasts `max(1, Vigor)` hours; attacks always hit; Triumph is ×2 plus a Major Injury; there is no limit on attacks per turn (ch4 *Action Points*, *Attack Resolution*).

### CB-01 Threat tiers cap creature modifiers (also fixes C20)
- **Issue:** Lancer is +8 (Dex 4 + Shooting 4), Scyther +8, Megaspider +9, Thrumbo +13; PCs top out near +6. A Lancer one-shots any colonist from full HP 72% of the time. Evaluation P1, C20.
- **Change in:** ch7 stat blocks (add a Threat column and an Atk column), ch7 *Encounter roster* costs unchanged; `data/bestiary.json` (add `"threat"` and `"attackMod"` per entry); ch7 Pirate tech level.
- **Proposed rule text:** "A creature's attack modifier is its Attribute plus Skill, **but never more than its threat cap**: Grunt +2, Regular +3, Veteran +4, Elite +5, Boss +6."
- **Assignment (starting point; roster costs unchanged):**

| Threat | Creatures |
|---|---|
| Grunt (+2) | Feral Dog, Megascarab, Boar, Alpaca |
| Regular (+3) | Warg, Wolf, Spelopede, Pirate Gunner, Tribal Warrior, Muffalo |
| Veteran (+4) | Lancer, Scyther, Megaspider |
| Elite (+5) | Elite Mercenary |
| Boss (+6) | Thrumbo, Centipede (its printed +3 stays +3; the cap only lowers) |

- **Pirate tech level (C20):** make `bestiary.json` Pirate Gunner Industrial 3 to match ch7's Pirate Gangs line (the Gunner's gear works at either level). Or change ch7 to Industrial 2; pick one and say so.
- **Numbers (computed, armour 0, Triumph ×1.5, per shot, full-HP target; open / light cover / heavy cover):**

| Attacker | vs HP 13 (Vigor −1) | vs HP 17 | vs HP 21 |
|---|---|---|---|
| Lancer today (+8, ×2) | 72% / 55% / 0% | 72% | 72% |
| **Lancer proposed (+4, 12 dmg)** | **36% / 21% / 0%** | **36% / 21% / 0%** | 0% |
| Scyther, Megaspider (+4, 8 dmg) | 0% | 0% | 0% |
| Elite Mercenary (+5, 8 dmg) | 0% | 0% | 0% |
| Pirate Gunner, Warg, dogs | 0% | 0% | 0% |
| Thrumbo (+6, 10 dmg), Boss | 55% / 36% / 0% | 0% | 0% |

  (Today: Scyther and Megaspider are 72% and 79% vs HP 13; Elite Mercenary 64%; Thrumbo 97%.)
- **Alternative packages for the Lancer** (HP 17, light cover, per shot, computed): cap +5 only = 28%; cap +5 and ×1.5 = 28%; **+4 and ×1.5 = 21%** (recommended); Lancer damage 10 = 0%. Keep the Lancer's 12 damage if you want it to stay a "glass cannon that can still drop a Vigor ≤ +1 colonist" (36% open, 21% light, 0% heavy). If you want zero one-shots, set its damage to 10 (D4 variant).
- **Knock-on:** ch7 Thrumbo and Megaspider text ("Deadly", "Legendary"), ch8 raid examples that quote enemy rolls, ch4 *The last cart* worked example (the Lancer roll there is Base 2 + red 2 + Dex 4 + Shooting 4 = 12, a Success for 12 damage that drops Oren from 13 HP to 0. With the +4 cap the same dice total 8, a Struggle for 6 damage, so Oren is only wounded. To keep the Field Tend teaching beat, change the example's dice so the Lancer rolls a Triumph (total 17 or more, ×1.5 = 18 damage) or give Oren fewer HP).
- **Verify. Pass when:** the script in TL-01 prints the table above to within ±1 percentage point; `validate_data.js` fails any bestiary entry whose `attackMod` exceeds its threat cap; **Lancer vs a 17-HP PC in light cover ≤ 25% per shot; Lancer vs a 17-HP PC in the open ≤ 40%; Lancer vs heavy cover ≤ 5%; no non-boss, non-Lancer enemy standard attack can drop a full-HP PC (HP ≥ 13) from one shot.**

### CB-02 One Attack action per turn, Frenzy for the fast ones
- **Issue:** Unlimited attacks per turn, plus always-hit, makes Aim (+Augmented on one attack) worse than attacking twice. A Megaspider with a 1-AP claw makes four attacks a turn (57 expected damage). Evaluation P1, 5.4.
- **Change in:** ch4 *Action Points* (table note), ch4 *Attack Resolution*, ch7 stat blocks (add "Frenzy" to Scyther and Megaspider), `data/bestiary.json` (`"frenzy": true`), glossary.
- **Proposed rule text:** "On your turn you may take **one Attack action** (Aim followed by the attack counts as one). Spend the rest of your AP on Move, Aim, Take Cover, Aid, Flank, Field Tend, Carry or Use Item. A creature with **Frenzy** may make **a second Attack action at one Bane**."
- **Computed (damage 6, mod +3, Triumph ×1.5, expected damage per 4-AP turn):** one attack 6.00; Aim then attack 7.26 (+21%); two attacks 12.00 (second at Bane 11.10). Two attacks swamp Aim; one attack makes Aim a real choice.
- **Knock-on:** ch5 weapon AP costs (3-AP weapons already fit; 2-AP weapons now leave 2 AP for movement and cover), ch4 Flank text, ch4 worked examples that show two attacks in a turn, ch9 pregen turns.
- **Verify. Pass when:** TL-01's per-turn expected damage matches the numbers above; no chapter example shows more than one Attack action for a creature without Frenzy (TL-03 rule R-EXAMPLES: manual grep for "second attack"); a Megaspider turn's average damage falls from 57 to under 25 (TL-01 prints it).

### CB-03 Triumph ×1.5 and a safer Major Injury "Head"
- **Issue:** Triumph is ×2 plus a Major Injury; "Severed Part" has a 25% Head result which is instant death (ch4 *Major Injuries*): 2.5% of damaging Triumphs kill outright. Evaluation P1, 5.4.
- **Change in:** ch4 *Attack Resolution* table, *Damage and Armor* step 1 (rounding stays "down once"), *Major Injuries* row 10, `data/weapons.json` (any stored multipliers), `scripts/*` (any damage function).
- **Proposed rule text:** "Triumph (critical hit): ×1.5, round down. Reduce intervening cover. If the target loses HP, also roll one Major Injury." Replace "(4) Head (Instant death)" with "(4) **Head**: Concussion and a permanent Bane on Mind checks (and the target is Downed at once if not already)". Alternatively keep instant death but only if the target was already Downed (an Execute).
- **Computed effect:** with Triumph ×1.5, the Lancer's open-ground drop chance on HP 17 falls from 72% to 36% only in combination with CB-01; ×1.5 alone with the cap +5 leaves 45% (§2). The Aim/second-attack numbers in CB-02 use ×1.5.
- **Verify. Pass when:** `rule_fixtures.js` has a fixture for floor(8 × 1.5) = 12 and floor(5 × 1.5) = 7; no result on the Major Injury table kills a conscious colonist with HP remaining.

### CB-04 Downed, Execute, recovery pace
- **Issue:** "Further positive damage to a patient already at 0 HP kills them" with always-hit attacks, plus a one-night-per-HP recovery, makes a raid near-lethal and a recovery very slow (Downed colonist out about 17 days from 0 to 17 HP). Evaluation P1, 5.4.
- **Change in:** ch4 *Death and Downed*, *The following period*; ch6 *Facilities* (Beds and Hospital, see MF-05); `data/items.json` (medicine).
- **Proposed rule text.**
  - "Damage reaching a patient at 0 HP does not kill them, **unless the attack is a Triumph** or the attacker uses **Execute** (2 AP, against a Downed or Helpless target in Melee: the target dies). Raiders that want loot (Pirates, Tribals) do not Execute unless the Storyteller says they are Merciless; Mechanoids and Insects do."
  - Keep the Downed deadline `max(1, Vigor)` hours.
  - **Recovery:** "A full night restores **2 HP**, 3 HP in a Good bed or Hospital. A medic's work period restores **1d4 HP** to one patient once a day."
- **Computed (arithmetic):** a 17-HP colonist stabilised at 0 HP needs about 17 nights today; with the proposal about 9 nights unaided, 6 with a good bed, **about 4 days with a medic** (2 + 2.5 per day).
- **Computed with CB-01, CB-02, CB-03 (enemy-only, PCs never act back; Marla 19 / Ivo 15 / Sana 17 HP; ranged enemies face light cover):** P(someone Downed after round 1, 2, 3; someone dead after round 1, 2, 3).

| Raid | Rules | Downed R1 / R2 / R3 | Dead R1 / R2 / R3 |
|---|---|---|---|
| W15 Lancer | current | 55 / 86 / 97 | 0 / 18 / 47 |
| W15 Lancer | **proposed** | **14 / 43 / 73** | **0 / 0 / 0** |
| W30 Scyther + 2 Megascarab | current | 91 / 100 / 100 | 71 / 100 / 100 |
| W30 Scyther + 2 Megascarab | **proposed** | **31 / 93 / 100** | **0 / 0 / 0** |
| W41 3 Pirate Gunners | current | 75 / 100 / 100 | 33 / 99 / 100 |
| W41 3 Pirate Gunners | **proposed** | **8 / 53 / 93** | **0 / 0 / 0** |
| W50 2 Scyther + Warg | current | 100 / 100 / 100 | 93 / 100 / 100 |
| W50 2 Scyther + Warg | **proposed** | **87 / 100 / 100** | **0 / 0 / 0** |
| W100 Centipede + 2 Scyther | current | 100 / 100 / 100 | 66 / 100 / 100 |
| W100 Centipede + 2 Scyther | **proposed** | **85 / 100 / 100** | **0 / 0 / 0** |

  Read the zero death rows carefully: under the proposal enemies do not kill Downed targets (CB-04), so the pressure is the Downed clock, not the first hit. These are **upper bounds**: the PCs never shoot back, melee enemies are assumed to start in melee (a Scyther starting at Far must spend 3 AP closing, leaving 1 AP for an attack), and no one uses cover, Aid or the Defense Pool. CB-10 and TL-01 replace this with real play.
- **Knock-on:** ch4 *The last cart* worked example (Oren's deadline, Ivo's tend), ch5 medicine table, ch9 text that says "any damage kills".
- **Verify. Pass when:** TL-01 reports P(PC death in 3 rounds) = 0% for non-Merciless raiders; a Merciless raid (Mechanoid, Insect) adds Execute and reports P(death) separately; the recovery arithmetic is in a fixture.

### CB-05 Cover, Defense Pool and the "miss" word (C08)
- **Issue:** ch4 says an eligible attack hits. ch6 *Defense Pool* turns a hit into a "miss". `data/weapons.json` grenades say "Can scatter on miss". Triumphs cannot be negated by DP, but the Lancer mostly rolls Triumphs. Evaluation C08, 5.4.
- **Change in:** ch4 *Attack Resolution*, ch4 *Take Cover* row, ch6 *Defense Pool*, ch8 *Threat Points System* (the "1 DP to cancel" line), `data/weapons.json`, glossary.
- **Proposed rule text.**
  - "A **miss** is a hit that deals 0 damage (a Struggle ×½ on 1-damage attacks, armour, or a downgraded tier). There is no other kind of miss."
  - **Defense Pool:** "Spend 1 DP when an enemy attack tier is rolled: **lower that attack's tier by one step** (Triumph → Success, Success → Struggle, Struggle → 0 damage). Spend at most 1 DP per attack."
  - **Grenades:** "On a Struggle the area slides: the Storyteller moves the blast to an adjacent cluster. It never misses entirely." Replace the JSON string.
- **Cover (unchanged, already correct):** light = one Bane (computed Lancer at +4 vs HP17: 36% → 21%); heavy = two Banes (0%). Triumph reduces cover one step.
- **Verify. Pass when:** no chapter or JSON field contains "scatter on miss" (R-NOTATION); TL-01 reports the effect of 1 DP on a Lancer shot (Triumph 36% → Success path); the word "miss" appears only in the glossary definition.

### CB-06 What a range band is measured from
- **Issue:** ch1 *Range Bands* and ch4 do not say what a band is measured from when there are several foes. Grenades and the Minigun use "3×3" grid language in a band game. Evaluation P7, 5.4.
- **Change in:** ch1 *Range Bands*, ch4 *Initiative*/*Action Points*, ch5 grenades and Minigun text.
- **Proposed rule text:** "The ST lays the fight out as a **lane** with the PCs' side on the left. Each token has a **position** (0, 1, 2, 3 …). The **distance** between two tokens is the number of steps between their positions: 0 = Melee, 1 = Close, 2 = Medium, 3 or more = Far. A **Move** changes your position by one step (the existing Move/Rush costs apply, and Rush covers two steps). Tokens at the same position form a **cluster**. 'Hits up to 3 figures' (Minigun, grenades) means any three figures in one cluster."
- **Knock-on:** ch4 Move/Rush table (no change in AP), ch7 *Encounter roster* start positions (add "starts at distance N" per encounter), Greyhook ch9 map description.
- **Verify. Pass when:** TL-01's model uses a numeric lane and the book's worked examples can be replayed on it; `rg "3x3|3×3" chapters data` returns nothing.

### CB-07 Weapon tags: define or delete
- **Issue:** Tags without rules: "Burst (Split Dmg)", "Area 3x3. Hits all", "Silent", "High lethality", "Sharp/Blunt" (ch5), plus the Minigun not being patched. Evaluation P7, 5.4, 5.8 (order 06).
- **Change in:** ch5 weapon tables, `data/weapons.json` (add a `tags` array), glossary.
- **Proposed dictionary:**

| Tag | Rule |
|---|---|
| **Burst** | Spend +1 AP: one roll, two targets in one cluster; each takes half the damage (round down) at the same tier. |
| **Area** | One roll; hits up to 3 figures in one cluster; each takes full damage at that tier. Grenades and Minigun. Cover applies per target. |
| **Silent** | An attack with this weapon does not raise the alarm (no Exposure Cost on a Struggle). |
| **Blunt** | +1 damage against armour (existing rule in ch4 if present); **Sharp:** delete the tag. |
| **High lethality** | Delete the tag (the Longsword's damage already expresses it). |
| **Reach** | May attack a figure at Close at no penalty. |
| **Thrown** | Attack at Close or Medium without the optimal-band Bane. |

  Keep the dictionary to what is used in the tables after the delete. Check each weapon against it.
- **Knock-on:** weapons.json schema (tags enum in `validate_data.js`), ch5 price table notes, ch7 weapons carried by enemies.
- **Verify. Pass when:** every tag in `weapons.json` is in the dictionary and every dictionary entry is used (TL-03); the Minigun entry reads "Area" and no longer says "3x3".

### CB-08 Turrets and mortars
- **Issue:** ch6 "Auto-attacks (Dmg 4)" and "Attacks Siege Camps" have no attack or targeting rule. Evaluation P7.
- **Change in:** ch6 *Facilities*, ch4 (one paragraph under *Initiative*), `data/buildings.json`.
- **Proposed rule text (starting numbers, *tunable*):**
  - **Turret (Mini):** "Acts once per round after the PCs, at modifier **+3**, damage 4, Close to Medium, at the nearest enemy. Powered turrets only. HP 40. Immune to Stress."
  - **Mortar:** "During a Siege Camp encounter (ch8), one crewed Mortar makes one **Area** attack at Far each round, modifier **+2**, damage 8. It needs one crew member spending 2 AP to load."
- **Verify. Pass when:** `buildings.json` has these fields; TL-01 includes turrets; a raid at Wealth 41 with one turret shows a lower PC Downed chance than the same raid without it.

### CB-09 Shock Lance and Orbital Targeter
- **Issue:** Shock Lance resist is DC 15 on Spirit alone: resist 15 / 21 / 28 / 36% for Spirit −1 / 0 / +1 / +2, so the lance downs 64–85% of targets with one 2-AP item. Orbital Targeter is "10d10 Damage" (average 55, off the book's fixed-damage scale). Evaluation 5.5, §4F, plus my own finding while planning.
- **Change in:** ch5 *Battlefield Utilities*, `data/items.json`.
- **Proposed rule text.** Shock Lance: resist DC **13** (computed resist 28 / 36 / 45 / 55% for Spirit −1 / 0 / +1 / +2). Orbital Targeter: "Area, Far, **Damage 14**, one use. Tiers apply (7 / 14 / 21)". 14 Success damage drops anyone with HP ≤ 14 and 21 on a Triumph drops any colonist.
- **Verify. Pass when:** the odds script prints the DC 13 resist row; no `NdN` damage string remains in ch4–ch8 (`rg "\dd\d+ Damage"`).

### CB-10 Raid tuning pass   [DECISION D14]
- **Issue:** after CB-01 to CB-04, enemy-only exposure at Wealth 50 and 100 is still nearly total (85–87% someone is Downed in round 1, 100% by round 2). That is an upper bound (PCs do nothing), but it says the budget is not tuned.
- **Change in:** ch8 *Threat Points System* (table and the rule "Raid Points = Wealth"), ch7 *Encounter roster* costs, `scripts/storyteller_sim.js`.
- **Levers (try in this order, with the TL-01 sim):** (1) enemies start at distance and spend AP closing (already true; the book does not say it); (2) the Defense Pool and turrets (CB-08); (3) raid budget = Wealth × ½ for the first 30 days; (4) Scyther cost from 20 to 25 or its HP down.
- **Targets (*tunable*, to be measured with PCs acting back using a "cautious" policy: take cover, then shoot):** P(someone Downed by round 3) between 30% and 80% at Wealth 15–50; P(all PCs Downed by round 3) ≤ 5% at Wealth ≤ 41, ≤ 15% at Wealth 50, ≤ 25% at Wealth 100; P(PC death) = 0 for non-Merciless raids.
- **Verify. Pass when:** TL-01 produces those rates on 10,000 trials per row with a fixed seed, and `BALANCE_RESULTS.md` records them as simulated, with "Human sessions: 0" still printed until Phase 9 completes.

---

## Phase 2: Mood and breaks (effort M)   [DECISIONS D5, D16]

Baseline facts from ch4: the threshold is 6 Stress (ch4 *Mood and Stress*); a Panic Check rolls `1d6 + Stress` with a ±1 Mood adjustment at −5 or lower and +5 or higher; results 1–6 Anxious, 7–9 Minor (Binge), 10–12 Major (Tantrum), 13+ Extreme (Insulting Spree); completing a break gives Catharsis (Stress to 0). At the default threshold 6 a neutral colonist is never Anxious: 1d6 + 6 = 7–12 (computed; evaluation §4E).

### MD-01 Mood moves the threshold
- **Issue:** Mood changes the Panic result by ±1 only at ≤ −5 or ≥ +5, so Optimist (+4), Pessimist (−4) and Smokeleaf (+4) do nothing alone, and Sanguine (+8) and Dull (+10) are worth −1 on a d6. Evaluation P2.
- **Change in:** ch4 *Mood and Stress* (replace paragraph 2), ch2 *Mental Break Threshold*, ch2 trait text (Optimist, Pessimist, Sanguine, Depressive, Dull, Nervous and others), ch5 Smokeleaf and Yayo, `data/lifepath.json`, `sheets/character_sheet.html` (show Threshold as a computed field).
- **Proposed rule text:** "Your **Threshold** is 6, plus the shift for your current Mood from the table, plus any trait or item modifier. A change in Mood never calls for a roll by itself."

| Mood | Threshold shift |
|---|---:|
| +8 or more | +2 |
| +4 to +7 | +1 |
| −3 to +3 | 0 |
| −4 to −7 | −1 |
| −8 or less | −2 |

- **Computed Stress needed to reach a scene-end Panic Check:** neutral 6; Pessimist (−4 Mood) 5; Depressive 4; Optimist (+4) 7; Sanguine (+8) 8; Nervous plus Pessimist 4; Iron-Willed (+2) plus Sanguine 10.
- **Knock-on:** every worked example with a Mood number (Renn at the freezer door; the "two checks" example; the Pessimist Mood example) must be rewritten with the new threshold. ch9 pregen thresholds.
- **Verify. Pass when:** `balance_fixtures.py` asserts the Stress-needed row above; the odds script prints the band table (it does, §5); no example in ch2 or ch4 uses "add 1 to the Panic result".

### MD-02 New Panic formula and break severity
- **Issue:** at threshold 6 the current result is Minor 50% / Major 50% / Anxious 0 / Extreme 0 (computed). The break is automatic when Stress reaches the threshold, and a Push on a calm colonist can already be a Major Break. Evaluation P2.
- **Change in:** ch4 *Panic Check (Mental Break)* table and both examples, ch3 *Pushing Your Luck* (one sentence), ch1 Push box, glossary.
- **Proposed rule text:** "Roll **1d10 + (Stress − Threshold)**. **3 or less** Anxious; **4–7** Minor Break; **8–10** Major Break; **11 or more** Extreme Break. Anxious leaves Stress in place; other breaks give Catharsis (Stress to 0)."
- **Computed result (percentages, by Stress minus Threshold):**

| Stress − Threshold | Anxious | Minor | Major | Extreme |
|---:|---:|---:|---:|---:|
| −5 | 80 | 20 | 0 | 0 |
| −3 | 60 | 40 | 0 | 0 |
| 0 | 30 | 40 | 30 | 0 |
| +2 | 10 | 40 | 30 | 20 |
| +4 | 0 | 30 | 30 | 40 |

  Reading it: a Push on a calm colonist (Stress 1, threshold 6) is 80% Anxious and 20% Minor. A colonist at threshold has a 30% Major chance and no Extreme. Extremes only appear once Stress passes the threshold, so they come from sustained strain.
- **Push exposure (computed, policy: Push on every Struggle):** P(Push-triggered Panic Check per roll) = 9.2% at +0, 4.7% at +3, 2.5% at +5; over 10 rolls 62% / 38% / 22%; over 20 rolls 85% / 62% / 40%.
- **Verify. Pass when:** `balance_fixtures.py` enumerates all 10 die faces for each Stress − Threshold from −5 to +4 and asserts the table above; ch4 examples are recomputed with the new formula.

### MD-03 Three real break tables   [DECISION D16]
- **Issue:** one break per tier, and Extreme (Insulting Spree) is the mildest. The README promises "Daze" and "Social Fight", which are not in the table; ch2 *Trait Notes* defines Social Fight. Ch9's table (Wander / Binge / Berserk / Outburst) is closer to RimWorld. Evaluation P2, C15.
- **Change in:** ch4 *Panic Check* (add three d6 tables), ch9 *Mental Break* text (delete, see QS-01), README, `data/game_data.json` (store the tables), sheet breaks field.
- **Draft tables (roll 1d6 within the tier). Severity order follows RimWorld as I remember it; verify names and tiers against the RimWorld wiki before locking:**

| d6 | **Minor** | **Major** | **Extreme** |
|---:|---|---|---|
| 1 | Daze: wander for one period | Tantrum: −10 CP on a structure (existing) | Berserk: attacks the nearest figure until Downed or talked down (Social check, DC 15) |
| 2 | Sad Wander: lose the next action | Drug Binge: consume what is available, Addiction check (ch5) | Catatonic: Downed-like for the rest of the day, needs a tend to wake |
| 3 | Hide in a Room: unavailable this scene | Run Wild: leaves the colony for a period; returns with 1 Hazard | Give Up: leaves the colony unless a Social check (DC 15) talks them down |
| 4 | Food Binge: consume 3 Meals (existing Binge) | Sadistic Outburst: harms an ally, Harm Major Cost (as the quickstart "Outburst") | Murderous Rage: attacks the colonist they have most Stress against |
| 5 | Social Fight (ch2 definition) | Hoarding: takes 5 Silver of goods and refuses to share | Fire Starter (only Pyromaniac: sets a fire, see MF-03; otherwise reroll) |
| 6 | Insulting Spree: each ally +1 Stress (moved here from Extreme, as in RimWorld) | Abrasive Lashing: Social Fight with the nearest ally and +1 Stress to both | Tantrum + Berserk (roll twice and apply both) |

  Note: Insulting Spree appears once, in Minor, because that is its RimWorld severity (evaluation P2).
- **Verify. Pass when:** ch4, ch9 and the README name the same breaks (`rg -n "Daze|Social Fight|Berserk|Insulting Spree"` agrees across files); `game_data.json` has the three tables; the quickstart contains no break table of its own.

### MD-04 Make Needs and the environment feed Mood
- **Issue:** Needs only produce Stress (+1 each); Mood has no source other than traits and scars; "Poor meal" is undefined; Mood effects with expiries are heavy to track. The 22-day sim models no hunger penalties, Mood or other Stress. Evaluation P2, 5.4, P6.
- **Change in:** ch4 *Core Needs* and *Mood and Stress*, ch6 *Facilities* (rooms), ch5 (meals), `data/game_data.json`.
- **Proposed rule text:** "Needs unmet at day end give **Stress**, as today. **Conditions** give **Mood** until the next dawn. Standing Mood sources (maximum five): traits and scars (permanent), **meal quality** (Poor −2, Simple 0, Fine +1, Luxury +2), **room** (sleeping outside −1, own bedroom +1), **recreation** (a completed recreation or Artistic action +1), **untended wounds** (−1). Everything else is a Stress source, not Mood."
- **Why this is tunable:** daily Mood from the environment will range about −3 to +3 (no threshold shift), so a band shift needs a trait (±4) or sustained good or bad conditions. That is intentional: traits matter, but a rough week alone does not break a colonist.
- **Verify. Pass when:** TL-05 (the Needs/Stress sim) shows for a neutral colonist over 15 days: breaks per colonist between 0.7 and 2 (*tunable*); no Extreme breaks in the first 7 days; Pessimist has more breaks than Optimist by at least 40%.

### MD-05 Panic examples, Relief and the sheet fields
- **Issue:** After MD-01 to MD-03 the worked examples and sheet are out of date.
- **Change in:** ch4 *Panic Check* worked examples (Renn at the freezer door: Pessimist, Mood −4, threshold 5, Stress 6 → difference +1: 20% Anxious, 40% Minor, 30% Major, 10% Extreme; rewrite the "two checks" example with a +5 Mood colonist at threshold 7), ch4 *Relieving Stress* (check that Catharsis and Inspiration still work), ch3 *Pushing Your Luck*.
- **Verify. Pass when:** each example is reproduced by `rule_fixtures.js` with fixed dice.

---

## Phase 3: Progression and lifepath (effort M–L)   [DECISIONS D6, D7]

### PR-01 Faster XP, and what happens above 30
- **Issue:** 1 XP per session means about 10 sessions per +1 step; a single Edge equals 20 skill points; the 30-point cap is reached quickly in the lifepath and then has nowhere to go (ch2 *Session Advancement*). Evaluation P5, 5.3.
- **Change in:** ch2 *Session Advancement* and *Skill Points* cap text, trait text for Fast Learner and Too Smart, `scripts/lifepath_generator.js` (if it simulates advancement), sheet XP field.
- **Proposed rule text:** "Each session grants **3 XP**. Spend 1 XP for 1 skill point. **Fast Learner:** +1 XP; **Too Smart:** keep as written (check the text) but worded as an extra skill point. A skill may exceed 30 points (to 40, modifier +4) **only if you have a Passion in it, at 2 XP per point.**"
- **Computed (sessions to gain one +1 step in one skill):** 1 XP: 10.0 (5.0 with a Passion); **3 XP: 3.3 (2.5 with a Passion)**; 4 XP: 2.5 (2.0); 5 XP: 2.0 (1.7). 0 to 30 points: 30 sessions at 1 XP, **10 sessions at 3 XP**. Fast Learner at 3 base: 4 XP, 2.5 sessions per step.
- **Verify. Pass when:** `rule_fixtures.js` has fixtures for the sessions-per-step numbers; the sheet has an XP field and a "points to next step" display.

### PR-02 Failed Term Survival Mishaps, aging, and the cost of extra terms   [DECISION D7]
- **Issue:** Failing Survival costs a Painful Scar (−1 Mood) or Addiction; there is no ejection or aging, though Great Memory refers to "aging" loss. Four terms are strictly better than one (Brin 85 skill points, Renn 30). Evaluation P5, 5.2, 5.6.
- **Change in:** ch2 *Term Sequence*, *Career List* intro, Great Memory text; `data/lifepath.json`; `scripts/lifepath_generator.js`; `scripts/rule_fixtures.js`.
- **Proposed rule text.**
  - **Mishap table (d6) when Survival is failed:** 1 **Discharged** (your career ends this term; you receive no event row for it and cannot take another term in this career), 2 **Injury** (roll one Major Injury, ch4), 3–4 **Painful Scar** (existing), 5–6 **Addiction** (existing). Apply on top of any Twist/Complication.
  - **Aging:** "From the third term onward, at the end of each term subtract **5 skill points** from your choice of skills (to a minimum of 0). Characters with Great Memory ignore this."
  - Keep: a Survival roll succeeds at DC 12 (computed: 36 / 45 / 55 / 64 / 72% at total −1 / 0 / +1 / +2 / +3).
- **Computed (expected skill points and expected Mishaps by terms, Monte Carlo 40,000 runs):**

| Terms | Current: points / Mishaps | Proposed: points / Mishaps |
|---:|---|---|
| 1 | 15 / 0.50 | 15 / 0.50 |
| 2 | 30 / 0.99 | 29 / 0.96 |
| 3 | 45 / 1.51 | 36 / 1.38 |
| 4 | 60 / 1.99 | 43 / 1.76 |

  Four terms give 4.0× one term today and 2.9× under the proposal. The marginal term 3 and term 4 each add about 7 expected points (against 15 for terms 1 and 2) while adding about 0.4 Mishaps each. (Model: Survival 2d10 plus a career attribute uniformly from the +2/+1/0/−1 array; each term gives 10 training points, and the event row averages 6.25 points; overflow beyond 30 per skill ignored, so these are upper bounds.)
- **Target:** marginal points of terms 3 and 4 ≤ 8 each; expected Mishaps at four terms ≥ 1.5.
- **Verify. Pass when:** `lifepath_generator.js` run 10,000 times reproduces the table within ±1.5 points and ±0.1 Mishaps; the Renn and Brin fixtures still pass (re-mapped for F-04); Discharged terminates the loop in the generator.

### PR-03 Recruits no longer outclass PCs
- **Issue:** Recruits arrive at 30/20 skill and do routine work at Tier 2 without a roll (ch6 *Creating a Recruit*, *Specialist*), better than a one-term PC (30 points). Evaluation P5.
- **Change in:** ch6 *Creating a Recruit*, *Specialist*, *Retainer*; `data/game_data.json`; ch8 Wanderer Joins (see CL-08).
- **Proposed rule text:** "A Recruit has **20** points in the role skill and **10** in one other. With CL-01, every colonist does routine work at Success without a roll; the Recruit's skill only matters in pressured work or when rolling." Check the Edge sources that Specialist and Retainer provide against F-03 (a Recruit can grant **at most one** Edge to a PC's roll).
- **Verify. Pass when:** `balance_fixtures.py` asserts that a Recruit's total skill points (20 + 10 = 30) do not exceed the one-term sample PC (Renn, 30), so no Recruit outclasses a PC.

### PR-04 Trait rebalance
- **Issue (evaluation 5.2):** Gourmand's drawback is null (it says 2 Rations; everyone eats 2 Meals); Neurotic and Very Neurotic give +1 daily activity (+33% output) for a small threshold cost; Annoying Voice, Creepy Breathing and Ugly are identical (+1 Bane Social); Beautiful strictly dominates Pretty; Dull gives +10 Mood (more than Sanguine's +8); Fast Learner (+1 XP) doubled base progression; Table B's Player's Choice is 16% (85–00); Optimist and Pessimist are null; Sana's "Trigger-Happy Hunter" header contradicts her Bloodlust trait.
- **Change in:** ch2 Tables A and B and *Trait Notes*, `data/lifepath.json`, ch9 pregens.
- **Proposed changes:**

| Trait | Change |
|---|---|
| Gourmand | "Needs **3 Meals** per day. Gains +2 Mood when a Fine or better meal is eaten." |
| Neurotic / Very Neurotic | Keep the extra activity but add "**+1 Stress at dawn** and −4 / −8 Mood" (with MD-01 this is −1 / −2 threshold). Verify in TL-05 that net value is below neutral. |
| Annoying Voice | Bane on Social checks when speaking to a group. |
| Creepy Breathing | Bane on first meeting a stranger; **Edge on Intimidate**. |
| Ugly | Bane on Social checks where looks matter (trade, romance); −1 Mood for others who see them is dropped. |
| Beautiful / Pretty | Beautiful = **one Edge** on Social checks with people who can see you. Pretty = **Aid +1** on the same. |
| Dull | +10 Mood becomes **+4 Mood** (threshold +1). |
| Fast Learner | +1 XP stays (it is now +33% instead of +100%, see PR-01). |
| Optimist / Pessimist | Unchanged (+4 / −4 Mood): they now shift the threshold by +1 / −1 via MD-01. |
| Table B ranges | Regenerate so there are 28 traits at 3% to 4% each and a Player's Choice of **4% (97–00)** (84 slots for 28 traits at 3%, add one slot to 12 chosen traits to reach 96). A one-line script in `lifepath_generator.js` can rewrite the ranges. |
| Sana header | Rename to her actual trait (Bloodlust) or rename the trait, see QS-04. |

- **Verify. Pass when:** `validate_data.js` checks that the Table A and B ranges cover 1–100 exactly once; `lifepath_generator.js` over 100,000 runs gives each Table B result within ±0.5 percentage points of its listed width; no two traits share identical text (TL-03 rule R-DUP).

### PR-05 Growth for capped characters
- **Issue:** the plan itself asks how capped characters grow; the only answer in the book is "spread to other skills". Evaluation 5.3.
- **Change in:** ch2 *Session Advancement*, FUTURE_ENHANCEMENTS.
- **Proposed rule text:** the Passion-gated 31–40 rule in PR-01 plus: "A character may swap one skill's **Passion** at a session end by spending 5 XP" (so growth can be redirected).
- **Verify. Pass when:** the "capped character" case appears as a fixture: 30 points in a skill, 6 XP spent: 3 points over cap with Passion, 0 without.

---

## Phase 4: Colony bookkeeping, equipment and Storyteller (effort L)

### CL-01 Routine work is an automatic Success   [DECISION D8]
- **Issue:** ch6 *Daily Action Resolution* asks for one roll per colonist per period, and ch8 *Pacing and Tone* says 3–7 in-game days per session. With three PCs that is about 27–63 rolls per session plus reservations and carry-over. Evaluation P6.
- **Change in:** ch6 *Daily Action Resolution*, *Gathering and committing work* (split the run-on paragraph, see WR-01), ch8 *Pacing and Tone*, `data/game_data.json` (yield table), sheets.
- **Proposed rule text:** "**Routine work.** A colonist who spends a period on an ordinary job they are capable of produces the **Success yield** with no roll. **Roll** (and use the tiers) only when (a) the Storyteller applies pressure (a raid, a hazard or a deadline), (b) the task is Hard or Severe (F-02), or (c) the player **chooses to gamble** for a Triumph and accepts a Struggle. A gamble replaces the automatic result."
- **Computed (expected yield per period, roll vs automatic Success):** Farming/Hunting auto 2 Food (EV at +0 1.65, at +3 2.28); Mining 2 Ore (1.55 / 2.00); Cooking 3 Meals (2.55 / 3.00); Building 5 CP (3.85 / 5.56); Crafting 3 CP (2.10 / 3.00); Research 50 RP (38.5 / 55.6). Break-even modifier for rolling: **+2** for farming and hunting; **+3** for mining, cooking, building, crafting and research. So rolling is a gamble that only skilled workers can win by a small margin (Building +3 gains 11%), which keeps the choice interesting without making skill mandatory.
- **Option (b) if skill must matter in routine output:** automatic yield is Struggle at total ≤ 0, Success at +1 or more. Unskilled workers will then choose to gamble (EV at +0 is higher than a Struggle yield). Test in TL-05 before adopting.
- **Knock-on:** the ch6 "Three days the colony could choose" ledger assumes Successes already (no change); Recruit text (PR-03); ch8 *Optional ship escape* research timing; `balance_fixtures.py` colony ledgers.
- **Verify. Pass when:** a simulated 5-day session with 3 PCs produces **at most 8 colony rolls** (TL-02 counts rolls); the break-even table is asserted in `balance_fixtures.py`; the 22-day Crashlanded ledger in `BALANCE_RESULTS.md` is unchanged.

### CL-02 Tech Points rule and example (C09)   [DECISION D19]
- **Issue:** the example "Medieval 3 and Industrial 2 = 14" is impossible under the rule that you finish a category before opening the next, and the book never states whether completed lower categories count toward Wealth (Crashlanded Industrial 2 = 8, the Lost Tribe ledger keeps Neolithic 4 points after buying Medieval 1). Evaluation C09, 5.5.
- **Change in:** ch6 *Technology Points* (rule and example), ch6 *Wealth Score* example, `balance_fixtures.py` ledgers, `BALANCE_RESULTS.md`, `data/game_data.json`.
- **Proposed rule text (B):** "**Tech Points** = the **highest** value among your unlocked levels (points per level × level, from the table). Advancing to a new category never lowers it." Example: "A colony that has unlocked Medieval 5 (value 10) and then Industrial 2 (value 8) has **10** Tech Points until it unlocks Industrial 3 (12)." A scenario that *starts* at Industrial 2 has 8.
- **Why B:** it also explains the Lost Tribe ledger (Neolithic 4 points kept after buying Medieval 1, because 4 > 2).
- **Verify. Pass when:** every ledger in `BALANCE_RESULTS.md` and ch8 still gives the same Wealth (38, 41, etc.); a new fixture steps a colony from Neolithic 4 through Medieval 5 to Industrial 3 and asserts Tech Points 4 → 10 → 12 and never decreases.

### CL-03 Facilities: numbers and text agree (C10)
- **Issue:** ch6 *Facilities* table gives "+0/+1 Comfort", "+1 Efficiency", "Reduces Food Poisoning", "+2 on Medical Checks", but the prose defines the real effects (Workshop +1 CP per Crafting or Building period, Lab +1 RP per research period, Kitchen lets the cook ignore the first food-related Complication). Comfort and Efficiency are never used numerically. Evaluation C10, 5.5.
- **Change in:** ch6 *Facilities* table, `data/buildings.json`, glossary (Comfort, Efficiency), sheets (base sheet columns).
- **Proposed:** replace **Efficiency** with "+1 CP per Crafting or Building period" (Workshop) and "+1 RP per research period" (Lab); replace **Comfort** with "**+1 Mood until dawn** for colonists who slept or relaxed here" (Bedroom, Rec Room; this feeds MD-04); Kitchen: "the cook ignores the first food-related Complication each day; Food Poisoning is defined in MF-07"; Hospital: "**one Edge** on Medical checks made here, and 3 HP per night (CB-04)".
- **Verify. Pass when:** `buildings.json` has fields for each effect; the table and the prose in ch6 say the same thing (TL-03 compares the JSON effect strings with the table); `rg "Comfort|Efficiency"` shows only the glossary and the changed effect text.

### CL-04 Bionics, one rule (C02)   [DECISION D15]
- **Issue:** ch5 *Bionics and Implants* says "+2 Edge on Perception/Shooting" and "+2 Edge on Manipulation"; ch6 *Replacements* says "Edge once per Scene"; the ch6 example says a Bionic Leg gives "Edge once per scene on Movement rolls"; ch4 (*Speed in combat*) says the free Move printed on a Bionic Leg is the benefit of its +1 Speed. Evaluation C02.
- **Change in:** ch5 bionics table, ch6 *Replacements*, the ch6 leg example, `data/items.json`.
- **Proposed rule text:** "**Bionic arm, hand or eye:** once per scene, take **one Edge** on a check that depends on that part (fine work for arms and hands, sight for eyes). **Bionic leg:** +1 Speed (ch4 Speed in combat); no Edge. Remove perception/manipulation wording (see MF-06)."
- **Alternative (permanent Edge):** simpler to track, but a permanent Edge at 1,000 Silver is an always-on 20-skill-point bonus (computed value of one Edge at +3: 28/44/28 → 15/40/45).
- **Verify. Pass when:** `rg -n "\+2 Edge|Perception|Manipulation"` returns nothing; ch4, ch5 and ch6 all describe the same three effects; `items.json` entries carry a `bionicEffect` field validated by `validate_data.js`.

### CL-05 Missing items and the LMG (C18, C19)
- **Issue:** ch2 events grant a "Bionic Hand", "Bionic Jaw" and "Denture" that ch5 lacks (ch5 has Arm, Eye, Leg and Painstopper); ch1 *Range Bands* says "Assault rifles and LMGs are optimal" at Medium but there is no LMG in ch5. Evaluation C18, C19.
- **Change in:** ch5 (add three items), `data/items.json`, ch1 *Range Bands*.
- **Proposed:** (1) Add **Bionic Hand** (one Edge once per scene on fine work with that hand; price at about two thirds of Bionic Arm), **Bionic Jaw** (one Edge once per scene on Social checks that rely on speech or on eating), **Denture** (removes the Bane from a lost jaw's teeth; cheap). Prices are *tunable*: set from the Arm and Eye prices already in ch5. (2) Change ch1 to "Assault rifles and **Miniguns** are optimal at Medium" (the Minigun in ch5 is already a Medium weapon). No new LMG.
- **Verify. Pass when:** every item named in `lifepath.json` exists in `items.json` (new check in `validate_data.js`); `rg "LMG"` returns nothing.

### CL-06 Equipment balance fixes
- **Issue:** the Flak Vest is strictly dominated by the Flak Jacket (same rating, price, CP and tech, but only chest cover); Cargo Pods give "+50 Steel or +30 Components" (50 Silver vs 900 Silver of value); Legendary quality is 10% at any skill (any red 10); Shock Lance and Orbital Targeter are covered in CB-09. Evaluation 5.5, §4G.
- **Change in:** ch5 *Armor table*, ch8 *Cargo Pods* event, ch5 *Crafting quality* text, `data/armor.json`, `data/events.json`, `data/items.json`.
- **Proposed rule text.**
  - **Flak Vest:** lower price by 25% and CP by 25%, or add "no Speed penalty". Pick one.
  - **Cargo Pods:** "+50 Steel **or +2 Components**" (using 30 Silver per Component, as the current numbers imply).
  - **Crafting quality:** "A Triumph with a total of **22 or more** makes the item **Legendary**. Otherwise quality comes from the tier as today. A red 10 on a crafting roll is a Complication (the material is wasted), not Legendary."
- **Computed (Legendary chance by Dexterity + Crafting; current rule is 10% at every level):** +0 0%; +1 0%; +2 1%; +3 3%; +4 6%; +5 10%; +6 15%. Masterwork rises from 6% at +0 to 40% at +6.
- **Verify. Pass when:** `balance_fixtures.py` reproduces the Legendary row above within ±1 point; no item in `armor.json` is dominated by another (new check: same or better slot, price and CP).

### CL-07 Storyteller personas get escalation, relief and a gate   [DECISION D14, D17]
- **Issue:** no persona has an explicit escalation or relief rule; Randy's d20 gives Extreme the same 5% as Major, with 65% nothing, and can end a campaign on day 3; Cassandra's rising curve is a fixed cadence with grades unlocked by day; threat scales only through Wealth. Evaluation 5.5, 5.8 (order 09).
- **Change in:** ch8 *Randy Random*, *Cassandra Classic*, *Phoebe Chillax*, *A calendar you can run*, *Threat Points System*; `data/events.json`; `scripts/storyteller_sim.js`.
- **Proposed rule text.**
  - **All personas, Relief:** "After a **Major** or **Extreme** event, the next check is capped at **Minor**." (Phoebe may apply this for two checks.)
  - **Randy gate:** "While Wealth is below **50**, treat an Extreme result as a Major." Computed: P(at least one Extreme draw in 30 days) about **46% → about 26%**; the first-three-days risk falls from 5% to 0%. (Assumes Wealth passes 50 about day 15–20; BALANCE_RESULTS has Crashlanded at 51 on day 15.)
  - **Cassandra escalation:** "Raise the allowed grade one step every 10 days; each unresolved event of her last check adds 1 to the next." Start with this and tune with TL-02. Alternatively add "+5 Raid Points per 10 days".
  - **Raid budget:** Raid Points = Wealth (today). Reduce only if CB-10 requires (D14).
- **Verify. Pass when:** `storyteller_sim.js` (TL-02) over 1,000 seeded 30-day runs per persona reports: Randy P(Extreme before day 7) = 0; Relief applied in 100% of cases after a Major or Extreme; the grade distribution matches the table within ±1 point.

### CL-08 Wanderer Joins (C13)
- **Issue:** ch8 says "Roll a random colonist" with no tool or procedure, while ch6 *Creating a Recruit* uses a 30/20 role template. Evaluation C13.
- **Change in:** ch8 *Wanderer Joins* event, `data/events.json`, `scripts/lifepath_generator.js` (optional CLI flag).
- **Proposed rule text:** "A Wanderer arrives as a **Recruit** (ch6 *Creating a Recruit*, now 20/10 per PR-03) in a role the Storyteller chooses. For a full character, run a **one-term lifepath** with `node scripts/lifepath_generator.js --terms 1`, and the player may keep them as a PC if the original dies."
- **Verify. Pass when:** the generator accepts `--terms N` and the sheet imports its JSON; `rg "random colonist"` returns nothing.

### CL-09 Quadrum labels
- **Issue:** ch1 *The Quadrum* labels Jugust "Late Summer" and Decembary "Late Winter"; in RimWorld each quadrum is a whole season at temperate latitudes. Evaluation 5.6. **Verify the season mapping against the RimWorld wiki.**
- **Change in:** ch1 *The Quadrum*, ch7 biome/season text, `data/game_data.json`.
- **Proposed:** Aprimay = Spring, Jugust = Summer, Septober = Fall, Decembary = Winter.
- **Verify. Pass when:** `rg "Late Summer|Late Winter"` returns nothing.

---

## Phase 5: Missing features and undefined terms (effort L)

### MF-01 Incapable   [DECISION D9]
- **Issue:** "Incapable" is a README headline feature but ch2's six steps never assign it; only pregens (ch9) have one. "Hauling" and "Violence" are not among the 12 skills. Evaluation P7, 5.8 (order 03).
- **Change in:** ch2 (add a short step after Step 3, *Skills*), ch2 *Backstory* entries, `data/lifepath.json` (add `incapableOf`), `scripts/lifepath_generator.js`, `sheets/character_sheet.html` (add the field), ch9 pregen text.
- **Proposed rule text:** "When you pick a childhood or a career, **roll 1d6. On a 6, that backstory also carries an Incapable tag** (listed in its entry). An **Incapable** character cannot take actions that use that group's skills, and those skills stay at 0 and cannot be raised. Others may do the work for them." Probability: 1 − (5/6)² = **30.6%** of characters have at least one tag.
- **Draft groups (verify against the RimWorld wiki, "Incapable of"):**

| Group | Skills it blocks |
|---|---|
| Violent | Melee, Shooting (and Intimidate). Ivo's pregen "Violence" becomes this. |
| Caring | Medical, Animals |
| Intellectual | Intellectual. Marla's pregen already says Intellectual. |
| Artistic | Artistic. Sana's pregen already says Artistic. |
| Dumb Labor | Mining, Construction, Plants. Oren's pregen "Hauling" becomes this (Hauling is not one of the 12 skills). |

- **Variant (D9 alternative):** the player may take one Incapable tag at creation in exchange for **1 Inspiration Point**.
- **Verify. Pass when:** over 10,000 generator runs, 30–32% of characters have at least one tag; `validate_data.js` fails any backstory with an unknown group; each pregen's Incapable matches a group in the table; the sheet has an Incapable field.

### MF-02 Disease, Exposure, Toxins: one shared "Chain" mechanic   [DECISION D10]
- **Issue:** Disease is referenced by Sickly, Super-Immune ("Disease progression"), Glitterworld Medicine and Missing Kidney, but there is no procedure beyond ch7's one-line rainforest Vigor roll. Cold Snap and Heat Wave mention Hypothermia and Heatstroke; Toxic Fallout says "Bio Dmg". Evaluation P7.
- **Change in:** ch4 (new section *Chains*, after *Death and Downed*), ch7 biome and hazards text, ch8 events (Flu, Plague, Malaria if present, Cold Snap, Heat Wave, Toxic Fallout), ch2 trait text (Sickly, Super-Immune), ch5 (Glitterworld Medicine), `data/events.json`, `data/game_data.json`.
- **Proposed rule text:** "A **Chain** is a condition that moves along steps 0 to 4. It starts at the step the source gives (normally 1). At each **chain check** (daily for illness, once per period outdoors for exposure), roll **Vigor** (no skill): **Struggle**: +1 step; **Success**: −1 step; **Triumph**: −2 steps. **Step 0** = recovered. **Step 4 = crisis**: the patient is Downed and the clock in ch4 *Death and Downed* starts. A medic who spends a work period tending the patient gives **one Edge** on that day's check. Steps 1 and 2 add **one Bane** to the patient's rolls; step 3 adds two. These Banes apply to the patient's other rolls, never to the chain check itself."
- **Computed (disease, start step 1, crisis at step 4):**

| Vigor | Medic tends (Edge) | P(crisis) | Expected days to recover |
|---:|---|---:|---:|
| −1 | no | 44% | 3.1 |
| −1 | yes | 15% | 2.4 |
| 0 | no | 28% | 2.8 |
| 0 | yes | 7% | 2.0 |
| +2 | no | 7% | 2.0 |
| +2 | yes | 1% | 1.4 |

  (I first modelled disease as a single DC-12 save; that gave 40% crisis at Vigor 0 untreated, which is too harsh. The chain above is the corrected model.)
- **Source mappings.** Sickly: Bane on the chain check. Super-Immune: Edge on the chain check. Glitterworld Medicine: reduce the step by 2 on use. Missing Kidney: Bane on chain checks. **Food Poisoning** (MF-07): chain from step 1. **Exposure** (Cold Snap, Heat Wave): chain from step 1 for each period outdoors without gear (Parka and Tuque or shelter and a heater/cooler give one Edge). **Toxic Fallout:** replace "1 Bio Dmg/hour" with "each period outdoors: a Toxic Buildup chain check; indoors with filtration: no check."
- **Targets (*tunable*):** treated crisis ≤ 10% at Vigor ≥ 0; untreated ≤ 30% at Vigor 0; expected recovery 2–3 days.
- **Verify. Pass when:** `balance_fixtures.py` reproduces the table above (Markov absorbing chain, exact); each of the five sources has a fixture; `rg "Bio Dmg|Hypothermia|Heatstroke"` finds only the chain definition and event text that point to it.

### MF-03 Fire
- **Issue:** Pyromaniac ("start fires", "Firefighting") and the Molotov have no fire rules. Evaluation P7.
- **Change in:** ch4 (*Critical Effects and Conditions*: add **Burning**), ch5 Molotov, ch2 Pyromaniac and a Fire Starter break (MD-03), ch6 structures (fire damage), `data/weapons.json`.
- **Proposed rule text (starting numbers, *tunable*):** "**Burning:** at the end of each of your turns take 3 damage (no armour). Spend 1 AP to put yourself out (no roll). **Structure fire:** a building token on fire loses 5 CP of progress per period until a **Firefight** action (2 AP, Vigor + Construction, Success puts it out, Struggle contains it for a period) is made on it. **Pyromaniac:** gains 1 Stress when a fire is burning nearby and may start fires as a break (MD-03)."
- **Verify. Pass when:** a fixture shows an unaided Burning 17-HP colonist loses at most 3 HP before acting if they spend 1 AP on their next turn; `rg "Firefighting"` points to the defined action.

### MF-04 Temperature (handled by MF-02)
Cold Snap and Heat Wave use the Chain mechanic above; there is no separate temperature rule.

### MF-05 Doors and Beds   [DECISION D11]
- **Issue:** `rulebook_toc.md` promises Doors and Beds in the ch6 building list; Doors do not exist and Beds appear only in prose. Evaluation P7.
- **Change in:** ch6 *Construction* list and *Facilities*, `data/buildings.json`, ch4 (door in the worked example), glossary.
- **Proposed rule text:** "**Door** (a wall segment, same CP as a Wall, Security 1): a closed door blocks movement and line of sight across that wall; opening or locking is a free action. **Bed:** Sleeping spot (free, 1 HP per night) / **Bed** (3 CP and 20 Wood, 2 HP per night, clears Fatigued) / **Hospital Bed** (in a Hospital: 3 HP per night, one Edge on Medical)." Costs are *tunable*; copy the Wall and Barracks scale in the existing table.
- **Verify. Pass when:** `buildings.json` has `door` and `bed` entries; the TOC and chapter lists match; the sheets list both.

### MF-06 Undefined terms (every one in evaluation P7 and 5.4)   [DECISION D12]
Add each to `glossary.yml`, and fix its home chapter.

| Term and where | Proposed definition |
|---|---|
| **Bio Dmg** (ch8 Toxic Fallout) | Delete. Use the Toxic Buildup chain (MF-02). |
| **Gender specific** (ch8 Psychic Drone) | Delete the clause. Psychic Drone: +2 Stress daily for all colonists, Psychic Sensitive doubled, Dull halved. Misandrist/Misogynist read "people the character reads as men / women". |
| **Perception** (ch5 Bionic Eye) | "Checks that depend on sight: Shooting, spotting, Intellectual study." |
| **Manipulation** (ch5 Bionic Arm) | "Fine work: Shooting, Crafting, Medical" (already the phrase in ch4 *Body Part Banes*). |
| **Stamina rolls** (ch6 Missing Lung) | "**Exertion check**: a Vigor-only check for running, hauling or climbing." |
| **Awareness checks** (ch4 Ear) | "A **Mind** check (no skill) to notice something." |
| **Burst (Split Dmg), Area 3x3. Hits all, Silent, High lethality, Sharp/Blunt** | CB-07. |
| **Auto-attacks (Dmg 4)** (turret), **Attacks Siege Camps** (mortar) | CB-08. |
| **"Inspiration" minor event** (ch8) | Rename to **Inspired Colonist** (the term Inspiration Points is taken). |
| **Overhead Mountain "tiles"** (ch8 Infestation) | Replace by "a **mountain site** at distance 3 or more from the colony." |
| **What a band is measured from** | CB-06. |
| **"Poor meal"** | F-06 and MD-04. |
| **"One round about six seconds"; "1 HP per six seconds"** (ch4 *Initiative*, *Major Injuries*) | Drop the clock-time clause: "Bleeding removes 1 HP at the end of the bearer's turn; outside combat, 1 HP per **minute**." |
| **Pain / Painstopper** | "Pain: while at or under half HP take one Bane on all rolls. Painstopper removes that Bane." (Verify what the Painstopper text says now; adapt.) |
| **Frenzy, Execute, Merciless, Chain, Aid, Source, Threat tier, Fixed-DC procedure** | New terms from F-01, F-03, CB-01, CB-02, CB-04, MF-02. |

- **Verify. Pass when:** TL-03 rule R-TERMS finds no use of any term in the left column that is not defined; the glossary build passes.

### MF-07 Cooking and Food Poisoning
- **Issue:** the Kitchen row says "Reduces Food Poisoning" and Food Poisoning is not defined. Evaluation C10.
- **Change in:** ch6 Daily Action table (Cooking), ch8 events, `data/events.json`.
- **Proposed rule text:** "A **Complication on a Cooking roll** spoils the batch: one diner (the ST picks) starts a Chain (MF-02) at step 1. A Kitchen lets the cook ignore the first food-related Complication each day."
- **Verify. Pass when:** a fixture with a cooking Complication produces a chain at step 1, and a Kitchen fixture cancels the first one.

### MF-08 Gender, gender-linked traits
Covered by the MF-06 Psychic Drone row; add an optional "Gender / pronouns" free-text field on the character sheet (TL-06) so Misandrist and Misogynist have something to read. No mechanical effect.

### MF-09 Skills named in the README or TOC that are not among the 12
- **Issue:** "Hauling" and "Violence" are used as if they were skills.
- **Change in:** README, `rulebook_toc.md`, ch2.
- **Proposed:** replace with the Incapable groups (MF-01) and use "carrying" as an Exertion check.
- **Verify. Pass when:** `rg "Hauling|Violence"` returns only the Incapable group definition.

---

## Phase 6: Quickstart alignment (effort S–M)   [DECISION D13]

Goal: Greyhook Ridge (ch9) runs on the ch1 to ch4 rules. The only simplifications left are scenario-specific (fixed prices, a barricade token, a smaller map). Evaluation P3.

### QS-01 Remove the variant rules (C12, C14)
- **Issue:** ch9 *Edge and Bane (Quickstart Variant)* makes Edge and Bane rerolls, not ±2; *Story Die Triggers* adds "Inspiration, Edge, or a boon" and "Bane, Stress, or a new danger", which the core does not have; a *Mental Break Trigger* (red 10 at 3+ Stress causes a break) has no counterpart in ch4; *Needs, Mood, and Stress (Light)* checks needs per period; the "Core Systems Used" list says "Edge/Bane (Quickstart variant)". The "Quickstart overrides" table admits that all of this converts afterwards. Evaluation P3, C12, C14.
- **Change in:** ch9 *Quickstart Overview* (Core Systems list), *Edge and Bane*, *Story Die Triggers*, *Mental Break Trigger*, *Needs, Mood, and Stress (Light)*, *Quickstart overrides*.
- **Proposed:** delete the Edge/Bane variant and the Story Die extras and link to ch1; delete the Mental Break Trigger (the Push and scene-end threshold in ch4 are the only triggers); keep *Needs* as "check Needs **once per day at night**" (ch4 already allows this by day-end triggers) rather than per period; keep the Greyhook *Push* paragraph and shorten it to a link.
- **Verify. Pass when:** TL-03 forbidden-phrase rule R-QS finds none of: "Quickstart Variant", "Reroll either die", "light rule", "Mental Break Trigger"; a diff of ch9 against ch1–4 shows no rule text that contradicts them; the "Quickstart overrides" table has only scenario-specific rows.

### QS-02 Day periods (C11)
- **Issue:** ch9 *Day Loop* uses Dawn / Midday / Dusk / Night; ch1 and ch6 use Morning / Afternoon / Evening / Night. Evaluation C11.
- **Change in:** ch9 *Day Loop*, *Colony Day Loop (4 periods)*, and all times in the Greyhook text.
- **Proposed:** use Morning, Afternoon, Evening, Night (F-06).
- **Verify. Pass when:** `rg "Dawn|Midday|Dusk" chapters` returns only the ch4 phrase "until the next dawn" (a time-of-day, not a period); if any "Dawn" is a period name, change it.

### QS-03 Pregens use the new thresholds and incapabilities
- **Issue:** Ivo's text says "campaign threshold 8; use the light rule today"; pregens say "Incapable: Violence / Hauling / Artistic / Intellectual", which are not skill names (Hauling) or group names (MF-01).
- **Change in:** ch9 pregens (Marla, Ivo, Sana, Oren, Tess), `sheets/` sample data.
- **Proposed:** "Iron-Willed: threshold 8" (no light rule); Incapable uses the group names from MF-01 (Violent, Dumb Labor, Artistic, Intellectual). Marla's Tough trait text stays ("reduce incoming HP damage by 1").
- **Verify. Pass when:** every pregen's HP equals `15 + 2×Vigor` (19, 15, 17, 13, 13 from the existing sheets) and its skills add to the same totals as before.

### QS-04 Pregen and example facts agree (C04, C05, plus the Sana header)
- **Issue:** the ch3 *Pushing Your Luck* example uses Tess with "Intellectual 10 (+1)" but the ch9 pregen has Intellectual 30 (+3), and ch1, ch3 and ch6 examples use +3. The ch1 *Tiers of Success* example gives Sana "Crafting 10 (+1)" but her pregen has no Crafting. Sana's header says "Trigger-Happy Hunter" but her trait is Bloodlust ("Trigger-Happy" is a different trait). Evaluation C04, C05, 5.7.
- **Change in:** ch3 *Pushing Your Luck* example, ch1 *Tiers of Success* example, ch9 Sana's header.
- **Proposed:** **named pregens appear only with their sheet values.** Re-write the two examples with a character from the example cast (Viper, Renn, Brin, Vale; see WR-02) or recompute with +3. Rename Sana's header to "Bloodlust Hunter" (or change her trait to Trigger-Happy).
- **Verify. Pass when:** TL-03 rule R-CAST finds that every pregen name used in an example (Marla, Ivo, Sana, Oren, Tess) agrees with the ch9 sheet on skill values and traits.

### QS-05 Rewrite the dense Greyhook paragraphs and replay the scenario
- **Issue:** ch9 *At the crash site* and *Combat Damage* are single run-on paragraphs. The scenario's combat is tuned on the old rules (Lancer as a Greyhook threat; the ch4 *The last cart* example). Evaluation 5.7, P3.
- **Change in:** ch9 *Action Points and Range Bands*, *Combat Damage*, *At the crash site*, the site events (two of three), finales.
- **Proposed:** split into numbered steps (WR-01); replace enemy numbers with ch7's capped values (CB-01); keep both non-violent exits.
- **Verify. Pass when:** TL-01 replays the two Greyhook finales with the pregens: P(a PC Downed) between 20% and 80% and P(all PCs Downed) ≤ 10% in three rounds (*tunable*); the numbers are copied into `playtest/BALANCE_RESULTS.md` as simulated.

---

## Phase 7: Tooling (effort L)

Goal: every rule above has a script that fails if the rule is violated. The evidence (`playtest/BALANCE_RESULTS.md`) must come from real dice and real procedures, not formulas or hard-coded prose (evaluation P1, §7).

### TL-01 `balance_fixtures.py` rolls real dice for enemy attacks (and a combat sim)
- **Issue:** lines 59–65 resolve "one standard tier-2 attack by each on-map foe"; the "Downed / rescues" column is printed from a formula (`1 / int(pcs>1) → 0 / 0`); the Greyhook tactical probes (lines 40–51) are hard-coded prose. The ledgers are deterministic. Evaluation P1, 5.8 (order 11).
- **Change in:** `scripts/balance_fixtures.py` (keep it as the exact-enumeration harness), add `scripts/combat_sim.py` (Monte Carlo, seeded), `playtest/BALANCE_RESULTS.md` (regenerated), `package.json` (scripts).
- **Spec for `combat_sim.py`:**
  1. Read `data/bestiary.json`, `data/weapons.json`, `data/armor.json` directly (no copy of the numbers).
  2. Model: a numeric lane (CB-06), 4 AP per turn, Move/Rush/Disengage/Aim/Take Cover/Attack/Aid/Field Tend/Execute, cover as Banes, Triumph reducing cover, Downed deadline and the Execute rule, Frenzy, one Attack per turn.
  3. Dice: real 2d10 with the red die (Twist/Complication), Edge/Bane/Aid and the Push (with a Panic Check using MD-02).
  4. Policies: enemy = nearest-target, closes distance first (spend AP moving); PC = "cautious" (cover, then shoot; Aim if no cover), "reckless" (shoot, no cover), "medic" (Field Tend the first Downed PC).
  5. Output: per raid row (Wealth 15 / 30 / 41 / 50 / 100, 3 and 4 PCs): P(≥1 PC Downed), P(all Downed), P(PC death), mean rounds to clear, per round 1–5, 10,000 trials, seed in the file header.
- **Targets:** the CB-10 targets, plus the exact reproduction (within ±1 percentage point at 100,000 trials) of the CB-01 per-shot table.
- **Verify. Pass when:** `python3 scripts/combat_sim.py --check` exits 0 only if (1) the per-shot table in CB-01 reproduces, (2) the cover and DP effects are in the expected direction, (3) the CB-10 targets hold; `balance_fixtures.py` no longer contains a hard-coded Downed/rescue value (the formula line is gone).

### TL-02 `storyteller_sim.js` runs raids and changes Wealth
- **Issue:** the sim schedules event names only; Wealth is fixed at 38; there is no raid composition, damage or colony growth; the README says it simulates "events and raids". Evaluation 5.5, §7.
- **Change in:** `scripts/storyteller_sim.js`, `data/events.json` (add a `wealthDelta` or `pointCost` where needed), README claim.
- **Spec:** (1) a colony model that starts from a scenario ledger (Crashlanded) and grows Wealth by CL-01 routine work, buildings and Tech Points (CL-02); (2) a raid composer that spends the Raid Points on the roster (ch8 *Threat Points System*) with the cap of active PCs; (3) a link to `combat_sim.py` to estimate outcomes; (4) counters of colony rolls per session (CL-01); (5) Relief, Randy gate and Cassandra escalation rules (CL-07).
- **Targets:** CL-07 and CL-01. Report the 30-day Wealth curve (mean and 10th–90th percentile) for each persona.
- **Verify. Pass when:** `node scripts/storyteller_sim.js --check` runs 1,000 seeds per persona and passes the CL-07 assertions; `BALANCE_RESULTS.md` includes the Wealth curve; `rule_fixtures.js` asserts a fixed-seed calendar and Wealth trace.

### TL-03 Chapters vs JSON, forbidden terms and cast checks (`scripts/consistency_check.js`)
- **Issue:** `validate_data.js` checks JSON structure, duplicates and cross-references, not agreement with the chapters, so it did not catch "scatter on miss". Evaluation §7, P8.
- **Change in:** new `scripts/consistency_check.js`, `package.json` (`npm run check`).
- **Rules to implement:**

| Rule | What it checks |
|---|---|
| R-TABLES | Parse the Markdown tables in ch5 (weapons, armor, items), ch6 (facilities, tech, buildings), ch7 (bestiary stat blocks) and ch8 (events) and compare name, damage, AP, band, price, CP, HP and tags with the JSON. |
| R-NOTATION | No `\+[12] (Edge|Bane)`, "Edge \(\+2\)", "scatter on miss", "Critical Failure/Success". |
| R-FAIL | "fail", "failed", "failure" appear only in a Fixed-DC row or glossary. |
| R-TERMS | Every capitalised game term is in `glossary.yml`; deprecated names ("Crafting Points", "Defense Points", "Bio Dmg", "LMG", "Hauling", "Dawn/Midday/Dusk") do not appear. |
| R-CAST | Named pregens in examples match the ch9 sheets. |
| R-QS | Forbidden quickstart phrases (QS-01). |
| R-DUP | No two traits have identical text. |
| R-LINKS | Every `[text](chapter_xx.md#anchor)` resolves. |
| R-LEN | No rules paragraph longer than 120 words (warning) outside tables (WR-01). |

- **Verify. Pass when:** `npm run check` exits 0 on the final repo and exits non-zero on a deliberately broken copy for each rule (each rule has a negative test).

### TL-04 Lifepath generator and fixtures
- **Change in:** `scripts/lifepath_generator.js`, `scripts/rule_fixtures.js`, `data/lifepath.json`.
- **Do:** apply F-04 (red die), PR-02 (Mishap, Discharged, aging), MF-01 (Incapable), PR-04 (Table B ranges), `--terms N` (CL-08), XP (PR-01).
- **Verify. Pass when:** Renn and Brin fixed draws reproduce; over 10,000 runs the points/Mishaps table (PR-02) is within tolerance; 30–32% of characters have an Incapable tag.

### TL-05 Needs and Stress loop sim
- **Issue:** the 22-day simulation explicitly models no hunger penalties, Mood or other Stress (BALANCE_RESULTS), so the Needs → Stress → break loop is untested. Evaluation 5.4, 5.8 (order 11).
- **Change in:** new `scripts/needs_sim.py` (or a mode of `combat_sim.py`), `playtest/BALANCE_RESULTS.md`.
- **Spec:** 22-day Crashlanded colony with 3 PCs, Needs, MD-04 Mood sources, the Push policy "Push on Struggle", MD-01/MD-02/MD-03.
- **Targets (*tunable*):** breaks per neutral colonist per 15 days between 0.7 and 2.0; no Extreme in the first 7 days; Pessimist breaks ≥ 1.4× Optimist; Neurotic's net value ≤ neutral.
- **Verify. Pass when:** `python3 scripts/needs_sim.py --check` exits 0.

### TL-06 Sheets (C16, C17)
- **Issue:** `character_sheet.html` has a "Level" field (no levels exist) and no Mood, Threshold, XP, Passion, Incapable, wound or Downed-deadline fields. `base_sheet.js` `getRecommendedDefense()` uses thresholds (5 / 10 / 20 / 30 / 50, lines 426–437) that appear in no chapter; the static HTML shows "Wealth 57 / Prosperous" while its own inputs sum to 38; "Days: 5" for 50 raw Food has no stated rule. Evaluation C16, C17, 5.8 (order 12).
- **Change in:** `sheets/character_sheet.html`, `sheets/base_sheet.html`, `sheets/js/*`.
- **Do:** remove "Level"; add Mood (with the computed Threshold from MD-01), Stress, Passion marks, XP, Incapable groups, Edge/Bane/Aid sources, a wound list and a Downed deadline field, pronouns (MF-08); replace `getRecommendedDefense()` with a "**Raid preview**" computed from ch8's *Threat Points System* table; make the static HTML defaults equal the JS output; either define the "Days of food" rule in ch6 and compute it, or remove the field.
- **Verify. Pass when:** a headless load (Node `jsdom` or a small test) shows the base sheet's static defaults equal its computed values (Wealth 38 for the sample inputs); `rg "Level|getRecommendedDefense" sheets` finds no stale entries.

### TL-07 README (C15)
- **Issue:** README lists "Daze" and "Social Fight" as breaks that are not in ch4; "Included Tools" omits `validate_data.js`, `rule_fixtures.js`, `balance_fixtures.py` (3 of 6 scripts listed); its licence line names only two scripts; the note "Some chapters… placeholders" is stale; "events and raids" is overstated. Evaluation C15, 5.8 (order 13).
- **Change in:** `README.md`, `EDITORIAL_MAP.md`, `RPG_COMPLETION_PLAN.md` (status).
- **Do:** list all scripts (generate the list from `scripts/` in the build), match break names to MD-03, update the licence line to cover every script, delete the stale placeholder note, describe the Storyteller sim by what it does after TL-02, and set "Human sessions" honestly.
- **Verify. Pass when:** TL-03 checks that every file in `scripts/` is named in the README; `rg "Daze|Social Fight" README.md` names breaks present in ch4.

### TL-08 Build and CI
- **Issue:** `build_rulebook.js` copies art files and stops with ENOENT when a PNG is missing (observed only because my scratch copy excluded the art; the repo itself builds). The build should degrade gracefully. Evaluation §7.
- **Change in:** `scripts/build_rulebook.js`, `package.json`.
- **Do:** warn and continue for missing art (list each missing file at the end, non-zero exit only with `--strict`); add `npm test` that runs `rule_fixtures.js`, `validate_data.js`, `balance_fixtures.py`, `combat_sim.py --check`, `storyteller_sim.js --check`, `needs_sim.py --check`, `consistency_check.js`, `glossary/build_glossary.js --validate`.
- **Verify. Pass when:** `npm test` exits 0 from a clean checkout and `npm run build` completes with art missing (prints warnings) and with art present (no warnings).

---

## Phase 8: Writing and presentation (effort S–M)

### WR-01 Break up the dense rule paragraphs
- **Issue:** later chapters switch to compressed run-on prose. Named examples: ch6 *Gathering and committing work* (line 117 packs lean-to, barracks, workshop, lab, kitchen, hospital, bedroom, research cost and category ordering in one paragraph), ch8 *A calendar you can run*, ch4 *Position and reactions*, ch9 *At the crash site*, and nearly all of `BALANCE_RESULTS.md`. Evaluation 5.7.
- **Change in:** those sections.
- **Do:** apply the existing *When it applies / How it works / Edge cases / Example* template from `CHAPTER_TEMPLATE.md`; one rule per bullet; numbered steps for procedures; move lookups into tables.
- **Verify. Pass when:** TL-03 rule R-LEN reports no rules paragraph over 120 words outside tables (or the remaining ones are explicitly whitelisted with a reason).

### WR-02 Cast list for the examples
- **Issue:** Viper, Renn, Brin and Vale appear in examples without introduction; named pregens drift. Evaluation 5.7.
- **Change in:** ch1 front matter (a 10-line "Cast of examples" box), `glossary.yml`.
- **Do:** one line per example character (name, role, key stats). Use only these in examples; pregens appear only where their sheet applies (QS-04).
- **Verify. Pass when:** R-CAST finds every named character in the chapters either in the cast list or the ch9 sheets.

### WR-03 Worked examples recomputed
- **Do:** after Phases 1–5, re-run every worked example's arithmetic. All ~35 examples I checked added up on the old rules; the combat, panic, lifepath and colony examples will all change.
- **Verify. Pass when:** `rule_fixtures.js` contains a fixture for each rewritten example (fixed dice, expected result).

---

## Phase 9: Human playtest (effort L)

Goal: replace "Human sessions recorded here: 0" (BALANCE_RESULTS line 3) with evidence. Use `playtest/GREYHOOK_FIELD_PACKET.md`.

| Step | Who | What | Gate (pass when) |
|---|---|---|---|
| 9.1 | You as Storyteller, 3 players you trust | Greyhook Ridge on the **unified** core rules (QS-01 to QS-05), observer notes per the field packet | Finishes in 2.5–4 hours; no player asks "which rule do we use" more than twice; at least one Push and one Panic Check occur; no PC dies from a single enemy attack; ≤ 10 colony rolls in the scenario |
| 9.2 | Same group | A second session starting from a recent colony (3–7 in-game days) | Colony phase ≤ 25% of table time; at least one Fixed-DC procedure from F-01 and one Chain (MF-02) are played |
| 9.3 | Two outside groups, not you as Storyteller | Greyhook Ridge, observer only | Both groups finish; top three rule lookups logged; none of the 20 contradictions resurfaces as a question |
| 9.4 | You | Triage: compare observed vs simulated rates (Downed per raid, Panic Checks per session, XP pace) | Each simulated target (TL-01, TL-05) is within ±15 percentage points of observed, or a rule or number is adjusted and the sim re-run |

- **Record in:** `playtest/BALANCE_RESULTS.md` (split into "Simulated" and "Observed" with the date and group), `EDITORIAL_MAP.md` (Step 14 status).
- **Verify. Pass when:** BALANCE_RESULTS lists at least four observed sessions, each with the gate answers above, and `rule_fixtures.js`/`npm test` is still green after the triage edits.

---

## 4. All the computed targets in one place

All "computed" values come from `analysis/fix_plan_odds_output.md` (generated by `analysis/fix_plan_odds.py` and `analysis/raid_and_terms_mc.py`).

| Area | Target | Current → proposed |
|---|---|---|
| Lancer per shot vs a 17-HP PC | open ≤ 40%, light cover ≤ 25%, heavy ≤ 5% | 72 / 55 / 0 → **36 / 21 / 0** |
| Other standard enemies vs full-HP PC (HP ≥ 13) | no one-shot | Scyther 72% (HP 13) → 0%; Elite Merc 64% → 0%; Thrumbo 97% → 55% (HP 13) and 0% (HP ≥ 15) |
| Expected damage per 4-AP turn (damage 6, +3, Triumph ×1.5) | Aim then attack beats a plain attack | 6.00 plain, 7.26 Aim + attack, 12.00 two attacks (so one Attack per turn) |
| Raid exposure (enemy-only upper bound), someone Downed after round 1 | see CB-10 | W15 55% → 14%; W30 91% → 31%; W41 75% → 8%; W50 100% → 87%; W100 100% → 85% (**W50 and W100 still too high; CB-10 and TL-01 must tune**) |
| PC death in 3 rounds (non-Merciless raiders) | 0% | up to 100% → 0% |
| Recovery from 0 HP to 17 HP | ≈ 4 days with a medic | ≈ 17 days → 4 (medic), 6 (good bed), 9 (unaided) |
| Panic at Stress = Threshold | 30 / 40 / 30 / 0 | Minor 50 / Major 50 → Anxious 30 / Minor 40 / Major 30 / Extreme 0 |
| Push on a calm colonist (Stress 1, threshold 6) | no break above Minor | Anxious 80% / Minor 20% |
| Stress needed to reach a scene-end check | neutral 6 | Pessimist 5, Depressive 4, Optimist 7, Sanguine 8 |
| XP: sessions per +1 step | ≈ 3 | 10 → 3.3 (2.5 with a Passion) |
| Lifepath: points of 4 terms vs 1 term | ≤ 3× | 4.0× → 2.9×; expected Mishaps at 4 terms 1.99 → 1.76 |
| Routine work | no roll; gamble breaks even at +2 / +3 | 27–63 rolls per session → ≤ 8 |
| Crafting Legendary | rises with skill | 10% at every level → 0% (+0), 3% (+3), 10% (+5), 15% (+6) |
| Shock Lance resist (Spirit −1…+2) | 28–55% | 15 / 21 / 28 / 36 → 28 / 36 / 45 / 55 (DC 13) |
| Disease crisis chance (Vigor 0, untreated / treated) | ≤ 30% / ≤ 10% | n/a → 28% / 7% |
| Randy P(Extreme draw in 30 days) | ≤ 30% | 46% → 26%; first-three-days 5% → 0% |
| Incapable incidence | ≈ 30% of characters | 0% (not implemented) → 30.6% |

---

## 5. Things I found while planning that were not in `evaluation.md`

1. **Orbital Targeter "10d10 Damage"** (ch5 line 221) and **Boomalope "Explodes (3d10 Fire)"** (ch7 line 145) are off the book's fixed-damage scale (average 55 and 16.5). Fixed in CB-09 (Orbital); decide the Boomalope's explosion damage with MF-03 (suggested: Area, damage 6, Burning).
2. **Pregen "Incapable: Hauling"** (Oren, ch9 line 201): Hauling is not one of the 12 skills. Fixed in MF-01/QS-03.
3. **The ch4 *The last cart* worked example** depends on a Lancer Success dropping a 13-HP colonist. It must be rewritten (CB-01).
4. **Tech Points rule vs every ledger** (CL-02): the rule text sums all categories, but every ledger counts only the top level.
5. **"One round about six seconds" and "1 HP per six seconds"** (ch4 lines 159 and 248) is a clock-time unit that nothing else in the book uses (MF-06).
6. **A melee enemy's approach is free in my first-cut exposure numbers** (CB-04), so those exposure figures are upper bounds; the real sim must spend AP on closing distance.

## 6. Risks and how this plan limits them

| Risk | Limit |
|---|---|
| The combat package makes fights toothless | TL-01 reports P(Downed) per round and the CB-10 targets include a *lower* bound (≥ 30% someone Downed by round 3). |
| Mood redesign makes breaks too rare or too common | TL-05 targets 0.7–2 breaks per colonist per 15 days; MD-01 bands can be widened or narrowed without touching other rules. |
| Many edits break the examples | WR-03 requires a fixture per rewritten example. |
| RimWorld fidelity errors in my draft tables | MD-03, MF-01 and CL-09 are marked "verify against the wiki"; D16 asks you to confirm. |
| Scope creep | Phase gates: nothing in Phase *n+1* starts until Phase *n*'s Pass-when checks are green. |

## 7. Appendix: how the odds were produced

- `analysis/core_odds.py`: exact enumeration of the core roll (100 outcomes for 2d10, 1,000 for the 3d10 modes); used in `evaluation.md`.
- `analysis/fix_plan_odds.py`: exact enumeration and absorbing Markov chains for per-shot damage, cover, Aim vs second attack, the Panic table, Mood bands, auto vs roll yields, crafting quality, Edge ±1 vs ±2, Shock Lance DCs, disease chains, Push exposure and XP pacing.
- `analysis/raid_and_terms_mc.py`: Monte Carlo with fixed seed 20261128 for the enemy-only raid exposure (CB-04) and for the lifepath terms model (PR-02).
- The exposure Monte Carlo is a deliberately crude upper bound: PCs never act, enemies never spend AP closing, and no one uses cover except the light cover on ranged attacks. It is meant to show direction and relative size of the change, not predict play. TL-01 replaces it.
- The disease model is the tier-based chain; `fix_plan_odds.py` section 10 now prints it.
