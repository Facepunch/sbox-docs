---
title: "Reporting Errors"
icon: "🚨"
created: 2024-01-18
updated: 2026-12-15
---

# Reporting Errors

Report bugs on the [sbox-public issue tracker](https://github.com/Facepunch/sbox-public/issues). Search for an existing report first. In the editor you can also choose **Help > Report a Bug**.

## What to include

- Whether the problem happens in the game or the editor, your operating system and whether you're on the [staging branch](/getting-started/staging-branch.md).
- The steps to reproduce it, what you expected and what happened instead.
- The game, map or project you used. If a particular asset causes the problem, include a small example you can share.
- The log from the affected session. For graphics problems, include your GPU model and driver version.

## Error logs

Choose **Help > Open Log Folder** in the editor. You can also right-click s&box in Steam, choose **Manage > Browse local files** and open the `logs` folder.

![Opening the installation folder from Steam](./images/error-logs.png)

The game writes to `sbox.log` and the editor writes to `sbox-dev.log`. If you've restarted since the error, check the dated logs for the right session. Review the log for private information before attaching it to a public issue.

If you're pasting an error from the console, include the stack trace as text so we can search it.

## Hard crashes

If the game or editor closes unexpectedly, include the time of the crash and your SteamID64 so we can find the matching crash report. Steps to reproduce the crash help us narrow down the cause.

## Common errors

### Steam Not Found

![Steam Not Found error](./images/steam-not-found.png)

Start Steam, sign in and launch the game or editor from your Steam library. If it still fails, restart Steam and verify the app's installed files.

### Failed to initialize Vulkan

![Vulkan initialization error](./images/failed-to-initialize-vulkan.png)

Check the [minimum GPU requirements](/getting-started/system-requirements.md). Your graphics driver needs to support Vulkan 1.3. Update the driver for the GPU running s&box. If your laptop has both integrated and dedicated graphics, check both drivers.

### Linux and Proton

The game and editor have native Linux builds. If you've forced Proton in Steam, clear the override under **Properties > Compatibility** and try again. If the problem also happens on the native build, include your distribution and driver version in the report.
