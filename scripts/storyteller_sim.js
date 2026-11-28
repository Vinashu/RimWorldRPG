// Storyteller calendar, colony Wealth and raid outcomes over 30 days (ch8).
// Raids are composed under the ch8 legality limits, resolved with the final outcome rates from
// combat_sim.py, and their results feed back: deaths and captures remove colonists and their
// Colonist Points, a lost field wrecks a facility, and a Downed colonist costs work.
const events = require('../data/events.json');
const buildings = require('../data/buildings.json');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const bestiary = Object.fromEntries(Object.values(require('../data/bestiary.json')).flat().map(x=>[x.id,x]));
const raidOdds = new Map();
const costs = buildings.facilities;
const EVACUATE = new Set(['Infestation','Raid (Siege)']); // ch8: evacuate the threatened facility for a day
const RANDY_SIZE = [.5,.75,1,1,1.25,1.5];                 // ch8 Randy: 1d6 raid-size multiplier
function seedDie(seed) {
    return sides => 1+Math.floor(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*sides);
}
function raidBudget(w,day) {
    return day>30 ? Math.floor(w) : Math.min(Math.floor(w),Math.max(15,Math.floor(w*.75)));
}
const veteran = id => ['Veteran','Elite','Boss'].includes(bestiary[id].threat);
const elite = id => ['Elite','Boss'].includes(bestiary[id].threat);
function legal(force,wealth,day) {
    // ch8 Threat Points: one group (checked by the roster), one species per pack, early limits.
    if (day>30) return true;
    const vets=force.filter(veteran).length;
    return force.filter(id=>id==='lancer').length<=1 && force.filter(id=>bestiary[id].predator).length<=1
        && (wealth>=75 ? vets<=2 : vets<=1 && !force.some(elite));
}
function composeRaid(type,budget,wealth=0,day=1) {
    const roster = events.rosters[type] || [];
    const options = type==='Manhunter Pack' ? roster.map(id=>[id]) : [roster];
    let best=[];
    for (const ids of options) {
        const force=[]; let left=budget;
        for (const id of ids) {
            const cost=bestiary[id].raidPoints;
            while (left>=cost && legal([...force,id],wealth,day)) { force.push(id); left-=cost; }
        }
        const spent=force.reduce((s,id)=>s+bestiary[id].raidPoints,0);
        if (spent>best.reduce((s,id)=>s+bestiary[id].raidPoints,0)) best=force;
    }
    return best;
}
function risk(force,pcs) {
    // [round-3 down, wipe, death, final death, final captured, field lost]
    const key=pcs+'/'+force.join(',');
    if (!raidOdds.has(key)) {
        const stdout=execFileSync(process.env.PYTHON || (process.platform==='win32'?'python':'python3'),
            [path.join(__dirname,'combat_sim.py'),'--trials','400','--pcs',String(Math.min(5,pcs)),'--raid',...force],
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
        this.recovery=0; this.progress=0; this.rp=0; this.rebuild=[];
        this.deaths=0; this.captives=[]; this.lostFields=0; this.wrecked=0; this.lastBig=0; this.windowUsed=-1;
        this.next=1+this.gap(); this.quest=1+9+die(6);
    }
    gap() {
        const roll=this.die(10);
        if (this.name==='Phoebe') return 8+Math.floor((roll-1)/2);
        if (this.name==='Randy') return roll%2 ? 2 : 3;
        return roll<=3 ? 4 : roll<=7 ? 5 : 6;
    }
    phoebeWindow(day=this.day) {
        // On windows: days 13-20, 29-36, ... (8 on, 8 off). Returns the window index or -1.
        return day>=13 && (day-13)%16<8 ? Math.floor((day-13)/16) : -1;
    }
    grade() {
        if (this.name==='Randy') {
            if (this.day-this.lastBig>=13) return 'major'; // forced threat after 13 quiet days
            const r=this.die(20);
            return r<=5 ? 'minor' : r<=18 ? null : r===19 || wealth(this.colony)<50 ? 'major' : 'extreme';
        }
        if (this.name==='Phoebe') {
            const w=this.phoebeWindow();
            if (w<0 || w===this.windowUsed) return 'minor';
            this.windowUsed=w;
            return this.die(10)===10 && wealth(this.colony)>=50 ? 'extreme' : 'major';
        }
        if (this.day<=10) return 'minor';
        const r=Math.min(10,this.die(10)+this.unresolved);
        if (this.day<=20) return r<=5 ? 'minor':'major';
        return r<=4 ? 'minor' : r===10 && wealth(this.colony)>=50 ? 'extreme':'major';
    }
    routineWork() {
        // Three workers use four assignments to hunt twice and cook twice; each extra colonist adds one
        // building job, each missing colonist removes one. A Downed colonist's recovery day costs two jobs.
        // Reserve one period for tending or recreation, then staff a completed lab.
        const staffedLab = this.colony.facilities.some(x=>x.id==='research_lab');
        const jobs = Math.max(0,(this.colony.pcs+1) - (this.recovery>0 ? 2 : 0) - Number(staffedLab));
        if (staffedLab) {
            this.rp+=50;
            const next=(this.colony.tech.industrial||0)+1;
            if (next<=6 && this.rp>=600*next) {
                this.rp-=600*next;
                this.colony.tech={...this.colony.tech,industrial:next};
            }
        }
        if (this.recovery>0) this.recovery--;
        if (this.rebuild.length) {
            // ch8 Losing the field: repair a wrecked facility for half its Building CP.
            const site=this.rebuild[0];
            site.repair=(site.repair||0)+5*jobs;
            if (site.repair>=Math.ceil(site.cp/2)) { delete site.repair; this.colony.facilities.push(this.rebuild.shift()); }
            return;
        }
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
    resolveRaid(result) {
        const [down,,,death,captured,lost]=risk(result.raid,this.colony.pcs);
        const fate=this.die(10000)/10000, knock=this.die(10000)/10000;
        result.odds={down,death,captured,lost};
        result.downed=knock<=down;
        if (result.downed) this.recovery=1;
        if (fate<=death) { result.death=true; this.deaths++; this.colony.pcs--; }
        else if (fate<=death+captured) { result.captured=true; this.captives.push(this.day); this.colony.pcs--; }
        if (fate<=Math.max(lost,death+captured)) {
            // ch8 Losing the field: the raiders wreck the most valuable facility.
            result.lostField=true; this.lostFields++;
            const facilities=this.colony.facilities;
            if (facilities.length) {
                const i=facilities.reduce((b,x,k)=>x.wealthPoints>facilities[b].wealthPoints?k:b,0);
                this.rebuild.push(...facilities.splice(i,1)); this.wrecked++;
            }
            this.stock.meals=Math.max(0,this.stock.meals-6);
            this.unresolved=1;
        }
    }
    event(result,grade,forced=false) {
        result.scheduled=true; result.forced=forced;
        result.unresolved=this.unresolved;
        result.rawGrade=grade;
        result.relief=this.relief && this.name!=='Phoebe'; // Phoebe's Off windows replace Relief
        result.grade=result.relief && result.rawGrade ? 'minor' : result.rawGrade;
        this.relief=['major','extreme'].includes(result.grade);
        if (this.relief) this.lastBig=this.day;
        this.unresolved=0;
        if (result.grade) {
            const table=events[result.grade]; result.event=table[this.die(table.length)-1];
        }
        if (events.rosters[result.event] && EVACUATE.has(result.event)) {
            result.evacuated=true; this.recovery=Math.max(this.recovery,1); // a day of lost work, no fight
        } else if (events.rosters[result.event] && this.colony.pcs>0) {
            const w=wealth(this.colony);
            result.budget=raidBudget(w,this.day);
            if (this.name==='Randy') result.budget=Math.floor(result.budget*RANDY_SIZE[this.die(6)-1]);
            result.raid=composeRaid(result.event,result.budget,w,this.day);
            result.active=Math.min(this.colony.pcs,result.raid.length);
            if (result.raid.length) this.resolveRaid(result);
        }
    }
    dailyUpdate() {
        this.day++; this.routineWork();
        const result={day:this.day,wealth:wealth(this.colony),scheduled:false};
        if (this.day===this.next) {
            const forced=this.name==='Randy' && this.day-this.lastBig>=13;
            this.event(result,this.grade(),forced);
            this.next=this.day+this.gap();
        } else if (this.name==='Phoebe') {
            // A window with no scheduled event gets one on its last day.
            const w=this.phoebeWindow();
            if (w>=0 && w!==this.windowUsed && (this.day-13)%16===7) this.event(result,this.grade(),true);
        }
        if (this.day===this.quest) {
            result.questOffer=true; this.quest=this.day+9+this.die(6);
            if (this.captives.length) { this.captives.shift(); this.colony.pcs++; result.rescued=true; }
        }
        result.wealthAfter=wealth(this.colony);
        result.pcs=this.colony.pcs;
        // Rolls the rules require outside combat: one pressured job per colonist on a raid-warning day
        // (danger), and one Medical roll per day while a Downed colonist recovers.
        result.colonyRolls=(result.raid?.length ? this.colony.pcs : 0)+(this.recovery>0 ? 1 : 0);
        if (result.raid?.length) {
            const total=this.die(10)+this.die(10)+3;
            this.stock.meals+=(total<12?2:total<17?3:4)-3; // pressured yield replaces one regular batch
        }
        return result;
    }
}
function expectedWeights(persona,st,event) {
    if (event.relief) return null; // Relief: checked separately
    if (persona==='Randy') {
        if (event.forced) return [0,1,0,0];
        return [.25,event.wealth<50?.10:.05,event.wealth<50?0:.05,.65];
    }
    if (persona==='Phoebe') {
        if (event.rawGrade==='minor') return null; // deterministic outside windows
        return [0,event.wealth>=50?.9:1,event.wealth>=50?.1:0,0];
    }
    if (st.day<=10) return [1,0,0,0];
    const minor=Math.max(0,(st.day<=20 ? 5:4)-event.unresolved)/10;
    const extreme=st.day>20 && event.wealth>=50 ? (1+event.unresolved)/10 : 0;
    return [minor,1-minor-extreme,extreme,0];
}
function checkCampaigns(runs=1000) {
    const assert=require('node:assert/strict');
    const report={};
    for (const persona of ['Cassandra','Phoebe','Randy']) {
        const curves=Array.from({length:30},()=>[]);
        const grades={minor:0,major:0,extreme:0,quiet:0};
        const expected={minor:0,major:0,extreme:0,quiet:0};
        let early=0, extreme=0, reliefs=0, deathRuns=0, captureRuns=0, lostRuns=0, raids=0, wiped=0;
        let wealthDrops=0, droppedBy=0, rollWindows=[], maxGap=0, phoebeWindows=0;
        for (let i=0;i<runs;i++) {
            const st=new Storyteller(persona,undefined,seedDie((20261128+Math.imul(i,0x9e3779b9))>>>0));
            curves[0].push(wealth(st.colony));
            let relief=false, sawExtreme=false, lastBig=0;
            const rolls=[], windows=new Set();
            while(st.day<30) {
                const event=st.dailyUpdate();
                rolls.push(event.colonyRolls);
                if (rolls.length>=5) rollWindows.push(rolls.slice(-5).reduce((a,b)=>a+b,0));
                curves[st.day-1].push(event.wealthAfter);
                if (event.wealthAfter<event.wealth) { wealthDrops++; droppedBy+=event.wealth-event.wealthAfter; }
                if (!event.scheduled) continue;
                if (event.raid?.length) raids++;
                const weights=expectedWeights(persona,st,event);
                if (weights) Object.keys(expected).forEach((key,index)=>{expected[key]+=weights[index];});
                else if (!event.relief) expected[event.rawGrade||'quiet']++;
                if (relief && persona!=='Phoebe') {reliefs++; assert.ok(event.relief && (!event.grade || event.grade==='minor'),'Relief ignored');}
                else if (event.relief) assert.fail('Relief flag without a preceding threat');
                if (event.relief) expected[event.grade||'quiet']++;
                relief=['major','extreme'].includes(event.grade);
                if (relief) {
                    if (persona==='Randy') maxGap=Math.max(maxGap,st.day-lastBig);
                    lastBig=st.day;
                    if (persona==='Phoebe') {
                        const w=st.phoebeWindow(); assert.ok(w>=0,'Phoebe threat outside a window');
                        assert.ok(!windows.has(w),'Two Phoebe threats in one window'); windows.add(w);
                    }
                }
                grades[event.grade||'quiet']++;
                if (event.grade==='extreme') { sawExtreme=true; if(st.day<7) early++; }
                if (event.raid) {
                    const spent=event.raid.reduce((s,id)=>s+bestiary[id].raidPoints,0);
                    assert.ok(spent<=event.budget,'over budget');
                    assert.ok(legal(event.raid,event.wealth,st.day),'illegal raid '+event.raid);
                }
            }
            if (persona==='Phoebe') { assert.ok(windows.has(0),'Phoebe skipped the day 13-20 window'); phoebeWindows+=windows.size; }
            extreme+=Number(sawExtreme);
            deathRuns+=Number(st.deaths>0); captureRuns+=Number(st.captives.length>0 || st.colony.pcs+st.deaths<3);
            lostRuns+=Number(st.lostFields>0); wiped+=Number(st.colony.pcs===0);
        }
        const checks=Object.values(grades).reduce((a,b)=>a+b,0);
        for(const key of Object.keys(grades)) assert.ok(Math.abs(grades[key]-expected[key])/checks<=.015,
            persona+' '+key+' grade drift: observed '+grades[key]+' vs expected '+expected[key].toFixed(1)+' in '+checks);
        rollWindows.sort((a,b)=>a-b);
        const summary=curves.map(values=>{
            values.sort((a,b)=>a-b);
            return [Number((values.reduce((s,w)=>s+w,0)/values.length).toFixed(2)),values[Math.floor(values.length*.1)],values[Math.floor(values.length*.9)]];
        });
        const r={persona,grades,early,extremeCampaigns:extreme,reliefs,raids,
            deathCampaigns:deathRuns/runs,captureCampaigns:captureRuns/runs,lostFieldCampaigns:lostRuns/runs,wipedOut:wiped/runs,
            wealthDrops,meanDrop:wealthDrops?Number((droppedBy/wealthDrops).toFixed(2)):0,
            rollsPer5Days:{mean:Number((rollWindows.reduce((a,b)=>a+b,0)/rollWindows.length).toFixed(2)),p95:rollWindows[Math.floor(rollWindows.length*.95)],max:rollWindows.at(-1)},
            randyMaxThreatGap:persona==='Randy'?maxGap:undefined,phoebeWindowsPerCampaign:persona==='Phoebe'?phoebeWindows/runs:undefined,
            wealth:[summary[0],summary[14],summary[29]]};
        console.log(JSON.stringify(r));
        report[persona]=r;
        // Gates. Each can fail: they read outcomes of the simulated campaigns, not the inputs.
        assert.equal(early,0,'Extreme before day 7');
        if (persona!=='Phoebe') assert.ok(reliefs>0,'Relief never exercised');
        if (persona==='Randy') { assert.ok(extreme<=runs*.3,'Randy Extreme campaigns'); assert.ok(maxGap<=15,'Randy forced threat gap '+maxGap); }
        assert.ok(r.deathCampaigns<=.10,persona+': campaigns with a colonist death by day 30 '+r.deathCampaigns+' > 10%');
        assert.ok(r.wipedOut===0,persona+': a colony lost every colonist');
        assert.ok(r.rollsPer5Days.p95<=8,persona+': more than 8 colony rolls in a 5-day window at the 95th percentile');
    }
    // Raids must be able to cost Wealth: across all personas at least one campaign loses a field or a colonist.
    assert.ok(Object.values(report).some(r=>r.wealthDrops>0),'No raid ever reduced Wealth');
    return report;
}
if (require.main===module) {
    if (process.argv.includes('--check')) checkCampaigns();
    else for (const name of (process.argv[2]?[process.argv[2]]:['Cassandra','Phoebe','Randy'])) {
        const st=new Storyteller(name);
        while(st.day<31) { const result=st.dailyUpdate(); if(result.scheduled || result.questOffer) console.log(result); }
    }
}
module.exports={wealth,Storyteller,seedDie,raidBudget,composeRaid,legal};
