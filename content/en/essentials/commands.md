---
title: Commands and permissions
description: All commands with examples, and who is allowed to use them.
---
All commands only work in the game. A name in `[square brackets]` is optional: without it, the command is for yourself. Other players have to be online, and you have to type their full name.

## For everyone

| Command | Short | What it does |
|---|---|---|
| `/message <player> <message>` | `/msg`, `/tell`, `/w` | Sends a private message to a player |
| `/reply <message>` | `/r` | Answers whoever wrote to you last |

`/reply` only works after someone has written to you. If you leave the server, it starts over.

## For admins

| Command | Short | What it does |
|---|---|---|
| `/fly [player]` | | Turns flying on or off |
| `/heal [player]` | | Refills the hearts |
| `/food [player]` | | Refills the hunger bar |
| `/gamemode <mode> [player]` | `/gm` | Changes the game mode |
| `/weather <weather>` | | Changes the weather |

```text Examples
/gm c
/gm survival Steve
/weather clear
```

### Game mode

| Mode | What you can type |
|---|---|
| Survival | `survival`, `s`, `0` |
| Creative | `creative`, `c`, `1` |
| Adventure | `adventure`, `a`, `2` |
| Spectator | `spectator`, `spec`, `3` |

### Weather

| Weather | What you can type |
|---|---|
| Clear | `clear`, `c` |
| Rain | `rain`, `r` |
| Thunder | `thunder`, `t` |

The command changes the weather in the world you are in. The Nether and the End have no weather, so it does not work there.

## Permissions

| Permission | Allows | Who has it |
|---|---|---|
| `essentials.message` | `/message` and `/reply` | Everyone |
| `essentials.fly` | `/fly` | Operators |
| `essentials.heal` | `/heal` | Operators |
| `essentials.food` | `/food` | Operators |
| `essentials.gamemode` | `/gamemode` | Operators |
| `essentials.weather` | `/weather` | Operators |

Everyone who can use a command can also use it on other players. With LuckPerms, for example, this lets the group `mod` heal:

```text In the game or console
/lp group mod permission set essentials.heal true
```

## Commands in the console

Our commands do nothing in the console. For the game mode and the weather, you can use the ones from Minecraft there, with `minecraft:` in front:

```text Console
minecraft:weather clear
minecraft:gamemode creative Steve
```
