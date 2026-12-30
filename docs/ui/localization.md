---
title: "Localization"
icon: "💬"
created: 2024-09-24
updated: 2026-12-13
---

# Localization

When displaying text such as `Hello World`, you should instead use a localization token like `#menu.helloworld`. This will automatically replace the text with the corresponding language set by the user when set on a Label, allowing you to easily support multiple languages.

# Tokens

In UI, any displayed string that begins with a `#` will be recognized as a token, which means it will look for its real value in the localization system.

# Example

Filename: `Localization/en/sandbox.json`

```json
{
  "menu.helloworld": "Hello World",
  "spawnmenu.props": "Models",
  "spawnmenu.tools": "Tools",
  "spawnmenu.cloud": "sbox.game"
}
```

Then it's as easy as doing the following:

```markup
<label>#spawnmenu.props</label>
```

# Advanced tokens

Sometimes you need to display text which has to be mixed with names of players, other items and so on. You will need to use a more advanced technique to display those strings.

First, in your localization file, add placeholders using braces like this:

```json
  "player.join": "{Name} has joined the game",
  "player.leave": "{Name} has left the game",
```

Then, use Language.GetPhrase to substitute that placeholder with your desired text:

```csharp
    var data = new Dictionary<string, object>();
    data["Name"] = connection.DisplayName;
    var message = Language.GetPhrase( "player.join", data );
```

Make sure to tell your localization team to leave the text inside the placeholder intact, even in different languages.

# Language assets

Instead of one JSON file per language, you can use a Language asset (`.lang`). It keeps every translation of a token together and can live anywhere in your `Assets` folder, such as next to the weapon or tool that uses it. JSON files and `.lang` assets can be used in the same project.

Filename: `Assets/weapons/flashlight/flashlight.lang`

```json
{
  "@prefix": "weapon.flashlight",
  "name": {
    "en": "Flashlight",
    "fr": "Lampe torche"
  },
  "battery": {
    "@context": "Remaining battery percentage, shown on the HUD.",
    "en": "{Charge}% left",
    "fr": "{Charge}% restants"
  }
}
```

Each entry is a token, containing its text for each [language code](#languages).

| Key        | Description |
|------------|-------------|
| `@prefix`  | Optional. Added to every token in the file, so `name` becomes `weapon.flashlight.name` |
| `@context` | Optional, per token. A note for translators, not shown in game |

Use these tokens the same way as the ones from JSON files, including [placeholders](#advanced-tokens):

```markup
<label>#weapon.flashlight.name</label>
```

```csharp
var data = new Dictionary<string, object>();
data["Charge"] = 50;
var message = Language.GetPhrase( "weapon.flashlight.battery", data );
```

If a token has no text for the user's language, the English text is used. If the same token and language are in both a JSON file and a `.lang` asset, the `.lang` asset wins.

# Languages

| English Name | API Language Code |
|--------------|-------------------|
| Arabic       | ar                |
| Bulgarian    | bg                |
| Simplified Chinese | zh-cn             |
| Traditional Chinese | zh-tw             |
| Czech        | cs                |
| Danish       | da                |
| Dutch        | nl                |
| English      | en                |
| Finnish      | fi                |
| French       | fr                |
| German       | de                |
| Greek        | el                |
| Hungarian    | hu                |
| Italian      | it                |
| Japanese     | ja                |
| Korean       | ko                |
| Norwegian    | no                |
| Pirate       | en-pt             |
| Polish       | pl                |
| Portuguese   | pt                |
| Portuguese-Brazil | pt-br             |
| Romanian     | ro                |
| Russian      | ru                |
| Spanish-Spain | es                |
| Spanish-Latin America | es-419            |
| Swedish      | sv                |
| Thai         | th                |
| Turkish      | tr                |
| Ukrainian    | uk                |
| Vietnamese   | vn                |
