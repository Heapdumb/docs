---
title: Language and texts
description: Choose the language and change every message.
---
Changes to these files apply after a restart.

## Language

There is only one setting in `plugins/Invsee/config.yml`:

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
menus:
  invsee:
    title: '&8Backpack of {player}'
```

Words in curly brackets like `{player}` are filled in by the plugin. You can move them or leave them out. If you delete a whole line, the original text is used.

## Colours

| Write | You get |
|---|---|
| `&a` | One of the 16 Minecraft colours, from `&0` to `&f` |
| `&#FF6A45` | Any colour as a hex code |
| `&l`, `&o`, `&n` | Bold, italic, underlined |
| `&r` | Back to normal |

> [!WARNING]
> Keep the quotes around the text. An apostrophe inside single quotes has to be written twice: `'You can''t do that'`.
