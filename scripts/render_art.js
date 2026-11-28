#!/usr/bin/env node
/**
 * Render hand-authored SVG diagrams to print-ready PNGs with the bundled fonts, so labels and numbers are exact.
 *
 *   npm run art:render                 -> every art_prompts/diagrams_src/*.svg -> art/diagrams/<id>.png
 *   npm run art:render -- ch06_wealth_score_01 ch04_mood_bands_01   -> only those ids
 *   node scripts/render_art.js --out some/dir     -> write PNGs somewhere else (default art/diagrams)
 *   node scripts/render_art.js --src some/dir     -> read SVGs from somewhere else
 *
 * The canvas size comes from the SVG's width/height (the template uses 2816 x 1536). Relative <image href> paths
 * (for an optional text-free raster plate) resolve from the SVG's folder. Requires puppeteer and the @fontsource fonts.
 */
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {fontFaces} = require('./lib/fonts');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const option = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const valueIndexes = new Set(['--out', '--src'].map(n => args.indexOf(n) + 1).filter(i => i > 0));
const ids = args.filter((a, i) => !a.startsWith('--') && !valueIndexes.has(i));
const srcDir = path.resolve(root, option('--src') || 'art_prompts/diagrams_src');
const outDir = path.resolve(root, option('--out') || 'art/diagrams');
const workDir = path.join(root, 'output', 'print');

function need(id) {
    const direct = path.join(root, 'node_modules', id);
    if (/\.(js|json)$/.test(id) && fs.existsSync(direct)) return direct;
    try { return require.resolve(id, {paths: [root]}); }
    catch (error) { console.error('Missing dependency "' + id + '". Run `npm install` in the repository folder first.'); process.exit(1); }
}

async function launch(puppeteer) {
    const tries = [{}];
    const local = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
        'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium',
        '/usr/bin/chromium-browser'].filter(p => p && fs.existsSync(p));
    for (const executablePath of local) tries.push({executablePath});
    let last;
    for (const extra of tries) {
        try { return await puppeteer.launch({headless: true, args: process.platform === 'linux' ? ['--no-sandbox'] : [], ...extra}); }
        catch (error) { last = error; }
    }
    throw Error('No usable Chrome or Edge. Run `npx puppeteer browsers install chrome-headless-shell` or set CHROME_PATH.\n' + last.message);
}

function absolutise(svg, dir) {
    return svg.replace(/(xlink:href|href)="([^"#][^"]*)"/g, (whole, attr, value) =>
        /^(data:|https?:|file:)/.test(value) ? whole : `${attr}="${pathToFileURL(path.resolve(dir, value)).href}"`);
}

async function main() {
    if (!fs.existsSync(srcDir)) { console.error('No SVG folder at ' + path.relative(root, srcDir) + '. Copy art_prompts/templates/diagram_template.svg there first.'); process.exit(1); }
    const files = fs.readdirSync(srcDir).filter(f => /\.svg$/i.test(f)).filter(f => !ids.length || ids.includes(path.basename(f, '.svg')));
    if (!files.length) { console.error('No matching SVG files in ' + path.relative(root, srcDir) + '.'); process.exit(1); }
    for (const id of ids) if (!files.includes(id + '.svg')) { console.error('No SVG named ' + id + '.svg in ' + path.relative(root, srcDir) + '.'); process.exit(1); }
    fs.mkdirSync(workDir, {recursive: true});
    fs.mkdirSync(outDir, {recursive: true});
    const puppeteer = require(need('puppeteer'));
    const browser = await launch(puppeteer);
    const fonts = fontFaces(need);
    let failed = 0;
    try {
        for (const file of files) {
            const raw = fs.readFileSync(path.join(srcDir, file), 'utf8').replace(/^<\?xml[^>]*\?>\s*/, '');
            const size = raw.match(/<svg[^>]*\swidth="(\d+)(?:px)?"[^>]*\sheight="(\d+)(?:px)?"/) || raw.match(/<svg[^>]*\sheight="(\d+)(?:px)?"[^>]*\swidth="(\d+)(?:px)?"/);
            const viewBox = raw.match(/viewBox="[\d.\s-]*?([\d.]+)\s+([\d.]+)"/);
            const width = size ? Number(size[1]) : viewBox ? Math.round(Number(viewBox[1])) : 2816;
            const height = size ? Number(size[2]) : viewBox ? Math.round(Number(viewBox[2])) : 1536;
            const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}\nhtml,body{margin:0;padding:0;background:transparent}svg{display:block}</style></head><body>${absolutise(raw, srcDir)}</body></html>`;
            const htmlFile = path.join(workDir, '_art_render.html');
            fs.writeFileSync(htmlFile, html);
            const page = await browser.newPage();
            const problems = [];
            page.on('pageerror', e => problems.push(e.message));
            page.on('requestfailed', r => problems.push('could not load ' + r.url().slice(0, 120)));
            await page.setViewport({width, height, deviceScaleFactor: 1});
            await page.goto(pathToFileURL(htmlFile).href, {waitUntil: 'load', timeout: 60000});
            await page.evaluate(() => document.fonts.ready);
            const out = path.join(outDir, path.basename(file, '.svg') + '.png');
            await page.screenshot({path: out, clip: {x: 0, y: 0, width, height}, omitBackground: true});
            await page.close();
            console.log((problems.length ? 'WARN ' : 'ok   ') + path.relative(root, out) + ' · ' + width + 'x' + height + (problems.length ? ' · ' + problems.join('; ') : ''));
            if (problems.length) failed++;
        }
    } finally { await browser.close(); fs.rmSync(path.join(workDir, '_art_render.html'), {force: true}); }
    if (failed) { console.error(failed + ' SVG(s) rendered with warnings. Fix missing images or script errors and render again.'); process.exit(1); }
}
main().catch(e => { console.error(e.message); process.exit(1); });
