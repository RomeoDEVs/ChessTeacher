// Ersetzt Emojis im Dokument durch eigene Linien-Icons aus dem Sprite in index.html (<symbol id="i-…">).
// Prinzip wie twemoji.parse: Text-Knoten durchsuchen, Treffer durch <svg class="ic"><use href="#i-…"></use></svg> ersetzen.
// Ein MutationObserver prüft nur neu eingefügte oder geänderte Teilbäume (Ansichten, Toasts, Dialoge).
const SVG = "http://www.w3.org/2000/svg";

// Emoji → Symbolname, optional mit Zusatzklassen ("heart f c-bad"). null = reine Zierde, entfällt ersatzlos.
export const ICONS = {
  "✓": "check",
  "✔": "check",
  "✅": "check",
  "✕": "x",
  "✗": "x",
  "✖": "x",
  "❌": "x",
  "▶": "chev-r",
  "◀": "chev-l",
  "⏮": "first",
  "⏭": "last",
  "⏩": "ff",
  "→": "arrow-r",
  "←": "arrow-l",
  "⟲": "flip",
  "⟳": "flip",
  "↻": "restart",
  "↺": "restart",
  "↶": "undo",
  "🔁": "repeat",
  "🔄": "repeat",
  "🔥": "flame",
  "🎯": "target",
  "📖": "book",
  "📘": "book",
  "📚": "book",
  "💡": "bulb",
  "⏱": "timer",
  "⏰": "timer",
  "⌛": "timer",
  "📲": "install",
  "🔎": "search",
  "🔍": "search",
  "💪": "dumbbell",
  "🏋": "dumbbell",
  "🎨": "sliders",
  "⚙": "sliders",
  "🛡": "shield",
  "🏆": "trophy",
  "🤝": "half",
  "📊": "chart",
  "📈": "trend",
  "★": "star",
  "⭐": "star",
  "🌟": "star",
  "🎓": "cap",
  "♟": "pawn",
  "🧩": "puzzle",
  "⌨": "keyboard",
  "🔊": "volume",
  "❤": "heart f c-bad",
  "🤍": "heart c-mute",
  "⚠": "warn c-warn",
  "🧠": "help",
  "❓": "help",
  "🟢": "dot c-acc",
  "🪤": "bolt",
  "⚡": "bolt",
  "👍": "thumb",
  "🏠": "home",
  "✨": "spark",
  "🎉": null,
  "🎊": null,
  "👏": null,
  "🥳": null,
  "😊": null,
  "🙂": null,
  "👋": null,
};
// Steht ein Zierde-Emoji allein in seinem Element (z. B. groß im Dialog), bleibt die Stelle nicht leer.
const ALONE = "spark";
// Schachfiguren-Zeichen und Typografie bleiben, ohne Hinweis.
const KEEP = /^[\u2654-\u265e\u00a9\u00ae\u2122\u2026\u2022\u2013\u2014\u2030\u2190-\u21ff\u2212]$/u;
const RE =
  /(?:\p{Extended_Pictographic}|[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27ff\u2b00-\u2bff])[\ufe0e\ufe0f]?(?:\u200d\p{Extended_Pictographic}\ufe0f?)*/gu;
const QUICK = /[\u2190-\u21ff\u2300-\u23ff\u25a0-\u27ff\u2b00-\u2bff\u{1f000}-\u{1faff}]/u;
const SKIP = "script,style,textarea,input,select,code,pre,[contenteditable],[data-noic],.pc,.arw,.ghost";
const told = new Set();

function lookup(raw) {
  const k = raw.replace(/[\ufe0e\ufe0f]/g, "");
  if (k in ICONS) return ICONS[k];
  const first = String.fromCodePoint(k.codePointAt(0));
  if (first in ICONS) return ICONS[first];
  if (!KEEP.test(k) && !told.has(k)) {
    told.add(k);
    console.info("[icons] Kein Icon für " + k + " (U+" + k.codePointAt(0).toString(16).toUpperCase() + "), bleibt als Zeichen stehen.");
  }
  return undefined;
}
function iconEl(spec) {
  const [id, ...cls] = spec.split(" ");
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("class", ["ic", ...cls].join(" "));
  s.setAttribute("aria-hidden", "true");
  s.setAttribute("focusable", "false");
  const u = document.createElementNS(SVG, "use");
  u.setAttribute("href", "#i-" + id);
  s.appendChild(u);
  return s;
}
// Emoji in einem SVG-<text> (z. B. Ringe der Tagesziele): das Textelement wird zum <use> an derselben Stelle.
function svgText(t) {
  const raw = t.textContent.trim();
  RE.lastIndex = 0;
  const m = RE.exec(raw);
  if (!m || m[0] !== raw) return;
  const spec = lookup(raw);
  if (!spec) return;
  const fs = parseFloat(t.getAttribute("font-size")) || 16,
    x = parseFloat(t.getAttribute("x")) || 0,
    y = parseFloat(t.getAttribute("y")) || 0,
    mid = t.getAttribute("text-anchor") === "middle";
  const [id, ...cls] = spec.split(" ");
  const u = document.createElementNS(SVG, "use");
  u.setAttribute("href", "#i-" + id);
  u.setAttribute("class", ["ic", ...cls].join(" "));
  const w = fs * 1.3; // Icon etwas größer als die Schrift, um die optische Mitte des Zeichens zentriert
  u.setAttribute("width", w);
  u.setAttribute("height", w);
  u.setAttribute("x", mid ? x - w / 2 : x);
  u.setAttribute("y", y - fs * 0.35 - w / 2);
  t.replaceWith(u);
}
function processText(node) {
  const t = node.nodeValue;
  if (!t || !QUICK.test(t)) return;
  const par = node.parentNode;
  if (!par || par.nodeType !== 1) return;
  if (par.namespaceURI === SVG) {
    if (par.localName === "text") svgText(par);
    return;
  }
  if (par.localName === "option" || par.localName === "optgroup") {
    // Hier ist kein Markup möglich: bekannte Emojis entfallen.
    const c = clean(t);
    if (c !== t) node.nodeValue = c;
    return;
  }
  if (par.closest(SKIP) || par.isContentEditable) return;
  RE.lastIndex = 0;
  let m,
    last = 0,
    frag = null,
    trim = false;
  while ((m = RE.exec(t))) {
    let spec = lookup(m[0]);
    if (spec === undefined) continue;
    if (spec === null && t.trim() === m[0]) spec = ALONE;
    frag = frag || document.createDocumentFragment();
    let before = t.slice(last, m.index);
    if (trim) before = before.replace(/^[ \u00a0]+/, "");
    trim = false;
    last = m.index + m[0].length;
    if (spec === null) {
      // Zierde entfällt samt dem Leerzeichen davor (oder danach, wenn sie am Anfang steht)
      if (/[ \u00a0]$/.test(before)) before = before.replace(/[ \u00a0]+$/, "");
      else trim = true;
    }
    if (before) frag.appendChild(document.createTextNode(before));
    if (spec) frag.appendChild(iconEl(spec));
  }
  if (!frag) return;
  let rest = t.slice(last);
  if (trim) rest = rest.replace(/^[ \u00a0]+/, "");
  if (rest) frag.appendChild(document.createTextNode(rest));
  par.replaceChild(frag, node);
}
function clean(t) {
  if (!t || !QUICK.test(t)) return t;
  RE.lastIndex = 0;
  return t.replace(RE, (e) => (lookup(e) === undefined ? e : "")).replace(/^\s+/, "").replace(/\s{2,}/g, " ");
}
function attrs(el) {
  // Platzhalter können kein Markup tragen: Emojis dort entfernen.
  const list = el.matches && el.matches("[placeholder]") ? [el] : [];
  if (el.querySelectorAll) list.push(...el.querySelectorAll("[placeholder]"));
  for (const e of list) {
    const p = e.getAttribute("placeholder"),
      c = clean(p);
    if (c !== p) e.setAttribute("placeholder", c);
  }
}
function scan(root) {
  if (root.nodeType === 3) return processText(root);
  if (root.nodeType !== 1) return;
  if (root.namespaceURI !== SVG) attrs(root);
  if (!QUICK.test(root.textContent)) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
    nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  for (const n of nodes) processText(n);
}
export function parse(root = document.body) {
  if (root) scan(root);
}

const mo = new MutationObserver((list) => {
  for (const m of list) {
    if (m.type === "characterData") processText(m.target);
    else for (const n of m.addedNodes) if (n.isConnected) scan(n);
  }
  mo.takeRecords(); // eigene Änderungen nicht noch einmal prüfen
});
function start() {
  scan(document.body);
  mo.observe(document.body, { childList: true, subtree: true, characterData: true });
}
if (document.body) start();
else document.addEventListener("DOMContentLoaded", start);
