---
title: Befehle und Rechte
description: Alle Befehle mit Beispielen, und wer sie benutzen darf.
---
Alle Befehle funktionieren nur im Spiel. Ein Name in `[eckigen Klammern]` ist freiwillig: Ohne ihn gilt der Befehl für dich selbst. Andere Spieler müssen online sein, und du musst ihren Namen ganz ausschreiben.

## Für alle

| Befehl | Kurz | Was er macht |
|---|---|---|
| `/message <Spieler> <Nachricht>` | `/msg`, `/tell`, `/w` | Schreibt einem Spieler privat |
| `/reply <Nachricht>` | `/r` | Antwortet dem, der dir zuletzt geschrieben hat |

`/reply` geht erst, wenn dir jemand geschrieben hat. Verlässt du den Server, fängt es von vorne an.

## Für Admins

| Befehl | Kurz | Was er macht |
|---|---|---|
| `/fly [Spieler]` | | Schaltet das Fliegen ein oder aus |
| `/heal [Spieler]` | | Füllt die Herzen auf |
| `/food [Spieler]` | | Füllt den Hunger auf |
| `/gamemode <Modus> [Spieler]` | `/gm` | Ändert den Spielmodus |
| `/weather <Wetter>` | | Ändert das Wetter |

```text Beispiele
/gm c
/gm survival Steve
/weather klar
```

### Spielmodus

| Modus | Das kannst du schreiben |
|---|---|
| Überleben | `survival`, `s`, `0` |
| Kreativ | `creative`, `c`, `1` |
| Abenteuer | `adventure`, `a`, `2` |
| Zuschauer | `spectator`, `spec`, `3` |

### Wetter

| Wetter | Das kannst du schreiben |
|---|---|
| Klar | `klar`, `k`, `clear`, `c` |
| Regen | `regen`, `rain`, `r` |
| Gewitter | `gewitter`, `g`, `thunder`, `t` |

Der Befehl ändert das Wetter in der Welt, in der du gerade bist. Im Nether und im End gibt es kein Wetter, dort geht er nicht.

## Rechte

| Recht | Erlaubt | Wer es hat |
|---|---|---|
| `essentials.message` | `/message` und `/reply` | Alle |
| `essentials.fly` | `/fly` | Operatoren |
| `essentials.heal` | `/heal` | Operatoren |
| `essentials.food` | `/food` | Operatoren |
| `essentials.gamemode` | `/gamemode` | Operatoren |
| `essentials.weather` | `/weather` | Operatoren |

Wer einen Befehl benutzen darf, darf ihn auch bei anderen Spielern benutzen. Mit LuckPerms bekommt zum Beispiel so die Gruppe `mod` das Recht zu heilen:

```text Im Spiel oder in der Konsole
/lp group mod permission set essentials.heal true
```

## Befehle in der Konsole

In der Konsole passiert bei unseren Befehlen nichts. Für Spielmodus und Wetter kannst du dort die von Minecraft nehmen, mit `minecraft:` davor:

```text Konsole
minecraft:weather clear
minecraft:gamemode creative Steve
```
