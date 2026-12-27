# Heapdumb Docs

Die Doku zu allen Heapdumb-Plugins: https://heapdumb.github.io/docs/

## Text ändern

Alle Texte liegen als Markdown in `content/en/` und `content/de/`. Datei ändern, committen, pushen. GitHub baut die Seite dann neu, das dauert etwa eine Minute.

Am PC ansehen, mit Node.js 22 oder neuer:

```bash
npm install
npm run dev
```

Dann http://localhost:4000 öffnen. Texte in `content/` und Dateien in `assets/` baut die Vorschau von selbst neu, danach im Browser neu laden. Nach Änderungen an `site.mjs`, `template.mjs` oder `build.mjs` neu starten.

## Neue Seite

1. `content/en/pactsmp/name.md` und `content/de/pactsmp/name.md` anlegen. Ganz oben steht immer:

   ```
   ---
   title: Name im Menü
   description: Ein Satz, worum es geht.
   ---
   ```
2. In `site.mjs` beim Projekt unter `pages` eintragen: `'name'`

Fehlt die deutsche Datei, steht dort der englische Text mit einem Hinweis.

## Neues Projekt

In `site.mjs` einen Block kopieren und die Ordner `content/en/<id>/` und `content/de/<id>/` anlegen. Menü, Startseite und Suche kommen von selbst.

## Was man im Text benutzen kann

- Normales Markdown: Überschriften ab `##`, Listen, Tabellen, Links, Code
- Links auf andere Seiten über die Datei: `[Konfiguration](config.md)`, `[Installieren](../help/install.md)`, `[max-pacts](config.md#max-pacts)`. Führt einer ins Leere, bricht der Bau ab und nennt ihn. Online bleibt dann die alte Version.
- Hinweise: `> [!NOTE]`, `> [!TIP]` oder `> [!WARNING]` in der ersten Zeile, darunter `> Text`
- Code mit Titel: ` ```yaml config.yml `
- Pakt-Karten: siehe `content/en/pactsmp/pacts.md`

Die Versionen stehen nicht hier. Sie kommen automatisch von der Homepage, und dorthin von der Team-Website.

## Online stellen (einmalig)

1. **Öffentliches** Repository `docs` anlegen und alles pushen.
2. Auf GitHub: *Settings → Pages → Source* auf **GitHub Actions** stellen.
3. Unter *Actions* den Lauf *Docs* nochmal starten, falls der erste schon vorher gelaufen und rot ist.

Heißt das Repository anders, `url` und `repo` in `site.mjs` anpassen, heißt der Branch nicht `main`, auch `branch`.
