const $ = id => document.getElementById('ui-' + id), script = document.currentScript, {root, lang, homepage} = document.body.dataset;
const make = (tag, text = '', css = '') => { const e = document.createElement(tag); e.textContent = text; e.className = css; return e; };

// ---------- Hell und dunkel (Startwert kommt aus theme.js) ----------
$('theme').onclick = () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* dann eben nur für jetzt */ }
};

// ---------- Menü am Handy ----------
const menu = open => { document.body.classList.toggle('menu-open', open); $('menu').setAttribute('aria-expanded', String(open)); };
$('menu').onclick = () => menu(!document.body.classList.contains('menu-open'));
addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); $('menu').focus(); } });
document.querySelector('#ui-nav [aria-current]')?.scrollIntoView({block: 'nearest'});

// ---------- Code kopieren ----------
if (navigator.clipboard) for (const button of document.querySelectorAll('.copy')) {
    const text = button.textContent;
    button.hidden = false;
    button.onclick = async () => {
        try {
            await navigator.clipboard.writeText(button.parentElement.querySelector('code').textContent);
            button.textContent = script.dataset.copied;
            setTimeout(() => button.textContent = text, 1500);
        } catch { /* Browser erlaubt es nicht */ }
    };
}

// ---------- Inhaltsverzeichnis: zeigt, wo man gerade ist ----------
const toc = [...document.querySelectorAll('.toc a')], heads = toc.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
if (toc.length) {
    const mark = () => {
        const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        const now = end ? heads.length - 1 : Math.max(0, heads.findLastIndex(h => h.getBoundingClientRect().top < 140));
        toc.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    };
    addEventListener('scroll', mark, {passive: true});
    mark();
}

// ---------- Suche ----------
let index = null, chosen = -1;
const finder = $('finder'), query = $('query'), hits = $('hits');
const simple = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
async function openSearch() {
    menu(false);
    if (!finder.open) finder.showModal();
    query.select();
    if (index) return;
    try {
        const answer = await fetch(`${root}assets/search-${lang}.json`);
        if (!answer.ok) throw new Error(answer.status);
        index = (await answer.json()).map(s => ({...s, find: {title: simple(s.title), page: simple(s.page), text: simple(s.text)}}));
        find();
    } catch {
        hits.replaceChildren(make('p', hits.dataset.failed));
    }
}
// Zeigt die Stelle im Text mit markierten Treffern
function snippet(text, words) {
    const at = Math.max(0, Math.min(...words.map(word => simple(text).indexOf(word)).filter(i => i >= 0), Infinity)), from = Number.isFinite(at) && at > 50 ? text.indexOf(' ', at - 45) + 1 : 0;
    const part = (from ? '… ' : '') + text.slice(from, from + 130) + (text.length > from + 130 ? ' …' : '');
    return highlight(part, words);
}
function highlight(text, words) {
    const box = document.createElement('span'), pattern = new RegExp(`(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    text.split(pattern).forEach((piece, i) => box.append(i % 2 ? make('mark', piece) : piece));
    return box;
}
function find() {
    const words = simple(query.value).split(/\s+/).filter(Boolean);
    chosen = -1;
    if (!words.length || !index) return hits.replaceChildren();
    const found = index.map(s => {
        let score = 0;
        for (const word of words) {
            const points = (s.find.title.startsWith(word) ? 12 : s.find.title.includes(word) ? 8 : 0) + (s.find.page.includes(word) ? s.title ? 3 : 14 : 0) + (s.find.text.includes(word) ? 2 : 0);
            if (!points) return null;
            score += points;
        }
        return {s, score};
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8);
    if (!found.length) return hits.replaceChildren(make('p', `${hits.dataset.none} „${query.value.trim()}“`));
    hits.replaceChildren(...found.map(({s}) => {
        const a = make('a');
        a.href = root + s.url;
        const title = make('b');
        title.append(highlight(s.title || s.page, words));
        a.append(title, make('small', s.title ? `${s.section}, ${s.page}` : s.section));
        if (s.text) a.append(snippet(s.text, words));
        a.onclick = () => finder.close();
        return a;
    }));
    choose(0);
}
function choose(i) {
    const list = [...hits.querySelectorAll('a')];
    if (!list.length) return;
    chosen = (i + list.length) % list.length;
    list.forEach((a, n) => a.classList.toggle('chosen', n === chosen));
    list[chosen].scrollIntoView({block: 'nearest'});
}
query.oninput = find;
query.onkeydown = event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); choose(chosen + (event.key === 'ArrowDown' ? 1 : -1)); }
    if (event.key === 'Enter') hits.querySelectorAll('a')[chosen]?.click();
};
$('close').onclick = () => finder.close();
finder.onclick = event => { if (event.target === finder) finder.close(); };
for (const id of ['search', 'search-big']) if ($(id)) $(id).onclick = openSearch;
addEventListener('keydown', event => {
    if ((event.key === 'k' && (event.ctrlKey || event.metaKey)) || (event.key === '/' && !event.ctrlKey && !event.metaKey && !/INPUT|TEXTAREA/.test(document.activeElement.tagName))) { event.preventDefault(); openSearch(); }
});

// ---------- Versionen: stehen nur auf der Homepage, von dort holen wir sie ----------
if (document.querySelector('[data-version],[data-versions]')) {
    const source = document.createElement('script');
    source.src = homepage + 'js/versions.js';
    source.onload = () => {
        const all = typeof VERSIONS === 'undefined' ? [] : VERSIONS, of = name => all.find(e => e.name.toLowerCase() === name.toLowerCase())?.versions ?? [];
        const label = v => v.channel && !v.version.toLowerCase().includes(v.channel) ? `${v.channel === 'alpha' ? 'Alpha' : 'Beta'} ${v.version}` : v.version;
        for (const e of document.querySelectorAll('[data-version]')) if (of(e.dataset.version)[0]) e.textContent = label(of(e.dataset.version)[0]);
        for (const box of document.querySelectorAll('[data-versions]')) box.prepend(...of(box.dataset.versions).map(v => {
            const item = make('section'), head = make('div');
            head.append(make('h2', label(v)));
            if (v.date) head.append(make('span', new Date(v.date + 'T12:00').toLocaleDateString(lang === 'de' ? 'de-AT' : 'en-GB', {day: 'numeric', month: 'long', year: 'numeric'})));
            item.append(head, make('p', v.text?.[lang] ?? v.text?.en ?? v.text?.de ?? ''));
            if (/^https:\/\//.test(v.link ?? '')) { const a = make('a', script.dataset.view); a.href = v.link; item.append(a); }
            return item;
        }));
    };
    document.head.append(source);
}
