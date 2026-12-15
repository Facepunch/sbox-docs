---
title: "Running Local Projects"
icon: "📂"
created: 2025-07-09
updated: 2026-12-15
---

# Running Local Projects

Pass the full path to your game's `.sbproj` file to `+game` when starting a [dedicated server](/networking/dedicated-servers/index.md). Use the actual project filename, including the extension.

## Windows

```powershell
.\sbox-server.exe +game "C:\Projects\My Game\mygame.sbproj"
```

## Linux

```bash
./sbox-server +game "/home/me/projects/mygame/mygame.sbproj"
```

The server loads your local project. Clients can download missing assets from the server and hotload changes to shared game code.

See [Serverside Code](/networking/dedicated-servers/serverside-code.md) for code that should run only on your server.
