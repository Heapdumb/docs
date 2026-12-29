---
title: Erste Schritte
description: PactSMP installieren und sehen, was beim ersten Spieler passiert.
---
## Was du brauchst

| | |
|---|---|
| Server | Paper 1.21.11 oder neuer |
| Java | 21 für Minecraft 1.21.11, 25 ab Minecraft 26.1 |
| Andere Plugins | Keine |

## Installieren

1. Hol dir die `.jar`. Einen öffentlichen Download gibt es noch nicht. Sobald es ihn gibt, erfährst du es auf unserem [Discord](https://discord.gg/VXWcBRu4Sj).
2. Leg sie in den Ordner `plugins` und starte den Server neu.
3. Gib im Spiel `/pact` ein. Öffnet sich ein Menü, läuft alles.

Zum ersten Mal ein Plugin? In der [Schritt-für-Schritt-Anleitung](../help/install.md) steht auch, wie du es aktualisierst.

## Was jetzt passiert

Wer zum ersten Mal joint, bekommt einen zufälligen Pakt. Das gilt auch für alle, die schon vor PactSMP auf deinem Server waren. Ab dann geht es ums [Stehlen und Verlieren](stealing.md).

Seine Pakte sieht man rechts im Scoreboard, als Symbole in der Tab-Liste und mit `/pact`.

## Die Dateien

Sie liegen alle in `plugins/PactSMP/`.

| Datei | Was drin steht |
|---|---|
| `config.yml` | [Einstellungen](config.md) wie das Pakt-Limit |
| `messages_en.yml`, `messages_de.yml` | [Alle Texte](texts.md) auf Englisch und Deutsch |
| `pacts.yml` | Wer welchen Pakt hat |
| `languages.yml` | Wer welche Sprache gewählt hat |

> [!WARNING]
> Stopp den Server, bevor du `pacts.yml` oder `languages.yml` änderst. Läuft er noch, überschreibt das Plugin deine Änderungen.
