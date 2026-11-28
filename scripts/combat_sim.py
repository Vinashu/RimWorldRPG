"""Seeded tactical model. Run --check for the release gates or --trials N to explore."""
import argparse
from itertools import product
from math import ceil
from dataclasses import dataclass
import json
from pathlib import Path
from random import Random

ROOT = Path(__file__).resolve().parents[1]
SEED = 20261128
BANDS = ["melee", "close", "medium", "far"]


def load(name):
    return json.loads((ROOT / "data" / (name + ".json")).read_text(encoding="utf-8"))


def index(groups):
    return {row["id"]: row for group in groups.values() for row in group}


BEST = index(load("bestiary"))
WEAPONS = index(load("weapons"))
ARMOUR = index(load("armor"))
TURRET = next(row for row in load("buildings")["defenses"] if row["id"] == "mini_turret")
# Controlled threat budgets. Three colonists alone normally contribute 30 Wealth.
BASELINE = {15: ["lancer"], 30: ["scyther", "megascarab", "megascarab"],
          41: ["pirate_gunner"] * 4, 50: ["scyther", "scyther", "warg"],
          100: ["centipede", "scyther", "scyther"]}


# Entry pressure for the first 30 days. The examples are legal compositions, not a mandate to spend every point.
FORCES = {15: ["lancer"], 30: ["scyther"], 41: ["pirate_gunner"] * 3,
          50: ["scyther", "warg", "megascarab"], 100: ["centipede", "lancer"]}
DEFENSE = {15: (0, False), 30: (0, False), 41: (2, False), 50: (5, True), 100: (5, True)}


def budget(wealth, day=1):
    return min(int(wealth), max(15, int(wealth * .75))) if day <= 30 else int(wealth)


@dataclass
class Figure:
    name: str
    hp: int
    armour: int
    pos: int
    weapon: dict
    mod: int
    pc: bool = False
    frenzy: bool = False
    merciless: bool = False
    cover: int = 0
    stress: int = 0
    threshold: int = 6
    next_source: int = 0
    stunned: bool = False
    down: bool = False
    dead: bool = False
    deadline: int = 0
    bleeding: bool = False
    hindered: bool = False
    pursues_wounded: bool = False
    heart_damage: bool = False
    concussion: bool = False
    permanent_mind_bane: bool = False
    maximum: int = 0

    def __post_init__(self):
        self.maximum = self.hp


def enemy(name):
    row = BEST[name]
    weapon = row.get("attack") or WEAPONS[row["weapons"][-1]]
    return Figure(name, row["hp"], row["armor"], row["startPosition"], weapon,
                  row["attackMod"], frenzy=row["frenzy"], merciless=row["merciless"])


def colonists(size, greyhook):
    # Campaign comparisons issue the Crashlanded rifle, revolver and flak vest.
    # A fourth campaign PC brings a personal revolver. Greyhook uses its printed kit. Ivo cannot attack.
    kits = [("Marla", 19, "knife" if greyhook else "revolver", 2),
            ("Ivo", 15, "fists", 0), ("Sana", 17, "bolt_action", 5),
            ("Oren", 13, "knife" if greyhook else "revolver", -1 if greyhook else 0), ("Tess", 13, "fists", -1)]
    group = [Figure(n, hp, 0, 0, WEAPONS[w], m, pc=True) for n, hp, w, m in kits[:size]]
    group[0].armour = 1 + (0 if greyhook else ARMOUR["flak_vest"]["rating"])
    if size >= 2:
        group[1].threshold = 8
    if size == 5:
        group[4].threshold = 5
    return group


def roll(rng, mod, sources=0, aim=False, aid=0, push=False):
    base, red = rng.randint(1, 10), rng.randint(1, 10)
    total = base + red
    if aim:
        extra = rng.randint(1, 10)
        total += extra - min(base, red, extra)
        sources = 0
    total += mod + aid + (sources * 2 if abs(sources) == 1 else 0)
    pushed = rng.randint(1, 6) if push and total < 12 else 0
    total += pushed
    tier = 1 + (total >= 12) + (total >= 17) + (sources >= 2) - (sources <= -2)
    return max(1, min(3, tier)), red, pushed


def mark_down(f, clock):
    if not f.down:
        f.down = True
        vigor = (f.maximum - 15) // 2
        f.deadline = clock + (30 if f.heart_damage else 60) * max(1, vigor)


def move_toward(actor, destination, ap, engaged=False):
    """Use a safe Disengage when leaving an opponent, then Rush or Move."""
    while actor.pos != destination and ap > 0:
        distance = abs(actor.pos - destination)
        steps = 1 if engaged or distance == 1 else 2
        cost = steps + int(actor.hindered)
        if cost > ap and steps == 2:
            steps, cost = 1, 1 + int(actor.hindered)
        if cost > ap:
            break
        ap -= cost
        actor.pos += steps if actor.pos < destination else -steps
        actor.cover = 0
        engaged = False
    return ap


def activate(actor, targets, allies, rng, state, policy, clock):
    if actor.down or actor.dead:
        return
    if actor.stunned:
        actor.stunned = False
        return
    ap = 4
    if actor.name == "Ivo":
        patient = next((a for a in allies if a.down and a.deadline and not a.dead), None)
        if patient:
            remaining = move_toward(actor, patient.pos, ap, any(t.pos==actor.pos and not t.down for t in targets))
            if actor.pos == patient.pos and remaining >= 2:
                tier, red, _ = roll(rng, 2 if actor.concussion else 5, actor.next_source - int(actor.permanent_mind_bane))
                actor.next_source = (red == 1) - (red == 10)
                patient.deadline = 0
                patient.bleeding = False
                patient.hp += int(tier == 3)
                actor.stress += int(tier == 1)
                state["tends"] += 1
                return
        actor.cover = 1
        helper = next((a for a in allies if not a.down and a.name == "Sana"), None)
        if helper:
            helper.next_source += 1
        return
    living = [t for t in targets if not t.down]
    casualties = [t for t in targets if t.down and not t.dead and t.pos == actor.pos]
    if actor.merciless and casualties:
        casualties[0].dead = True
        return
    if not living:
        return
    # Break distance ties randomly. PCs focus the most injured nearby foe.
    rng.shuffle(living)
    target = min(living, key=lambda t: (abs(t.pos-actor.pos), t.hp if actor.pc else (t.hp/t.maximum if actor.pursues_wounded else 0)))
    weapon = actor.weapon
    band = BANDS.index(weapon.get("band", "melee"))
    distance = abs(target.pos - actor.pos)
    if not band:
        ap = move_toward(actor, target.pos, ap)
        distance = abs(target.pos - actor.pos)
        if distance:
            return
    cost = weapon["ap"]
    if actor.pc and policy != "reckless" and band and not actor.cover and ap > cost:
        actor.cover = 1
        ap -= 1
    attacks = 1 + int(actor.frenzy)
    for strike in range(attacks):
        if ap < cost or target.down:
            break
        aim = actor.pc and ap > cost and (policy == "reckless" or not actor.cover)
        ap -= cost + int(aim)
        sources = actor.next_source - int(strike > 0)
        if band:
            sources -= int(min(distance, 3) != band)
            if distance:
                sources -= target.cover
        tier, red, pushed = roll(rng, actor.mod, sources, aim, push=actor.pc and actor.stress < actor.threshold)
        actor.next_source = (red == 1) - (red == 10)
        if pushed:
            actor.stress += 1
            if pushed == 1:
                severity = rng.randint(1, 10) + actor.stress - actor.threshold
                state["panic"] += 1
                if severity > 3:
                    actor.stress = 0
                    actor.stunned = True
        if target.pc and state["dp"] and tier >= 2:
            state["dp"] -= 1
            tier -= 1
        amount = max(0, weapon["damage"] * tier // 2 - target.armour)
        target.hp = max(0, target.hp - amount)
        if tier == 3:
            target.cover = max(0, target.cover - 1)
            if amount:
                injury = rng.randint(1, 10)
                target.bleeding |= injury <= 3
                target.stunned |= injury == 4
                target.hindered |= injury == 5
                target.heart_damage |= injury == 8
                target.concussion |= injury == 6
                if injury == 10 and rng.randint(1, 4) == 4:
                    target.concussion = target.permanent_mind_bane = True
        if target.hp == 0:
            mark_down(target, clock)


def battle(rng, names, size, dp=0, turret=False, policy="cautious", greyhook=None):
    pcs = colonists(size, greyhook)
    opposition = [enemy(n) for n in names]
    if not greyhook and names and all(n == "pirate_gunner" for n in names):
        opposition[0].weapon = WEAPONS["revolver"]
        opposition[0].pos = 1
        for marksman in opposition[1:]:
            marksman.pos = 3
    if greyhook:
        for e in opposition:
            e.pursues_wounded = greyhook == "dogs" or size==3 or e.name == "tribal_warrior"
    if greyhook == "raiders":
        for e in opposition:
            if e.name == "pirate_gunner":
                e.weapon = WEAPONS["revolver"]
            else:
                e.weapon = WEAPONS["ikwa"]
            e.pos = 1
    state = dict(dp=dp, tends=0, panic=0)
    pc_first = False if greyhook else rng.randint(1, 10) >= 6
    cap = 2 if greyhook == "dogs" else size
    active = opposition[:cap]
    reserve = opposition[cap:]
    samples = []
    cleared = None
    for round_no in range(1, 16):
        # One tactical round is much shorter than the minimum one-hour deadline.
        clock = round_no / 10
        slots = min(cap, sum(not p.down for p in pcs))
        places = max(0, slots - sum(not e.down for e in active))
        if greyhook == "dogs" and any(not e.down for e in active):
            places = 0  # the whole active pair must clear before the next pair enters
        active += reserve[:places]
        del reserve[:places]
        for f in pcs + active:
            if f.deadline and clock >= f.deadline:
                f.dead = True
        living_pcs = [p for p in pcs if not p.down]
        living_enemies = [e for e in active if not e.down]
        if living_pcs and living_enemies and cleared is None:
            turns = [(living_pcs, active, pcs), (living_enemies, pcs, active)]
            if not pc_first:
                turns.reverse()
            for i in range(max(len(living_pcs), len(living_enemies))):
                for order, targets, allies in turns:
                    if i >= len(order):
                        continue
                    f = order[i]
                    activate(f, targets, allies, rng, state, policy, clock)
                    if f.bleeding and not f.down:
                        f.hp = max(0, f.hp - 1)
                        if not f.hp:
                            mark_down(f, clock)
                    if f.pc and turret and i == len(living_pcs)-1:
                        eligible = [e for e in active if not e.down and e.pos in (1,2)]
                        if eligible:
                            target = min(eligible, key=lambda e:e.pos)
                            tier, _, _ = roll(rng, TURRET["attackMod"], -target.cover)
                            target.hp = max(0, target.hp - max(0,TURRET["damage"]*tier//2-target.armour))
                            if target.hp == 0:
                                mark_down(target,clock)
            if not any(not e.down for e in active) and not reserve:
                cleared = round_no
            if greyhook == "dogs" and sum(e.down for e in opposition) >= len(opposition)//2:
                cleared = round_no
            if greyhook == "raiders" and opposition[0].down:
                cleared = round_no
        samples.append((any(p.down for p in pcs), all(p.down for p in pcs), any(p.dead for p in pcs)))
        if round_no >= 5 and (cleared or all(p.down for p in pcs)):
            break
    return samples[:5], cleared


def measure(names, size, trials, **kwargs):
    rng = Random(SEED)
    totals = [[0,0,0] for _ in range(5)]
    clear_rounds = []
    for _ in range(trials):
        history, cleared = battle(rng,names,size,**kwargs)
        for row, result in zip(totals,history):
            for i, value in enumerate(result):
                row[i] += value
        if cleared:
            clear_rounds.append(cleared)
    return [[round(v/trials,4) for v in row] for row in totals], (
        round(sum(clear_rounds)/len(clear_rounds),2) if clear_rounds else None)


def single_shots(check):
    rng = Random(SEED)
    print("Single shots: HP 13/17/21, ordinary dice, no armour. Percentages open/light/heavy.")
    for name in ("lancer","scyther","megaspider","elite_mercenary","pirate_gunner","warg","feral_dog","thrumbo"):
        f = enemy(name)
        for hp in (13,17,21):
            chances = []
            for cover in (0,1,2):
                mod = f.mod - (2 if cover == 1 else 0)
                def damage(total):
                    tier = max(1, 1 + (total >= 12) + (total >= 17) - (cover == 2))
                    return f.weapon["damage"] * tier // 2
                count = sum(damage(a+b+mod)>=hp for a,b in product(range(1,11), repeat=2))
                chances.append(count)
                if check:
                    sample = sum(damage(rng.randint(1,10)+rng.randint(1,10)+mod)>=hp for _ in range(100000))
                    assert abs(sample/1000-count)<1
            if check:
                if name=="lancer": assert chances == ([36,21,0] if hp<=17 else [0,0,0])
                if name == "thrumbo": assert chances == ([55,36,0] if hp == 13 else [0,0,0])
                if name not in ("lancer","thrumbo"): assert max(chances)==0
            print(name, hp, chances)
    dice = range(1,11)
    for n, expected in [(2,6),(3,7.26)]:
        hits = [3*(1+(sum(sorted(d)[-2:])+3>=12)+(sum(sorted(d)[-2:])+3>=17)) for d in product(dice,repeat=n)]
        assert sum(hits)/len(hits)==expected
    lancer = enemy("lancer")
    without = sum(lancer.weapon["damage"] * (1+(a+b+lancer.mod>=12)+(a+b+lancer.mod>=17))//2 >= 17
                  for a,b in product(dice,repeat=2))
    with_pool = sum(lancer.weapon["damage"] * max(1,(a+b+lancer.mod>=12)+(a+b+lancer.mod>=17))//2 >= 17
                    for a,b in product(dice,repeat=2))
    assert (without,with_pool) == (36,0)
    print("Lancer against 17 HP, open, no DP / one DP spent on a Triumph:",without,with_pool,"percent")
    spider = enemy("megaspider")
    means = [sum(spider.weapon["damage"]*(1+(a+b+m>=12)+(a+b+m>=17))//2
                 for a,b in product(dice,repeat=2))/100 for m in (spider.mod,spider.mod-2)]
    assert sum(means)<25
    print("Damage 6, +3: ordinary 6.00; Aim 7.26. Megaspider with Frenzy:",sum(means))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trials", type=int, default=10000)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--policy", choices=["cautious","reckless"],default="cautious")
    parser.add_argument("--baseline", action="store_true")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--raid", nargs="+", choices=list(BEST))
    parser.add_argument("--pcs", type=int, choices=(1,2,3,4,5), default=3)
    parser.add_argument("--dp", type=int, default=0)
    args = parser.parse_args()
    if args.raid:
        print(json.dumps(measure(args.raid,args.pcs,args.trials,dp=args.dp)[0][2]))
        return
    if not args.json:
        single_shots(args.check)
    records = {}
    failures = []
    for wealth, force in (BASELINE if args.baseline else FORCES).items():
        for size in (3,4):
            dp, turret = DEFENSE[wealth]
            if not args.baseline: assert sum(BEST[n]["raidPoints"] for n in force) <= budget(wealth)
            result, rounds = measure(force,size,args.trials,dp=dp,turret=turret,policy=args.policy)
            records[f"{wealth}/{size}"] = {"rounds":result,"meanClear":rounds}
            if not args.json: print(wealth,size,result,rounds,flush=True)
            down, wipe, death = result[2]
            if wealth<=50 and not .30<=down<=.80 or wipe > (.05 if wealth<=41 else .15 if wealth==50 else .25):
                failures.append((wealth,size,down,wipe))
            if all(not BEST[n]["merciless"] for n in force) and death:
                failures.append(("death", wealth,size))
    if args.check:
        for size in (3,5):
            for scenario,force in [("dogs", ["feral_dog"]*(2*size)),
                                   ("raiders", ["tribal_warrior"]+["pirate_gunner"]*(size-2))]:
                result,rounds=measure(force,size,args.trials,greyhook=scenario)
                print("Greyhook contested ruin",size,scenario,result,rounds,flush=True)
                down,wipe,_=result[2]
                if not .20<=down<=.80 or wipe>.10: failures.append((scenario,size,down,wipe))
    if args.json:
        print(json.dumps(records))
    if args.check:
        three = FORCES[41]
        bare = measure(three,3,args.trials)[0][2][0]
        fortified = measure(three,3,args.trials,dp=2)[0][2][0]
        gun = measure(three,3,args.trials,dp=2,turret=True)[0][2][0]
        print("W41 round three, bare / two DP / two DP and powered turret:",bare,fortified,gun)
        if not gun < fortified < bare: failures.append(("defenses",bare,fortified,gun))
    if args.check and failures:
        raise SystemExit("Combat gates outside target: "+str(failures))


if __name__ == "__main__":
    main()
