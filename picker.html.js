// HTML do painel de escolha de cor (webview). Sem dependências: o seletor é desenhado em canvas.
// O script roda dentro do webview e conversa com extension.js por mensagens:
//   webview → extensão: { type: "preview" | "apply" | "cancel", hex }
// Textos do painel, em inglês. A chave da tradução é o próprio texto (ver l10n/bundle.l10n.pt-br.json).
const STRINGS = {
  title: "Pick your accent color",
  hint: "The editor changes as you move. Keep it, or cancel to go back.",
  svLabel: "Saturation and brightness",
  hueLabel: "Hue",
  hexLabel: "Hex color",
  apply: "Keep this color",
  cancel: "Cancel",
  textLabel: "Text on the accent color",
  textAuto: "Automatic",
  textLight: "Light",
  textDark: "Dark",
  noteLowText: "The text on this color (notification badges and buttons) will be hard to read. Try another text option or another color.",
  noteDark: "This color is dark and may be hard to see against the editor background (the cursor and the active tab line, for example).",
  noteRed: "This red is close to the one used for errors, so the two may look alike.",
  noteOrange: "This orange is close to the one used for warnings, so the two may look alike.",
  noteGreen: "This green is close to the one used for success (for example, added lines), so the two may look alike.",
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function pickerHtml({ nonce, cspSource, initialHex, presets, background, feedback, foreground, initialText = "auto", strings = STRINGS, lang = "en" }) {
  const S = strings;
  return `<!DOCTYPE html>
<html lang="${esc(lang)}"><head><meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(S.title)}</title>
<style>
  body { font-family: var(--vscode-font-family); color: var(--vscode-foreground); padding: 24px; max-width: 360px; }
  h1 { font-size: 1.2em; font-weight: 600; margin: 0 0 4px; }
  p.hint { margin: 0 0 16px; color: var(--vscode-descriptionForeground); }
  #sv { position: relative; width: 320px; height: 180px; border-radius: 6px; cursor: crosshair; touch-action: none; }
  #sv canvas { width: 100%; height: 100%; border-radius: 6px; display: block; }
  #thumb { position: absolute; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 0 0 1px #000, inset 0 0 0 1px #000; pointer-events: none; }
  #hue { -webkit-appearance: none; appearance: none; width: 320px; height: 14px; margin: 16px 0; border-radius: 7px; outline-offset: 3px;
         background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00); }
  #hue::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; border-radius: 50%; background: #fff; border: 2px solid #000; cursor: pointer; }
  .row { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; }
  #swatch { width: 40px; height: 40px; border-radius: 6px; border: 1px solid var(--vscode-widget-border, #444); }
  #hex { width: 110px; padding: 6px 8px; font: inherit; font-family: var(--vscode-editor-font-family); text-transform: uppercase;
         color: var(--vscode-input-foreground); background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border, transparent); border-radius: 2px; }
  #hex:focus, button:focus-visible { outline: 1px solid var(--vscode-focusBorder); }
  #hex[aria-invalid="true"] { border-color: var(--vscode-inputValidation-errorBorder, #f55); }
  fieldset { border: 0; padding: 0; margin: 0 0 16px; }
  legend { padding: 0; margin-bottom: 6px; color: var(--vscode-descriptionForeground); }
  fieldset label { margin-right: 14px; cursor: pointer; }
  #notes { margin: 0 0 16px; padding: 0; list-style: none; min-height: 0; }
  #notes li { margin-bottom: 6px; padding: 6px 10px; border-left: 3px solid var(--vscode-editorWarning-foreground, #fa3); background: var(--vscode-textBlockQuote-background); font-size: 0.92em; }
  .presets { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
  .presets button { width: 28px; height: 28px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; padding: 0; }
  .presets button:hover { border-color: var(--vscode-foreground); }
  .actions { display: flex; gap: 8px; }
  .actions button { padding: 6px 14px; font: inherit; border: 0; border-radius: 2px; cursor: pointer; }
  #apply { color: var(--vscode-button-foreground); background: var(--vscode-button-background); }
  #apply:hover { background: var(--vscode-button-hoverBackground); }
  #cancel { color: var(--vscode-button-secondaryForeground); background: var(--vscode-button-secondaryBackground); }
</style></head>
<body>
  <h1>${esc(S.title)}</h1>
  <p class="hint">${esc(S.hint)}</p>
  <div id="sv" aria-label="${esc(S.svLabel)}"><canvas id="canvas" width="320" height="180"></canvas><div id="thumb"></div></div>
  <input id="hue" type="range" min="0" max="360" step="1" aria-label="${esc(S.hueLabel)}">
  <div class="row"><div id="swatch"></div><input id="hex" type="text" maxlength="7" spellcheck="false" aria-label="${esc(S.hexLabel)}"></div>
  <fieldset><legend>${esc(S.textLabel)}</legend>
    <label><input type="radio" name="text" value="auto"> ${esc(S.textAuto)}</label><label><input type="radio" name="text" value="light"> ${esc(S.textLight)}</label><label><input type="radio" name="text" value="dark"> ${esc(S.textDark)}</label>
  </fieldset>
  <ul id="notes" role="status" aria-live="polite"></ul>
  <div class="presets" id="presets"></div>
  <div class="actions"><button id="apply">${esc(S.apply)}</button><button id="cancel">${esc(S.cancel)}</button></div>
<script nonce="${nonce}">
  const vscode = acquireVsCodeApi();
  const PRESETS = ${JSON.stringify(presets)};
  const BG = ${JSON.stringify(background)};
  const DARK = ${JSON.stringify(foreground)}, LIGHT = "#FDFDFD";
  // [cor do tema, tolerância de matiz em graus, texto]
  const LOOKALIKES = [
    [${JSON.stringify(feedback.error)}, 18, ${JSON.stringify(S.noteRed)}],
    [${JSON.stringify(feedback.warning)}, 14, ${JSON.stringify(S.noteOrange)}],
    [${JSON.stringify(feedback.success)}, 20, ${JSON.stringify(S.noteGreen)}],
  ];
  const $ = (id) => document.getElementById(id);
  const canvas = $("canvas"), ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
  let h = 0, s = 1, v = 1, timer = null;
  let mode = ${JSON.stringify(initialText)}; // auto | light | dark

  function hsv2hex(h, s, v) {
    const f = (n) => { const k = (n + h / 60) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); };
    return "#" + [f(5), f(3), f(1)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  }
  function hex2hsv(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
    let hh = 0;
    if (d) hh = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return { h: hh * 60, s: max ? d / max : 0, v: max };
  }
  function normalize(t) {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(t.trim());
    if (!m) return null;
    const x = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return "#" + x.toUpperCase();
  }

  function lum(hex) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrast(a, b) { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); }
  // Cor do texto sobre o destaque, conforme a opção escolhida
  function textColor(hex) {
    if (mode === "light") return LIGHT;
    if (mode === "dark") return DARK;
    return contrast(hex, DARK) >= contrast(hex, LIGHT) ? DARK : LIGHT;
  }
  // Avisos em tempo real, do mais importante ao menos: cor escura demais, texto difícil de ler,
  // cor parecida com erro, aviso ou sucesso. A tela mostra só o primeiro.
  function notesFor(hex) {
    const out = [];
    if (contrast(hex, BG) < 3) out.push(${JSON.stringify(S.noteDark)});
    if (contrast(hex, textColor(hex)) < 4.5) out.push(${JSON.stringify(S.noteLowText)});
    const c = hex2hsv(hex);
    if (c.s >= 0.4 && c.v >= 0.5) {
      for (const [ref, tol, text] of LOOKALIKES) {
        const d = Math.abs(c.h - hex2hsv(ref).h); 
        if (Math.min(d, 360 - d) <= tol) out.push(text);
      }
    }
    return out;
  }
  function renderNotes(hex) {
    const ul = $("notes"); ul.textContent = "";
    const first = notesFor(hex)[0];
    if (first) { const li = document.createElement("li"); li.textContent = first; ul.appendChild(li); }
  }

  function paintCanvas() {
    ctx.fillStyle = hsv2hex(h, 1, 1); ctx.fillRect(0, 0, W, H);
    const white = ctx.createLinearGradient(0, 0, W, 0); white.addColorStop(0, "#fff"); white.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = white; ctx.fillRect(0, 0, W, H);
    const black = ctx.createLinearGradient(0, 0, 0, H); black.addColorStop(0, "rgba(0,0,0,0)"); black.addColorStop(1, "#000");
    ctx.fillStyle = black; ctx.fillRect(0, 0, W, H);
  }
  function render(fromHexField) {
    const hex = hsv2hex(h, s, v);
    $("swatch").style.background = hex;
    $("thumb").style.left = s * 100 + "%"; $("thumb").style.top = (1 - v) * 100 + "%";
    $("hue").value = Math.round(h);
    if (!fromHexField) { $("hex").value = hex; $("hex").removeAttribute("aria-invalid"); }
    paintCanvas(); renderNotes(hex);
    clearTimeout(timer); timer = setTimeout(() => vscode.postMessage({ type: "preview", hex, text: mode }), 120);
  }
  function setHex(hex) { const c = hex2hsv(hex); h = c.h; s = c.s; v = c.v; render(false); }

  let dragging = false;
  function pick(e) {
    const r = $("sv").getBoundingClientRect();
    s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    render(false);
  }
  $("sv").addEventListener("pointerdown", (e) => { dragging = true; $("sv").setPointerCapture(e.pointerId); pick(e); });
  $("sv").addEventListener("pointermove", (e) => { if (dragging) pick(e); });
  $("sv").addEventListener("pointerup", () => { dragging = false; });
  $("hue").addEventListener("input", (e) => { h = Number(e.target.value); render(false); });
  $("hex").addEventListener("input", (e) => {
    const hex = normalize(e.target.value);
    if (hex) { e.target.removeAttribute("aria-invalid"); const c = hex2hsv(hex); h = c.h; s = c.s; v = c.v; render(true); }
    else e.target.setAttribute("aria-invalid", "true");
  });
  for (const p of PRESETS) {
    const b = document.createElement("button");
    b.style.background = p.hex; b.title = p.label; b.setAttribute("aria-label", p.label);
    b.addEventListener("click", () => setHex(p.hex));
    $("presets").appendChild(b);
  }
  $("apply").addEventListener("click", () => {
    const hex = normalize($("hex").value);
    if (hex) vscode.postMessage({ type: "apply", hex, text: mode }); else $("hex").focus();
  });
  $("cancel").addEventListener("click", () => vscode.postMessage({ type: "cancel" }));
  for (const r of document.querySelectorAll('input[name="text"]')) {
    r.checked = r.value === mode;
    r.addEventListener("change", () => { mode = r.value; render(true); });
  }
  setHex(${JSON.stringify(initialHex)});
</script></body></html>`;
}

module.exports = { pickerHtml, STRINGS };
