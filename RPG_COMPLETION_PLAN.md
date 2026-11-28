# Finishing RimWorld RPG

**November 2026 revision.** The current rules, seeded balance evidence and field packet follow [FIX_PLAN.md](FIX_PLAN.md). Step 14 awaits four observed sessions and comparison against the simulated results. Earlier milestone descriptions below are historical.

**Design decision from Roger:** colony play is open-ended. The players may earn a ship and leave whenever they choose. They can also finish the ship, stay through another winter, or spend those resources on a better home. Price escape in colony achievements and resources. Give it no session deadline.

**First playable milestone:** a new Storyteller can run Greyhook Ridge from the crash through the following morning. Players can point to a choice they made at dawn that changed what happened at night. **Finished game:** that same group can carry the survivors into a campaign, feed and grow the colony, survive setbacks, develop people and relationships, and earn the option to leave.

## Where the manuscript stands

The audit starts at revision `974beb4`. All nine chapters contain rules and examples. The glossary and HTML build succeeded in a clean temporary copy. The data validator reported zero errors and warnings for the seven files it inspects. Both command-line generators ran. These checks establish a working baseline. Several consequential differences only show up when a person tries to use the rules.

| Current evidence | Why it matters in play | Work order |
| --- | --- | --- |
| Ch. 2 already defines Passions, **1 XP = 1 Skill Point**, and the default **6 Stress** threshold. Ch. 3 already specifies Push timing. The editorial map lists several of these as missing. | Starting from the old issue list could give one rule two competing fixes. | 01–04 |
| Ch. 2 gives **+5 to each of two skills per term**. The generator gives +10 each and clips overflow at 30. Ch. 2 gives the red die special critical meanings during term survival. Its worked Drifter example awards a positive trait on the event die. | Players making the same colonist by hand and by tool get different capabilities and histories. | 03, 12 |
| Ch. 4 promises an always-hit attack and uses attacker Banes for cover. Ch. 1 and the quickstart refer to defensive Edge. Equipment includes weapon-specific AP, grid distances and scatter on a miss. | A player cannot reliably price moving, taking cover, aiming, or making a second attack. | 02, 05, 06 |
| A simple meal in Ch. 5 lists 10 Food and 10 CP. In Ch. 6 a single cooking action turns 2 Food into 2, 3 or 4 Meals. The building list also spends Wood, which the daily yield table never produces. | The same kitchen can sustain a colony or leave it starving depending on which page is open. A new colony needs a route to its first building. | 06–07 |
| Ch. 8 lists a 20-point Scyther and a 15-point Lancer together in its 30-point example. Its 50-point example spends 55. The simulator starts at 1,000 wealth with its own growth and event rules. | Raid examples overspend and the simulator cannot currently tell us whether a book encounter is fair. | 09, 12 |
| Greyhook defines a best-tier group check and labels variant Edge/Bane and breaks. Both shelter sites share one outcome table. Five pregens reference missing portraits that exist under `images/old/`. | The one-shot already has a teaching procedure. Its first decision needs consequences players can anticipate, and its cast can be restored from existing art. | 10, 13 |
| The build copies its output to `docs/index.html` and uses a CDN renderer. All eight Ch. 5 Markdown image references and five Ch. 9 portrait references miss their source-relative targets. Several Ch. 7 stat blocks use literal pipes inside table cells. | A successful build can still deliver missing images, split stat blocks and links that lead out of the compiled book. | 13 |

## Rules the agent should carry forward

| Mechanic | Design commitment | What the agent can tune |
| --- | --- | --- |
| Colonist Roll | Two distinguishable d10s + Attribute + floor(Skill Points / 10). Struggle at 11 or less advances the action at a cost, Success at 12–16, Triumph at 17+. Red **1** gives a Twist, red **10** a Complication on ordinary checks, even when that die is discarded. | Communicating costs before rolling, resolving multiple effects, and teaching explicit subsystem exceptions. |
| Risk and fortune | Edge/Bane, double-source tier shifts, Augmented/Impaired, Inspiration and the voluntary d6 Push give different ways to influence a roll. A Push adds Stress. | Timing, cancellation, spending and overlap. Keep player decisions visible. |
| Colonists | Four attributes, twelve skills, childhood, one to four four-year terms, escalating repeat events, traits, incapabilities, Passions and scars. A failed term still gives the character a history. | Hand/tool agreement, overflow, opportunities for specialists to contribute outside their strongest activity, and how capped characters grow. |
| Survival and combat | Five Needs, Mood, Stress, Panic and recovery. Four base AP, four range bands, automatic hits with tier-based damage, armour, major injuries, tending and replacement parts. | Enemy numbers, warning, costs, durations, damage floors, access to rescue, and recovery pace. |
| Colony and Storyteller | Assign colonists to periods, pool resources, build with CP, research with RP, recruit people with Loyalty. Wealth attracts threats. Storyteller personas set different rhythms. | Conversion rates, bookkeeping, rewards, encounter composition, respite and opportunities created by growth. |

Use the relevant chapter as the rules source. Check the glossary, quickstart, JSON, scripts, sheets and illustrations for drift. A documented exception such as term survival's DC 12 or Greyhook's rerolls stays visible until specifically resolved. If a proposed fix changes a commitment above, write the smallest alternatives and their effects for Roger. Resolve routine wording, arithmetic and broken references directly.

## Work orders

Start at **01**. Complete the numbered orders in sequence. Each order names the files or sections to use, the change to make and a check another agent can reproduce. The chapter passes follow the order in `CODEX_BRIEF.md`. Use Greyhook as a paper test throughout. Keep a dated entry under the owning chapter in `EDITORIAL_MAP.md` with the decision, files changed, observed result and next open issue. A future session resumes from the first open order. Record an outstanding human playtest as pending while continuing independent work.

### 01 · Reconcile the editorial map

Read `CODEX_BRIEF.md`, `rulebook_toc.md`, `STYLE_GUIDE.md`, `CHAPTER_TEMPLATE.md` and the nine chapters against `EDITORIAL_MAP.md`. Classify each existing issue as resolved with a section reference, an intentional variant, a contradiction, or a gap. Give each unresolved rule one chapter owner. Add missing promises such as flanking, conversion, scanning and an earnable escape. Keep the optional sheet wishlist in `FUTURE_ENHANCEMENTS.md` outside the critical path.

**Pass when** every TOC promise has a destination and each high-impact conflict has two cited passages or one demonstrated missing procedure. In particular, locate the existing XP, threshold, Push and quickstart group rules before drafting.

### 02 · Make the core roll teachable in one exchange

Edit Ch. 1. Set the order of roll, advantage/disadvantage, optional Push, tier shift, red effect and Inspiration spend. Explain mixed sources (three Edges and one Bane), tier bounds, a discarded red die and a rerolled red die. Keep the red effect alongside the tier, including good luck on a Struggle and bad luck on a Triumph. Put the full combat rule in Ch. 4 and cross-reference it here.

**Pass when** two readers independently resolve a plain total of 11, a pushed 11, a mixed-source roll and an Augmented roll that discards red 1. Both record the same tier, red effect, Stress and next action. Use the odds below as regression values.

### 03 · Make a colonist who can advance

Edit Ch. 2. Run the existing childhood, term, event, trait and arrival steps in order. State which physical die grants each term critical, whether it coexists with the DC outcome, and which die advances the repeat-event row. Start from the chapter's explicit term exception. Correct the Drifter example. Resolve gains when all eligible career skills are capped, duplicate or conflicting traits, an incapability that blocks a rolled skill, and a Passion at 30. Give each arrival mode a playable first action. Carry one character through the first session's XP award.

**Pass when** fixed draws produce a reproducible one-term colonist, a four-term colonist with a repeated event and a playable Naked Brutality start. Record age, title, skills, traits, HP, gear and XP. Check that an existing pregen with a capped primary skill can make a meaningful advancement choice.

### 04 · Give the twelve skills table outcomes

Edit Ch. 3. For each skill give an attribute, a situation in which a roll matters, a useful Struggle, a clean Success, a Triumph, and the owner of any material yield or time cost. Complete the TOC's social and intellectual uses. Set a procedure for opposed intentions and group work with tie, helper and incapability handling. List every explicit DC subsystem, including term survival, foraging, recruitment and the shock lance, then settle how its threshold interacts with tiers in its owning chapter.

**Pass when** the Storyteller can run a negotiation with incompatible demands, a scan and a group build without inventing a skill or rolling twice for the same stakes. Check recruitment at total 12 against Ch. 6's suggested DC 13. Specify one result the table can apply.

### 05 · Connect a fight to the morning after

Edit Ch. 4. Use one timeline from initiative to the next work period. Specify side versus individual turns, weapon AP overrides, defensive cover, flanking, leaving Melee and free attacks. Apply tier multiplier, rounding, armour, a floor, conditions and injuries in a stated order. Cover zero net damage, Downed, tending under pressure, bleed-out timing and subsequent recovery. Resolve Mood's starting state and mechanical effect alongside Stress. Connect Push +1 Stress, a d6 showing 1, the scene-end threshold, and Catharsis. Reconcile caravan speed and foraging with Ch. 6.

**Pass when** a scripted round includes an attack, a noncombatant's rescue and a retreat. Replay an odd-damage weapon versus heavy armour, and Vigor −1 versus +2 at 0 HP. Follow one saved colonist through the night and into a useful job the next morning. Run a Push that reaches the threshold and also rolls a 1. Count and time every Panic Check.

### 06 · Put equipment and trade in colony units

Edit Ch. 5. Resolve the meal recipe conflict with Ch. 6. Publish exchange units for materials used by recipes, where each comes from, and when CP is paid. Choose precedence between formula prices and listed values. Give every actionable item a cost, range band, AP, effect and duration where applicable. Finish armour and quality interactions, including a Legendary result on red 10 with a Complication. Resolve area, scatter, shield recharge, addiction and bionics using existing systems.

**Pass when** the table can turn supplies into meals, craft and sell one item, then buy medicine at neutral and allied prices. Check whether buying and immediately reselling the same item at Social 20 prints Silver. Record the calculation and fix unintended profit without erasing the value of a skilled trader.

### 07 · Make running the colony worth a session

Edit Ch. 6. Trace a starting stockpile through Morning, Afternoon, Evening, Night and the next dawn. Supply the missing ways to obtain Wood and other required materials. Specify how shared work, rest, facilities, power, fuel, interrupted projects, CP, RP and surplus work change the sheet. Distinguish structural Security, spendable Defense Pool and the contribution of defenses to Wealth. Set who spends DP, when it refreshes, and how a damaged defense affects it. Give a Sage's +1 RP/day and each other recruit type a measurable role. Test the first research lab from a low-tech start.

**Pass when** a three-PC colony can feed itself, build its first shelter and reach its first research choice from listed inputs. Compare a food-first day, a defense-first day and a recovery day. The ledger must close even when the hunter is Downed or the builder cannot work. Print the exact trade-off each group faces tomorrow.

### 08 · Make the world react to the colony

Edit Ch. 7. Give each depicted biome one decision affecting work or travel. Consolidate shared modifiers with Ch. 6. Connect Goodwill gains and losses, prisoner recruitment, trade and ally aid. Reconcile faction exceptions, ranks and enemy equipment with Chs. 5–6. For each creature or opponent invoked by Chs. 8–9, supply a usable stat block or a named equivalent; include motive, AP, range, retreat or defeat condition, and cost when bought with Raid Points.

**Pass when** a caravan can go out, face adverse terrain, trade or negotiate, and return. Drive Goodwill across −10 and +75 and show what changes. A Storyteller can run a Greyhook pack and a raider without estimating stats. Check rendered bestiary columns as well as their content.

### 09 · Give the Storyteller a sustainable campaign

Edit Ch. 8. Work one event calendar per persona from the chapter's timings. Use the Ch. 6 Wealth breakdown, legal compositions, group size, defenses, and a setback/recovery option when building raids. Specify event effects and the choice offered by each quest family, from warning to reward. Include one example where hospitality pays off and another where prosperity brings an opportunity as well as a threat.

Write the **optional ship-escape procedure** here, cross-referencing prerequisites and costs in Chs. 5–7. Prototype a visible list of attainable achievements, a material/work ledger, alternative ways to secure a scarce input, launch readiness, commitment to depart and fallout on a setback. Play arrival scenarios forward far enough to show a path from each start. A completed ship can wait. Give the next ordinary colony turn for a group that stays.

**Pass when** every sample raid fits its budget, each persona can run from a shared starting colony, and the Storyteller can adjudicate an earned departure, a failed attempt with recoverable progress, or a voluntary decision to stay. The party's own investment changes what becomes possible.

### 10 · Turn Greyhook Ridge into a blind-run one-shot

Edit Ch. 9. Keep Marla, Ivo, Sana, Oren and Tess. Give the three core pregens complete stats for their jobs; explain how the extra two change supplies and opposition. Reconcile shared and personal gear, name Medical consistently, and give the trader concrete prices. Put everything needed for each finale on the page or in a working reference. Collect the quickstart overrides in one box, including how rerolling red affects its trigger and how light Stress, group checks and rewards transfer into campaign play.

Give the opening sites distinct consequences the players can see. **Candidate for testing:** the ruin offers immediate weather shelter and exposes the approach; the lean-to gives early warning but uses the scrap otherwise available for a barricade. Keep both viable when the finale is the standoff or the pack. Let the wanderer's treatment matter tomorrow. Record the outcome even if the colony misses its printed victory condition.

**Pass when** a 3-player and a 5-player paper run can play two of the three events, either finale and dawn using only the listed supplies. Include a settlement that bargains, one that retreats and one with a Downed PC. A player who is incapable of violence still gets a consequential finale decision. Human timing is checked in 14.

### 11 · Test balance before expanding content

Run the fixtures below against the revised rules. Use enumerations for small dice pools, ledgers for work and supplies, and matched scenarios for tactics. For simulated campaigns, record starting state, decision policy, seeds, number of runs and distributions. Track the distribution of recoverable bad outcomes as well as wins. Change one parameter, rerun the same fixtures, and log both results. A useful first pass adjusts opposition, yields, costs or recovery while retaining the dice engine.

**Pass when** any dominant tactic, stalled starting mode or contradictory calculation has a documented fix and rerun, or a specific author decision pending. Count “simulated” and “played by people” separately.

### 12 · Bring the two sheets and two tools up to the book

Compare the accepted chapter tables with all nine files in `data/`. Update `scripts/lifepath_generator.js` to match Ch. 2, including the 30-point overflow and keeping repeat-event history per character. Update `scripts/storyteller_sim.js` and `data/events.json` to use book Wealth, events and all three personas. Expand `scripts/validate_data.js` to cover events, lifepaths and cross-table references. Compare paper calculations against `sheets/character_sheet.html`, `sheets/base_sheet.html` and `sheets/js/`, including the powered-facility wealth bonus and remaining versus maximum DP.

**Pass when** identical starting values and fixed draws give the same result by hand, tool and sheet wherever the operation overlaps. Load an existing base-sheet save, spend DP, refresh and verify stock, Wealth and DP. No current campaign should need re-entry to use corrected numbers.

### 13 · Assemble a readable, navigable book

Use `glossary/glossary.yml` as the glossary source, compare the older `chapters/GLOSSARY.md` for missing entries, and generate `chapters/ZZ_Glossary.md`. Repair links and table markup in source. Resolve the Ch. 5 art calls and repoint the Greyhook portraits. Match cast names and captions to the pictures used. Keep production briefs out of the reader's HTML. Check `ART_STYLE_GUIDE.md` and the art checklist where a replacement is actually needed. Update the README chapter list to include Greyhook.

**Pass when** the commands below succeed and both outputs open with nine navigable chapters and a glossary. Serve the deployment directory as the site root and follow chapter links, a glossary link, both sheet entry points where offered, the crash map and all five portraits. Count missing assets, orphan anchors, over-wide tables and visible art briefs. Resolve each before release. Check a phone-sized screen and print preview of the one-shot. Document any network dependency needed to open the reader.

### 14 · Playtest, revise and hand over the release candidate

Run a designer-led Greyhook game first. Then give another Storyteller the packet without coaching. Aim to observe both 3- and 5-player tables and both finales across the sessions. Follow at least one group or saved colony into a subsequent session for XP, recovery, recruitment and an economic choice. Use clearly labelled campaign snapshots to test advanced colonies, earned launch and staying home without waiting for a full campaign to reach them naturally.

Record actual minutes, pauses to look up rules, who made which decision, unused approaches, resources and consequences, then ask the questions below. Prioritize a stalled table, involuntary player inactivity and one obviously dominant plan ahead of copy polish. Revise the owning chapter, rerun the failed case, propagate its dependents, and rebuild.

**Pass when** an independent table finishes Greyhook within its published **2.5–4 hours**, can reconcile dawn's sheet and knows how to play the next day. Close each item in `CODEX_BRIEF.md`, including a worked example for every procedure, terminology and spelling. Record the revision tested, remaining limitations, and human evidence. Prepare both HTML files for the existing publication workflow.

## Balance fixtures an agent can reproduce

### The red die and the cost of a Push

Count all 100 equally likely **ordered** pairs of Base Die and red Story Die. Add the stated total modifier. These are exact starting odds with ordinary dice, before Push, spent Inspiration or situational modifiers.

| Attribute + Skill Modifier | Struggle | Success | Triumph |
| ---: | ---: | ---: | ---: |
| −1 | 64% | 30% | 6% |
| 0 | 55% | 35% | 10% |
| +2 | 36% | 43% | 21% |
| +5 | 15% | 40% | 45% |

Each red endpoint occurs on 10 of the 100 pairs. Its relationship to the tier matters. At +0, a red 1 always produces a Struggle and a Twist. Red 10 can produce any tier. For Augmented/Impaired, enumerate all 1,000 triples and keep the named red die for its effect. Include capped tier shifts and mixed modifiers.

On a known total of **11**, a Push always improves the numeric tier before any tier shift. Five d6 faces yield Success and one yields Triumph. The colonist pays 1 Stress on every Push. The d6 showing 1 still earns Success and triggers a Panic Check. Play this at both 0 and 5 starting Stress. Ask whether players weigh the consequences differently and whether the book gives them enough information to do so.

### Why Greyhook's first choice needs two different payoffs

For Construction, the three required pregens roll at **+5, +0, +1**. Oren and Tess each add a roll at **−1**. With independent rolls, no Edge or Bane, and the best tier kept, the current shelter odds are:

| Group | Weak shelter | Decent shelter | Shelter and barricade |
| --- | ---: | ---: | ---: |
| Marla, Ivo and Sana | 3.71% | 38.36% | 57.93% |
| All five pregens | 1.52% | 35.66% | 62.82% |

To reproduce, multiply individual Struggle probabilities for weak shelter. For the barricade, subtract the product of individual non-Triumph probabilities from one. The remaining probability gives decent shelter. Three players already earn at least decent shelter **96.29%** of the time. Preserve their competence. Test whether the site they choose saves a resource, changes a negotiation or buys warning at night. A higher difficulty alone gives them little reason to prefer one site.

### Colony and campaign stress tests

| Fixture | How to run it | What to look for |
| --- | --- | --- |
| Meals against work time | Begin with three colonists, no raw Food, three daylight work periods each, and ordinary Tier 2 results. Two hunts yield 4 Food and 2 Textile; two cooking actions turn the 4 Food into 6 Meals under Ch. 6. Ch. 4 consumes all 6 in a day. | Baseline is **four of nine** daytime assignments for food and **five** available for other work. Repeat after a lost worker and in a poor biome. Show the actual recovery action and a reason to choose a different job tomorrow. |
| Research investment | Buying Industrial 2 from Industrial 1 currently costs 1,200 RP. At 50 RP per Tier 2 research period this takes **24 bench periods**, after access to the lab. Compare with the Sage's +1 RP/day and Greyhook's 1 RP reward. | Show the first unlock the group can *use*, its inputs and the alternative project it delays. Compare one, two and three allocated periods per day. Resolve negligible rewards in the same units. |
| Growth, defenses and raids | Three PCs contribute 30 Wealth before other assets. Record the tech, buildings, defenses, people and power. Build defenses, recompute the budget, then run the same threat with and without those defenses. Repeat at Wealth 15, 30, 50 and 100. | Buying a defense should have a discernible benefit even when Wealth rises. Record rounds, enemy actions, PCs Downed, rescues and DP spent. At Wealth 30 a 20-point Scyther plus a 15-point Lancer exceeds budget by 5. |
| Party size and spotlight | Run Greyhook with both pregen group sizes. At each size run a standoff and a pack, then repeat with shelter damaged or one colonist unable to fight. Count each side's AP opportunities. | Look for a meaningful role for Ivo, a credible retreat or bargain where fiction permits, and a reason a player might risk a Push. Flag long sequences in which anyone can only watch. |
| Long campaigns | Use all four starting scenarios. Advance a representative colony through a 15-day Quadrum and a recovery week. Also test an advanced colony at the 30-point skill cap, once preparing to leave and once investing in home. | Record food balance, Stress and recovery, unlocked actions, recruit Loyalty, Wealth, and progress each path retains after a setback. A zero-supply start needs a reachable first step. A well-fed established colony needs an interesting next decision. |

### Ask people what the numbers cannot tell you

Use these immediately after the choice or at the debrief. Write down the actual answer and the relevant state on the sheet.

- “What made you choose the ruin? What did you expect at the other site?” Reverse the wording if they picked the lean-to.
- “Which job did you leave undone to help the wanderer, and did that come back tonight?”
- “When you had 11 on the dice, what made you spend the Stress or keep the Struggle?”
- “Whose decision changed what happened during the finale? Was there a moment when you wanted to act but had nothing useful to do?”
- “What do you want to do with the colony next session, and what will you have to give up for it?”

The numeric regression values above come from the draft. The suggested shelter differences, ship milestones and playtest checks are design proposals. Record a rule as **calculated**, **simulated** or **observed at a human table** according to the evidence available.

## Commands and next-session prompt

From the repository root (use `npm.cmd` for npm on Windows if needed):

```sh
npm run glossary:validate
node scripts/validate_data.js
node scripts/lifepath_generator.js
node scripts/storyteller_sim.js
npm run build
```

The build writes `chapters/ZZ_Glossary.md`, `output/RimWorldRPG_Rulebook.html` and `docs/index.html`. Work in Markdown, YAML, JSON or the owning script, then regenerate. Inspect the rendered result separately. The current build can warn and continue when an input is missing.

> Read AGENTS.md and RPG_COMPLETION_PLAN.md. Start at work order 01, or the first open order recorded in EDITORIAL_MAP.md. Open its source files and the relevant project skill. Complete that order, run its acceptance cases, and record the ruling, evidence and next order. Preserve the core mechanics and open-ended campaign. Bring Roger a choice if two credible fixes would materially change one of those commitments.
