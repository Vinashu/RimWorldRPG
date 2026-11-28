/**
 * RimWorld RPG Base Sheet Manager
 * Handles colony wealth calculations, autosave, and construction projects
 */

// ================================
// Base Sheet Manager
// ================================
const BaseSheetManager = (function () {
    'use strict';

    // Constants
    const AUTOSAVE_KEY = 'rimworld_base_sheet_data';
    const AUTOSAVE_DEBOUNCE_MS = 1000;

    // Data from JSON
    let gameData = null;
    let buildingsData = null;

    // State
    let autosaveTimeout = null;
    let projectState = {};
    const projectDefaults = {};
    let colonyFacilities = [];
    let colonyDefenses = [];
    let currentDefensePool = null;  // Track spent defense pool points

    // Load game data
    async function loadGameData() {
        try {
            console.log('[Base Sheet] Loading game data...');
            gameData = await RimWorldData.load('game_data.json');
            buildingsData = await RimWorldData.load('buildings.json');
            console.log('[Base Sheet] Game data loaded successfully');
        } catch (error) {
            console.error('[Base Sheet] Failed to load game data:', error);
            // Fallback to hardcoded data
            gameData = {
                wealthTiers: [
                    { min: 100, max: 999999, name: 'Powerhouse', maxRecruits: 4 },
                    { min: 50, max: 99, name: 'Prosperous', maxRecruits: 3 },
                    { min: 25, max: 49, name: 'Established', maxRecruits: 2 },
                    { min: 10, max: 24, name: 'Stable', maxRecruits: 1 },
                    { min: 0, max: 9, name: 'Struggling', maxRecruits: 0 }
                ]
            };
        }
    }

    // Utility: Debounced function
    function debounce(func, wait) {
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(autosaveTimeout);
                func(...args);
            };
            clearTimeout(autosaveTimeout);
            autosaveTimeout = setTimeout(later, wait);
        };
    }

    // Utility: Safe integer parse
    function safeParseInt(value, defaultValue = 0) {
        const parsed = parseInt(value, 10);
        return isNaN(parsed) ? defaultValue : parsed;
    }

    // Utility: Safe float parse
    function safeParseFloat(value, defaultValue = 0) {
        const parsed = parseFloat(value);
        return isNaN(parsed) ? defaultValue : parsed;
    }

    // The table allocates fuel, daylight and stored charge each period.
    function intactPowerCapacity() {
        return colonyFacilities.reduce((sum, facility) => {
            if (facility.wrecked) return sum;
            const capacity = facility.powerOutput || (facility.storage ? 1 : 0);
            return sum + capacity * (facility.quantity || 1);
        }, 0);
    }

    function calculateWealth() {
        try {
            // Tech Points
            const techNeo = safeParseInt(document.getElementById('tech-neo')?.value) * 1;
            const techMed = safeParseInt(document.getElementById('tech-med')?.value) * 2;
            const techInd = safeParseInt(document.getElementById('tech-ind')?.value) * 4;
            const techSpacer = safeParseInt(document.getElementById('tech-spacer')?.value) * 8;
            const techTotal = Math.max(techNeo, techMed, techInd, techSpacer);

            // Building Points (AUTO-CALCULATED from colonyFacilities array)
            const sources = new Set((buildingsData?.power || []).map(f => f.id));
            const supply = intactPowerCapacity();
            const consumers = colonyFacilities.filter(f => !sources.has(f.id) && !f.wrecked).reduce((n,f) => n+(f.quantity || 1),0);
            const input = document.getElementById('powered-facilities');
            const powered = Math.max(0, Math.min(supply, consumers, safeParseInt(input.value)));
            input.value = powered;
            calculateDefenseRating(supply - powered);
            // ch8 Losing the field: a wrecked facility leaves Wealth until it is repaired.
            const buildTotal = 2 * powered + colonyFacilities.reduce((sum, facility) => {
                if (facility.wrecked) return sum;
                const quantity = facility.quantity || 1;
                return sum + ((facility.wealthPoints || 0) * quantity);
            }, 0);

            // Defense Pool (AUTO-CALCULATED from colonyDefenses array)
            const defTotal = colonyDefenses.reduce((sum, defense) => {
                if (defense.wrecked) return sum;
                const quantity = defense.quantity || 1;
                return sum + ((defense.wealthPoints || 0) * quantity);
            }, 0);

            // Colonist Points
            const colPCs = safeParseInt(document.getElementById('col-pcs')?.value) * 10;
            const colRecruits = safeParseInt(document.getElementById('col-recruits')?.value) * 5;
            const colTotal = colPCs + colRecruits;

            // Total Wealth Score
            const totalWealth = techTotal + buildTotal + defTotal + colTotal;

            // Update subtotals
            updateElement('tech-total', techTotal);
            updateElement('build-total', buildTotal);
            updateElement('def-total', defTotal);
            updateElement('col-total', colTotal);

            // Update counts
            updateElement('building-count', colonyFacilities.length);
            updateElement('defense-count', colonyDefenses.reduce((sum,d) => sum + d.quantity, 0));

            // Update total displays
            updateElement('wealth-score-display', totalWealth);
            updateElement('total-wealth-score', totalWealth);
            const later = Math.floor(totalWealth);
            const early = Math.min(later,Math.max(15,Math.floor(totalWealth*.75)));
            const captives = Math.max(0, safeParseInt(document.getElementById('col-captives')?.value));
            const wrecked = colonyFacilities.filter(f => f.wrecked).length;
            updateElement('raid-points', early+' / '+later);
            updateElement('raid-preview', early+' Raid Points during days 1–30, '+later+' later. Up to '+
                safeParseInt(document.getElementById('col-pcs')?.value)+' enemies act at once. Reduce this cap for absent or Downed PCs.'+
                (captives ? ' '+captives+(captives === 1 ? ' Captive awaits' : ' Captives await')+' a Rescue quest at the next quest date.' : '')+
                (wrecked ? ' Wrecked facilities: '+wrecked+'.' : ''));

            // Determine colony tier from JSON data
            if (gameData && gameData.wealthTiers) {
                const tierInfo = RimWorldData.getWealthTier(gameData, totalWealth);
                if (tierInfo) {
                    updateElement('colony-tier', tierInfo.name);
                    updateElement('max-recruits', tierInfo.maxRecruits);
                    updateElement('wealth-tier-quick', tierInfo.name);
                }
            }

            // Trigger autosave
            debouncedAutosave();
        } catch (error) {
            console.error('Error calculating wealth:', error);
        }
    }

    // Update element text content safely
    function updateElement(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    // Update progress bar
    function updateBar(barId, current, max) {
        const bar = document.getElementById(barId);
        if (!bar) return;

        const fill = bar.querySelector('.bar-fill');
        if (!fill) return;

        const percent = Math.min(100, Math.max(0, (current / max) * 100));
        fill.style.width = percent + '%';
        bar.setAttribute('aria-valuenow',current);
        bar.setAttribute('aria-valuemax',max);

        // Add visual feedback based on completion
        if (percent >= 100) {
            fill.style.background = 'var(--success)';
        } else if (percent >= 75) {
            fill.style.background = 'var(--warning)';
        } else {
            fill.style.background = 'var(--accent)';
        }
    }

    // Add construction points to a project
    function addCP(projectId, amount) {
        try {
            const label = document.getElementById(projectId + '-label');
            if (!label) return;

            const text = label.textContent.trim();
            // Parse "60/100 CP" format
            const match = text.match(/(\d+)\s*\/\s*(\d+)\s*CP/);

            if (!match) {
                console.warn(`Could not parse CP format for: ${text}`);
                return;
            }

            let current = safeParseInt(match[1]);
            const max = safeParseInt(match[2]);

            current = Math.min(current + amount, max);

            label.textContent = `${current}/${max} CP`;
            updateBar(projectId + '-bar', current, max);

            // Save project state
            projectState[projectId] = { current, max };
            debouncedAutosave();

            // Show feedback if project is complete
            if (current >= max) {
                showNotification(`${projectId} construction complete!`);
            }
        } catch (error) {
            console.error('Error adding CP:', error);
        }
    }

    // Show notification (simple implementation)
    function showNotification(message) {
        console.log('Notification:', message);
        // Could be enhanced with a toast notification UI
    }

    // Save data to localStorage
    function saveData() {
        if (!buildingsData) return;
        try {
            const formData = new FormData(document.getElementById('wealth-calculator-form'));
            const data = {
                timestamp: new Date().toISOString(),
                colonyName: document.getElementById('colony-name')?.value || '',
                biome: document.getElementById('biome')?.value || '',
                techLevel: document.getElementById('tech-level-display')?.value || '',
                wealthInputs: Object.fromEntries(formData),
                projects: projectState,
                colonyFacilities, colonyDefenses, currentDefensePool,
                resources: getResourceData()
            };
            localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(data));
            console.log('Data autosaved at', new Date().toLocaleTimeString());
        } catch (error) {
            console.error('Error saving data:', error);
        }
    }

    function restoreStructures(saved, catalogue) {
        if (!Array.isArray(saved) || !catalogue) return [];
        return saved.flatMap((row,index) => {
            const item = catalogue.find(entry => entry.id === row?.id);
            if (!item) return [];
            return [{...item, quantity: Math.max(1, safeParseInt(row.quantity, 1)),
                uniqueId: Number.isFinite(row.uniqueId) ? row.uniqueId : index + 1, wrecked: row.wrecked === true}];
        });
    }

    // Load data from localStorage
    function loadData() {
        try {
            const savedData = localStorage.getItem(AUTOSAVE_KEY);
            if (!savedData) return false;

            const data = JSON.parse(savedData);
            colonyFacilities = restoreStructures(data.colonyFacilities, [...(buildingsData?.facilities || []), ...(buildingsData?.power || [])]);
            colonyDefenses = restoreStructures(data.colonyDefenses, buildingsData?.defenses);
            currentDefensePool = Number.isFinite(data.currentDefensePool) ? Math.max(0, data.currentDefensePool) : null;

            // Restore basic info
            for (const [id,key] of [['colony-name','colonyName'],['biome','biome'],['tech-level-display','techLevel']]) {
                const field = document.getElementById(id);
                field.value = data[key] ?? field.defaultValue;
            }

            // Restore wealth inputs
            for (const field of document.querySelectorAll('#wealth-calculator-form input[name]')) {
                field.value = data.wealthInputs?.[field.name] ?? field.defaultValue;
            }

            // Restore projects
            projectState = {};
            for (const [id, initial] of Object.entries(projectDefaults)) {
                const saved = data.projects?.[id];
                const max = Math.max(1, safeParseInt(saved?.max, initial.max));
                const current = Math.max(0, Math.min(max, safeParseInt(saved?.current, initial.current)));
                projectState[id] = {current, max};
                document.getElementById(id + '-label').textContent = `${current}/${max} CP`;
                updateBar(id + '-bar', current, max);
            }

            // Restore resources
            setResourceData(data.resources || {});

            console.log('Data loaded from', new Date(data.timestamp).toLocaleString());
            return true;
        } catch (error) {
            console.error('Error loading data:', error);
            return false;
        }
    }

    // Get resource input values
    function getResourceData() {
        const resources = {};
        document.querySelectorAll('.resource-box input[type="number"]').forEach(input => {
            if (input.id) {
                resources[input.id] = input.value;
            }
        });
        return resources;
    }

    // Set resource input values
    function setResourceData(resources) {
        document.querySelectorAll('.resource-box input').forEach(input => {
            input.value = resources[input.id] ?? input.defaultValue;
        });
    }

    // Debounced autosave
    const debouncedAutosave = debounce(saveData, AUTOSAVE_DEBOUNCE_MS);

    // ========================================
    // Defense Rating Calculator
    // ========================================

    function calculateDefenseRating(availablePower = intactPowerCapacity() - safeParseInt(document.getElementById('powered-facilities').value)) {
        // Calculate total defense pool points from all defenses (accounting for quantities)
        const biome = document.getElementById('biome').value.trim().toLowerCase().replace(/\s+/g,'_');
        const terrain = gameData?.biomes?.find(b => b.id === biome);
        const bonus = (terrain?.securityModifier || terrain?.defenseModifier || 0);
        const disabled = document.getElementById('offline-turrets');
        const turrets = colonyDefenses.find(d => d.id === 'mini_turret' && !d.wrecked);
        const turretCount = turrets?.quantity || 0;
        const switchedOff = Math.min(turretCount, Math.max(0, safeParseInt(disabled.value)));
        disabled.value = switchedOff;
        const poweredTurrets = Math.min(turretCount - switchedOff, Math.max(0, availablePower));
        const intactSecurity = colonyDefenses.reduce((sum, d) => sum + (d.wrecked ? 0 : d.defensePoints * d.quantity), 0);
        const structural = intactSecurity - (turretCount - poweredTurrets) * (turrets?.defensePoints || 0);
        const totalDefense = Math.max(0, structural + bonus);
        updateElement('security-value', structural);

        // A lost defense clamps remaining DP. Only dawn refills the pool.
        if (currentDefensePool === null || currentDefensePool > totalDefense) {
            currentDefensePool = totalDefense;
        }

        // Update current and max displays
        updateElement('defense-rating-current', currentDefensePool);
        updateElement('defense-rating-max', totalDefense);

        const allocation = turretCount ? ' · Powered turrets '+poweredTurrets+'/'+turretCount : '';
        updateElement('defense-breakdown', 'Structural Security '+structural+' · Biome '+(bonus>=0?'+':'')+bonus+allocation);
    }

    // Spend defense pool points (during combat)
    function spendDefensePoint(amount = 1) {
        if (Number.isInteger(amount) && amount > 0 && currentDefensePool >= amount) {
            currentDefensePool -= amount;
            updateElement('defense-rating-current', currentDefensePool);
            saveData();
            showNotification(`Spent ${amount} defense point(s)`);
        } else {
            showNotification('Not enough defense pool points!');
        }
    }

    // Reset defense pool to maximum
    function resetDefensePool() {
        currentDefensePool = null;
        calculateDefenseRating();
        saveData();
        showNotification('Defense pool restored');
    }

    // ========================================
    // Facility and Defense Management
    // ========================================

    // Populate facility dropdown
    function populateFacilityDropdown() {
        const select = document.getElementById('facility-select');
        if (!buildingsData || !select) return;

        // Clear existing options (except first)
        while (select.options.length > 1) {
            select.remove(1);
        }

        // Add facilities
        if (buildingsData.facilities) {
            [...buildingsData.facilities, ...buildingsData.power].forEach(facility => {
                const option = document.createElement('option');
                option.value = facility.id;
                const techReq = facility.tech ? ` [${RimWorldData.formatTech(facility.tech)}]` : '';
                option.textContent = `${facility.name} (${facility.wealthPoints}pts, ${facility.cp}CP)${techReq}`;
                select.appendChild(option);
            });
        }
    }

    // Populate defense dropdown
    function populateDefenseDropdown() {
        const select = document.getElementById('defense-select');
        if (!buildingsData || !select) return;

        // Clear existing options
        while (select.options.length > 1) {
            select.remove(1);
        }

        // Add defenses
        if (buildingsData.defenses) {
            buildingsData.defenses.forEach(defense => {
                const option = document.createElement('option');
                option.value = defense.id;
                const techReq = defense.tech ? ` [${RimWorldData.formatTech(defense.tech)}]` : '';
                // Show defense pool points, wealth points, and CP
                option.textContent = `${defense.name} (+${defense.defensePoints} DEF, ${defense.wealthPoints}pts, ${defense.cp}CP)${techReq}`;
                select.appendChild(option);
            });
        }
    }

    // Add facility to colony
    function addFacility() {
        const select = document.getElementById('facility-select');
        if (!select.value) return;

        const facility = [...buildingsData.facilities, ...buildingsData.power].find(item => item.id === select.value);
        if (!facility) return;

        // Add to colony list
        const facilityWithId = {
            ...facility,
            uniqueId: Date.now() + Math.random() // Unique identifier
        };
        colonyFacilities.push(facilityWithId);

        // Render facility card
        renderFacilityList();
        select.value = ''; // Reset dropdown

        // Recalculate wealth
        calculateWealth();
        debouncedAutosave();
    }

    // ch8 Losing the field: mark a facility wrecked (Wealth lost) or repaired (half its Building CP spent).
    function toggleWrecked(uniqueId) {
        const facility = colonyFacilities.find(f => f.uniqueId === uniqueId);
        if (!facility) return;
        facility.wrecked = !facility.wrecked;
        renderFacilityList();
        calculateWealth();
        debouncedAutosave();
    }

    // Remove facility from colony
    function removeFacility(uniqueId) {
        colonyFacilities = colonyFacilities.filter(f => f.uniqueId !== uniqueId);
        renderFacilityList();

        // Recalculate wealth
        calculateWealth();
        debouncedAutosave();
    }

    // Render facility list
    function renderFacilityList() {
        const container = document.getElementById('facility-list');
        if (!container) return;

        container.innerHTML = '';

        if (colonyFacilities.length === 0) {
            container.innerHTML = '<p>No facilities built yet</p>';
            return;
        }

        colonyFacilities.forEach(facility => {
            const card = document.createElement('div');
            card.className = 'facility-card structure-card' + (facility.wrecked ? ' wrecked' : '');
            const repair = facility.cp / 2;
            card.innerHTML = `
                <strong>${facility.name}</strong>
                <p>${facility.effect}</p>
                <p>Wealth ${facility.wrecked ? 0 : facility.wealthPoints} · ${facility.cp} CP · ${RimWorldData.formatMaterials(facility.materials)}</p>
                ${facility.wrecked ? `<p class="wrecked-note">Wrecked. No power or Wealth until repaired for ${repair} CP.</p>` : ''}
                <div class="card-actions">
                    <button onclick="toggleWrecked(${facility.uniqueId})" class="wreck-toggle">${facility.wrecked ? `Repair (${repair} CP)` : 'Mark wrecked'}</button>
                    <button onclick="removeFacility(${facility.uniqueId})">Remove</button>
                </div>`;
            container.appendChild(card);
        });
    }

    // Add defense to colony
    function addDefense() {
        const select = document.getElementById('defense-select');
        if (!select.value) return;

        const defense = RimWorldData.getItemById(buildingsData, 'defenses', select.value);
        if (!defense) return;

        // Check if we already have this defense type
        const existing = colonyDefenses.find(d => d.id === defense.id && !d.wrecked);

        if (existing) {
            // Increment quantity of existing defense
            existing.quantity = (existing.quantity || 1) + 1;
        } else {
            // Add new defense with quantity = 1
            const defenseWithId = {
                ...defense,
                uniqueId: Date.now() + Math.random(),
                quantity: 1
            };
            colonyDefenses.push(defenseWithId);
        }

        // Render defense card
        renderDefenseList();
        select.value = ''; // Reset dropdown

        // Recalculate wealth and defense rating
        calculateWealth();
    }

    // Remove defense from colony (or decrease quantity)
    function removeDefense(uniqueId, removeAll = false) {
        const defense = colonyDefenses.find(d => d.uniqueId === uniqueId);

        if (!defense) return;

        if (removeAll || !defense.quantity || defense.quantity <= 1) {
            // Remove completely
            colonyDefenses = colonyDefenses.filter(d => d.uniqueId !== uniqueId);
        } else {
            // Decrease quantity
            defense.quantity--;
        }

        renderDefenseList();

        // Recalculate wealth and defense rating
        calculateWealth();
        debouncedAutosave();
    }

    // Increase defense quantity
    function increaseDefenseQuantity(uniqueId) {
        const defense = colonyDefenses.find(d => d.uniqueId === uniqueId);
        if (defense) {
            defense.quantity = (defense.quantity || 1) + 1;
            renderDefenseList();
            calculateWealth();
            debouncedAutosave();
        }
    }

    // Move exactly one structure between the intact and wrecked stacks.
    function changeDefenseCondition(uniqueId) {
        const source = colonyDefenses.find(row => row.uniqueId === uniqueId);
        if (!source) return;
        const wrecked = !source.wrecked;
        const target = colonyDefenses.find(row => row.id === source.id && Boolean(row.wrecked) === wrecked);
        if (target) target.quantity++;
        else colonyDefenses.push({...source, uniqueId: Date.now() + Math.random(), quantity: 1, wrecked});
        removeDefense(uniqueId);
    }

    // Render defense list
    function renderDefenseList() {
        const container = document.getElementById('defense-list');
        if (!container) return;

        container.innerHTML = '';

        if (colonyDefenses.length === 0) {
            container.innerHTML = '<p>No defenses built yet</p>';
            return;
        }

        colonyDefenses.forEach(defense => {
            const card = document.createElement('div');
            card.className = 'defense-card structure-card' + (defense.wrecked ? ' wrecked' : '');
            const quantity = defense.quantity;
            const repair = defense.cp / 2;
            const details = [defense.hp && `${defense.hp} HP`, defense.damage && `Damage ${defense.damage}`,
                `Security ${defense.wrecked ? 0 : defense.defensePoints * quantity} before power adjustments`,
                `Wealth ${defense.wrecked ? 0 : defense.wealthPoints * quantity}`].filter(Boolean);
            card.innerHTML = `
                <strong>${defense.name} × ${quantity}</strong>
                <p>${defense.notes || ''}</p><p>${details.join(' · ')}</p>
                ${defense.wrecked ? `<p class="wrecked-note">Wrecked. Repair one for ${repair} CP.</p>` : ''}
                <div class="card-actions">
                    <button class="wreck-toggle" onclick="changeDefenseCondition(${defense.uniqueId})">${defense.wrecked ? 'Repair one' : 'Wreck one'}</button>
                    ${defense.wrecked ? '' : `<button onclick="increaseDefenseQuantity(${defense.uniqueId})">Add one</button>`}
                    <button onclick="removeDefense(${defense.uniqueId})">Remove one</button>
                    ${quantity > 1 ? `<button onclick="removeDefense(${defense.uniqueId}, true)">Remove stack</button>` : ''}
                </div>`;
            container.appendChild(card);
        });
    }

    // Display tech tree from game data
    function displayTechTree() {
        const container = document.getElementById('tech-categories');
        if (!gameData || !gameData.techCategories || !container) return;

        container.innerHTML = '';

        const techOrder = ['neolithic', 'medieval', 'industrial', 'spacer'];

        techOrder.forEach(techKey => {
            const tech = gameData.techCategories[techKey];
            if (!tech) return;

            const card = document.createElement('div');
            card.className = 'tech-card';

            // ch6 Research: each level costs (target level x the category's RP rate) and adds its Tech Points to Wealth.
            const rate = Number(tech.rpCostMultiplier) || 0;
            const ladder = Array.from({length: Math.min(3, tech.maxLevel)}, (_, i) => `L${i + 1} ${(i + 1) * rate} RP`).join(' · ');
            card.dataset.tech = techKey;
            card.innerHTML = `<strong>${tech.name || techKey}</strong>
                <p>Max level ${tech.maxLevel} · ${tech.pointsPerLevel} Wealth per level</p>
                <p>RP cost: <span class="tech-rate">Level × ${rate}</span></p><small>${ladder}</small>`;
            container.appendChild(card);
        });
    }

    // Initialization
    async function init() {
        console.log('Initializing Base Sheet Manager...');
        for (const bar of document.querySelectorAll('.active-project [role="progressbar"]')) {
            const id = bar.id.replace(/-bar$/, '');
            projectDefaults[id] = {current:Number(bar.getAttribute('aria-valuenow')), max:Number(bar.getAttribute('aria-valuemax'))};
            updateBar(bar.id, projectDefaults[id].current, projectDefaults[id].max);
        }

        // Load game data first
        await loadGameData();

        // Try to load saved data
        const dataLoaded = loadData();
        window.addEventListener('pagehide', saveData);

        // Calculate initial wealth (will use loaded or default values)
        calculateWealth();

        // Attach input listeners for autosave and recalculation
        const wealthForm = document.getElementById('wealth-calculator-form');
        if (wealthForm) {
            wealthForm.addEventListener('input', (e) => {
                if (e.target.tagName === 'INPUT') {
                    calculateWealth();
                }
            });
        }

        // Attach listeners to other inputs for autosave
        ['colony-name', 'biome', 'tech-level-display'].forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', () => { calculateDefenseRating(); debouncedAutosave(); });
            }
        });

        // Attach listeners to resource inputs
        document.querySelectorAll('.resource-box input[type="number"]').forEach(input => {
            input.addEventListener('input', debouncedAutosave);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S to manually save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                saveData();
                showNotification('Data saved manually');
            }
        });

        // Populate facility and defense dropdowns
        populateFacilityDropdown();
        populateDefenseDropdown();

        // Display tech tree
        displayTechTree();

        // Initialize facility and defense lists
        renderFacilityList();
        renderDefenseList();

        console.log('Base Sheet Manager initialized!', dataLoaded ? '(Data loaded)' : '(Default values)');
    }

    // Save the colony to a file, or load one, through the same autosave record.
    function exportColony() {
        saveData();
        const record = localStorage.getItem(AUTOSAVE_KEY);
        if (!record) return;
        const name = (document.getElementById('colony-name')?.value || 'colony').trim().replace(/[^\w-]+/g, '_');
        const link = document.createElement('a');
        link.href = URL.createObjectURL(new Blob([record], {type: 'application/json'}));
        link.download = name + '.rimworld-colony.json';
        document.body.appendChild(link);
        link.click();
        link.remove();
        const status = document.getElementById('colony-save-status');
        if (status) status.textContent = 'Saved ' + link.download;
    }

    async function importColony(event) {
        const file = event.target.files[0];
        const status = document.getElementById('colony-save-status');
        if (!file) return;
        try {
            const data = JSON.parse(await file.text());
            if (!data || !Array.isArray(data.colonyFacilities) || !data.wealthInputs) throw Error('That file is not a saved colony sheet.');
            localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(data));
            loadData();
            renderFacilityList();
            renderDefenseList();
            calculateWealth();
            if (status) status.textContent = 'Loaded ' + file.name;
        } catch (error) {
            if (status) status.textContent = error.message;
        }
    }

    // Public API
    return {
        init,
        exportColony,
        importColony,
        calculateWealth,
        updateBar,
        addCP,
        saveData,
        loadData,
        addFacility,
        removeFacility,
        toggleWrecked,
        changeDefenseCondition,
        addDefense,
        removeDefense,
        increaseDefenseQuantity,
        spendDefensePoint,
        resetDefensePool
    };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', BaseSheetManager.init);
} else {
    BaseSheetManager.init();
}

// Expose helper functions to global scope for inline onclick handlers
window.addCP = BaseSheetManager.addCP;
window.calculateWealth = BaseSheetManager.calculateWealth;
window.addFacility = BaseSheetManager.addFacility;
window.removeFacility = BaseSheetManager.removeFacility;
window.toggleWrecked = BaseSheetManager.toggleWrecked;
window.changeDefenseCondition = BaseSheetManager.changeDefenseCondition;
window.exportColony = BaseSheetManager.exportColony;
window.importColony = BaseSheetManager.importColony;
window.addDefense = BaseSheetManager.addDefense;
window.removeDefense = BaseSheetManager.removeDefense;
window.increaseDefenseQuantity = BaseSheetManager.increaseDefenseQuantity;
window.spendDefensePoint = BaseSheetManager.spendDefensePoint;
window.resetDefensePool = BaseSheetManager.resetDefensePool;
