// Macht aus den Markdown-Dateien in content/ die fertige Seite in dist/.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, watch, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, posix } from 'node:path';
import { Marked } from 'marked';
import { icons, landing, notFound, page, escape as esc } from './template.mjs';
import site from './site.mjs';

const LANGS = ['en', 'de'];
const pick = (value, lang) => typeof value === 'string' ? value : value[lang] ?? value.en;
const slugify = text => text.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Englisch liegt ganz oben, Deutsch unter de/
const urlOf = (lang, section, name) => (lang === 'en' ? '' : lang + '/') + (section ? `${section}/${name}/` : '');
// Alle Links sind relativ, die Seite läuft also unter jeder Adresse
const relative = (from, to) => (posix.relative('/' + from, '/' + to) || '.') + (to === '' || to.endsWith('/') ? '/' : '');

let problems;

function read(lang, section, name) {
    const file = `content/${lang}/${section}/${name}.md`;
    if (!existsSync(file)) return null;
    const match = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').match(/^\uFEFF?---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n([\s\S]*))?$/);
    const meta = Object.fromEntries((match?.[1] ?? '').split('\n').map(line => line.match(/^(\w+):\s*(.+)$/)?.slice(1)).filter(Boolean));
    if (!meta.title || !meta.description) problems.push(`${file}: Oben fehlen title oder description.`);
    return {file, title: meta.title ?? name, description: meta.description ?? '', body: match?.[2] ?? ''};
}

// Kommentare und Schlüssel in YAML leicht einfärben
const yaml = code => esc(code).split('\n').map(line => /^\s*#/.test(line) ? `<i>${line}</i>` : line.replace(/^(\s*(?:- )?)([\w.-]+)(:)/, '$1<b>$2</b>$3')).join('\n');

// Eigene Blöcke: ```pact zeichnet eine Karte, ```versions holt die Versionen von der Homepage
const blocks = {
    pact(text, words) {
        const {symbol = '', color = '#FFFFFF', name = '', power = '', curse = ''} = Object.fromEntries(text.split('\n').map(line => line.match(/^(\w+):\s*(.+)$/)?.slice(1)).filter(Boolean));
        return `<div class="pact"><span class="symbol" style="color:${esc(color)}" aria-hidden="true">${esc(symbol)}&#xFE0E;</span><div><p><span class="plus">${words.power}</span>${esc(power)}</p><p><span class="minus">${words.curse}</span>${esc(curse)}</p></div></div>\n`;
    },
    versions: (text, words) => `<div class="versions" data-versions="${esc(text.trim())}"><p><a href="${site.homepage}projects.html#${slugify(text)}">${words.versionsLink}</a></p></div>\n`,
};

function render(entry, words) {
    const used = new Map(), headings = [], sections = [{id: '', title: '', text: ''}];
    const plain = html => html.replace(/<\/?(?:a|b|i|code|strong|em)\b[^>]*>/g, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    const marked = new Marked({
        renderer: {
            heading({tokens, depth}) {
                const html = this.parser.parseInline(tokens), base = slugify(plain(html)) || 'teil', n = used.get(base) ?? 0;
                used.set(base, n + 1);
                const id = n ? `${base}-${n + 1}` : base;
                headings.push({id, depth, title: plain(html)});
                return `<h${depth} id="${id}">${html}<a class="anchor" href="#${id}" aria-label="${words.anchor}">#</a></h${depth}>\n`;
            },
            code({text, lang = ''}) {
                const [kind, ...title] = lang.split(' ');
                if (blocks[kind]) return blocks[kind](text, words);
                return `<figure class="code">${title.length ? `<figcaption>${esc(title.join(' '))}</figcaption>` : ''}<pre tabindex="0"><code>${kind === 'yaml' ? yaml(text) : esc(text)}</code></pre><button class="copy" type="button" hidden>${words.copy}</button></figure>\n`;
            },
            blockquote({tokens}) {
                const html = this.parser.parse(tokens), type = html.match(/^<p>\[!(NOTE|TIP|WARNING)\]\s*/);
                if (!type) return `<blockquote>${html}</blockquote>\n`;
                const kind = type[1].toLowerCase();
                return `<aside class="box ${kind}">${icons[kind]}<div>${html.replace(type[0], '<p>')}</div></aside>\n`;
            },
            table(token) {
                const row = (cells, tag) => `<tr>${cells.map((cell, i) => `<${tag}${tag === 'td' ? ` data-label="${esc(plain(this.parser.parseInline(token.header[i].tokens)))}"` : ''}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join('')}</tr>`;
                return `<table>${token.header.some(cell => cell.text) ? `<thead>${row(token.header, 'th')}</thead>` : ''}<tbody>${token.rows.map(cells => row(cells, 'td')).join('')}</tbody></table>\n`;
            },
            link({href, tokens}) {
                return `<a href="${esc(href)}"${/^https?:/.test(href) ? ' rel="noopener"' : ''}>${this.parser.parseInline(tokens)}</a>`;
            },
        },
    });
    const html = marked.parse(entry.body);
    // Text pro Überschrift, für die Suche
    for (const part of html.split(/(?=<h[23] id=)/)) {
        const head = part.match(/^<h[23] id="([^"]+)">([\s\S]*?)<a class="anchor"/);
        if (head) sections.push({id: head[1], title: plain(head[2]), text: ''});
        sections.at(-1).text = plain(part.replace(/^<h[23] id=[\s\S]*?<\/h[23]>/, '').replace(/<button[\s\S]*?<\/button>/g, ''));
    }
    return {html, headings, sections: sections.filter(s => s.id || s.text)};
}

function build() {
    problems = [];
    const pages = [], out = 'dist';
    for (const lang of LANGS) for (const section of site.sections) for (const name of section.pages) {
        const own = read(lang, section.id, name), entry = own ?? read('en', section.id, name);
        if (!entry) { problems.push(`content/en/${section.id}/${name}.md fehlt, steht aber in site.mjs.`); continue; }
        if (!own) console.warn(`Hinweis: content/${lang}/${section.id}/${name}.md fehlt, dort steht der englische Text.`);
        pages.push({...entry, lang, section, name, translated: Boolean(own), url: urlOf(lang, section.id, name), ...render(entry, page.words[lang])});
    }
    // Links auf andere .md-Dateien werden zu Seiten. Zeigt einer ins Leere, bricht der Bau ab
    for (const p of pages) p.html = p.html.replace(/href="([^"]*)"/g, (all, href) => {
        if (/^(https?:|mailto:)/.test(href)) return all;
        const [path, anchor] = href.split('#');
        const [section, file] = path ? posix.join(p.section.id, path).split('/') : [p.section.id, p.name + '.md'];
        const target = pages.find(x => x.lang === p.lang && x.section.id === section && x.name + '.md' === file);
        const found = target?.headings.some(h => h.id === anchor);
        // Ist nur eine der beiden Seiten übersetzt, heißen die Überschriften anders: dann führt der Link nach oben
        if (!target || (anchor && !found && target.translated === p.translated)) { problems.push(`${p.file}: Der Link "${href}" führt ins Leere.`); return all; }
        return `href="${path ? relative(p.url, target.url) : ''}${found ? '#' + anchor : ''}"`;
    });
    if (problems.length) {
        console.error('Nicht gebaut:\n' + [...new Set(problems)].map(p => '- ' + p).join('\n'));
        return false;
    }

    rmSync(out, {recursive: true, force: true});
    const write = (path, content) => { const file = join(out, path); mkdirSync(dirname(file), {recursive: true}); writeFileSync(file, content); };
    cpSync('assets', join(out, 'assets'), {recursive: true});
    const context = lang => ({site, lang, pick, relative, urlOf, pages: pages.filter(p => p.lang === lang)});
    for (const lang of LANGS) {
        const c = context(lang);
        write(urlOf(lang) + 'index.html', landing(c));
        c.pages.forEach((p, i) => write(p.url + 'index.html', page(c, p, c.pages[i - 1], c.pages[i + 1])));
        write(`assets/search-${lang}.json`, JSON.stringify(c.pages.flatMap(p => p.sections.map(s => ({url: p.url + (s.id && '#' + s.id), section: pick(p.section.name, lang), page: p.title, title: s.title, text: s.text})))));
    }
    write('404.html', notFound(context('en')));
    write('.nojekyll', '');
    write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
    write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...LANGS.map(lang => urlOf(lang)), ...pages.map(p => p.url)].map(url => `<url><loc>${site.url}${url}</loc></url>`).join('\n')}\n</urlset>\n`);
    console.log(`Fertig: ${pages.length} Seiten in dist/`);
    return true;
}

const ok = build();
if (!process.argv.includes('--dev')) process.exit(ok ? 0 : 1);

// npm run dev: zeigt die Seite am PC und baut bei jeder Änderung an den Texten neu
const types = {'.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.xml': 'text/xml'};
let timer;
for (const folder of ['content', 'assets']) watch(folder, {recursive: true}, () => { clearTimeout(timer); timer = setTimeout(build, 100); });
const port = Number(process.env.PORT) || 4000;
createServer((request, response) => {
    let path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = join('dist', posix.normalize(path)), type = types[extname(file)];
    if (type && existsSync(file)) return response.writeHead(200, {'content-type': type + '; charset=utf-8'}).end(readFileSync(file));
    response.writeHead(404, {'content-type': 'text/html; charset=utf-8'}).end(existsSync('dist/404.html') ? readFileSync('dist/404.html') : '');
}).listen(port, '127.0.0.1', () => console.log(`Vorschau: http://localhost:${port}`));