# Desenvolvimento — GNZ Theme

Notas técnicas para manter e publicar o tema. O README da raiz é a página pública da extensão.

## Estrutura

| Caminho | Papel |
|---|---|
| `tokens/brand.json` | As 4 cores oficiais da marca |
| `tokens/vscode-semantic.json` | Cores da interface do VS Code (superfícies, feedback, terminal), com status oficial / aprovado / proposta |
| `tokens/vendor/vscode-dark-plus.json` | Cores de sintaxe padrão do VS Code (Dark+ / Dark Modern), sem alteração. Copyright (c) Microsoft Corporation, licença MIT |
| `scripts/build-theme.mjs` | Gera o tema a partir dos arquivos de tokens |
| `themes/gnz-dark-color-theme.json` | Tema gerado. Não editar à mão. |
| `docs/marca.md` | Cores oficiais e direção visual |
| `docs/decisoes.md` | Registro de aprovações |
| `docs/contraste.md` | Relatório de contraste WCAG gerado no build |
| `docs/gnz-icon.png` | Ícone da extensão (128×128 px) |

## Uso

```sh
npm run build   # gera o tema e o relatório de contraste
npm run check   # falha se o tema gerado estiver desatualizado
```

Para testar, abra esta pasta no VS Code, pressione **F5** ("Testar tema GNZ") e, na nova janela, selecione **Preferences: Color Theme → GNZ Dark**.

Para alterar uma cor, edite `tokens/vscode-semantic.json` e rode `npm run build`.

## Publicar uma nova versão (upload manual)

1. Faça as alterações e rode `npm run build`.
2. Suba a versão em `package.json` (por exemplo, 0.1.0 → 0.1.1) e registre a mudança em `CHANGELOG.md`.
3. Rode `npm run package`. O comando confere o tema e gera `gnz-theme-<versão>.vsix`.
4. Em https://marketplace.visualstudio.com/manage/publishers/barbaragianazi, clique em **⋯** ao lado da extensão → **Update** e envie o `.vsix`.

O pacote leva apenas o tema, o README, o CHANGELOG, a licença, o aviso de terceiros e o ícone (ver `.vscodeignore`).
