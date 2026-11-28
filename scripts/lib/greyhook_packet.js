// Packet-only additions to the chapter HTML. Rules and character stats come from the manuscript.
function writingLine(size='medium') {
    return `<span class="writing-line ${size}" aria-hidden="true"></span>`;
}

function scenarioHandout(chapter,id) {
    let html = chapter.replace(/href="#([^"]+)"/g,(link,fragment) =>
        fragment===id || fragment.startsWith(id+'--') ? link : `href="index.html#${fragment}"`);
    html = html.replace(/<h2 id="([^"]+)">/g,'<h2 id="$1" tabindex="-1">');
    const trackers = ['Current HP','Mood','Stress','Afternoon job','Evening job']
        .map(label => `<span>${label} ${writingLine(label.endsWith('job')?'medium':'short')}</span>`).join('');
    // Each pregen starts with its heading and a portrait at the start of its stat block.
    return html.replace(/(<h3\b[^>]*>(?:(?!<\/h3>)[\s\S])*<\/h3>\s*<p><img class="art-portrait"[\s\S]*?<\/p>)/g,
        `<section class="pregen-card">$1<div class="card-trackers">${trackers}</div></section>`);
}

function observationSheets(chapter) {
    return chapter.replace(/<h2>([^<]+)<\/h2>/g,(_,title) => {
        const id = 'record-'+title.toLowerCase().replace(/[^a-z0-9]+/g,'-');
        return `<h2 id="${id}">${title}</h2>`;
    }).replace(/_{5,}/g,blank => writingLine(blank.length>30?'long':blank.length<=6?'short':'medium'));
}

module.exports = {scenarioHandout, observationSheets};
