---
title: Texte und Sprachen
description: Pakte umbenennen, Nachrichten ändern und eigene Farben benutzen.
---
Alle Texte stehen in zwei Dateien in `plugins/PactSMP/`: `messages_de.yml` für Deutsch und `messages_en.yml` für Englisch. Änderungen gelten nach einem Neustart.

## Einen Text ändern

Such die Zeile und ändere, was zwischen den Anführungszeichen steht. So benennst du einen Pakt um:

```yaml messages_de.yml
pacts:
  ember:
    name: '&6&lInferno'
    power: 'Feuer und Lava schaden dir nicht, deine Schläge zünden an'
    curse: 'Wasser und Regen tun dir weh'
```

Das ändert nur, was die Spieler lesen. Der Pakt macht dasselbe wie vorher, und in Befehlen heißt er weiterhin `ember`.

Löschst du eine Zeile, wird der ursprüngliche Text benutzt. Du kannst also nichts kaputt machen, wenn du zu viel entfernst.

## Platzhalter

Wörter in geschweiften Klammern füllt das Plugin aus. Du kannst sie verschieben oder weglassen.

```yaml
pact:
  stolen: '&6{killer}&7 hat &6{victim}&7 den Pakt {pact}&7 gestohlen!'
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
