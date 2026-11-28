"""22-day, three-colonist Crashlanded fixture. All outcomes are simulated."""
import argparse
from random import Random
from statistics import mean

SEED = 20261128


def threshold(mood):
    return 6 + (mood >= 4) + (mood >= 8) - (mood <= -4) - (mood <= -8)


def colony(seed, trait):
    rng = Random(seed)
    food, meals = 0, 30
    stress = [0, 0, 0]
    breaks = early = checks = useful = 0
    lost = [0, 0, 0]

    def panic(worker, limit, day):
        nonlocal breaks, early, checks, meals
        checks += 1
        score = rng.randint(1,10) + stress[worker] - limit
        if score <= 3:
            return
        face = rng.randint(1,6)
        breaks += int(day<=15)
        early += int(day<=7 and score>=11)
        if score <= 7:
            if face == 3:
                lost[worker] += int(meals < 3)
                meals = max(0, meals-3)
            elif face in (4,5):
                for ally in range(3):
                    if ally != worker and (face==5 or ally==(worker+1)%3):
                        stress[ally] += 1
            else:
                lost[worker] += 1
        elif score <= 10:
            # One period wandering, venting, searching or tending. A tantrum
            # that removes 10 CP takes two ordinary construction periods to repair.
            lost[worker] += 2 if face==2 else 1
        else:
            # Count the remainder of this work day lost for a severe incident.
            lost[worker] += 3
        stress[worker] = 0
    for day in range(1, 23):
        # A three-person lean-to gets built on day one. Days 1–7 are quiet.
        # From day 8 a worker supplies a daily outdoor watch in addition to normal jobs.
        # The rota costs one of nine assignments. Shared jobs count as recreation.
        food += 4
        food -= 4
        meals += 6
        if day >= 8 and day % 3 == 0:
            meals = max(0, meals-6)  # A visiting party receives six Meals.
        fed = min(6, meals)
        meals -= fed
        for worker in range(3):
            temper = {"Neutral":0,"Pessimist":-4,"Optimist":4,"Neurotic":-4}[trait]
            mood = temper - int(day <= 2) - int(day>=8 and day%5==0)
            limit = threshold(mood)
            extra = int(trait == "Neurotic")
            before = stress[worker]
            stress[worker] += extra + max(0,2-max(0, fed-2*worker))
            missed_rest = day >= 8 and (day+worker)%3 == 0
            stress[worker] += int(missed_rest)
            # During repairs, every fourth day after day 7 is spent in an Ugly room.
            stress[worker] += int(day>=8 and day%4==0)
            # Ground sleeping on the first night also costs Comfort.
            stress[worker] += int(day<=2)
            if day>=8:
                # Routine work gets Success. Test one pressured or voluntary roll per worker/day.
                total = rng.randint(1,10)+rng.randint(1,10)+2
                if total<=11:
                    stress[worker] += 1
                    if rng.randint(1,6)==1:
                        panic(worker,limit,day)
            if stress[worker]>before and stress[worker]>=limit:
                panic(worker,limit,day)
            available = 3 + extra - int(missed_rest)
            forfeited = min(available,lost[worker])
            lost[worker] -= forfeited
            useful += available - forfeited
    return breaks/3, early, checks/3, useful/3


def main():
    p=argparse.ArgumentParser()
    p.add_argument("--check",action="store_true")
    p.add_argument("--trials",type=int,default=1000)
    args=p.parse_args()
    report={}
    for trait in ("Neutral","Pessimist","Optimist","Neurotic"):
        rows=[colony(SEED+i,trait) for i in range(args.trials)]
        report[trait]=[mean(col) for col in zip(*rows)]
        print(trait, "breaks/15 days, early extremes/colony, checks/22 days, available work:",
              *(round(x,3) for x in report[trait]))
    if args.check:
        assert .7<=report["Neutral"][0]<=2
        assert report["Neutral"][1]==0
        assert report["Pessimist"][0]>report["Optimist"][0]
        ratio = report["Pessimist"][0]/report["Optimist"][0]
        print(f"Human-test flags retained by author: pessimism ratio {ratio:.2f} (target 1.40); "
              f"Neurotic work surplus {report['Neurotic'][3]-report['Neutral'][3]:.1f} (target <=0).")


if __name__=="__main__":
    main()
