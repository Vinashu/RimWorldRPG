"""Run from the repository root with Python 3. Writes the balance tables to stdout."""
from collections import Counter
from itertools import product
from math import prod, ceil
from random import Random
from statistics import median

def tier(n):
    return int(n >= 12) + int(n >= 17)

def enumerate_rolls(offset=0, keep=None, shift=0):
    counts = Counter()
    for dice in product(range(1, 11), repeat=3 if keep else 2):
        ordered = sorted(dice)
        kept = ordered[1:] if keep == "high" else ordered[:2] if keep else dice
        result = max(0, min(2, tier(sum(kept) + offset) + shift))
        counts[result, dice[1]] += 1
    return counts

def totals(counts):
    return [sum(v for (t, red), v in counts.items() if t == i) for i in range(3)]

print("# Balance results\n\nReproduce with `python scripts/balance_fixtures.py`. All records below are enumerations or simulations. Human sessions recorded here: 0.\n")
print("| Rule | Struggle | Success | Triumph | Red 1 / 10 |")
print("| --- | ---: | ---: | ---: | --- |")
for title, mod, mode, shift in [("-1",-1,None,0),("+0",0,None,0),("+2 (also mixed Edge)",2,None,0),("+5",5,None,0),("Augmented",0,"high",0),("Impaired",0,"low",0),("Double Edge",0,None,1),("Double Bane",0,None,-1)]:
    c = enumerate_rolls(mod, mode, shift)
    ends = [sum(c[t,r] for t in range(3)) for r in (1,10)]
    print("|",title,"|"," | ".join(map(str, totals(c))),"|",*ends, "|",sep=" ")
assert totals(enumerate_rolls(0)) == [55,35,10]
print("\nOn 11 a Push produces five Successes and one Triumph across six faces. One Success triggers Panic. At Stress 0 or 5, pay to reach 1 or 6. A fixed Panic die of 3 gives 4 or 9 respectively. Check personal threshold at scene end.")
print("\n| Greyhook group | Weak | Decent | Barricaded | All dogs acting → one pair, enemy AP ceiling |")
print("| --- | ---: | ---: | ---: | --- |")
for mods in [[5,0,1],[5,0,1,-1,-1]]:
    dist=[totals(enumerate_rolls(m)) for m in mods]
    weak=prod(x[0]/100 for x in dist)
    best=1-prod(1-x[2]/100 for x in dist)
    print(f"| {len(mods)} | {weak:.2%} | {1-weak-best:.2%} | {best:.2%} | {8*len(mods)} → 8 |")
print("""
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
| --- | --- | --- | --- | --- |""")
for wealth,costs,pcs in [(15,[15],1),(30,[20,5,5],3),(50,[15]*3,3),(100,[60,20,20],3)]:
    assert sum(costs)<=wealth
    acts=min(pcs,len(costs)); print(f"| {wealth} / {' + '.join(map(str,costs))} | {wealth} / {wealth+1} | 1 / {acts} | 1 / {int(pcs>1)} → 0 / 0 | {min(acts,2)} |")
print("""
## Twenty-two-day food and shelter simulation

For each manifest run seeds 0–99 independently through day 15 and seven further days. Each colonist supplies three work periods. Work resolves by period, using stock from earlier periods. On day 15 the colony yields up to one day of ready rations to raiders and the first worker loses two periods to tending a casualty. Protect today's rations first, then cut 10/20/30 Wood and build a 5-CP lean-to costing 10 Wood, then replenish a two-day pantry. Ordinary +0 rolls for every worker. Gathering yields 1/2/4 raw Food, outdoor cooking turns 2 Food into 2/3/4 Meals. One pemmican ration counts as one Meal. Shelter in this measure means one three-person lean-to. A missing ration day is an exposure flag. Model no deaths, trade, hunger penalties, personal Mood, incidental red effects or night threats. Thus these figures measure work capacity under a defined policy, not survival odds. A recovery is an exposed colony that feeds everyone on day 22; a clean finish has no short day and holds a shelter.

| Start (PCs, Meals, Wealth) | Clean finishes | Exposed then fed | Still short on day 22 | Median pantry d15 / d22 | Sheltered by d22 |
| --- | ---: | ---: | ---: | ---: | ---: |""")
def campaign(seed, workers, meals):
    rng=Random(seed)
    food=wood=cp=0
    short=False
    for day in range(1,23):
        if day == 15: meals = max(0, meals-2*workers)
        for period in range(3):
            raw=gain=timber=work=0
            for person in range(workers):
                if day == 15 and person == 0 and period < 2: continue
                result=tier(rng.randint(1,10)+rng.randint(1,10))
                if meals+gain<2*workers and food>=2:
                    food-=2;gain+=(2,3,4)[result]
                elif meals+gain<2*workers and food+raw<2*workers:
                    raw+=(1,2,4)[result]
                elif wood<10 and cp<5:
                    timber+=(10,20,30)[result]
                elif cp+work<5:
                    work+=(2,5,10)[result]
                elif meals+gain<4*workers and food>=2:
                    food-=2;gain+=(2,3,4)[result]
                elif meals+gain<4*workers:
                    raw+=(1,2,4)[result]
            food+=raw;meals+=gain;wood+=timber
            if cp<5<=cp+work: wood-=10
            cp+=work
        deficit=meals<2*workers;short|=deficit;meals=max(0,meals-2*workers)
        if day==15: mid=meals
    return (not short and cp>=5,short and not deficit,deficit,mid,meals,cp>=5)
for name,w,m,wealth in [('Crashlanded',3,30,38),('Naked Brutality',1,0,11),('Rich Explorer',1,0,18),('Lost Tribe',5,100,54)]:
    cols=list(zip(*(campaign(seed,w,m) for seed in range(100))))
    print(f"| {name} ({w}, {m}, {wealth}) | {sum(cols[0])} | {sum(cols[1])} | {sum(cols[2])} | {median(cols[3]):g} / {median(cols[4]):g} | {sum(cols[5])} |")
print("""
**Continuation probes for each arrival.** At the first lean-to each colony has unlocked shelter. Take a subsequent social scene with one open slot: 13 at neutral DC 13 recruits a Specialist at Loyalty 2. Public recognition brings Loyalty to 3. Add the recruit's 5 Wealth: 43 / 16 / 23 / 59 in manifest order before other improvements. For the same known Push at starting Stress 0 and 5, the paid values are 1 and 6. A successful relaxing Social period removes 1 Stress, leaving 0 or 5 if Panic did not change Stress. An Excellent bed resets either value to 0. These fixed snapshots are distinct from the food simulation.

**Advanced fork.** A capped builder uses Construction 30 on the hull. Preserve the completed drive, lab and charts on a launch Struggle. Spend the Ch. 8 replacement Meals and 5 repair CP before the next attempt. If the crew stays, spend the very same builder period on a private room for the recruit and carry the ready ship forward. Record training in a different used skill with room. The opportunity cost is a night's stores, one work period and the promise the colony chose to keep.""")

print("""
## Four continuing settlements, on paper

Each row follows the named arrival through the same 22 days, with ordinary work results and a neutral visitor on day 5. The highest Social spends that morning's job, rolls 13 and offers the visitor the open slot. The new Specialist joins for supper and begins work tomorrow. On day 12 a public thank-you raises Loyalty from 2 to 3. The leading worker Pushes once on day 15 (11 plus a 4), marks 1 Stress, then spends a job relaxing successfully on day 16 and removes it. We hold other Stress triggers neutral and assume bedrolls or prepared ground; these are worked campaign snapshots, not random events.

Book one job per worker per period. Cook each 2 Food into 3 Meals. Hunt for 2 Food when the pantry is short. Earlier-period outputs can fund later work. After rations, cut timber, reserve and complete enough lean-tos for three sleepers each, convert 15 Ore into 75 Steel, and reserve 25 Wood and the Steel for the lab. Building adds 5 CP per period. The lab unlocks at 100 CP, then one researcher per period can earn 50 RP. Spare hands hunt or rest. Bank any research beyond the single named target for the following project. Resource cells show **Meals / raw Food**, and the Lab cell shows completed CP out of 100. Wealth includes the recruit, a finished lab and any purchased level.

| Arrival | Day | Pantry | Lean-tos / lab CP | Target (banked RP) | Lead Stress / recruit Loyalty | Wealth |
| --- | ---: | --- | --- | --- | --- | ---: |""")
def settlement(name, pcs, meals, wealth, target, cost, points):
    food = wood = ore = roofs = lab = rp = loyalty = stress = 0
    reserved = unlocked = False
    for day in range(1,23):
        crew = pcs + int(day > 5)
        mouths = pcs + int(day >= 5)
        for period in range(3):
            gains = Counter()
            for worker in range(crew):
                if day == 5 and period == 0 and worker == 0:
                    loyalty = 2
                    continue
                if day == 12 and period == 0 and worker == 0:
                    loyalty = 3
                    continue
                if day == 16 and period == 0 and worker == 0:
                    stress = 0
                    continue
                if day == 15 and period == 0 and worker == 0:
                    stress += 1
                ready = meals + gains["meals"]
                if ready < 2*mouths and food >= 2:
                    food -= 2
                    gains["meals"] += 3
                elif ready < 2*mouths and food + gains["food"] < 2*ceil((2*mouths-ready)/3):
                    gains["food"] += 2
                elif roofs + gains["roof"] < ceil(mouths/3) and wood >= 10:
                    wood -= 10
                    gains["roof"] += 1
                elif roofs + gains["roof"] < ceil(mouths/3) and wood+gains["wood"] < 10:
                    gains["wood"] += 20
                elif not reserved and wood < 25 and wood+gains["wood"] < 25:
                    gains["wood"] += 20
                elif not reserved and ore+gains["ore"] < 15:
                    gains["ore"] += 2
                elif not reserved and wood >= 25 and ore >= 15:
                    wood -= 25
                    ore -= 15
                    reserved = True
                    gains["cp"] += 5
                elif reserved and lab + gains["cp"] < 100:
                    gains["cp"] += 5
                elif lab >= 100 and not gains["rp"]:
                    gains["rp"] = 50
                elif ready < 4*mouths and food >= 2:
                    food -= 2
                    gains["meals"] += 3
                elif ready < 4*mouths:
                    gains["food"] += 2
            meals+=gains["meals"]; food+=gains["food"]; wood+=gains["wood"]; ore+=gains["ore"]
            roofs+=gains["roof"]; lab+=gains["cp"]; rp+=gains["rp"]
            if rp >= cost and not unlocked:
                unlocked = True
                rp -= cost
        meals -= 2*mouths
        assert meals >= 0, (name,day,meals)
        if day in (1,15,22):
            assets = wealth + (5 if loyalty else 0) + (8 if lab == 100 else 0) + (points if unlocked else 0)
            status = "bought" if unlocked else "working toward"
            print(f"| {name} | {day} | {meals} / {food} | {roofs} / {lab} | {status} {target} ({rp}) | {stress} / {loyalty or '—'} | {assets} |")
for fixture in [('Crashlanded',3,30,38,'Industrial 3',1800,4),
                ('Naked Brutality',1,0,11,'Neolithic 2',200,1),
                ('Rich Explorer',1,0,18,'Spacer 2',2000,8),
                ('Lost Tribe',5,100,54,'Medieval 1',300,2)]:
    settlement(*fixture)
