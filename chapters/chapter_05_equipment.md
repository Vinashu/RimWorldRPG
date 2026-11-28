# Chapter 5: Equipment & Economy

[Art: chapter_art/ch05_equipment_economy_01.png
Purpose: Chapter opener establishing tools-and-trade tone]

![../art/chapter_art/ch05_equipment_economy_01.png](../art/chapter_art/ch05_equipment_economy_01.png)

Survival on the Rim requires the right tools. A sharp knife, a warm parka, and a pocket full of silver can make the difference between life and death.

[Art: spot/ch05_tools_trade_01.png
Purpose: Visual anchor for tools + trade]

![../art/spot/ch05_tools_trade_01.png](../art/spot/ch05_tools_trade_01.png)

---

## Economy

### Currency and Starting Wealth

**When it applies**
When the campaign begins or when trading.

**How it works**
* The universal currency of the Rim is **Silver**.
* Starting wealth and gear are determined by your Arrival Scenario in [Chapter 2: Character Creation](chapter_02_character_creation.md).

**Edge cases**
* Some scenarios start with gear instead of Silver.

**Example: Starting Wealth**
A Crashlanded group starts with listed gear instead of a pile of Silver, then begins trading as soon as a caravan arrives.

---

### Market Value

**When it applies**
When determining the base value of an item.

**How it works**
Use the formula below.

**Market Value = Material Cost + (Crafting Points × 0.5)**

[Art: diagrams/ch05_market_value_formula_01.png
Purpose: Visualize the market value formula with a simple example]

![../art/diagrams/ch05_market_value_formula_01.png](../art/diagrams/ch05_market_value_formula_01.png)

**Edge cases**
* If an item has no material cost, treat it as **0**.
* Crafting Points (CP) are generated in [Chapter 6: Colony Management](chapter_06_colony.md).

**Example: Market Value**
A weapon costs **60 Steel** and **100 CP**. Market Value = 60 + (100 × 0.5) = **110 Silver**.

---

### Trading Prices

**When it applies**
When buying or selling items with a trader.

**How it works**
1. Start with Market Value.
2. Apply base prices.
3. Apply the Social Bonus.

| Price Type | Base Rate |
| :--- | ---: |
| **Buy** | 140% of Market Value |
| **Sell** | 60% of Market Value |

**Social Bonus**
* Improve prices by **2% per Social Skill Point**, up to **±40%**.

[Art: diagrams/ch05_trading_prices_01.png
Purpose: Show buy/sell base rates and Social bonus cap]

![../art/diagrams/ch05_trading_prices_01.png](../art/diagrams/ch05_trading_prices_01.png)

**Edge cases**
* Use the Social skill rules in [Chapter 3: Skills & Checks](chapter_03_skills_and_checks.md).
* The maximum bonus is reached at **Social 20**.

**Example: Trading**
Viper sells a sculpture with **Market Value 500**. Base sell price is **60% = 300 Silver**. She has **Social 10**, improving prices by **20%**, so she sells at **80% = 400 Silver**.

---

### Common Item Values

| Item | Market Value | Materials | Crafting Points (CP) | Tech |
| :--- | ---: | :--- | ---: | :--- |
| **Meal (Simple)** | 15 | 10 Food | 10 | Neolithic 1 |
| **Meal (Fine)** | 25 | 20 Food | 20 | Medieval 2 |
| **Medicine (Herbal)** | 10 | - | - | Neolithic 2 |
| **Medicine (Industrial)** | 50 | 3 Cloth, 1 Neutroamine | 40 | Industrial 2 |
| **Component** | 30 | 12 Steel | 60 | Industrial 1 |
| **Advanced Component** | 200 | 1 Component, 20 Steel, 10 Plasteel, 3 Gold | 200 | Spacer 1 |

---

## Item Quality

### Crafting Quality Roll

**When it applies**
When an item’s Crafting Points requirement is completed.

**How it works**
1. Roll **Dexterity + Crafting**.
2. Apply the Tier result below.

| Tier | Quality | Effect |
| :--- | :--- | :--- |
| **Tier 1 (11-)** | **Normal** | Standard stats. |
| **Tier 2 (12–16)** | **Good** | **+1 Accuracy/Damage** (Weapons) or **+1 Armor** (Apparel). |
| **Tier 3 (17+)** | **Masterwork** | **+2 Stats**. Value ×1.5. |
| **Critical (Natural 10)** | **Legendary** | **+3 Stats**. Value ×2. Gain Art/Name. |

[Art: diagrams/ch05_item_quality_01.png
Purpose: Map Tier results to item quality and value multipliers]

![../art/diagrams/ch05_item_quality_01.png](../art/diagrams/ch05_item_quality_01.png)

**Edge cases**
* The Crafting check uses the Skill rules in [Chapter 3: Skills & Checks](chapter_03_skills_and_checks.md).
* **Natural 10** refers to the **Story Die** result.

**Example: Item Quality**
Oren finishes a flak vest and rolls **2d10 + Dexterity + Crafting**. He totals **18** (Tier 3), so the vest is **Masterwork** and gains **+2 Armor**.

---

## Weapons

### Weapon Stats

**When it applies**
Whenever you use a weapon in combat.

**How it works**
* **Damage**: Base damage on a **Tier 2** hit.
* **Band**: Optimal **Range Band** (see [Chapter 1: Core Mechanics](chapter_01_core.md)).
* **AP**: Action Point cost to attack (see [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md)).
* **Notes**: Special rules or traits.

**Edge cases**
* Range penalties apply outside a weapon’s optimal band (Chapter 1).
* Attack resolution is in Chapter 4.

**Example: Weapon Line**
A **Revolver** has **Damage 4**, **Band Close**, and **AP 2**. On a Tier 2 hit it deals **4 damage**, and it costs **2 AP** to fire.

---

### Melee Weapons

| Weapon | Damage | AP | Market Value | Materials | CP | Tech | Notes |
| :--- | ---: | ---: | ---: | :--- | ---: | :--- | :--- |
| **Fists** | 2 | 2 | - | - | - | - | Blunt. |
| **Knife** | 3 | 2 | 30 | 15 Steel/Wood | 30 | Neolithic 1 | Sharp. Thrown (Range 5). |
| **Club** | 4 | 2 | 20 | 20 Wood/Stone | 20 | Neolithic 1 | Blunt. +1 Dmg vs Armor. |
| **Spear** | 5 | 2 | 50 | 30 Wood/Steel | 40 | Neolithic 2 | Sharp. Reach (2 sq). |
| **Mace** | 5 | 2 | 80 | 50 Steel | 60 | Medieval 1 | Blunt. +1 Dmg vs Armor. |
| **Longsword** | 6 | 2 | 120 | 80 Steel | 80 | Medieval 3 | Sharp. High lethality. |
| **Monosword** | 8 | 2 | 1500 | - | - | Spacer 4 | Sharp. Ignores 2 Armor. Quest/Trade only. |
| **Zeushammer** | 8 | 2 | 1800 | - | - | Spacer 4 | Blunt. EMP (Stuns mechs). Quest/Trade only. |

---

### Ranged Weapons

| Weapon | Damage | Band | AP | Value | Materials | CP | Tech | Notes |
| :--- | ---: | :--- | ---: | ---: | :--- | ---: | :--- | :--- |
| **Short Bow** | 3 | Close | 2 | 20 | 20 Wood | 20 | Neolithic 1 | Silent. |
| **Great Bow** | 5 | Medium | 3 | 60 | 40 Wood | 40 | Neolithic 3 | High damage. |
| **Revolver** | 4 | Close | 2 | 100 | 30 Steel, 2 Comp | 60 | Industrial 1 | Reliable. |
| **Pump Shotgun** | 6 | Close (Short) | 2 | 150 | 50 Steel, 2 Comp | 80 | Industrial 2 | High damage at Close range. |
| **Bolt-Action** | 6 | Far | 2 | 180 | 60 Steel, 3 Comp | 100 | Industrial 2 | Long range. |
| **Assault Rifle** | 5 | Medium | 2 | 350 | 70 Steel, 5 Comp | 180 | Industrial 4 | Burst (Split Dmg). |
| **Sniper Rifle** | 8 | Far | 3 | 500 | 80 Steel, 8 Comp | 240 | Industrial 5 | Extreme range. |
| **Minigun** | 4 | Medium | 3 | 1200 | 150 Steel, 15 Comp | 400 | Industrial 6 | Area 3x3. Hits all. |
| **Charge Rifle** | 8 | Medium | 2 | 1000 | 50 Plasteel, 10 Comp | 300 | Spacer 2 | Armor Piercing (Ignores 1 Armor). |

---

### Grenades

**When it applies**
When a Colonist throws a grenade.

**How it works**
* Grenades are thrown weapons.
* They always hit the target square, but can scatter on a miss.

**Edge cases**
* Use the Attack rules in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Example: Grenade**
Sana throws a **Frag Grenade** into a cluster of raiders. On impact it deals **6 Damage** to everyone in the **3x3** area.

[Art: spot/ch05_grenade_aoe_01.png
Purpose: Visualize the grenade area-of-effect without gore]

![../art/spot/ch05_grenade_aoe_01.png](../art/spot/ch05_grenade_aoe_01.png)

| Grenade | Damage/Effect | AP | Value | Materials | CP | Tech |
| :--- | :--- | ---: | ---: | :--- | ---: | :--- |
| **Frag Grenade** | 6 Damage, 3x3 Area | 3 | 150 | 20 Steel, 80 Chemfuel | 80 | Industrial 3 |
| **EMP Grenade** | Stun Mechs/Turrets (1 Rd), 3x3 Area | 3 | 200 | 20 Steel, 4 Comp | 100 | Industrial 4 |
| **Molotov** | 3x3 Area on fire | 3 | 80 | 20 Cloth, 50 Chemfuel | 40 | Industrial 1 |

---

## Armor

### Armor Basics

**When it applies**
When a character takes damage.

**How it works**
Use the formula below.

Subtract effective Armor from incoming damage after the tier multiplier and rounding. The minimum is **0 damage**. Apply any remaining reductions, shield absorption and HP loss in [Damage and Armor](chapter_04_combat_and_survival.md#damage-and-armor). Read the armour table's Speed column using [combat movement costs](chapter_04_combat_and_survival.md#body-part-banes-permanent).

**Edge cases**
* Armor values are listed below.
* Damage rules are in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Example: Armor**
A raider takes **10 Damage** and has **Armor 3**. Final damage is **7**.

[Art: spot/ch05_armor_reduction_01.png
Purpose: Show armor reducing incoming damage]

![../art/spot/ch05_armor_reduction_01.png](../art/spot/ch05_armor_reduction_01.png)

---

### Armor Table

| Armor | Rating | Speed | Value | Materials | CP | Tech | Notes |
| :--- | ---: | ---: | ---: | :--- | ---: | :--- | :--- |
| **Tribalwear** | 0 | - | 20 | 30 Leather/Cloth | 20 | Neolithic 1 | Basic. |
| **Cowboy Hat** | 0 | - | 50 | 20 Leather | 30 | Neolithic 2 | **+1 Social**. Heat Insul. |
| **Tuque** | 0 | - | 30 | 20 Cloth/Wool | 20 | Neolithic 1 | Cold Insul. |
| **Parka** | 1 | - | 60 | 60 Leather/Cloth | 40 | Neolithic 2 | Extreme Cold Insul. |
| **Duster** | 1 | - | 60 | 60 Leather/Cloth | 40 | Medieval 1 | Heat Insul. |
| **Flak Vest** | 2 | - | 150 | 40 Cloth, 30 Steel | 80 | Industrial 3 | Chest only. |
| **Flak Jacket** | 2 | - | 150 | 50 Cloth, 20 Steel | 80 | Industrial 3 | Full body. |
| **Shield Belt** | 0 | - | 400 | 50 Steel, 2 Comp | 150 | Spacer 1 | **15 HP Shield**. Recharges. No Shooting. |
| **Marine Armor** | 4 | -1 | 1200 | 100 Plasteel, 5 Comp | 400 | Spacer 3 | Power Armor. |
| **Cataphract** | 5 | -2 | 2500 | 150 Plasteel, 8 Comp | 600 | Spacer 5 | Heavy. Slow. |

---

## Utility Items

### Battlefield Utilities

**When it applies**
When a Colonist uses a special tool in combat.

**How it works**
Use the item’s listed effect.

* **Psychic Shock Lance.** Range Medium, one use, value 500. The target rolls **2d10 + Spirit** against **DC 15**. On 15 or more they resist. Below 15 they are Downed by psychic shock until scene end. Their HP stays at its current value. If damage reduces it to 0, use the usual bleed-out rules. After a failed save, roll a separate d10. On 1, record **Concussion** from the Major Injuries table. The save's tier adds no further effect. [Fixed-DC checks](chapter_03_skills_and_checks.md#checks-with-a-fixed-dc) · [Major Injuries](chapter_04_combat_and_survival.md#major-injuries)
* **Orbital Targeter**: **Range Far**. Calls a beam of destruction (**10d10 Damage** in a 3x3 area). One-use. **Value 1500**.
* **Jump Pack**: **Action Jump**. Spend **1 AP** to move to **any Range Band**. **Value 400**. Refuel with Chemfuel.

**Edge cases**
* Save and combat rules are in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Example: Utility Item**
Oren uses a **Jump Pack** to move from **Far** to **Close** range in one action, then attacks with his pistol.

---

## Items and Drugs

### Medicine

**When it applies**
When treating wounds or performing surgery.

**How it works**
Use the listed healing amount.

* **Herbal Medicine**: Tier 1. Heals **1d4 HP**.
* **Industrial Medicine**: Tier 2. Heals **1d8 HP**.
* **Glitterworld Medicine**: Tier 3. Heals **1d12 HP** and cures one Disease immediately.

**Edge cases**
* Medical checks and surgery risks are in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Example: Medicine**
Ivo uses **Industrial Medicine** and heals **1d8 HP**, rolling a **6**.

---

### Drugs

**When it applies**
When a Colonist consumes combat or mood-altering substances.

**How it works**
Apply the listed effect immediately.

* **Smokeleaf**: **+4 Mood**. **-2 Bane** on all checks. Reduces Pain.
* **Wake-up**: Regain **4 AP** immediately. Risk of Heart Attack.
* **Go-Juice**: **+1 Speed**. Ignore all Pain penalties. **+2 Edge** on Melee.
* **Yayo**: **+8 Mood**. **+1 Edge** on all checks. Highly Addictive.
* **Luciferium**: **+2 to All Stats**. Heals old Scars. **Fatal Withdrawal**: If not taken every 6 days, you die in agony.

**Edge cases**
* Addiction rules are in [Chapter 2: Character Creation](chapter_02_character_creation.md).

**Example: Drugs**
Sana takes **Go-Juice** before a fight. She gains **+2 Edge** on Melee attacks and ignores Pain penalties for the scene.

---

### Bionics and Implants

**When it applies**
When replacing or upgrading body parts.

**How it works**
Apply the listed effect.

* **Prosthetic Limbs**: **Value 200**. Efficiency 100%. Removes "Missing Part" penalties.
* **Bionic Eye**: **Value 1000**. **+2 Edge** on Perception/Shooting. Fixes blindness.
* **Bionic Arm**: **Value 1000**. **+2 Edge** on Manipulation (Crafting/Medical/Melee).
* **Bionic Leg**: **Value 1000**. **+1 Speed** (Grants **1 Free Move Action** per encounter).
* **Painstopper**: **Value 800**. Ignore all Pain/Shock. Cannot be Downed by pain; fight until dead.

**Edge cases**
* Missing part penalties are in [Chapter 4: Survival & Combat](chapter_04_combat_and_survival.md).

**Example: Bionics**
Marla replaces a missing arm with a **Bionic Arm**. She removes the missing arm penalties and gains **+2 Edge** on Crafting checks.

[Art: spot/ch05_bionics_01.png
Purpose: Reinforce prosthetics upgrading colonists]

![../art/spot/ch05_bionics_01.png](../art/spot/ch05_bionics_01.png)
