const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const names = fs.readdirSync(path.join(root, 'chapters')).filter(file => /^chapter_\d+/.test(file)).sort();
const data = Object.fromEntries(['weapons','armor','items','buildings','bestiary','game_data','events','lifepath'].map(name => [name,require('../data/'+name+'.json')]));
const clean = value => value.replace(/[*_]/g,'').trim();
const slug = value => value.toLowerCase().replace(/[^\w -]/g,'').replace(/ /g,'-');
const tableRows = text => text.split('\n').filter(line=>line.startsWith('|')).map(line=>line.trim().split('|').slice(1,-1).map(clean));
function audit(pages, glossary, readme) {
    const problems = [];
    const fail = (rule, where, reason) => problems.push({rule, where, reason});
    const terms = new Set([...glossary.matchAll(/^\s*- term:\s*(.+?)\s*$/gm)].map(m=>m[1].replace(/^["']|["']$/g,'').replace(/ \([A-Z]+\)$/,'')));
    const anchors = pages.map(text=>new Set([...text.matchAll(/^#{2,6} (.+)$/gm)].map(m=>slug(m[1]))));
    const cast = pages[0].split('Cast of examples')[1]?.split('\n###')[0] || '';
    const pregens = {};
    for(const m of pages[8].matchAll(/^### (\w+) [^\n]+\n(!\[.*?\n)?\*\*Attributes\*\*: (.+)\n\*\*HP\*\*: (\d+)\n\*\*Skills\*\*: (.+)\n\*\*Trait\*\*: ([\w-]+)/gm)) {
        const values = Object.fromEntries([...(m[3]+', '+m[5]).matchAll(/(\w+) ([+-]?\d+)/g)].map(v=>[v[1],Number(v[2])]));
        pregens[m[1]] = values;
        if (!cast.includes(m[1]) || 15+2*values.Vigor!==Number(m[4])) fail('R-CAST',m[1],'cast or HP');
    }
    if(Object.keys(pregens).length!==5) fail('R-CAST',names[8],'expected five pregen stat lines');
    for (const [i,source] of pages.entries()) {
        const text=source.replace(/\[Art:[\s\S]*?\]/gi,'');
        for(const [idx,line] of text.split('\n').entries()) {
            const where=names[i]+':'+(idx+1);
            for(const [rule,pat] of [
                ['R-NOTATION',/\+[12] (?:Edge|Bane)\b|Edge \(\+2\)|scatter on miss|Critical (?:Failure|Success)/i],
                ['R-TERMS',/\b(?:Crafting Points|Defense Points|Bio Dmg|LMG|Hauling|Midday|Dusk|Dawn)\b/]
            ]) if(pat.test(line)) fail(rule,where,line.match(pat)[0]);
            if(/\bfail(?:s|ed|ure)?\b/i.test(line) && !/fixed.dc|\bDC\b|Term Survival|Survival roll|Shock Lance|^\| Procedure/i.test(line)) fail('R-FAIL',where,line.slice(0,90));
            if(i===8 && /Quickstart Variant|Reroll either die|light rule|Mental Break Trigger|Quickstart overrides/i.test(line)) fail('R-QS',where,line);
            for(const m of line.matchAll(/\]\((chapter_\d+[^)#]*\.md)(?:#([^)]+))?\)/g)) {
                const target=names.indexOf(m[1]);
                if(target<0 || (m[2] && !anchors[target].has(m[2]))) fail('R-LINKS',where,m[0]);
            }
            const plain=clean(line);
            // A named participant taking a roll in an example must have a cast entry.
            for(const match of plain.matchAll(/(?:^|[.!?]\s+)([A-Z][a-z]+) (?:rolls|pushes|performs|plans|fires|braces|tries to pick|finishes a|replaces a)\b/g)) {
                if(!cast.includes(match[1]) && !['She','He','They'].includes(match[1])) fail('R-CAST',where,match[1]);
            }
            for(const m of clean(line).matchAll(/\b(Marla|Ivo|Sana|Oren|Tess)(?:'s|’s| has| uses| rolls| with)\s+(Vigor|Dexterity|Mind|Spirit|Shooting|Construction|Intellectual|Medical|Animals|Crafting|Cooking|Social|Melee|Artistic|Mining|Plants)\s+([+-]?\d+)/g)) {
                const value=pregens[m[1]]?.[m[2]] ?? 0;
                if((m[3].startsWith('+') && value>=10 ? Math.floor(value/10) : value)!==Number(m[3])) fail('R-CAST',where,m[0]);
            }
        }
        for(const para of text.split(/\n\s*\n/)) {
            if(/^[|#!<]/.test(para.trim())) continue;
            for(const entry of para.split(/\n(?=\s*(?:[-*] |\d+\. |[#|]))/)) {
                const words=entry.replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').trim().split(/\s+/).length;
                if(words>120) fail('R-LEN',names[i],words+' words: '+entry.slice(0,65));
            }
        }
    }
    for(const term of ['Edge','Bane','Aid','Panic Check','Mental Break Threshold','Construction Points','Defense Pool','Defense Wealth','Concussion','Predator','Carry Off','Captive','Signal Console','Condition Bane','Cabin Fever','Burning Passion','Frenzy','Chain','Incapable','Burning','Catharsis']) {
        if(!terms.has(term)) fail('R-TERMS','glossary',term);
    }
    const seen = new Map();
    for(const row of tableRows(pages[1]).filter(r=>/^\d{2}[-–]\d{2}$/.test(r[0]) && r.length===3)) {
        const effect=row[2].toLowerCase().replace(/[^a-z0-9]/g,'');
        if(seen.has(effect) && seen.get(effect)!==row[1]) fail('R-DUP',names[1],row[1]+' = '+seen.get(effect));
        seen.set(effect,row[1]);
    }
    const rows=pages.map(tableRows);
    function fields(i,name,expected,more) {
        const row=rows[i].find(r=>r[0]===name && (name!=='Component' || r.length===5) && r.length>=Math.max(...Object.keys(expected).map(Number))+1);
        if(!row) { fail('R-TABLES',names[i],'missing '+name); return; }
        for(const [column,want] of Object.entries(expected)) {
            const cell=row[column];
            const actual=typeof want==='number' ? (/^[-—]$/.test(cell) ? 0 : Number((cell.match(/^[+-]?\d+(?:\.\d+)?/)||[])[0])) : cell;
            if(actual!==want) fail('R-TABLES',names[i],name+' column '+column+' reads '+cell+'; expected '+want);
        }
        if(more) more(row);
    }
    for(const [group,items] of Object.entries(data.weapons)) for(const w of items) {
        const ranged=group==='ranged', grenade=group==='grenades';
        const cols = ranged ? {1:w.damage,3:w.ap,4:w.marketValue,6:w.cp} : {2:w.ap,3:w.marketValue,5:w.cp};
        if(!grenade || w.damage) cols[1]=w.damage;
        fields(4,w.name,cols,row=>{
            if(ranged && !row[2].toLowerCase().startsWith(w.band)) fail('R-TABLES',names[4],w.name+' band');
            if(!grenade) for(const tag of w.tags) if(!row.at(-1).includes(tag)) fail('R-TABLES',names[4],w.name+' tag '+tag);
        });
    }
    for(const a of data.armor.apparel) fields(4,a.name,{1:a.rating,2:a.speedPenalty,3:a.marketValue,5:a.cp});
    for(const a of [...data.items.meals,...data.items.medicine.slice(0,2),...data.items.components]) {
        fields(4,a.name.replace(/^(Herbal|Industrial) Medicine$/,'Medicine ($1)'),{1:a.marketValue,...(a.cp?{3:a.cp}:{})});
    }
    for(const a of data.items.bionics) fields(4,a.name,{1:a.marketValue,2:a.effect});
    for(const a of data.items.medicine) fields(4,a.name,{1:a.tier,2:a.marketValue});
    for(const a of data.items.utility) fields(4,a.name,{1:a.ap,2:a.marketValue});
    for(const a of data.items.drugs) fields(4,a.name+' ('+a.marketValue+')',{1:a.effect});
    for(const a of data.buildings.facilities) fields(5,a.name,{1:a.cp,4:a.effect});
    for(const a of data.buildings.power) fields(5,a.name,{2:a.cp});
    for(const a of data.buildings.defenses) fields(5,a.name,{1:a.cp,3:a.hp || 0,4:a.defensePoints});
    for(const a of Object.values(data.game_data.techCategories)) fields(5,a.name,{1:'1–'+a.maxLevel,2:a.rpCostMultiplier});
    const weapons=Object.values(data.weapons).flat();
    for(const c of Object.values(data.bestiary).flat()) {
        const a=c.attack || weapons.find(w=>w.id===c.weapons[0]);
        fields(6,c.name,{1:Object.values(c.attributes).join(' / '),2:c.hp,3:c.armor,7:c.threat,8:c.attackMod},row=>{
            if(!row[4].toLowerCase().includes('('+a.damage+' / '+(a.band || 'melee')+' / '+a.ap+')')) fail('R-TABLES',names[6],c.name+' attack');
        });
    }
    for(const grade of ['minor','major','extreme']) {
        const section=pages[7].split('### '+grade[0].toUpperCase()+grade.slice(1)+' Events')[1]?.split('**Edge cases**')[0] || '';
        const actual=tableRows(section).filter(r=>/^\d+$/.test(r[0])).map(r=>r[1]);
        if(JSON.stringify(actual)!==JSON.stringify(data.events[grade])) fail('R-TABLES',names[7],grade+' events');
    }
    for(const f of fs.readdirSync(__dirname,{withFileTypes:true}).filter(e=>e.isFile())) if(!readme.includes('scripts/'+f.name)) fail('R-README','README.md',f.name);
    return problems;
}

const pages=names.map(n=>read('chapters/'+n));
const glossary=read('glossary/glossary.yml'), readme=read('README.md');
const errors=audit(pages,glossary,readme);
if(errors.length) {
    for(const e of errors) console.error(e.rule+' '+e.where+' '+e.reason);
    process.exitCode=1;
} else {
    const probes={
        'R-NOTATION':[0,'scatter on miss'], 'R-FAIL':[3,'You fail the task.'],
        'R-TERMS':[5,'Defense Points'], 'R-QS':[8,'Reroll either die'],
        'R-LINKS':[1,'[test](chapter_01_core.md#missing)'], 'R-CAST':[2,'Marla has Construction 80. Zora rolls a check.'],
        'R-LEN':[1,Array(121).fill('word').join(' ')],
        'R-DUP':[1,'| 01-03 | Probe A | Same effect here. |\n| 04-06 | Probe B | Same effect here. |'],
    };
    for(const [rule,[i,addition]] of Object.entries(probes)) {
        const changed=[...pages]; changed[i]+='\n\n'+addition;
        assert.ok(audit(changed,glossary,readme).some(e=>e.rule===rule),rule);
    }
    const changed=[...pages];changed[4]=changed[4].replace('| **Knife** | 3 |','| **Knife** | 99 |');
    assert.ok(audit(changed,glossary,readme).some(e=>e.rule==='R-TABLES'));
    assert.ok(audit(pages,glossary,'').some(e=>e.rule==='R-README'));
    console.log('Chapter tables, cast, terminology, links, paragraph length, tool inventory and ten negative controls passed.');
}
