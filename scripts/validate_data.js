#!/usr/bin/env node

/**
 * Data Validation Script for RimWorld RPG JSON Files
 * Validates all JSON files in the /data directory
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const ERRORS = [];
const WARNINGS = [];

// Color codes for terminal output
const colors = {
    reset: '\x1b[0m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function error(message) {
    ERRORS.push(message);
    log(`✗ ERROR: ${message}`, 'red');
}

function warn(message) {
    WARNINGS.push(message);
    log(`⚠ WARNING: ${message}`, 'yellow');
}

function success(message) {
    log(`✓ ${message}`, 'green');
}

function validateJSON(filePath) {
    const fileName = path.basename(filePath);
    log(`\nValidating ${fileName}...`, 'blue');

    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(content);
        success(`${fileName} is valid JSON`);
        return data;
    } catch (err) {
        error(`${fileName} has invalid JSON: ${err.message}`);
        return null;
    }
}

function checkForDuplicateIds(data, fileName, category) {
    if (!data[category] || !Array.isArray(data[category])) {
        return;
    }

    const ids = new Set();
    const duplicates = [];

    data[category].forEach((item, index) => {
        if (!item.id) {
            warn(`${fileName}: ${category}[${index}] is missing 'id' field`);
            return;
        }

        if (ids.has(item.id)) {
            duplicates.push(item.id);
        } else {
            ids.add(item.id);
        }
    });

    if (duplicates.length > 0) {
        error(`${fileName}: Duplicate IDs in ${category}: ${duplicates.join(', ')}`);
    } else {
        success(`${fileName}: No duplicate IDs in ${category}`);
    }
}

function validateWeapons(data) {
    const requiredFields = ['id', 'name', 'damage', 'ap', 'marketValue'];

    ['melee', 'ranged', 'grenades'].forEach(category => {
        if (!data[category]) {
            warn(`weapons.json: Missing '${category}' category`);
            return;
        }

        checkForDuplicateIds(data, 'weapons.json', category);

        data[category].forEach((weapon, index) => {
            requiredFields.forEach(field => {
                if (weapon[field] === undefined) {
                    warn(`weapons.json: ${category}[${index}] (${weapon.name || 'unnamed'}) missing '${field}'`);
                }
            });
        });
    });
}

function validateArmor(data) {
    if (!data.apparel) {
        error('armor.json: Missing apparel array');
        return;
    }

    checkForDuplicateIds(data, 'armor.json', 'apparel');

    const requiredFields = ['id', 'name', 'rating', 'marketValue'];
    data.apparel.forEach((item, index) => {
        requiredFields.forEach(field => {
            if (item[field] === undefined) {
                warn(`armor.json: apparel[${index}] (${item.name || 'unnamed'}) missing '${field}'`);
            }
        });
    });
}

function validateItems(data) {
    ['medicine', 'drugs', 'bionics', 'utility', 'meals', 'components'].forEach(category => {
        if (data[category]) {
            checkForDuplicateIds(data, 'items.json', category);
        }
    });
}

function validateBuildings(data) {
    ['facilities', 'power', 'defenses'].forEach(category => {
        if (data[category]) {
            checkForDuplicateIds(data, 'buildings.json', category);
        } else {
            warn(`buildings.json: Missing '${category}' category`);
        }
    });
}

function validateBestiary(data) {
    const caps = {Grunt:2, Regular:3, Veteran:4, Elite:5, Boss:6};
    for (const creature of Object.values(data).flat()) {
        if (!(creature.threat in caps) || !Number.isInteger(creature.attackMod) ||
            creature.attackMod > caps[creature.threat]) error('Invalid attack modifier for '+creature.name);
    }
    ['animals', 'insects', 'mechanoids', 'humans'].forEach(category => {
        if (data[category]) {
            checkForDuplicateIds(data, 'bestiary.json', category);

            // Check for required attributes
            data[category].forEach((creature, index) => {
                if (!creature.attributes) {
                    warn(`bestiary.json: ${category}[${index}] missing 'attributes'`);
                }
                if (creature.hp === undefined) {
                    warn(`bestiary.json: ${category}[${index}] missing 'hp'`);
                }
            });
        }
    });
}

function validateGameData(data) {
    const requiredSections = ['attributes', 'skills', 'techCategories', 'wealthTiers'];

    requiredSections.forEach(section => {
        if (!data[section]) {
            error(`game_data.json: Missing required section '${section}'`);
        } else {
            success(`game_data.json: Found section '${section}'`);
        }
    });

    // Validate tech categories
    if (data.techCategories) {
        const expectedTechs = ['neolithic', 'medieval', 'industrial', 'spacer'];
        expectedTechs.forEach(tech => {
            if (!data.techCategories[tech]) {
                error(`game_data.json: Missing tech category '${tech}'`);
            }
        });
    }
}

function validateFactions(data) {
    if (!data.factions) {
        error('factions.json: Missing factions array');
        return;
    }

    checkForDuplicateIds(data, 'factions.json', 'factions');

    data.factions.forEach((faction, index) => {
        if (!faction.tech) {
            warn(`factions.json: factions[${index}] (${faction.name}) missing 'tech' field`);
        }
    });
}


function coverage(rows,faces,label) {
    for (let face=1;face<=faces;face++) {
        if (rows.filter(r=>r.range?.[0]<=face && face<=r.range[1]).length!==1) error(label+' must cover face '+face+' once');
    }
}
function validateEvents(tables) {
    const chapter=fs.readFileSync(path.join(DATA_DIR,'../chapters/chapter_08_storyteller.md'),'utf8');
    for(const [grade,length] of Object.entries({minor:10,major:10,extreme:6})) {
        const title=grade[0].toUpperCase()+grade.slice(1)+' Events';
        const section=chapter.split('### '+title)[1]?.split('**Edge cases**')[0] || '';
        const names=[...section.matchAll(/^\| \*\*\d+\*\* \| \*\*(.+?)\*\* \|/gm)].map(m=>m[1]);
        if(tables[grade]?.length!==length || JSON.stringify(names)!==JSON.stringify(tables[grade])) error(grade+' event table differs from Ch. 8');
    }
}
function validateLifepath(d) {
    const game=require('../data/game_data.json');
    const skills=Object.values(game.skills).flat();
    if(JSON.stringify(d.skills)!==JSON.stringify(game.skills) || d.childhoods.length!==10 || Object.keys(d.careers).length!==8) error('Lifepath coverage differs from Chapter 2');
    for(const [name,c] of Object.entries(d.careers)) {
        coverage(c.events,10,name);
        if(!d.attributes.includes(c.survival_attr) || c.skills.some(s=>!skills.includes(s)) || c.titles.length!==4) error(name+' career references');
        for(const e of c.events) if(e.stages.length!==4 || e.stages.some(s=>!s.effect || (s.skill && !skills.includes(s.skill)) || (s.passion && !skills.includes(s.passion)))) error(name+' event '+e.name);
    }
    for (const entry of [...d.childhoods, ...Object.values(d.careers)]) {
        if (!Object.hasOwn(d.incapableGroups,entry.incapableOf)) error('Unknown Incapable group on backstory');
    }
    for(const table of [d.positive_traits,d.negative_traits]) coverage(table,100,'Percentile traits');
}
function validateReferences() {
    const game=require('../data/game_data.json');
    const armor=require('../data/armor.json').apparel;
    const weapons=Object.values(require('../data/weapons.json')).flat();
    const items=Object.values(require('../data/items.json')).flat();
    const gear=new Set([...items,...weapons,...armor].flatMap(x=>[x.id,...(x.aliases||[])]));
    for(const career of Object.values(require('../data/lifepath.json').careers)) {
        for(const event of career.events) for(const stage of event.stages) {
            if(stage.itemId && !gear.has(stage.itemId)) error('Unknown career item '+stage.itemId);
        }
    }
    const tags=new Set(['Burst','Area','Silent','Blunt','Reach','Thrown']);
    for(const weapon of weapons) for(const tag of weapon.tags || []) if(!tags.has(tag)) error('Unknown weapon tag '+tag);
    const used=new Set(weapons.flatMap(w=>w.tags));
    const printed=fs.readFileSync(path.join(DATA_DIR,'../chapters/chapter_05_equipment.md'),'utf8');
    for(const tag of tags) if(!printed.includes('| '+tag+' |') || !used.has(tag)) error('Weapon tag dictionary disagrees: '+tag);
    for(const item of items) if(item.type==='bionic' && !item.bionicEffect) error('Missing implant rule '+item.id);
    // Compare protective armour of like coverage, excluding utility apparel with other uses.
    const plates=armor.filter(a=>a.rating>=2);
    for(const a of plates) for(const b of plates) {
        if(a.coverage===b.coverage && a.rating<=b.rating && a.speedPenalty<=b.speedPenalty &&
            a.marketValue>b.marketValue && a.cp>=b.cp) error(a.name+' is dominated by '+b.name);
    }
    for(const c of require('../data/bestiary.json').humans) {
        for(const id of c.weapons) if(!weapons.some(w=>w.id===id || w.aliases?.includes(id))) error(c.name+' unknown weapon '+id);
        for(const id of c.apparel || []) if(!armor.some(a=>a.id===id)) error(c.name+' unknown apparel '+id);
    }
    for(const file of ['armor','weapons','bestiary','buildings','items','factions']) {
        for(const group of Object.values(require('../data/'+file+'.json')).filter(Array.isArray)) {
            for(const item of group) if(item.tech) {
                const cat=game.techCategories[item.tech.category];
                if(!cat || item.tech.level<1 || item.tech.level>cat.maxLevel) error(file+': invalid technology on '+item.name);
            }
        }
    }
}

// Main validation function
function main() {
    log('\n=== RimWorld RPG Data Validation ===\n', 'blue');

    if (!fs.existsSync(DATA_DIR)) {
        error(`Data directory not found: ${DATA_DIR}`);
        process.exit(1);
    }

    const files = {
        'weapons.json': validateWeapons,
        'armor.json': validateArmor,
        'items.json': validateItems,
        'buildings.json': validateBuildings,
        'bestiary.json': validateBestiary,
        'game_data.json': validateGameData,
        'factions.json': validateFactions,
        'lifepath.json': validateLifepath,
        'events.json': validateEvents
    };

    Object.entries(files).forEach(([fileName, validator]) => {
        const filePath = path.join(DATA_DIR, fileName);

        if (!fs.existsSync(filePath)) {
            error(`File not found: ${fileName}`);
            return;
        }

        const data = validateJSON(filePath);
        if (data && validator) {
            validator(data);
        }
    });

    validateReferences();
    // Summary
    log('\n=== Validation Summary ===\n', 'blue');
    log(`Errors: ${ERRORS.length}`, ERRORS.length > 0 ? 'red' : 'green');
    log(`Warnings: ${WARNINGS.length}`, WARNINGS.length > 0 ? 'yellow' : 'green');

    if (ERRORS.length === 0 && WARNINGS.length === 0) {
        log('\n🎉 All validations passed!', 'green');
        process.exit(0);
    } else if (ERRORS.length === 0) {
        log('\n✓ Validation passed with warnings', 'yellow');
        process.exit(0);
    } else {
        log('\n✗ Validation failed', 'red');
        process.exit(1);
    }
}

main();
