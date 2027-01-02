---
title: Erste Schritte
description: Server-Essentials installieren und loslegen.
---
Server-Essentials bringt die Befehle mit, die fast jeder Server braucht: fliegen, heilen, Spielmodus und Wetter ändern und private Nachrichten schreiben.

> [!NOTE]
> Server-Essentials ist noch eine Alpha. Es kommen laufend Befehle dazu. Findest du einen Fehler, sag uns auf unserem [Discord](https://discord.gg/VXWcBRu4Sj) Bescheid.

## Was du brauchst

| | |
|---|---|
| Server | Paper 1.21.11 oder neuer |
| Java | 21 für Minecraft 1.21.11, 25 ab Minecraft 26.1 |
| Andere Plugins | Keine |

## Installieren

1. Lade die neueste `.jar` von [GitHub](https://github.com/Heapdumb/Server-Essentials/releases) herunter.
2. Leg sie in den Ordner `plugins` und starte den Server neu.
3. Gib im Spiel `/heal` ein. Kommt eine Nachricht, läuft alles.

Zum ersten Mal ein Plugin? In der [Schritt-für-Schritt-Anleitung](../help/install.md) steht auch, wie du es aktualisierst.

> [!WARNING]
> Benutz Server-Essentials nicht zusammen mit EssentialsX. Beide heißen für den Server `Essentials`, deshalb startet nur eines davon.

## Was jetzt anders ist

Beim Joinen und Verlassen steht im Chat eine kurze Nachricht mit `[+]` und `[-]`. Du kannst sie [ändern](config.md#nachricht-beim-joinen).

Einige Befehle ersetzen die von Minecraft, zum Beispiel `/gamemode`, `/weather` und `/msg`. Was das für die Konsole heißt, steht [bei den Befehlen](commands.md#befehle-in-der-konsole).

## Die Dateien

Sie liegen alle in `plugins/Essentials/` und entstehen beim ersten Start.

| Datei | Was drin steht |
|---|---|
| `config.yml` | [Die Sprache](config.md#sprache) |
| `messages_de.yml`, `messages_en.yml` | [Alle Texte](config.md#einen-text-aendern) auf Deutsch und Englisch |
