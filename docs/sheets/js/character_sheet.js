/**
 * RimWorld RPG Character Sheet Manager
 * Handles HP calculations, skill modifiers, and equipment management
 */

// ==========================================
// Character Sheet Equipment Manager
// ==========================================
let weaponsData = null;
let armorData = null;

function updateHP() {
    const vigor = parseInt(document.getElementById('attr-vigor').value || 0);
    const maxHP = 15 + (vigor * 2);
    const maximum = document.getElementById('max-hp');
    const current = document.getElementById('current-hp');
    const wasFull = Number(current.value) === Number(maximum.textContent);
    maximum.textContent = maxHP;
    current.max = maxHP;
    current.value = wasFull ? maxHP : Math.min(maxHP, Math.max(0, Number(current.value) || 0));
    document.getElementById('hp-bar').style.width = (100 * current.value / maxHP) + '%';
}

function updateSkillMod(input) {
    const passion = input.parentElement.querySelector('.passion');
    // Moving a Passion preserves points already earned above 30.
    const retained = Number(input.dataset.retained || 30);
    input.max = passion && passion.checked ? 40 : retained;
    const points = Math.min(Number(input.max), Math.max(0, parseInt(input.value) || 0));
    input.value = points;
    input.dataset.retained = Math.max(30,points);
    const modifier = Math.floor(points / 10);
    const modSpan = input.nextElementSibling;
    modSpan.innerText = '+' + modifier;
    const next=modSpan.nextElementSibling;
    if (next) next.textContent = points >= Number(input.max) ? 'At cap' : (10-points%10)+' to next step';
}

// Load equipment data and populate dropdowns
async function loadEquipmentData() {
    try {
        console.log('[Character Sheet] Loading equipment data...');

        // Load weapons and armor data
        weaponsData = await RimWorldData.load('weapons.json');
        armorData = await RimWorldData.load('armor.json');

        // Populate weapon dropdown
        populateWeaponDropdown();

        // Populate armor dropdown
        populateArmorDropdown();

        console.log('[Character Sheet] Equipment data loaded successfully');
    } catch (error) {
        console.error('[Character Sheet] Failed to load equipment data:', error);
        alert('Warning: Could not load equipment data. Make sure the data files are accessible.');
    }
}

function populateWeaponDropdown() {
    const select = document.getElementById('weapon-select');
    if (!weaponsData || !select) return;

    // Clear existing options (except the first "Select" option)
    while (select.options.length > 1) {
        select.remove(1);
    }

    // Add melee weapons
    if (weaponsData.melee) {
        const meleeGroup = document.createElement('optgroup');
        meleeGroup.label = 'Melee Weapons';
        weaponsData.melee.forEach(weapon => {
            const option = document.createElement('option');
            option.value = `melee:${weapon.id}`;
            option.textContent = `${weapon.name} (${weapon.damage} dmg, ${weapon.ap} AP)`;
            meleeGroup.appendChild(option);
        });
        select.appendChild(meleeGroup);
    }

    // Add ranged weapons
    if (weaponsData.ranged) {
        const rangedGroup = document.createElement('optgroup');
        rangedGroup.label = 'Ranged Weapons';
        weaponsData.ranged.forEach(weapon => {
            const option = document.createElement('option');
            option.value = `ranged:${weapon.id}`;
            option.textContent = `${weapon.name} (${weapon.damage} dmg, ${weapon.band})`;
            rangedGroup.appendChild(option);
        });
        select.appendChild(rangedGroup);
    }

    // Add grenades
    if (weaponsData.grenades) {
        const grenadeGroup = document.createElement('optgroup');
        grenadeGroup.label = 'Grenades';
        weaponsData.grenades.forEach(weapon => {
            const option = document.createElement('option');
            option.value = `grenades:${weapon.id}`;
            option.textContent = `${weapon.name} (${weapon.damage} dmg, ${weapon.tags.join(", ")})`;
            grenadeGroup.appendChild(option);
        });
        select.appendChild(grenadeGroup);
    }
}

function populateArmorDropdown() {
    const select = document.getElementById('armor-select');
    if (!armorData || !select) return;

    // Clear existing options
    while (select.options.length > 1) {
        select.remove(1);
    }

    // Add armor pieces
    if (armorData.apparel) {
        armorData.apparel.forEach(armor => {
            const option = document.createElement('option');
            option.value = armor.id;
            option.textContent = `${armor.name} (Armor ${armor.rating})`;
            select.appendChild(option);
        });
    }
}

function updateWeaponStats() {
    const select = document.getElementById('weapon-select');
    const statsDiv = document.getElementById('weapon-stats');

    if (!select.value) {
        statsDiv.style.display = 'none';
        return;
    }

    const [category, id] = select.value.split(':');
    const weapon = RimWorldData.getItemById(weaponsData, category, id);

    if (!weapon) {
        console.error('Weapon not found:', category, id);
        return;
    }

    // Update stats display
    document.getElementById('weapon-damage').textContent = weapon.damage;
    document.getElementById('weapon-ap').textContent = weapon.ap;
    document.getElementById('weapon-band').textContent = weapon.band || weapon.rangeBands?.join(' / ') || 'Melee';
    document.getElementById('weapon-value').textContent = weapon.marketValue;
    document.getElementById('weapon-tech').textContent = RimWorldData.formatTech(weapon.tech);
    document.getElementById('weapon-materials').textContent = RimWorldData.formatMaterials(weapon.materials);

    const notesDiv = document.getElementById('weapon-notes');
    if (weapon.notes) {
        notesDiv.textContent = weapon.notes;
        notesDiv.style.display = 'block';
    } else {
        notesDiv.style.display = 'none';
    }

    statsDiv.style.display = 'block';
}

function updateArmorStats() {
    const select = document.getElementById('armor-select');
    const statsDiv = document.getElementById('armor-stats');

    if (!select.value) {
        statsDiv.style.display = 'none';
        return;
    }

    const armor = RimWorldData.getItemById(armorData, 'apparel', select.value);

    if (!armor) {
        console.error('Armor not found:', select.value);
        return;
    }

    // Update stats display
    document.getElementById('armor-rating').textContent = armor.rating;
    document.getElementById('armor-speed').textContent = armor.speedPenalty || 0;
    document.getElementById('armor-coverage').textContent = armor.coverage || 'Body';
    document.getElementById('armor-value').textContent = armor.marketValue;
    document.getElementById('armor-tech').textContent = RimWorldData.formatTech(armor.tech);
    document.getElementById('armor-materials').textContent = RimWorldData.formatMaterials(armor.materials);

    // Display bonuses if any
    const bonusDiv = document.getElementById('armor-bonus');
    if (armor.bonus) {
        const bonusText = Object.entries(armor.bonus)
            .map(([key, value]) => `+${value} ${key}`)
            .join(', ');
        bonusDiv.textContent = `Bonus: ${bonusText}`;
        bonusDiv.style.display = 'block';
    } else {
        bonusDiv.style.display = 'none';
    }

    // Display notes
    const notesDiv = document.getElementById('armor-notes');
    if (armor.notes) {
        notesDiv.textContent = armor.notes;
        notesDiv.style.display = 'block';
    } else {
        notesDiv.style.display = 'none';
    }

    // Display shield if applicable
    if (armor.shield) {
        const shieldNote = `Shield: ${armor.shield} HP (Recharges)`;
        notesDiv.textContent = (armor.notes ? armor.notes + '. ' : '') + shieldNote;
        notesDiv.style.display = 'block';
    }

    statsDiv.style.display = 'block';
}

function updateThreshold() {
    const mood = Number(document.getElementById('mood').value);
    const shift = Number(mood >= 4) + Number(mood >= 8) - Number(mood <= -4) - Number(mood <= -8);
    const threshold = 6 + shift + Number(document.getElementById('threshold-offset').value);
    document.getElementById('threshold').textContent = threshold;
    const stress = Number(document.getElementById('current-stress').value);
    document.getElementById('stress-bar').style.width = Math.min(100,100*stress/Math.max(1,threshold))+'%';
}

async function importLifepath(event) {
    const status = document.getElementById('import-status');
    const file = event.target.files[0];
    if (!file) return;
    try {
        const c = JSON.parse(await file.text());
        const ids = {Vigor:'vigor', Dexterity:'dex', Spirit:'spirit', Mind:'mind'};
        if (!Object.keys(ids).every(k => Number.isFinite(c.attributes?.[k])) ||
            !c.skills || !Array.isArray(c.traits) || !Array.isArray(c.passions) || !Number.isFinite(c.hp)) {
            throw Error('Choose a character exported by the lifepath generator.');
        }
        for (const [attr,id] of Object.entries(ids)) document.getElementById('attr-'+id).value = c.attributes[attr];
        updateHP();
        document.getElementById('current-hp').value = Math.max(0,Math.min(c.hp,15+2*c.attributes.Vigor));
        updateHP();
        const fields = {xp:c.xp, mood:c.mood, 'current-stress':c.stress, traits:c.traits.join(', '),
            'threshold-offset': (c.traits.includes('Iron-Willed')?2:0) + (c.traits.includes('Steadfast')?1:0)
                - (c.traits.includes('Nervous')?1:0) - (c.traits.includes('Volatile')?2:0) - (c.traits.includes('Too Smart')?1:0),
            incapable:(c.incapableOf||[]).join(', '), wounds:[...(c.scars||[]),...(c.wounds||c.equipmentAndInjuries||[])].join(' / '),
            'career-gear':(c.gear||[]).map(id=>id.replace(/_/g,' ')).join(', '),
            career:c.history.filter(x=>x.career).at(-1)?.career || '', title:Object.values(c.titles||{}).join(', ')};
        for (const [id,v] of Object.entries(fields)) document.getElementById(id).value = v ?? '';
        for (const input of document.querySelectorAll('.skill-points')) {
            const skill = input.dataset.skill;
            input.parentElement.querySelector('.passion').checked = c.passions.includes(skill);
            input.value = c.skills[skill] || 0;
            updateSkillMod(input);
        }
        updateThreshold();
        status.textContent = 'Character imported.';
    } catch (error) { status.textContent = error.message; }
}

// Initialize on load
window.onload = async function () {
    document.getElementById('lifepath-file').addEventListener('change',importLifepath);
    updateThreshold();
    updateHP();
    // Update all skill modifiers
    document.querySelectorAll('.skill-points').forEach(input => {
        updateSkillMod(input);
    });

    // Load equipment data
    await loadEquipmentData();
};
