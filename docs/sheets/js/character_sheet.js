/**
 * RimWorld RPG Character Sheet Manager
 * Handles HP calculations, skill modifiers, and equipment management
 */

// ==========================================
// Character Sheet Equipment Manager
// ==========================================
let weaponsData = null;
let armorData = null;
let gameData = null;
let incapableGroups = null;
const SAVE_KEY = 'rimworld_character_sheet_data';
// Condition Banes (Pain, Fatigued, drug withdrawal, Chain steps) give at most one Bane together (Chapter 4).
const CONDITION_BANE_CAP = 1;

function updateHP(vigorEdited = false) {
    const vigor = parseInt(document.getElementById('attr-vigor').value || 0);
    const maxHP = 15 + (vigor * 2);
    const maximum = document.getElementById('max-hp');
    const current = document.getElementById('current-hp');
    const wasFull = Number(current.value) === Number(maximum.textContent);
    maximum.textContent = maxHP;
    current.max = maxHP;
    current.value = vigorEdited && wasFull ? maxHP : Math.min(maxHP, Math.max(0, Number(current.value) || 0));
    document.getElementById('hp-bar').style.width = (100 * current.value / maxHP) + '%';
}

function hasPassion(input) {
    const passion = input.parentElement.querySelector('.passion');
    const burning = input.parentElement.querySelector('.burning');
    return Boolean((passion && passion.checked) || (burning && burning.checked));
}

function updateSkillMod(input) {
    // Moving a Passion preserves points already earned above 30.
    const retained = Number(input.dataset.retained || 30);
    input.max = hasPassion(input) ? 40 : retained;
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
        [weaponsData, armorData, gameData] = await Promise.all(['weapons.json', 'armor.json', 'game_data.json'].map(f => RimWorldData.load(f)));
        incapableGroups = (await RimWorldData.load('lifepath.json')).incapableGroups;
        populateBreaks();

        // Populate weapon dropdown
        populateWeaponDropdown();

        // Populate armor dropdown
        populateArmorDropdown();

        console.log('[Character Sheet] Equipment data loaded successfully');
    } catch (error) {
        console.error('[Character Sheet] Failed to load equipment data:', error);
        const status = document.getElementById('save-status');
        if (status) status.textContent = 'Could not load the sheet catalogues. Check that the sheet and its data files are together.';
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

    if (!select.value || !weaponsData) {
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

    if (!select.value || !armorData) {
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
    document.getElementById('armor-coverage').textContent = (armor.coverage || 'Body') + (armor.vitalCover ? ' (covers the vitals)' : '');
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

// A Burning Passion is also a Passion; clearing the Passion clears Burning.
function passionChanged(box) {
    const row = box.closest('.skill-row');
    const passion = row.querySelector('.passion');
    const burning = row.querySelector('.burning');
    if (box === burning && burning.checked) passion.checked = true;
    if (box === passion && !passion.checked) burning.checked = false;
    updateSkillMod(row.querySelector('.skill-points'));
    scheduleSave();
}

function effectiveMood() {
    const mood = Number(document.getElementById('mood').value) || 0;
    const passionWork = Number(document.getElementById('passion-today')?.value) || 0;
    return mood + Math.max(0, Math.min(2, passionWork));
}

function conditionBanes() {
    const marked = [...document.querySelectorAll('.condition-bane')].filter(box => box.checked).map(box => box.value);
    return {marked, banes: Math.min(CONDITION_BANE_CAP, marked.length)};
}

function updateConditionBanes() {
    const {marked, banes} = conditionBanes();
    const out = document.getElementById('condition-banes');
    if (out) out.textContent = banes ? marked.join(', ') + ' = one Bane (cap)' : 'No Condition Bane';
    scheduleSave();
}

function skillsForGroups(text) {
    const names = String(text || '').split(',').map(x => x.trim()).filter(Boolean);
    const groups = incapableGroups || {};
    const known = new Map(Object.keys(groups).map(g => [g.toLowerCase(), g]));
    const barred = new Set(), unknown = [];
    for (const name of names) {
        const group = known.get(name.toLowerCase());
        if (group) groups[group].forEach(skill => barred.add(skill));
        else if (incapableGroups) unknown.push(name);
    }
    return {barred: [...barred], unknown};
}

// Grey out skills an Incapable group bars (lifepath.json incapableGroups, Chapter 2).
function applyIncapable() {
    const {barred, unknown} = skillsForGroups(document.getElementById('incapable')?.value);
    for (const input of document.querySelectorAll('.skill-points')) {
        const row = input.parentElement;
        const off = barred.includes(input.dataset.skill);
        if (row.classList) row.classList.toggle('incapable', off);
        input.title = off ? 'Incapable: this colonist cannot do this work' : '';
    }
    const out = document.getElementById('incapable-skills');
    if (out) out.textContent = (barred.length ? barred.join(', ') : 'None') +
        (unknown.length ? ' (unknown group: ' + unknown.join(', ') + ')' : '');
    scheduleSave();
}

function updateStatus() {
    const status = document.getElementById('status')?.value;
    const notes = {
        Downed: 'Write the deadline: max(1, Vigor) hours after the hit. Enemies ignore you; Predators and Murderous Rage do not.',
        Captive: 'Held alive at the raiders\' camp. Your Colonist Points leave Wealth until a Rescue quest brings you home.',
        'Mental break': 'Choose the break below and follow its effect.'
    };
    const out = document.getElementById('status-note');
    if (out) out.textContent = notes[status] || '';
    scheduleSave();
}

function populateBreaks() {
    const select = document.getElementById('current-break');
    if (!select || !gameData?.breaks) return;
    const keep = select.value;
    while (select.options.length > 1) select.remove(1);
    for (const grade of ['Minor', 'Major', 'Extreme']) {
        const group = document.createElement('optgroup');
        group.label = grade + ' break';
        const seen = new Set();
        for (const row of gameData.breaks[grade] || []) {
            if (seen.has(row.name)) continue;
            seen.add(row.name);
            const option = document.createElement('option');
            option.value = grade + ':' + row.name;
            option.textContent = row.name;
            option.dataset.effect = row.effect;
            group.appendChild(option);
        }
        select.appendChild(group);
    }
    select.value = keep;
}

function updateBreak() {
    const select = document.getElementById('current-break');
    const option = select?.selectedOptions?.[0];
    const out = document.getElementById('break-effect');
    if (out) out.textContent = option?.dataset?.effect || '';
    scheduleSave();
}

function updateThreshold() {
    const mood = effectiveMood();
    const moodOut = document.getElementById('effective-mood');
    if (moodOut) moodOut.textContent = mood;
    const shift = Number(mood >= 2) + Number(mood >= 6) - Number(mood <= -2) - Number(mood <= -6);
    const threshold = 6 + shift + Number(document.getElementById('threshold-offset').value);
    document.getElementById('threshold').textContent = threshold;
    document.getElementById('vital-threshold').textContent = threshold;
    const stress = Number(document.getElementById('current-stress').value);
    document.getElementById('stress-bar').style.width = Math.min(100,100*stress/Math.max(1,threshold))+'%';
    scheduleSave();
}

// ==========================================
// Save, load and print
// ==========================================
function sheetState() {
    const fields = {};
    document.querySelectorAll('input[id], textarea[id], select[id]').forEach(el => {
        if (el.type === 'file' || el.classList.contains('skill-points')) return;
        fields[el.id] = el.type === 'checkbox' ? el.checked : el.value;
    });
    const skills = {};
    document.querySelectorAll('.skill-points').forEach(input => {
        skills[input.dataset.skill] = {points: Number(input.value) || 0,
            passion: input.parentElement.querySelector('.passion').checked,
            burning: input.parentElement.querySelector('.burning').checked};
    });
    const banes = [...document.querySelectorAll('.condition-bane')].filter(b => b.checked).map(b => b.value);
    return {sheet: 'rimworld-rpg-character', version: 2, savedAt: new Date().toISOString(), fields, skills, conditionBanes: banes};
}

function applyState(state) {
    if (!state || state.sheet !== 'rimworld-rpg-character') throw Error('That file is not a saved character sheet.');
    for (const [id, value] of Object.entries(state.fields || {})) {
        const el = document.getElementById(id);
        if (!el || el.type === 'file') continue;
        if (el.type === 'checkbox') el.checked = Boolean(value); else el.value = value;
    }
    document.querySelectorAll('.skill-points').forEach(input => {
        const saved = state.skills?.[input.dataset.skill];
        if (!saved) return;
        input.parentElement.querySelector('.passion').checked = Boolean(saved.passion || saved.burning);
        input.parentElement.querySelector('.burning').checked = Boolean(saved.burning);
        input.dataset.retained = Math.max(30, saved.points);
        input.value = saved.points;
        updateSkillMod(input);
    });
    document.querySelectorAll('.condition-bane').forEach(box => { box.checked = (state.conditionBanes || []).includes(box.value); });
    refreshAll();
}

let restoring = false;
let saveTimer = null;
function flushPendingSave() {
    if (saveTimer === null) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(sheetState())); }
    catch (error) { console.warn('[Character Sheet] Autosave failed:', error); }
}
function scheduleSave() {
    if (restoring || typeof localStorage === 'undefined') return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushPendingSave, 300);
}

function refreshAll() {
    restoring = true;
    try {
        updateHP();
        updateThreshold();
        updateConditionBanes();
        applyIncapable();
        updateStatus();
        updateBreak();
        updateWeaponStats();
        updateArmorStats();
    } finally { restoring = false; }
}

function saveCharacterFile() {
    const state = sheetState();
    const name = (document.getElementById('name').value || 'colonist').trim().replace(/[^\w-]+/g, '_');
    const blob = new Blob([JSON.stringify(state, null, 2)], {type: 'application/json'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name + '.rimworld-character.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    document.getElementById('save-status').textContent = 'Saved ' + link.download;
}

async function loadCharacterFile(event) {
    const file = event.target.files[0];
    if (!file) return;
    const status = document.getElementById('save-status');
    try { applyState(JSON.parse(await file.text())); scheduleSave(); status.textContent = 'Loaded ' + file.name; }
    catch (error) { status.textContent = error.message; }
}

function clearCharacter() {
    clearTimeout(saveTimer);
    saveTimer = null;
    try { localStorage.removeItem(SAVE_KEY); } catch (error) { /* storage unavailable */ }
    document.getElementById('save-status').textContent = 'Saved sheet cleared. Reload for a blank sheet.';
}

async function importLifepath(event) {
    const status = document.getElementById('import-status');
    const file = event.target.files[0];
    if (!file) return;
    try {
        const c = JSON.parse(await file.text());
        const ids = {Vigor:'vigor', Dexterity:'dex', Spirit:'spirit', Mind:'mind'};
        if (!Object.keys(ids).every(k => Number.isFinite(c.attributes?.[k])) ||
            !c.skills || !Array.isArray(c.traits) || !Array.isArray(c.passions) || !Number.isFinite(c.hp) ||
            (c.history != null && !Array.isArray(c.history)) || !['gear','wounds','scars','equipmentAndInjuries','burning','incapableOf']
                .every(key => c[key] == null || Array.isArray(c[key]) && c[key].every(v => typeof v === 'string'))) {
            throw Error('Choose a character exported by the lifepath generator.');
        }
        const traits = c.traits.map(t => t === 'Addicted' && c.addiction ? 'Addicted (' + c.addiction + ')' : t);
        const history = c.history || [];
        const terms = history.filter(term => term?.career);
        const wounds = [...new Set([...(c.scars || []), ...(c.wounds || (c.equipmentAndInjuries || []).filter(
            note => /^(healed wound:|lose |crushed )/i.test(note)))])];
        const fields = {name:c.name || '', pronouns:c.pronouns || '', xp:c.xp, mood:c.mood, 'current-stress':c.stress,
            'current-hp':c.hp, traits:traits.join(', '), status:c.hp <= 0 ? 'Downed' : 'Ready', 'passion-today':'0',
            childhood:history.find(entry => typeof entry === 'string') || '',
            adulthood:terms.map(term => term.career).join(' → '),
            'major-event':terms.map(term => [term.career,term.mishap || term.effect].filter(Boolean).join(' — ')).join('\n'),
            health:(c.equipmentAndInjuries || []).filter(note => !wounds.includes(note)).join('\n'),
            inventory:'', inspiration:0, sources:'', deadline:'', 'current-break':'', 'weapon-select':'', 'armor-select':'',
            'threshold-offset': (c.traits.includes('Iron-Willed')?2:0) + (c.traits.includes('Steadfast')?1:0)
                - (c.traits.includes('Nervous')?1:0) - (c.traits.includes('Volatile')?2:0) - (c.traits.includes('Too Smart')?1:0),
            incapable:(c.incapableOf||[]).join(', '), wounds:wounds.join('\n'),
            'career-gear':(c.gear||[]).map(id=>id.replace(/_/g,' ')).join(', '),
            career:terms.at(-1)?.career || '', title:Object.values(c.titles||{}).join(', ')};
        for (const [attr,id] of Object.entries(ids)) document.getElementById('attr-'+id).value = c.attributes[attr];
        document.querySelectorAll('.condition-bane').forEach(box => { box.checked = false; });
        for (const [id,v] of Object.entries(fields)) document.getElementById(id).value = v ?? '';
        for (const input of document.querySelectorAll('.skill-points')) {
            const skill = input.dataset.skill;
            const burning = (c.burning || []).includes(skill);
            input.parentElement.querySelector('.passion').checked = burning || c.passions.includes(skill);
            input.parentElement.querySelector('.burning').checked = burning;
            input.dataset.retained = 30;
            input.value = c.skills[skill] || 0;
            updateSkillMod(input);
        }
        refreshAll();
        scheduleSave();
        status.textContent = 'Character imported.';
    } catch (error) { status.textContent = error.message; }
}

// Initialize on load
window.onload = async function () {
    document.getElementById('lifepath-file').addEventListener('change',importLifepath);
    document.getElementById('load-json')?.addEventListener('change',loadCharacterFile);
    document.querySelectorAll('.skill-points').forEach(input => updateSkillMod(input));
    refreshAll();

    // Load equipment, breaks and Incapable groups, then restore the autosaved sheet.
    await loadEquipmentData();
    try {
        const saved = typeof localStorage !== 'undefined' && localStorage.getItem(SAVE_KEY);
        if (saved) applyState(JSON.parse(saved)); else refreshAll();
    } catch (error) { console.warn('[Character Sheet] Ignoring an unreadable autosave:', error); refreshAll(); }
    document.querySelector('.container')?.addEventListener('input', scheduleSave);
    document.querySelector('.container')?.addEventListener('change', scheduleSave);
    window.addEventListener('pagehide', flushPendingSave);
};
