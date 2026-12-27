---
title: Configuration
description: Every setting in config.yml, with its default value.
---
The file is `plugins/PactSMP/config.yml`. Changes apply after a restart.

```yaml config.yml
language: auto
max-pacts: 3
steal-cooldown: 30
lose-pact-on-death: true

scoreboard:
  enabled: true
  footer: ''

tablist:
  enabled: true
```

## Rules

### max-pacts

How many pacts a player can carry at once. There are four pacts, so `4` means there is no limit. If you lower it later, players keep what they already have.

### steal-cooldown

How many minutes you have to wait until you can steal from the **same** player again. You can still steal from everyone else. `0` turns it off. A restart resets the waiting time.

### lose-pact-on-death

With `true`, players with more than one pact lose one if they die [without a killer](stealing.md#dying-without-a-killer). With `false`, only other players can take pacts away.

## Display

### language

| Value | Language |
|---|---|
| `auto` | German for players with a German Minecraft, English for everyone else |
| `en` | English for everyone |
| `de` | German for everyone |

Whoever picks a language with `/pact language` keeps it, no matter what is set here.

### scoreboard.enabled

Shows pacts, kills, deaths and online players on the right. Set it to `false` if another plugin already shows a scoreboard there.

### scoreboard.footer

A last line in the scoreboard, for example your server address. Leave it empty to hide it. [Colours](texts.md#colours) work too:

```yaml
scoreboard:
  footer: '&7play.example.com'
```

### tablist.enabled

Shows the pact symbols in front of the names in the tab list. Whoever has the most pacts is at the top. Set it to `false` if another plugin manages your tab list.

> [!TIP]
> Something broke after editing? Rename `config.yml` and restart. The plugin creates a fresh one, and you can copy your values over one by one.
