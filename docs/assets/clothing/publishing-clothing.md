---
title: "Publishing Clothing"
icon: "📩"
created: 2024-12-20
updated: 2026-12-15
---

# Publishing Clothing

## Set up a clothing definition

Prepare the VMDL for your Human clothing and a female fit if needed. Apply the clothing materials to each model.

In the Asset Browser, right-click a folder in your project and choose **New > Avatar > Clothing Definition**. Save the `.clothing` file.

Assign the main VMDL to **Model** and the optional fit to **Female Model**. If you leave **Female Model** empty, both bodies use the main model.

### Name and icon

Give the item a name, description and category. For a baseball cap, choose **Hat** so it appears in the right section of the character menu.

![Choosing the category for a hat](./images/give-your-clothing-a-suitable-name-and-description-in-this.gif)

Under **Icon**, set **Mode** to **Head** to frame the cap, then choose **Save Icon to Disk**.

![Generating a head thumbnail](./images/give-your-clothing-a-suitable-name-and-description-in-this-1.gif)

## Body slots

Slots determine which items can be worn together. Use **Slots Under** for the base layer and **Slots Over** for items worn on top. A baseball cap that only covers the top of the head uses `HeadTop` in **Slots Under**.

![Selecting body slots for a cap](./images/in-icon-we-can-generate-a-thumbnail-for-our-clothing-file.gif)

For example, a shirt and jacket can share the same area of the body if you assign them to different layers.

| Item | Slots Under | Slots Over |
| --- | --- | --- |
| Shirt | `Chest`, `LeftArm`, `RightArm` | None |
| Open jacket | None | `LeftArm`, `RightArm` |
| Closed jacket that covers the shirt | `Chest` | `LeftArm`, `RightArm` |

![Body slots on a shirt and jacket](./images/quick-guide-to-body-slots-1.png)

The open jacket leaves the shirt visible. The closed jacket takes the same `Chest` slot as the shirt, so equipping it removes the shirt. For an outfit that covers the entire body and can't be combined with other items, select all the slots on both layers.

![Examples of overlapping clothing slots](./images/quick-guide-to-body-slots.png)

See [Layering Clothing](/assets/clothing/layering-clothing.md) for more examples of choosing slots for overlapping items.

## Publishing to Steam Workshop

1. Save your `.clothing` asset and select it in the Asset Browser.
2. In the Inspector, turn on **Enable Publishing** and click the **Publish** icon.
3. In the **Workshop Publisher**, choose **Create new item** for your first upload. To update an existing submission, select its Workshop item.
4. Choose a preview image, enter the title and set **Visibility**. New items start as **Unlisted**. Choose **Public** when you're ready for people to find the item.
5. Check the **Files** tab, then select **Create item** or **Upload update**. Once the upload finishes, select **View on Workshop** to check the listing.

Publishing clothing uploads compiled files. Keep the source meshes and textures in your project. A public Workshop listing doesn't guarantee a place in the store. See [Guidelines & Quality Bar](/assets/clothing/guidelines-quality-bar.md) before submitting.
