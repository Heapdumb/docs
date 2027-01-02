---
title: Befehle und Rechte
description: Inventar und Endertruhe öffnen, und wer das darf.
---
Beide Befehle funktionieren nur im Spiel, nicht in der Konsole.

| Befehl | Was er macht |
|---|---|
| `/invsee <Spieler>` | Öffnet das Inventar von einem Spieler |
| `/ecsee <Spieler>` | Öffnet seine Endertruhe |

```text Beispiel
/invsee Steve
```

Der Spieler muss online sein, und du musst seinen Namen ganz ausschreiben. Groß- und Kleinschreibung ist egal.

## Items verschieben

Du siehst das echte Inventar und keine Kopie. Nimmst du ein Item heraus, ist es beim Spieler sofort weg. Legst du eines hinein, hat er es sofort. Der Spieler bekommt keine Nachricht, dass du hineinschaust.

> [!WARNING]
> Wer hineinschauen darf, darf auch Items herausnehmen. Nur zum Ansehen gibt es kein eigenes Recht. Gib die Rechte deshalb nur Leuten, denen du vertraust.

## Rechte

| Recht | Erlaubt | Wer es hat |
|---|---|---|
| `invsee.command.invsee` | `/invsee` | Operatoren |
| `invsee.command.ecsee` | `/ecsee` | Operatoren |

Invsee funktioniert mit jedem Permissions-Plugin. Mit LuckPerms darf zum Beispiel so die Gruppe `mod` beides:

```text Im Spiel oder in der Konsole
/lp group mod permission set invsee.command.invsee true
/lp group mod permission set invsee.command.ecsee true
```
