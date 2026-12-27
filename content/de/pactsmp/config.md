---
title: Konfiguration
description: Jede Einstellung in der config.yml mit ihrem Standardwert.
---
Die Datei liegt unter `plugins/PactSMP/config.yml`. Änderungen gelten nach einem Neustart.

```yaml config.yml
language: auto
max-pacts: 3
steal-cooldown: 30
lose-pact-on-death: true

scoreboard:
  enabled: true
  footer: ''

tablist:
  enabled: true
```

## Regeln

### max-pacts

So viele Pakte kann ein Spieler gleichzeitig haben. Es gibt vier Pakte, mit `4` gibt es also kein Limit. Senkst du den Wert später, behalten alle, was sie schon haben.

### steal-cooldown

So viele Minuten musst du warten, bis du **demselben** Spieler wieder einen Pakt stehlen kannst. Bei allen anderen geht es weiterhin. `0` schaltet es aus. Ein Neustart setzt die Wartezeit zurück.

### lose-pact-on-death

Bei `true` verliert man mit mehr als einem Pakt einen, wenn man [ohne Killer](stealing.md#tod-ohne-killer) stirbt. Bei `false` können nur andere Spieler einem Pakte wegnehmen.

## Anzeige

### language

| Wert | Sprache |
|---|---|
| `auto` | Deutsch bei deutschem Minecraft, sonst Englisch |
| `en` | Englisch für alle |
| `de` | Deutsch für alle |

Wer mit `/pact language` eine Sprache wählt, behält sie, egal was hier steht.

### scoreboard.enabled

Zeigt rechts Pakte, Kills, Tode und wie viele online sind. Stell es auf `false`, wenn dort schon ein anderes Plugin ein Scoreboard zeigt.

### scoreboard.footer

Eine letzte Zeile im Scoreboard, zum Beispiel deine Server-Adresse. Leer lassen blendet sie aus. [Farben](texts.md#farben) gehen auch:

```yaml
scoreboard:
  footer: '&7play.example.com'
```

### tablist.enabled

Zeigt die Pakt-Symbole vor den Namen in der Tab-Liste. Wer die meisten Pakte hat, steht oben. Stell es auf `false`, wenn ein anderes Plugin deine Tab-Liste verwaltet.

> [!TIP]
> Nach dem Ändern geht etwas nicht mehr? Benenn die `config.yml` um und starte neu. Das Plugin legt eine frische an, und du kannst deine Werte einzeln übertragen.
