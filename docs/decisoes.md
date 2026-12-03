# Registro de decisões — Tema GNZ para VS Code

Os tokens deste tema são específicos do VS Code. As cores oficiais da marca estão em `tokens/brand.json` (ver `docs/marca.md`).

Status usados em `tokens/vscode-semantic.json`:

- **oficial**: uma das 4 cores da marca.
- **aprovado**: decisão da autora registrada abaixo.
- **proposta**: em uso no tema, aguardando aprovação.

## 02/12/2026

| Decisão | Detalhe | Status |
|---|---|---|
| Paleta de sintaxe | Cores padrão do VS Code (Dark+ / Dark Modern), copiadas sem alteração em `tokens/vendor/vscode-dark-plus.json` (MIT, Microsoft). A opção B (dessaturada) foi testada e descartada. Os colchetes coloridos também seguem o padrão do VS Code | Aprovado |
| Badges | Electric Lime #CCFF00 com texto Carbon Black (`badge`, `activityBarBadge`, `extensionBadge.remote`, `profileBadge`, `statusBarItem.remote`) | Aprovado |
| Aba ativa | Traço superior (`tab.activeBorderTop`) em Electric Lime. O fundo da aba é o mesmo do editor | Aprovado |
| Barras da interface | Activity bar, sidebar, barra de abas, abas inativas, barra de título, status bar, painel e terminal com a mesma cor do editor. As divisórias entre seções são Carbon Black #161616, discretas de propósito. O VS Code desenha bordas sempre com 1 px, então só a cor é ajustável | Aprovado |
| Bordas de elementos interativos | Caixas de texto, dropdowns, checkboxes, menus, sugestões e janelas flutuantes mantêm Asphalt Gray #434343, para continuarem fáceis de identificar | Aprovado |
| Fundo do editor e das barras | #121314, mais escuro que o Carbon Black, para uso prolongado (igual ao fundo do editor no Dark 2026). O Carbon Black continua sendo a cor oficial da marca e segue em uso como texto sobre o Lime (badges e botões) e nas divisórias entre seções | Aprovado |
| Cursor | Electric Lime (`editorCursor.foreground`, `terminalCursor.foreground`) | Aprovado |
| Escopo | Apenas "GNZ Dark". Não haverá variante clara | Aprovado |
| Tipografia | O tema não define nem cita fontes. A fonte é configuração de cada pessoa no VS Code | Aprovado |
| Publicação | O repositório público contém apenas as 4 cores oficiais. A documentação completa do Design System fica fora do Git | Aprovado |

## Pendentes de aprovação

| Item | Proposta |
|---|---|
| Superfícies intermediárias | realce da linha atual #18191A, widgets/menus #1E1F20, seleção/hover #2A2B2C (derivados do fundo #121314) |
| Textos de apoio | secundário #B8B8B8, discreto #8F8F8F, números de linha #6E6E6E |
| Feedback | erro #FF6B6B, aviso #FFB547, informação #6CB8FF, sucesso #5FD38D (verde separado do Lime) |
| Outros usos do Lime | foco e contorno de foco, número da linha atual, botão primário, barra de progresso, indicador ativo da activity bar e do painel, realce de busca |
| Terminal | 16 cores ANSI derivadas das cores de feedback, mais magenta #C4A7F5 e ciano #8CC8EC, com variantes bright próprias |
| Sombra | #00000080 |
