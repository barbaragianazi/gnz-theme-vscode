<h1 align="center">GNZ Theme</h1>

<p align="center"><b>Seu código em foco. A cor de destaque, você escolhe.</b></p>

O **GNZ Theme** é um tema escuro de alto contraste para o VS Code. A interface inteira usa um só fundo escuro, e a cor aparece apenas onde ajuda: na aba ativa, no cursor, nas notificações e nos botões principais.

*[English version below](#in-english)*

## Destaques

<table>
<tr>
<td>

- 🌑 **Um fundo só.** Editor, barra lateral, abas, painel e barra de status usam o mesmo tom (`#121314`), com divisórias discretas.
- 🎨 **Destaque do seu jeito.** O padrão é o Electric Lime (`#CCFF00`), e você troca por qualquer cor com um comando. [Veja como](#escolha-a-sua-cor-de-destaque).
- 👀 **Prévia ao vivo.** O editor muda enquanto você passa pelas cores. Não gostou? `Esc` desfaz.
- 🔤 **Sintaxe familiar.** O código mantém as cores padrão do VS Code (Dark+ / Dark Modern).
- 🌎 **Em português e inglês.** Os comandos e o guia seguem o idioma do seu VS Code.

</td>
<td width="60">
<img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/vscode-gnz-theme.png" alt="Barra lateral do VS Code com o GNZ Theme: fundo escuro, ícone ativo e notificação em Electric Lime" width="58">
</td>
</tr>
</table>

## Como instalar

1. No VS Code, abra a aba de extensões (`Ctrl+Shift+X` ou `Cmd+Shift+X`) e procure por **GNZ Theme**.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/search.png" alt="Busca por GNZ Theme na aba de extensões do VS Code" width="372">
</p>

2. Na página da extensão, deixe **Atualização Automática** marcada e clique em **Instalar**.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/extension-page.png" alt="Página do GNZ Theme com o botão Instalar e a opção Atualização Automática marcada" width="700">
</p>

3. **Aplique o tema.** O VS Code não troca as cores sozinho: logo após instalar, ele costuma abrir a lista de temas. Escolha **GNZ Theme**. Só precisa fazer isso uma vez.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/choose-theme.png" alt="Lista de temas do VS Code com o GNZ Theme selecionado" width="600">
</p>

A lista não abriu? Abra a paleta de comandos (`Ctrl+Shift+P` ou `Cmd+Shift+P`), rode **Preferências: Tema de Cores** e escolha **GNZ Theme**.

4. **Recarregue a janela.** Na paleta de comandos, rode **Desenvolvedor: Recarregar a Janela**. Assim os comandos do tema aparecem no idioma do seu VS Code.

Na primeira vez, um aviso oferece um guia rápido, com um botão para cada passo. Para abrir o guia depois, rode **GNZ Theme: Abrir o guia de boas-vindas**.

## Escolha a sua cor de destaque

Só o destaque muda. O resto do tema continua igual.

1. Abra a paleta de comandos e rode **GNZ Theme: Escolher cor de destaque**.
2. Passe pela lista com as setas para ver a prévia. `Enter` mantém a cor e `Esc` cancela.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/accent-list.png" alt="Lista de cores de destaque: Rosa, Ciano, Laranja, Violeta, Azul-céu, escolher qualquer cor e voltar ao Electric Lime" width="600">
</p>

3. Quer outra cor? Escolha **Escolher qualquer cor…**. O seletor abre ao lado do editor: arraste no quadro, mova o matiz ou digite o código hexadecimal.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/accent-picker.png" alt="Seletor de cor de destaque com quadro de cores, matiz, código hexadecimal e cor do texto" width="340">
</p>

- **Texto legível:** o texto das notificações e dos botões fica claro ou escuro conforme a cor. No seletor, você também pode definir isso em **Cor do texto sobre o destaque**.
- **Para voltar ao original:** rode o mesmo comando e escolha **Voltar ao Electric Lime**.
- **Suas configurações:** a cor fica no seu `settings.json`, em `workbench.colorCustomizations` → `"[GNZ Theme]"`. As suas outras personalizações são mantidas.

### O seletor avisa se a cor atrapalhar

O aviso aparece na hora, sem impedir a sua escolha, quando a cor deixa o texto difícil de ler, é escura demais para o fundo ou se parece com as cores de erro, alerta ou sucesso.

<p align="center">
  <img src="https://raw.githubusercontent.com/barbaragianazi/gnz-theme-vscode/main/docs/images/contrast-helper.png" alt="Aviso do seletor: o texto sobre esta cor ficará difícil de ler, tente outra opção de texto ou outra cor" width="480">
</p>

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
| **GNZ Theme: Escolher cor de destaque** | Troca a cor de destaque, com prévia ao vivo |
| **GNZ Theme: Abrir o guia de boas-vindas** | Abre o guia de três passos |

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

**Install:** open the Extensions view (`Ctrl+Shift+X` / `Cmd+Shift+X`), search for **GNZ Theme**, keep **Auto Update** checked and click **Install**. Then open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Preferences: Color Theme** and choose **GNZ Theme**. If your VS Code is in Portuguese, run **Developer: Reload Window** to see the commands in your language.

**Choose your accent color:** run **GNZ Theme: Choose Accent Color**.

- Move through the list with the arrow keys to preview each color live. `Enter` keeps it, `Esc` cancels.
- **Pick any color…** opens a color picker beside your editor. Typing a hex is optional.
- Text on badges and buttons turns dark or light automatically, or you can set it in the picker. The picker warns you when a color is hard to read or looks like the error, warning or success colors.
- **Back to Electric Lime** restores the default.
- Colors are saved in your user settings, under `workbench.colorCustomizations` → `"[GNZ Theme]"`. Your other customizations are kept.

**Square bars:** if you prefer the classic layout to the rounded modern one, set `"workbench.experimental.modernUI": false` in your `settings.json`. This is an experimental VS Code setting, not part of the theme, and its name may change.

**Guide:** run **GNZ Theme: Open Getting Started Guide** for a three-step tour. Commands and guide are available in English and Brazilian Portuguese, following your VS Code display language.

Questions or problems? [Open an issue](https://github.com/barbaragianazi/gnz-theme-vscode/issues).

---

## Desenvolvimento

Para quem quer mexer no código ou publicar uma versão. Para usar o tema, você não precisa de nada daqui.

### Estrutura

| Caminho | Papel |
| --- | --- |
| `tokens/brand.json` | As 4 cores oficiais da marca |
| `tokens/vscode-semantic.json` | Cores da interface (superfícies, feedback, terminal), com status oficial, aprovado ou proposta |
| `tokens/vendor/vscode-dark-plus.json` | Cores de sintaxe padrão do VS Code, sem alteração |
| `scripts/build-theme.mjs` | Gera o tema, o `accent-keys.json` e as [tabelas de contraste](#contraste) deste README |
| `scripts/test-accent.mjs` | Testes da cor de destaque, das traduções, do guia e da migração do nome, sem abrir o VS Code |
| `themes/gnz-color-theme.json` | Tema. Gerado, não editar à mão |
| `accent-keys.json` | Chaves do tema que usam a cor de destaque. Gerado, não editar à mão |
| `extension.js` | Comandos, convite para o guia e migração do nome antigo do tema |
| `picker.html.js` | Seletor de cores (painel webview em canvas, sem dependências) |
| `package.json` → `walkthroughs` | Os três passos do guia de boas-vindas |
| `package.nls.json`, `package.nls.pt-br.json` | Textos do guia e dos comandos, em inglês e português |
| `l10n/bundle.l10n.pt-br.json` | Tradução das mensagens e do seletor |
| `docs/images/` | Ícone (1024×1024 px) e imagens do README. Só o ícone vai no pacote |
| `.github/workflows/publish.yml` | Publica a extensão quando uma release sai no GitHub |

### Comandos do projeto

```sh
npm run build     # gera o tema, as chaves de destaque e as tabelas de contraste
npm run check     # falha se algum arquivo gerado estiver desatualizado
npm test          # roda os testes
npm run package   # confere, testa e gera o .vsix
```

### Alterar o tema

- **Cores:** edite `tokens/vscode-semantic.json` e rode `npm run build`. Se entrar uma chave nova de destaque, o comando de trocar a cor passa a cobri-la.
- **Textos:** o inglês é a base, e no código o próprio texto é a chave da tradução. Todo texto novo precisa entrar em `l10n/bundle.l10n.pt-br.json`; o `npm test` falha se faltar ou sobrar algum.
- **Nome do tema:** o VS Code guarda o tema escolhido pelo `label` do `package.json`. Se ele mudar, inclua uma migração em `migrateOldName`, no `extension.js`, como foi feito depois da 0.3.1.

### Testar no VS Code

Abra esta pasta no VS Code, aperte **F5** ("Testar tema GNZ") e escolha **GNZ Theme** em **Preferências: Tema de Cores**. A janela de teste usa as mesmas configurações de usuário da janela normal, então o que você mudar vale nas duas.

- **Cor de destaque:** passe pela lista e confira a prévia. No seletor, teste `#FF3B3B`, `#4CD964` e `#1A237E` para ver os avisos.
- **Guia:** abra pelo comando. O convite aparece só uma vez por instalação, então não volta nos próximos F5.
- **Idioma:** instale o **Portuguese (Brazil) Language Pack for Visual Studio Code**, da Microsoft. Depois rode **Configure Display Language** (em português, **Configurar Idioma de Exibição**), escolha o idioma e reinicie. Se o comando não aparecer, no Windows, troque o `locale` em `%APPDATA%\Code\User\locale.json` para `pt-br` ou `en`.

### Publicar uma nova versão

A publicação é automática, pelo Trusted Publishing do Marketplace, sem senha nem token.

1. Faça as alterações e rode `npm run build`.
2. Suba a versão em `package.json` e registre a mudança em `CHANGELOG.md`.
3. Confira se a configuração `workbench.experimental.modernUI` ainda tem esse nome no VS Code.
4. Rode `npm run package` para conferir o tema, os testes e o conteúdo do pacote.
5. Envie tudo para a branch `main`.
6. No GitHub, publique uma release com a tag `v<versão>` (por exemplo, `v0.3.2`). Se a tag não bater com a versão do `package.json`, a publicação para.
7. Acompanhe na aba **Actions**.

O pacote leva só o necessário para usar a extensão. O que fica de fora está no `.vscodeignore`.

**Se a publicação automática falhar:** na [página do publisher](https://marketplace.visualstudio.com/manage/publishers/barbaragianazi), clique em **⋯** ao lado da extensão → **Update** e envie o `.vsix`.

**Configuração do Trusted Publishing (já feita, uma vez só):** na mesma página, em **Trusted Publishing** → **Create**:

| Campo | Valor |
| --- | --- |
| Policy name | `GNZ Theme` |
| Repository owner | `barbaragianazi` |
| Repository | `gnz-theme-vscode` |
| Workflow | `publish.yml` |
| Environment | vazio |

### Marca

O tema usa apenas as quatro cores oficiais da marca GNZ: Electric Lime, Carbon Black, Asphalt Gray e Off-White (veja a [Paleta](#paleta)). Elas não devem ser alteradas sem aprovação da autora. As demais cores são específicas do VS Code.

**Direção visual:** fundo escuro predominante, alto contraste e Electric Lime usado com moderação, em pontos de destaque. Sem glow nem efeito neon.

Contraste entre as cores oficiais. Para texto normal, o nível AA pede pelo menos 4,5:1.

| Par | Razão | AA para texto normal |
| --- | ---: | --- |
| Electric Lime / Carbon Black | 15,40:1 | Atende |
| Electric Lime / Asphalt Gray | 8,42:1 | Atende |
| Electric Lime / Off-White | 1,16:1 | Não atende |
| Carbon Black / Asphalt Gray | 1,83:1 | Não atende |
| Carbon Black / Off-White | 17,79:1 | Atende |
| Asphalt Gray / Off-White | 9,73:1 | Atende |

### Contraste

Razões WCAG 2.x das cores do tema, com o destaque original. É um cálculo de referência: não substitui teste com usuários nem revisão visual.

<!-- contraste:inicio (gerado por npm run build, não editar à mão) -->

#### Pares da interface

| Primeiro plano | Fundo | Cores | Razão | Nível |
|---|---|---|---:|---|
| `editor.foreground` | `editor.background` | #FDFDFD / #121314 | 18,29:1 | AAA |
| `editorLineNumber.foreground` | `editor.background` | #6E6E6E / #121314 | 3,65:1 | AA texto grande / não-texto (≥3) |
| `editorLineNumber.activeForeground` | `editor.background` | #CCFF00 / #121314 | 15,83:1 | AAA |
| `tab.activeForeground` | `tab.activeBackground` | #FDFDFD / #121314 | 18,29:1 | AAA |
| `tab.inactiveForeground` | `tab.inactiveBackground` | #B8B8B8 / #121314 | 9,38:1 | AAA |
| `tab.unfocusedInactiveForeground` | `tab.inactiveBackground` | #8F8F8F / #121314 | 5,75:1 | AA |
| `badge.foreground` | `badge.background` | #161616 / #CCFF00 | 15,40:1 | AAA |
| `activityBarBadge.foreground` | `activityBarBadge.background` | #161616 / #CCFF00 | 15,40:1 | AAA |
| `statusBarItem.remoteForeground` | `statusBarItem.remoteBackground` | #161616 / #CCFF00 | 15,40:1 | AAA |
| `button.foreground` | `button.background` | #161616 / #CCFF00 | 15,40:1 | AAA |
| `button.secondaryForeground` | `button.secondaryBackground` | #FDFDFD / #2A2B2C | 13,95:1 | AAA |
| `activityBar.inactiveForeground` | `activityBar.background` | #8F8F8F / #121314 | 5,75:1 | AA |
| `sideBar.foreground` | `sideBar.background` | #B8B8B8 / #121314 | 9,38:1 | AAA |
| `list.activeSelectionForeground` | `list.activeSelectionBackground` | #FDFDFD / #2A2B2C | 13,95:1 | AAA |
| `descriptionForeground` | `sideBar.background` | #8F8F8F / #121314 | 5,75:1 | AA |
| `input.placeholderForeground` | `input.background` | #8F8F8F / #121314 | 5,75:1 | AA |
| `editorSuggestWidget.foreground` | `editorSuggestWidget.background` | #B8B8B8 / #1E1F20 | 8,32:1 | AAA |
| `editorSuggestWidget.highlightForeground` | `editorSuggestWidget.selectedBackground` | #CCFF00 / #2A2B2C | 12,07:1 | AAA |
| `statusBar.foreground` | `statusBar.background` | #B8B8B8 / #121314 | 9,38:1 | AAA |
| `statusBar.debuggingForeground` | `statusBar.debuggingBackground` | #161616 / #FFB547 | 10,30:1 | AAA |
| `terminal.foreground` | `terminal.background` | #FDFDFD / #121314 | 18,29:1 | AAA |
| `terminal.ansiBrightBlack` | `terminal.background` | #8F8F8F / #121314 | 5,75:1 | AA |
| `gitDecoration.ignoredResourceForeground` | `sideBar.background` | #6E6E6E / #121314 | 3,65:1 | AA texto grande / não-texto (≥3) |

#### Paleta sobre o fundo do editor e do realce de linha

| Token | Valor | Status | Editor | Realce de linha |
|---|---|---|---:|---:|
| `fg.default` | #FDFDFD | oficial | 18,29:1 | 17,31:1 |
| `fg.secondary` | #B8B8B8 | aprovado | 9,38:1 | 8,88:1 |
| `fg.muted` | #8F8F8F | aprovado | 5,75:1 | 5,44:1 |
| `fg.lineNumber` | #6E6E6E | aprovado | 3,65:1 | 3,45:1 |
| `accent` | #CCFF00 | aprovado | 15,83:1 | 14,98:1 |
| `feedback.error` | #FF6B6B | aprovado | 6,70:1 | 6,34:1 |
| `feedback.warning` | #FFB547 | aprovado | 10,59:1 | 10,02:1 |
| `feedback.info` | #6CB8FF | aprovado | 8,80:1 | 8,33:1 |
| `feedback.success` | #5FD38D | aprovado | 9,91:1 | 9,38:1 |
| `terminal.magenta` | #C4A7F5 | aprovado | 9,03:1 | 8,55:1 |
| `terminal.cyan` | #8CC8EC | aprovado | 10,26:1 | 9,71:1 |
| `terminal.brightRed` | #FF8A8A | aprovado | 8,20:1 | 7,76:1 |
| `terminal.brightGreen` | #7FE0A7 | aprovado | 11,62:1 | 11,00:1 |
| `terminal.brightYellow` | #FFC970 | aprovado | 12,26:1 | 11,60:1 |
| `terminal.brightBlue` | #93CBFF | aprovado | 10,83:1 | 10,25:1 |
| `terminal.brightMagenta` | #D6C1F8 | aprovado | 11,38:1 | 10,77:1 |
| `terminal.brightCyan` | #A9D8F2 | aprovado | 12,22:1 | 11,56:1 |

<!-- contraste:fim -->

---

## Licença / License

[MIT](LICENSE). Cores de sintaxe do Visual Studio Code / Syntax colors from Visual Studio Code, © Microsoft Corporation, MIT. [ThirdPartyNotices.txt](ThirdPartyNotices.txt).
