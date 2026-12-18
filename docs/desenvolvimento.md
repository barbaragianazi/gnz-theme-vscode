# Desenvolvimento — GNZ Theme

Notas técnicas para manter e publicar o tema. O README da raiz é a página pública da extensão.

## Estrutura

| Caminho | Papel |
|---|---|
| `tokens/brand.json` | As 4 cores oficiais da marca |
| `tokens/vscode-semantic.json` | Cores da interface do VS Code (superfícies, feedback, terminal), com status oficial / aprovado / proposta |
| `tokens/vendor/vscode-dark-plus.json` | Cores de sintaxe padrão do VS Code (Dark+ / Dark Modern), sem alteração. Copyright (c) Microsoft Corporation, licença MIT |
| `scripts/build-theme.mjs` | Gera o tema e o `accent-keys.json` a partir dos arquivos de tokens |
| `accent-keys.json` | Gerado. Lista as chaves do tema que usam a cor de destaque. Lido por `extension.js`. Não editar à mão |
| `extension.js` | Comando "GNZ: Choose Accent Color": grava as cores em `workbench.colorCustomizations["[GNZ Dark]"]` nas configurações do usuário |
| `package.nls*.json`, `l10n/bundle.l10n.pt-br.json` | Traduções para português (Brasil). O inglês é a base: no código, os textos são a própria chave da tradução. Texto novo precisa entrar no `bundle.l10n.pt-br.json` (o `npm test` falha se faltar ou sobrar) |
| `package.json` → `walkthroughs` | Guia de boas-vindas (3 passos com botões). Os textos ficam em `package.nls.json` e `package.nls.pt-br.json`. A notificação de convite, mostrada uma vez, está no `activate` de `extension.js` |
| `picker.html.js` | HTML do seletor de cores (painel webview, desenhado em canvas, sem dependências) |
| `scripts/test-accent.mjs` | Testes da lógica de cor de destaque (`npm test`), sem abrir o VS Code |
| `themes/gnz-dark-color-theme.json` | Tema gerado. Não editar à mão. |
| `docs/marca.md` | Cores oficiais e direção visual |
| `docs/decisoes.md` | Registro de aprovações |
| `docs/contraste.md` | Relatório de contraste WCAG gerado no build |
| `docs/gnz-icon.png` | Ícone da extensão (128×128 px) |

## Uso

```sh
npm run build   # gera o tema e o relatório de contraste
npm run check   # falha se o tema gerado estiver desatualizado
npm test        # testa a lógica da cor de destaque
```

Para testar o comando "GNZ: Choose Accent Color", abra a nova janela com F5, rode o comando pela paleta (`Ctrl+Shift+P`), navegue pela lista (a cor muda ao vivo) e confira as cores. No seletor, teste cores como `#FF3B3B`, `#4CD964` e `#1A237E` para ver os avisos. `Esc` desfaz a prévia. A janela de teste usa o mesmo `settings.json` de usuário da janela normal, então a cor escolhida vale nas duas. Para desfazer, rode o comando e escolha "Back to Electric Lime" (ele remove só as chaves que gravou).

Quando uma chave nova de destaque entrar em `tokens/vscode-semantic.json`, rode `npm run build`: o `accent-keys.json` é regenerado e o comando passa a cobri-la.

Para testar, abra esta pasta no VS Code, pressione **F5** ("Testar tema GNZ") e, na nova janela, selecione **Preferences: Color Theme → GNZ Dark**.

Para alterar uma cor, edite `tokens/vscode-semantic.json` e rode `npm run build`.

## Publicar uma nova versão (upload manual)

1. Faça as alterações e rode `npm run build`.
2. Suba a versão em `package.json` (por exemplo, 0.1.0 → 0.1.1) e registre a mudança em `CHANGELOG.md`.
3. Rode `npm run package`. O comando confere o tema e gera `gnz-theme-<versão>.vsix`.
4. Em https://marketplace.visualstudio.com/manage/publishers/barbaragianazi, clique em **⋯** ao lado da extensão → **Update** e envie o `.vsix`.

O pacote leva o tema, `extension.js`, `accent-keys.json`, o README, o CHANGELOG, a licença, o aviso de terceiros e o ícone (ver `.vscodeignore`).

## Testar o guia de boas-vindas

Abra o guia a qualquer momento com `Ctrl+Shift+P` → **GNZ: Abrir o guia de boas-vindas** (ou *Welcome → Walkthroughs*). A notificação de convite aparece só uma vez por instalação (guardada em `globalState`), então não vai reaparecer nos próximos F5. Os passos 1 e 2 abrem a escolha de tema e o nosso seletor. O passo 3 abre a configuração `modernUI`.

## Testar o português (e voltar ao inglês)

O idioma da extensão acompanha o idioma de exibição do VS Code.

1. Instale a extensão **Portuguese (Brazil) Language Pack for Visual Studio Code** (da Microsoft).
2. `Ctrl+Shift+P` → **Configure Display Language** → escolha **Português (Brasil)** → **Restart**.
3. Aperte F5 e rode **GNZ: Escolher cor de destaque** na janela de teste.
4. Para voltar: `Ctrl+Shift+P` → **Configurar Idioma de Exibição** → escolha **English** → **Reiniciar**.

Se o comando de idioma não aparecer, edite `%APPDATA%\Code\User\locale.json` e troque `"locale": "pt-br"` por `"locale": "en"` (ou o contrário), e reinicie o VS Code.

## Barras quadradas (modernUI)

O visual moderno do VS Code (painéis arredondados e flutuantes) é controlado pela configuração `workbench.experimental.modernUI`, que não faz parte do tema. Com `false`, o VS Code volta às barras quadradas. Está documentado no README. Como é experimental, confira na hora de cada publicação se o nome continua o mesmo.
