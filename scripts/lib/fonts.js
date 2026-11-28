// Embedded print fonts for the PDF export and the art renderer (SIL Open Font License, via @fontsource).
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');

function fontFaces(need) {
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

module.exports = {fontFaces};
