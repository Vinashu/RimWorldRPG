const events = require('../data/events.json');
const buildings = require('../data/buildings.json');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const bestiary = Object.fromEntries(Object.values(require('../data/bestiary.json')).flat().map(x=>[x.id,x]));
const raidOdds = new Map();
const costs = buildings.facilities;
function seedDie(seed) {
    return sides => 1+Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*sides);
}
function raidBudget(w,day) {
    return day>30 ? Math.floor(w) : Math.min(Math.floor(w),Math.max(15,Math.floor(w*.75)));
}
function composeRaid(type,budget) {
    const roster = events.rosters[type] || [];
    const force=[];
    for (const id of roster) {
        const cost=bestiary[id].raidPoints;
        while (budget>=cost) { force.push(id); budget-=cost; }
    }
    return force;
}
function risk(force,pcs) {
    const key=pcs+'/'+force.join(',');
    if (!raidOdds.has(key)) {
        const stdout=execFileSync(process.env.PYTHON || (process.platform==='win32'?'python':'python3'),
            [path.join(__dirname,'combat_sim.py'),'--trials','200','--pcs',String(pcs),'--raid',...force],
            {encoding:'utf8'});
        raidOdds.set(key,JSON.parse(stdout));
    }
    return raidOdds.get(key);
}

function wealth({tech={},facilities=[],defenses=[],pcs=0,recruits=0,powered=0}) {
    const rates=buildings.wealthCalculation.techPoints;
    const technology=Object.entries(tech).reduce((sum,[key,n])=>Math.max(sum,n*rates[key]),0);
    const structures=[...facilities,...defenses].reduce((sum,x)=>sum+x.wealthPoints*(x.quantity ?? 1),0);
    return technology+structures+10*pcs+5*recruits+2*powered;
}

class Storyteller {
    constructor(persona='Cassandra',colony={tech:{industrial:2},pcs:3},die=s=>1+Math.floor(Math.random()*s)) {
        this.name=persona.split(' ')[0];
        if (!['Cassandra','Phoebe','Randy'].includes(this.name)) throw Error('Choose Cassandra, Phoebe or Randy');
        this.colony={facilities:[],defenses:[],...colony};
        this.die=die; this.day=1; this.relief=false; this.unresolved=0;
        this.stock={meals:30,wood:0,steel:0,components:0,cp:0};
        this.recovery=0; this.progress=0; this.rp=0;
        this.next=1+this.gap(); this.quest=1+9+die(6);
    }
    gap() {
        const roll=this.die(10);
        if (this.name==='Phoebe') return 8+Math.floor((roll-1)/2);
        if (this.name==='Randy') return roll%2 ? 2 : 3;
        return roll<=3 ? 4 : roll<=7 ? 5 : 6;
    }
    grade() {
        if (this.name==='Randy') {
            const r=this.die(20);
            return r<=5 ? 'minor' : r<=18 ? null : r===19 || wealth(this.colony)<50 ? 'major' : 'extreme';
        }
        if (this.name==='Phoebe') {
            if (this.day<=20) return 'minor';
            const r=this.die(10);return r<=7?'minor':r<=9?'major':'extreme';
        }
        if (this.day<=10) return 'minor';
        const r=Math.min(10,this.die(10)+this.unresolved);
        if (this.day<=20) return r<=5 ? 'minor':'major';
        return r<=4 ? 'minor' : r===10 && wealth(this.colony)>=50 ? 'extreme':'major';
    }
    routineWork() {
        // Three workers use four assignments to hunt twice and cook twice.
        // On a recovery day a casualty misses two of the five remaining projects.
        // Reserve one period for tending or recreation, then staff a completed lab.
        const staffedLab = this.colony.facilities.some(x=>x.id==='research_lab');
        const jobs = (this.recovery>0 ? 2 : 4) - Number(staffedLab);
        if (staffedLab) {
            this.rp+=50;
            const next=(this.colony.tech.industrial||0)+1;
            if (next<=6 && this.rp>=600*next) {
                this.rp-=600*next;
                this.colony.tech={...this.colony.tech,industrial:next};
            }
        }
        if (this.recovery>0) this.recovery--;
        const projects = ['barracks','bedroom_private','research_lab','bedroom_private','rec_room','workshop'];
        const project = costs.find(x=>x.id===projects[this.progress]);
        if (!project) return;
        for (let job=0;job<jobs;job++) {
            const missing = Object.entries(project.materials).find(([m,n])=>(this.stock[m]||0)<n);
            if (missing) {
                const [resource]=missing;
                this.stock[resource]=(this.stock[resource]||0)+({wood:20,steel:10,cloth:5}[resource]||1);
            } else {
                this.stock.cp += 5;
                if (this.stock.cp>=project.cp) {
                    for (const [resource,need] of Object.entries(project.materials)) this.stock[resource]-=need;
                    this.stock.cp=0; this.colony.facilities.push({...project}); this.progress++;
                    break;
                }
            }
        }
    }
    dailyUpdate() {
        this.day++; this.routineWork();
        const result={day:this.day,wealth:wealth(this.colony),scheduled:this.day===this.next};
        if (result.scheduled) {
            result.unresolved=this.unresolved;
            result.rawGrade=this.grade();
            result.relief=this.relief;
            result.grade=this.relief && result.rawGrade ? 'minor' : result.rawGrade;
            this.relief=['major','extreme'].includes(result.grade);
            this.unresolved=0;
            if (result.grade) {
                const table=events[result.grade]; result.event=table[this.die(table.length)-1];
            }
            if (events.rosters[result.event]) {
                result.budget=raidBudget(result.wealth,this.day);
                result.raid=composeRaid(result.event,result.budget);
                result.active=Math.min(this.colony.pcs,result.raid.length);
                if (result.raid.length) {
                    const [down,wipe]=risk(result.raid,this.colony.pcs);
                    const draw=this.die(10000)/10000;
                    result.downed=draw<=down;
                    if (result.downed) this.recovery=1;
                    if (draw<=wipe) {
                        this.stock.meals=Math.max(0,this.stock.meals-6);
                        this.unresolved=1;
                    }
                }
            }
            this.next=this.day+this.gap();
        }
        if (this.day===this.quest) { result.questOffer=true; this.quest=this.day+9+this.die(6); }
        // At most one pressured colony job on a warning day, outside combat.
        result.colonyRolls=result.raid?.length ? 1 : 0;
        if (result.colonyRolls) {
            const total=this.die(10)+this.die(10)+3;
            this.stock.meals+=total<12?2:total<17?3:4;
            this.stock.meals-=3; // replace one regular batch with the pressured yield
        }
        return result;
    }
}
function checkCampaigns() {
    const assert=require('node:assert/strict');
    for (const persona of ['Cassandra','Phoebe','Randy']) {
        const curves=Array.from({length:30},()=>[]);
        const grades={minor:0,major:0,extreme:0,quiet:0};
        const expected={minor:0,major:0,extreme:0,quiet:0};
        let early=0, extreme=0, maxRolls=0, reliefs=0;
        for (let i=0;i<1000;i++) {
            const st=new Storyteller(persona,undefined,seedDie((20261128+Math.imul(i,0x9e3779b9))>>>0));
            curves[0].push(wealth(st.colony));
            let relief=false, sawExtreme=false;
            const rolls=[];
            while(st.day<30) {
                const event=st.dailyUpdate();
                rolls.push(event.colonyRolls);
                maxRolls=Math.max(maxRolls,rolls.slice(-5).reduce((a,b)=>a+b,0));
                curves[st.day-1].push(event.wealth);
                if (!event.scheduled) continue;
                let weights;
                if(persona==='Randy') weights=[.25,event.wealth<50?.10:.05,event.wealth<50?0:.05,.65];
                else if(persona==='Phoebe') weights=st.day<=20?[1,0,0,0]:[.7,.2,.1,0];
                else if(st.day<=10) weights=[1,0,0,0];
                else {
                    const minor=Math.max(0,(st.day<=20 ? 5:4)-event.unresolved)/10;
                    const extreme=st.day>20 && event.wealth>=50 ? (1+event.unresolved)/10 : 0;
                    weights=[minor,1-minor-extreme,extreme,0];
                }
                if(relief) weights=[1-weights[3],0,0,weights[3]];
                Object.keys(expected).forEach((key,index)=>{expected[key]+=weights[index];});
                if (relief) {reliefs++; assert.ok(!event.grade || event.grade==='minor');}
                relief=['major','extreme'].includes(event.grade);
                grades[event.grade||'quiet']++;
                if (event.grade==='extreme') { sawExtreme=true; if(st.day<7) early++; }
                if (event.raid) assert.ok(event.raid.reduce((s,id)=>s+bestiary[id].raidPoints,0)<=event.budget);
            }
            extreme+=Number(sawExtreme);
        }
        if(persona==='Randy') assert.ok(extreme<=300);
        const checks=Object.values(grades).reduce((a,b)=>a+b,0);
        for(const key of Object.keys(grades)) assert.ok(Math.abs(grades[key]-expected[key])/checks<=.01,persona+' '+key+' grade drift: observed '+grades[key]+' vs expected '+expected[key]+' in '+checks);
        assert.equal(early,0); assert.ok(reliefs>0 && maxRolls<=8);
        const summary=curves.map(values=>{
            values.sort((a,b)=>a-b);
            return [Number((values.reduce((s,w)=>s+w,0)/values.length).toFixed(2)),values[99],values[899]];
        });
        console.log(JSON.stringify({persona, grades, early,extremeCampaigns:extreme,maxRolls,reliefs,wealth:summary}));
    }
}
if (require.main===module) {
    if (process.argv.includes('--check')) checkCampaigns();
    else for (const name of (process.argv[2]?[process.argv[2]]:['Cassandra','Phoebe','Randy'])) {
        const st=new Storyteller(name);
        while(st.day<31) { const result=st.dailyUpdate(); if(result.scheduled || result.questOffer) console.log(result); }
    }
}
module.exports={wealth,Storyteller,seedDie,raidBudget,composeRaid};
