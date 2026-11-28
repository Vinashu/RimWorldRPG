const assert = require('node:assert/strict');
const {generateCharacter}=require('./lifepath_generator');
const {Storyteller,wealth}=require('./storyteller_sim');
const buildings=require('../data/buildings.json');
const tiers=require('../sheets/js/data-loader');
const game=require('../data/game_data.json');

const renn=generateCharacter({attributes:{Mind:2,Spirit:1,Dexterity:0,Vigor:-1},childhood:6,
    terms:[{career:'Drifter',survival:[6,8],training:['Social','Plants'],event:10}],positive:15,negative:26,
    swap:{from:'Gourmand',to:'Night Owl'},arrival:'Crashlanded'});
assert.deepEqual(renn.traits,['Pessimist','Beautiful','Fast Learner','Night Owl']);
assert.equal(renn.hp,13);
assert.equal(renn.titles.Drifter,'Vagabond');
assert.equal(renn.skills.Plants,5);
const brin={attributes:{Vigor:2,Dexterity:1,Mind:0,Spirit:-1},childhood:8,arrival:'Naked Brutality',positive:33,negative:28,
    terms:[[2,10,2,42],[9,1,3,7],[7,6,2],[5,7,3]].map(([base,red,event,critical],i)=>({
        career:'Drifter',survival:[base,red],training:[i===3?'Plants':'Construction','Social'],
        overflow:[i===3?'Melee':'Plants'],event,critical}))};
for(let copy=0;copy<2;copy++) {
    const b=generateCharacter(brin);
    assert.deepEqual([b.age,b.hp,b.mood,b.xp],[30,19,-1,0]);
    assert.deepEqual([b.skills.Construction,b.skills.Social,b.skills.Plants,b.skills.Crafting,b.skills.Melee],[30,20,15,10,10]);
    assert.deepEqual(b.passions,['Construction']);
    assert.deepEqual(b.traits,['Industrious','Kind','Annoying Voice','Iron-Willed','Jealous']);
    assert.equal(b.titles.Drifter,'Traveler');
}
for(const [name,first,second] of [['Cassandra',6,11],['Phoebe',11,21],['Randy',3,5]]) {
    const st=new Storyteller(name,undefined,()=>5);
    assert.equal(st.next,first);
    const dates=[];while(st.day<second) {const e=st.dailyUpdate();if(e.scheduled) dates.push(e.day);}
    assert.deepEqual(dates,[first,second]);
}
const base={tech:{industrial:2},pcs:3,facilities:[buildings.facilities.find(x=>x.id==='barracks')],defenses:[{wealthPoints:.5,quantity:2}]};
assert.equal(wealth(base),41);
base.facilities.push(buildings.power[0]);base.powered=1;
assert.equal(wealth(base),53);
assert.equal(tiers.getWealthTier(game,24.5).name,'Stable');
console.log('Fixed Renn, repeated Brin, all calendars and colony Wealth passed.');
