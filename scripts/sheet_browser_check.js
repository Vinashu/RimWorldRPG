/**
 * Load both sheets (sheets/ and the published docs/sheets/) in headless Chrome and exercise them:
 * no console errors, data loads, fields compute, save/load round-trips and print renders.
 * Needs the dev dependency puppeteer (npm install). Without it the check reports SKIPPED and exits 0,
 * unless --require is given.
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '..');
const required = process.argv.includes('--require');
let puppeteer;
try { puppeteer = require('puppeteer'); } catch (error) {
    console.log('Sheet browser check SKIPPED: run `npm install` to add puppeteer.');
    process.exit(required ? 1 : 0);
}
const {generateCharacter} = require('./lifepath_generator');
const {seedDie} = require('./storyteller_sim');
const game = JSON.parse(fs.readFileSync(path.join(root, 'data/game_data.json'), 'utf8'));
const lifepath = JSON.parse(fs.readFileSync(path.join(root, 'data/lifepath.json'), 'utf8'));

const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png'};
function serve() {
    const server = http.createServer((request, response) => {
        const file = path.join(root, decodeURIComponent(new URL(request.url, 'http://x').pathname));
        if (!file.startsWith(root)) { response.writeHead(403); response.end(); return; }
        fs.readFile(file, (error, body) => {
            if (error) { response.writeHead(404); response.end(); return; }
            response.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream'});
            response.end(body);
        });
    });
    return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function open(browser, url, problems) {
    const page = await browser.newPage();
    page.on('console', message => { if (message.type() === 'error' && !page.url().endsWith('.json')) problems.push('console: ' + message.text()); });
    page.on('pageerror', error => problems.push('page error: ' + error.message));
    page.on('dialog', dialog => { problems.push('dialog: ' + dialog.message()); dialog.dismiss(); });
    page.on('response', response => {
        if (response.status() >= 400 && !response.url().endsWith('/favicon.ico')) problems.push(response.status() + ' ' + response.url());
    });
    await page.goto(url, {waitUntil: 'networkidle0'});
    return page;
}

// Clear storage from a neutral page: the colony sheet saves itself on pagehide.
async function fresh(page, url) {
    await page.goto(new URL('/data/game_data.json', url).href);
    await page.evaluate(() => localStorage.clear());
    await page.goto(url, {waitUntil: 'networkidle0'});
}
const value = (page, selector) => page.$eval(selector, el => el.value ?? el.textContent);
const text = (page, selector) => page.$eval(selector, el => el.textContent.trim());
async function type(page, selector, input) {
    await page.$eval(selector, (el, v) => { el.value = v; el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); }, String(input));
}

async function checkCharacter(browser, base, dir, tmp) {
    const problems = [];
    const page = await open(browser, base + dir + '/character_sheet.html', problems);
    await fresh(page, base + dir + '/character_sheet.html');
    // Data loads
    assert.ok(await page.$$eval('#weapon-select option', o => o.length) > 10, 'weapons load');
    assert.ok(await page.$$eval('#armor-select option', o => o.length) > 5, 'armour loads');
    const breaks = await page.$$eval('#current-break optgroup', groups => groups.map(g => [g.label, [...g.children].map(o => o.textContent)]));
    assert.deepEqual(breaks.map(b => b[0]), ['Minor break', 'Major break', 'Extreme break']);
    for (const [label, names] of breaks) assert.deepEqual(names, [...new Set(game.breaks[label.split(' ')[0]].map(b => b.name))], label);
    // Mood bands and Passion work
    await type(page, '#mood', 1); await type(page, '#passion-today', 1);
    assert.equal(await text(page, '#effective-mood'), '2'); assert.equal(await text(page, '#threshold'), '7');
    await type(page, '#passion-today', 2); await type(page, '#mood', 4);
    assert.equal(await text(page, '#threshold'), '8');
    await type(page, '#passion-today', 0); await type(page, '#mood', -2);
    assert.equal(await text(page, '#threshold'), '5');
    // Condition Bane cap
    for (const box of await page.$$('.condition-bane')) await box.click();
    assert.match(await text(page, '#condition-banes'), /Pain, Fatigued, Withdrawal, Chain = one Bane/);
    // Incapable groups from lifepath.json
    await type(page, '#incapable', 'Skilled Labor, Flying');
    const barred = await page.$$eval('.skill-row.incapable .skill-points', els => els.map(e => e.dataset.skill).sort());
    assert.deepEqual(barred, [...lifepath.incapableGroups['Skilled Labor']].sort());
    assert.match(await text(page, '#incapable-skills'), /unknown group: Flying/);
    await type(page, '#incapable', 'Dumb Labor');
    assert.equal(await page.$$eval('.skill-row.incapable', els => els.length), 0);
    // Burning implies Passion and lifts the cap to 40
    const row = '.skill-row:has([data-skill="Plants"])';
    await page.click(row + ' .burning');
    assert.equal(await page.$eval(row + ' .passion', el => el.checked), true);
    await type(page, row + ' .skill-points', 40);
    await page.$eval(row + ' .skill-points', el => updateSkillMod(el));
    assert.equal(await value(page, row + ' .skill-points'), '40');
    await page.click(row + ' .passion');
    assert.equal(await page.$eval(row + ' .burning', el => el.checked), false);
    // Captive status
    await type(page, '#status', 'Captive');
    assert.match(await text(page, '#status-note'), /Rescue quest/);
    // Lifepath import with Burning Passion and a named drug
    const c = generateCharacter({die: seedDie(77), terms: [{}, {}, {}]});
    c.burning = [c.passions[0]]; c.addiction = 'Go-Juice'; if (!c.traits.includes('Addicted')) c.traits.push('Addicted');
    c.incapableOf = ['Violent'];
    const json = path.join(tmp, 'colonist.json'); fs.writeFileSync(json, JSON.stringify(c));
    await (await page.$('#lifepath-file')).uploadFile(json);
    await page.waitForFunction(() => document.getElementById('import-status').textContent === 'Character imported.');
    assert.equal(await page.$eval(`.skill-row:has([data-skill="${c.passions[0]}"]) .burning`, el => el.checked), true);
    assert.equal(await page.$eval(`.skill-row:has([data-skill="${c.passions[1]}"]) .passion`, el => el.checked), true);
    assert.match(await value(page, '#traits'), /Addicted \(Go-Juice\)/);
    assert.equal(await page.$$eval('.skill-row.incapable', els => els.length), 2);
    assert.equal(await value(page, '#status'), 'Ready');
    // Weapon and armour cards
    await page.select('#weapon-select', 'ranged:bolt_action');
    assert.equal(await text(page, '#weapon-damage'), '6');
    await page.select('#armor-select', 'flak_vest');
    assert.match(await text(page, '#armor-coverage'), /vitals/);
    // Autosave survives a reload
    await type(page, '#name', 'Renn'); await type(page, '#current-break', 'Major:Daze');
    await new Promise(r => setTimeout(r, 600));
    await page.reload({waitUntil: 'networkidle0'});
    assert.equal(await value(page, '#name'), 'Renn');
    assert.equal(await page.$eval(`.skill-row:has([data-skill="${c.passions[0]}"]) .burning`, el => el.checked), true);
    assert.match(await text(page, '#break-effect'), /Wander for one work period/);
    assert.equal(await value(page, '#weapon-select'), 'ranged:bolt_action');
    // Save to file, then load it into a fresh sheet
    const downloads = path.join(tmp, 'downloads-' + dir.replace(/\W/g, '_')); fs.mkdirSync(downloads, {recursive: true});
    const session = await page.createCDPSession();
    await session.send('Browser.setDownloadBehavior', {behavior: 'allow', downloadPath: downloads});
    await page.click('#save-json');
    const saved = path.join(downloads, 'Renn.rimworld-character.json');
    for (let i = 0; i < 50 && !fs.existsSync(saved); i++) await new Promise(r => setTimeout(r, 100));
    const state = JSON.parse(fs.readFileSync(saved, 'utf8'));
    assert.equal(state.fields.name, 'Renn');
    await fresh(page, base + dir + '/character_sheet.html');
    assert.equal(await value(page, '#name'), '');
    await (await page.$('#load-json')).uploadFile(saved);
    await page.waitForFunction(() => document.getElementById('name').value === 'Renn');
    // Print: toolbar hidden, PDF renders
    await page.emulateMediaType('print');
    assert.equal(await page.$eval('.sheet-toolbar', el => getComputedStyle(el).display), 'none');
    const pdf = await page.pdf({format: 'A4'});
    assert.ok(pdf.length > 20000, 'character sheet prints');
    await page.close();
    assert.deepEqual(problems, [], dir + ' character sheet problems');
}

async function checkBase(browser, base, dir, tmp) {
    const problems = [];
    const page = await open(browser, base + dir + '/base_sheet.html', problems);
    await fresh(page, base + dir + '/base_sheet.html');
    const rates = await page.$$eval('.tech-rate', els => els.map(e => e.textContent));
    assert.deepEqual(rates, ['Level × 100', 'Level × 300', 'Level × 600', 'Level × 1000']);
    assert.equal(await page.$$eval('#tech-categories', els => /undefined|No description/.test(els[0].textContent)), false);
    const before = Number(await text(page, '#wealth-score-display'));
    await page.select('#facility-select', 'workshop');
    await page.click('button[onclick="addFacility()"]');
    const built = Number(await text(page, '#wealth-score-display'));
    assert.ok(built > before, 'a facility adds Wealth');
    await page.click('.wreck-toggle');
    assert.equal(Number(await text(page, '#wealth-score-display')), before, 'a wrecked facility leaves Wealth');
    assert.match(await text(page, '.wrecked-note'), /repaired for \d+ CP/);
    await type(page, '#col-captives', 1);
    assert.match(await text(page, '#raid-preview'), /1 Captive awaits a Rescue quest/);
    await new Promise(r => setTimeout(r, 1300));
    await page.reload({waitUntil: 'networkidle0'});
    assert.equal(Number(await text(page, '#wealth-score-display')), before, 'wrecked state autosaves');
    assert.equal(await value(page, '#col-captives'), '1');
    const downloads = path.join(tmp, 'colony-' + dir.replace(/\W/g, '_')); fs.mkdirSync(downloads, {recursive: true});
    const session = await page.createCDPSession();
    await session.send('Browser.setDownloadBehavior', {behavior: 'allow', downloadPath: downloads});
    await page.click('#save-colony');
    const saved = path.join(downloads, "Hope_s_End.rimworld-colony.json");
    for (let i = 0; i < 50 && !fs.existsSync(saved); i++) await new Promise(r => setTimeout(r, 100));
    assert.ok(fs.existsSync(saved), 'colony file saved');
    await fresh(page, base + dir + '/base_sheet.html');
    assert.equal(await page.$$eval('.facility-card', els => els.length), 0);
    await (await page.$('#load-colony')).uploadFile(saved);
    await page.waitForFunction(() => document.querySelectorAll('.facility-card.wrecked').length === 1);
    await page.emulateMediaType('print');
    assert.ok((await page.pdf({format: 'A4'})).length > 20000, 'colony sheet prints');
    await page.close();
    assert.deepEqual(problems, [], dir + ' base sheet problems');
}

(async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rwrpg-sheets-'));
    const server = await serve();
    const base = 'http://127.0.0.1:' + server.address().port + '/';
    let browser;
    try {
        try { browser = await puppeteer.launch({args: process.platform === 'linux' ? ['--no-sandbox'] : []}); }
        catch (error) {
            console.log('Sheet browser check SKIPPED: no headless Chrome (' + error.message.split('\n')[0] + '). Run `npx puppeteer browsers install chrome-headless-shell`.');
            process.exitCode = required ? 1 : 0;
            return;
        }
        const dirs = ['sheets'];
        if (fs.existsSync(path.join(root, 'docs/sheets/character_sheet.html'))) dirs.push('docs/sheets');
        for (const dir of dirs) { await checkCharacter(browser, base, dir, tmp); await checkBase(browser, base, dir, tmp); }
        console.log('Sheets in ' + dirs.join(' and ') + ': no console errors; data, Passions, Burning, Incapable, Mood bands, Condition Bane cap, breaks, Captive, wrecked facilities, save/load and print passed.');
    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    } finally {
        if (browser) await browser.close();
        server.close();
        fs.rmSync(tmp, {recursive: true, force: true});
    }
})();
