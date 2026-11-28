const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {generateCharacter} = require('./lifepath_generator');
const {seedDie} = require('./storyteller_sim');
const source = file => fs.readFileSync(path.join(__dirname,'../sheets',file),'utf8');
function sheet(name) {
    const html=source(name+'.html');
    const fields = new Map();
    for(const m of html.matchAll(/<([\w-]+)\b([^<>]*?\bid="([^"]+)"[^<>]*)>([^<>]*)/g)) {
        fields.set(m[3],{value:m[2].match(/\bvalue="([^"]*)"/)?.[1] || '',textContent:m[4].trim(),style:{}});
    }
    const skills = [...html.matchAll(/data-skill="(\w+)"/g)].map(m=>{
        const boxes={'.passion':{checked:false},'.burning':{checked:false}};
        const classes=new Set();
        return {dataset:{skill:m[1]},parentElement:{querySelector:selector=>boxes[selector],
            classList:{toggle:(c,on)=>on?classes.add(c):classes.delete(c),contains:c=>classes.has(c)}},nextElementSibling:{nextElementSibling:{}}};
    });
    const banes=[...html.matchAll(/class="condition-bane" value="(\w+)"/g)].map(m=>({value:m[1],checked:false}));
    const lists={'.skill-points':skills,'.condition-bane':banes};
    const context = vm.createContext({
        document:{readyState:'loading',getElementById:id=>fields.get(id),querySelectorAll:selector=>lists[selector]||[],querySelector:()=>null,addEventListener(){}},
        window:{},console,setTimeout(){},clearTimeout(){}
    });
    vm.runInContext(source('js/'+name+'.js'),context);
    return {fields,context,skills,banes};
}
async function main() {
    const base=sheet('base_sheet');
    const expected=['wealth-score-display','total-wealth-score','raid-preview','raid-points','tech-total','col-total'].map(id=>[id,base.fields.get(id).textContent]);
    base.context.window.calculateWealth();
    for(const [id,value] of expected) assert.equal(String(base.fields.get(id).textContent),value,id);
    assert.equal(Number(base.fields.get('wealth-score-display').textContent),38);
    base.fields.get('tech-med').value=5;
    base.context.window.calculateWealth();
    assert.equal(Number(base.fields.get('wealth-score-display').textContent),40);

    const character=sheet('character_sheet');
    const c=generateCharacter({die:seedDie(314)});
    await character.context.importLifepath({target:{files:[{text:async()=>JSON.stringify(c)}]}});
    const get=id=>character.fields.get(id);
    assert.equal(get('import-status').textContent,'Character imported.');
    assert.equal(Number(get('current-hp').value),c.hp);
    assert.equal(Number(get('max-hp').textContent),c.maxHP);
    assert.equal(get('incapable').value,c.incapableOf.join(', '));
    assert.equal(character.skills.length,12);
    for(const input of character.skills) {
        assert.equal(input.value,c.skills[input.dataset.skill]);
        assert.equal(input.parentElement.querySelector('.passion').checked,c.passions.includes(input.dataset.skill));
        assert.equal(input.parentElement.querySelector('.burning').checked,(c.burning||[]).includes(input.dataset.skill));
    }
    for(const [mood,want] of [[-8,4],[-6,4],[-4,5],[-2,5],[-1,6],[0,6],[1,6],[2,7],[4,7],[6,8],[8,8]]) {
        get('threshold-offset').value=0;get('mood').value=mood;
        character.context.updateThreshold();assert.equal(get('threshold').textContent,want);
    }
    // Passion work raises today's Mood before the band lookup (ch4): Mood 1 + Burning work 2 = 3, threshold 7.
    get('mood').value=1; get('passion-today').value=2; character.context.updateThreshold();
    assert.equal(get('effective-mood').textContent,3); assert.equal(get('threshold').textContent,7);
    get('passion-today').value=0;
    // Condition Banes cap at one Bane however many are marked.
    assert.deepEqual(character.banes.map(b=>b.value),['Pain','Fatigued','Withdrawal','Chain']);
    character.banes.forEach(b=>{b.checked=true;});
    assert.equal(vm.runInContext('conditionBanes().banes',character.context),1);
    vm.runInContext('updateConditionBanes()',character.context);
    assert.match(get('condition-banes').textContent,/= one Bane/);
    // Incapable groups follow lifepath.json (Skilled Labor bars five skills, Dumb Labor none).
    const lifepath=JSON.parse(fs.readFileSync(path.join(__dirname,'../data/lifepath.json'),'utf8'));
    character.context.groups=lifepath.incapableGroups;
    vm.runInContext('incapableGroups = groups',character.context);
    assert.deepEqual([...vm.runInContext("skillsForGroups('skilled labor, Dumb Labor').barred",character.context)].sort(),
        ['Construction','Cooking','Crafting','Mining','Plants']);
    assert.deepEqual([...vm.runInContext("skillsForGroups('Wizardry').unknown",character.context)],['Wizardry']);
    get('incapable').value='Violent'; character.context.applyIncapable();
    assert.deepEqual(character.skills.filter(s=>s.parentElement.classList.contains('incapable')).map(s=>s.dataset.skill).sort(),['Melee','Shooting']);
    assert.equal(get('incapable-skills').textContent,'Melee, Shooting');
    // Burning Passion and a named drug survive the lifepath import.
    const b=generateCharacter({die:seedDie(77),terms:[{},{},{}]});
    b.burning=[b.passions[0]]; b.addiction='Go-Juice'; if(!b.traits.includes('Addicted')) b.traits.push('Addicted');
    await character.context.importLifepath({target:{files:[{text:async()=>JSON.stringify(b)}]}});
    assert.equal(get('import-status').textContent,'Character imported.');
    const burningSkill=character.skills.find(s=>s.dataset.skill===b.passions[0]);
    assert.equal(burningSkill.parentElement.querySelector('.burning').checked,true);
    assert.equal(burningSkill.parentElement.querySelector('.passion').checked,true);
    assert.match(get('traits').value,/Addicted \(Go-Juice\)/);
    assert.equal(get('status').value,'Ready');
    const skill=character.skills[0];
    skill.parentElement.querySelector('.burning').checked=false;
    skill.parentElement.querySelector('.passion').checked=true; skill.value=40;
    character.context.updateSkillMod(skill);
    skill.parentElement.querySelector('.passion').checked=false;
    character.context.updateSkillMod(skill);
    assert.equal(skill.value,40);
    assert.equal(skill.nextElementSibling.nextElementSibling.textContent,'At cap');
    skill.value=25;character.context.updateSkillMod(skill);
    assert.equal(skill.nextElementSibling.nextElementSibling.textContent,'5 to next step');
    // A Burning Passion alone also lifts the cap to 40.
    skill.parentElement.querySelector('.burning').checked=true; skill.value=38; character.context.updateSkillMod(skill);
    assert.equal(skill.value,38); assert.equal(Number(skill.max),40);
    skill.parentElement.querySelector('.burning').checked=false;
    // Base sheet: a wrecked facility leaves Wealth (ch8 Losing the field) and the tech cards show the ch6 RP rate.
    const bs=fs.readFileSync(path.join(__dirname,'../sheets/js/base_sheet.js'),'utf8');
    assert.match(bs,/if \(facility\.wrecked\) return sum;/);
    assert.match(bs,/Level × \$\{rate\}/);
    assert.doesNotMatch(bs,/researchCost|tech\.description/);
    console.log('Sheet defaults, Wealth tiers, Mood bands, Passion and Burning, Incapable groups, Condition Bane cap, lifepath import and Passion cap passed.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
