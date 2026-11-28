"""Seeded tactical model. Run --check for the release gates or --trials N to explore."""
import argparse
from itertools import product
from math import ceil
from dataclasses import dataclass
import json
from pathlib import Path
from random import Random
from collections import Counter

CAUSES = Counter()  # diagnostic tally of how fights end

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
          50: ["tribal_warrior"] * 7, 100: ["centipede", "lancer"]}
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
    predator: bool = False
    carries_off: bool = False
    carrying: object = None
    captured: bool = False
    escaped: bool = False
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
                  row["attackMod"], frenzy=row["frenzy"], predator=row["predator"],
                  carries_off=row["carriesOff"])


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


MECHS = {r["id"] for r in load("bestiary")["mechanoids"]}
HUMANS = {r["id"] for r in load("bestiary")["humans"]}
INSECTS = {r["id"] for r in load("bestiary")["insects"]}
CONSOLE = 3  # mechanoid signal console: at the drop site, Far from the colony
RETREAT = -1  # the colonists' named safe exit, one band behind the colony line
EXIT = 4  # One band beyond Far: a carrier who reaches it leaves the map with the casualty.


def mark_down(f, clock):
    # Clock and deadlines are in hours: max(1, Vigor) hours, halved for heart damage.
    if not f.down:
        f.down = True
        vigor = (f.maximum - 15) // 2
        f.deadline = clock + (0.5 if f.heart_damage else 1.0) * max(1, vigor)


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


def hit_damage(damage, tier, armour):
    """ch4 Damage and Armor: tier multiplier (x1/2, x1, x1.5, rounded down), minus armour.
    Armour cannot stop a clean hit: a Success deals at least 1 and a Triumph at least 2."""
    amount = max(0, damage * tier // 2 - armour)
    return max(amount, (0, 0, 1, 2)[tier]) if damage else 0


def shut_down(state, tier, clock):
    """Console check (Mind + Intellectual). Success or Triumph: the mechanoids stop now.
    Struggle: they stop at the end of the next round. Either way the operator's job is done."""
    if tier >= 2:
        state["console_off"] = True
    else:
        state["console_at"] = round(clock + 0.2, 1)
    state["console_started"] = True


def activate(actor, targets, allies, rng, state, policy, clock):
    if actor.down or actor.dead:
        return
    if actor.stunned:
        actor.stunned = False
        return
    ap = 4
    if actor.pc and state.get("retreat"):
        # Retreat (ch4 Turns and Rounds, ch8 Threat Points): carry a casualty out or leave.
        engaged = any(t.pos == actor.pos and not t.down and not t.captured for t in targets)
        load = next((a for a in allies if a.down and not a.dead and not a.captured and not a.escaped
                     and a.pos == actor.pos), None)
        if load is None:
            far = [a for a in allies if a.down and not a.dead and not a.captured and not a.escaped]
            if far:
                ap = move_toward(actor, far[0].pos, ap, engaged)
                engaged = any(t.pos == actor.pos and not t.down and not t.captured for t in targets)
                load = far[0] if actor.pos == far[0].pos else None
        while ap >= (2 if load else 1) + int(engaged) and actor.pos > RETREAT:
            ap -= (2 if load else 1) + int(engaged)
            engaged = False
            actor.pos -= 1
            if load:
                load.pos = actor.pos
        if actor.pos <= RETREAT:
            actor.escaped = True
            if load:
                load.escaped = True
                load.deadline = 0  # stabilised once out of reach
        return
    if actor.name == "Ivo":
        patient = next((a for a in allies if a.down and a.deadline and not a.dead and not a.captured
                        and not a.escaped), None)
        if state.get("greyhook") == "raiders" and not state.get("price_paid") and \
                any(a.down for a in allies) and not (patient and patient.deadline - clock <= .3):
            # Greyhook exit: pay four Meals and the raiders leave. Used once a colonist is Downed.
            state["price_paid"] = True
            return
        if state.get("greyhook") == "dogs" and not state.get("pack_diverted") and \
                any(a.down for a in allies) and not (patient and patient.deadline - clock <= .3):
            # Greyhook exit: two separate 2-AP jobs, open the stock gate and ring the far bell.
            # The colonists use it once the first of them is Downed. The whole pack leaves.
            state["pack_diverted"] = True
            return
        console_on = state.get("console") and not state.get("console_off") and not state.get("console_started")
        urgent = patient is not None and patient.deadline - clock <= .3
        if console_on and not urgent:
            # The signal console sits at position 3 beside the mechanoid drop (ch7 Encounter roster).
            # One Intellectual action at the console, 2 AP, shuts every linked mechanoid down.
            remaining = move_toward(actor, CONSOLE, ap, any(t.pos==actor.pos and not t.down for t in targets))
            if actor.pos == CONSOLE and remaining >= 2:
                tier, red, _ = roll(rng, 2, actor.next_source)
                actor.next_source = (red == 1) - (red == 10)
                shut_down(state, tier, clock)
            return
        if patient:
            remaining = move_toward(actor, patient.pos, ap, any(t.pos==actor.pos and not t.down for t in targets))
            if actor.pos == patient.pos and remaining >= 2:
                tier, red, _ = roll(rng, 2 if actor.concussion else 5, actor.next_source - int(actor.permanent_mind_bane))
                actor.next_source = (red == 1) - (red == 10)
                patient.deadline = 0
                patient.bleeding = False
                actor.stress += int(tier == 1)
                state["tends"] += 1
            return
        actor.cover = 1
        helper = next((a for a in allies if not a.down and a.name == "Sana"), None)
        if helper:
            helper.next_source += 1
        return
    if actor.pc and actor.name != "Marla" and state.get("console") and not state.get("console_off") \
            and not state.get("console_started"):
        # Marla is Incapable of Intellectual work. If Ivo is Downed or busy tending, the next capable
        # colonist takes over the console run.
        ivo = next((a for a in allies if a.name == "Ivo"), None)
        ivo_busy = ivo is None or ivo.down or ivo.escaped
        runner = next((a for a in allies if not a.down and a.name not in ("Marla", "Ivo")), None)
        if ivo_busy and actor is runner:
            remaining = move_toward(actor, CONSOLE, ap, any(t.pos==actor.pos and not t.down for t in targets))
            if actor.pos == CONSOLE and remaining >= 2:
                tier, red, _ = roll(rng, 0, actor.next_source)  # Sana: Mind 0, Intellectual 0
                actor.next_source = (red == 1) - (red == 10)
                shut_down(state, tier, clock)
            return
    if actor.pc:
        # Anyone capable of Medical can Field Tend at 0 skill (ch4). When Ivo cannot reach a casualty,
        # the nearest standing colonist stabilises them; every tier stabilises.
        medic = next((a for a in allies if a.name == "Ivo" and not a.down), None)
        patient = next((a for a in allies if a.down and a.deadline and not a.dead and not a.captured), None)
        standing = [a for a in allies if not a.down]
        if patient and (medic is None or patient.deadline - clock <= .3) and \
                actor is min(standing, key=lambda a: abs(a.pos - patient.pos)):
            remaining = move_toward(actor, patient.pos, ap, any(t.pos==actor.pos and not t.down for t in targets))
            if actor.pos == patient.pos and remaining >= 2:
                tier, red, _ = roll(rng, 0, actor.next_source)
                actor.next_source = (red == 1) - (red == 10)
                patient.deadline = 0
                patient.bleeding = False
                actor.stress += int(tier == 1)
                state["tends"] += 1
            return
    living = [t for t in targets if not t.down and not t.captured and not t.escaped]
    casualties = [t for t in targets if t.down and not t.dead and not t.captured and not t.escaped
                  and t.pos == actor.pos]
    # Most enemies ignore a Downed colonist (ch4 Who attacks the Downed). Predators keep attacking their
    # prey; as for any 0-HP patient, only a damaging Triumph kills.
    if actor.predator and casualties:
        # A predator keeps attacking its Downed prey. Only a damaging Triumph kills a casualty at 0 HP.
        prey = casualties[0]
        while ap >= actor.weapon["ap"]:
            ap -= actor.weapon["ap"]
            tier, red, _ = roll(rng, actor.mod, actor.next_source)
            actor.next_source = (red == 1) - (red == 10)
            if tier == 3 and hit_damage(actor.weapon["damage"], tier, prey.armour) > 0:
                prey.dead = True
                break
            if not actor.frenzy:
                break
        return
    if actor.carrying is not None:
        # Carry: 2 AP per band toward the exit. Being Downed drops the casualty (handled in mark_down use below).
        while ap >= 2 and actor.pos < EXIT:
            ap -= 2
            actor.pos += 1
            actor.carrying.pos = actor.pos
        if actor.pos >= EXIT:
            actor.carrying.captured = True
            actor.carrying.deadline = 0
            actor.captured = True  # the raider leaves the fight with the captive
        return
    engaged = any(t.pos == actor.pos and not t.down for t in targets)
    if actor.carries_off and casualties and not engaged and ap >= 2 and \
            not any(not t.down and not t.escaped for t in targets):
        # Human raiders kidnap a Downed colonist once no colonist still stands in the fight.
        actor.carrying = casualties[0]
        actor.carrying.deadline = 0  # captors stabilise their captive
        ap -= 2
        actor.pos += 1
        actor.carrying.pos = actor.pos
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
        amount = hit_damage(weapon["damage"], tier, target.armour)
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
            if target.carrying is not None:
                target.carrying = None  # a Downed carrier drops the casualty where they fall


def withdraw(opposition, state):
    """Apply the ch7 Encounter roster exits. A figure that leaves is marked captured (off the map)."""
    leader_down = opposition and opposition[0].name in HUMANS and opposition[0].down
    for e in opposition:
        if e.down or e.captured:
            continue
        if state.get("console_off") and e.name in MECHS:
            e.captured = True  # deactivated
        elif e.name in ("warg", "wolf") and e.hp * 2 < e.maximum and e.carrying is None:
            e.captured = True  # below half HP: leaves
        elif leader_down and e.name in HUMANS and e.carrying is None:
            e.captured = True  # disengage once the leader is Downed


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
    state = dict(dp=dp, tends=0, panic=0, greyhook=greyhook,
                 console=not greyhook and any(BEST[n]["id"] in MECHS for n in names))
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
        reserve[:] = [e for e in reserve if not e.captured]  # reserves leave with their raid
        places = max(0, slots - sum(not e.down and not e.captured for e in active))
        if greyhook == "dogs" and any(not e.down for e in active):
            places = 0  # the whole active pair must clear before the next pair enters
        active += reserve[:places]
        del reserve[:places]
        if state.get("console_at") is not None and clock >= state["console_at"] and cleared is None:
            state["console_off"] = True
            withdraw(opposition, state)
            if not any(not e.down and not e.captured for e in active) and not reserve:
                cleared = round_no
        for f in pcs + active:
            if f.deadline and clock >= f.deadline:
                f.dead = True
        living_pcs = [p for p in pcs if not p.down and not p.escaped]
        on_field_down = sum(p.down and not p.escaped and not p.captured and not p.dead for p in pcs)
        if policy == "cautious" and living_pcs and on_field_down >= len(living_pcs):
            state["retreat"] = True
        living_enemies = [e for e in active if not e.down and not e.captured]
        if living_pcs and living_enemies and cleared is None:
            # In a campaign raid the Storyteller picks the enemy order; model it as random each round.
            # Greyhook scripts its finales, so keep the printed order there.
            if not greyhook:
                rng.shuffle(living_enemies)
            turns = [(living_pcs, active, pcs), (living_enemies, pcs, active)]
            if not pc_first:
                turns.reverse()
            for i in range(max(len(living_pcs), len(living_enemies))):
                for order, targets, allies in turns:
                    if i >= len(order):
                        continue
                    f = order[i]
                    activate(f, targets, allies, rng, state, policy, clock)
                    if not greyhook:
                        withdraw(opposition, state)
                    if f.bleeding and not f.down:
                        f.hp = max(0, f.hp - 1)
                        if not f.hp:
                            mark_down(f, clock)
                    if f.pc and turret and i == len(living_pcs)-1:
                        eligible = [e for e in active if not e.down and e.pos in (1,2)]
                        if eligible:
                            target = min(eligible, key=lambda e:e.pos)
                            tier, _, _ = roll(rng, TURRET["attackMod"], -target.cover)
                            target.hp = max(0, target.hp - hit_damage(TURRET["damage"], tier, target.armour))
                            if target.hp == 0:
                                mark_down(target,clock)
            if greyhook == "dogs" and (sum(e.down for e in opposition) >= len(opposition)//2
                                       or state.get("pack_diverted")):
                cleared = round_no
            if greyhook == "raiders" and (opposition[0].down or state.get("price_paid")):
                cleared = round_no
        if cleared is None and not any(not e.down and not e.captured for e in active + reserve):
            cleared = round_no  # every opponent is Downed or has left, reserves included
        samples.append((any(p.down for p in pcs), all(p.down for p in pcs), any(p.dead for p in pcs)))
        if cleared or all(p.down or p.escaped for p in pcs):
            break
    # Aftermath (ch4 Death and Downed, ch7 Encounter roster).
    # Human raiders who still stand carry off one remaining casualty each, then leave.
    # Mechanoids and predators hold the site; other animals withdraw once nobody contests them.
    # A colonist still on the field, or one who escaped and can return once the site is clear,
    # stabilises every remaining casualty (out of combat a rescuer tends in about one round).
    # Otherwise predators finish their prey and every unstabilised casualty dies at the deadline.
    hostile = [e for e in active + reserve if not e.down and not e.captured]
    for e in hostile:
        prey = next((p for p in pcs if p.down and not p.dead and not p.captured and not p.escaped), None)
        if prey and e.carries_off and e.carrying is None and all(p.down or p.escaped for p in pcs):
            prey.captured = True
            prey.deadline = 0
    holders = [e for e in hostile if e.name in MECHS or e.name in INSECTS or e.predator]
    on_field = any(not p.down and not p.escaped for p in pcs)
    if on_field or (not holders and any(p.escaped for p in pcs)):
        for p in pcs:
            if p.down and not p.dead and not p.captured:
                p.deadline = 0
    else:
        for e in holders:
            prey = next((p for p in pcs if p.down and not p.dead and not p.captured and not p.escaped), None)
            if prey and e.predator:
                prey.dead = True
        for p in pcs:
            if p.down and p.deadline and not p.captured and not p.escaped:
                p.dead = True
    # Final outcome: a colonist died, a colonist was carried off, the colony lost the field
    # (retreated or every colonist was Downed before the threat was cleared).
    final = (any(p.dead for p in pcs), any(p.captured for p in pcs),
             bool(state.get("retreat")) or not cleared)
    CAUSES[("retreat" if state.get("retreat") else "wipe" if all(p.down for p in pcs) else "standing") + ("/cleared" if cleared else "/unresolved")
           + ("/death" if final[0] else "")] += 1
    while len(samples) < 5:
        samples.append(samples[-1])  # a finished fight keeps its last state
    return samples[:5], cleared, final


def measure(names, size, trials, **kwargs):
    rng = Random(SEED)
    totals = [[0,0,0] for _ in range(5)]
    clear_rounds = []
    finals = [0, 0, 0]
    for _ in range(trials):
        history, cleared, final = battle(rng,names,size,**kwargs)
        for row, result in zip(totals,history):
            for i, value in enumerate(result):
                row[i] += value
        for i, value in enumerate(final):
            finals[i] += value
        if cleared:
            clear_rounds.append(cleared)
    MEASURED.append([round(v/trials,4) for v in finals])
    return [[round(v/trials,4) for v in row] for row in totals], (
        round(sum(clear_rounds)/len(clear_rounds),2) if clear_rounds else None)


MEASURED = []  # final (death, captured, lost) rates of each measure() call, in call order


def final_rates():
    return MEASURED[-1][:2]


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


def legal(force, wealth):
    """ch8 Threat Points: within budget, one roster group, no insects in raids, one Lancer in days 1-30."""
    groups = {g for n in force for g, rows in load("bestiary").items() if any(r["id"] == n for r in rows)}
    veterans = sum(BEST[n]["threat"] in ("Veteran", "Elite", "Boss") for n in force)
    elites = sum(BEST[n]["threat"] in ("Elite", "Boss") for n in force)
    veteran_cap = 2 if wealth >= 75 else 1  # days 1-30 (the only budgets tested here)
    if wealth < 75 and elites:
        return False  # Elite and Boss tokens wait for Wealth 75 during days 1-30
    predators = sum(BEST[n]["predator"] for n in force)
    return (sum(BEST[n]["raidPoints"] for n in force) <= budget(wealth) and len(groups) == 1
            and "insects" not in groups  # insects arrive only through an Infestation
            and (groups != {"animals"} or len(set(force)) == 1)  # a manhunter pack is one species
            and ("tribal_warrior" not in force or set(force) == {"tribal_warrior"})  # one faction
            and force.count("lancer") <= 1 and predators <= 1 and veterans <= veteran_cap)


def legal_maximum(wealth):
    """Every legal raid of up to four tokens that spends the most points; report the deadliest later."""
    from itertools import combinations_with_replacement
    pool = [r["id"] for g in ("mechanoids", "humans", "animals") for r in load("bestiary")[g]]
    best, spent = [], -1
    for k in range(1, 5):
        for force in combinations_with_replacement(pool, k):
            force = list(force)
            if legal(force, wealth):
                cost = sum(BEST[n]["raidPoints"] for n in force)
                if cost > spent:
                    best, spent = [force], cost
                elif cost == spent:
                    best.append(force)
    return best


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trials", type=int, default=10000)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--policy", choices=["cautious","reckless"],default="cautious")
    parser.add_argument("--baseline", action="store_true", help="old pre-FIX_PLAN compositions, report only")
    parser.add_argument("--maximal", action="store_true", help="costliest legal single-group picks, report only")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--raid", nargs="+", choices=list(BEST))
    parser.add_argument("--pcs", type=int, choices=(1,2,3,4,5), default=3)
    parser.add_argument("--dp", type=int, default=0)
    args = parser.parse_args()
    if args.raid:
        rounds, _ = measure(args.raid,args.pcs,args.trials,dp=args.dp,policy=args.policy)
        # Round-three [down, wipe, death] followed by the final death, capture and lost-field rates.
        print(json.dumps(rounds[2] + MEASURED[-1]))
        return
    if not args.json:
        single_shots(args.check)
    records = {}
    failures = []
    if args.maximal:
        for wealth in FORCES:
            for force in legal_maximum(wealth):
                dp, turret = DEFENSE[wealth]
                result, rounds = measure(force, 3, args.trials, dp=dp, turret=turret, policy=args.policy)
                print(wealth, 3, "+".join(force), result[2], "final death", final_rates()[0],
                      "captured", final_rates()[1], flush=True)
        return
    table = BASELINE if args.baseline else FORCES
    for wealth, force in table.items():
        for size in (3,4):
            dp, turret = DEFENSE[wealth]
            if not args.baseline: assert legal(force, wealth), (wealth, force)
            result, rounds = measure(force,size,args.trials,dp=dp,turret=turret,policy=args.policy)
            death, captured = final_rates()
            lost = MEASURED[-1][2]
            records[f"{wealth}/{size}"] = {"force":force,"rounds":result,"meanClear":rounds,"death":death,
                                           "captured":captured,"lost":lost}
            if not args.json: print(wealth,size,"+".join(force),result[2],"final death",death,"captured",captured,
                                    "lost",lost,"clear",rounds,flush=True)
            down, wipe, _ = result[2]
            # Knockdown floor for colonies without a powered turret (W15-W41). At W50 and W100 the colony
            # has bought five DP and a turret, so only the ceiling applies; the defenses check below
            # confirms that each purchase lowers the knockdown rate.
            if (wealth <= 41 and not .30 <= down <= .80) or down > .80 or \
                    wipe > (.05 if wealth<=41 else .15 if wealth==50 else .25):
                failures.append((wealth,size,"down/wipe",down,wipe))
            # Honest gate: every printed force, mechanoids and insects included.
            if death > .10:
                failures.append((wealth,size,"death",death))
            if captured > .15:
                failures.append((wealth,size,"captured",captured))
    if args.check:
        for size in (3,5):
            for scenario,force in [("dogs", ["feral_dog"]*(2*size)),
                                   ("raiders", ["tribal_warrior"]+["pirate_gunner"]*(size-2))]:
                result,rounds=measure(force,size,args.trials,greyhook=scenario)
                death, captured = final_rates()
                print("Greyhook contested ruin",size,scenario,result[2],"final death",death,"captured",captured,"clear",rounds,flush=True)
                down,wipe,_=result[2]
                if not .20<=down<=.80 or wipe>.10 or death>.10 or captured>.15:
                    failures.append((scenario,size,down,wipe,death,captured))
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
    if args.check:
        print("Combat gates passed: every printed force keeps final colonist death at or below 10%.")


if __name__ == "__main__":
    main()
