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
        const checkbox={checked:false};
        return {dataset:{skill:m[1]},parentElement:{querySelector:()=>checkbox},nextElementSibling:{nextElementSibling:{}}};
    });
    const context = vm.createContext({
        document:{readyState:'loading',getElementById:id=>fields.get(id),querySelectorAll:()=>skills,addEventListener(){}},
        window:{},console,setTimeout(){},clearTimeout(){}
    });
    vm.runInContext(source('js/'+name+'.js'),context);
    return {fields,context,skills};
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
        assert.equal(input.parentElement.querySelector().checked,c.passions.includes(input.dataset.skill));
    }
    for(const [mood,want] of [[-8,4],[-4,5],[0,6],[4,7],[8,8]]) {
        get('threshold-offset').value=0;get('mood').value=mood;
        character.context.updateThreshold();assert.equal(get('threshold').textContent,want);
    }
    const skill=character.skills[0];
    skill.parentElement.querySelector().checked=true; skill.value=40;
    character.context.updateSkillMod(skill);
    skill.parentElement.querySelector().checked=false;
    character.context.updateSkillMod(skill);
    assert.equal(skill.value,40);
    assert.equal(skill.nextElementSibling.nextElementSibling.textContent,'At cap');
    skill.value=25;character.context.updateSkillMod(skill);
    assert.equal(skill.nextElementSibling.nextElementSibling.textContent,'5 to next step');
    console.log('Sheet defaults, Wealth tiers, Mood bands, lifepath import and Passion cap passed.');
}
main().catch(error=>{console.error(error);process.exitCode=1;});
