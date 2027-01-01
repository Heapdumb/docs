// Das HTML rund um die Texte: Kopfzeile, Menü, Inhaltsverzeichnis, Startseite.
// Eigene IDs fangen mit ui- an, damit sie nie mit einer Überschrift zusammenfallen.
export const escape = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const esc = escape;
const icon = (path, css = '') => `<svg class="icon ${css}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
export const icons = {
    note: icon('M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 11v5M12 8h.01'),
    tip: icon('M9 17h6M10 20h4M9 17c0-2-3-3.5-3-7a6 6 0 0 1 12 0c0 3.5-3 5-3 7'),
    warning: icon('M12 4.5L21 19.5H3zM12 10v4.5M12 17h.01'),
};
const search = icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4');

const WORDS = {
    en: {
        docs: 'Docs', search: 'Search', searchLong: 'Search the docs', menu: 'Menu', homepage: 'Homepage', theme: 'Switch between light and dark', other: 'Deutsch', skip: 'Skip to content',
        toc: 'On this page', previous: 'Previous', next: 'Next', edit: 'Edit this page on GitHub', copy: 'Copy', copied: 'Copied', anchor: 'Link to this section', none: 'Nothing found for', failed: 'Search is not available right now.',
        intro: 'Everything you need to run our plugins on your server.', power: 'Power', curse: 'Curse', versionsLink: 'All versions on our homepage', untranslated: '',
        missing: 'This page does not exist', missingText: 'It may have moved. Try the search or go back to the start.', home: 'To the docs',
        ask: 'Still stuck?', askLink: 'Ask on our Discord', foot: 'Heapdumb. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.', view: 'View', imprint: 'Legal notice', privacy: 'Privacy',
    },
    de: {
        docs: 'Doku', search: 'Suchen', searchLong: 'Doku durchsuchen', menu: 'Menü', homepage: 'Homepage', theme: 'Zwischen hell und dunkel wechseln', other: 'English', skip: 'Zum Inhalt',
        toc: 'Auf dieser Seite', previous: 'Zurück', next: 'Weiter', edit: 'Diese Seite auf GitHub bearbeiten', copy: 'Kopieren', copied: 'Kopiert', anchor: 'Link zu diesem Abschnitt', none: 'Nichts gefunden für', failed: 'Die Suche geht gerade nicht.',
        intro: 'Alles, was du brauchst, um unsere Plugins auf deinem Server zu benutzen.', power: 'Kraft', curse: 'Nachteil', versionsLink: 'Alle Versionen auf unserer Homepage', untranslated: 'Diese Seite gibt es noch nicht auf Deutsch.',
        missing: '', missingText: '', home: '',
        ask: 'Kommst du nicht weiter?', askLink: 'Frag auf unserem Discord', foot: 'Heapdumb. Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.', view: 'Ansehen', imprint: 'Impressum', privacy: 'Datenschutz',
    },
};

// Beides steht auf der Homepage, dort in derselben Sprache
const legal = (site, lang) => `<p class="small legal"><a href="${site.homepage}impressum?lang=${lang}">${WORDS[lang].imprint}</a><a href="${site.homepage}datenschutz?lang=${lang}">${WORDS[lang].privacy}</a></p>`;

function shell(c, {url, title, description, other, body, css = '', root}) {
    const {site, lang, relative, urlOf, pick} = c, w = WORDS[lang], to = target => root ? root + target : relative(url, target);
    const languages = other === undefined ? '' : `<link rel="canonical" href="${site.url}${url}">
<link rel="alternate" hreflang="${lang}" href="${site.url}${url}"><link rel="alternate" hreflang="${lang === 'en' ? 'de' : 'en'}" href="${site.url}${other}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${site.url}${url}">
<meta property="og:site_name" content="Heapdumb"><meta property="og:type" content="website"><meta property="og:image" content="${site.homepage}preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`;
    const menu = site.sections.map(section => {
        const pages = c.pages.filter(p => p.section === section), here = pages.some(p => p.url === url);
        return `<details${here || section.id === 'help' || site.sections.length < 4 ? ' open' : ''}><summary>${esc(pick(section.name, lang))}${section.versions ? `<small data-version="${esc(section.versions)}"></small>` : ''}</summary><ul>${
            pages.map(p => `<li><a href="${to(p.url)}"${p.url === url ? ' aria-current="page"' : ''}>${esc(p.title)}</a></li>`).join('')}</ul></details>`;
    }).join('\n');
    return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${languages}
<link rel="icon" href="${to('assets/favicon.svg')}" type="image/svg+xml">
<script src="${to('assets/theme.js')}"></script>
<link rel="stylesheet" href="${to('assets/style.css')}">
</head>
<body class="${css}" data-root="${root ?? relative(url, '')}" data-lang="${lang}" data-homepage="${site.homepage}">
<a class="skip" href="#ui-content">${w.skip}</a>
<header>
<button class="round menu" id="ui-menu" type="button" aria-expanded="false" aria-controls="ui-nav" aria-label="${w.menu}">${icon('M4 7h16M4 12h16M4 17h16')}</button>
<a class="logo" href="${to(urlOf(lang))}"><img src="${to('assets/favicon.svg')}" alt="" width="34" height="34"><span>Heapdumb <span>${w.docs}</span></span></a>
<button class="search" id="ui-search" type="button" aria-label="${w.searchLong}">${search}<span>${w.search}</span><kbd>/</kbd></button>
<div class="links"><a class="wide" href="${site.homepage}">${w.homepage}</a><a class="wide" href="${site.discord}">Discord</a>${other === undefined ? '' : `<a id="ui-language" href="${to(other)}" hreflang="${lang === 'en' ? 'de' : 'en'}" lang="${lang === 'en' ? 'de' : 'en'}">${w.other}</a>`}
<button class="round" id="ui-theme" type="button" aria-label="${w.theme}">${icon('M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z', 'moon')}${icon('M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5', 'sun')}</button></div>
</header>
<div class="frame">
<nav id="ui-nav" aria-label="${w.docs}">${menu}
<p class="narrow"><a href="${site.homepage}">${w.homepage}</a><a href="${site.discord}">Discord</a></p></nav>
${body}
</div>
<dialog id="ui-finder" aria-label="${w.searchLong}"><div class="field">${search}<input id="ui-query" type="text" inputmode="search" placeholder="${w.searchLong}" autocomplete="off" spellcheck="false" aria-label="${w.searchLong}" aria-controls="ui-hits"><button type="button" id="ui-close">Esc</button></div><div id="ui-hits" data-none="${w.none}" data-failed="${w.failed}"></div></dialog>
<script src="${to('assets/docs.js')}" data-copied="${w.copied}" data-view="${w.view}" defer></script>
</body>
</html>
`;
}

export function page(c, p, previous, next) {
    const {site, lang, relative, pick, urlOf} = c, w = WORDS[lang], parts = p.headings.filter(h => h.depth === 2 || h.depth === 3);
    const step = (target, css, label) => target ? `<a class="${css}" href="${relative(p.url, target.url)}"><small>${label}</small>${esc(target.title)}</a>` : '<span></span>';
    return shell(c, {
        url: p.url, title: `${p.title} · ${pick(p.section.name, lang)} · Heapdumb ${w.docs}`, description: p.description, other: urlOf(lang === 'en' ? 'de' : 'en', p.section.id, p.name),
        body: `<main id="ui-content"><article>
<p class="where">${esc(pick(p.section.name, lang))}</p>
<h1>${esc(p.title)}</h1>
<p class="lead">${esc(p.description)}</p>
${p.translated ? '' : `<aside class="box note">${icons.note}<div><p>${w.untranslated}</p></div></aside>`}
<div class="text"${p.translated ? '' : ' lang="en"'}>${p.html}</div>
</article>
<footer><div class="steps">${step(previous, 'previous', w.previous)}${step(next, 'next', w.next)}</div>
<p>${w.ask} <a href="${site.discord}">${w.askLink}</a></p><p><a href="${site.repo}/edit/${site.branch}/${p.file}">${w.edit}</a></p><p class="small">${w.foot}</p>${legal(site, lang)}</footer></main>
${parts.length > 1 ? `<nav class="toc" aria-label="${w.toc}"><b>${w.toc}</b><ul>${parts.map(h => `<li class="d${h.depth}"><a href="#${h.id}">${esc(h.title)}</a></li>`).join('')}</ul></nav>` : ''}`,
    });
}
page.words = WORDS;

export function landing(c) {
    const {site, lang, relative, pick, urlOf} = c, w = WORDS[lang], url = urlOf(lang);
    return shell(c, {
        url, title: `Heapdumb ${w.docs}`, description: w.intro, other: urlOf(lang === 'en' ? 'de' : 'en'), css: 'start',
        body: `<main id="ui-content"><h1>${lang === 'de' ? 'Doku' : 'Docs'}</h1><p class="lead">${w.intro}</p>
<button class="search big" id="ui-search-big" type="button">${search}<span>${w.searchLong}</span></button>
${site.sections.map(section => `<section><div><h2>${esc(pick(section.name, lang))}${section.versions ? `<small data-version="${esc(section.versions)}"></small>` : ''}</h2><p>${esc(pick(section.text, lang))}</p></div>
<ul>${c.pages.filter(p => p.section === section).map(p => `<li><a href="${relative(url, p.url)}"><b>${esc(p.title)}</b><span>${esc(p.description)}</span></a></li>`).join('')}</ul></section>`).join('\n')}
<footer><p>${w.ask} <a href="${site.discord}">${w.askLink}</a></p><p class="small">${w.foot}</p>${legal(site, lang)}</footer></main>`,
    });
}

// Kann unter jeder Adresse erscheinen, deshalb hier volle statt relative Links
export function notFound(c) {
    const w = WORDS.en;
    return shell(c, {url: '404', root: new URL(c.site.url).pathname, title: `${w.missing} · Heapdumb Docs`, description: w.missingText,
        body: `<main id="ui-content"><img src="${new URL(c.site.url).pathname}assets/confused.svg" alt="" width="200" height="203"><h1>${w.missing}</h1><p class="lead">${w.missingText}</p><p><a href="${new URL(c.site.url).pathname}">${w.home}</a></p></main>`});
}
