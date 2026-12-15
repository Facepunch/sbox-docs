---
title: "Asset Workshop"
icon: "📦"
created: 2026-12-15
updated: 2026-12-15
---

# Asset Workshop

An asset pack is a folder of editable files shared through the Steam Workshop. For example, you can share a set of props together with their source meshes, materials and textures. Installing a pack copies files into your project.

## Install a pack

1. Open **View > Asset Workshop** in the editor.
2. Select a pack and click **Install…**. Only install packs from creators you trust.
3. Check the destination. **Choose folder…** lets you change it, but moving the files can break references that rely on their original paths.
4. Select **Review files…** to choose what to copy. Check any files marked for replacement before overwriting local edits.
5. Click **Install**, then **Show in Asset Browser**.

You can edit the installed files and commit them to your project's source control. To pick up a newer version, install the pack again and review the changes.

## Publish a pack

Put the files you want to share in a folder under `Assets`, such as `Assets/Props/Garden`. Keep the source files and dependencies together so someone can use the pack in a new project.

1. In the Asset Browser, right-click the folder and select **Publish Asset Pack…**.
2. Enter a title and description, choose a preview image and choose who can see the pack.
3. Check the **Files** tab. If you see **External or missing inputs**, check which files your assets depend on outside the folder. Add any missing source files and refresh the list.
4. Select **Create item**. To update the same item later, publish the folder again and choose **Upload update**.

If you want players to load your content in a particular game, [publish an addon](/getting-started/project-types/addon-project.md) instead.
