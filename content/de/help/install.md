---
title: Plugins installieren und aktualisieren
description: Dieselben paar Schritte für jedes Plugin.
---
## Installieren

1. Stopp den Server.
2. Leg die `.jar`-Datei in den Ordner `plugins`.
3. Starte den Server.

Gib `/plugins` ein. Ist der Name grün, läuft das Plugin.

## Aktualisieren

1. Stopp den Server und mach ein Backup.
2. Lösch die alte `.jar`, aber behalte den Ordner mit dem Namen vom Plugin. Dort liegen deine Einstellungen.
3. Leg die neue `.jar` in `plugins` und starte den Server.

> [!WARNING]
> Benutz kein `/reload`. Es macht Plugins oft kaputt und löst seltsame Fehler aus. Starte den Server lieber neu.

## Das Plugin startet nicht

- **Rot bei `/plugins`:** Der Grund steht im Log. [So schickst du es uns](support.md#log-schicken)
- **Gar nicht in der Liste:** Schau, ob die Datei auf `.jar` endet und direkt in `plugins` liegt, nicht in einem Unterordner.
- **`Ambiguous plugin name`:** Das Plugin liegt doppelt im Ordner. Lösch die alte Datei.
- **`Unsupported API version`:** Dein Server ist zu alt für das Plugin. Aktualisiere den Server.
