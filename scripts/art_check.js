#!/usr/bin/env node
/**
 * Check the art plan: art_prompts/art_manifest.json against the prompt files, the chapters and the images on disk.
 *
 *   npm run art:check                 -> plan checks (fast, no images needed); warns about off-spec images
 *   npm run art:check -- --images     -> also FAIL on any image that is present but off-spec (use after dropping art in)
 *   npm run art:check -- --verbose    -> also list every missing image
 *
 * Plan checks (errors): every manifest entry has a matching "### <id>" block in its prompt file with the same file,
 * class, status, priority and character-sheet refs; every prompt block has a manifest entry; every assembled prompt
 * carries the canonical header and negative block for its class; Verify strings occur in the cited chapter;
 * wire anchors and "replaces" targets exist; every [Art: ...] brief in a chapter has a plan; known stale rules
 * phrases are gone; raster prompts contain no text-in-image wording; Labels match the prompt and any SVG source.
 * Image checks (warnings, errors with --images): PNG size, aspect ratio and transparency against the class spec.
 */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const strictImages = args.includes('--images');
const verbose = args.includes('--verbose');
const errors = [], warnings = [], notes = [];
const err = m => errors.push(m), warn = m => warnings.push(m);
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const norm = s => s.replace(/\u00a0/g, ' ').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const exists = p => fs.existsSync(path.join(root, p));

const manifestPath = 'art_prompts/art_manifest.json';
if (!exists(manifestPath)) { console.error('Missing ' + manifestPath); process.exit(1); }
const manifest = JSON.parse(read(manifestPath));
const {classes, characters, canon, entries} = manifest;

// ---------- Chapters ----------
const chapterFiles = fs.readdirSync(path.join(root, 'chapters')).filter(f => f.endsWith('.md'));
const chapters = Object.fromEntries(chapterFiles.map(f => [f, read('chapters/' + f)]));
const chapterNorm = Object.fromEntries(Object.entries(chapters).map(([k, v]) => [k, norm(v)]));
const headingsOf = text => text.split('\n').map(l => l.match(/^#{1,6}\s+(.*?)\s*$/)).filter(Boolean).map(m => norm(m[1]));

// ---------- Prompt files ----------
const promptFiles = fs.readdirSync(path.join(root, 'art_prompts')).filter(f => f.endsWith('.md')).map(f => 'art_prompts/' + f);
const blocks = new Map(); // id -> {file, text}
for (const file of promptFiles) {
    const text = read(file);
    if (/^ART NEEDED:/m.test(text)) err(`${file}: still has an old "ART NEEDED:" block. Convert it to a "### <id>" entry.`);
    const parts = text.split(/^(?=### )/m).slice(1);
    for (const part of parts) {
        const head = part.match(/^### (\S+)/);
        if (!head || !/\*\*File:\*\*/.test(part)) continue;
        if (blocks.has(head[1])) err(`${file}: duplicate entry ${head[1]} (also in ${blocks.get(head[1]).file})`);
        blocks.set(head[1], {file, text: part});
    }
}

// ---------- Manifest structure ----------
const ids = new Set(), files = new Set();
const classNames = Object.keys(classes || {});
for (const c of ['illustration', 'icon', 'plate', 'negative']) if (!canon || !canon[c]) err(`manifest canon.${c} is missing`);
for (const [key, c] of Object.entries(characters || {})) if (!exists(c.sheet)) err(`character "${key}": sheet not found: ${c.sheet}`);
const sourceFor = new Map();
for (const e of entries) {
    const where = `entry ${e.id || '(no id)'}`;
    for (const f of ['id', 'file', 'class', 'status', 'priority', 'md', 'method', 'title']) if (!e[f]) err(`${where}: missing "${f}"`);
    if (!e.id) continue;
    if (ids.has(e.id)) err(`${where}: duplicate id`); ids.add(e.id);
    if (files.has(e.file)) err(`${where}: duplicate file ${e.file}`); files.add(e.file);
    if (!classNames.includes(e.class)) { err(`${where}: unknown class "${e.class}"`); continue; }
    const spec = classes[e.class];
    if (path.basename(e.file, '.png') !== e.id && e.id !== path.basename(path.dirname(e.file)) + '-' + path.basename(e.file, '.png') && !spec.freeName) err(`${where}: id must equal the file name without .png, or folder-file when two folders share a name (${e.file})`);
    if (!spec.dirs.some(d => e.file.startsWith(d))) err(`${where}: ${e.file} is not in a folder allowed for class ${e.class} (${spec.dirs.join(', ')})`);
    if (!/\.png$/.test(e.file)) err(`${where}: file must be a .png`);
    if (!['existing', 'regenerate', 'new'].includes(e.status)) err(`${where}: bad status ${e.status}`);
    if (!['svg', 'raster', 'plate+svg'].includes(e.method)) err(`${where}: bad method ${e.method}`);
    if ((e.method === 'svg' || e.method === 'plate+svg') && e.class !== 'diagram') err(`${where}: only diagrams use SVG`);
    if (e.class === 'diagram' && e.method === 'raster') err(`${where}: diagrams must be SVG (text policy)`);
    for (const r of e.refs || []) if (!characters[r]) err(`${where}: unknown character ref "${r}"`);
    if (!exists(e.md)) err(`${where}: prompt file missing ${e.md}`);
    if (e.wire) {
        const text = chapters[e.wire.chapter];
        if (!text) err(`${where}: wire chapter not found ${e.wire.chapter}`);
        else {
            const hs = headingsOf(text);
            if (e.wire.heading && !hs.includes(norm(e.wire.heading))) err(`${where}: heading "${e.wire.heading}" not found in ${e.wire.chapter}`);
            if (e.wire.where === 'before-line' || e.wire.where === 'after-line') {
                const lines = text.split('\n');
                const start = lines.findIndex(l => { const m = l.match(/^#{1,6}\s+(.*?)\s*$/); return m && norm(m[1]) === norm(e.wire.heading); });
                const level = start >= 0 ? lines[start].match(/^#+/)[0].length : 1;
                let end = start + 1;
                while (start >= 0 && end < lines.length && !(/^#{1,6}\s/.test(lines[end]) && lines[end].match(/^#+/)[0].length <= level)) end++;
                if (start >= 0 && !lines.slice(start + 1, end).some(l => l.startsWith(e.wire.anchor))) err(`${where}: no line starting "${e.wire.anchor}" under "${e.wire.heading}" in ${e.wire.chapter}`);
            }
            const linked = text.includes('(../' + e.file + ')');
            if (e.replaces && !linked && !text.includes('(../' + e.replaces + ')')) err(`${where}: replaces ${e.replaces}, which is not linked in ${e.wire.chapter}`);
        }
    }
    for (const v of e.verify || []) {
        if (!chapterNorm[v.chapter]) err(`${where}: verify chapter not found ${v.chapter}`);
        else if (!chapterNorm[v.chapter].includes(norm(v.text))) err(`${where}: verify text not found in ${v.chapter}: "${v.text}"`);
    }
    if ((e.method === 'svg' || e.method === 'plate+svg') && !(e.verify || []).length) err(`${where}: a diagram needs Verify strings that tie its numbers to a chapter`);
    if ((e.method === 'svg' || e.method === 'plate+svg') && !(e.labels || []).length) err(`${where}: a diagram needs Labels`);

    // matching prompt block
    const block = blocks.get(e.id);
    if (!block) { err(`${where}: no "### ${e.id}" block found in any art_prompts file`); continue; }
    if (block.file !== e.md) err(`${where}: block is in ${block.file}, manifest says ${e.md}`);
    const t = block.text;
    const field = name => (t.match(new RegExp('\\*\\*' + name + ':\\*\\*\\s*(.+)')) || [])[1] || '';
    if (!field('File').includes('`' + e.file + '`')) err(`${where}: block File line does not match ${e.file}`);
    if (!new RegExp('\\b' + e.class + '\\b').test(field('Class'))) err(`${where}: block Class line does not name ${e.class}`);
    if (!field('Status').toLowerCase().includes(e.status)) err(`${where}: block Status line does not say ${e.status}`);
    if (!field('Priority').includes(e.priority)) err(`${where}: block Priority line does not say ${e.priority}`);
    for (const r of e.refs || []) if (!t.includes('`' + characters[r].sheet + '`')) err(`${where}: block does not list the sheet for "${r}"`);
    if (e.wire && !t.includes(e.wire.chapter)) err(`${where}: block Place line does not name ${e.wire.chapter}`);
    for (const l of e.labels || []) {
        if (!t.includes(l)) err(`${where}: label "${l}" is not in the block`);
    }
    const fences = [...t.matchAll(/```text\n([\s\S]*?)```/g)].map(m => m[1]);
    if (e.method === 'svg') {
        if (fences.length) err(`${where}: an SVG diagram must not carry a raster prompt block`);
    } else {
        if (fences.length !== 1) err(`${where}: expected exactly one \`\`\`text prompt block, found ${fences.length}`);
        else {
            const p = fences[0];
            const header = e.class === 'icon' ? canon.icon : e.method === 'plate+svg' ? canon.plate : canon.illustration;
            if (!p.startsWith(header)) err(`${where}: prompt block must start with the canonical ${e.class === 'icon' ? 'icon' : e.method === 'plate+svg' ? 'plate' : 'illustration'} header`);
            if (!p.trimEnd().endsWith(canon.negative)) err(`${where}: prompt block must end with the canonical negative block`);
            if (/\blabel(l)?ed\b|\bcaption(ed)?\b|\breads\b|\bsays\b|\bwriting\b|"[^"\n]+"|“[^”\n]+”/i.test(p.slice(header.length, p.length - canon.negative.length)))
                err(`${where}: raster prompt contains text-in-image wording (labelled/caption/reads/quoted words). Describe shapes, not words.`);
        }
    }
    sourceFor.set(e.id, block);
}
for (const id of blocks.keys()) if (!ids.has(id)) err(`${blocks.get(id).file}: block ${id} has no manifest entry`);

// ---------- Stale rules phrases (older prompt files used to carry these) ----------
const stale = [
    'Quickstart Rules (Simplified)', 'Quickstart Variant', 'Dawn/Midday', 'Dawn, Midday', 'Midday', '1d6 + Current Stress', '13+ Extreme',
    'Stress Die=1 / Push / Threshold', 'Critical Failure', 'Random Negative Trait', '1 DP = negate', '2 DP = reduce', '3 DP = prevent',
    'Efficiency, Comfort', 'Enemies Turn', 'Players Turn', 'max ±40%', 'Tech + Buildings + Defense + Colonists', 'Tier 1/2/3/Critical',
    'Skill Points ranges (0–9, 10–19, 20–29, 30)', 'DC 12 → Branch', '2d10 + Attribute vs DC'
];
for (const file of promptFiles) {
    const text = read(file);
    for (const phrase of stale) if (text.toLowerCase().includes(phrase.toLowerCase())) err(`${file}: stale rules phrase "${phrase}"`);
}

// ---------- Chapters: [Art:] briefs and linked images ----------
const known = new Set(entries.map(e => e.file));
const replacedLegacy = new Set(entries.map(e => e.replaces).filter(Boolean));
for (const [name, text] of Object.entries(chapters)) {
    for (const m of text.matchAll(/^\[Art:\s*([^\s\]]+)/gm)) {
        const file = 'art/' + m[1].replace(/^flavor\//, 'flavour/');
        if (!known.has(file)) err(`chapters/${name}: [Art: ${m[1]}] has no entry in the manifest (${file})`);
    }
    for (const m of text.matchAll(/!\[[^\]]*\]\(\.\.\/((?:art|images)\/[^)]+\.png)\)/g)) {
        const file = decodeURIComponent(m[1]);
        if (!known.has(file) && !replacedLegacy.has(file) && /^art\//.test(file)) warn(`chapters/${name}: links ${file}, which the manifest does not plan`);
    }
}

// ---------- Images on disk ----------
function pngInfo(file) {
    const fd = fs.openSync(path.join(root, file), 'r');
    const buf = Buffer.alloc(33);
    fs.readSync(fd, buf, 0, 33, 0); fs.closeSync(fd);
    if (buf.readUInt32BE(0) !== 0x89504e47) return null;
    return {w: buf.readUInt32BE(16), h: buf.readUInt32BE(20), colorType: buf[25]};
}
let present = 0, missing = [], offSpec = 0;
for (const e of entries) {
    if (!files.has(e.file) || !classes[e.class]) continue;
    if (!exists(e.file)) { missing.push(e); continue; }
    present++;
    const info = pngInfo(e.file);
    if (!info) { (strictImages ? err : warn)(`${e.file}: not a PNG file`); offSpec++; continue; }
    const spec = classes[e.class];
    const problems = [];
    if (info.w < spec.minW || info.h < spec.minH) problems.push(`${info.w}x${info.h} is below the minimum ${spec.minW}x${spec.minH}`);
    const ratio = info.w / info.h;
    if (!spec.aspects.some(([a, b]) => Math.abs(ratio / (a / b) - 1) <= spec.tolerance)) problems.push(`aspect ${ratio.toFixed(2)} is not one of ${spec.aspects.map(a => a.join(':')).join(', ')}`);
    if (spec.alpha === 'none' && [4, 6].includes(info.colorType)) problems.push('has transparency; this class must be opaque');
    if (problems.length) {
        offSpec++;
        const legacy = e.status === 'existing' ? ' (existing legacy file; still prints, regenerate to the spec if its edges matter)' : '';
        (strictImages && e.status !== 'existing' ? err : warn)(`${e.file}: ${problems.join('; ')}${legacy}`);
    }
}
// Present images no chapter links yet
const unlinked = entries.filter(e => e.wire && exists(e.file) && !(chapters[e.wire.chapter] || '').includes('(../' + e.file + ')'));
if (unlinked.length) notes.push(`${unlinked.length} image(s) are on disk but not yet linked in a chapter. Run: npm run art:wire (then add --write): ${unlinked.slice(0, 6).map(e => e.id).join(', ')}${unlinked.length > 6 ? ', ...' : ''}`);

// ---------- Character reference sheets ----------
const missingRefs = Object.entries(characters).filter(([, c]) => c.ref && !exists(c.ref)).map(([k]) => k);
if (missingRefs.length) notes.push(`Character reference images not made yet (generate these first, see ART_BRIEF.md step 1): ${missingRefs.join(', ')}`);
for (const [key, c] of Object.entries(characters)) if (c.ref && exists(c.ref)) {
    const info = pngInfo(c.ref);
    if (info && Math.abs(info.w / info.h - 1.5) > 0.06) warn(`${c.ref}: reference sheets should be landscape 3:2 (1536x1024)`);
}

// ---------- Brief and wishlist exist and carry the canon ----------
for (const f of ['art_prompts/ART_BRIEF.md', 'art_prompts/IMAGE_WISHLIST.md']) if (!exists(f)) err('Missing ' + f);
if (exists('art_prompts/ART_BRIEF.md')) {
    const brief = read('art_prompts/ART_BRIEF.md');
    for (const key of ['illustration', 'icon', 'plate', 'negative']) if (canon[key] && !brief.includes(canon[key])) err(`ART_BRIEF.md does not contain the canonical ${key} text from the manifest`);
    for (const key of classNames) if (!brief.includes('`' + key + '`')) err(`ART_BRIEF.md does not describe the "${key}" class`);
}
if (exists('art_prompts/IMAGE_WISHLIST.md') && !read('art_prompts/IMAGE_WISHLIST.md').includes('ART_BRIEF.md')) err('IMAGE_WISHLIST.md must point to ART_BRIEF.md');

// ---------- Report ----------
const byStatus = {};
for (const e of entries) byStatus[e.status] = (byStatus[e.status] || 0) + 1;
console.log(`Art plan: ${entries.length} images (${Object.entries(byStatus).map(([k, v]) => v + ' ' + k).join(', ')}); ${present} on disk, ${missing.length} not made yet; ${Object.keys(characters).length} character sheets.`);
if (verbose && missing.length) for (const e of missing) console.log('  missing: ' + e.file + ' [' + e.status + ', ' + e.priority + ']');
for (const n of notes) console.log('note: ' + n);
for (const w of warnings) console.log('warn: ' + w);
for (const e of errors) console.error('ERROR: ' + e);
if (errors.length) { console.error(errors.length + ' art plan problem(s).'); process.exit(1); }
console.log('Art plan OK' + (warnings.length ? ` (${warnings.length} warning(s))` : '') + '.');
