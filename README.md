<h1 align="center">GNZ Theme</h1>

<p align="center"><b>Seu código em foco. A cor de destaque, você escolhe.</b></p>

O **GNZ Theme** é um tema escuro de alto contraste para o VS Code. A interface inteira usa um só fundo escuro, e a cor aparece apenas onde ajuda: na aba ativa, no cursor, nas notificações e nos botões principais.

*[English version below](#in-english)*

- 🌑 **Um fundo só.** Editor, barra lateral, abas, painel e barra de status usam o mesmo tom (`#121314`), com divisórias discretas.
- 🎨 **Destaque do seu jeito.** O padrão é o Electric Lime (`#CCFF00`), e você troca por qualquer cor com um comando. [Veja como](#escolha-a-sua-cor-de-destaque).
- 👀 **Prévia ao vivo.** O editor muda enquanto você passa pelas cores. Não gostou? `Esc` desfaz.
- 🔤 **Sintaxe familiar.** O código mantém as cores padrão do VS Code (Dark+ / Dark Modern).
- 🌎 **Em português e inglês.** Os comandos e o guia seguem o idioma do seu VS Code.

## Como instalar

1. No VS Code, abra a aba de extensões (`Ctrl+Shift+X` ou `Cmd+Shift+X`) e procure por **GNZ Theme**.

2. Na página da extensão, deixe **Atualização Automática** marcada e clique em **Instalar**.

3. Abra a paleta de comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`), rode **Preferências: Tema de Cores** e escolha **GNZ Dark**.

Na primeira vez, um aviso oferece um guia rápido, com um botão para cada passo. Para abrir o guia depois, rode **GNZ: Abrir o guia de boas-vindas**.

## Escolha a sua cor de destaque

Só o destaque muda. O resto do tema continua igual.

1. Abra a paleta de comandos e rode **GNZ: Escolher cor de destaque**.
2. Passe pela lista com as setas para ver a prévia. `Enter` mantém a cor e `Esc` cancela.

3. Quer outra cor? Escolha **Escolher qualquer cor…**. O seletor abre ao lado do editor: arraste no quadro, mova o matiz ou digite o código hexadecimal.

- **Texto legível:** o texto das notificações e dos botões fica claro ou escuro conforme a cor. No seletor, você também pode definir isso em **Cor do texto sobre o destaque**.
- **Avisos:** o seletor avisa quando a cor é escura demais, dificulta a leitura ou se parece com as cores de erro, alerta ou sucesso.
- **Para voltar ao original:** rode o mesmo comando e escolha **Voltar ao Electric Lime**.
- **Suas configurações:** a cor fica no seu `settings.json`, em `workbench.colorCustomizations` → `"[GNZ Dark]"`. As suas outras personalizações são mantidas.

## Barras quadradas ou arredondadas

As versões recentes do VS Code têm um visual moderno, com painéis arredondados. O tema funciona nos dois.

Para usar as barras quadradas, abra as configurações (`Ctrl+,` ou `Cmd+,`), busque por `modernUI` e desmarque a opção. Ou coloque no `settings.json`:

```json
"workbench.experimental.modernUI": false
```

Essa configuração é do VS Code, não do tema. Ela é experimental e pode mudar de nome em versões futuras.

## Comandos

Abra a paleta (`Ctrl+Shift+P` ou `Cmd+Shift+P`) e digite "GNZ":

| Comando | O que faz |
| --- | --- |
| **GNZ: Escolher cor de destaque** | Troca a cor de destaque, com prévia ao vivo |
| **GNZ: Abrir o guia de boas-vindas** | Abre o guia de três passos |

## Paleta

| Cor | Hex | Onde aparece |
| --- | --- | --- |
| Electric Lime | `#CCFF00` | Destaques |
| Carbon Black | `#161616` | Texto sobre o lime e divisórias |
| Asphalt Gray | `#434343` | Seleção, bordas de campos e janelas |
| Off-White | `#FDFDFD` | Texto principal |
| Fundo | `#121314` | Editor e interface |

## Dúvidas ou problemas?

[Abra uma issue](https://github.com/barbaragianazi/gnz-theme-vscode/issues). Se puder, mande um print.

---

## In English

**GNZ Theme** is a dark, high-contrast theme for VS Code. The whole interface shares one dark background (`#121314`), Electric Lime (`#CCFF00`) marks what matters, and code keeps the default VS Code syntax colors (Dark+ / Dark Modern).

**Install:** open the Extensions view (`Ctrl+Shift+X` / `Cmd+Shift+X`), search for **GNZ Theme**, keep **Auto Update** checked and click **Install**. Then open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Preferences: Color Theme** and choose **GNZ Dark**.

**Choose your accent color:** run **GNZ: Choose Accent Color**.

- Move through the list with the arrow keys to preview each color live. `Enter` keeps it, `Esc` cancels.
- **Pick any color…** opens a color picker beside your editor. Typing a hex is optional.
- Text on badges and buttons turns dark or light automatically, or you can set it in the picker. The picker warns you when a color is hard to read or looks like the error, warning or success colors.
- **Back to Electric Lime** restores the default.
- Colors are saved in your user settings, under `workbench.colorCustomizations` → `"[GNZ Dark]"`. Your other customizations are kept.

**Square bars:** if you prefer the classic layout to the rounded modern one, set `"workbench.experimental.modernUI": false` in your `settings.json`. This is an experimental VS Code setting, not part of the theme, and its name may change.

**Guide:** run **GNZ: Open Getting Started Guide** for a three-step tour. Commands and guide are available in English and Brazilian Portuguese, following your VS Code display language.

Questions or problems? [Open an issue](https://github.com/barbaragianazi/gnz-theme-vscode/issues).

---

## Licença / License

[MIT](LICENSE). Cores de sintaxe do Visual Studio Code / Syntax colors from Visual Studio Code, © Microsoft Corporation, MIT. [ThirdPartyNotices.txt](ThirdPartyNotices.txt).
