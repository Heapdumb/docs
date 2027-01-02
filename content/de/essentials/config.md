---
title: Sprache und Texte
description: Die Sprache festlegen und jede Nachricht ändern.
---
Änderungen an diesen Dateien gelten nach einem Neustart.

## Sprache

In `plugins/Essentials/config.yml` gibt es nur eine Einstellung:

```yaml config.yml
language: auto
```

| Wert | Sprache |
|---|---|
| `auto` | Deutsch bei deutschem Minecraft, sonst Englisch |
| `en` | Englisch für alle |
| `de` | Deutsch für alle |

## Einen Text ändern

Die Texte stehen in `messages_de.yml` für Deutsch und `messages_en.yml` für Englisch. Such die Zeile und ändere, was zwischen den Anführungszeichen steht:

```yaml messages_de.yml
command:
  heal:
    heal-self: '&7Du fühlst dich wie &aneu&7.'
```

Wörter in geschweiften Klammern wie `{player}` füllt das Plugin aus. Du kannst sie verschieben oder weglassen. Löschst du eine ganze Zeile, wird der ursprüngliche Text benutzt.

## Nachricht beim Joinen

Sie steht ganz oben in denselben Dateien. Mit `auto` kommt sie in der Sprache von dem Spieler, der joint oder geht. Änderst du sie, dann also am besten in beiden Dateien.

```yaml messages_de.yml
listener:
  join: '&a{player} &7ist jetzt da'
  quit: '&c{player} &7ist gegangen'
```

## Farben

| Schreib | Das kommt raus |
|---|---|
| `&a` | Eine der 16 Minecraft-Farben, von `&0` bis `&f` |
| `&#FF6A45` | Jede Farbe als Hex-Code |
| `&l`, `&o`, `&n` | Fett, kursiv, unterstrichen |
| `&r` | Wieder normal |

> [!WARNING]
> Lass die Anführungszeichen um den Text stehen. Ein Apostroph im Text muss doppelt sein: `'Wie geht''s?'`.
