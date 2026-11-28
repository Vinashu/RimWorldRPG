# Chapter 2: Character Creation

[Art: chapter_art/ch02_character_creation_01.png
Purpose: Chapter opener establishing lifepath/creation tone and core cast]

![../art/chapter_art/ch02_character_creation_01.png](../art/chapter_art/ch02_character_creation_01.png)

In RimWorld, no one is a blank slate. Every colonist has a history—a childhood on a glitterworld, a career as a space marine, or a dark past as a pirate.

We use a **Lifepath System** to generate your Colonist. You will roll for your background, survive terms of service, and emerge as a scarred but capable survivor.

[Art: spot/ch02_lifepath_theme_01.png
Purpose: Reinforce “no blank slate” lifepath theme]

![../art/spot/ch02_lifepath_theme_01.png](../art/spot/ch02_lifepath_theme_01.png)

**Example: The Table**

![Renn portrait](../art/portraits/renn.png)

John is the Storyteller. Mary plays **Renn**. Follow Renn from her first roll through the end of her first session.

---

## Lifepath Overview

**When it applies**
At the start of a campaign or when a new player character joins.

**How it works**
1. Assign Attributes.
2. Choose or roll a Childhood.
3. Take 1–4 Terms of Adulthood.
4. Roll Personality traits.
5. Optionally swap one trait for a Neutral/Mixed trait.
6. Choose an Arrival Scenario as a group.

[Art: diagrams/ch02_lifepath_overview_01.png
Purpose: Flowchart of the Lifepath steps]

![../art/diagrams/ch02_lifepath_overview_01.png](../art/diagrams/ch02_lifepath_overview_01.png)

**Edge cases**
* The Storyteller can allow a new Colonist to skip or shorten steps for pacing.

**Example: Lifepath Overview**
Mary follows the steps in order: Attributes, Childhood, one Term, Personality traits, then the Crashlanded Arrival Scenario.

---

## Step 1: Attributes

**When it applies**
At the start of character creation.

**How it works**
1. Assign the array **+2, +1, +0, -1** to your four Attributes.
2. Record the modifiers. Start all twelve skills at **0 points**, XP at **0**, Mood at **0** and Stress at **0**. Record Mood changes from the traits and scars you gain below. [Mood and Stress](chapter_04_combat_and_survival.md#mood-and-stress)

**Attributes**
* **Vigor**: Physical power and endurance.
* **Dexterity**: Precision and speed.
* **Mind**: Intellect and analysis.
* **Spirit**: Empathy and willpower.

**Edge cases**
* Attribute modifiers are added to rolls as defined in [Chapter 3: Skills & Checks](chapter_03_skills_and_checks.md).

**Example: Choosing Attributes**
Mary assigns **Mind +2**, **Spirit +1**, **Dexterity +0**, **Vigor -1**. Those modifiers will be added to her rolls later.

[Art: spot/ch02_attributes_assignment_01.png
Purpose: Visualize assigning the attribute array on a character sheet]

![../art/spot/ch02_attributes_assignment_01.png](../art/spot/ch02_attributes_assignment_01.png)

---

## Step 2: Childhood

**When it applies**
After Attributes.

**How it works**
1. Choose a Childhood or roll **1d10** on the table.
2. Apply the listed Skill Points and Trait.
3. If a Childhood grants **+1 Attribute**, add it to your assigned value. Using your final Vigor, record current and maximum **HP = 15 + (2 × Vigor)**.

**Edge cases**
* **Skill Modifier** = `Floor(Skill Points / 10)`. See [Chapter 3: Skills & Checks](chapter_03_skills_and_checks.md).

| d10 | Backstory | Skill Points | Trait |
| :--- | :--- | :--- | :--- |
| 1 | **Urchin** | +10 Melee, +10 Social | **Scrapper**: Ignore the first Bane in melee combat. |
| 2 | **Vatgrown** | +1 Vigor (Attr), +10 Shooting | **Dull**: one Bane to Social rolls, but +4 Mood. |
| 3 | **Noble Scion** | +1 Spirit (Attr), +10 Social | **Greedy**: Stress penalty if owning fewer/worse items than allies. |
| 4 | **Midworld Student** | +1 Mind (Attr), +10 Intellectual | **Fast Learner**: +1 XP gain per session. |
| 5 | **Feral Child** | +10 Animals, +10 Plants | **Wild**: Cannot do Intellectual tasks. |
| 6 | **War Refugee** | +10 Shooting, +10 Medical | **Pessimist**: -4 Mood permanently. |
| 7 | **Caveworld Tender** | +10 Mining, +10 Plants | **Undergrounder**: Never gets Cabin Fever. +1 Mood on a day with at most one outdoor period, −1 Mood on a day with two or more. |
| 8 | **Industrial Orphan** | +10 Crafting, +10 Construction | **Industrious**: one Edge to all Construction rolls. |
| 9 | **Sheriff** | +10 Shooting, +10 Melee | **Trigger-Happy**: one Bane on Attack actions, but +1 Action Point per turn. |
| 10 | **Pop Idol** | +20 Social | **Beautiful**: one Edge on Social checks with people who can see you. |

[Art: spot/ch02_childhood_roll_01.png
Purpose: Anchor the Childhood roll table with a quick visual cue]

![../art/spot/ch02_childhood_roll_01.png](../art/spot/ch02_childhood_roll_01.png)

**Example: Childhood**
Mary rolls **1d10** and gets a **6**, making her a **War Refugee**. She adds **+10 Shooting**, **+10 Medical**, and gains the **Pessimist** trait.

---

## Step 3: Adulthood (Terms)

**When it applies**
After Childhood.

**How it works**
1. Take **1–4 Terms**, each lasting **4 years**.
2. Start at age **14**. Add **4 years** for each completed term. One term brings you to 18 and four terms bring you to 30.
3. For each Term, follow the sequence below.

### Term Sequence

**When it applies**
For each Term you take.

**How it works**
1. **Choose a career.** You may stay in your last career or change. Keep a separate count of promotions and events for each career on your own sheet.
2. **Roll Survival once.** Roll the Base Die and red Story Die. Add both faces and the career's listed Attribute. Use just these dice and the Attribute.
3. **Read both results below.** The total decides your promotion or hardship. The red face can also give you a trait. These are the only Story Die effects during Term Survival.

| Read | Result | Write on the sheet |
| --- | --- | --- |
| Total of 12 or more | Promotion | Take the next title in this career, starting with its first. |
| Total of 11 or less | Hard years | Keep your titles and roll 1d6 on the Mishap table. |
| Red Story Die shows 1 | Twist | Also roll one positive trait on Table A. |
| Red Story Die shows 10 | Complication | Also roll one negative trait on Table B. |
| Red Story Die shows 2–9 | Ordinary term | The total settles Survival. |

| Mishap d6 | Apply after reading the red die |
| ---: | --- |
| 1 | Discharged. Take this term’s training and four years. Skip the event and proceed to arrival. |
| 2 | Injury. Roll on Chapter 4’s Major Injuries. Record a healed wound with any lasting consequences. |
| 3–4 | Take one Painful Scar. |
| 5–6 | Roll the red die again. On 6–10 take Addicted and roll its drug (below). On 1–5, or if Addicted conflicts or duplicates, take a Painful Scar. |

4. **Gain skills.** Choose two different skills on the career list. Add **5 points to each**. You earn both gains even when you miss DC 12. If fewer than two are available, allocate the remaining points using the skill limits below.
5. **Roll a separate event d10.** Find its row in this career's table. Mark one visit to that row and apply only the numbered effect for this visit. A 2 and a 3 visit the same 2–3 row. Leaving and returning to a career preserves your tally. The event die can grant the trait named in a row. Only the red Survival die triggers a critical.
6. **Age.** At the end of terms three and four, remove 5 points from skills of your choice, stopping at zero. Great Memory cancels this loss. **Add four years.** Decide whether to arrive now or take another term. Arrive after your fourth.

**Edge cases**
* **Skill limits.** Each skill holds **0–30 points**. An incapability bars the tasks it names. If it bars an entire skill, that skill cannot receive points or a Passion. First place each gain in its named skill up to 30. The player distributes blocked or excess points among other usable skills in the same career. Once those are full, put the rest in any usable skill with room. If every usable skill is full, any remaining points expire. Use this order for both training and event awards.
* A Wild colonist can still become a Starship Engineer. On a first **Sensor Arrays** event, Intellectual is barred. Put its 5 points into Construction, Crafting or Shooting. If all three are at 30, the engineer can put those 5 into Plants and describe tending the ship's grow beds.
* The two Survival results can pull in opposite directions. Base 10 + red 1 + Dexterity 1 = **12** earns a title and a positive trait. Base 1 + red 10 + Dexterity 0 = **11** gives a Mishap and a negative trait. Both colonists still train.

**Example: First Term**
Mary chooses **Drifter**. Base **6** + red **8** + Dexterity **0** = **14**. Renn earns the first title, **Vagabond**. Mary puts 5 points each into Social and Plants. Her separate event die shows **10**, the first visit to *Fortune*. Renn gains **Beautiful**. That is her whole event. At **18**, she leaves the freight yards for good.

[Art: spot/ch02_first_term_example_01.png
Purpose: Show the feel of a career term and survival roll]

![../art/spot/ch02_first_term_example_01.png](../art/spot/ch02_first_term_example_01.png)

### Scars and Addictions

**When it applies**
When a Term Survival check fails or an Event grants a Scar or Addiction.

**How it works**
* **Scar**: Mark a **Painful Scar** and apply its effects in [Chapter 6: Colony Management](chapter_06_colony.md).
* **Addiction**: Take the **Addicted** trait and roll 1d6 for the drug: **1–3 Smokeleaf, 4 Wake-up, 5 Go-Juice, 6 Yayo** ([Chapter 5: Drugs](chapter_05_equipment.md#drugs)). Write it next to Addicted. The same roll names the drug when Table B gives Addicted.
* **Your supply**: arrive with **3 doses** of your drug in the shared lot (none in Naked Brutality). Buy more from any trader or settlement at the Chapter 5 price. Three days of supported withdrawal clear the dependency.

![The doses in a pack](../art/spot/ch02_addiction_doses_01.png)

**Edge cases**
* Multiple Scars stack.
* If an Event grants a prosthetic or bionic, apply its effects from Chapter 5.

**Example: Scar**
On a failed Survival roll, Viper gains a **Scar**. The group records a Painful Scar and applies the **-1 Mood** effect from Chapter 6.

### Passions

![Burning Passion icon](../art/icons/ch02_burning_passion_01.png)

![Passion flame icon](../art/icons/ch02_passion_flame_01.png)

**When it applies**
At creation, and when an Event grants a Passion in a skill.

**How it works**
* **At creation mark two Passions.** Take one from a skill your childhood gave points to, and one from the two skills you trained in your first term. Choosing the same skill twice makes it a **Burning Passion**.
* A new Passion is Interested. An Event that names a skill already marked makes it a **Burning Passion**.
* **Passion work.** A day with at least one work period in a Passion skill gives **+1 Mood**, or **+2 Mood** for a Burning Passion. Count only the best one.
* Passions affect **Session Advancement** (see below).

**Edge cases**
* A colonist can have several different Passions. A third grant of the same skill changes nothing. Apply any accompanying skill points normally.
* If the childhood skill is barred by an incapability, choose any usable skill for that Passion.
* A Passion can stay marked at 30. If an event names a skill barred by an incapability, choose an unmarked, usable skill in that career for the Passion. If none remains, keep just the other effects of the event.

**Example: Passion**

![Viper portrait](../art/portraits/viper.png)

Viper's War Refugee childhood gave Shooting and Medical, so she marks **Medical**. Her first term trains Social and Plants, and she marks **Plants**. Later a Field Medic event names Medical again, so Medical becomes a **Burning Passion**. A day in the infirmary now gives her +2 Mood.

### Career List

#### Space Marine
- **Titles**: Marine (1) -> Sergeant (2) -> Veteran (3) -> War Hero (4).
- **Survival**: Vigor (DC 12)
- **Skills**: Shooting, Melee, Medical, Construction.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Disaster** | (1) Unit wiped out; gain **PTSD** (Trait). (2) Salvage a shotgun from the wreckage. (3) Lose your left eye. (4) Receive a bionic eye and **+5** to each Space Marine skill. |
| 2-3 | **Live Fire Drills** | (1) **+5** Shooting. (2) Gain a **Shooting Passion**. (3) **+10** Shooting. (4) **+10** Shooting and a Shooting Passion. |
| 4-5 | **Boarding Action** | (1) **+5** Melee. (2) Gain a **Melee Passion**. (3) **+10** Melee. (4) **+10** Melee and a Melee Passion. |
| 6-7 | **Field Medic** | (1) **+5** Medical. (2) Gain a **Medical Passion**. (3) **+10** Medical. (4) **+10** Medical and a Medical Passion. |
| 8-9 | **Combat Engineer** | (1) **+5** Construction. (2) Gain a **Construction Passion**. (3) **+10** Construction. (4) **+10** Construction and a Construction Passion. |
| 10 | **Legend of the Rim** | (1) Gain **Iron-Willed** (Table A). (2) Lose your left hand. (3) Gain a prosthetic hand. (4) Gain a bionic hand and **+5** to each Space Marine skill. |

#### Planetary Miner
- **Titles**: Digger (1) -> Blaster (2) -> Foreman (3) -> Deep Driller (4).
- **Survival**: Vigor (DC 12)
- **Skills**: Mining, Construction, Melee, Plants.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Mine Collapse** | (1) Trapped for days; gain **Claustrophobia** (Trait). (2) Find a **Steel Pickaxe** (Weapon). (3) Crushed leg (Lose Leg). (4) Gain a **Bionic Leg** and **+5** to each Miner skill. |
| 2-3 | **Deep Vein** | (1) **+5** Mining. (2) Gain a **Mining Passion**. (3) **+10** Mining. (4) **+10** Mining and a Mining Passion. |
| 4-5 | **Tunnel Reinforcement** | (1) **+5** Construction. (2) Gain a **Construction Passion**. (3) **+10** Construction. (4) **+10** Construction and a Construction Passion. |
| 6-7 | **Hydroponics Pilot** | (1) **+5** Plants. (2) Gain a **Plants Passion**. (3) **+10** Plants. (4) **+10** Plants and a Plants Passion. |
| 8-9 | **Wildlife Lookout** | (1) **+5** Shooting. (2) Gain a **Shooting Passion**. (3) **+10** Shooting. (4) **+10** Shooting and a Shooting Passion. |
| 10 | **Motherlode** | (1) Gain **Tough** (Trait). (2) Lose your right leg. (3) Gain a **Prosthetic Leg**. (4) Gain a **Bionic Leg** and **+5** to each Miner skill. |

#### Assassin
- **Titles**: Killer (1) -> Hitman (2) -> Slayer (3) -> Reaper (4).
- **Survival**: Dexterity (DC 12)
- **Skills**: Shooting, Melee, Crafting, Social.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Hunted** | (1) Hunters are everywhere; gain **Nervous** (Trait). (2) Keep a **Plasteel Knife** from a target. (3) Lose your left arm escaping a trap. (4) Gain a **Bionic Arm** and **+5** to each Assassin skill. |
| 2-3 | **Contract** | (1) **+5** Shooting. (2) Gain a **Shooting Passion**. (3) **+10** Shooting. (4) **+10** Shooting and a Shooting Passion. |
| 4-5 | **Close Work** | (1) **+5** Melee. (2) Gain a **Melee Passion**. (3) **+10** Melee. (4) **+10** Melee and a Melee Passion. |
| 6-7 | **Black Market Tools** | (1) **+5** Crafting. (2) Gain a **Crafting Passion**. (3) **+10** Crafting. (4) **+10** Crafting and a Crafting Passion. |
| 8-9 | **Social Integration** | (1) **+5** Social. (2) Gain a **Social Passion**. (3) **+10** Social. (4) **+10** Social and a Social Passion. |
| 10 | **Legend** | (1) Gain **Bloodlust** (Trait). (2) Lose your right arm in a duel. (3) Gain a **Prosthetic Arm**. (4) Gain a **Bionic Arm** and **+5** to each Assassin skill. |

#### Drifter
- **Titles**: Vagabond (1) -> Wanderer (2) -> Traveler (3) -> Cosmopolitan (4).
- **Survival**: Dexterity (DC 12)
- **Skills**: Social, Melee, Plants, Construction.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Mugged** | (1) Beaten badly; gain **Wimp** (Trait). (2) Keep a **Shiv** used for defense. (3) Lose your left eye in a brawl. (4) Gain a **Bionic Eye** and **+5** to each Drifter skill. |
| 2-3 | **Scavenged Tools** | (1) **+5** Construction. (2) Gain a **Construction Passion**. (3) **+10** Construction. (4) **+10** Construction and a Construction Passion. |
| 4-5 | **Farmhand for Hire** | (1) **+5** Plants. (2) Gain a **Plants Passion**. (3) **+10** Plants. (4) **+10** Plants and a Plants Passion. |
| 6-7 | **Streetwise** | (1) **+5** Social. (2) Gain a **Social Passion**. (3) **+10** Social. (4) **+10** Social and a Social Passion. |
| 8-9 | **Bar Brawls** | (1) **+5** Melee. (2) Gain a **Melee Passion**. (3) **+10** Melee. (4) **+10** Melee and a Melee Passion. |
| 10 | **Fortune** | (1) Gain **Beautiful** (Trait) after a makeover. (2) Lose your right eye to infection. (3) Gain a **Prosthetic Eye**. (4) Gain a **Bionic Eye** and **+5** to each Drifter skill. |

#### Glitterworld Surgeon
- **Titles**: Intern (1) -> Resident (2) -> Specialist (3) -> Head Surgeon (4).
- **Survival**: Mind (DC 12)
- **Skills**: Medical, Intellectual, Social, Crafting.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Malpractice** | (1) Patient died; gain **Exiled** (Trait). (2) Steal a **Medkit** before fleeing. (3) Lose your left hand in a punishment ritual. (4) Gain a **Bionic Hand** and **+5** to each Surgeon skill. |
| 2-3 | **Emergency Rotation** | (1) **+5** Medical. (2) Gain a **Medical Passion**. (3) **+10** Medical. (4) **+10** Medical and a Medical Passion. |
| 4-5 | **Research Sabbatical** | (1) **+5** Intellectual. (2) Gain an **Intellectual Passion**. (3) **+10** Intellectual. (4) **+10** Intellectual and an Intellectual Passion. |
| 6-7 | **Bedside Diplomacy** | (1) **+5** Social. (2) Gain a **Social Passion**. (3) **+10** Social. (4) **+10** Social and a Social Passion. |
| 8-9 | **Prototype Implants** | (1) **+5** Crafting. (2) Gain a **Crafting Passion**. (3) **+10** Crafting. (4) **+10** Crafting and a Crafting Passion. |
| 10 | **Breakthrough** | (1) Gain **Prostophile** (Trait). (2) Lose your right hand to experiment. (3) Gain a **Prosthetic Hand**. (4) Gain a **Bionic Hand** and **+5** to each Surgeon skill. |

#### Starship Engineer
- **Titles**: Greasemonkey (1) -> Tech (2) -> Chief Engineer (3) -> Shipwright (4).
- **Survival**: Mind (DC 12)
- **Skills**: Construction, Intellectual, Crafting, Shooting.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Reactor Leak** | (1) Radiation burns; gain **Sickly** (Trait). (2) Salvage a box of **Components**. (3) Lose your left hand to plasma burn. (4) Gain a **Bionic Hand** and **+5** to each Engineer skill. |
| 2-3 | **Jury-Rigging** | (1) **+5** Construction. (2) Gain a **Construction Passion**. (3) **+10** Construction. (4) **+10** Construction and a Construction Passion. |
| 4-5 | **Sensor Arrays** | (1) **+5** Intellectual. (2) Gain an **Intellectual Passion**. (3) **+10** Intellectual. (4) **+10** Intellectual and an Intellectual Passion. |
| 6-7 | **Fabrication** | (1) **+5** Crafting. (2) Gain a **Crafting Passion**. (3) **+10** Crafting. (4) **+10** Crafting and a Crafting Passion. |
| 8-9 | **Turret Calibration** | (1) **+5** Shooting. (2) Gain a **Shooting Passion**. (3) **+10** Shooting. (4) **+10** Shooting and a Shooting Passion. |
| 10 | **Archeotech Discovery** | (1) Gain **Transhumanist** (Trait). (2) Lose your right hand to a security bot. (3) Gain a **Prosthetic Hand**. (4) Gain a **Bionic Hand** and **+5** to each Engineer skill. |

#### Diplomat
- **Titles**: Envoy (1) -> Consul (2) -> Ambassador (3) -> High Chancellor (4).
- **Survival**: Spirit (DC 12)
- **Skills**: Social, Intellectual, Melee, Artistic.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **International Scandal** | (1) Disgraced; gain **Staggeringly Ugly** (Trait - Reputation). (2) Keep a **Fine Suit** from your old life. (3) Lose your jaw/tongue (cannot speak). (4) Gain a **Bionic Jaw** and **+5** to each Diplomat skill. |
| 2-3 | **Treaty Negotiation** | (1) **+5** Social. (2) Gain a **Social Passion**. (3) **+10** Social. (4) **+10** Social and a Social Passion. |
| 4-5 | **Legal Studies** | (1) **+5** Intellectual. (2) Gain an **Intellectual Passion**. (3) **+10** Intellectual. (4) **+10** Intellectual and an Intellectual Passion. |
| 6-7 | **Honor Duels** | (1) **+5** Melee. (2) Gain a **Melee Passion**. (3) **+10** Melee. (4) **+10** Melee and a Melee Passion. |
| 8-9 | **Cultural Exchange** | (1) **+5** Artistic. (2) Gain an **Artistic Passion**. (3) **+10** Artistic. (4) **+10** Artistic and an Artistic Passion. |
| 10 | **Peacebringer** | (1) Gain **Kind** (Trait). (2) Lose your jaw to an assassin. (3) Gain a **Denture** (Prosthetic). (4) Gain a **Bionic Jaw** and **+5** to each Diplomat skill. |

#### Tribal Elder
- **Titles**: Gatherer (1) -> Healer (2) -> Shaman (3) -> High Chieftain (4).
- **Survival**: Spirit (DC 12)
- **Skills**: Medical, Animals, Plants, Social.
- **Events (1d10)**:

| Roll | Event | Effect |
| :--- | :--- | :--- |
| 1 | **Raid** | (1) Tribe wiped out; gain **Depressive** (Trait). (2) Save a pouch of **Herbal Medicine**. (3) Lose your left leg fleeing. (4) Gain a **Bionic Leg** (Archeotech gift) and **+5** to each Elder skill. |
| 2-3 | **Herbalism** | (1) **+5** Medical. (2) Gain a **Medical Passion**. (3) **+10** Medical. (4) **+10** Medical and a Medical Passion. |
| 4-5 | **Beast Taming** | (1) **+5** Animals. (2) Gain an **Animals Passion**. (3) **+10** Animals. (4) **+10** Animals and an Animals Passion. |
| 6-7 | **Sacred Groves** | (1) **+5** Plants. (2) Gain a **Plants Passion**. (3) **+10** Plants. (4) **+10** Plants and a Plants Passion. |
| 8-9 | **Council Meetings** | (1) **+5** Social. (2) Gain a **Social Passion**. (3) **+10** Social. (4) **+10** Social and a Social Passion. |
| 10 | **Spirit Vision** | (1) Gain **Psychic Sensitive** (Neutral/Mixed trait). (2) Lose your right leg to a spirit beast. (3) Gain a **Peg Leg**. (4) Gain a **Bionic Leg** (Archeotech gift) and **+5** to each Elder skill. |

---

### Incapable work

Roll 1d6 when you take your childhood, then once when you enter your first career. On a 6 mark the listed group. Duplicate groups count once. These are the two rolls for your whole lifepath. Mark them before allocating that backstory’s points. Move earlier points in newly barred skills to usable career skills, then to other usable skills with room.

| Group | Barred work |
| --- | --- |
| Violent | Melee, Shooting, hunting and intimidation |
| Caring | Medical |
| Animals | Animals: taming, training and handling |
| Social | Social |
| Intellectual | Intellectual |
| Artistic | Artistic |
| Cooking | Cooking (also used on Tess’s pregen) |
| Skilled Labor | Mining, Construction, Plants, Crafting, Cooking |
| Dumb Labor | Carrying stock, cleaning and refuelling as a job. Bars no skill. Carrying a casualty or materials for your own task is still legal. |

![Incapable work groups](../art/diagrams/ch02_incapable_groups_01.png)

| Childhood | Tag on a 6 | First career | Tag on a 6 |
| --- | --- | --- | --- |
| Urchin | Intellectual | Space Marine | Artistic |
| Vatgrown | Artistic | Planetary Miner | Animals |
| Noble Scion | Skilled Labor | Assassin | Social |
| Midworld Student | Violent | Drifter | Intellectual |
| Feral Child | Social | Glitterworld Surgeon | Violent |
| War Refugee | Artistic | Starship Engineer | Artistic |
| Caveworld Tender | Violent | Diplomat | Dumb Labor |
| Industrial Orphan | Caring | Tribal Elder | Violent |
| Sheriff | Artistic | — | — |
| Pop Idol | Dumb Labor | — | — |

Barred skills stay at 0. A character can still contribute with a different legal action. A Violent incapability bars attacking, while carrying a wounded friend to cover is legal. As a group variant, replace both rolls with the option to choose one tag and gain 1 Inspiration. Renn and Brin each rolled 2 and 3 and received no tag.

## Step 4: Personality

![Trait card strip](../art/flavour/ch02_trait_cards_01.png)

**When it applies**
After completing all Terms.

**How it works**
1. Roll **1d100** on **Table A (Positive Traits)**.
2. Roll **1d100** on **Table B (Negative Traits)**.
3. Gain both traits.

**Edge cases**
* **Random traits.** Apply these rules to Personality and both term criticals. Read percentile 00 as 100. Reroll a duplicate or conflicting result on the same table. On Player's Choice, pick a legal entry. If none remains, skip that draw.
* **Named traits.** Childhoods and events grant the named trait once. If it duplicates or conflicts with an earlier trait, keep the earlier trait and apply the rest of the event. A job, scar or event still happened, even if its trait is already on the sheet.
* **Conflicts.** Use the groups below. Other differently named traits may coexist, even when their effects pull in different directions. A Kind colonist can have an Annoying Voice.
* Some traits reference Stress and Mental Breaks. See [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

| Trait group | Keep on the sheet |
| --- | --- |
| Appearance | One of Beautiful, Pretty, Ugly or Staggeringly Ugly. |
| Outlook | One of Sanguine, Optimist, Pessimist or Depressive. |
| Learning | Fast Learner and Slow Learner conflict. Too Smart has its own benefit and cost. |
| Other degrees | One of Neurotic/Very Neurotic, one of Steadfast/Iron-Willed and one of Fast Walker/Jogger/Slowpoke. |
| Dependencies | Roll the drug whenever you gain Addicted (see Scars and Addictions). Chemical Interest and Chemical Fascination conflict with each other. Teetotaler conflicts with either and with Addicted. |
| Artificial parts and psychic traits | Body Purist conflicts with Prostophile (also called Transhumanist). Keep one of Psychic Sensitive, Psychically Dull or Psychically Deaf. |

If a War Refugee's positive 58 gives Optimist, reroll it because they already have Pessimist. If a Pop Idol's first *Fortune* grants Beautiful again, keep one Beautiful and mark the first visit. A future 10 in that career advances to the second visit.

**Example: Final Touches**
Mary rolls **1d100** and gets **15** for a Positive Trait (**Fast Learner**) and **33** for a Negative Trait (**Gourmand**). She adds both to her sheet.

### Table A: Positive Traits (d100)
| d100 | Trait | Effect |
| :--- | :--- | :--- |
| 01-04 | **Beautiful** | One Edge on Social checks when the other person can see you. |
| 05-08 | **Brawler** | **one Edge** on Melee attacks. **one Bane** on Shooting. |
| 09-12 | **Cannibal** | Eating human meat restores **1d6 Stress** and grants **+5 Mood** for 24h. No penalty for butchering people. |
| 13-16 | **Fast Learner** | Gain **+1 XP** at the end of every session. |
| 17-20 | **Fast Walker** | Have one extra movement besides the 4 Action Points. |
| 21-24 | **Great Memory** | You do not lose Skill Points from aging or trauma events. Once per session, reroll a **Mind** check. |
| 25-28 | **Hard Worker** | Gain **one Edge** to all Crafting rolls. |
| 29-32 | **Industrious** | Gain **one Edge** to all Construction rolls. |
| 33-36 | **Iron-Willed** | Your **Mental Break Threshold** is increased by **2** (Harder to break). |
| 37-40 | **Jogger** | **+1 Range Band** when taking a Move Action. |
| 41-44 | **Kind** | Once per day, make a **Social** check to remove **1 Stress** from an ally. You never start Social Fights. |
| 45-48 | **Masochist** | Gain **+1 Mood** whenever you take Damage. Gain **Edge** on checks to resist Pain or Torture. |
| 49-52 | **Nerves of Steel** | Immune to **Minor Mental Breaks**. You only suffer Major or Extreme breaks. |
| 53-56 | **Nimble** | Give **one Bane** to Melee attackers. |
| 57-60 | **Optimist** | Permanent **+4 Mood** bonus. |
| 61-64 | **Pretty** | Aid +1 on Social checks when the other person can see you. |
| 65-68 | **Prostophile** | **+2 Mood** per artificial part installed. **-4 Mood** if you have none. |
| 69-72 | **Psychopath** | Immune to Stress from **Witnessing Death** or **Butchering**. Cannot gain "Bonded" benefits. |
| 73-76 | **Quick Sleeper** | A full rest takes **4 hours** instead of 8 (1 extra daily activity in the Colony). |
| 77-80 | **Sanguine** | Permanent **+8 Mood** bonus. |
| 81-84 | **Steadfast** | Your **Mental Break Threshold** is increased by **1**. |
| 85-88 | **Super-Immune** | One Edge on disease Chain checks. |
| 89-92 | **Too Smart** | Gain two extra skill points at session end, subject to the ordinary 30-point cap. Reduce your threshold by 1. |
| 93-96 | **Tough** | Reduce all incoming HP damage by **1** (Minimum 0). |
| 97-00 | **Player's Choice** | Pick any Positive Trait from the list. |

### Table B: Negative Traits (d100)
| d100 | Trait | Effect |
| :--- | :--- | :--- |
| 01-04 | **Abrasive** | **one Bane** on Social checks. On a Social Struggle, start a **Social Fight** unless you take 1 Stress to hold your tongue. |
| 05-08 | **Addicted** | Start with a dependency on a rolled drug. Without the daily dose, withdrawal gives **one Bane** on all rolls (a Condition Bane). |
| 09-12 | **Annoying Voice** | One Bane on Social checks when addressing a group. |
| 13-16 | **Body Purist** | **-2 Mood** per artificial part on self. **one Bane** on Social checks vs people with bionics. |
| 17-20 | **Chemical Fascination** | Consume drug every **3 days** or gain **1 Stress/day**. On Mental Break, you will binge. |
| 21-24 | **Chemical Interest** | Consume drug every **5 days** or gain **1 Stress/day**. |
| 25-28 | **Creepy Breathing** | One Bane when first meeting a stranger. One Edge when using Social to intimidate. |
| 29-32 | **Depressive** | Permanent **-8 Mood** penalty. |
| 33-36 | **Gourmand** | Eat 3 Meals per day. Eating a Fine or Luxury Meal gives +2 Mood until next dawn. |
| 37-40 | **Jealous** | **one Bane** on Social checks with allies who have better gear or quarters. Gain **1 Stress/Day** if not "Top Dog". |
| 41-44 | **Lazy** | -1 daily activity in the Colony. |
| 45-48 | **Misandrist** | **one Bane** on Social checks with people the colonist reads as men. |
| 49-51 | **Misogynist** | **one Bane** on Social checks with people the colonist reads as women. |
| 52-54 | **Nervous** | **Mental Break Threshold** is decreased by **1**. |
| 55-57 | **Neurotic** | One extra work activity every second day. Gain 1 Stress at dawn and keep −4 Mood. |
| 58-60 | **Pessimist** | Permanent **-4 Mood** penalty. |
| 61-63 | **PTSD** | When you hear a loud noise (gunshot, explosion), roll a **Panic Check** immediately. |
| 64-66 | **Pyromaniac** | Gain 1 Stress when a fire starts nearby, once per fire. Every Extreme break you have becomes Fire Starting Spree: ignite a cluster. You cannot take the Firefight action. |
| 67-69 | **Sickly** | One Bane on disease Chain checks. |
| 70-72 | **Slothful** | Daily activities in the Colony are downgraded by 1 Tier. |
| 73-75 | **Slow Learner** | -1 XP per session. |
| 76-78 | **Slowpoke** | Second movement cost is doubled. |
| 79-81 | **Staggeringly Ugly** | **one Bane** on Social checks. Everyone starts with "Dislike" attitude. |
| 82-84 | **Teetotaler** | Cannot consume drugs. If forced (e.g., surgery), gain **1d6 Stress**. |
| 85-87 | **Ugly** | One Bane on Social checks where appearance matters, including courting or face-to-face trade. |
| 88-90 | **Very Neurotic** | One extra work activity every second day. Gain 1 Stress at dawn and keep −8 Mood. |
| 91-93 | **Volatile** | **Mental Break Threshold** decreased by **2**. |
| 94-96 | **Wimp** | After any HP damage that leaves you above 0 HP, roll **2d10 + Vigor** against **DC 10**. At 10 or more, carry on. Below 10, pain knocks you down and you are **Stunned** for your next turn (0 AP). Use the [fixed-DC rules](chapter_03_skills_and_checks.md#checks-with-a-fixed-dc). At 0 HP use [Death and Downed](chapter_04_combat_and_survival.md#death-and-downed). |
| 97-00 | **Player's Choice** | Pick any Negative Trait from the list. |

---

### Mental Break Threshold

**When it applies**
When your Stress increases during play.

**How it works**
* **Default Threshold**: **6 Stress** before the [Mood shift](chapter_04_combat_and_survival.md#mood-and-stress) and trait modifiers.
* If your **current Stress** is **equal to or higher** than your threshold at the end of a scene where Stress increased, make a **Panic Check**.
* Traits in Tables A and B can increase or decrease the threshold.

[Art: diagrams/ch02_mental_break_threshold_01.png
Purpose: Visual gauge for the default stress threshold and trigger]

![../art/diagrams/ch02_mental_break_threshold_01.png](../art/diagrams/ch02_mental_break_threshold_01.png)

**Edge cases**
* Panic Check rules are in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).
* This threshold does not replace other Panic Check triggers (such as a Push).

**Example: Mental Break Threshold**
Viper gains **+1 Stress** from witnessing a death, bringing her to **6 Stress** before the [Mood shift](chapter_04_combat_and_survival.md#mood-and-stress) and trait modifiers. At the end of the scene she makes a **Panic Check** because she is at the threshold.

---

## Trait Notes

**When it applies**
When a career event or trait uses one of these terms.

**How it works**
* **Social Fight**: A brief verbal clash. Both participants gain **+1 Stress**. If it happens in a group scene, the Storyteller may apply **-1 Mood** to the room for the scene.
* **Bonded**: A Storyteller-assigned relationship tag (often with an animal). It only matters when another rule calls it out (see [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md)).
* **Take Aim.** Spend 1 AP on [Aim](chapter_04_combat_and_survival.md#action-points-ap). A Careful Shooter chooses either the usual Augmented roll or two sources of Edge on their next shot. Choose before rolling and use one benefit. In a clear shot with no other modifiers, the two Edges raise a total of 11 from Struggle to Success.
* **Claustrophobia.** After a mine collapse, gain 1 Stress at the end of a work period spent underground. Surface mining remains an option.
* **Exiled.** Name the settlement that expelled you. Take one Bane on Social checks with its officials when they recognise you.
* **Transhumanist.** Use the Prostophile effects in Table A. Count these names as the same trait when checking for duplicates.

**Edge cases**
* If your table is not tracking Mood, ignore the Mood penalty on Social Fights.

**Example: Social Fight**

![Vale portrait](../art/portraits/vale.png)

Vale has Abrasive. Her Social total of 11 secures a bunk in return for unloading the caravan. She lets the argument run. Vale and the courier each gain 1 Stress from their Social Fight.

## Step 5: Other Traits (Neutral/Mixed)

**When it applies**
After rolling Personality traits.

**How it works**
* With Storyteller approval, replace **one** randomly rolled trait (from Personality or a term critical) with a trait from this list. Check the replacement against the traits you keep.

**Edge cases**
* Trait effects that mention Stress or Mental Breaks use [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Neutral/Mixed Traits**
* **Ascetic**: Recover **1 Stress/Day** when eating raw food or sleeping on the ground. **one Bane** if using luxury items.
* **Asexual**: No attraction to others.
* **Bisexual**: Attracted to men and women.
* **Bloodlust**: Recover **1 Stress** when you kill an enemy. **2x chance** of starting Social Fights.
* **Careful Shooter**: When you Aim for 1 AP, you may choose two sources of Edge on your next shot. See **Take Aim** in Trait Notes.
* **Gay**: Attracted to same sex.
* **Night Owl**: Cannot be surprised by night events.
* **Nudist**: **+3 Mood** when naked. **-3 Mood** when wearing clothes.
* **Psychic Sensitive**: Psychic events (Drones/Soothes) have **Double Effect** on you.
* **Psychically Deaf**: Immune to Psychic events.
* **Psychically Dull**: Psychic events have **Half Effect** on you.
* **Undergrounder**: Never gets Cabin Fever. +1 Mood on a day with at most one outdoor period, −1 Mood on a day with two or more.

**Example: Swapping Traits**
Mary rolls **Gourmand** but swaps it for **Night Owl** with Storyteller approval. She keeps the rest of her traits unchanged.

---

## Step 6: Arrival Scenario

**When it applies**
After all Colonists are created. The group chooses one scenario.

**How it works**
Choose one Arrival Scenario. Write its Tech Level and **one shared lot** of starting equipment on the colony sheet, then divide that gear among the survivors. Personal items earned in events come with their owner. In Naked Brutality, leave loose gear behind. Scars and installed replacements come with you in every scenario.

| Scenario | Tech Level | Starting Equipment |
| :--- | :--- | :--- |
| **Crashlanded (Standard)** | Industrial 2 | Bolt-Action Rifle, Revolver, Plasteel Knife, Flak Vest, 30 Packaged Meals, Medkit (x3) |
| **Rich Explorer (Solo Skilled)** | Spacer 1 | Charge Rifle, Glitterworld Medicine (x5), Gold (200), Auto-Turret Blueprint |
| **Lost Tribe (Group Survival)** | Neolithic 4 (Max) | Recurve Bow (x2), Ikwa (x2), Pila (x1), Pemmican (100), Herbal Medicine (x10) |
| **Naked Brutality (Hardcore)** | Neolithic 1 | None (start with 0 Food and bare hands) |

[Art: spot/ch02_arrival_scenarios_01.png
Purpose: Make the scenario choice feel tangible]

**Edge cases**
* Scenario play guidance appears in [Chapter 8: The Storyteller](chapter_08_storyteller.md).

### The first period

Offer the players a job they can start as soon as they arrive. Each of these openings takes one work period. Use the [daily action table](chapter_06_colony.md#daily-action-resolution) for the final tier and yield.

| Arrival | What the colonists find | First action |
| --- | --- | --- |
| Crashlanded | The pilot of another pod is conscious. A torn harness left two open wounds. | Take a Medkit from the shared gear and spend the period tending the pilot (Mind + Medical). Tend one wound on a Struggle, both on a Success or Triumph. |
| Rich Explorer | A herd is grazing near the landing site. The manifest lists a Charge Rifle and plenty of gold. The food locker is empty. | Take the rifle and hunt (Dexterity + Shooting). Bring back 1 Food on a Struggle, 2 Food and 1 Textile on a Success, or 4 Food and 2 Textile on a Triumph. |
| Lost Tribe | The pemmican will keep. A seam of loose ore shows through the bank where the tribe sets down its packs. | Send one colonist to gather surface ore (Vigor + Mining). Add 1 Ore on a Struggle, 2 Ore on a Success, or 3 Ore and 1 Component on a Triumph. The others can each choose their own job. |
| Naked Brutality | You wake beside a patch of ripe berries. By sundown you'll need two meals. | Gather by hand (Mind + Plants). Use the Farming yields for that period. With 2 Food, you can cook in camp (Dexterity + Cooking) next period. With only 1 Food, gather again before cooking. |

**Renn at touchdown.** Age **18**, Drifter **Vagabond**, **13/13 HP**, **0 XP**. Shooting 10, Medical 10, Social 5, Plants 5. All other skills are 0. Her traits are Pessimist, Beautiful, Fast Learner and Night Owl. Her Passions are Medical (childhood) and Plants (first term). She has no scar. From the Crashlanded lot she takes one Medkit. The other two Medkits, three weapons, vest and 30 Packaged Meals are available to her crewmates. Renn spends the morning with the pilot. Base 6 + red 5 + Mind 2 + Medical 1 = **14**. She tends both wounds.

### Four terms and an empty landing site

![Brin portrait](../art/portraits/brin.png)

Brin rolls childhood **8**, Industrial Orphan. They assign Vigor +2, Dexterity +1, Mind 0 and Spirit −1. They start with Construction 10, Crafting 10 and Industrious. Brin stays a Drifter for all four terms. Read down the table to follow the same *Scavenged Tools* row from its first visit to its fourth.

| Age after term | Survival (Base + red + Dex) | Two training gains | Separate event die and result |
| --- | --- | --- | --- |
| 18 | 2 + **10** + 1 = 13. Vagabond. Negative 09 gives Annoying Voice. | +5 Construction, +5 Social. Brin marks Construction (childhood) and Social (first term) as Passions. | **2**, first visit. +5 Construction brings it to 20. |
| 22 | 9 + **1** + 1 = 11. Mishap 3 gives a Painful Scar. Positive 42 gives Kind. | +5 Construction, +5 Social | **3**, second visit. Construction is already a Passion, so it becomes a Burning Passion. |
| 26 | 7 + **6** + 1 = 14. Wanderer. | +5 Construction (now 30), +5 Social | **2**, third visit. Brin puts the 10 excess Construction points in Plants. Aging costs 5 Crafting. |
| 30 | 5 + **7** + 1 = 13. Traveler. | +5 Plants, +5 Social | **3**, fourth visit. Put the 10 excess points in Melee. Construction is already a Burning Passion. Aging costs the last 5 Crafting. |

Personality **33** gives Iron-Willed and **37** gives Jealous. Brin keeps both. At arrival they are **30**, a Drifter **Traveler** with **19/19 HP**, **0 XP**, no gear and **0 Food**. Their sheet reads Construction 30 (Burning Passion), Social 20 (Passion), Plants 15, Crafting 0, Melee 10, all others 0. Their five traits are Industrious, Kind, Annoying Voice, Iron-Willed and Jealous. One Painful Scar costs 1 Mood.

On a temperate Naked Brutality start, Brin picks berries in the morning. Base 6 + red 5 + Mind 0 + Plants 1 = **12**, yielding **2 Food and 1 Textile**. In the afternoon Brin cooks both Food. Base 4 + red 4 + Dexterity 1 + Cooking 0 = **9**, yielding **2 Meals**. That covers today's food need and leaves **1 Textile** and an evening period to spend before sleep. Even two Struggles gathering would leave enough Food to cook in the evening.

## Session Advancement

At the end of a play session, name a skill you used or practised and say when. A check or a scene of deliberate training counts, including an attempt that went badly.

1. Bank **3 XP**. Fast Learner adds 1 XP and Slow Learner subtracts 1. Keep unspent XP.
2. Spend 1 XP per point in a used or practised skill through 30. Once per session, practising a Passion gives one free point in it through 30. Too Smart gives two extra points through 30.
3. Only a skill with Passion can advance from 30 to 40. Each point above 30 costs **2 XP**. At 40 the modifier is +4. At session end you may move one Passion to another usable skill for **5 XP**. Keep earned points when moving a Passion, but further growth above 30 requires the mark.
4. Recalculate the modifier for each full ten points. A skill barred by an incapability stays at zero.

**Renn’s first session.** Treating the pilot qualifies Medical. Three session XP plus Fast Learner buys four points, and practising her Medical Passion adds one free point. Medical rises from 10 to 15, still +1. Renn has 0 XP left.

**A specialist’s choice.** Brin has Construction 30 with Passion and saves 6 XP. After using Construction, Brin can spend all 6 to reach 33. Sana’s Shooting 30 has no Passion. She can keep those XP, redirect a Passion she already owns, or spend them on another skill she used.
