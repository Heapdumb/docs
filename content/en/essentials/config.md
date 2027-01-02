---
title: Language and texts
description: Choose the language and change every message.
---
Changes to these files apply after a restart.

## Language

There is only one setting in `plugins/Essentials/config.yml`:

```yaml config.yml
language: auto
```

| Value | Language |
|---|---|
| `auto` | German for players with a German Minecraft, otherwise English |
| `en` | English for everyone |
| `de` | German for everyone |

## Changing a text

The texts are in `messages_en.yml` for English and `messages_de.yml` for German. Find the line and change what is between the quotes:

```yaml messages_en.yml
command:
  heal:
    heal-self: '&7You feel like &anew&7.'
```

Words in curly brackets like `{player}` are filled in by the plugin. You can move them or leave them out. If you delete a whole line, the original text is used.

## Join message

It is at the top of the same files. With `auto`, it uses the language of the player who joins or leaves. So if you change it, it is best to change both files.

```yaml messages_en.yml
listener:
  join: '&a{player} &7is here'
  quit: '&c{player} &7has left'
```

## Colours

| Write | You get |
|---|---|
| `&a` | One of the 16 Minecraft colours, from `&0` to `&f` |
| `&#FF6A45` | Any colour as a hex code |
| `&l`, `&o`, `&n` | Bold, italic, underlined |
| `&r` | Back to normal |

> [!WARNING]
> Keep the quotes around the text. An apostrophe inside single quotes has to be written twice: `'You can''t do that'`.
