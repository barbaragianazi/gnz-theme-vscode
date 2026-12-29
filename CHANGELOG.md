# Changelog

## 0.3.4 — 2026-12-28

- README: screenshots of the accent color list, the color picker and its readability warning.

## 0.3.3 — 2026-12-28

- The commands now start with **GNZ Theme** in the Command Palette: **GNZ Theme: Choose Accent Color** and **GNZ Theme: Open Getting Started Guide**.
- README: screenshots of the installation, and a note on reloading the window to see the commands in your language.

## 0.3.2 — 2026-12-28

- The theme now has the same name as the extension, **GNZ Theme**, in the color theme list. If you already use it, your settings are updated automatically.
- Clearer steps for applying the theme, in the README and in the Getting Started guide.
- The short description of the extension is now in Portuguese.

## 0.3.1 — 2026-12-28

- New icon, also shown in the Getting Started guide.
- New README, now with a full Brazilian Portuguese version.

## 0.3.0 — 2026-12-18

- New **Getting Started guide** (Welcome page → Walkthroughs → GNZ Theme, or the command **GNZ: Open Getting Started Guide**). Three steps with buttons: apply the theme, choose the accent color, and turn off the modern UI for square bars. In English and Brazilian Portuguese.
- After installing or updating, a single notification offers the guide. It never opens by itself and is not shown again.

## 0.2.0 — 2026-12-18

- New command **GNZ: Choose Accent Color**: preview each color live as you move through the list, then pick a preset or any color with a built-in color picker (hex typing is optional) to replace the Electric Lime accent. Only the accent changes, and the text on it adapts for contrast. Choose **Back to Electric Lime** to undo.
- New text color option in the picker (Automatic, Light or Dark) for the text on badges and buttons. It warns if the text will be hard to read.
- Minimap, minimap slider, minimap gutter, toolbar (the `...` buttons on tabs), tab hover and breadcrumb picker colors are now set by the theme, using the existing palette. The minimap search highlight follows the accent color.
- The color picker warns, live and without blocking, when a color is too dark to see on the editor background or looks like the error red, warning orange or success green. It shows one warning at a time, the most important one.
- The command, the color picker and its messages follow the VS Code display language: English, plus Brazilian Portuguese.
- README: how to get the square, classic bars with `"workbench.experimental.modernUI": false`.

## 0.1.0 — 2026-12-02

First release.

- **GNZ Theme** color theme.
- Single dark background (`#121314`) for the editor and all workbench areas, with low-key section dividers.
- Electric Lime (`#CCFF00`) accents: badges, active tab indicator, cursor, focus, primary buttons.
- Default VS Code (Dark+ / Dark Modern) syntax highlighting colors.
