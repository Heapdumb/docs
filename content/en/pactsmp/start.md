---
title: Getting started
description: Install PactSMP and see what happens when the first player joins.
---
## What you need

| | |
|---|---|
| Server | Paper 1.21.11 or newer |
| Java | 21 for Minecraft 1.21.11, 25 from Minecraft 26.1 on |
| Other plugins | None |

## Install

1. Get the `.jar`. There is no public download yet. We will announce it on our [Discord](https://discord.gg/VXWcBRu4Sj).
2. Put it into the `plugins` folder and restart the server.
3. Type `/pact` in the game. If a menu opens, everything works.

New to plugins? The [step-by-step guide](../help/install.md) also covers updates.

## What happens now

Everyone who joins for the first time gets one random pact, including players who were on your server before you added PactSMP. From then on it is about [stealing and losing](stealing.md).

Players see their pacts in the scoreboard on the right, as symbols in the tab list, and with `/pact`.

## The files

All of them are in `plugins/PactSMP/`.

| File | What is in it |
|---|---|
| `config.yml` | [Settings](config.md) such as the pact limit |
| `messages_en.yml`, `messages_de.yml` | [All texts](texts.md) in English and German |
| `pacts.yml` | Who has which pact |
| `languages.yml` | Who chose which language |

> [!WARNING]
> Stop the server before you edit `pacts.yml` or `languages.yml`. While it is running, the plugin overwrites your changes.
