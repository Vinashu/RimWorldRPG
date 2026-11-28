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
        skills: Object.fromEntries(allSkills.map(s => [s,0])), traits: [], passions: [], burning: [], scars: [], incapableOf: [],
        titles: {}, history: [], mishaps: [], gear: [], equipmentAndInjuries: [], age: 14, xp: 0, stress: 0
    };
    const rolledTraits = new Set();
    const counts = new Map();
    const promotions = {};
    const usable = s => !(s === 'Intellectual' && c.traits.includes('Wild')) &&
        !c.incapableOf.some(group => DATA.incapableGroups[group].includes(s));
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
    function passion(skill) {
        // ch2 Passions: a new Passion is Interested; marking it again makes it Burning.
        if (!skill) return;
        if (!c.passions.includes(skill)) c.passions.push(skill);
        else if (!c.burning.includes(skill)) c.burning.push(skill);
    }
    function drug(face) {
        return DATA.addictionDrugs[(face || die(6))-1];
    }
    function checkIncapable(group, face, careerSkills=[]) {
        if ((face ?? die(6)) !== 6 || c.incapableOf.includes(group)) return;
        c.incapableOf.push(group);
        for (const skill of DATA.incapableGroups[group]) {
            const points = c.skills[skill];
            c.skills[skill]=0;
            if (points) gain(skill,points,careerSkills);
        }
    }
    const childhood = DATA.childhoods[(options.childhood || die(10))-1];
    c.history.push(childhood.name);
    named(childhood.trait);
    checkIncapable(childhood.incapableOf,options.childhoodTag);
    for (const [key,value] of Object.entries(childhood.bonuses)) {
        if (DATA.attributes.includes(key)) c.attributes[key] += value;
        else gain(key,value);
    }
    // Creation Passion 1: a skill the childhood gave points to (most points first), else any usable skill.
    const childSkills = Object.keys(childhood.bonuses).filter(k => !DATA.attributes.includes(k) && usable(k))
        .sort((a,b) => childhood.bonuses[b]-childhood.bonuses[a]);
    passion(options.childhoodPassion || childSkills[0] || allSkills.find(usable));
    const terms = options.terms || Array.from({length:die(4)},()=>({}));
    function age(term, choices = []) {
        if (term >= 3 && !c.traits.includes('Great Memory')) {
            for (let i=0; i<5; i++) {
                const open = allSkills.filter(skill=>c.skills[skill]>0);
                if (!open.length) break;
                const skill = choices.find(s=>open.includes(s)) || pick(open);
                c.skills[skill]--;
            }
        }
        c.age += 4;
    }
    for (const [index, t] of terms.entries()) {
        const name = t.career || pick(Object.keys(DATA.careers));
        const career = DATA.careers[name];
        if (index===0) checkIncapable(career.incapableOf,options.careerTag,career.skills);
        const [base,red] = t.survival || [die(10),die(10)];
        const total = base + red + c.attributes[career.survival_attr];
        if (total >= 12) {
            promotions[name]=(promotions[name] || 0)+1;
            c.titles[name]=career.titles[promotions[name]-1];
        }
        let mishap;
        if (total < 12) {
            mishap = DATA.mishaps[(t.mishap || die(6))-1];
            c.mishaps.push(mishap);
            // Mishap 5-6: Addicted only on a further red 6-10, otherwise a Painful Scar.
            const hooked = mishap === 'Addiction' && legal('Addicted') && (t.addictionRoll || die(10)) >= 6;
            if (mishap === 'Painful Scar' || (mishap === 'Addiction' && !hooked)) c.scars.push('Painful Scar');
            else if (mishap === 'Addiction') { named('Addicted'); c.addiction=t.addiction || drug(t.drugRoll); }
            else if (mishap === 'Injury') {
                const injury = ['Bleeding','Bleeding','Bleeding','Stunned','Slowed','Concussion','Lung damage','Heart damage','Eye or ear loss','Severed part'][die(10)-1];
                const part = injury==='Severed part' ? ': '+pick(['hand','arm','leg','head injury']) : '';
                c.equipmentAndInjuries.push('Healed wound: '+injury+part);
            }
        }
        if (red === 10) draw(DATA.negative_traits,t.critical);
        if (red === 1) draw(DATA.positive_traits,t.critical);
        const eligible=career.skills.filter(s=>usable(s) && c.skills[s]<30);
        let training=t.training;
        if (!training) {
            const first=pick(eligible.length ? eligible : career.skills);
            const remaining=eligible.filter(s=>s!==first);
            training=[first,pick(remaining.length ? remaining : career.skills.filter(s=>s!==first))];
        }
        for (const s of training) gain(s,5,career.skills,t.overflow);
        // Creation Passion 2: one of the two skills trained in the first term.
        if (index===0) passion(options.careerPassion || training.find(usable));
        if (mishap === 'Discharged') {
            age(index+1, t.aging);
            c.history.push({age:c.age, career:name, base, red, total, training, mishap});
            break;
        }
        const face=t.event || die(10);
        const e=career.events.find(e=>face>=e.range[0] && face<=e.range[1]);
        const key=name+' / '+e.name;
        const visit=counts.get(key) || 0;
        counts.set(key,visit+1);
        const stage=e.stages[visit];
        named(stage.trait);
        if (stage.itemId) c.gear.push(stage.itemId);
        if (stage.skill) gain(stage.skill,stage.skillGain,career.skills,t.overflow);
        if (stage.allSkills) for (const s of career.skills) gain(s,stage.skillGain,career.skills,t.overflow);
        passion(stage.passion && (usable(stage.passion) ? stage.passion : career.skills.find(s=>usable(s) && !c.passions.includes(s))));
        if (e.range[0]===1 || e.range[0]===10) {
            if (!stage.trait) c.equipmentAndInjuries.push(stage.effect);
        }
        age(index+1, t.aging);
        c.history.push({age:c.age,career:name,base,red,total,training,event:face,visit:visit+1,effect:stage.effect});
    }
    draw(DATA.positive_traits,options.positive);
    draw(DATA.negative_traits,options.negative);
    if (options.swap && rolledTraits.has(options.swap.from) && legal(options.swap.to) &&
        DATA.mixed.includes(options.swap.to)) {
        c.traits[c.traits.indexOf(options.swap.from)]=options.swap.to;
    }
    if (c.traits.includes('Addicted') && !c.addiction) c.addiction=options.drug || drug(options.drugRoll);
    c.wounds=c.equipmentAndInjuries.filter(note=>/^(healed wound:|lose |crushed )/i.test(note));
    c.hp=c.maxHP=15+2*c.attributes.Vigor;
    const moods={Pessimist:-4,Optimist:4,Depressive:-8,Sanguine:8,Dull:4,Neurotic:-4,'Very Neurotic':-8};
    c.mood=c.traits.reduce((n,t)=>n+(moods[t]||0),-c.scars.length);
    c.arrival=options.arrival || pick(Object.keys(DATA.arrivals));
    c.colony=DATA.arrivals[c.arrival];
    if (c.arrival==='Naked Brutality') c.gear=c.gear.filter(id=>require('../data/items.json').bionics.some(item=>item.id===id));
    else if (c.addiction) c.gear.push(c.addiction.toLowerCase().replace(/[^a-z]+/g,'_')+'_x'+DATA.addictionStartingDoses);
    if (c.arrival==='Naked Brutality') c.equipmentAndInjuries=c.equipmentAndInjuries.filter(
        item=>item.startsWith('Healed wound:') || /\b(lose|lost|crushed|bionic|prosthetic|peg leg|denture|cannot speak)\b/i.test(item));
    return c;
}

if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length && (args.length!==2 || args[0]!=='--terms' || !/^[1-4]$/.test(args[1]))) {
        console.error('Usage: node scripts/lifepath_generator.js [--terms 1..4]'); process.exitCode=2;
    } else {
        const options = args.length ? {terms:Array.from({length:Number(args[1])},()=>({}))} : {};
        console.log(JSON.stringify(generateCharacter(options),null,2));
    }
}
module.exports={generateCharacter};
