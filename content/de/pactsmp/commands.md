---
title: Befehle und Rechte
description: Alles, was /pact kann, und wer es benutzen darf.
---
`/pakt` geht genauso. Alle Befehle funktionieren nur im Spiel, nicht in der Konsole.

## Für alle

| Befehl | Was er macht |
|---|---|
| `/pact` | Zeigt deine Pakte |
| `/pact see <Spieler>` | Zeigt die Pakte von einem anderen Spieler |
| `/pact language <de, en>` | Ändert die Sprache, nur für dich |

## Für Admins

| Befehl | Was er macht |
|---|---|
| `/pact give <Spieler> <Pakt>` | Gibt einem Spieler einen Pakt |
| `/pact remove <Spieler> <Pakt>` | Nimmt ihm einen Pakt weg |

Der Spieler muss online sein. Die Pakte heißen im Befehl in jeder Sprache `ember` (Glut), `shadow` (Schatten), `greed` (Gier) und `wind`.

```text Beispiel
/pact give Steve ember
```

Hat der Spieler den Pakt schon oder die Höchstzahl erreicht, ändert `give` nichts und sagt dir das.

## Rechte

| Recht | Erlaubt | Wer es hat |
|---|---|---|
| `pactsmp.commands.pact` | `/pact`, `see` und `language` | Alle |
| `pactsmp.commands.pact.modify` | `give` und `remove` | Operatoren |

Für `give` und `remove` braucht man beide. PactSMP funktioniert mit jedem Permissions-Plugin. Mit LuckPerms darf zum Beispiel so die Gruppe `mod` Pakte verwalten:

```text Im Spiel oder in der Konsole
/lp group mod permission set pactsmp.commands.pact.modify true
```
