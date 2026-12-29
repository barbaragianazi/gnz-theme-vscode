// Testes da lógica de cor de destaque (extension.js), sem abrir o VS Code.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, existsSync } from "node:fs";
const require = createRequire(import.meta.url);
const x = require("../extension.js");
const theme = JSON.parse(readFileSync(new URL("../themes/gnz-color-theme.json", import.meta.url), "utf8"));

assert.equal(x.normalizeHex("ff4d8d"), "#FF4D8D");
assert.equal(x.normalizeHex(" #f48 "), "#FF4488");
assert.equal(x.normalizeHex("#12345"), null);
assert.equal(x.normalizeHex("rosa"), null);

// Texto sobre o destaque: Carbon em cores claras, Off-White em cores escuras
assert.equal(x.textOn("#CCFF00"), "#161616");
assert.equal(x.textOn("#FF4D8D"), "#161616");
assert.equal(x.textOn("#1A237E"), "#FDFDFD");
assert.equal(x.textOn("#FF4D8D", "light"), "#FDFDFD"); // forçado pela pessoa
assert.equal(x.textOn("#1A237E", "dark"), "#161616");
assert.equal(x.buildOverrides("#FF4D8D", "light")["badge.foreground"], "#FDFDFD");
assert.equal(x.textModeOf({ "badge.foreground": "#FDFDFD" }, "#FF4D8D"), "light");
assert.equal(x.textModeOf({ "badge.foreground": "#161616" }, "#FF4D8D"), "auto");

// Todas as chaves do mapa existem no tema, e o Lime padrão reproduz o tema exatamente
const lime = x.buildOverrides("#CCFF00");
for (const k of x.OWNED_KEYS) assert.ok(k in theme.colors, `chave inexistente no tema: ${k}`);
for (const [k, v] of Object.entries(lime)) assert.equal(v, theme.colors[k], `Lime padrão diverge do tema em ${k}`);

// Garantia no sentido contrário: nenhuma chave do tema com Lime pode ficar de fora do comando
const owned = new Set(x.OWNED_KEYS);
for (const [k, v] of Object.entries(theme.colors)) {
  if (/^#CCFF00/i.test(v)) assert.ok(owned.has(k), `Lime fora do comando de destaque: ${k}`);
}
assert.ok(!/CCFF00/i.test(JSON.stringify([theme.tokenColors, theme.semanticTokenColors])), "Lime na sintaxe");

// Mescla: preserva o que a pessoa já tinha, em qualquer escopo
const before = { "editor.background": "#000000", "[GNZ Theme]": { "editor.foreground": "#FFFFFF" }, "[Other]": { "badge.background": "#123456" } };
const merged = x.mergeCustomizations(before, x.buildOverrides("#FF4D8D"));
assert.equal(merged["editor.background"], "#000000");
assert.equal(merged["[GNZ Theme]"]["editor.foreground"], "#FFFFFF");
assert.equal(merged["[GNZ Theme]"]["badge.background"], "#FF4D8D");
assert.deepEqual(merged["[Other]"], before["[Other]"]);
// Trocar de cor duas vezes não deixa resíduo
const twice = x.mergeCustomizations(merged, x.buildOverrides("#00E5FF"));
assert.equal(twice["[GNZ Theme]"]["badge.background"], "#00E5FF");
// Voltar ao Lime remove só o que o comando gravou
const reset = x.removeOverrides(twice);
assert.deepEqual(reset["[GNZ Theme]"], { "editor.foreground": "#FFFFFF" });
assert.equal(x.removeOverrides(x.mergeCustomizations({}, lime))["[GNZ Theme]"], undefined);
// Migração do nome antigo do tema
{
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const store = {
    globalValue: { "workbench.colorTheme": "GNZ Dark", "workbench.preferredDarkColorTheme": "Monokai",
      "workbench.colorCustomizations": { "a": "#000000", "[GNZ Dark]": { "badge.background": "#FF4D8D", "x": "1" }, "[GNZ Theme]": { "x": "2" }, "[Other]": { "y": "3" } } },
    workspaceValue: {},
  };
  let writes = 0;
  const vscode = { ConfigurationTarget: { Global: "globalValue", Workspace: "workspaceValue" }, workspace: { getConfiguration: () => ({
    inspect: (k) => ({ globalValue: store.globalValue[k], workspaceValue: store.workspaceValue[k] }),
    update: async (k, v, t) => { writes++; store[t][k] = v; } }) } };
  await x.migrateOldName(vscode);
  assert.equal(store.globalValue["workbench.colorTheme"], pkg.contributes.themes[0].label);
  assert.equal(store.globalValue["workbench.preferredDarkColorTheme"], "Monokai");
  assert.deepEqual(store.globalValue["workbench.colorCustomizations"], { "a": "#000000", "[GNZ Theme]": { "badge.background": "#FF4D8D", "x": "2" }, "[Other]": { "y": "3" } });
  assert.deepEqual(store.workspaceValue, {});
  assert.equal(writes, 2);
  await x.migrateOldName(vscode);
  assert.equal(writes, 2, "sem o nome antigo, nada é gravado");
}
// Avisos do seletor (roda a função do webview com cores conhecidas)
{
  const { pickerHtml } = require("../picker.html.js");
  const a = require("../accent-keys.json");
  const js = pickerHtml({ nonce: "n", cspSource: "x", initialHex: "#CCFF00", presets: [], background: a.background, feedback: a.feedback, foreground: a.foreground })
    .match(/<script nonce="n">([\s\S]*)<\/script>/)[1];
  const pre = js.slice(js.indexOf("const PRESETS"), js.indexOf("function renderNotes")).replace(/const \$ = .*\n/, "");
  const notesFor = new Function("$", pre + ";return notesFor;")(() => ({ getContext: () => ({}), width: 1, height: 1 }));
  for (const hex of ["#CCFF00", "#FF4D8D", "#00E5FF", "#B388FF", "#4D9DFF"]) assert.equal(notesFor(hex).length, 0, `aviso indevido em ${hex}`);
  assert.equal(notesFor("#FF3B3B").length, 1, "um só aviso por cor");
  for (const hex of ["#FF3B3B", "#FF8A1F", "#4CD964", "#1A237E", "#000000"]) assert.equal(notesFor(hex).length, 1, `faltou aviso em ${hex}`);
}
// Traduções: todo texto da extensão tem versão em português, e o arquivo não guarda texto que sobrou
{
  const { STRINGS } = require("../picker.html.js");
  const src = readFileSync(new URL("../extension.js", import.meta.url), "utf8");
  const used = new Set([...src.matchAll(/\bt\(\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => JSON.parse('"' + m[1] + '"')));
  for (const v of Object.values(STRINGS)) used.add(v);
  for (const p of x.PRESETS) used.add(p.label);
  const bundle = JSON.parse(readFileSync(new URL("../l10n/bundle.l10n.pt-br.json", import.meta.url), "utf8"));
  for (const k of used) assert.ok(k in bundle, `sem tradução em português: ${k}`);
  for (const k of Object.keys(bundle)) assert.ok(used.has(k), `tradução sobrando: ${k}`);
  const nls = JSON.parse(readFileSync(new URL("../package.nls.json", import.meta.url), "utf8"));
  const nlsPt = JSON.parse(readFileSync(new URL("../package.nls.pt-br.json", import.meta.url), "utf8"));
  assert.deepEqual(Object.keys(nls), Object.keys(nlsPt));
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  for (const c of pkg.contributes.commands) assert.ok(/^%(.+)%$/.test(c.title) && RegExp.$1 in nls, `título sem tradução: ${c.command}`);
  const refs = [...JSON.stringify(pkg).matchAll(/"%([^"%]+)%"/g)].map((m) => m[1]);
  for (const k of refs) { assert.ok(k in nls, `falta em package.nls.json: ${k}`); assert.ok(k in nlsPt, `falta em package.nls.pt-br.json: ${k}`); }
  for (const k of Object.keys(nls)) assert.ok(refs.includes(k), `texto sobrando em package.nls.json: ${k}`);
  // cada passo do guia aponta para comandos que existem
  const cmds = new Set(pkg.contributes.commands.map((c) => c.command));
  for (const k of Object.keys(nls)) for (const m of String(nls[k]).matchAll(/\(command:(gnz\.[\w.]+)/g)) assert.ok(cmds.has(m[1]), `guia usa comando inexistente: ${m[1]}`);
  for (const w of pkg.contributes.walkthroughs) for (const s of w.steps) assert.ok(existsSync(new URL("../" + s.media.image, import.meta.url)), `imagem do guia inexistente: ${s.media.image}`);
}
console.log("OK: testes da cor de destaque passaram.");
