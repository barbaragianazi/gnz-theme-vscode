// Gera themes/gnz-color-theme.json, accent-keys.json e as tabelas de contraste do README.md.
// As 4 cores oficiais vêm de tokens/brand.json. Se existir uma referência local privada
// (opcional, fora do Git), o script confere se as cores coincidem com ela.
// Uso: node scripts/build-theme.mjs          → gera os arquivos
//      node scripts/build-theme.mjs --check  → falha se os arquivos gerados estiverem desatualizados
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const tokens = read("tokens/vscode-semantic.json");
const errors = [];

const HEX = /^#([0-9A-F]{6}|[0-9A-F]{8})$/;
const BRAND_KEYS = ["electric-lime", "carbon-black", "asphalt-gray", "off-white"];
const brand = read("tokens/brand.json").colors ?? {};
for (const k of BRAND_KEYS) {
  if (!HEX.test(String(brand[k]).toUpperCase())) errors.push(`Cor oficial ausente ou inválida em tokens/brand.json: ${k}`);
}

// Conferência opcional com a referência local privada
const LOCAL_REF = "ds-gnz/gnz-design-system.json";
if (existsSync(join(root, LOCAL_REF))) {
  const refColors = read(LOCAL_REF).brand?.colors ?? {};
  for (const k of BRAND_KEYS) {
    if (String(refColors[k]).toUpperCase() !== String(brand[k]).toUpperCase()) {
      errors.push(`Divergência em ${k}: tokens/brand.json = ${brand[k]}, referência local = ${refColors[k]}`);
    }
  }
  console.log("Cores oficiais conferidas com a referência local.");
}

// Resolve um nome da paleta para #RRGGBB(AA)
const cache = {};
function resolve(name, stack = []) {
  if (name.startsWith("brand:")) {
    const v = brand[name.slice(6)];
    if (!v) throw new Error(`Primitivo de marca inexistente: ${name}`);
    return v.toUpperCase();
  }
  if (cache[name]) return cache[name];
  if (stack.includes(name)) throw new Error(`Referência circular: ${[...stack, name].join(" → ")}`);
  const entry = tokens.palette[name];
  if (!entry) throw new Error(`Token inexistente na paleta: ${name}`);
  const v = entry.ref ? resolve(entry.ref, [...stack, name]) : entry.value.toUpperCase();
  if (!HEX.test(v)) throw new Error(`Valor inválido em ${name}: ${v}`);
  return (cache[name] = v);
}
// "nome" ou "nome/AA"
function color(ref) {
  const [name, alpha] = ref.split("/");
  const base = resolve(name);
  if (!alpha) return base;
  if (!/^[0-9A-Fa-f]{2}$/.test(alpha)) throw new Error(`Alfa inválido em ${ref}`);
  if (base.length === 9) throw new Error(`Alfa aplicado a cor já translúcida: ${ref}`);
  return base + alpha.toUpperCase();
}
const safe = (fn) => { try { return fn(); } catch (e) { errors.push(e.message); return undefined; } };

const colors = {};
for (const [k, ref] of Object.entries(tokens.workbench)) colors[k] = safe(() => color(ref));

// Cores de sintaxe: padrão do VS Code (Dark+ / Dark Modern), sem alteração. Licença MIT, Microsoft.
const { tokenColors, semanticTokenColors } = read("tokens/vendor/vscode-dark-plus.json");

const theme = {
  $schema: "vscode://schemas/color-theme",
  name: "GNZ Theme",
  type: "dark",
  semanticHighlighting: true,
  colors,
  tokenColors,
  semanticTokenColors,
};

// Contraste WCAG 2.x
const lum = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const fmt = (n) => n.toFixed(2).replace(".", ",");
const verdict = (r) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA texto grande / não-texto (≥3)" : "Abaixo de 3:1");

let md = "#### Pares da interface\n\n| Primeiro plano | Fundo | Cores | Razão | Nível |\n|---|---|---|---:|---|\n";
for (const [fg, bg] of tokens.contrastChecks) {
  const a = colors[fg], b = colors[bg];
  if (!a || !b) { errors.push(`contrastChecks: chave ausente (${fg} / ${bg})`); continue; }
  if (a.length > 7 || b.length > 7) { errors.push(`contrastChecks: cor translúcida não suportada (${fg} / ${bg})`); continue; }
  const r = ratio(a, b);
  md += `| \`${fg}\` | \`${bg}\` | ${a} / ${b} | ${fmt(r)}:1 | ${verdict(r)} |\n`;
}
md += "\n#### Paleta sobre o fundo do editor e do realce de linha\n\n| Token | Valor | Status | Editor | Realce de linha |\n|---|---|---|---:|---:|\n";
const editorBg = resolve("surface.editor"), sidebarBg = resolve("surface.subtle");
for (const [k, e] of Object.entries(tokens.palette)) {
  if (!/^(fg|feedback|accent$|terminal)/.test(k)) continue;
  const v = safe(() => resolve(k)); if (!v || v.length > 7) continue;
  md += `| \`${k}\` | ${v} | ${e.status} | ${fmt(ratio(v, editorBg))}:1 | ${fmt(ratio(v, sidebarBg))}:1 |\n`;
}

if (errors.length) { console.error("Erros:\n- " + errors.join("\n- ")); process.exit(1); }

// Mapa de chaves que usam a cor de destaque, lido pelo comando "GNZ Theme: Choose Accent Color" (extension.js).
// solid → cor cheia; alpha → cor com transparência (chave: alfa em hex); text → texto sobre o destaque
// (recalculado pelo contraste). statusBar.debuggingForeground fica de fora: o fundo dele é o aviso
// laranja, não o destaque.
const NOT_ON_ACCENT = new Set(["statusBar.debuggingForeground"]);
const accentKeys = {
  default: resolve("accent"), foreground: resolve("accent.fg"),
  background: resolve("surface.editor"), // para o aviso de contraste do seletor
  feedback: { error: resolve("feedback.error"), warning: resolve("feedback.warning"), success: resolve("feedback.success") }, // para o aviso de cor parecida
  solid: [], alpha: {}, text: [],
};
for (const [k, ref] of Object.entries(tokens.workbench)) {
  const [name, alpha] = ref.split("/");
  if (name === "accent") { if (alpha) accentKeys.alpha[k] = alpha.toUpperCase(); else accentKeys.solid.push(k); }
  else if (name === "accent.fg" && !NOT_ON_ACCENT.has(k)) accentKeys.text.push(k);
}

// As tabelas de contraste ficam no README, entre dois marcadores. O resto do README é escrito à mão
const README_START = "<!-- contraste:inicio (gerado por npm run build, não editar à mão) -->";
const README_END = "<!-- contraste:fim -->";
const readme = readFileSync(join(root, "README.md"), "utf8");
const [start, end] = [readme.indexOf(README_START), readme.indexOf(README_END)];
if (start < 0 || end < start) { console.error("README.md: marcadores das tabelas de contraste ausentes ou fora de ordem."); process.exit(1); }
const newReadme = readme.slice(0, start + README_START.length) + "\n\n" + md + "\n" + readme.slice(end);

const outputs = {
  "themes/gnz-color-theme.json": JSON.stringify(theme, null, 2) + "\n",
  "accent-keys.json": JSON.stringify(accentKeys, null, 2) + "\n",
  "README.md": newReadme,
};
if (process.argv.includes("--check")) {
  let stale = false;
  for (const [p, content] of Object.entries(outputs)) {
    let current = ""; try { current = readFileSync(join(root, p), "utf8"); } catch {}
    if (current !== content) { console.error(`Desatualizado: ${p} — rode "npm run build".`); stale = true; }
  }
  process.exit(stale ? 1 : 0);
}
for (const [p, content] of Object.entries(outputs)) {
  mkdirSync(dirname(join(root, p)), { recursive: true });
  writeFileSync(join(root, p), content);
  console.log(`Gerado: ${p}`);
}
const counts = Object.values(tokens.palette).reduce((a, e) => ((a[e.status] = (a[e.status] || 0) + 1), a), {});
console.log("Tokens por status:", counts);
