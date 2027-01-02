---
title: Getting started
description: Install Server-Essentials and get going.
---
Server-Essentials brings the commands almost every server needs: fly, heal, change the game mode and the weather, and send private messages.

> [!NOTE]
> Server-Essentials is still an alpha, and we keep adding commands. If you find a bug, tell us on our [Discord](https://discord.gg/VXWcBRu4Sj).

## What you need

| | |
|---|---|
| Server | Paper 1.21.11 or newer |
| Java | 21 for Minecraft 1.21.11, 25 from Minecraft 26.1 on |
| Other plugins | None |

## Install

1. Download the latest `.jar` from [GitHub](https://github.com/Heapdumb/Server-Essentials/releases).
2. Put it into the `plugins` folder and restart the server.
3. Type `/heal` in the game. If you get a message, everything works.

New to plugins? The [step-by-step guide](../help/install.md) also covers updates.

> [!WARNING]
> Do not use Server-Essentials together with EssentialsX. The server knows both as `Essentials`, so only one of them starts.

## What is different now

When someone joins or leaves, the chat shows a short message with `[+]` or `[-]`. You can [change it](config.md#join-message).

Some commands replace the ones from Minecraft, for example `/gamemode`, `/weather` and `/msg`. What that means for the console is explained [with the commands](commands.md#commands-in-the-console).

## The files

All of them are in `plugins/Essentials/`. The plugin creates them on the first start.

| File | What is in it |
|---|---|
| `config.yml` | [The language](config.md#language) |
| `messages_en.yml`, `messages_de.yml` | [All texts](config.md#changing-a-text) in English and German |
