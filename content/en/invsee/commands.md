---
title: Commands and permissions
description: Open inventories and ender chests, and who is allowed to.
---
Both commands only work in the game, not in the console.

| Command | What it does |
|---|---|
| `/invsee <player>` | Opens the inventory of a player |
| `/ecsee <player>` | Opens their ender chest |

```text Example
/invsee Steve
```

The player has to be online, and you have to type the full name. Upper and lower case do not matter.

## Moving items

You see the real inventory, not a copy. If you take an item out, the player loses it right away. If you put one in, they have it right away. The player gets no message that you are looking.

> [!WARNING]
> Everyone who can look can also take items. There is no separate permission for looking only, so give these permissions only to people you trust.

## Permissions

| Permission | Allows | Who has it |
|---|---|---|
| `invsee.command.invsee` | `/invsee` | Operators |
| `invsee.command.ecsee` | `/ecsee` | Operators |

Invsee works with any permissions plugin. With LuckPerms, for example, this gives both to the group `mod`:

```text In the game or console
/lp group mod permission set invsee.command.invsee true
/lp group mod permission set invsee.command.ecsee true
```
