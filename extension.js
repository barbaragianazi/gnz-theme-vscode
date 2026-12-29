// GNZ Theme: comando "GNZ Theme: Choose Accent Color".
// Troca só a cor de destaque (o Electric Lime) gravando, nas configurações do usuário,
// `workbench.colorCustomizations["[GNZ Theme]"]`. Nada mais do tema é alterado.
// As chaves afetadas vêm de accent-keys.json, gerado por scripts/build-theme.mjs.

const accent = require("./accent-keys.json");
const { pickerHtml, STRINGS } = require("./picker.html.js");

const THEME_NAME = "GNZ Theme"; // igual ao label do tema em package.json
const THEME_SCOPE = `[${THEME_NAME}]`;
const OLD_NAME = "GNZ Dark"; // nome até a 0.3.1, usado só para migrar as configurações de quem já usava
const OWNED_KEYS = [...accent.solid, ...accent.text, ...Object.keys(accent.alpha)];

const PRESETS = [
  { label: "Electric Lime", description: "#CCFF00 · default", hex: "#CCFF00" },
  { label: "Hot Pink", description: "#FF4D8D", hex: "#FF4D8D" },
  { label: "Cyan", description: "#00E5FF", hex: "#00E5FF" },
  { label: "Orange", description: "#FF8A1F", hex: "#FF8A1F" },
  { label: "Violet", description: "#B388FF", hex: "#B388FF" },
  { label: "Sky Blue", description: "#4D9DFF", hex: "#4D9DFF" },
];

// "#abc" ou "#aabbcc" (com ou sem #) → "#AABBCC"; qualquer outra coisa → null
function normalizeHex(input) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(input).trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return "#" + h.toUpperCase();
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

// Texto sobre o destaque: o Carbon Black da marca, ou Off-White se o destaque for escuro demais
// mode: "auto" (maior contraste), "light" ou "dark" (forçado pela pessoa)
function textOn(hex, mode = "auto") {
  const dark = accent.foreground; // Carbon Black
  const light = "#FDFDFD"; // Off-White
  if (mode === "light") return light;
  if (mode === "dark") return dark;
  return contrast(hex, dark) >= contrast(hex, light) ? dark : light;
}

// Deduz a opção de texto já gravada, para o painel abrir como a pessoa deixou
function textModeOf(customs, hex) {
  const fg = customs && customs["badge.foreground"];
  if (!hex || !fg || fg.toUpperCase() === textOn(hex, "auto")) return "auto";
  return fg.toUpperCase() === "#FDFDFD" ? "light" : fg.toUpperCase() === accent.foreground.toUpperCase() ? "dark" : "auto";
}

// Cores a gravar para um destaque
function buildOverrides(hex, textMode = "auto") {
  const out = {};
  for (const k of accent.solid) out[k] = hex;
  for (const [k, a] of Object.entries(accent.alpha)) out[k] = hex + a;
  const fg = textOn(hex, textMode);
  for (const k of accent.text) out[k] = fg;
  return out;
}

// Mantém tudo que a pessoa já personalizou; troca só as chaves do destaque
function mergeCustomizations(current, overrides) {
  const next = { ...(current || {}) };
  const scoped = { ...(next[THEME_SCOPE] || {}) };
  for (const k of OWNED_KEYS) delete scoped[k];
  Object.assign(scoped, overrides);
  next[THEME_SCOPE] = scoped;
  return next;
}

function removeOverrides(current) {
  const next = { ...(current || {}) };
  const scoped = { ...(next[THEME_SCOPE] || {}) };
  for (const k of OWNED_KEYS) delete scoped[k];
  if (Object.keys(scoped).length) next[THEME_SCOPE] = scoped;
  else delete next[THEME_SCOPE];
  return next;
}

// Passa o bloco do nome antigo para o novo. Se os dois existirem, vale o que está no novo
function migrateScope(customs) {
  const old = `[${OLD_NAME}]`;
  if (!customs || !(old in customs)) return customs;
  const { [old]: moved, ...next } = customs;
  next[THEME_SCOPE] = { ...moved, ...next[THEME_SCOPE] };
  return next;
}

const THEME_SETTINGS = ["workbench.colorTheme", "workbench.preferredDarkColorTheme", "workbench.preferredLightColorTheme", "workbench.preferredHighContrastColorTheme", "workbench.preferredHighContrastLightColorTheme"];
const SCOPED_SETTINGS = ["workbench.colorCustomizations", "editor.tokenColorCustomizations", "editor.semanticTokenColorCustomizations"];

// Atualiza as configurações de quem usava o tema com o nome antigo. Sem o nome antigo, não grava nada
async function migrateOldName(vscode) {
  const config = vscode.workspace.getConfiguration();
  const targets = [["globalValue", vscode.ConfigurationTarget.Global], ["workspaceValue", vscode.ConfigurationTarget.Workspace]];
  const save = async (key, value, target) => {
    try { await config.update(key, value, target); } catch (e) { console.error("GNZ Theme: não foi possível atualizar " + key, e); }
  };
  for (const [field, target] of targets) {
    // As cores vêm antes do tema, para ele já abrir com o destaque escolhido
    for (const key of SCOPED_SETTINGS) {
      const value = config.inspect(key)?.[field];
      const next = migrateScope(value);
      if (next !== value) await save(key, next, target);
    }
    for (const key of THEME_SETTINGS) {
      if (config.inspect(key)?.[field] === OLD_NAME) await save(key, THEME_NAME, target);
    }
  }
}

async function chooseAccent(vscode) {
  // Textos traduzidos pelo idioma do VS Code. Em inglês, t() devolve o próprio texto
  const t = vscode.l10n.t;
  const CUSTOM = "$(symbol-color) " + t("Pick any color…");
  const RESET = "$(discard) " + t("Back to Electric Lime");
  const config = vscode.workspace.getConfiguration();
  const original = config.inspect("workbench.colorCustomizations")?.globalValue;

  // Cada mudança de cor grava em settings.json. As gravações vão em fila para não se atropelarem.
  let queue = Promise.resolve();
  const write = (value) => {
    queue = queue.then(() => config.update("workbench.colorCustomizations", value, vscode.ConfigurationTarget.Global)).catch(() => {});
    return queue;
  };
  const previewHex = (hex, text) => write(mergeCustomizations(original, buildOverrides(hex, text)));
  const previewReset = () => write(removeOverrides(original));
  const revert = () => write(original);

  const items = [
    ...PRESETS.slice(1).map((p) => ({ label: t(p.label), description: p.description, hex: p.hex })),
    { label: "", kind: vscode.QuickPickItemKind.Separator },
    { label: CUSTOM },
    { label: RESET, description: t("#CCFF00 · removes the override") },
  ];

  const finish = async (hex, text) => {
    if (hex) await previewHex(hex, text);
    else await previewReset();
    const active = vscode.workspace.getConfiguration("workbench").get("colorTheme");
    const set = active === THEME_NAME ? t("GNZ accent color set to {0}.", hex) : t("GNZ accent color set to {0}. It shows up when GNZ Theme is active.", hex);
    vscode.window.showInformationMessage(hex ? set : t("GNZ accent color is back to Electric Lime."));
  };

  const qp = vscode.window.createQuickPick();
  qp.title = t("GNZ Theme: Choose Accent Color");
  qp.placeholder = t("Move through the list to preview. Enter to keep, Esc to cancel");
  qp.items = items;
  let done = false; // escolha confirmada, ou entrega para a caixa de cor personalizada

  // Prévia ao navegar com as setas (e com o mouse, quando o VS Code marca o item sob o cursor)
  qp.onDidChangeActive((active) => {
    const it = active[0];
    if (!it) return;
    if (it.hex) previewHex(it.hex);
    else if (it.label === RESET) previewReset();
  });

  qp.onDidAccept(async () => {
    const it = qp.activeItems[0];
    if (!it) return;
    done = true;
    qp.hide();
    if (it.label === CUSTOM) return customColor();
    await finish(it.hex);
  });
  qp.onDidHide(() => { if (!done) revert(); qp.dispose(); });

  function customColor() {
    const customs = original?.[THEME_SCOPE] || {};
    const initial = normalizeHex(customs["badge.background"] || "") || accent.default;
    const initialText = textModeOf(customs, initial);
    const panel = vscode.window.createWebviewPanel("gnzAccentPicker", t("GNZ Theme: Accent Color"), vscode.ViewColumn.Beside, { enableScripts: true });
    const nonce = require("crypto").randomBytes(16).toString("hex");
    panel.webview.html = pickerHtml({ nonce, cspSource: panel.webview.cspSource, initialHex: initial, initialText, foreground: accent.foreground, presets: PRESETS.map((p) => ({ ...p, label: t(p.label) })), background: accent.background, feedback: accent.feedback,
      strings: Object.fromEntries(Object.entries(STRINGS).map(([k, v]) => [k, t(v)])), lang: vscode.env.language });
    let confirmed = false;
    panel.webview.onDidReceiveMessage(async (m) => {
      const hex = normalizeHex(m?.hex || "");
      const text = ["auto", "light", "dark"].includes(m?.text) ? m.text : "auto";
      if (m?.type === "preview" && hex) previewHex(hex, text);
      else if (m?.type === "apply" && hex) { confirmed = true; panel.dispose(); await finish(hex, text); }
      else if (m?.type === "cancel") panel.dispose();
    });
    panel.onDidDispose(() => { if (!confirmed) revert(); });
  }

  qp.show();
}

const WALKTHROUGH = "barbaragianazi.gnz-theme#gnz.gettingStarted";

function activate(context) {
  const vscode = require("vscode");
  const t = vscode.l10n.t;
  const openGuide = () => vscode.commands.executeCommand("workbench.action.openWalkthrough", WALKTHROUGH, false);
  context.subscriptions.push(
    vscode.commands.registerCommand("gnz.chooseAccentColor", () => chooseAccent(vscode)),
    vscode.commands.registerCommand("gnz.openGuide", openGuide)
  );

  migrateOldName(vscode);

  // Uma única vez por instalação: convida para o guia, sem abrir nada sozinho
  if (!context.globalState.get("gnz.guideOffered")) {
    context.globalState.update("gnz.guideOffered", true);
    const open = t("Open guide");
    vscode.window
      .showInformationMessage(t("GNZ Theme: want a quick tour of the accent color and the layout options?"), open, t("Not now"))
      .then((choice) => { if (choice === open) openGuide(); });
  }
}

function deactivate() {}

module.exports = { activate, deactivate, normalizeHex, textOn, contrast, buildOverrides, mergeCustomizations, removeOverrides, OWNED_KEYS, PRESETS, textModeOf, migrateScope, migrateOldName };
