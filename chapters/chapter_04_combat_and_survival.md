# Chapter 4: Survival & Combat

[Art: chapter_art/ch04_survival_combat_01.png
Purpose: Chapter opener establishing survival + combat tone and stakes]

![../art/chapter_art/ch04_survival_combat_01.png](../art/chapter_art/ch04_survival_combat_01.png)

Life on the Rim is a constant struggle against hunger, madness, and violent death. This chapter covers the rules for keeping your colonists alive—both physically and mentally.

---

## Part 1: Survival & Needs

### Core Needs

**When it applies**
All day, every day.

**How it works**
Record each Meal as Poor (raw food or pemmican), Simple, Fine or Luxury. Use the requirements below. If a requirement is not met, apply the listed penalty.

| Need | Requirement | Penalty |
| :--- | :--- | :--- |
| **Food** | 2 Meals per day | **+1 Stress** per missed meal at the colony. Mark each day short of food. From the fourth consecutive short day onward, take **1d10 Damage** at day end. A fully fed day clears the count. Caravans use the travel Stress cost below. |
| **Rest** | 8 hours of sleep | **+1 Stress** per night of poor/missed sleep. Become **Fatigued (one Bane on all rolls)**. |
| **Recreation** | 4 hours of leisure time | **+1 Stress** if ignored for 2+ days. |
| **Beauty** | Clean rooms, art, paved floors | **+1 Stress** if spending 4+ hours in an "Ugly" space. |
| **Comfort** | Chairs, beds, temperature control | **+1 Stress** after sleeping on the ground or in extreme heat/cold. |

[Art: spot/ch04_core_needs_01.png
Purpose: Visual anchor for daily survival needs]

![../art/spot/ch04_core_needs_01.png](../art/spot/ch04_core_needs_01.png)

**Edge cases**
* Two or more Colonists working on the same activity in the same period count as **Socializing** for Recreation.
* Traits can modify Rest or Comfort (see [Chapter 2: Character Creation](chapter_02_character_creation.md)).
* Check each unmet Need once at the end of its listed interval. A night can be both uncomfortable and short. A full night of sleep clears Fatigued. [Colony schedules and periods](chapter_06_colony.md#daily-planning)

**Example: Core Needs**
Viper misses **one meal** (+1 Stress) and gets a full night's sleep on the ground (+1 Stress for Comfort). She gains **2 Stress** by morning.

---

### Mood and Stress

Start a new colonist at **0 Mood** (neutral) and **0 Stress**, then apply their traits, scars and other listed modifiers. Mood describes how the colonist is doing over time. Stress records what they have to cope with right now. Mark Stress when a trigger occurs, to a minimum of 0 after relief.

**Threshold = 6 + Mood shift + personal modifiers.** Read current Mood before each Panic Check. A change in Mood alone never triggers one.

| Mood|−6 or lower|−5 to −2|−1 to +1|+2 to +5|+6 or higher|
|---|---:|---:|---:|---:|---:|
|Threshold shift|−2|−1|0|+1|+2|

![Mood bands and threshold shift](../art/diagrams/ch04_mood_bands_01.png)

At day end, record the following sources once each until next dawn. Use the last meal eaten and the room slept in. Keep traits, scars and explicitly timed item effects for their stated duration.

| Source | Mood |
| --- | --- |
| Meal quality | Poor −2, Simple 0, Fine +1, Luxury +2 |
| Room | Outdoors −1, private bedroom +1, ordinary shelter 0 |
| Recreation or performance | +1 for spending a period participating |
| Passion work | +1 for a day with a work period in a Passion skill, +2 for a Burning Passion. Count the best one only. |
| Untended wounds | −1 while any remain |
| Painful Scar | −1 for each scar, permanently. A scar never adds Stress. |
| Cabin Fever | −1 after three or more days in a row without an outdoor period. Undergrounders never get it. |

Renn has Pessimist (−4 Mood) and one Painful Scar (−1). A private bedroom, a Fine Meal, Recreation and a period on her Plants Passion (+1 each) bring her to −1. Her threshold rises from 5 to 6. Track unmet Needs as Stress separately.

### Gaining Stress

**When it applies**
Whenever a Colonist experiences strain, danger, or deprivation.

**How it works**
Gain Stress from the triggers below.

| Trigger | Stress |
| :--- | ---: |
| Unmet Need | See Core Needs table |
| Pushing a Roll | +1 Stress |
| Witnessing Death (Stranger/Enemy) | +1 Stress |
| Witnessing Death (Colonist/Bonded Animal) | +3 Stress |
| One or more untended wounds at day end | +1 Stress total |

**Edge cases**
* "Bonded" is a Storyteller-assigned relationship tag (see [Chapter 2: Character Creation](chapter_02_character_creation.md)).

**Example: Gaining Stress**
Marla pushes a roll (+1 Stress) and then watches a bonded muffalo die (+3 Stress). She gains **4 Stress** in that scene.

---

### Stress Die

**When it applies**
When a rule tells you to roll a **Stress Die**.

**How it works**
* Roll **1d6** and add it to your total.
* If **any Stress Die** shows **1**, trigger a **Panic Check**.

**Edge cases**
* The **Push** adds a Stress Die (see [Chapter 3: Skills & Checks](chapter_03_skills_and_checks.md)).

**Example: Stress Die**
Oren rolls a Stress Die and gets a **1**. He adds the **1** to his total, then immediately makes a **Panic Check** after the action.

[Art: spot/ch04_stress_die_01.png
Purpose: Show the Stress Die triggering a Panic Check]

![../art/spot/ch04_stress_die_01.png](../art/spot/ch04_stress_die_01.png)

---

### Panic Check (Mental Break)

**When it applies**
After an action in which a Stress Die showed 1, at a scene-end Mental Break Threshold trigger, or when a trait or event calls for a check. Pushing adds 1 Stress. Its immediate Panic Check occurs only on a Stress Die of 1.

**How it works**
1. Finish the action and its red effect. Roll **1d10 + (Stress − Threshold)**.
2. At **3 or less**, mark Anxious. Take one Bane on Dexterity and Shooting for an hour and keep your Stress. At **4–7** roll a Minor Break, **8–10** Major, **11+** Extreme. Roll 1d6 on the named table.
3. On completing a break gain **Catharsis** and reset Stress to 0. A prevented break gives no Catharsis. Resolve only one break at a time.
4. At scene end, check each colonist whose Stress increased and still meets their threshold. An earlier immediate check can leave this trigger available. Resolve at most one scene-end check per colonist.

![Minor break: a Food Binge](../art/spot/ch04_break_minor_01.png)

**Minor Break**

| 1d6 | Break | Effect |
| ---: | --- | --- |
| 1 | Sad Wander | Lose your next action wandering. Return at its end. |
| 2 | Hide in Room | Shut yourself in your bedroom until the scene ends. Without an assigned bedroom, resolve Sad Wander. |
| 3 | Food Binge | Eat 3 Meals. If fewer remain, eat what is available and lose the next action searching. |
| 4 | Insulting Spree | Each other colonist present gains 1 Stress. With fewer than two others present, resolve Targeted Insulting Spree. |
| 5 | Targeted Insulting Spree | The colonist who last caused you Stress gains 2 Stress. Without one, the Storyteller picks a colonist. |
| 6 | Insults Turn to Blows | Resolve Insulting Spree. Then you and one insulted colonist have a Social Fight, which ends the break. |

![Major break: a Tantrum](../art/spot/ch04_break_major_01.png)

**Major Break**

| 1d6 | Break | Effect |
| ---: | --- | --- |
| 1 | Daze | Wander for one work period. An ally can escort you to shelter. |
| 2 | Tantrum | Remove 10 completed CP from a nearby project or structure, minimum 0. |
| 3 | Targeted Tantrum | The Storyteller names one structure or stockpile. Remove 20 CP from the structure or destroy up to 10 units of one stock. |
| 4 | Bedroom Tantrum | Spend one work period smashing your room. Remove 10 CP from its furniture. Without a bedroom, resolve Tantrum. |
| 5 | Sadistic Rage | Beat a prisoner for 1d4 HP damage. With no prisoner, resolve Tantrum. |
| 6 | Social Drug Binge | Take one dose of Smokeleaf and make its dependency check. With none, resolve Corpse Obsession if the colony has a filled grave, otherwise Daze. |

Corpse Obsession: dig up a buried body and leave it in the dining area. Each colonist who sees it gains 1 Stress until it is reburied.

![Extreme break: Berserk](../art/spot/ch04_break_extreme_01.png)

**Extreme Break**

| 1d6 | Break | Effect |
| ---: | --- | --- |
| 1–2 | Berserk | Attack the nearest figure each turn until Downed, restrained or talked down. Switch targets once yours is Downed. |
| 3 | Catatonic Breakdown | Collapse where you stand. You count as Downed with no deadline until dawn after next, and someone must carry you to a bed. |
| 4 | Murderous Rage | Attack one random other colonist until they die, even while they are Downed. It ends early if you are Downed, restrained or talked down. |
| 5 | Run Wild | Leave for the wilds. You return only when a colonist spends a period and passes Spirit + Animals at DC 15. |
| 6 | What is at hand | Take the first that fits: Hard Drug Binge (take one dose of Yayo, Go-Juice or Wake-up and check dependency), Slaughterer (kill one tame animal), Jailbreaker (open a prisoner's cell), Given Up and Leaving (only with 8+ colonists: walk away). Otherwise resolve Berserk. |

**Small colonies.** Murderous Rage and Run Wild are rare in small groups. With six or fewer colonists, roll 1d10 when you draw either one. If the roll is higher than (colonists − 2) × 2, resolve Berserk instead. A Pyromaniac resolves Fire Starting Spree, igniting the nearest flammable cluster, in place of any Extreme result.

To talk someone down, spend 2 AP or one uninterrupted exchange and roll Spirit + Social against DC 15. A Pass ends the break. Below 15 it continues. A colonist incapable of violence may flee or take cover instead of attacking. When an outcome requires a missing target or object and gives no fallback, lose your next action searching, then complete the break.

**Renn at the freezer door.** Pessimist gives Renn threshold 5. At 5 Stress she Pushes an 11. Her Push die shows 1. The door opens at 12, and she now has 6 Stress. Her Panic die shows 3. The result is 3 + 6 − 5 = 4, a Minor Break. Her break die shows 3. She eats three of four Meals and resets to 0. She rolls once this scene.

**Two checks.** With +5 Mood, the threshold is 7. Starting at 6 Stress, a Push die of 1 takes the colonist to 7. An immediate Panic die of 2 gives 2, Anxious. Stress stays at 7. At scene end a Panic die of 4 gives 4, a Minor Break. A 4 on the break die gives Insulting Spree. The two allies present gain 1 Stress each and the speaker resets to 0.

### Relieving Stress

**When it applies**
After crises, during downtime, or through special actions.

**How it works**
Reduce Stress using the options below.

| Method | Effect |
| :--- | :--- |
| **Luxury Meal** | Remove **2 Stress**. |
| **Recreation** | Spend a work period on Recreation or relaxing socially. It is routine work: no roll, remove **1 Stress**, once per day. |
| **Catharsis** | Completing a Mental Break resets Stress to **0**. |
| **Sleep (Excellent+ Bed)** | A full night’s sleep removes **all Stress**. |

![Horseshoes outside the barracks](../art/spot/ch04_recreation_01.png)

**Edge cases**
* Meal types and bed quality are in [Chapter 5: Equipment & Economy](chapter_05_equipment.md) and [Chapter 6: Colony Management](chapter_06_colony.md).

**Example: Relieving Stress**
Viper has **5 Stress**. She spends the evening playing horseshoes (down to **4**) and eats a **Luxury Meal** (down to **2**). She then sleeps in an **Excellent** bed and returns to **0**.

---

## Part 2: Combat

### Initiative

**When it applies**
At the start of combat.

**How it works**
Roll **one ordinary d10 for the whole encounter**. On **6–10** the players choose the first colonist to act. On **1–5** the Storyteller chooses the first enemy. A scenario that assigns initiative, such as an ambush, supplies the opening side directly.

A powered Mini Turret acts after the colonists finish their turns each round. It targets the nearest eligible enemy at Close or Medium, modifier +3, damage 4. It has 40 HP and takes no Stress. During a siege a crew member may spend 2 AP to load a Mortar for one Area shot at Far per round, modifier +2, damage 8.

### Turns and Rounds

Mark each participant ready. The opening side chooses **one** ready participant. That character takes their whole turn, then mark them done and pass play to the other side. If one side has no ready character left, finish the others in the order their side chooses. A Stunned or Downed character still has a place in the order and can have a 0-AP turn. When everyone is done, refresh the marks. The same side opens the next round.

For example, on initiative 7 with three colonists and one enemy, the order could be **Marla, enemy, Ivo, Sana**. If retreat is possible, name the exit and how many band shifts reach it before anyone commits AP. A character who reaches it and clears any departure attack escapes. Continue for anyone left behind. Stop once one side escapes, surrenders or can no longer contest the scene.

---

### Action Points (AP)

**When it applies**
On a Colonist’s turn.

**How it works**
Each acting combatant starts their turn with **4 AP** before traits or conditions. Take one Attack action per turn. Frenzy allows a second at one Bane. Pay both attack costs. A departure reaction occurs outside your own turn. Unspent AP expire at turn end. Use a creature's or weapon's listed attack cost even when it differs from the 2-AP default.

| Action | AP | Effect |
| :--- | ---: | :--- |
| **Move** | 1 | Shift one Range Band. Entering Melee engages your target. |
| **Rush** | 2 | Shift two Range Bands. |
| **Disengage** | 1 | Leave Melee for Close safely. If you leave Melee by another voluntary move, one engaged opponent may make a free melee attack against you just before you leave. |
| **Attack** | By weapon | Spend the weapon's listed AP. The default is 2 AP for an attack with no listed cost. |
| **Aim** | 1 | Gain Augmented on your next attack. |
| **Take Cover** | 1 | Use cover in your band. Attacks coming through light cover (sandbags) take one Bane. Heavy cover (a wall) counts as two sources of Bane. |
| **Flank** | 1 | At Close or Melee, name one enemy engaged in Melee with a ready-to-fight ally. Mark that enemy. Your or that ally's next attack on it gains one Edge, then clear the mark. |
| **Assist (Aid action)** | 1 | Grant one Edge to an ally's next roll. |
| **Field Tend** | 2 | At the patient's position, make one Mind + Medical check to stabilise a casualty or stop Bleeding. See Death and Downed. |
| **Carry** | 2 | Bring a willing or helpless person with you one band from the same position. If either of you is engaged, spend 1 extra AP to disengage both safely or expose the carrier to the departure attack. |
| **Execute** | 2 | At Melee, kill a Downed or Helpless target. Only colonists can Execute. This uses your Attack action. |
| **Use Item** | 1 | Reload, switch weapon, or use a consumable. |

**Position and reactions**

* Declare which piece of cover protects a token when it Takes Cover. Apply its Banes only to attacks through that cover. Leaving the position ends that protection. An ally or opponent who has already spent their turn can still engage and make a free attack if able. A Flank mark supplies an Edge in the ordinary modifier count. It expires when the ally ceases engaging the enemy or at the start of the flanking character's next turn. Each target can have one such mark at a time.
* On a voluntary departure from Melee without Disengage, the opposing side picks **one** engaged enemy still able to act. That enemy may make one 0-AP melee attack **before** the move, at most once per round per enemy. Pay the movement AP when declaring the departure. If the free attack Downs the mover, the move stops and those AP are spent. Forced movement and a safe Disengage grant no free attack.
* A figure at Close can spend 1 AP to Flank an enemy engaged by an ally at Melee. Through light cover, the Flank Edge and cover Bane cancel on the next qualifying attack. A figure already at Melee can instead Disengage for 1 AP and arrive at Close safely. [Core modifiers](chapter_01_core.md#modifiers)

**Example: Spending AP**
Marla spends **1 AP** to Move to Close range, **1 AP** to Take Cover, and **2 AP** to Attack.

[Art: spot/ch04_spending_ap_01.png
Purpose: Visualize Move + Take Cover + Attack in one turn]

![../art/spot/ch04_spending_ap_01.png](../art/spot/ch04_spending_ap_01.png)

---

### Attack Resolution

**When it applies**
When you take the Attack action.

**How it works**
Set the target and pay the listed AP. Roll the [ordinary Colonist Roll](chapter_01_core.md#colonist-roll) with Dexterity + Shooting or Vigor + Melee. An eligible attack hits. Its final tier sets the damage.

| Final tier | Base damage multiplier | Additional effect |
| --- | ---: | --- |
| Struggle (weak hit) | ×½ | Round the multiplied damage down. |
| Success (solid hit) | ×1 | Apply standard damage. |
| Triumph (critical hit) | ×1.5 | Reduce intervening cover. If the target loses HP, also roll one Major Injury. |

### Damage and Armor

1. Take the attack's printed Damage, including applicable bonuses, and multiply by the **final tier**. Round down once.
2. Subtract effective Armor and applicable flat reductions such as Tough. Armour penetration reduces Armor to a minimum of 0. Floor remaining damage at **0**, with one exception: if the multiplied damage is above 0, a solid hit (Success) costs at least **1** and a critical hit (Triumph) at least **2**. A weak hit can still be stopped completely. If an active shield absorbs damage, reduce its pool by what it absorbs. Only the remainder reaches HP.
3. Subtract that remainder from current HP, to a minimum of **0**. Mark one wound for a hit that costs HP. At 0 HP begin the Downed procedure. A hit that costs **0 HP** causes no wound, Downed death or damage-triggered trait check.
4. On a Triumph reduce cover that protected the target from this attack by one step (**Heavy → Light → None**) for subsequent attacks, even if armour absorbed the hit. Apply ordinary on-hit conditions only when HP was lost. An effect with its own trigger, such as EMP against a mech, uses that trigger even at zero damage. On a damaging Triumph roll one Major Injury on the wound just marked. Resolve the final red face once and then any pending Panic Check.

**Five damage against heavy armour.** A Great Bow costs **3 AP** and has Damage 5. A weak hit deals floor(5 ÷ 2) = **2** before armour. Against Marine Armor 4 it deals **0 HP**. A solid hit deals **1 HP**. A critical hit deals **3 HP** and causes one Major Injury. The hit always lands. Armour can make the difference between a scar and a dent.

![Minimum damage against armour](../art/diagrams/ch04_minimum_damage_01.png)

**A knife against a Scyther.** A Knife has Damage 3 and the Scyther Armor 3. A weak hit deals floor(3 ÷ 2) − 3, so **0**. A solid hit deals 3 − 3 = 0, raised to the minimum **1**. A critical hit deals 4 − 3 = 1, raised to **2**, with a Major Injury. At modifier +2 the tiers come up 36 / 43 / 21%. The knife now averages **0.85 HP** per attack instead of 0.21. [Great Bow](chapter_05_equipment.md#ranged-weapons) · [Marine Armor](chapter_05_equipment.md#armor-table)

### Critical Effects and Conditions

| Condition | What changes on the sheet | When it ends |
| --- | --- | --- |
| **Stunned** | Mark the next turn spent, with 0 AP. | Clear after that turn. |
| **Slowed** | Each movement action costs 1 extra AP. | Use the source's duration, otherwise through the end of the target's next turn. |
| **Paralyzed** | No actions or movement, including free attacks. Attacks against this target use Triumph as their final tier. Roll the dice for the ordinary red effect. Armour still applies. | Use the source's duration, otherwise through the end of the target's next turn. |

A repeated copy of the same condition uses the longer remaining duration. On a damaging Triumph through heavy cover, Sana reduces that cover to light. If the separate injury die shows **4**, the target is also Stunned. A different injury roll gives its own effect.

---

### Major Injuries

**When it applies**
After a **Triumph that costs the target HP**, or when another rule specifies an injury. An explicit injury from an item or event gets a wound entry even if it cost no HP.

**How it works**
Roll **1d10** and apply the result.

| d10 | Injury | Effect |
| :--- | :--- | :--- |
| **1–3** | **Bleeding** | At the end of the injured character's own turn, lose **1 HP** until tended. At 0 HP use the bleed-out clock in its place. Outside turn order, allow urgent tending immediately. If the patient is left Bleeding, tick 1 HP per minute until tended or Downed. |
| **4** | **Stunned** | Lose your next Action Turn (0 AP). |
| **5** | **Slowed** | Movement costs **+1 AP** for 1 hour. |
| **6** | **Concussion** | **Impaired** on mental actions. Omit the Skill Modifier on those checks. Clears after the wound is tended and the patient completes a full rest. |
| **7** | **Organ Damage (Lung)** | Two sources of Bane on Movement or Vigor checks that tax breathing. |
| **8** | **Organ Damage (Heart)** | Bleed-out time reduced by half. |
| **9** | **Eye/Ear Loss** | Record the lost eye or ear and use its permanent penalty below. |
| **10** | **Severed Part** | Roll **1d4**. On 1 lose a hand, on 2 an arm, on 3 a leg. On 4, a Head injury causes Concussion and a lasting Bane on Mind checks. If HP remains, the patient stays conscious. |

**Edge cases**
* Prosthetics and bionics are in [Chapter 5: Equipment & Economy](chapter_05_equipment.md).

**Example: Major Injury**
Marla rolls a **7** on the Major Injury table. She suffers **Organ Damage (Lung)** and marks two sources of Bane on checks that tax her breathing.

---

**Pain.** At half maximum HP or less take one Bane on rolls. A Painstopper or a drug that suppresses Pain removes that source for its duration.

![Condition Banes cap at one](../art/diagrams/ch04_condition_bane_cap_01.png)

**Condition Banes cap at one.** Pain, Fatigued, drug withdrawal and Chain steps are Condition Banes. Together they give at most **one Bane** on a roll, however many apply. Cover, missing parts, Organ Damage, traits and other sources still count normally. A hurt, tired and sick colonist with no other penalty rolls with one Bane, not a Double Bane.

### Body Part Banes (Permanent)

**When it applies**
When a character loses a body part.

**How it works**
Apply the relevant penalty until the part is replaced. A Bane on a movement **check** matters when the move also calls for a roll. Ordinary movement costs AP and needs no check.

| Lost part | Effect |
| --- | --- |
| Hand | One Bane to fine work (Shooting, Crafting, Medical). Cannot dual-wield. |
| Arm | Two Banes to fine work and heavy lifting. Cannot use two-handed items. |
| Foot | One Bane on movement checks and −1 Speed. |
| Leg | Two Banes on movement checks and −2 Speed. Must crawl or be carried until the leg is replaced. |
| Eye | One Bane to checks that depend on sight, including Shooting. |
| Ear | One Bane to Social checks and Mind-only checks to notice sounds. |
| Organ | Apply the listed Major Injury. Chapter 6 covers missing organs and replacement parts. |

**Speed in combat.** Start at Speed 0. Add Speed from armour, missing parts and active bonuses. Each point below zero adds 1 AP to each voluntary movement action, including Disengage. Each point above zero gives one free base Move per encounter. Mark it when spent and pay any other movement surcharge. The free Move printed on a Bionic Leg is the benefit of its +1 Speed. A trait that grants movement separately uses its own timing.

A conscious colonist missing a leg can **Crawl** one band (base 1 AP plus Speed costs), or another colonist can Carry them using the carrier's movement costs. If a one-band Crawl costs more than a whole fresh turn allows, a mobile colonist can spend their entire turn to crawl that band. Crawling out of Melee exposes the mover to the usual departure attack. Someone Stunned, Paralyzed or Downed needs a carrier. With a missing foot (−1) and Marine Armor (−1), a base Move costs **3 AP**. With a proper prosthetic foot the same Move costs **2 AP** in that armour. [Replacements](chapter_06_colony.md#replacements)

### Death and Downed

Maximum **HP = 15 + (2 × Vigor)**. When HP first reaches **0**, mark **Downed**, unconscious, and write the deadline on the sheet. Add **max(1, Vigor) hours** to the time of the hit. For heart damage, halve that interval after applying the minimum. A Vigor −1 colonist dropped at 19:00 has until **20:00**. A Vigor +2 colonist has until **21:00**. A companion must stabilise them **before** that deadline. If it expires, the patient dies. A full work period would be too late.

**Who attacks the Downed.** Enemies ignore Downed colonists and choose a standing target. Two exceptions keep attacking a casualty: a **Predator** (marked in the [Encounter roster](chapter_07_world.md#encounter-roster)) and a colonist in Murderous Rage. A patient already at 0 HP dies if a damaging Triumph reaches them or a colonist spends 2 AP to Execute them. Area attacks such as grenades and mortar shells still hit every figure in the band. Other hits leave the deadline in place. Psychic shock at positive HP lasts until scene end.

![Who attacks the Downed](../art/diagrams/ch04_downed_targets_01.png)

**Carry Off.** Human raiders kidnap. Once no colonist is standing on the field, a raider at Melee with a casualty may pick them up instead of attacking. Carrying costs 2 AP per band toward the far edge. Leaving past Far takes the casualty as a **Captive**. Captors stabilise their captive. A carrier who is Downed drops the casualty. Mechanoids, insects and animals never carry anyone off. A Captive is a rescue hook: they wait, alive, at the raiders' camp ([Chapter 8](chapter_08_storyteller.md#threat-points-system)).

![Carried off](../art/spot/ch04_carry_off_01.png)

**Field Tend under pressure.** At the patient's position, spend **2 AP** and roll **Mind + Medical** when someone is actively Bleeding or at 0 HP with a running clock. Anyone capable of Medical can try at 0 skill. A kit is optional. Outside combat a rescuer who is present can take the same action in about one round. Keep actual elapsed time for reaching the casualty.

| Field Tend tier | Patient | Cost or benefit |
| --- | --- | --- |
| Struggle | Stop Bleeding, cancel any bleed-out deadline and mark the triggering wound tended. | The rescuer takes 1 Stress from the effort. |
| Success | Same stabilisation and tending. | No additional cost. |
| Triumph | Same stabilisation and tending. | Also restore 1 HP, up to maximum. |

On any tier the rescuer may spend **one dose** of medicine as part of these 2 AP and add its printed HP recovery. A basic Medkit with no listed grade counts as one dose of Industrial Medicine (1d8). While a patient's clock is running, administering a dose takes the Field Tend action. Once stable, an ally can give a dose with Use Item (1 AP) or during ordinary care.

A stable patient has no running clock. Field Tend needs a fresh emergency to trigger again. A patient who was Downed remains unable to act for the rest of this encounter. At scene end, a patient with positive HP wakes. A stable patient still at 0 needs rest or medicine before waking. A rescuer who finishes a tend can use any remaining AP on all three tiers. [Medicine grades](chapter_05_equipment.md#medicine)

**The following period.** Once safe, a medic can use a work period to tend **one / two / all wounds** on a single patient by tier. Cross off the wounds tended. Once per day a medic working that period also restores **1d4 HP** to that patient. A completed night of rest in an ordinary bed restores **2 HP** (3 in a Good bed or Hospital, 1 on a bare sleeping spot) to a living, stable character, up to maximum, and clears Fatigued.

Any stable patient who gains HP after the encounter wakes as soon as they have positive HP. They can take an ordinary job their injuries allow. Persistent losses and conditions use their own durations. Cleaning the wound does not replace a missing part. [Daily tending](chapter_06_colony.md#daily-action-resolution)

### Chains

Use one track per condition. Write the source and step, normally 1. Check illness at the end of each day and exposure once per affected outdoor period. Roll Vigor alone. A Struggle buys time to act or seek aid but advances the condition one step. Success moves back one step and Triumph moves back two.

| Step | Effect |
| ---: | --- |
| 0 | Recovered. Erase the Chain. |
| 1–2 | One Bane on other rolls. |
| 3 | One Bane on other rolls. You cannot Push and you take only indoor work. |
| 4 | Crisis. Set HP to 0, mark Downed and start the usual deadline. Stabilising ends the crisis at step 1. |

Chain penalties never apply to the Chain check itself. A medic spending a period tending gives one Edge on the next check that day. Glitterworld Medicine reduces the current step by two immediately, minimum zero.

| Source | When to check |
| --- | --- |
| Disease, including Food Poisoning | Once daily. Sickly or a missing kidney gives one Bane each. Super-Immune gives one Edge. |
| Hypothermia or Heatstroke | Start once on first exposure. Check each outdoor period in extreme cold or heat. Appropriate clothing grants one Edge. A heated or cooled shelter grants one recovery check that period with one Edge. |
| Toxic Buildup | Check each period outdoors in fallout. Filtered shelter prevents exposure. An existing Chain gets one recovery check per sheltered day after exposure ends. |

**A sick cook.** At step 1, Vigor 0 and Base 5 + red 5 give 10. The cook finishes the shift, then marks step 2. Tomorrow a medic tends. Base 4 + red 6 + 2 for treatment = 12. The cook returns to step 1. A dose of Glitterworld Medicine would take them directly to 0.

### Burning and Firefight

At the end of each burning figure's turn deal 3 HP damage through armour. Spend 1 AP on your turn to put yourself out. A Molotov ignites exposed figures in its target cluster. A flammable structure loses 5 accumulated CP per period, minimum zero. At zero it is unusable until repaired. For a completed structure start at its printed construction cost.

Spend 2 AP at the structure, or one assignment outside combat, and roll Vigor + Construction. A Struggle contains the fire for a period and prevents that period’s loss. Success puts it out. Triumph also protects an adjacent cluster. A burning colonist with 17 HP who takes 3 damage ends their turn at 14. Spending the first AP next turn extinguishes the fire before another tick.

### The last cart through the freight door

The last cart is through. Ivo and Oren stand together one band short of the freight door, which shuts once both of them cross. A hostile Lancer is at Far. Oren has **3/13 HP**, Vigor −1 and Armor 0. Ivo is incapable of Violent work and has two basic Medkits. The colony has beds and supper waiting on the other side.

| Time | Who acts | What changes |
| --- | --- | --- |
| 19:00, initiative | The group rolls **3**. | Enemies open. The two colonists and the Lancer are ready. |
| Enemy turn | The Lancer spends **3 AP** on its C-Lance and lets its last AP expire. Base 2 + red 2 + capped attack 4 = **8**. | A weak hit deals 6 damage. Oren drops to **0/13**, takes one wound and has a **20:00** deadline. |
| First colonist turn | The players mark Oren's **0-AP** turn. | He is unconscious. No enemy remains ready this round. |
| Second colonist turn | Ivo spends **2 AP** on Field Tend. Base 3 + red 4 + Mind 2 + Medical 3 = **12**. He keeps both Medkits. | Oren is stable at **0/13**. Cross off the deadline and mark his one wound tended. |
| Same turn | Ivo spends his last **2 AP** to Carry Oren one band through the door. Neither is engaged. | Both escape. The door shuts. The encounter ends before another round. |
| Night | Both colonists had already eaten their two daily Meals. They get eight hours of rest in ordinary beds. | Oren wakes at **2/13 HP**. His wound was tended, so it adds no daily wound Stress. Ivo still has two Medkits. |
| First morning period | Oren greets the convoy. Base 4 + red 4 + Spirit 2 + Social 3 = **13**. | His colony Social action earns **+1 Relation**. He can work from the doorway while the others unload. |

Ivo could have spent a Medkit on the same tend. With an industrial healing die of **4**, Oren would have woken at scene end with **4/13 HP**, then reached **6/13** after rest. The choice is whether tomorrow's extra HP is worth one of the colony's two doses.

---

## Part 3: Expeditions (Caravans)

### Travel Speed

**When it applies**
When traveling across the world map.

**How it works**
1. At departure, assign mounts and pack loads, then name the day's route. Start at **1 hex per day**. Add **1** if every traveler has a mount and **1** if following a road all day. Subtract **1** if the route has difficult terrain or winter conditions (once even if both apply).
2. Minimum progress on a passable route is **0.5 hex per travel day**. An **Overburdened** party moves at **0.5 hex per day** with any combination of mounts, road or terrain. Carry half-hex progress forward.
3. Run **Foraging and Rations** once for the day. Mark the distance and test for an encounter each time the caravan completes its next **3 hexes**. Preserve the distance since the last test across days.

**Example.** Everyone mounted on a clear road makes **3 hexes** today. Two walkers in winter off-road make **0.5 hex**. If they had already travelled 2.5 hexes since the last encounter test, roll that test on arrival. [Carrying Capacity](chapter_04_combat_and_survival.md#carrying-capacity)

---

### Foraging and Rations

**When it applies**
Each day of travel. **Rations** are Meals set aside for a journey. One ration feeds one traveler for one meal.

**How it works**
1. Set aside **2 Meals per traveler** for the day. The players allocate any short supply before the roll. If there is enough for everyone, consume the Meals and continue the journey.
2. If anyone is short, choose one capable forager. Roll **Mind + Plants** against **DC 12** once for the caravan. On 12 or more the forager covers today's shortfall. Consume the set-aside Meals and the gathered food today.
3. Below 12, consume the set-aside Meals. Each traveler still short gains **1 Stress** and marks a day toward Starvation. Use this travel penalty once per hungry traveler for the day. With no capable forager, apply the same shortfall.

**Edge cases**

The [fixed-DC procedure](chapter_03_skills_and_checks.md#checks-with-a-fixed-dc) decides whether the party eats. A tier shift supplies no extra Food. Resolve the ordinary red die once. The [core needs table](chapter_04_combat_and_survival.md#core-needs) gives the consequences of continued Starvation.

**Example: Foraging**

Two travelers have 2 Meals. They set them aside for the injured traveler. A roll of **12** feeds them both for the day. A **10** leaves the other traveler hungry with +1 Stress and one day toward Starvation.

---

### Ambushes

**When it applies**
For every **3 Hexes** traveled.

**How it works**
1. The Storyteller rolls for an event.
2. If the event is an ambush, one scout rolls Mind + Intellectual or Spirit + Animals against DC 12.
3. On a Pass, spot the enemy and take cover before initiative, evade if the route permits, or choose the opening distance.
4. Below 12, enemies start with initiative and cover.

**Edge cases**
* Enemy stats are in [Chapter 7: The Rim](chapter_07_world.md).

**Example: Ambush**
After 3 Hexes, Sana rolls **Animals** and totals **13** against DC 12. The group spots raiders early and chooses **Medium** range.

[Art: spot/ch04_ambushes_01.png
Purpose: Illustrate scouting/ambush risk during caravan travel]

![../art/spot/ch04_ambushes_01.png](../art/spot/ch04_ambushes_01.png)

---

### Carrying Capacity

**When it applies**
When transporting heavy goods.

**How it works**
Personal gear and travel Meals go with each traveler. For bulky freight, count **one load per 10 bulk resource units or fraction thereof** (pool loose goods), plus one load per indivisible bulky item. A pack animal such as a muffalo or alpaca carries one load at normal pace, or a second at the Overburdened pace. Assign each animal to cargo or to a rider for the day. To move more than two loads per pack animal, cache the excess or make another trip.

**A day on the road.** Two walkers, one pack muffalo, 12 Ore and 4 Meals leave on a clear road. Twelve Ore makes two loads. They travel **0.5 hex**, spend their 4 Meals and make **no** foraging roll. Caching 2 Ore before departure leaves one normal load. They could then cover **2 hexes** that day (base 1 + road 1). If they take the full load and leave with only 2 Meals, set those aside for one walker. A foraging **11** leaves the other at +1 Stress and one short-food day. At **12**, both eat. The load still moves half a hex.
