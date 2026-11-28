#!/usr/bin/env node
/**
 * Export the rulebook as a print-ready PDF: cover, contents with page numbers, chapter openers,
 * two-column body, example boxes, sidebars, styled tables, running heads and page numbers.
 *
 *   npm run pdf                       -> output/RimWorldRPG_Rulebook.pdf (US Letter)
 *   node scripts/export_pdf.js --a4   -> A4 pages
 *   --placeholders                    -> draw labelled boxes where art is missing (layout proofs)
 *   --html                            -> also keep the intermediate HTML (output/print/rulebook_print.html)
 *   --png 1,5,12                      -> also render those PDF pages to PNG (output/print/page-N.png)
 *   --out path/to/file.pdf            -> choose the PDF path
 *
 * Chapters follow rulebook_toc.md, then the glossary as an appendix. Missing art never stops the
 * export: it is left out (or drawn as a placeholder) and listed at the end.
 * Requires the dev dependencies (npm install): puppeteer, pagedjs and the @fontsource fonts.
 */
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const flag = name => args.includes(name);
const option = name => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const pageSize = flag('--a4') ? 'A4' : 'letter';
const outFile = path.resolve(root, option('--out') || 'output/RimWorldRPG_Rulebook.pdf');
const workDir = path.join(root, "output", "print");
const pngPages = (option('--png') || '').split(',').map(Number).filter(n => n > 0);

function need(id) {
    const direct = path.join(root, 'node_modules', id);
    if (/\.(js|json)$/.test(id) && fs.existsSync(direct)) return direct;
    try { return require.resolve(id, {paths: [root]}); }
    catch (error) { console.error('Missing dependency "' + id + '". Run `npm install` in the repository folder first.'); process.exit(1); }
}

const markdown = require('./vendor/markdown-it/markdown-it.min.js')({html: true, breaks: true, typographer: false});
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

// ---------- Chapter order from rulebook_toc.md ----------
function chapterFiles() {
    const toc = fs.readFileSync(path.join(root, 'rulebook_toc.md'), 'utf8');
    const files = fs.readdirSync(path.join(root, 'chapters'));
    const order = [...toc.matchAll(/^## Chapter (\d+)/gm)].map(m => Number(m[1]));
    const chapters = order.map(n => files.find(f => new RegExp('^chapter_0?' + n + '_.*\\.md$').test(f))).filter(Boolean);
    if (chapters.length !== order.length) throw Error('rulebook_toc.md lists a chapter with no file in chapters/.');
    if (files.includes('ZZ_Glossary.md')) chapters.push('ZZ_Glossary.md');
    return chapters;
}

const slug = text => text.toLowerCase().replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&[a-z]+;|&#\d+;/g, '')
    .replace(/[^\w -]/g, '').trim().replace(/ /g, '-');
const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- Art ----------
const missingArt = new Set();
function artKind(src) {
    if (/chapter_art\//.test(src)) return 'opener';
    if (/diagrams\//.test(src)) return 'diagram';
    if (/icons\//.test(src)) return 'icon';
    if (/flavou?r\//.test(src)) return 'flavour';
    if (/images\/old\//.test(src)) return 'portrait';
    return 'spot';
}
function resolveArt(src) {
    const clean = decodeURIComponent(src.split('#')[0]);
    if (/^(https?:|data:)/.test(clean)) return clean;
    const file = path.resolve(root, 'chapters', clean);
    if (fs.existsSync(file)) return pathToFileURL(file).href;
    missingArt.add(path.relative(root, file).replace(/\\/g, '/'));
    return null;
}
function figure(src, alt) {
    const kind = artKind(src);
    const url = resolveArt(src);
    const name = src.replace(/^(\.\.\/)+/, '');
    if (url) return `<figure class="art art-${kind}"><img src="${url}" alt="${escapeHtml(alt && !/\.png$/i.test(alt) ? alt : '')}"></figure>`;
    if (!flag('--placeholders')) return '';
    const label = {diagram: 'Diagram', icon: 'Icon', flavour: 'Illustration', portrait: 'Portrait', spot: 'Illustration', opener: 'Chapter art'}[kind];
    return `<figure class="art art-${kind} missing"><div class="placeholder">${label}<small>${escapeHtml(name)}</small></div></figure>`;
}

// ---------- Markdown to print HTML ----------
function chapterHtml(file, index) {
    const id = path.basename(file, '.md');
    let md = fs.readFileSync(path.join(root, 'chapters', file), 'utf8').replace(/\r\n/g, '\n');
    md = md.replace(/\[Art:[\s\S]*?\]\s*/gi, '');                        // production briefs are not printed
    const titleLine = md.match(/^# (.+)$/m);
    const fullTitle = titleLine ? titleLine[1].trim() : id;
    md = md.replace(/^# .+\n/m, '');
    // The first chapter_art image becomes the opener banner.
    let openerSrc = null;
    md = md.replace(/!\[[^\]]*\]\((\.\.\/art\/chapter_art\/[^)]+)\)\s*/, (_, src) => { openerSrc = src; return ''; });
    let html = markdown.render(md).replace(/^\s*<hr>\s*/, '');

    // Images: classify, resolve, degrade gracefully.
    html = html.replace(/<p>\s*<img src="([^"]+)" alt="([^"]*)"\s*\/?>\s*<\/p>/g, (_, src, alt) => figure(src, alt));
    html = html.replace(/<img src="([^"]+)" alt="([^"]*)"\s*\/?>(\s*<br\s*\/?>)?/g, (_, src, alt) => figure(src, alt));

    // A figure cannot sit inside a paragraph: lift it out in front.
    html = html.replace(/<p>\s*(<figure[\s\S]*?<\/figure>)\s*/g, '$1<p>').replace(/<p>\s*<\/p>/g, '');

    // Heading ids match the web build's anchors (chapter--section) so cross-references work.
    const seen = new Map();
    html = html.replace(/<h([2-6])>([\s\S]*?)<\/h\1>/g, (_, level, inner) => {
        let anchor = id + '--' + slug(inner);
        const count = (seen.get(anchor) || 0) + 1; seen.set(anchor, count);
        if (count > 1) anchor += '-' + count;
        return `<h${level} id="${anchor}">${inner}</h${level}>`;
    });
    // Links between chapters become internal links.
    html = html.replace(/href="(?:\.\/)?((?:chapter_\d+_\w+|ZZ_Glossary))\.md(?:#([^"]*))?"/g, (_, chapter, section) =>
        `href="#${section ? chapter + '--' + section : chapter}"`);
    html = html.replace(/href="(?:\.\.\/)?(playtest|sheets|data)\/([^"]+)"/g, (_, dir, rest) => `href="${pathToFileURL(path.join(root, dir, rest)).href}"`);

    // Procedure labels from STYLE_GUIDE.md.
    html = html.replace(/<p><strong>(When it applies|How it works|Edge cases|Steps|Example)<\/strong>(?:<br>\s*)?/g, (_, label) =>
        `<span class="label">${label}</span><p>`).replace(/<p>\s*<\/p>/g, '');
    // Worked examples become example boxes.
    html = html.replace(/<p><strong>(Example[^<]*)<\/strong>([\s\S]*?)<\/p>/g, (_, head, body) =>
        `<div class="example"><p><strong>${head}</strong>${body.replace(/^\s*<br>\s*/, '')}</p></div>`);
    html = html.replace(/<span class="label">Example<\/span><p>([\s\S]*?)<\/p>/g, (_, body) =>
        `<div class="example"><p><strong>Example</strong>${body}</p></div>`);
    // An example heading on its own line takes the paragraphs that follow it (up to three) into its box.
    html = html.replace(/<div class="example"><p><strong>([^<]*)<\/strong>\s*<\/p><\/div>\s*((?:<p>[\s\S]*?<\/p>\s*|<ul>[\s\S]*?<\/ul>\s*|<ol>[\s\S]*?<\/ol>\s*){1,3}?)(?=<h\d|<hr|<figure|<span class="label"|<div|<table|<p><strong>|$)/g,
        (_, head, body) => `<div class="example"><p><strong>${head}</strong></p>${body}</div>`);
    // Wide tables span both columns.
    html = html.replace(/<table>([\s\S]*?)<\/table>/g, (whole, inner) => {
        const cols = ((inner.match(/<tr>([\s\S]*?)<\/tr>/) || ['', ''])[1].match(/<t[hd]/g) || []).length;
        const perRow = inner.length / Math.max(1, (inner.match(/<tr>/g) || []).length);
        const long = perRow > 330 || (cols >= 4 && perRow > 200);
        return cols >= 5 || long ? `<table class="wide">${inner}</table>` : whole;
    });
    // Pregen stat blocks (Greyhook).
    html = html.replace(/(<h3 id="[^"]+">[^<]+<\/h3>\s*(?:<figure class="art art-portrait[\s\S]*?<\/figure>\s*)?<p><strong>Attributes<\/strong>[\s\S]*?<\/p>)/g,
        '<div class="statblock">$1</div>');

    const appendix = id === 'ZZ_Glossary';
    const match = fullTitle.match(/^(Chapter \d+)\s*[:\-–]\s*(.+)$/);
    const kicker = appendix ? 'Appendix' : match ? match[1] : '';
    const title = appendix ? fullTitle : match ? match[2] : fullTitle;
    const openerArt = openerSrc ? resolveArt(openerSrc) : null;
    const art = openerArt ? `<img class="opener-art" src="${openerArt}" alt="">`
        : openerSrc && flag('--placeholders') ? `<div class="opener-art missing">Chapter art · ${escapeHtml(openerSrc.replace(/^(\.\.\/)+/, ''))}</div>` : '';
    return {
        id, title, kicker,
        sections: [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map(m => ({id: m[1], title: m[2].replace(/<[^>]+>/g, '')})),
        html: `<section class="chapter${appendix ? ' appendix glossary' : ''}" id="${id}">
  <header class="opener${art ? '' : ' plain'}">${art}<div class="opener-title">${kicker ? `<span class="num">${kicker}</span>` : ''}<h1>${escapeHtml(title)}</h1></div></header>
  <div class="body">${html}</div>
</section>`
    };
}

// ---------- Fonts (SIL OFL via @fontsource) ----------
function fontFaces() {
    const faces = [['Barlow Condensed', 'barlow-condensed', [400, 600, 700], false], ['Barlow', 'barlow', [400, 500, 600, 700], true],
        ['Source Serif 4', 'source-serif-4', [400, 600, 700], true]];
    let css = '';
    for (const [family, pkgName, weights, italic] of faces) {
        const dir = path.dirname(need('@fontsource/' + pkgName + '/package.json'));
        for (const weight of weights) for (const style of italic ? ['normal', 'italic'] : ['normal']) {
            for (const subset of ['latin', 'latin-ext']) {
                const file = path.join(dir, 'files', `${pkgName}-${subset}-${weight}-${style}.woff2`);
                if (!fs.existsSync(file)) continue;
                const range = subset === 'latin'
                    ? 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'
                    : 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF';
                css += `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:block;src:url("${pathToFileURL(file).href}") format("woff2");unicode-range:${range};}\n`;
            }
        }
    }
    return css;
}

// ---------- Document ----------
function buildHtml() {
    const chapters = chapterFiles().map(chapterHtml);
    const coverFile = ['images/_RimWorld TTRPG Cover with Logo.png', 'images/_RimWorld TTRPG Cover.png'].map(f => path.join(root, f)).find(f => fs.existsSync(f));
    const logoFile = path.join(root, 'images/logo/RimWorldRPG.png');
    const css = fs.readFileSync(path.join(root, 'styles/pdf_styles.css'), 'utf8').replace('size: var(--page-size, letter);', `size: ${pageSize};`);
    const toc = chapters.map(c => `<li class="toc-chapter"><a href="#${c.id}"><span class="toc-label">${c.kicker ? c.kicker + ' · ' : ''}${escapeHtml(c.title)}</span><span class="toc-dots"></span></a>
      ${c.id === 'ZZ_Glossary' ? '' : `<ol>${c.sections.map(s => `<li class="toc-section"><a href="#${s.id}"><span class="toc-label">${s.title}</span><span class="toc-dots"></span></a></li>`).join('')}</ol>`}</li>`).join('\n');
    const date = new Date().toISOString().slice(0, 10);
    const cover = coverFile
        ? `<section class="cover has-art"><img class="cover-art" src="${pathToFileURL(coverFile).href}" alt=""><div class="cover-shade"></div>
             <div class="cover-foot"><span>Version ${pkg.version} · ${date}</span><span class="badge">Tabletop RPG</span></div></section>`
        : `<section class="cover"><div class="ridge"></div><div class="cover-text"><div class="kicker">A tabletop roleplaying game of the Rim</div>
             <h1 class="title">RimWorld<br><span>RPG</span></h1>
             <div class="subtitle">Crash-land, build a colony, keep your people sane, and tell the story the Storyteller throws at you.</div></div>
             <div class="cover-foot"><span>Version ${pkg.version} · ${date}</span><span class="badge">Tabletop RPG</span></div></section>`;
    const credits = `<section class="front credits">${fs.existsSync(logoFile) ? `<img class="logo" src="${pathToFileURL(logoFile).href}" alt="RimWorld RPG">` : ''}
      <h2>RimWorld RPG</h2>
      <p>Version ${pkg.version}. Printed ${date}.</p>
      <p>A fan-made tabletop adaptation inspired by <em>RimWorld</em> by Ludeon Studios. Not affiliated with or endorsed by Ludeon Studios. Rules facts adapted from the community <em>RimWorld Wiki</em> are cited in the chapters and in playtest/BALANCE_RESULTS.md.</p>
      <p>Set in Barlow Condensed, Barlow and Source Serif 4, all under the SIL Open Font License 1.1.</p></section>`;
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>RimWorld RPG ${pkg.version}</title>
<style>${fontFaces()}\n${css}</style>
<script>window.PagedConfig = { auto: true, after: (flow) => { window.__pagedPages = flow.total; window.__pagedDone = true; } };</script>
<script src="${pathToFileURL(need('pagedjs/dist/paged.polyfill.js')).href}"></script>
</head><body>
${cover}
${credits}
<nav class="front toc"><h2>Contents</h2><ol>${toc}</ol></nav>
${chapters.map(c => c.html).join('\n')}
</body></html>`;
    return {html, chapters: chapters.length};
}

async function launch(puppeteer) {
    const tries = [{}];
    const local = [process.env.CHROME_PATH,
        'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
        'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(p => p && fs.existsSync(p));
    for (const executablePath of local) tries.push({executablePath});
    let last;
    for (const extra of tries) {
        try { return await puppeteer.launch({headless: true, args: process.platform === 'linux' ? ['--no-sandbox'] : [], ...extra}); }
        catch (error) { last = error; }
    }
    throw Error('No usable Chrome or Edge. Run `npx puppeteer browsers install chrome-headless-shell` or set CHROME_PATH.\n' + last.message);
}

async function main() {
    const puppeteer = require(need('puppeteer'));
    fs.mkdirSync(workDir, {recursive: true});
    const {html, chapters} = buildHtml();
    const htmlFile = path.join(workDir, 'rulebook_print.html');
    fs.writeFileSync(htmlFile, html);
    const browser = await launch(puppeteer);
    try {
        const page = await browser.newPage();
        const problems = [];
        page.on('pageerror', error => problems.push(error.message));
        page.on('console', message => { if (message.type() === 'error') problems.push(message.text()); });
        await page.goto(pathToFileURL(htmlFile).href, {waitUntil: 'load', timeout: 0});
        await page.waitForFunction('window.__pagedDone === true', {timeout: 10 * 60 * 1000, polling: 500});
        const pages = await page.evaluate(() => document.querySelectorAll('.pagedjs_page').length);
        // Report pages where printed content (text, tables, art) runs past the page area.
        const overflowPages = await page.evaluate(() => [...document.querySelectorAll('.pagedjs_page')].map((p, i) => {
            const area = p.querySelector('.pagedjs_page_content');
            if (!area) return 0;
            const edge = area.getBoundingClientRect().right + 2;
            const wide = [...area.querySelectorAll('p, li, table, figure, img, h1, h2, h3, h4, pre, blockquote')]
                .some(el => el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().right > edge);
            return wide ? i + 1 : 0; }).filter(Boolean));
        const overflow = overflowPages.length;
        fs.mkdirSync(path.dirname(outFile), {recursive: true});
        await page.pdf({path: outFile, preferCSSPageSize: true, printBackground: true, timeout: 0, outline: true, tagged: true});
        if (pngPages.length) {
            const size = await page.evaluate(() => { const p = document.querySelector('.pagedjs_page'); return {w: p.offsetWidth, h: p.offsetHeight}; });
            await page.setViewport({width: size.w, height: size.h, deviceScaleFactor: 1.5});
            for (const n of pngPages) {
                const box = await page.evaluate(i => { const p = document.querySelectorAll('.pagedjs_page')[i - 1]; if (!p) return null; const r = p.getBoundingClientRect(); return {x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height}; }, n);
                if (box) await page.screenshot({path: path.join(workDir, `page-${n}.png`), clip: box, captureBeyondViewport: true});
            }
        }
        if (!flag('--html')) fs.rmSync(htmlFile, {force: true});
        const bytes = fs.statSync(outFile).size;
        console.log(`PDF: ${path.relative(root, outFile)} · ${pages} pages · ${chapters} chapters · ${pageSize} · ${(bytes / 1048576).toFixed(1)} MB`);
        if (overflow) console.warn(`Warning: content wider than the page area on page(s) ${overflowPages.join(', ')}.`);
        if (problems.length) console.warn('Browser messages:\n' + [...new Set(problems)].join('\n'));
        if (missingArt.size) console.warn(`Missing art (${missingArt.size}) ${flag('--placeholders') ? 'drawn as placeholders' : 'left out'}:\n` + [...missingArt].sort().join('\n'));
    } finally {
        await browser.close();
    }
}

main().catch(error => { console.error(error.message || error); process.exit(1); });
