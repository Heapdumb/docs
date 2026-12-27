---
title: Häufige Fragen
description: Kurze Antworten auf das, was Server-Besitzer am öftesten fragen.
---
## Ich habe jemanden getötet und nichts bekommen. Warum?

Du hast schon die Höchstzahl, du hast alle seine Pakte selbst oder du hast demselben Spieler vor weniger als 30 Minuten schon einen gestohlen. [Alle Regeln](stealing.md#einen-spieler-toeten)

## Wie setze ich einen Spieler zurück?

1. Stopp den Server.
2. Öffne `plugins/PactSMP/pacts.yml` und lösch den Eintrag mit der UUID vom Spieler, samt den Zeilen darunter.
3. Starte den Server. Beim nächsten Joinen bekommt der Spieler einen neuen ersten Pakt.

Willst du alle zurücksetzen, lösch die ganze Datei.

## Ein Spieler hat gar keinen Pakt

Das passiert nur, wenn ein Admin den letzten entfernt hat. Gib ihm mit `/pact give` einen neuen.

## Scoreboard oder Tab-Liste flackern oder sehen falsch aus

Wahrscheinlich ändert ein anderes Plugin dasselbe. Schalt es in einem von beiden aus. In PactSMP ist das [`scoreboard.enabled`](config.md#scoreboard-enabled) oder [`tablist.enabled`](config.md#tablist-enabled).

## Kann ich eigene Pakte hinzufügen?

Noch nicht. Du kannst die vier Pakte aber [umbenennen](texts.md#einen-text-aendern) und ihre Texte ändern.

## Geht es auch mit Spigot oder Folia?

Nein. PactSMP braucht Funktionen, die nur Paper hat, und auf Folia startet es nicht. Server, die auf Paper aufbauen, zum Beispiel Purpur, sollten gehen, wir testen sie aber nicht.
