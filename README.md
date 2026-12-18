# GNZ Theme

A dark, high-contrast theme for Visual Studio Code, based on the GNZ visual identity.

- **One calm background.** The editor, sidebar, tabs, panel and status bar share the same deep tone (`#121314`), so the screen reads as one continuous surface. Section dividers are kept deliberately subtle.
- **Electric Lime, used sparingly.** `#CCFF00` marks what matters: badges, the active tab, the cursor, focus and primary buttons.
- **Familiar syntax colors.** Code keeps the default VS Code (Dark+ / Dark Modern) highlighting, so nothing changes in how you read it.

## Install

1. Open the **Extensions** view (`Ctrl+Shift+X` / `Cmd+Shift+X`).
2. Search for **GNZ Theme** and click **Install**.
3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Preferences: Color Theme** and choose **GNZ Dark**.

## Getting started

After installing, open the guide from **Welcome → Walkthroughs → GNZ Theme**, or run **GNZ: Open Getting Started Guide** in the Command Palette. It has a button for each step below.

## Choose your own accent color

The Electric Lime is the GNZ brand color, but you can swap it for any color you like. Only the accent changes. Everything else in the theme stays the same.

1. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`).
2. Run **GNZ: Choose Accent Color**.
3. Move through the list with the arrow keys: the colors preview live. Press `Enter` to keep one, or `Esc` to cancel and go back to what you had.
4. For any other color, choose **Pick any color…**. A color picker opens beside your editor: drag in the square, move the hue slider, or type a hex if you have one. It previews as you move.

The text on top of the accent (notification badges, buttons) switches between dark and light automatically, so it stays readable. If you prefer to choose, use **Text on the accent color** in the picker: Automatic, Light or Dark. The picker warns you when the text you picked will be hard to read. To go back, run the same command and choose **Back to Electric Lime**.

The command is available in English and Brazilian Portuguese, following the display language of your VS Code.

The command saves its colors in your user settings, under `workbench.colorCustomizations` → `"[GNZ Dark]"`, and only touches the accent keys. Your other customizations are kept.

## Square bars (classic layout)

Recent versions of VS Code have a more modern look, with rounded, floating panels. If you prefer the square, flat bars, turn that off in your `settings.json`:

```json
"workbench.experimental.modernUI": false
```

Or open **Settings** (`Ctrl+,`), search for `modernUI` and untick it. Set it back to `true` (or remove the line) to return to the modern look. This is a VS Code setting, not part of the theme, and it is marked experimental, so VS Code may rename or remove it in a future version.

## Palette

| Color | Hex | Used for |
|---|---|---|
| Electric Lime | `#CCFF00` | Accents |
| Carbon Black | `#161616` | Text on lime, section dividers |
| Asphalt Gray | `#434343` | Selection, borders of inputs and popups |
| Off-White | `#FDFDFD` | Main text |
| Background | `#121314` | Editor and workbench |

## Feedback

Found something that looks off? [Open an issue](https://github.com/barbaragianazi/gnz-theme-vscode/issues).

---

## Em português

Tema escuro de alto contraste para o VS Code, baseado na identidade visual GNZ. Usa um único fundo escuro (`#121314`) em toda a interface, com destaques pontuais em Electric Lime (`#CCFF00`) e as cores de sintaxe padrão do VS Code.

**Instalação:** abra a aba de extensões, busque **GNZ Theme**, instale e selecione **GNZ Dark** em *Preferences: Color Theme*.

**Cor de destaque:** o Electric Lime é a cor da marca, mas você pode trocar. Abra a paleta de comandos (`Ctrl+Shift+P`), rode **GNZ: Choose Accent Color** e escolha uma cor pronta ou use **Pick any color…**, que abre um seletor de cores (a hexadecimal é opcional). Só o destaque muda. Para voltar, rode o mesmo comando e escolha **Back to Electric Lime**.

**Barras quadradas:** se preferir o visual clássico, com barras quadradas, em vez do visual moderno com painéis arredondados do VS Code, coloque no `settings.json`: `"workbench.experimental.modernUI": false`. Ou busque `modernUI` nas configurações e desmarque. É uma configuração experimental do VS Code, não do tema, e o nome pode mudar em versões futuras.

## License

[MIT](LICENSE). Syntax colors from Visual Studio Code, © Microsoft Corporation, MIT. See [ThirdPartyNotices.txt](ThirdPartyNotices.txt).
