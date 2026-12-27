---
title: Install and update plugins
description: The same few steps for every plugin.
---
## Install

1. Stop the server.
2. Put the `.jar` file into the `plugins` folder.
3. Start the server.

Type `/plugins`. If the name is green, the plugin is running.

## Update

1. Stop the server and make a backup.
2. Delete the old `.jar`, but keep the folder with the plugin's name. Your settings are in there.
3. Put the new `.jar` into `plugins` and start the server.

> [!WARNING]
> Do not use `/reload`. It often breaks plugins and causes strange errors. Restart the server instead.

## The plugin does not start

- **Red in `/plugins`:** The reason is in the log. [How to send it to us](support.md#send-us-the-log)
- **Not listed at all:** Check that the file ends in `.jar` and is directly in `plugins`, not in a subfolder.
- **`Ambiguous plugin name`:** The plugin is in the folder twice. Delete the old file.
- **`Unsupported API version`:** Your server is too old for the plugin. Update the server.
