---
title: Common questions
description: Short answers to what server owners ask most.
---
## I killed someone and got nothing. Why?

You carry the maximum, you already have all their pacts, or you stole from the same player less than 30 minutes ago. [All the rules](stealing.md#killing-a-player)

## How do I reset a player?

1. Stop the server.
2. Open `plugins/PactSMP/pacts.yml` and delete the entry with the player's UUID, including the lines below it.
3. Start the server. The player gets a new first pact the next time they join.

To reset everyone, delete the whole file.

## A player has no pact at all

That only happens if an admin removed the last one. Give them a new one with `/pact give`.

## The scoreboard or tab list flickers or looks wrong

Another plugin probably changes the same thing. Turn it off in one of the two. In PactSMP that is [`scoreboard.enabled`](config.md#scoreboard-enabled) or [`tablist.enabled`](config.md#tablist-enabled).

## Can I add my own pacts?

Not yet. You can [rename](texts.md#changing-a-text) the four pacts and change their texts.

## Does it work on Spigot or Folia?

No. PactSMP needs features that only Paper has, and it does not start on Folia. Servers based on Paper, such as Purpur, should work, but we do not test them.
