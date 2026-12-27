---
title: Commands and permissions
description: Everything /pact can do, and who is allowed to do it.
---
`/pakt` works as well. All commands only work in the game, not in the console.

## For everyone

| Command | What it does |
|---|---|
| `/pact` | Shows your pacts |
| `/pact see <player>` | Shows the pacts of another player |
| `/pact language <de, en>` | Changes the language, just for you |

## For admins

| Command | What it does |
|---|---|
| `/pact give <player> <pact>` | Gives a player a pact |
| `/pact remove <player> <pact>` | Takes a pact away |

The player has to be online. The pacts are called `ember`, `shadow`, `greed` and `wind`, in every language.

```text Example
/pact give Steve ember
```

If the player already has the pact or carries the maximum, `give` does nothing and tells you so.

## Permissions

| Permission | Allows | Who has it |
|---|---|---|
| `pactsmp.commands.pact` | `/pact`, `see` and `language` | Everyone |
| `pactsmp.commands.pact.modify` | `give` and `remove` | Operators |

For `give` and `remove` a player needs both. PactSMP works with any permissions plugin. With LuckPerms, for example, this lets the group `mod` manage pacts:

```text In the game or console
/lp group mod permission set pactsmp.commands.pact.modify true
```
