const DATA = require('../data/lifepath.json');

const conflicts = [
    ['Beautiful','Pretty','Ugly','Staggeringly Ugly'], ['Sanguine','Optimist','Pessimist','Depressive'],
    ['Fast Learner','Slow Learner'], ['Neurotic','Very Neurotic'], ['Steadfast','Iron-Willed'],
    ['Fast Walker','Jogger','Slowpoke'], ['Chemical Interest','Chemical Fascination','Teetotaler'],
    ['Teetotaler','Addicted'], ['Body Purist','Prostophile','Transhumanist'],
    ['Psychic Sensitive','Psychically Dull','Psychically Deaf']
];

function generateCharacter(options = {}) {
    const die = options.die || (sides => 1 + Math.floor(Math.random() * sides));
    const pick = list => list[die(list.length)-1];
    const allSkills = Object.values(DATA.skills).flat();
    const values = [2,1,0,-1];
    const c = {
        attributes: options.attributes ? {...options.attributes} : Object.fromEntries(DATA.attributes.map(attr =>
            [attr, values.splice(die(values.length)-1, 1)[0]])),
        skills: Object.fromEntries(allSkills.map(s => [s,0])), traits: [], passions: [], scars: [],
        titles: {}, history: [], equipmentAndInjuries: [], age: 14, xp: 0, stress: 0
    };
    const rolledTraits = new Set();
    const counts = new Map();
    const promotions = {};
    const usable = s => !(s === 'Intellectual' && c.traits.includes('Wild'));
    const legal = t => !c.traits.includes(t) && !conflicts.some(group =>
        group.includes(t) && c.traits.some(other => group.includes(other)));
    function named(t) {
        if (t && legal(t)) c.traits.push(t);
    }
    function draw(table, face) {
        const candidates = table.filter(t => t.name !== "Player's Choice" && legal(t.name));
        if (!candidates.length) return;
        const weighted = table.flatMap(t => Array(t.range[1]-t.range[0]+1).fill(t.name))
            .filter(t => t === "Player's Choice" || legal(t));
        let t = face && table.find(t => t.range[0]<=face && face<=t.range[1])?.name;
        if (!t || (t !== "Player's Choice" && !legal(t))) t = pick(weighted);
        const chosen = t === "Player's Choice" ? pick(candidates).name : t;
        named(chosen);
        rolledTraits.add(chosen);
    }
    function gain(skill, points, career = [], prefer = []) {
        let target = skill;
        while (points > 0) {
            const open = s => usable(s) && c.skills[s] < 30;
            if (!open(target)) {
                const local = career.filter(open);
                const candidates = local.length ? local : allSkills.filter(open);
                if (!candidates.length) return;
                target = prefer.find(s => candidates.includes(s)) || pick(candidates);
            }
            const assigned = Math.min(points, 30-c.skills[target]);
            c.skills[target] += assigned;
            points -= assigned;
        }
    }
    const childhood = DATA.childhoods[(options.childhood || die(10))-1];
    c.history.push(childhood.name);
    named(childhood.trait);
    for (const [key,value] of Object.entries(childhood.bonuses)) {
        if (DATA.attributes.includes(key)) c.attributes[key] += value;
        else gain(key,value);
    }
    const terms = options.terms || Array.from({length:die(4)},()=>({}));
    for (const t of terms) {
        const name = t.career || pick(Object.keys(DATA.careers));
        const career = DATA.careers[name];
        const [base,red] = t.survival || [die(10),die(10)];
        const total = base + red + c.attributes[career.survival_attr];
        if (total >= 12) {
            promotions[name]=(promotions[name] || 0)+1;
            c.titles[name]=career.titles[promotions[name]-1];
        } else if (t.addiction && legal('Addicted')) {
            named('Addicted'); c.addiction=t.addiction;
        } else c.scars.push('Painful Scar');
        if (red === 1) draw(DATA.negative_traits,t.critical);
        if (red === 10) draw(DATA.positive_traits,t.critical);
        const eligible=career.skills.filter(s=>usable(s) && c.skills[s]<30);
        let training=t.training;
        if (!training) {
            const first=pick(eligible.length ? eligible : career.skills);
            const remaining=eligible.filter(s=>s!==first);
            training=[first,pick(remaining.length ? remaining : career.skills.filter(s=>s!==first))];
        }
        for (const s of training) gain(s,5,career.skills,t.overflow);
        const face=t.event || die(10);
        const e=career.events.find(e=>face>=e.range[0] && face<=e.range[1]);
        const key=name+' / '+e.name;
        const visit=counts.get(key) || 0;
        counts.set(key,visit+1);
        const stage=e.stages[visit];
        named(stage.trait);
        if (stage.skill) gain(stage.skill,stage.skillGain,career.skills,t.overflow);
        if (stage.allSkills) for (const s of career.skills) gain(s,stage.skillGain,career.skills,t.overflow);
        const passion=usable(stage.passion) ? stage.passion : career.skills.find(s=>usable(s) && !c.passions.includes(s));
        if (passion && !c.passions.includes(passion)) c.passions.push(passion);
        if (e.range[0]===1 || e.range[0]===10) {
            if (!stage.trait) c.equipmentAndInjuries.push(stage.effect);
        }
        c.age+=4;
        c.history.push({age:c.age,career:name,base,red,total,training,event:face,visit:visit+1,effect:stage.effect});
    }
    draw(DATA.positive_traits,options.positive);
    draw(DATA.negative_traits,options.negative);
    if (options.swap && rolledTraits.has(options.swap.from) && legal(options.swap.to) &&
        DATA.mixed.includes(options.swap.to)) {
        c.traits[c.traits.indexOf(options.swap.from)]=options.swap.to;
    }
    if (c.traits.includes('Addicted') && !c.addiction) c.addiction='Smokeleaf';
    c.hp=c.maxHP=15+2*c.attributes.Vigor;
    const moods={Pessimist:-4,Optimist:4,Depressive:-8,Sanguine:8,Dull:10};
    c.mood=c.traits.reduce((n,t)=>n+(moods[t]||0),-c.scars.length);
    c.arrival=options.arrival || pick(Object.keys(DATA.arrivals));
    c.colony=DATA.arrivals[c.arrival];
    if (c.arrival==='Naked Brutality') c.equipmentAndInjuries=c.equipmentAndInjuries.filter(
        item=>/\b(lose|lost|crushed|bionic|prosthetic|cannot speak)\b/i.test(item));
    return c;
}

if (require.main === module) console.log(JSON.stringify(generateCharacter(),null,2));
module.exports={generateCharacter};
