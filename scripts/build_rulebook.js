const fs = require('fs');
const path = require('path');

const glossaryPath = path.join(__dirname, '../glossary/glossary.yml');

// List of chapters in order
const chapters = [
    '../chapters/chapter_01_core.md',
    '../chapters/chapter_02_character_creation.md',
    '../chapters/chapter_03_skills_and_checks.md',
    '../chapters/chapter_04_combat_and_survival.md',
    '../chapters/chapter_05_equipment.md',
    '../chapters/chapter_06_colony.md',
    '../chapters/chapter_07_world.md',
    '../chapters/chapter_08_storyteller.md',
    '../chapters/chapter_09_quickstart.md',
    '../chapters/ZZ_Glossary.md'
];

const outputFileName = '../output/RimWorldRPG_Rulebook.html';
const cssFileName = '../styles/rulebook_styles.css';

function slugify(term) {
    return term
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .trim()
        .replace(/\s+/g, '-');
}

function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeWhitespace(value) {
    return value.replace(/\s+/g, ' ').trim();
}

function parseYamlValue(value) {
    const trimmed = value.trim();
    if (!trimmed) return '';
    if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
        return trimmed.slice(1, -1);
    }
    return trimmed;
}

function parseGlossaryYaml(text) {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const terms = [];
    let inTerms = false;
    let current = null;

    for (let index = 0; index < lines.length; index += 1) {
        const raw = lines[index];
        const line = raw.replace(/\s+$/g, '');
        const trimmed = line.trim();

        if (!trimmed || trimmed.startsWith('#')) {
            continue;
        }

        if (!inTerms) {
            if (trimmed === 'terms:') {
                inTerms = true;
                continue;
            }
            throw new Error(`Line ${index + 1}: expected "terms:"`);
        }

        const listMatch = line.match(/^\s*-\s*(.*)$/);
        if (listMatch) {
            if (current) {
                terms.push(current);
            }
            current = {};
            const remainder = listMatch[1].trim();
            if (remainder) {
                const kvMatch = remainder.match(/^(term|definition):\s*(.*)$/);
                if (!kvMatch) {
                    throw new Error(`Line ${index + 1}: invalid list item`);
                }
                current[kvMatch[1]] = parseYamlValue(kvMatch[2]);
            }
            continue;
        }

        const kvMatch = line.match(/^\s*(term|definition):\s*(.*)$/);
        if (kvMatch) {
            if (!current) {
                throw new Error(`Line ${index + 1}: key/value outside list item`);
            }
            current[kvMatch[1]] = parseYamlValue(kvMatch[2]);
            continue;
        }

        throw new Error(`Line ${index + 1}: unrecognized content`);
    }

    if (current) {
        terms.push(current);
    }

    return { terms };
}

function loadGlossaryTerms() {
    if (!fs.existsSync(glossaryPath)) {
        throw new Error('Required glossary/glossary.yml is missing.');
    }

    const glossaryText = fs.readFileSync(glossaryPath, 'utf-8');
    const glossary = parseGlossaryYaml(glossaryText);
    if (!Array.isArray(glossary.terms)) {
        return [];
    }

    return glossary.terms
        .filter(entry => entry && typeof entry.term === 'string' && entry.term.trim())
        .map(entry => {
            const term = normalizeWhitespace(entry.term);
            return { term, anchor: slugify(term) };
        });
}

function buildTermMatcher(terms) {
    if (!terms.length) {
        return { regex: null, termMap: new Map() };
    }

    const sortedTerms = [...terms].sort((a, b) => b.term.length - a.term.length);
    const termMap = new Map(sortedTerms.map(entry => [entry.term.toLowerCase(), entry]));
    const pattern = sortedTerms.map(entry => escapeRegExp(entry.term)).join('|');
    const regex = new RegExp(pattern, 'gi');
    return { regex, termMap };
}

function isWordChar(char) {
    return /[A-Za-z0-9]/.test(char);
}

function replaceTerms(text, matcher) {
    if (!matcher.regex) {
        return text;
    }

    return text.replace(matcher.regex, (match, offset, full) => {
        const before = offset > 0 ? full[offset - 1] : '';
        const after = offset + match.length < full.length ? full[offset + match.length] : '';
        if (before && isWordChar(before)) return match;
        if (after && isWordChar(after)) return match;

        const entry = matcher.termMap.get(match.toLowerCase());
        if (!entry) return match;
        return `[${match}](#${entry.anchor})`;
    });
}

function replaceOutsideLinks(text, matcher) {
    const linkRegex = /!?\[[^\]]*\]\([^\)]*\)/g;
    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text))) {
        result += replaceTerms(text.slice(lastIndex, match.index), matcher);
        result += match[0].replace(/^(\[[^\]]*\])\((chapter_\d+_\w+)\.md(?:#([\w-]+))?\)$/, (_, label, chapter, section) => {
            const anchor = section ? chapter + '--' + section : chapter;
            return label + '(#' + anchor + ')';
        });
        lastIndex = match.index + match[0].length;
    }

    result += replaceTerms(text.slice(lastIndex), matcher);
    return result;
}

function linkifyInlineCode(line, matcher) {
    let result = '';
    let cursor = 0;

    while (true) {
        const tickStart = line.indexOf('`', cursor);
        if (tickStart === -1) {
            result += replaceOutsideLinks(line.slice(cursor), matcher);
            break;
        }

        let tickCount = 1;
        while (line[tickStart + tickCount] === '`') {
            tickCount += 1;
        }
        const fence = '`'.repeat(tickCount);
        const tickEnd = line.indexOf(fence, tickStart + tickCount);
        if (tickEnd === -1) {
            result += replaceOutsideLinks(line.slice(cursor), matcher);
            break;
        }

        result += replaceOutsideLinks(line.slice(cursor, tickStart), matcher);
        result += line.slice(tickStart, tickEnd + tickCount);
        cursor = tickEnd + tickCount;
    }

    return result;
}

function linkifyMarkdown(markdown, matcher, chapter) {
    const lines = markdown.split('\n');
    let inFence = false;
    let fenceMarker = null;

    const anchors = new Map();
    const processed = lines.map(line => {
        const trimmed = line.trim();
        const isFenceStart = !inFence && (trimmed.startsWith('```') || trimmed.startsWith('~~~'));
        if (isFenceStart) {
            inFence = true;
            fenceMarker = trimmed.startsWith('```') ? '```' : '~~~';
            return line;
        }

        if (inFence) {
            if (trimmed.startsWith(fenceMarker)) {
                inFence = false;
                fenceMarker = null;
            }
            return line;
        }

        const linkedLine = linkifyInlineCode(line, matcher);
        const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
        if (heading) {
            const section = heading[2].toLowerCase().replace(/[^\w -]/g, '').replace(/ /g, '-');
            const anchor = heading[1] === '#' ? chapter : chapter + '--' + section;
            const seen = anchors.get(anchor) || 0;
            anchors.set(anchor, seen+1);
            return '<div id="' + anchor + (seen ? '-'+(seen+1) : '') + '"></div>\n\n' + linkedLine;
        }
        return linkedLine;
    });

    return processed.join('\n');
}

const render = require('./vendor/markdown-it/markdown-it.min.js')({ html: true, breaks: true });
const root = path.resolve(__dirname, '..');
const docs = path.join(root,'docs');
const readerCss = fs.readFileSync(path.join(__dirname,cssFileName),'utf8');
const packetCss = fs.readFileSync(path.join(root,'styles/packet_styles.css'),'utf8');
const readerScript = fs.readFileSync(path.join(__dirname,'lib/rulebook_reader.js'),'utf8');
const artPlan = JSON.parse(fs.readFileSync(path.join(root,'art_prompts/art_manifest.json'),'utf8'));
const artLabels = new Map(artPlan.entries.map(entry => [entry.file,entry.alt]));
const glossaryTerms = loadGlossaryTerms();
const glossaryAnchors = new Set(glossaryTerms.map(term => term.anchor));
const matcher = buildTermMatcher(glossaryTerms);
const inlineBrief = /\[Art:[\s\S]*?\]\s*/gi;
const source = file => fs.readFileSync(path.join(__dirname,file),'utf8').replace(/\r\n/g,'\n').replace(inlineBrief,'');
const sections = chapters.map(file => {
    const id = path.basename(file,'.md');
    const markdown = source(file);
    const title = markdown.match(/^# (.+)$/m)[1];
    const content = id === 'ZZ_Glossary' ? '<div id="glossary"></div>\n\n'+markdown : linkifyMarkdown(markdown,matcher,id);
    const rendered = render.render(content);
    const html = rendered.replace(/href="#([\w-]+)"/g,(href,fragment) => {
        if (glossaryAnchors.has(fragment)) return href;
        const local = id+'--'+fragment;
        return rendered.includes('id="'+local+'"') ? 'href="#'+local+'"' : href;
    });
    return {id:id==='ZZ_Glossary'?'glossary':id,title,html};
});

const missingArt = new Set();
const copiedAssets = new Set();
function copyAsset(file) {
    if (copiedAssets.has(file)) return true;
    if (!fs.existsSync(path.join(root,file))) { missingArt.add(file); return false; }
    const dest=path.join(docs,file);
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.copyFileSync(path.join(root,file),dest);
    copiedAssets.add(file);
    return true;
}
function head(title,css) {
    return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><style>'+css+'</style></head>';
}
function readerLayout(title,nav,content,extraCss='') {
    return head(title,readerCss+extraCss)+`<body><a class="skip-link" href="#rulebook">Skip to rulebook</a><div class="reader">${nav}<main id="rulebook" tabindex="-1">${content}</main></div><script>${readerScript}</script></body></html>\n`;
}
function tables(html) {
    return html.replace(/<table>/g,'<div class="table-scroll" tabindex="0"><table>').replace(/<\/table>/g,'</table></div>');
}
fs.mkdirSync(docs,{recursive:true});
for(const directory of ['sheets','data']) fs.cpSync(path.join(root,directory),path.join(docs,directory),{recursive:true});
// Reserve each image's real aspect ratio before lazy loading, including on a deep link.
const imageDimensions = new Map();
function dimensions(file) {
    if (!file.endsWith('.png')) return '';
    if (!imageDimensions.has(file)) {
        const fd = fs.openSync(path.join(root,file),'r');
        const header = Buffer.alloc(24);
        try { fs.readSync(fd,header,0,header.length,0); }
        finally { fs.closeSync(fd); }
        imageDimensions.set(file,`width="${header.readUInt32BE(16)}" height="${header.readUInt32BE(20)}"`);
    }
    return imageDimensions.get(file);
}

function chapterLabel(title) {
    const chapter = /^Chapter (\d+):\s*(.+)$/.exec(title);
    return chapter ? {number:chapter[1], name:chapter[2]} : {number:'', name:title};
}

const escapeHtml = render.utils.escapeHtml;
function readerNav(prefix,packet) {
    const chapterLinks = sections.map(({id,title}) => {
        const {number,name} = chapterLabel(title);
        const label = number ? `<span class="nav-number"><span class="sr-only">Chapter </span>${number.padStart(2,'0')}</span>` : '';
        return `<li><a href="#${id}">${label}<span>${escapeHtml(name)}</span></a></li>`;
    }).join('\n');
    const tools = `<li><a href="${packet}">Greyhook print packet</a></li>
        <li><a href="${prefix}sheets/character_sheet.html">Character sheet</a></li>
        <li><a href="${prefix}sheets/base_sheet.html">Colony sheet</a></li>`;
    return navigation('Rulebook contents','#'+sections[0].id,chapterLinks,tools);
}

function navigation(label,home,chapterLinks,tools) {
    return `<nav class="book-nav" aria-label="${label}">
        <div class="nav-head"><a class="wordmark" href="${home}">RimWorld <b>RPG</b></a>
        <button class="contents-toggle" type="button" aria-controls="contents" aria-expanded="true" hidden>Contents <span aria-hidden="true">⌄</span></button></div>
        <div class="nav-body" id="contents"><h2>Contents</h2><ol class="chapter-list">${chapterLinks}</ol>
        <h2>At the table</h2><ul class="tools-list">
        ${tools}</ul></div></nav>`;
}

const artTypes = {chapter_art:'opener',icons:'icon',portraits:'portrait',storytellers:'portrait',diagrams:'diagram',flavour:'flavour'};
function readerChapter(section,prefix) {
    const {id,title} = section;
    const {number,name} = chapterLabel(title);
    let opener = '';
    // Put the existing fragment IDs on visible headings, preserving old bookmarks.
    let body = section.html.replace(/<div id="([^"]+)"><\/div>\s*<h([1-6])>/g,'<h$2 id="$1">')
        .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>\s*(?:<hr>\s*)?/,'');
    body = body.replace(/<img src="\.\.\/((?:images|art)\/[^"]+)" alt="([^"]*)"\s*\/?>/g, (_,file,alt) => {
        if (!copyAsset(file)) return '';
        const kind = file==='images/TheCrashSite.png' ? 'diagram' : artTypes[file.split('/')[1]] || 'spot';
        const url = prefix+file;
        const label = alt.startsWith('../') ? escapeHtml(artLabels.get(file) || '') : alt;
        const eager = kind==='opener' && id===sections[0].id;
        const img = `<img class="art-${kind}" ${dimensions(file)} ${eager?'fetchpriority="high"':'loading="lazy"'} src="${url}" alt="${label}">`;
        if (kind==='opener' && !opener) { opener=img; return ''; }
        return kind==='diagram' ? `<a class="diagram-link" href="${url}" aria-label="Full-size diagram: ${label}">${img}</a>` : img;
    }).replace(/<p>\s*<\/p>\s*/g,'');
    body = body.replace(/<p>(<img class="art-(\w+)"[^>]*>)<\/p>/g,'<figure class="illustration $2">$1</figure>');
    const kicker = number ? `<span class="chapter-number">Chapter ${number}</span>` : '';
    return `<article id="${id}" aria-labelledby="${id}-title" tabindex="-1">
        <header class="chapter-header${opener?' illustrated':''}">${opener}<div class="chapter-heading">${kicker}<h1 id="${id}-title">${escapeHtml(name)}</h1></div></header>
        <div class="chapter-body">${tables(body)}</div></article>`;
}

for(const [dest,prefix,packet] of [[path.join(docs,'index.html'),'','greyhook.html'],[path.join(__dirname,outputFileName),'../','../docs/greyhook.html']]) {
    const content=sections.map(section=>readerChapter(section,prefix)).join('\n');
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    fs.writeFileSync(dest,readerLayout('RimWorld RPG',readerNav(prefix,packet),content));
}

// Keep optional table references on paper when the full book is unavailable.
const combat=source(chapters[3]);
const injuries=combat.match(/### Major Injuries[\s\S]*?(\| d10 \| Injury \| Effect \|[\s\S]*?)\n\n/)[1];
const packet=sections[8];
const record=fs.readFileSync(path.join(root,'playtest/GREYHOOK_FIELD_PACKET.md'),'utf8');
const panic=combat.slice(combat.indexOf('### Panic Check'),combat.indexOf('**Renn at the freezer door.**'));
const reference = {id:'injury-reference',title:'Injury reference',html:render.render(injuries+'\n\n'+panic)};
const fieldRecord = {id:'field-record',title:record.match(/^# (.+)$/m)[1].trim(),html:render.render(record)};
const {scenarioHandout, observationSheets} = require('./lib/greyhook_packet');
const scenario = scenarioHandout(readerChapter(packet,''), packet.id);
const packetLinks = [...scenario.matchAll(/<h2 id="([^"]+)" tabindex="-1">([\s\S]*?)<\/h2>/g)]
    .map(([,id,title])=>`<li><a href="#${id}"><span>${title.replace(/<[^>]*>/g,'')}</span></a></li>`);
packetLinks.push('<li><a href="#injury-reference">Injury reference</a></li>','<li><a href="#field-record">Observation sheets</a></li>');
const packetTools = '<li><button class="print-packet" type="button" onclick="window.print()">Print packet</button></li><li><a href="index.html">Full rulebook</a></li>';
const packetNav = navigation('Greyhook packet contents','index.html',packetLinks.join('\n'),packetTools);
const packetContent = scenario + readerChapter(reference,'') + observationSheets(readerChapter(fieldRecord,''));
fs.writeFileSync(path.join(docs,'greyhook.html'),readerLayout('Greyhook Ridge · Playtest packet',packetNav,packetContent,'\n'+packetCss));
console.log('Built both rulebooks, the print packet, local art, data and sheets.');

if (missingArt.size) {
    console.warn('Missing art ('+missingArt.size+'):\n'+[...missingArt].sort().join('\n'));
    if (process.argv.includes('--strict')) process.exitCode=1;
}

// Reconcile the inventory at build time. Descriptions stay in README for maintainers to edit.
const readmePath = path.join(root, 'README.md');
const readme = fs.readFileSync(readmePath, 'utf8');
const descriptions = new Map([...readme.matchAll(/^- .scripts\/([^\x60]+)\x60 — (.+)$/gm)].map(m => [m[1], m[2].trim()]));
const toolNames = fs.readdirSync(__dirname, {withFileTypes:true}).filter(e=>e.isFile()).map(e=>e.name).sort();
const inventory = toolNames.map(name=>'- '+String.fromCharCode(96)+'scripts/'+name+String.fromCharCode(96)+(descriptions.has(name) ? ' — '+descriptions.get(name) : '')).join('\n');
const updated = readme.replace(/(<!-- tools:start -->)[\s\S]*?(<!-- tools:end -->)/,'$1\n'+inventory+'\n$2');
if(updated!==readme) fs.writeFileSync(readmePath,updated);
