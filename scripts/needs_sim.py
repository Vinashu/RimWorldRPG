"""22-day, three-colonist Crashlanded fixture for the Needs -> Stress -> Mental Break loop.

Every number below comes from a printed rule (ch2 traits, ch4 Core Needs, Mood and Stress,
Gaining Stress, Panic Check and the break tables, Relieving Stress; ch6 periods). The only
authored inputs are the scenario pressures, listed in SCENARIO, which apply equally to every
trait. `--check` fails (non-zero exit) when a TL-05 target from FIX_PLAN.md is missed:
  * a Neutral colonist breaks 0.7-2.0 times per 15 days;
  * no Extreme break in days 1-7;
  * Pessimist breaks are at least 1.4x Optimist breaks;
  * Neurotic and Very Neurotic produce no more net colony work than Neutral.
"""
import argparse
from random import Random
from statistics import mean

SEED = 20261128
DAYS = 22
SCENARIO = {
    "ground_nights": 2,          # days 1-2: sleep on the ground (Comfort +1 Stress, Room Outdoors -1 Mood)
    "bedrooms_from": 10,         # private bedrooms finished on day 10 (+1 Mood)
    "pressure_from": 8,          # from day 8 one job per colonist per day is pressured (rolled, Push on Struggle)
    "watch_from": 8,             # from day 8 one colonist per night keeps watch (poor sleep, Fatigued)
    "ugly_every": 4,             # from day 8, every 4th day is spent repairing in an Ugly space
    "raid_days": (11, 16, 21),   # a raid on Cassandra's cadence: everyone witnesses an enemy death
    "visitors_every": 3,         # from day 8 a visiting party is fed 6 Meals every third day
}
TRAITS = {  # ch2 Table B / trait notes
    "Neutral": dict(mood=0, dawn=0, extra=0),
    "Pessimist": dict(mood=-4, dawn=0, extra=0),
    "Optimist": dict(mood=4, dawn=0, extra=0),
    "Neurotic": dict(mood=-4, dawn=1, extra=.5),       # one extra work activity every second day
    "Very Neurotic": dict(mood=-8, dawn=1, extra=.5),  # same pace as Neurotic; deeper Mood penalty
}
PERIODS = 3  # Morning, Afternoon, Evening; Night is sleep (ch6 Daily Planning)


def threshold(mood):
    return 6 + (mood >= 2) + (mood >= 6) - (mood <= -2) - (mood <= -6)


def colony(seed, trait, policy="adaptive"):
    rng = Random(seed)
    d6 = lambda: rng.randint(1, 6)
    d10 = lambda: rng.randint(1, 10)
    rules = TRAITS[trait]
    n = 3
    stress = [0] * n
    lost = [0.0] * n          # work periods owed to breaks, paid from the next available periods
    wounded = [False] * n
    out = dict(breaks=0, early_extreme=0, checks=0, work=0.0, extreme=0, minor=0, major=0)
    meals = 30                # Crashlanded: 30 Packaged Meals (Simple quality, ch9)

    def others(i):
        return [j for j in range(n) if j != i]

    def lose(i, periods):
        lost[i] += periods

    def panic(i, limit, day):
        nonlocal meals
        out["checks"] += 1
        score = d10() + stress[i] - limit
        if score <= 3:
            return False      # Anxious: keep Stress
        face = d6()
        if day <= 15:
            out["breaks"] += 1
        if score <= 7:
            out["minor"] += 1
            if face == 2 and day < SCENARIO["bedrooms_from"]:
                face = 1      # Hide in Room needs an assigned bedroom
            if face in (1, 2):
                lose(i, 1)
            elif face == 3:
                if meals < 3:
                    lose(i, 1)
                meals = max(0, meals - 3)
            elif face == 4:
                for j in others(i):
                    stress[j] += 1
                lose(i, 1)
            elif face == 5:
                stress[rng.choice(others(i))] += 2
                lose(i, 1)
            else:             # Insults turn to blows: spree, then a Social Fight (+1 Stress each)
                target = rng.choice(others(i))
                for j in others(i):
                    stress[j] += 1
                stress[target] += 1
                lose(i, 1)
                lose(target, 1)
        elif score <= 10:
            out["major"] += 1
            if face == 4 and day < SCENARIO["bedrooms_from"]:
                face = 2      # Bedroom Tantrum without a bedroom
            if face in (5,):
                face = 2      # Sadistic Rage with no prisoner -> Tantrum
            if face == 6:
                face = 1      # no Smokeleaf and no filled grave -> Daze
            if face == 1:
                lose(i, 1)
            elif face == 2:
                lose(i, 2)    # 10 CP destroyed = two Success building periods
            elif face == 3:
                lose(i, 4)    # 20 CP destroyed
            else:
                lose(i, 3)    # a period smashing the room plus 10 CP of furniture
        else:
            out["extreme"] += 1
            if day <= 7:
                out["early_extreme"] += 1
            if face in (4, 5) and d10() > (n - 2) * 2:
                face = 1      # small colony: Murderous Rage and Run Wild become Berserk
            if face == 6:
                face = 1      # nothing at hand (no hard drugs, animals or prisoners; < 8 colonists)
            if face in (1, 2):
                target = rng.choice(others(i))
                lose(i, 1)
                lose(target, 1)
                wounded[target] = True
            elif face == 3:
                lose(i, PERIODS * 2)   # Downed with no deadline until dawn after next
            elif face == 4:
                target = rng.choice(others(i))
                wounded[target] = True
                for j in others(i):
                    lose(j, 2)
                lose(i, 2)
            else:              # Run Wild: tamed back by Spirit + Animals at DC 15 (+1 modifier)
                tamer = rng.choice(others(i))
                periods = 0
                while True:
                    periods += 1
                    if d10() + d10() + 1 >= 15:
                        break
                lose(i, periods)
                lose(tamer, periods)
        stress[i] = 0          # Catharsis
        return True

    for day in range(1, DAYS + 1):
        risen = [False] * n
        fatigued = [SCENARIO["watch_from"] <= day - 1 and (day - 1 + i) % 3 == 0 for i in range(n)]

        def add(i, amount=1):
            if amount > 0:
                stress[i] += amount
                risen[i] = True

        for i in range(n):
            add(i, rules["dawn"])
        meals += 6                                    # two hunts and two cooking periods
        if day >= 8 and day % SCENARIO["visitors_every"] == 0:
            meals = max(0, meals - 6)
        for i in range(n):
            mood = rules["mood"]
            mood += -1 if day <= SCENARIO["ground_nights"] else (1 if day >= SCENARIO["bedrooms_from"] else 0)
            mood -= int(wounded[i])
            limit_now = threshold(mood)
            periods = PERIODS + (1 if rules["extra"] and day % 2 == 0 else 0)
            # Recreation (routine work: -1 Stress, +1 Mood). "routine": every second evening, the same
            # for every trait. "adaptive": whenever Stress is within one of the threshold.
            if policy == "adaptive":
                recreation = stress[i] >= limit_now - 1 and stress[i] > 0
            else:
                recreation = (day + i) % 2 == 0
            if recreation:
                stress[i] = max(0, stress[i] - 1)
                periods -= 1
                mood += 1
            working = periods - min(periods, lost[i])
            lost[i] -= min(periods, lost[i])
            if working > 0:
                mood += 1                             # an Interested Passion worked today (ch4 Mood)
            limit = threshold(mood)
            out["work"] += working
            if day >= SCENARIO["pressure_from"] and working > 0:
                total = d10() + d10() + 2 - (2 if fatigued[i] else 0)
                if total <= 11:                       # Push on Struggle: +1 Stress and a Stress Die
                    add(i)
                    if d6() == 1:
                        if panic(i, limit, day):
                            risen[i] = False          # the break already resolved this colonist
                            continue
            # Day end: Needs (ch4 Core Needs) and Gaining Stress.
            fed = min(2, meals)
            meals -= fed
            add(i, 2 - fed)
            if day <= SCENARIO["ground_nights"]:
                add(i)                                # Comfort: slept on the ground
            if day >= SCENARIO["watch_from"] and (day + i) % 3 == 0:
                add(i)                                # Rest: night watch
            if day >= 8 and day % SCENARIO["ugly_every"] == 0:
                add(i)                                # Beauty: 4+ hours in an Ugly space
            if day in SCENARIO["raid_days"]:
                add(i)                                # witnessed an enemy death
            if wounded[i]:
                add(i)                                # untended wound at day end
                wounded[i] = False                    # tended the next morning
            if risen[i] and stress[i] >= limit:
                panic(i, limit, day)
    return out


def run(trials, policy="adaptive"):
    report = {}
    for trait in TRAITS:
        rows = [colony(SEED + k, trait, policy) for k in range(trials)]
        report[trait] = {key: mean(r[key] for r in rows) / (3 if key != "early_extreme" else 1) for key in rows[0]}
    return report


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--check", action="store_true")
    p.add_argument("--trials", type=int, default=2000)
    p.add_argument("--policy", choices=["adaptive", "routine"], default="adaptive",
                   help="adaptive: Recreation when Stress is within one of the threshold (gated); "
                        "routine: Recreation every second evening (sensitivity report)")
    args = p.parse_args()
    report = run(args.trials, args.policy)
    print(f"Recreation policy: {args.policy}")
    for trait, r in report.items():
        print(f"{trait}: breaks/15 days {r['breaks']:.3f}, early Extreme/colony {r['early_extreme']:.4f}, "
              f"Panic Checks/22 days {r['checks']:.2f}, work periods/22 days {r['work']:.2f}, "
              f"minor/major/extreme {r['minor']:.2f}/{r['major']:.2f}/{r['extreme']:.2f}")
    ratio = report["Pessimist"]["breaks"] / report["Optimist"]["breaks"]
    neurotic = report["Neurotic"]["work"] - report["Neutral"]["work"]
    very = report["Very Neurotic"]["work"] - report["Neutral"]["work"]
    print(f"Pessimist/Optimist break ratio {ratio:.2f} (target >= 1.40); Neurotic net work {neurotic:+.2f} and "
          f"Very Neurotic {very:+.2f} periods per colonist vs Neutral (target <= 0).")
    if args.check:
        failures = []
        if not .7 <= report["Neutral"]["breaks"] <= 2.0:
            failures.append(f"Neutral breaks {report['Neutral']['breaks']:.3f} outside 0.7-2.0")
        if any(r["early_extreme"] > 0 for r in report.values()):
            failures.append("Extreme break in days 1-7")
        if ratio < 1.4:
            failures.append(f"pessimism ratio {ratio:.2f} < 1.40")
        if neurotic > 0 or very > 0:
            failures.append(f"Neurotic net work {neurotic:+.2f} / Very Neurotic {very:+.2f} > 0")
        if failures:
            raise SystemExit("needs_sim FAILED: " + "; ".join(failures))
        print("Needs gates passed.")


if __name__ == "__main__":
    main()
