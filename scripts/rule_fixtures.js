const assert = require('node:assert/strict');
const {generateCharacter}=require('./lifepath_generator');
const {Storyteller,wealth}=require('./storyteller_sim');
const buildings=require('../data/buildings.json');
const tiers=require('../sheets/js/data-loader');
const game=require('../data/game_data.json');

const renn=generateCharacter({attributes:{Mind:2,Spirit:1,Dexterity:0,Vigor:-1},childhood:6,childhoodTag:2,careerTag:3,
    terms:[{career:'Drifter',survival:[6,8],training:['Social','Plants'],event:10}],positive:15,negative:33,
    swap:{from:'Gourmand',to:'Night Owl'},arrival:'Crashlanded',childhoodPassion:'Medical',careerPassion:'Plants'});
assert.deepEqual([renn.passions,renn.burning],[['Medical','Plants'],[]]);
assert.deepEqual(renn.traits,['Pessimist','Beautiful','Fast Learner','Night Owl']);
assert.equal(renn.hp,13);
assert.equal(renn.titles.Drifter,'Vagabond');
assert.equal(renn.skills.Plants,5);
const brin={attributes:{Vigor:2,Dexterity:1,Mind:0,Spirit:-1},childhood:8,childhoodTag:2,careerTag:3,arrival:'Naked Brutality',positive:33,negative:37,
    childhoodPassion:'Construction',careerPassion:'Social',
    terms:[[2,10,2,9],[9,1,3,42],[7,6,2],[5,7,3]].map(([base,red,event,critical],i)=>({
        career:'Drifter',survival:[base,red],mishap:3,aging:['Crafting'],training:[i===3?'Plants':'Construction','Social'],
        overflow:[i===3?'Melee':'Plants'],event,critical}))};
for(let copy=0;copy<2;copy++) {
    const b=generateCharacter(brin);
    assert.deepEqual([b.age,b.hp,b.mood,b.xp],[30,19,-1,0]);
    assert.deepEqual([b.skills.Construction,b.skills.Social,b.skills.Plants,b.skills.Crafting,b.skills.Melee],[30,20,15,0,10]);
    assert.deepEqual([b.passions,b.burning],[['Construction','Social'],['Construction']]);
    assert.deepEqual(b.traits,['Industrious','Annoying Voice','Kind','Iron-Willed','Jealous']);
    assert.equal(b.titles.Drifter,'Traveler');
}
for(const [name,first,second,expected] of [['Cassandra',6,11,[6,11]],['Phoebe',11,21,[11,20,21]],['Randy',3,5,[3,5]]]) {
    // Phoebe adds day 20: no scheduled event fell in her first On window (days 13-20).
    const st=new Storyteller(name,undefined,()=>5);
    assert.equal(st.next,first);
    const dates=[];while(st.day<second) {const e=st.dailyUpdate();if(e.scheduled) dates.push(e.day);}
    assert.deepEqual(dates,expected);
}
const base={tech:{industrial:2},pcs:3,facilities:[buildings.facilities.find(x=>x.id==='barracks')],defenses:[{wealthPoints:.5,quantity:2}]};
assert.equal(wealth(base),41);
base.facilities.push(buildings.power[0]);base.powered=1;
assert.equal(wealth(base),53);
assert.equal(tiers.getWealthTier(game,24.5).name,'Stable');
console.log('Fixed Renn, repeated Brin, all calendars and colony Wealth passed.');

function roll(base, red, modifier, sources = 0, aid = 0) {
    const total = base + red + modifier + aid + (Math.abs(sources) === 1 ? 2 * sources : 0);
    const numericTier = 1 + Number(total >= 12) + Number(total >= 17);
    const shift = Math.abs(sources) >= 2 ? Math.sign(sources) : 0;
    return {total, tier: Math.max(1, Math.min(3, numericTier + shift))};
}
assert.deepEqual(roll(6,5,3,-1), {total:12, tier:2});
assert.deepEqual(roll(6,5,3,-2), {total:14, tier:1});
assert.deepEqual(roll(6,5,3,1,1), {total:17, tier:3});
for (const [dc, expected] of [[13,64],[15,45]]) {
    let passes = 0;
    for (let base=1; base<=10; base++) for (let red=1; red<=10; red++) passes += base+red+3>=dc;
    assert.equal(passes, expected);
    console.log('Peace talks at +3, DC', dc, 'pass', passes+'%');
}

for (const [base, result] of [[8,12],[5,7]]) assert.equal(Math.floor(base*1.5),result);
assert.equal(Math.ceil(17/2),9);
assert.equal(Math.ceil(17/3),6);
assert.equal(Math.ceil(17/(2+2.5)),4);

function panicCheck(die, stress, threshold) {
    const total = die + stress - threshold;
    return total <= 3 ? 'Anxious' : total <= 7 ? 'Minor' : total <= 10 ? 'Major' : 'Extreme';
}
assert.equal(panicCheck(3,6,5),'Minor');
assert.equal(panicCheck(2,7,7),'Anxious');
assert.equal(panicCheck(4,7,7),'Minor');
assert.equal(game.breaks.Minor[2].name,'Food Binge');
// The ch4 break tables, game_data.json and the ch9 cheat sheet name the same base-game breaks in the same order.
{
    const ch4=require('node:fs').readFileSync(require('node:path').join(__dirname,'../chapters/chapter_04_combat_and_survival.md'),'utf8');
    const ch9=require('node:fs').readFileSync(require('node:path').join(__dirname,'../chapters/chapter_09_quickstart.md'),'utf8');
    for (const grade of ['Minor','Major','Extreme']) {
        const table=ch4.split('**'+grade+' Break**')[1].split('\n\n')[1];
        const names=[...table.matchAll(/^\| (\d(?:–\d)?) \| ([^|]+?) \|/gm)].flatMap(m=>m[1].includes('–')?[m[2],m[2]]:[m[2]]);
        assert.deepEqual(names,game.breaks[grade].map(b=>b.name),grade+' break table differs from game_data.json');
    }
    const sheet=[...ch9.matchAll(/^\| (\d) \| ([^:|]+)[:.|]/gm)].map(m=>m[2].trim());
    for (const name of ['Sad Wander','Hide in Room','Food Binge','Insulting Spree','Targeted Insulting Spree','Insults Turn to Blows'])
        assert.ok(sheet.includes(name),'ch9 cheat sheet is missing '+name);
    for (const gone of ['Fixation','Hoarding','Abrasive Lashing','Sadistic Outburst']) assert.ok(!ch4.includes(gone) && !ch9.includes(gone),gone);
}

const lifeData = require('../data/lifepath.json');
let seed = 20261128;
const die = n => 1 + Math.floor(((seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)*n);
const tagCounts = [];
for (const [index, expected] of [13.7,26.1,33.5,39.8].entries()) {
    let points=0, mishaps=0, tagged=0;
    for (let i=0; i<10000; i++) {
        const c = generateCharacter({die,terms:Array.from({length:index+1},()=>({}))});
        const childhood = lifeData.childhoods.find(row=>row.name===c.history[0]);
        const initial = Object.entries(childhood.bonuses).reduce((n,[k,v])=>n+(lifeData.attributes.includes(k)?0:v),0);
        points += Object.values(c.skills).reduce((n,v)=>n+v,0)-initial;
        mishaps += c.mishaps.length;
        tagged += Number(c.incapableOf.length>0);
        for (const group of c.incapableOf) for (const skill of lifeData.incapableGroups[group]) assert.equal(c.skills[skill],0);
    }
    assert.ok(Math.abs(points/10000-expected)<1.5);
    assert.ok(Math.abs(mishaps/10000-[.5,.96,1.38,1.76][index])<.1);
    tagCounts.push(tagged);
    console.log('Planned terms / earned points / mishaps:',index+1,points/10000,mishaps/10000);
}
const incidence=tagCounts.reduce((n,v)=>n+v,0)/40000;
assert.ok(incidence>=.30 && incidence<=.32);
console.log('Incapable incidence:',incidence);
const traitHits=new Map();
for (let i=0;i<100000;i++) {
    const face=die(100);
    const row=lifeData.negative_traits.find(t=>face>=t.range[0] && face<=t.range[1]);
    traitHits.set(row.name,(traitHits.get(row.name)||0)+1);
}
for (const row of lifeData.negative_traits) assert.ok(Math.abs(traitHits.get(row.name)/1000-(row.range[1]-row.range[0]+1))<.5);

const {seedDie,raidBudget} = require('./storyteller_sim');
assert.deepEqual([15,30,41,50,100].map(w=>raidBudget(w,1)),[15,22,30,37,75]);
assert.equal(raidBudget(50,31),50);
const series=[{neolithic:4},{neolithic:4,medieval:1},{medieval:5},{medieval:5,industrial:2},{medieval:5,industrial:3}];
assert.deepEqual(series.map(tech=>wealth({tech})),[4,4,10,10,12]);
const campaign = new Storyteller('Cassandra',undefined,seedDie(20261128));
const firstWeek=[];
while(campaign.day<7) firstWeek.push(campaign.dailyUpdate().wealth);
assert.deepEqual(firstWeek,[38,40,40,40,43,43]);

function chainStep(start,tier) {
    return Math.max(0,Math.min(game.chains.crisis,start+game.chains.stepsByTier[tier-1]));
}
for (const condition of ['Disease','Toxic Buildup','Heatstroke','Hypothermia','Food Poisoning']) {
    assert.equal(chainStep(1,1),2,condition);
    assert.equal(chainStep(2,2),1,condition);
    assert.equal(chainStep(2,3),0,condition);
    assert.equal(chainStep(3,1),4,condition);
}
assert.equal(17-3,14);
assert.equal(game.recruitSkills.reduce((s,v)=>s+v,0),Object.values(renn.skills).reduce((s,v)=>s+v,0));

const fs=require('node:fs');
const path=require('node:path');
const chapters=fs.readdirSync(path.join(__dirname,'../chapters')).filter(n=>/^chapter_/.test(n)).sort()
    .map(n=>fs.readFileSync(path.join(__dirname,'../chapters',n),'utf8'));
function example(chapter, passage, expected, result) {
    assert.ok(chapters[chapter-1].includes(passage),passage);
    assert.equal(result,expected,passage);
}
example(1,'3 + 2 + 2 = **7**',7,roll(3,2,2).total);
example(1,'Double Edge shifts Success up to Triumph',3,roll(5,7,0,2).tier);
example(1,'reaches **21**',21,9+7+2+3);
example(1,'3 + 1 − 6 = **−2**',-2,3+1-6);
example(1,'keypad brings the total to **10**',10,roll(6,1,5,-1).total);
example(1,'Her total is now **14**',14,roll(8,1,5).total);
example(2,'spend all 6 to reach 33',33,30+Math.floor(6/2));
example(3,'worth **5 CP**',2,roll(3,3,5,1).tier);
example(3,'earns **2 CP** at 11',1,roll(3,3,5).tier);
example(3,'tends all three this period',3,roll(6,6,5).tier);
example(3,'brings home 1 Ore',1,roll(6,5,-1).tier);
example(3,'Two Food become three Meals',2,roll(7,5,1).tier);
example(3,'**8**. The muffalo',8,roll(5,2,1).total);
example(3,'**16** and logs **50 RP**',16,roll(8,3,5).total);
example(4,'A weak hit deals 6 damage',6,Math.floor(12*roll(2,2,4).tier/2));
example(4,'**12**. He keeps both Medkits',12,roll(3,4,5).total);
example(4,'**6/13** after rest',6,4+2);
example(4,'**13**. | His colony Social action',13,roll(4,4,5).total);
example(4,'**3 HP** and causes one Major Injury',3,Math.max(0,Math.floor(5*1.5)-4));
example(6,'**2 + 2 + 5 = 9 Security**',9,2*buildings.defenses.find(x=>x.id==='wall_stone').defensePoints+
    buildings.defenses.find(x=>x.id==='mini_turret').defensePoints);
example(8,'**41**',41,wealth({tech:{industrial:2},pcs:3,facilities:[buildings.facilities.find(f=>f.id==='barracks')],
    defenses:[{...buildings.defenses.find(f=>f.id==='wall_wood'),quantity:2}]}));
example(9,'advancing from 20 to 23',23,20+3);
const resist=[-1,0,1,2].map(spirit=>{
    let passes=0;
    for(let a=1;a<=10;a++) for(let b=1;b<=10;b++) passes+=a+b+spirit>=13;
    return passes;
});
assert.deepEqual(resist,[28,36,45,55]);

const kitchen=buildings.facilities.find(f=>f.id==='kitchen');
assert.match(kitchen.effect,/first food-related Complication each day/);
const poisonAfter=(red,kitchenReady)=>red===10 && !kitchenReady ? 1:0;
assert.deepEqual([poisonAfter(10,false),poisonAfter(10,true),poisonAfter(10,false),poisonAfter(1,false)],[1,0,1,0]);
assert.deepEqual([4-1,4-1-3,4-2-2],[3,0,0]); // Move and shoot, Aim and Great Bow, or Field Tend and Carry.
assert.equal(roll(7,5,0).tier,2); // numerical Success before a Defense Pool downgrade
assert.deepEqual([1,2,3].map(t=>Math.floor(14*t/2)),[7,14,21]);

const advance=(start,xp,passion)=>{
    let points=start,bank=xp;
    while(points<(passion?40:30)) {
        const cost=points>=30?2:1;
        if(bank<cost) break;
        bank-=cost; points++;
    }
    return [points,bank];
};
assert.deepEqual(advance(30,6,true),[33,0]);
assert.deepEqual(advance(30,6,false),[30,6]);
assert.deepEqual(advance(29,4,true),[31,1]);
assert.deepEqual(advance(39,6,true),[40,4]);
assert.equal(Math.round(10/3*10)/10,3.3);
assert.equal(10/(3+1),2.5);
console.log('Shock Lance resist at Spirit -1, 0, +1, +2: '+resist.join(' / ')+' percent.');
