---
title: Texts and languages
description: Rename pacts, change messages and use your own colours.
---
All texts are in two files in `plugins/PactSMP/`: `messages_en.yml` for English and `messages_de.yml` for German. Changes apply after a restart.

## Changing a text

Find the line and change what is between the quotes. This is how you rename a pact:

```yaml messages_en.yml
pacts:
  ember:
    name: '&6&lInferno'
    power: 'Fire and lava cannot hurt you, your hits ignite'
    curse: 'Water and rain hurt you'
```

This only changes what players read. The pact does the same as before, and in commands it is still called `ember`.

If you delete a line, the original text is used. So you cannot break anything by removing too much.

## Placeholders

Words in curly brackets are filled in by the plugin. You can move them or leave them out.

```yaml
pact:
  stolen: '&6{killer}&7 stole the pact {pact}&7 from &6{victim}&7!'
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
