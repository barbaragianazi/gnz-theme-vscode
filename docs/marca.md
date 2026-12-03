# Marca GNZ — o que o tema usa

O tema usa apenas as quatro cores oficiais da marca GNZ. Elas não devem ser alteradas sem aprovação da autora. O arquivo que o build lê é `tokens/brand.json`.

| Cor | HEX |
|---|---|
| Electric Lime | `#CCFF00` |
| Carbon Black | `#161616` |
| Asphalt Gray | `#434343` |
| Off-White | `#FDFDFD` |

## Direção visual

Fundo escuro predominante, alto contraste e Electric Lime usado com moderação, em pontos de destaque. Sem glow nem efeito neon.

## Contraste entre as cores oficiais

Razões WCAG 2.x.

| Par | Razão | AA texto normal (≥ 4,5:1) |
|---|---:|---|
| Electric Lime / Carbon Black | 15,40:1 | Atende |
| Electric Lime / Asphalt Gray | 8,42:1 | Atende |
| Electric Lime / Off-White | 1,16:1 | Não atende |
| Carbon Black / Asphalt Gray | 1,83:1 | Não atende |
| Carbon Black / Off-White | 17,79:1 | Atende |
| Asphalt Gray / Off-White | 9,73:1 | Atende |

As demais cores do tema (superfícies, sintaxe, feedback e terminal) são específicas do VS Code e estão em `tokens/vscode-semantic.json`.
