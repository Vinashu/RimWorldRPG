#!/usr/bin/env node
/**
 * Wire finished art into the chapters. Chapters only print an image if they contain an ![](...) line for it, so a file
 * dropped into art/ or images/ does nothing until it is linked. This script reads art_prompts/art_manifest.json and,
 * for every entry whose PNG exists and is not yet linked, inserts the image line at its planned place.
 *
 *   npm run art:wire                 -> dry run: prints what it would insert (changes nothing)
 *   npm run art:wire -- --write      -> applies the changes to chapters/*.md
 *   npm run art:wire -- --only ch06_wealth_score_01,ch04_mood_bands_01   -> limit to some ids
 *
 * Placement (the entry's "wire" field): after the [Art: ...] brief for that file if the chapter has one, else after
 * the named heading ("after-heading"), at the end of that heading's section ("section-end") or just before ("before-line", for example **Edge cases**) or just after ("after-line") the first line in the section that
 * starts with the entry's "anchor" text. An entry with
 * "replaces" swaps an older image line (for example images/old portraits) instead of adding one. Re-running is safe.
 */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const write = args.includes('--write');
const onlyArg = args.indexOf('--only');
const only = onlyArg >= 0 ? new Set(String(args[onlyArg + 1] || '').split(',').filter(Boolean)) : null;

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'art_prompts', 'art_manifest.json'), 'utf8'));
const chapterDir = path.join(root, 'chapters');
const texts = new Map();
const eols = new Map();
const load = name => {
    if (!texts.has(name)) {
        const raw = fs.readFileSync(path.join(chapterDir, name), 'utf8');
        eols.set(name, raw.includes('\r\n') ? '\r\n' : '\n');
        texts.set(name, raw.replace(/\r\n/g, '\n').split('\n'));
    }
    return texts.get(name);
};
const rel = file => '../' + file.replace(/\\/g, '/');
const headingText = line => { const m = line.match(/^(#{1,6})\s+(.*?)\s*$/); return m ? {level: m[1].length, text: m[2]} : null; };
const norm = s => s.replace(/[*`_]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

function findHeading(lines, wanted) {
    const target = norm(wanted);
    for (let i = 0; i < lines.length; i++) { const h = headingText(lines[i]); if (h && norm(h.text) === target) return {index: i, level: h.level}; }
    return null;
}
function artBriefEnd(lines, file) {
    const base = path.basename(file);
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].startsWith('[Art:') && lines[i].includes(base)) { let j = i; while (j < lines.length && !lines[j].trimEnd().endsWith(']')) j++; return j; }
    }
    return -1;
}
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

let planned = 0, skipped = 0, changed = new Set();
for (const entry of manifest.entries) {
    if (only && !only.has(entry.id)) continue;
    if (!entry.wire) continue;
    if (!fs.existsSync(path.join(root, entry.file))) continue;
    const lines = load(entry.wire.chapter);
    const target = rel(entry.file);
    const linked = lines.some(l => l.includes('(' + target + ')'));
    if (linked) { skipped++; continue; }
    const alt = entry.alt || '';
    const imageLine = `![${alt}](${target})`;
    if (entry.replaces) {
        const old = rel(entry.replaces);
        const at = lines.findIndex(l => /^!\[/.test(l) && l.includes('(' + old + ')'));
        if (at >= 0) {
            console.log(`${write ? 'REPLACE' : 'would replace'} ${entry.wire.chapter}:${at + 1}  ${old} -> ${target}`);
            lines[at] = imageLine; planned++; changed.add(entry.wire.chapter); continue;
        }
    }
    let insertAt = -1;
    let brief = artBriefEnd(lines, entry.file);
    const section = findHeading(lines, entry.wire.heading);
    if (brief >= 0 && section) {
        // Only trust the [Art:] brief when it sits inside the planned section (a few briefs are misplaced).
        let end = section.index + 1;
        while (end < lines.length) { const hh = headingText(lines[end]); if (hh && hh.level <= section.level) break; end++; }
        if (brief < section.index || brief >= end) brief = -1;
    }
    if (brief >= 0) insertAt = brief + 1;
    else {
        const h = findHeading(lines, entry.wire.heading);
        if (!h) { console.error(`SKIP ${entry.id}: heading "${entry.wire.heading}" not found in ${entry.wire.chapter}`); continue; }
        if (entry.wire.where === 'before-line' || entry.wire.where === 'after-line') {
            let end = h.index + 1;
            while (end < lines.length) { const hh = headingText(lines[end]); if (hh && hh.level <= h.level) break; end++; }
            const hit = lines.slice(h.index + 1, end).findIndex(l => l.startsWith(entry.wire.anchor));
            if (hit < 0) { console.error(`SKIP ${entry.id}: line starting "${entry.wire.anchor}" not found under "${entry.wire.heading}" in ${entry.wire.chapter}`); continue; }
            insertAt = h.index + 1 + hit + (entry.wire.where === 'after-line' ? 1 : 0);
        } else if (entry.wire.where === 'section-end') {
            let j = h.index + 1;
            while (j < lines.length) { const hh = headingText(lines[j]); if (hh && hh.level <= h.level) break; j++; }
            while (j > h.index + 1 && (lines[j - 1].trim() === '' || lines[j - 1].trim() === '---')) j--;
            insertAt = j;
        } else insertAt = h.index + 1;
    }
    const block = [];
    if (lines[insertAt - 1] !== undefined && lines[insertAt - 1].trim() !== '') block.push('');
    block.push(imageLine);
    if (lines[insertAt] !== undefined && lines[insertAt].trim() !== '') block.push('');
    console.log(`${write ? 'INSERT ' : 'would insert'} ${entry.wire.chapter}:${insertAt + 1}  ${imageLine}`);
    lines.splice(insertAt, 0, ...block); planned++; changed.add(entry.wire.chapter);
}
if (write) for (const name of changed) fs.writeFileSync(path.join(chapterDir, name), texts.get(name).join(eols.get(name)));
console.log(`${planned} image line(s) ${write ? 'written' : 'planned (dry run, nothing changed; add --write to apply)'}; ${skipped} already linked.`);
if (!planned && !skipped) console.log('No entry in art_manifest.json has its PNG on disk yet, so there is nothing to wire.');
