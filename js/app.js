import { Chess } from "../chess.js";
import { Board, loadSprite, sound, soundsOn, playSound, pieceSvg } from "./board.js";
import { Engine, botEvals } from "./engine.js";
import * as C from "./coach.js";
import { COACHES, say, speak, canSpeak, faceSVG, moodOf, BOTSAY, botLine } from "./persona.js";
import { OPENINGS, TRAPS, LESSONS, THEMES, THEME_DESC, MASTERS, OPMETA, REPERTOIRE } from "./content.js";
import { COURSES_W } from "./courses_w.js";
import { COURSES_B } from "./courses_b.js";
{
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const START = new Chess().fen();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // Jedes Konto speichert unter eigenem Präfix (js/accounts.js). Ohne Konto gilt das alte Präfix.
  const ACC = globalThis.__SL || null,
    NS = (ACC && ACC.prefix) || "sl2_";
  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem(NS + k);
        return v == null ? d : JSON.parse(v);
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(NS + k, JSON.stringify(v));
      } catch {
        // Speicher voll oder gesperrt: einmal Bescheid sagen, statt den Fortschritt stumm zu verlieren
        if (!store.warned) {
          store.warned = true;
          try {
            toast("Speicher voll: Dein Fortschritt wird in diesem Browser gerade nicht gespeichert.");
          } catch {}
        }
      }
    },
  };
  const P = Object.assign(
    {
      myElo: 1000,
      pzRating: 1000,
      pzHist: [],
      pzDone: [],
      pzSolved: 0,
      pzTried: 0,
      games: [],
      lessons: {},
      openings: {},
      sound: true,
      streak: 0,
      best: 0,
    },
    store.get("profile", {}),
  );
  // Kaputte Felder im gespeicherten Profil reparieren, sonst bleibt die App beim Start stehen
  for (const k of ["pzHist", "pzDone", "games"]) if (!Array.isArray(P[k])) P[k] = [];
  for (const k of ["lessons", "openings"]) if (!P[k] || typeof P[k] !== "object") P[k] = {};
  for (const k of ["myElo", "pzRating"]) if (!Number.isFinite(P[k])) P[k] = 1000;
  for (const k of ["pzSolved", "pzTried", "streak", "best"]) if (!Number.isFinite(P[k])) P[k] = 0;
  for (const k of ["days", "myPz"]) if (P[k] != null && !Array.isArray(P[k])) delete P[k];
  if (P.place && !Array.isArray(P.place.games)) P.place = null;
  // Einstufung und geschätzte Elo verwerfen (Partien der Einstufung zählen dann auch nicht mehr für die Leistungs-Elo)
  function resetPlacement() {
    P.place = null;
    P.gate = false;
    P.myElo = 1000;
    P.games = (P.games || []).filter((g) => !String(g.bot).startsWith("Einstufung"));
    store.set("profile", P);
  }
  // Einmalig auf Wunsch (15.12.): die bisherige Einstufung war durch Mausrutscher verfälscht
  // Einmalig auf Wunsch (16.12.): kompletter Neustart mit Einstufung; nur das Layout bleibt
  if (!store.get("mig1216", false)) {
    const keep = { lay: P.lay, ui: P.ui, boardTheme: P.boardTheme, premove: P.premove };
    for (const k of Object.keys(P)) delete P[k];
    Object.assign(
      P,
      {
        myElo: 1000,
        pzRating: 1000,
        pzHist: [],
        pzDone: [],
        pzSolved: 0,
        pzTried: 0,
        games: [],
        lessons: {},
        openings: {},
        sound: true,
        streak: 0,
        best: 0,
        mig1215: 1,
      },
      keep,
    );
    store.set("profile", P);
    store.set("mig1216", true);
    try {
      localStorage.removeItem(NS + "bot");
    } catch {}
  }
  if (!P.mig1215) {
    if (P.place || P.games.some((g) => String(g.bot).startsWith("Einstufung"))) resetPlacement();
    P.mig1215 = 1;
    store.set("profile", P);
  }
  const save = () => store.set("profile", P);
  document.addEventListener("click", (e) => {
    if (e.target.closest && e.target.closest("[data-accout]")) accLogout();
  });
  function accLogout() {
    if (!ACC) return;
    save();
    ACC.logout();
  }
  // Ein anderer Tab hat das Profil gespeichert: dessen Stand übernehmen, sonst überschreibt dieser Tab ihn beim nächsten
  // Speichern mit seinem alten. P bleibt dasselbe Objekt; eine laufende Partie, Puzzle oder Übung wird nicht neu gezeichnet.
  addEventListener("storage", (e) => {
    if (e.key !== NS + "profile" || e.newValue == null) return;
    let n = null;
    try {
      n = JSON.parse(e.newValue);
    } catch {}
    if (!n || typeof n !== "object" || Array.isArray(n)) return;
    const op = P.place;
    for (const k of Object.keys(P)) if (!(k in n)) delete P[k];
    Object.assign(P, n);
    if (P.place && !Array.isArray(P.place.games)) P.place = null;
    // Dieselbe Einstufung in beiden Tabs: das hiesige Objekt behalten, weil laufende Auswertungen hineinschreiben;
    // neue Partien und fertige Auswertungen aus dem anderen Tab kommen dazu
    const np = P.place;
    if (
      op &&
      np &&
      Array.isArray(op.games) &&
      np.games.length >= op.games.length &&
      op.games.every((g, i) => g && np.games[i] && g.pgn === np.games[i].pgn)
    ) {
      np.games.forEach((g, i) => {
        if (!op.games[i]) op.games[i] = g;
        else if (g.st && !op.games[i].st) op.games[i].st = g.st;
      });
      for (const k of Object.keys(np)) if (k !== "games") op[k] = np[k];
      P.place = op;
    }
    for (const k of ["pzHist", "pzDone", "games"]) if (!Array.isArray(P[k])) P[k] = [];
    for (const k of ["lessons", "openings"]) if (!P[k] || typeof P[k] !== "object") P[k] = {};
    for (const k of ["myElo", "pzRating"]) if (!Number.isFinite(P[k])) P[k] = 1000;
    soundsOn.v = P.sound;
    const sn = $("#snd");
    if (sn) sn.checked = !!P.sound;
    applyLayout();
    if (route === "home" || route === "progress") go(route);
  });
  // Lern-Tage in Folge: zählt Tage mit gelöstem Puzzle, Partie, Lektion oder Eröffnungsübung
  const dayKey = (d = new Date()) => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  function miniBoard(fen, orient = "w") {
    const rows = fen.split(" ")[0].split("/");
    let h = "";
    for (let y = 0; y < 8; y++) {
      const r = orient === "w" ? y : 7 - y;
      const cells = [];
      for (const ch of rows[r]) {
        if (/\d/.test(ch)) for (let k = 0; k < +ch; k++) cells.push("");
        else cells.push(ch);
      }
      for (let x = 0; x < 8; x++) {
        const f = orient === "w" ? x : 7 - x,
          ch = cells[f];
        h += `<i class="${(r + f) % 2 ? "d" : "l"}">${ch ? pieceSvg(ch === ch.toUpperCase() ? "w" : "b", ch.toLowerCase()) : ""}</i>`;
      }
    }
    return `<div class="mini8">${h}</div>`;
  }
  const fenAfter = (moves) => {
    const c = new Chess();
    for (const m of moves.split(" "))
      try {
        c.move(m);
      } catch {
        break;
      }
    return c.fen();
  };
  // Tagesziele: 1 Partie, 5 Puzzles, 1 Lernschritt
  function dg(k, n = 1) {
    const d = dayKey();
    if (!P.dg || P.dg.d !== d) P.dg = { d, g: 0, p: 0, l: 0 };
    const full = () => P.dg.g >= 1 && P.dg.p >= 5 && P.dg.l >= 1,
      was = full();
    P.dg[k] += n;
    save();
    if (!was && full())
      setTimeout(() => toast(CO().name + ": " + (say(P.coachId || "max", "goalDone") || "Tagesziele geschafft!")), 1200);
  }
  function dgHTML() {
    const d = dayKey(),
      g = P.dg && P.dg.d === d ? P.dg : { g: 0, p: 0, l: 0 };
    const G = [
      ["g", 1, "Partie spielen", "♟"],
      ["p", 5, "Puzzles lösen", "🧩"],
      ["l", 1, "Lektion oder Eröffnung", "📖"],
    ];
    const ring = (v, max, ic) => {
      const f = Math.min(1, v / max),
        R = 22,
        C = 2 * Math.PI * R;
      return `<svg viewBox="0 0 56 56" width="56" height="56"><circle cx="28" cy="28" r="${R}" fill="none" stroke="var(--panel2)" stroke-width="6"/><circle cx="28" cy="28" r="${R}" fill="none" stroke="var(--acc)" stroke-width="6" stroke-linecap="${f > 0 ? "round" : "butt"}" stroke-dasharray="${C * f} ${C}" transform="rotate(-90 28 28)"/><text x="28" y="34" text-anchor="middle" font-size="18">${f >= 1 ? "✓" : ic}</text></svg>`;
    };
    const all = G.every(([k, m]) => g[k] >= m);
    return `<div class="sec">Tagesziele ${all ? '<span class="pill ok">alle geschafft 🎉</span>' : ""}</div><div class="goals">${G.map(([k, m, t, ic]) => `<div class="goal">${ring(g[k], m, ic)}<div><b>${Math.min(g[k], m)}/${m}</b><span>${t}</span></div></div>`).join("")}</div>`;
  }
  function activity() {
    P.days = P.days || [];
    const k = dayKey();
    if (!P.days.includes(k)) {
      P.days.push(k);
      P.days = P.days.slice(-400);
      save();
      toast("🔥 " + dayStreak() + (dayStreak() === 1 ? " Lerntag" : " Lerntage in Folge"));
    }
  }
  function dayStreak() {
    const s = new Set(P.days || []);
    let n = 0,
      d = new Date();
    if (!s.has(dayKey(d))) d.setDate(d.getDate() - 1);
    while (s.has(dayKey(d))) {
      n++;
      d.setDate(d.getDate() - 1);
    }
    return n;
  }
  soundsOn.v = P.sound;
  const THEMESB = {
    petrol: ["#ecdfc2", "#6c9a93"],
    gruen: ["#eeeed2", "#769656"],
    braun: ["#f0d9b5", "#b58863"],
    blau: ["#dee3e6", "#8ca2ad"],
    lila: ["#e8e0f0", "#9a83b8"],
  };
  function applyUi() {
    document.documentElement.dataset.theme = P.ui || "dark";
  }
  applyUi();
  function applyBoard() {
    const L = P.lay || {};
    const t = P.boardTheme === "eigen" && L.sqL ? [L.sqL, L.sqD] : THEMESB[P.boardTheme] || THEMESB.petrol;
    document.documentElement.style.setProperty("--sqL", t[0]);
    document.documentElement.style.setProperty("--sqD", t[1]);
  }
  applyBoard();
  const ACCS = { gruen: "#3ea87a", blau: "#4a86e0", orange: "#e8833a", pink: "#d9548f", lila: "#8a63d2", gold: "#c9a227" };
  function shade(h, f) {
    const n = parseInt(h.slice(1), 16),
      c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  function applyLayout() {
    const L = P.lay || {},
      r = document.documentElement.style,
      a = L.acc || "#3ea87a";
    r.setProperty("--acc", a);
    r.setProperty("--accD", shade(a, 0.72));
    r.setProperty("--bs", (L.bs || 100) + "%");
    const b = document.body.classList;
    b.toggle("nocoord", L.coord === false);
    b.toggle("panleft", L.side === "left");
    b.toggle("slim", !!L.slim);
    b.toggle("noanim", L.anim === false);
  }
  applyLayout();
  function toast(t) {
    const e = $("#toast");
    e.textContent = t;
    e.style.display = "block";
    clearTimeout(toast.t);
    toast.t = setTimeout(() => (e.style.display = "none"), 2200);
  }

  /* ---------- Engine + Daten ---------- */
  const eng = new Engine();
  let engOk = false;
  eng.onStatus = () => refreshStatus();
  const engReady = eng.init().then(() => {
    engOk = true;
    refreshStatus();
  });
  let BOOK = null,
    LINES = null,
    PUZ = null;
  const bookP = fetch("data/book.json")
    .then((r) => r.json())
    .then((j) => (BOOK = j))
    .catch(() => (BOOK = { names: [], book: {} }));
  const linesP = fetch("data/lines.json")
    .then((r) => r.json())
    .then((j) => (LINES = j))
    .catch(() => (LINES = []));
  const puzP = fetch("data/puzzles.json")
    .then((r) => r.json())
    .then((j) => {
      PUZ = j.map((p, i) => ({ ...p, id: i, moves: p.moves.split(" ") }));
    })
    .catch(() => (PUZ = []));
  const key = (f) => f.split(" ").slice(0, 2).join(" ");
  const inBook = (f) => BOOK && key(f) in BOOK.book;
  function openingOf(fens) {
    if (!BOOK) return "";
    for (let i = fens.length - 1; i >= 0; i--) {
      const v = BOOK.book[key(fens[i])];
      if (v != null && v >= 0) return BOOK.names[v];
    }
    return "";
  }
  function refreshStatus() {
    const s = $("#engstat");
    if (s) s.textContent = engOk ? eng.statusText() : "Stockfish lädt …";
    const mx = $('.bot[data-i="' + (BOTS.length - 1) + '"] small');
    if (mx) mx.textContent = "max · " + maxDesc();
    const ei = $("#engInfo");
    if (ei) ei.textContent = engInfoText();
  }

  /* ---------- Icons ---------- */
  const IC = {
    home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
    play: '<circle cx="12" cy="7" r="3.2"/><path d="M8 21h8l-1.2-3.5c1.5-1 2.2-2.3 2.2-3.5H7c0 1.2.7 2.5 2.2 3.5z"/>',
    puzzles: '<path d="M10 3h4v3a2 2 0 104 0h3v5h-3a2 2 0 100 4h3v6h-6v-3a2 2 0 10-4 0v3H4v-6h3a2 2 0 100-4H4V6h6z"/>',
    learn: '<path d="M12 4L2 9l10 5 8-4v6h2V9zM6 13v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4l-6 3z"/>',
    openings: '<path d="M4 4h6a3 3 0 013 3v13a2.5 2.5 0 00-2.5-2.5H4zM20 4h-4a3 3 0 00-3 3v13a2.5 2.5 0 012.5-2.5H20z"/>',
    analysis: '<path d="M3 20h18v-2H3zM5 16l4-6 4 3 5-8 2 1.3-6.2 9.7-4-3L6.6 17z"/>',
    progress: '<path d="M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z"/>',
  };
  const ico = (k, c = "currentColor") => `<svg viewBox="0 0 24 24" fill="${c}">${IC[k]}</svg>`;
  const NAV = [
    ["home", "Start", "Start"],
    ["play", "Spielen", "Spielen"],
    ["puzzles", "Puzzles", "Puzzles"],
    ["learn", "Lernen", "Lernen"],
    ["openings", "Eröffnungen", "Eröffn."],
    ["analysis", "Analyse", "Analyse"],
    ["progress", "Fortschritt", "Statistik"],
  ];
  const CO = () => COACHES[P.coachId || "max"] || COACHES.max;
  const coachFace = (m = "n") => `<svg viewBox="0 0 40 40" width="52" height="52">${faceSVG(CO(), m)}</svg>`;

  /* ---------- Gemeinsames Brett ---------- */
  class Line {
    constructor(fen = START) {
      this.fens = [fen];
      this.recs = [];
      this.evals = [];
      this.view = 0;
    }
    push(m, extra = {}) {
      const c = new Chess(this.fens[this.fens.length - 1]);
      const mv = c.move(typeof m === "string" ? m : { from: m.from, to: m.to, promotion: m.promotion });
      this.recs.push({ move: mv, fenBefore: this.fens[this.fens.length - 1], fenAfter: c.fen(), ...extra });
      this.fens.push(c.fen());
      this.view = this.fens.length - 1;
      return mv;
    }
    pop(n = 1) {
      for (let i = 0; i < n && this.recs.length; i++) {
        this.recs.pop();
        this.fens.pop();
        this.evals.length = Math.min(this.evals.length, this.fens.length);
      }
      this.view = this.fens.length - 1;
    }
    get fen() {
      return this.fens[this.view];
    }
    get atEnd() {
      return this.view === this.fens.length - 1;
    }
    pgn(h = {}) {
      const c = new Chess(this.fens[0]);
      for (const [k, v] of Object.entries(h)) c.setHeader(k, v);
      for (const r of this.recs) c.move(r.move.san);
      return c.pgn();
    }
  }
  let board = null,
    line = null,
    cur = null; // cur: aktive Ansicht mit Hooks
  function stageHTML(panel, { top = "", bottom = "", evalbar = true } = {}) {
    return `<div class="stage"><div class="bcol"><div class="strip" id="stTop">${top}</div>
  <div class="bwrap" style="${evalbar ? "" : "grid-template-columns:minmax(0,1fr)"}">${evalbar ? '<div class="evb" id="evb"><i style="height:50%"></i><b>0.0</b></div>' : ""}<div id="bd"></div></div>
  <div class="strip" id="stBot">${bottom}</div>
  <div class="ctrl"><button id="nFirst" aria-label="Zum Anfang">⏮</button><button id="nPrev" aria-label="Zurück">◀</button><button id="nNext" aria-label="Vor">▶</button><button id="nLast" aria-label="Zum Ende">⏭</button><button id="nFlip" aria-label="Brett drehen">⟲</button></div>
  </div><div class="panel" id="side">${panel}</div></div>`;
  }
  function mountBoard(opt) {
    board = new Board($("#bd"), opt);
    $("#nFirst").onclick = () => nav(0);
    $("#nPrev").onclick = () => nav(line.view - 1);
    $("#nNext").onclick = () => nav(line.view + 1);
    $("#nLast").onclick = () => nav(line.fens.length - 1);
    $("#nFlip").onclick = () => {
      board.flip();
      drawEval();
    };
  }
  function typeBox() {
    return `<div class="pb" style="padding-top:0"><input id="san" placeholder="⌨ Zug tippen, z. B. Sf3 oder e4, Enter" autocomplete="off" style="width:100%"></div>`;
  }
  function bindType() {
    const el = $("#san");
    if (!el) return;
    el.onkeydown = (e) => {
      if (e.key !== "Enter") return;
      const t = el.value
        .trim()
        .replace(/^([SLTDK])/, (m) => ({ S: "N", L: "B", T: "R", D: "Q", K: "K" })[m])
        .replace(/=([SLTD])$/, (m, x) => "=" + { S: "N", L: "B", T: "R", D: "Q" }[x])
        .replace(/0-0-0/, "O-O-O")
        .replace(/0-0/, "O-O");
      if (!board || !line || !line.atEnd) {
        toast("Geh zuerst zur aktuellen Stellung.");
        return;
      }
      const c = board.chess();
      if (board.opt.canMove && !board.opt.canMove(c)) {
        toast("Du bist gerade nicht am Zug.");
        return;
      }
      let m = null;
      try {
        m = c.move(t, { strict: false });
      } catch {}
      if (!m) {
        try {
          m = c.move({ from: t.slice(0, 2), to: t.slice(2, 4), promotion: t[4] });
        } catch {}
      }
      if (!m) {
        el.classList.add("bad");
        setTimeout(() => el.classList.remove("bad"), 600);
        toast("Unbekannter oder illegaler Zug: " + el.value);
        return;
      }
      el.value = "";
      board.tryMove(m.from, m.to, false, m.promotion);
    };
  }
  function nav(i) {
    if (!line) return;
    line.view = Math.max(0, Math.min(line.fens.length - 1, i));
    showLine();
    cur && cur.onNav && cur.onNav();
  }
  document.addEventListener("keydown", (e) => {
    if (e.target.matches && e.target.matches("input,textarea,select")) return;
    if (!line || !$("#bd")) return;
    if (e.key === "ArrowLeft") nav(line.view - 1);
    if (e.key === "ArrowRight") nav(line.view + 1);
  });
  function showLine(animate = false) {
    if (!board || !line) return;
    const r = line.recs[line.view - 1];
    board.set(line.fen, { last: r ? r.move : null, animate });
    board.setBadge(r && r.cls && C.CLS[r.cls] ? { sq: r.move.to, ...C.CLS[r.cls] } : null);
    board.setArrows([]);
    drawEval();
    $$(".cap[data-c]").forEach((e) => (e.innerHTML = capHTML(line.fen, e.dataset.c)));
  }
  function setEval(i, l, turn) {
    if (!line || !l) return;
    const s = turn === "w" ? 1 : -1;
    line.evals[i] = { cp: s * l.cp, mate: l.mate != null ? s * l.mate : null };
    if (i === line.view) drawEval();
  }
  function drawEval() {
    const b = $("#evb");
    if (!b || !line) return;
    const e = line.evals[line.view];
    let pct = 50;
    if (e)
      pct = e.mate != null ? (e.mate > 0 ? 100 : e.mate < 0 ? 0 : new Chess(line.fen).turn() === "w" ? 0 : 100) : C.win(e.cp);
    const fl = board && board.orient === "b";
    b.style.transform = fl ? "scaleY(-1)" : "";
    b.querySelector("i").style.height = pct + "%";
    const t = b.querySelector("b");
    t.textContent = e ? C.evalTxt(e) : "";
    t.style.transform = fl ? "scaleY(-1)" : "";
    t.style.top = pct >= 50 ? "" : "4px";
    t.style.bottom = pct >= 50 ? "4px" : "";
    t.style.color = pct >= 50 ? "#333" : "#ddd";
  }
  function movesHTML(l = line) {
    let h = "";
    for (let i = 0; i < l.recs.length; i += 2) {
      const no = Math.floor(+l.fens[0].split(" ")[5] + i / 2);
      h += `<span class="n">${no}.</span>`;
      for (const j of [i, i + 1]) {
        const r = l.recs[j];
        if (!r) {
          h += "<span></span>";
          continue;
        }
        const K = r.cls && C.CLS[r.cls];
        h += `<span class="m${l.view === j + 1 ? " cur" : ""}" data-i="${j + 1}">${C.de(r.move.san)}${K ? `<em style="background:${K.c}" title="${K.t}">${K.s}</em>` : ""}</span>`;
      }
    }
    return h || '<span class="n" style="grid-column:1/-1">Noch keine Züge</span>';
  }
  function drawMoves() {
    const el = $("#mv");
    if (!el) return;
    el.innerHTML = movesHTML();
    el.onclick = (e) => {
      const m = e.target.closest(".m");
      if (m) nav(+m.dataset.i);
    };
    const cu = el.querySelector(".cur");
    if (cu && el.scrollHeight > el.clientHeight) {
      const t = cu.offsetTop;
      if (t < el.scrollTop || t > el.scrollTop + el.clientHeight - cu.offsetHeight) el.scrollTop = t - el.clientHeight / 2;
    }
  }
  function coach(h, p = "", k = null, extra = "", ev = null) {
    const el = $("#coach");
    if (!el) return;
    const K = k && C.CLS[k];
    const co = CO(),
      said = (ev || k) && say(P.coachId || "max", ev || k);
    if (P.voice) speak(said || h + (p ? ". " + p.split(/(?<=[.!?])\s/)[0] : ""), P.coachId || "max");
    el.innerHTML = `<div class="coach"><div class="face" style="box-shadow:0 0 0 3px ${co.ring}" title="${esc(co.name)}">${coachFace(moodOf(ev || k))}</div><div class="bubble">${said ? `<div class="say"><b>${esc(co.name)}:</b> ${esc(said)}</div>` : `<div class="say nm">${esc(co.name)}</div>`}<h3>${K ? `<span class="tag" style="background:${K.c}">${K.s} ${K.t}</span>` : ""}${esc(h)}</h3>${p ? `<p>${esc(p)}</p>` : ""}${extra}</div></div>`;
    // auf kleinen Bildschirmen liegt die Sprechblase oft unter dem Brett: dann kurz oben einblenden
    const rc = el.getBoundingClientRect();
    if (rc.top > innerHeight - 60 || rc.bottom < 0) toast((K ? K.s + " " + K.t + " · " : "") + h);
  }
  function recCoach(r, prefix = "") {
    if (!r) return;
    const no = Math.floor(+r.fenBefore.split(" ")[5]),
      head = `${no}${r.move.color === "w" ? "." : "…"} ${C.de(r.move.san)}`;
    if (!r.cls) {
      coach(head, prefix || "Noch nicht bewertet.");
      return;
    }
    const pov = r.move.color === "w" ? "Weiß" : "Schwarz";
    const bar = `<div class="note" style="margin-top:6px">Gewinnchance ${pov}: ${Math.round(r.wb)} % → ${Math.round(r.wa)} %</div>`;
    const opp = route === "analysis" && AN.me && r.move.color !== AN.me;
    coach(
      head,
      r.text,
      r.cls,
      bar + (r.tip && !opp ? `<p class="tip">💡 ${esc(r.tip)}</p>` : "") + (prefix ? `<p class="tip">${esc(prefix)}</p>` : ""),
      opp ? (["mistake", "blunder", "miss"].includes(r.cls) ? "oppBad" : "none") : null,
    );
  }

  /* ---------- Bewertung eines Zuges ---------- */
  async function evalMove(r, prevCls, elo, pre) {
    const a0 = pre || (await eng.go(r.fenBefore, { depth: 14, multipv: 2 }));
    const after = new Chess(r.fenAfter);
    const t = terminal(after);
    const a1 = t ? { lines: [t] } : await eng.go(r.fenAfter, { depth: 14 });
    if (!a0.lines[0] || !a1.lines[0]) return;
    r.bl = a0.lines;
    r.al = a1.lines[0];
    r.bestUci = a0.lines[0].pv[0];
    const ply = (+r.fenBefore.split(" ")[5] - 1) * 2 + (r.move.color === "b" ? 1 : 0);
    const c = C.classify(r, prevCls, ply < 30 && inBook(r.fenAfter));
    r.cls = c.k;
    r.wb = c.wb;
    r.wa = c.wa;
    r.text = C.explain(r, c, c.k === "book" ? openingOf([r.fenAfter]) : "");
    r.tip = C.tipFor(elo, c.k);
    return a1;
  }
  function terminal(c) {
    if (c.isCheckmate()) return { cp: -10000, mate: 0, pv: [] };
    if (c.isGameOver()) return { cp: 0, pv: [] };
    return null;
  }

  /* ---------- Gegner ---------- */
  const BOTS = [
    { n: "Bauer Ben", e: 400, p: "p", d: "Kennt die Regeln" },
    { n: "Springer Sina", e: 700, p: "n", d: "Lässt oft etwas hängen" },
    { n: "Läufer Leo", e: 1000, p: "b", d: "Hobbyspieler" },
    { n: "Turm Tara", e: 1300, p: "r", d: "Solider Vereinsspieler" },
    { n: "Dame Dora", e: 1600, p: "q", d: "Starker Vereinsspieler" },
    { n: "König Kai", e: 2000, p: "k", d: "Experte" },
    { n: "Meisterin Mila", e: 2400, p: "q", d: "Internationale Meisterin" },
    {
      n: "Stockfish",
      e: 3200,
      p: "k",
      get d() {
        return maxDesc();
      },
    },
  ];
  // Stärkster Gegner: beste verfügbare Engine, feste Denkzeit pro Zug, kein Zufall
  const BOT_TIMES = [1000, 3000, 10000];
  const botTime = () => (BOT_TIMES.includes(P.botTime) ? P.botTime : 3000);
  const kerne = (n) => n + (n === 1 ? " Kern" : " Kerne");
  const maxDesc = () => `${eng.isFull ? "volles Netz" : "lite"} · ${kerne(eng.threads)} · ${botTime() / 1000} s`;
  function engInfoText() {
    const i = eng.info();
    const cfg = `${kerne(i.threads)}, ${i.hash} MB Hash, ${botTime() / 1000} s pro Zug, keine Stärkebegrenzung`;
    if (i.full) return `Stockfish 19 mit vollem Netz: ${cfg}.`;
    let t = `Stockfish 19 lite (kleines Netz): ${cfg}.`;
    if (i.state === "loading") t += ` Das volle Netz lädt im Hintergrund: ${Math.round(i.prog * 100)} %.`;
    else if (i.state === "failed") t += ` Das volle Netz konnte nicht geladen werden (${i.err || "Fehler"}).`;
    else if (i.note === "crash")
      t += " Das volle Netz ist abgeschaltet, weil der Browser beim letzten Laden abgestürzt ist. Mit „Auto“ oder „Voll“ kannst du es noch einmal versuchen.";
    else if (i.mode === "lite") t += " Das volle Netz ist abgeschaltet.";
    else if (i.blocker)
      t += !i.iso
        ? ` Das volle Netz (99 MB, einmaliger Download) geht hier nicht: ${i.blocker}.`
        : ` Auto lädt das volle Netz hier nicht (${i.blocker}). Mit „Voll“ kannst du es trotzdem laden (99 MB).`;
    return t;
  }
  function engSetupHTML() {
    const m = eng.mode;
    return `<div class="sec">Engine</div><div class="seg engseg" id="engMode">${[
      ["auto", "Auto"],
      ["full", "Voll"],
      ["lite", "Lite"],
    ]
      .map(([v, t]) => `<button data-m="${v}" aria-pressed="${m === v}">${t}</button>`)
      .join("")}</div>
   <div class="englab">Denkzeit des stärksten Gegners (Stockfish)</div><div class="seg engseg" id="botTime">${BOT_TIMES.map((v) => `<button data-t="${v}" aria-pressed="${botTime() === v}">${v / 1000} s</button>`).join("")}</div>
   <p class="note engnote" id="engInfo">${esc(engInfoText())}</p>`;
  }
  function bindEngSetup() {
    $$("#engMode button").forEach(
      (b) =>
        (b.onclick = () => {
          eng.setMode(b.dataset.m);
          $$("#engMode button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          refreshStatus();
        }),
    );
    $$("#botTime button").forEach(
      (b) =>
        (b.onclick = () => {
          P.botTime = +b.dataset.t;
          save();
          $$("#botTime button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          refreshStatus();
        }),
    );
  }
  // Endspiel-Datenbank (Syzygy, bis 7 Steine, öffentlicher Dienst von Lichess): dort ist der beste Zug bewiesen, nicht berechnet.
  // Ohne Netz, bei Fehlern oder nach 2,5 s gibt es null, dann rechnet Stockfish wie sonst.
  const TB_URL = "https://tablebase.lichess.ovh/standard?fen=",
    tbCache = new Map();
  let tbOffUntil = 0;
  async function tbProbe(fen) {
    const pieces = fen.split(" ")[0].replace(/[^a-z]/gi, "").length;
    if (pieces > 7 || Date.now() < tbOffUntil || !navigator.onLine) return null;
    if (tbCache.has(fen)) return tbCache.get(fen);
    const ac = new AbortController(),
      to = setTimeout(() => ac.abort(), 2500);
    try {
      const r = await fetch(TB_URL + encodeURIComponent(fen.replace(/ /g, "_")), { signal: ac.signal, credentials: "omit" });
      if (!r.ok) {
        if (r.status === 429) tbOffUntil = Date.now() + 60000;
        return null;
      }
      const j = await r.json();
      if (!j || !Array.isArray(j.moves) || !j.moves.length || !j.category || /unknown|maybe/.test(j.category)) return null;
      const res = { cat: j.category, dtz: j.dtz ?? null, dtm: j.dtm ?? null, best: j.moves[0].uci, moves: j.moves };
      tbCache.set(fen, res);
      return res;
    } catch {
      tbOffUntil = Date.now() + 30000; // kein Netz oder gesperrt: eine Weile nicht mehr fragen
      return null;
    } finally {
      clearTimeout(to);
    }
  }
  async function tbBest(fen) {
    const t = await tbProbe(fen);
    if (!t) return null;
    const c = new Chess(fen),
      m = t.best && t.best.length >= 4 ? c.move({ from: t.best.slice(0, 2), to: t.best.slice(2, 4), promotion: t.best[4] }) : null;
    return m ? t : null;
  }
  async function botMove(fen, elo) {
    const c = new Chess(fen),
      t0 = performance.now();
    let u;
    botMove.last = null;
    if (elo >= 3200 && (await tbBest(fen).then((t) => (u = t && t.best)))) {
      // Zug aus der Endspiel-Datenbank: perfekt. Kurze Pause, damit es nicht wie ein Sofortzug wirkt.
      const wait = 400 - (performance.now() - t0);
      if (wait > 0) await sleep(wait);
      return u;
    }
    if (elo >= 3200) {
      let mt = botTime();
      if (G && G.clock) {
        const me = c.turn();
        mt = Math.max(300, Math.min(mt, G.clock[me] / 30 + G.clock.inc * 0.8));
      }
      // Immer der beste Zug der stärksten verfügbaren Engine. Das Suchergebnis wird für die Auswertung gemerkt.
      const a = await eng.go(fen, { movetime: Math.round(mt) }),
        l = a.lines[0];
      u = a.best;
      if (u && l && l.pv[0] === u) {
        botEvals.put(fen, l);
        botMove.last = { fen, depth: l.depth, cp: l.cp, mate: l.mate ?? null, best: u, pv: l.pv.slice(0, 10), full: !!a.full };
      }
    } else if (elo >= 1320) u = (await eng.go(fen, { movetime: elo >= 2200 ? 1200 : 700, elo })).best;
    else {
      const depth = Math.max(1, Math.round((elo - 250) / 130)),
        a = await eng.go(fen, { depth, multipv: 5 });
      const L = a.lines.filter((l) => l.pv[0]),
        bl = (1320 - elo) / 2600;
      if (Math.random() < bl * 0.35 || !L.length) {
        const ms = c.moves({ verbose: true });
        u = C.uciOf(ms[Math.floor(Math.random() * ms.length)]);
      } else {
        const T = 30 + (1320 - elo) * 0.28,
          mx = Math.max(...L.map((l) => l.cp)),
          w = L.map((l) => Math.exp((l.cp - mx) / T)),
          s = w.reduce((a, b) => a + b, 0);
        let r = Math.random() * s,
          j = 0;
        while (r > w[j] && j < w.length - 1) {
          r -= w[j];
          j++;
        }
        u = L[j].pv[0];
      }
    }
    const wait = 500 - (performance.now() - t0);
    if (wait > 0) await sleep(wait);
    return u;
  }
  const strip = (name, sub, p = "k", col = "#6c9a93", side = "") =>
    `<div class="av" style="background:${col}">${pieceSvg("b", p)}</div><div>${esc(name)} <small>${esc(sub)}</small></div><span class="think" data-th="${side}">denkt nach<i>.</i><i>.</i><i>.</i></span>${side ? `<span class="cap" data-c="${side}"></span>` : ""}`;
  function capHTML(fen, col) {
    const cnt = { p: 8, n: 2, b: 2, r: 2, q: 1 },
      have = { w: { p: 0, n: 0, b: 0, r: 0, q: 0 }, b: { p: 0, n: 0, b: 0, r: 0, q: 0 } };
    const c = new Chess(fen);
    for (const r of c.board()) for (const p of r) if (p && p.type !== "k") have[p.color][p.type]++;
    const opp = col === "w" ? "b" : "w";
    let h = "";
    for (const t of ["q", "r", "b", "n", "p"]) {
      const k = Math.max(0, cnt[t] - have[opp][t]);
      if (!k) continue;
      h += '<span class="cg">';
      for (let i = 0; i < k; i++) h += `<svg viewBox="0 0 40 40"><use href="#${opp}${t}"/></svg>`;
      h += "</span>";
    }
    const d = C.matDiff(c, col);
    return h + (d > 0 ? ` <b style="letter-spacing:0;margin-left:4px">+${d}</b>` : "");
  }

  /* ================= Ansichten ================= */
  const VIEWS = {};
  const REVD = { schnell: 12, normal: 15, gruendlich: 18 };
  let route = "home";
  function go(r, arg) {
    // Offene Dialoge gehören zur alten Ansicht: bei jedem Ansichtswechsel (Navigation, Zurück-Taste) schließen
    for (const m of $$(".modal")) {
      m.remove();
      m.onGone && m.onGone();
    }
    // Wer noch nicht eingestuft oder eingeschätzt ist, kommt auch per direktem Link (#play usw.) nur in die Begrüßung,
    // während der Einstufung nur auf die erlaubten Ansichten (Auswertung nur für eine geladene Partie, nicht die freie Eingabe)
    if (!P.onboarded && !P.gate) r = "home";
    if (
      !P.onboarded &&
      P.gate &&
      (!["place", "play", "analysis"].includes(r) ||
        (r === "play" && !(G && G.place)) ||
        (r === "analysis" && !(arg && arg.pgn) && (AN.state === "input" || !AN.line)))
    )
      r = "place";
    document.body.classList.toggle("gated", !P.onboarded && !!P.gate);
    route = r;
    try {
      if (location.hash !== "#" + r) history.replaceState(null, "", "#" + r);
    } catch {}
    $$("#nav button[data-r]").forEach((b) => b.setAttribute("aria-current", b.dataset.r === r ? "page" : "false"));
    if (cur && cur.leave) cur.leave();
    cur = null;
    board = null;
    line = null;
    window.scrollTo(0, 0);
    VIEWS[r](arg);
    // Auf der Startseite (und in der Einführung) steht, wer angemeldet ist; am Handy ist das der Weg zum Abmelden
    if (ACC && r === "home" && !$("#main .accline"))
      $("#main").insertAdjacentHTML(
        "beforeend",
        `<p class="note accline" style="margin:18px 2px 8px">Angemeldet als <b>${esc(ACC.user.name)}</b> · <button class="lnk" data-accout style="background:none;border:0;padding:0;min-height:0;color:var(--acc);font:inherit;font-weight:600;cursor:pointer;text-decoration:underline">Abmelden oder Konto wechseln</button></p>`,
      );
  }
  const NAVIC = { home: "home", play: "pawn", puzzles: "puzzle", learn: "cap", openings: "book", analysis: "trend", progress: "chart" };
  function buildNav() {
    $("#nav").insertAdjacentHTML(
      "beforeend",
      NAV.map(
        ([k, t, s]) =>
          `<button data-r="${k}" aria-current="false" aria-label="${t}" title="${t}">${NAVIC[k] ? `<svg class="ic" aria-hidden="true"><use href="#i-${NAVIC[k]}"/></svg>` : ico(k)}<span class="lg">${t}</span><span class="sm" style="display:none">${s}</span></button>`,
      ).join("") +
        `<div class="foot">${isStandalone() ? "" : '<button id="inst2" title="Als App installieren" style="min-height:36px;padding:6px 0;font-size:14px;color:#fff">📲 Als App installieren</button>'}<button id="toLay" title="Layout anpassen" style="min-height:36px;padding:6px 0;font-size:14px">🎨 Layout anpassen</button>${ACC ? `<button id="accOut" title="Abmelden (${esc(ACC.user.name)})" style="min-height:36px;padding:6px 0;font-size:14px"><svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>${esc(ACC.user.name)} · Abmelden</button>` : ""}<label><input type="checkbox" id="snd" ${P.sound ? "checked" : ""}> Töne</label><div id="engstat" style="margin-top:6px">Stockfish lädt …</div><div style="margin-top:6px">Figuren: Cburnett (CC BY-SA 3.0)</div></div>`,
    );
    $$("#nav button[data-r]").forEach((b) => (b.onclick = () => go(b.dataset.r)));
    $("#toLay").onclick = () => go("layout");
    if ($("#accOut")) $("#accOut").onclick = () => accLogout();
    if ($("#inst2")) $("#inst2").onclick = () => doInstall();
    if (!isStandalone() && matchMedia("(max-width:820px)").matches && !store.get("instHide", false)) {
      const f = document.createElement("div");
      f.className = "instfab";
      f.innerHTML = '<button id="inst3">📲 App installieren</button><button id="instx" aria-label="Ausblenden">✕</button>';
      document.body.appendChild(f);
      $("#inst3").onclick = () => doInstall();
      $("#instx").onclick = () => {
        store.set("instHide", true);
        f.remove();
      };
    }
    $("#snd").onchange = (e) => {
      P.sound = soundsOn.v = e.target.checked;
      save();
    };
  }

  /* ---------- Start ---------- */
  function onbWelcome() {
    $("#main").innerHTML =
      `<div class="hero"><div style="width:100%"><h1>Willkommen beim Schachlehrer!</h1><p>Bevor es losgeht, finden wir heraus, wie stark du wirklich bist: Du spielst <b>8 Einstufungspartien</b> gegen Gegner mit geheimer Stärke. Danach kennt die App deine Elo und deine Schwächen und richtet Gegner, Puzzles, Lektionen und Eröffnungen genau darauf aus.</p>
   <p class="note">Keine Tipps, kein Zurücknehmen, kein Bewertungsbalken. Du kannst jederzeit Pause machen; der Stand bleibt gespeichert.</p>
   <div class="row" style="max-width:620px;flex-wrap:wrap"><button class="pri" id="onbPlace" style="min-width:260px">🎯 Einstufung starten (8 Partien)</button><button id="onbSkip">Überspringen: Ich schätze mich selbst ein</button>${instBtn()}</div></div>
   <div class="mini" style="width:150px"><svg viewBox="0 0 40 40" width="150" height="150"><use href="#wn"/></svg></div></div>`;
    bindInst();
    $("#onbPlace").onclick = () =>
      onbCoach(() => {
        P.gate = true;
        save();
        plBegin(8, "0");
      });
    $("#onbSkip").onclick = () =>
      onbElo(() =>
        onbCoach(() => {
          P.onboarded = true;
          save();
          go("home");
        }),
      );
  }
  function onbElo(next) {
    $("#main").innerHTML =
      `<div class="hero"><div><h1>Wie gut spielst du ungefähr?</h1><p>Danach richtet die App Gegner, Puzzles und Tipps aus. Die Einstufung kannst du später jederzeit auf der Startseite nachholen.</p>
   <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">${[
     [400, "Ich lerne gerade die Regeln"],
     [800, "Ich spiele ab und zu"],
     [1200, "Ich spiele regelmäßig"],
     [1600, "Vereinsspieler"],
     [2000, "Sehr stark"],
   ]
     .map(
       ([e, t]) =>
         `<button class="card" style="color:var(--ink)" data-elo="${e}"><h3>${e < 2000 ? "ca. " + e : "2000+"}</h3><p>${t}</p></button>`,
     )
     .join("")}</div></div></div>`;
    $$("[data-elo]").forEach(
      (b) =>
        (b.onclick = () => {
          const e = +b.dataset.elo;
          P.myElo = e;
          P.pzRating = Math.max(600, e);
          setup.bot = Math.max(
            0,
            BOTS.findIndex((x) => x.e > e),
          );
          store.set("bot", setup.bot);
          save();
          next();
        }),
    );
  }
  function onbCoach(next) {
    if (P.coachId) return next();
    $("#main").innerHTML =
      `<div class="hero"><div style="width:100%"><h1>Wähle deinen Coach</h1><p>Dein Coach begleitet deine Partien, Puzzles und Auswertungen. Du kannst ihn jederzeit wechseln.</p>${coachPick()}<button class="pri" id="onbGo" style="margin-top:14px;min-width:220px">Weiter ▶</button></div></div>`;
    bindCoachPick();
    $("#onbGo").onclick = () => {
      P.coachId = P.coachId || "max";
      save();
      next();
    };
  }
  function gateSkip() {
    P.gate = false;
    if (P.place && !P.place.games.length) P.place = null;
    save();
    document.body.classList.remove("gated");
    onbElo(() => {
      P.onboarded = true;
      save();
      go("home");
    });
  }
  VIEWS.layout = () => {
    const L = (P.lay = P.lay || {});
    const sw = (id, on, t) =>
      `<label class="switch" style="margin-top:8px"><input type="checkbox" id="${id}" ${on ? "checked" : ""}> ${t}</label>`;
    $("#main").innerHTML =
      `<h1 class="page">Layout anpassen</h1><p class="sub">Alles wirkt sofort und wird in diesem Browser gespeichert.</p>
  <div class="stage"><div class="bcol"><div id="lpv"></div><p class="note" style="text-align:center">Vorschau</p></div><div class="panel"><div class="pb">
   <div class="sec" style="margin-top:0">Oberfläche</div><div class="seg" id="lui">${[
     ["dark", "Dunkel"],
     ["light", "Hell"],
   ]
     .map(([v, t]) => `<button data-v="${v}" aria-pressed="${(P.ui || "dark") === v}">${t}</button>`)
     .join("")}</div>
   <div class="sec">Akzentfarbe</div><div class="row" id="lacc" style="flex-wrap:wrap;gap:8px">${Object.entries(ACCS)
     .map(
       ([k, c]) =>
         `<button data-c="${c}" aria-label="${k}" style="width:40px;height:40px;min-height:0;border-radius:50%;background:${c};border:3px solid ${(L.acc || "#3ea87a") === c ? "#fff" : "transparent"}"></button>`,
     )
     .join(
       "",
     )}<label style="display:flex;align-items:center;gap:6px">Eigene <input type="color" id="laccc" value="${L.acc || "#3ea87a"}"></label></div>
   <div class="sec">Brettfarben</div><div class="row" id="lbt" style="flex-wrap:wrap;gap:8px">${Object.entries(THEMESB)
     .map(
       ([k, [a, b]]) =>
         `<button data-b="${k}" aria-label="${k}" style="width:52px;height:52px;min-height:0;padding:0;border:3px solid ${P.boardTheme === k ? "var(--acc)" : "transparent"};background:conic-gradient(${b} 0 25%,${a} 0 50%,${b} 0 75%,${a} 0)"></button>`,
     )
     .join("")}</div>
   <div class="row" style="gap:12px;margin-top:8px"><label style="display:flex;align-items:center;gap:6px">Hell <input type="color" id="lsqL" value="${L.sqL || "#ecdfc2"}"></label><label style="display:flex;align-items:center;gap:6px">Dunkel <input type="color" id="lsqD" value="${L.sqD || "#6c9a93"}"></label></div>
   <div class="sec">Brettgröße</div><input type="range" id="lbs" min="60" max="100" step="5" value="${L.bs || 100}" style="width:100%">
   <div class="sec">Anordnung (Computer)</div><div class="seg" id="lside">${[
     ["right", "Brett links, Panel rechts"],
     ["left", "Panel links, Brett rechts"],
   ]
     .map(([v, t]) => `<button data-v="${v}" aria-pressed="${(L.side || "right") === v}">${t}</button>`)
     .join("")}</div>
   ${sw("lslim", L.slim, "Schmale Seitenleiste (nur Symbole)")}
   ${sw("lco", L.coord !== false, "Koordinaten am Brett")}
   ${sw("lan", L.anim !== false, "Figuren gleiten (Animation)")}
   ${sw("lpre", P.premove !== false, "Vorauszüge erlauben (Premoves)")}
   <button id="lres" style="width:100%;margin-top:16px">Auf Standard zurücksetzen</button>
  </div></div></div>`;
    const pv = new Board($("#lpv"), {});
    pv.set("r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 1 5", { last: { from: "d2", to: "d3" } });
    pv.setArrows([{ from: "f3", to: "g5", c: "#4a86e0" }]);
    const up = () => {
      save();
      applyLayout();
      applyBoard();
      applyUi();
    };
    $$("#lui button").forEach(
      (b) =>
        (b.onclick = () => {
          P.ui = b.dataset.v;
          up();
          VIEWS.layout();
        }),
    );
    $$("#lacc [data-c]").forEach(
      (b) =>
        (b.onclick = () => {
          L.acc = b.dataset.c;
          up();
          VIEWS.layout();
        }),
    );
    $("#laccc").oninput = (e) => {
      L.acc = e.target.value;
      up();
    };
    $$("#lbt [data-b]").forEach(
      (b) =>
        (b.onclick = () => {
          P.boardTheme = b.dataset.b;
          up();
          VIEWS.layout();
        }),
    );
    const cust = () => {
      L.sqL = $("#lsqL").value;
      L.sqD = $("#lsqD").value;
      P.boardTheme = "eigen";
      up();
    };
    $("#lsqL").oninput = cust;
    $("#lsqD").oninput = cust;
    $("#lbs").oninput = (e) => {
      L.bs = +e.target.value;
      up();
    };
    $$("#lside button").forEach(
      (b) =>
        (b.onclick = () => {
          L.side = b.dataset.v;
          up();
          VIEWS.layout();
        }),
    );
    $("#lslim").onchange = (e) => {
      L.slim = e.target.checked;
      up();
    };
    $("#lco").onchange = (e) => {
      L.coord = e.target.checked;
      up();
    };
    $("#lan").onchange = (e) => {
      L.anim = e.target.checked;
      up();
    };
    $("#lpre").onchange = (e) => {
      P.premove = e.target.checked;
      save();
    };
    $("#lres").onclick = () => {
      P.lay = {};
      P.boardTheme = "petrol";
      P.ui = "dark";
      P.premove = true;
      up();
      VIEWS.layout();
    };
  };
  /* App installieren: auf der eigenen Seite der Browser-Dialog, im eingebetteten Artifact ein Link zur installierbaren Seite */
  const APP_URL = "https://romeodevs.github.io/ChessTeacher/";
  let instEv = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    instEv = e;
    if (route === "home" && P.onboarded) VIEWS.home();
  });
  const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  function instBtn() {
    return isStandalone() ? "" : `<button id="inst" style="background:#2b3237;color:#fff">📲 Als App installieren</button>`;
  }
  function bindInst() {
    const b = $("#inst");
    if (b) b.onclick = () => doInstall();
  }
  async function doInstall() {
    {
      if (instEv) {
        instEv.prompt();
        const r = await instEv.userChoice;
        instEv = null;
        if (r.outcome === "accepted") toast("App wird installiert ✓");
        return;
      }
      const embedded = window.top !== window || !location.hostname.endsWith("github.io");
      if (embedded) {
        window.open(APP_URL, "_blank", "noopener");
        toast("Öffne die Seite und installiere sie dort über den Knopf oder das Browsermenü.");
        return;
      }
      if (/iPhone|iPad|iPod/.test(navigator.userAgent)) toast("iPhone/iPad: Teilen-Symbol antippen → „Zum Home-Bildschirm“");
      else toast("Im Browsermenü „App installieren“ wählen (Chrome/Edge: Symbol rechts in der Adressleiste)");
    }
  }
  window.addEventListener("appinstalled", () => {
    toast("Installiert ✓ Du findest Schachlehrer jetzt bei deinen Apps.");
    document.querySelector(".instfab")?.remove();
  });
  VIEWS.home = () => {
    const next = LESSONS.find((l) => !P.lessons[l.id]) || LESSONS[0];
    const op = allOps().find((o) => opDue(o.id)) || OPENINGS.find((o) => !P.openings[o.id]) || OPENINGS[0];
    const g = P.games[0];
    if (!P.onboarded) {
      if (P.gate && P.place) return go("place");
      return onbWelcome();
    }
    // Startseite als Arbeitsplatz: oben steht, was als Nächstes dran ist
    const dueOp = allOps().find((o) => opDue(o.id));
    const run = G && !G.over ? G : null;
    const dgs = P.dg && P.dg.d === dayKey() ? P.dg : { g: 0, p: 0, l: 0 };
    const dailyDone = P.daily === new Date().toDateString();
    const top = run ? "g" : dueOp ? "o" : !dailyDone ? "d" : "g";
    const ic = (n, c = "") => `<svg class="ic${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
    const nx = (attr, icon, title, sub, meta = "", on = false) =>
      `<button class="hrow${on ? " on" : ""}" ${attr}><span class="hrow-i">${ic(icon)}</span><span><b>${title}</b><small>${sub}</small></span>${meta ? `<span class="pill${on ? " ok" : ""}">${meta}</span>` : "<span></span>"}${ic("chev-r", " hrow-a")}</button>`;
    const tip = run
      ? "Deine Partie läuft noch. Spiel sie zu Ende, dann schauen wir sie zusammen an."
      : dueOp
        ? `${dueOp.name} ist zur Wiederholung fällig. Spiel die Züge einmal aus dem Gedächtnis.`
        : dgs.g >= 1 && dgs.p >= 5 && dgs.l >= 1
          ? "Tagesziele geschafft. Wenn du noch Kraft hast: eine lange Partie und danach die Auswertung."
          : !dailyDone
            ? "Fang mit dem Puzzle des Tages an. Das dauert zwei Minuten und wärmt auf."
            : dgs.g < 1
              ? "Heute fehlt noch eine Partie. Danach zeige ich dir, wo sie gekippt ist."
              : dgs.p < 5
                ? `Noch ${5 - dgs.p} Puzzles bis zum Tagesziel.`
                : "Heute fehlt noch eine Lektion oder ein Eröffnungsschritt.";
    $("#main").innerHTML = `
  <div class="hm-top"><div><h1>Heute</h1><div class="hm-date">${new Date().toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}</div></div>${xpHTML()}${instBtn()}</div>
  <div class="hm">
   <div class="hm-main"><div class="sec">Als Nächstes</div>
    <div class="hlist">
     ${run ? nx('data-go="play"', "pawn", "Partie fortsetzen", run.place ? "Einstufungspartie, Zug " + (Math.floor(run.line.recs.length / 2) + 1) : "Gegen " + esc(run.bot.n) + ", Zug " + (Math.floor(run.line.recs.length / 2) + 1), "läuft", true) : nx('data-go="play"', "pawn", "Partie spielen", g ? "Neuer Gegner oder Revanche, danach auswerten" : "Wähle einen Gegner, der zu dir passt. Danach wertest du die Partie aus.", dgs.g >= 1 ? "" : "Tagesziel", top === "g")}
     ${dueOp ? nx(`data-op="${op.id}"`, "repeat", "Wiederholung: " + esc(op.name), "Aus dem Gedächtnis spielen, bevor die Züge verblassen", "fällig", top === "o") : nx(`data-op="${op.id}"`, "book", esc(op.name), esc(op.idea), "Eröffnung für " + (op.side === "w" ? "Weiß" : "Schwarz"))}
     ${nx('data-daily="1"', dailyDone ? "check" : "puzzle", "Puzzle des Tages", dailyDone ? "Heute gelöst. Morgen gibt es ein neues." : "Eine Aufgabe auf deinem Niveau", dailyDone ? "gelöst" : "", top === "d")}
     ${nx(`data-lesson="${next.id}"`, "cap", esc(next.title), "Nächste Lektion", esc(next.group))}
     ${g ? nx('data-game="0"', "trend", `${esc(g.res)} gegen ${esc(g.bot)}`, "Letzte Partie auswerten: Wo kippte sie?") : ""}
     ${nx('data-go="puzzles"', "bolt", "Puzzle-Training", `${PUZ ? PUZ.length : "Viele"} Aufgaben, sortiert nach deiner Puzzle-Wertung`, "Wertung " + P.pzRating)}
     ${nx('data-go="place"', "target", P.place && P.place.done ? "Deine Schwächen und Trainingsplan" : P.place ? "Einstufung fortsetzen" : "Einstufung: Finde deine Elo", "Partien gegen verdeckte Gegner, danach Elo-Schätzung und Schwächenprofil", P.place && P.place.done ? P.place.est + " Elo" : P.place ? P.place.games.length + "/" + P.place.n : "")}
    </div></div>
   <div class="hm-side">
    <div class="hm-coach"><span class="cf" style="box-shadow:0 0 0 2px ${CO().ring}"><svg viewBox="0 0 40 40" style="width:${CO().art ? 100 : 82}%;height:${CO().art ? 100 : 82}%">${faceSVG(CO(), "joy")}</svg></span><div><div class="say nm">${esc(CO().name)}</div><p class="hm-hello">${esc(say(P.coachId || "max", "hello"))}</p><p>${esc(tip)}</p></div></div>
    <div class="hm-goals">${dgHTML()}</div>
   </div>
  </div>
  <div class="sec">Dein Stand</div>
  <div class="stats">
   <div class="stat"><b>${ic("flame")} ${dayStreak()}</b><span>${dayStreak() === 1 ? "Lerntag" : "Lerntage in Folge"}</span></div>
   <div class="stat"><b>${P.pzRating}</b><span>Puzzle-Wertung</span></div>
   <div class="stat"><b>${P.pzSolved}</b><span>Puzzles gelöst</span></div>
   <div class="stat"><b>${perf() ? perf().elo : P.games.length}</b><span>${perf() ? "Leistungs-Elo aus deinen Partien" : "Partien gespielt"}</span></div>
   <div class="stat"><b>${Object.keys(P.lessons).length}/${LESSONS.length}</b><span>Lektionen</span></div>
   <div class="stat"><b>${Object.keys(P.openings).length}/${OPENINGS.length + TRAPS.length}</b><span>Eröffnungen geübt</span></div></div>
  ${planHTML()}
  <p class="note" style="margin-top:22px">Dein Coach rechnet mit Stockfish 19 direkt in deinem Browser. Dein Fortschritt wird nur in diesem Browser gespeichert.</p>`;
    $$("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
    $$("[data-daily]").forEach((b) => (b.onclick = () => go("puzzles", { daily: true })));
    bindInst();
    $$("[data-plan]").forEach(
      (b) =>
        (b.onclick = () => {
          const [r, a] = b.dataset.plan.split(":");
          a ? go(r, a) : go(r);
        }),
    );
    $$("[data-lesson]").forEach((b) => (b.onclick = () => go("learn", b.dataset.lesson)));
    $$("[data-op]").forEach((b) => (b.onclick = () => go("openings", b.dataset.op)));
    $$("[data-game]").forEach((b) => (b.onclick = () => go("analysis", { pgn: P.games[+b.dataset.game].pgn })));
  };

  /* Trainingsplan nach Spielstärke (aus der Lehrer-Wissensbasis: unter 1500 etwa die Hälfte Taktik) */
  function opPlanItem() {
    const R = REPERTOIRE.find((r) => P.myElo < r.max) || REPERTOIRE[REPERTOIRE.length - 1];
    // Wiederholung mit wachsendem Abstand: gemeisterte Eröffnungen nach 3 Tagen wieder üben
    for (const [id, t] of Object.entries(P.oprev || {})) {
      const s = (P.opc || {})[id] || {};
      const o = OPENINGS.find((x) => x.id === id);
      if (o && ((crs(id) && opDue(id)) || (stepsOf(id).every(([k]) => s[k]) && Date.now() - t > 3 * 864e5)))
        return ["openings:" + id, `🔁 Wiederholung fällig: ${o.name} aus dem Gedächtnis spielen`];
    }
    for (const [id] of [R.w, R.e4, R.d4]) {
      const s = (P.opc || {})[id] || {};
      const nx = stepsOf(id).find(([k]) => !s[k]);
      const o = OPENINGS.find((x) => x.id === id);
      if (nx && o) return ["openings:" + id, `Eröffnung ${o.name}: nächster Lernschritt „${nx[1]}“`];
    }
    return ["openings", "Repertoire wiederholen und Abweichungen üben"];
  }
  // Erfahrungspunkte aus allem, was du gelernt hast
  function xpInfo() {
    const steps = Object.values(P.opc || {}).reduce((s, o) => s + Object.values(o).filter(Boolean).length, 0);
    const xp =
      P.pzSolved * 10 +
      P.games.length * 25 +
      Object.keys(P.lessons).length * 60 +
      steps * 20 +
      (P.days || []).length * 15 +
      (P.sprintBest || 0) * 5 +
      (P.rushBest || 0) * 5;
    const T = [
      "Bauer",
      "Springer",
      "Läufer",
      "Turm",
      "Dame",
      "König",
      "Kandidatenmeister",
      "FIDE-Meister",
      "Internationaler Meister",
      "Großmeister",
    ];
    let lv = 0,
      need = 200,
      base = 0;
    while (xp >= base + need && lv < T.length - 1) {
      base += need;
      lv++;
      need = Math.round(need * 1.45);
    }
    return { xp, lv: lv + 1, title: T[lv], cur: xp - base, need };
  }
  function xpHTML() {
    const x = xpInfo();
    if (!Number.isFinite(P.lvSeen)) P.lvSeen = x.lv;
    else if (x.lv > P.lvSeen) {
      P.lvSeen = x.lv;
      save();
      setTimeout(() => toast(`Level ${x.lv} · ${x.title}. ${CO().name}: ${say(P.coachId || "max", "levelUp")}`), 700);
    }
    return `<div class="xp"><b>Level ${x.lv} · ${x.title}</b><div class="prog"><i style="width:${Math.min(100, (x.cur / x.need) * 100)}%"></i></div><small>${x.cur} / ${x.need} XP bis zum nächsten Titel</small></div>`;
  }
  function planHTML() {
    const e = P.myElo;
    let focus, items;
    if (e < 800) {
      focus = "Figuren nicht einstellen und einfache Matts sicher können.";
      items = [
        ["puzzles", "Täglich 10 Puzzles, Thema „Hängende Figur“ und „Matt in 1“"],
        ["learn:dame", "Matt mit Dame und König beherrschen"],
        ["learn:werte", "Figurenwerte und sicheres Tauschen"],
        ["play", "Langsame Partien gegen Bauer Ben oder Springer Sina"],
      ];
    } else if (e < 1200) {
      focus = "Vor jedem Zug prüfen: Schachs, Schläge, Drohungen. Grundtaktiken erkennen.";
      items = [
        ["puzzles", "Täglich 10–15 Puzzles (etwa die Hälfte deiner Zeit)"],
        ["learn:gabel", "Gabel, Fesselung, Grundreihe"],
        opPlanItem(),
        ["play", "Partien mit Coach-Kommentar, danach auswerten"],
      ];
    } else if (e < 1600) {
      focus = "Taktik in 3 Zügen, Bauern- und Turmendspiele, eigene Partien gründlich auswerten.";
      items = [
        ["puzzles", "Puzzle-Serie und schwerere Puzzles"],
        ["learn:bauer", "Opposition, Quadratregel, Lucena und Philidor"],
        ["analysis", "Jede Partie auswerten und Fehler als Puzzles wiederholen"],
        ["play", "15+10-Partien gegen einen Gegner 100–200 über dir"],
      ];
    } else {
      focus = "Pläne und Ungleichgewichte, Prophylaxe, tiefes Rechnen.";
      items = [
        ["learn:figur", "Schlechteste Figur verbessern, zwei Schwächen"],
        opPlanItem(),
        ["learn", "Meisterpartien nachspielen und bewerten lassen"],
        ["play", "Lange Partien gegen Dame Dora oder stärker"],
      ];
    }
    return `<div class="sec">Dein Trainingsplan (Elo ${e})</div><div class="panel"><div class="pb"><p style="margin:0 0 10px"><b>Schwerpunkt:</b> ${esc(focus)}</p><div style="display:grid;gap:8px">${items.map(([r, t], i) => `<button data-plan="${r}" style="text-align:left;display:flex;gap:10px;align-items:center"><span class="pill ok">${i + 1}</span>${esc(t)}</button>`).join("")}</div><p class="note" style="margin-top:10px">Tipp aus der Trainingslehre: unter 1500 etwa 50 % Taktik, 20 % Endspiele, 20 % eigene Partien, 10 % Eröffnungen.</p></div></div>`;
  }

  function coachPick() {
    const cur = P.coachId || "max";
    return `<div class="bots coaches">${Object.entries(COACHES)
      .map(
        ([id, c]) =>
          `<button class="bot" data-co="${id}" aria-pressed="${id === cur}"><span class="cf" style="box-shadow:0 0 0 3px ${c.ring}"><svg viewBox="0 0 40 40"${c.art ? ' style="width:100%;height:100%"' : ""}>${faceSVG(c)}</svg></span><b>${esc(c.name)}</b><small>${esc(c.short)}</small></button>`,
      )
      .join("")}</div>
  ${canSpeak ? `<label class="switch" style="margin-top:8px"><input type="checkbox" id="voice" ${P.voice ? "checked" : ""}> 🔊 Coach spricht laut (Sprachausgabe des Browsers)</label>` : ""}`;
  }
  function bindCoachPick() {
    $$("[data-co]").forEach(
      (b) =>
        (b.onclick = () => {
          P.coachId = b.dataset.co;
          save();
          $$("[data-co]").forEach((x) => x.setAttribute("aria-pressed", x === b));
          const c = COACHES[P.coachId];
          toast(c.name + ": " + c.desc);
          if (P.voice) speak(say(P.coachId, "hello") || c.desc, P.coachId);
        }),
    );
    const v = $("#voice");
    if (v)
      v.onchange = (e) => {
        P.voice = e.target.checked;
        save();
        if (P.voice) speak("Hallo! Ab jetzt lese ich dir meine Kommentare vor.", P.coachId || "max");
        else
          try {
            speechSynthesis.cancel();
          } catch {}
      };
  }

  /* Gegner reden ein bisschen, wie in einer echten Partie */
  // Sprüche der Gegner stehen in persona.js. In Einstufungspartien nur allgemeine Sprüche, sonst verrät der Ton den verdeckten Gegner.
  const bl = (k) => (G && G.place ? pick(BOTSAY[k] || []) : botLine(G && G.bot ? G.bot.n : "", k));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  function guardMarks() {
    if (!G || G.place || !board || !(setup.guard ?? P.myElo < 1200)) return;
    const c = new Chess(line.fen);
    if (c.turn() !== G.me) {
      board.setMarks({});
      return;
    }
    const mk = {};
    for (const row of c.board()) for (const p of row) if (p && p.color === G.me && C.hangs(c, p.square)) mk[p.square] = "bad";
    board.setMarks(mk);
    if (Object.keys(mk).length && !guardMarks.told) {
      guardMarks.told = true;
      toast("🛡 Rot markiert: Diese Figur ist bedroht!");
    }
  }
  function botSay(t) {
    const el = $("#botsay");
    if (!el || !t) return;
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(botSay.t);
    botSay.t = setTimeout(() => el.classList.remove("on"), 3500);
  }
  function botReact(m, lr) {
    const V = { p: 1, n: 3, b: 3, r: 5, q: 9 };
    if (m.captured && V[m.captured] >= 3) return botSay(bl("capBig"));
    if (lr && lr.move.captured && V[lr.move.captured] >= 3 && Math.random() < 0.7) return botSay(bl("lostBig"));
    if (m.san.includes("+") && Math.random() < 0.5) return botSay(bl("check"));
    const e = G && G.line.evals[G.line.evals.length - 1];
    if (e && Math.random() < 0.12) {
      const s = (G.me === "w" ? 1 : -1) * (e.mate != null ? (e.mate > 0 ? 1e4 : -1e4) : e.cp);
      if (s < -300) botSay(bl("winning"));
      else if (s > 300) botSay(bl("losing"));
    }
  }

  /* ---------- Spielen ---------- */
  let G = null; // laufende Partie bleibt beim Wechseln erhalten
  const setup = { bot: store.get("bot", 2), color: "w", coach: store.get("pcoach", false), ev: store.get("pev", false) };
  VIEWS.play = (arg) => {
    if (arg && arg.elo) {
      const i = BOTS.findIndex((b) => b.e >= arg.elo);
      setup.bot = i < 0 ? 2 : i;
      G = null;
    }
    if (arg && arg.fen) {
      return playGoal(arg);
    }
    if (!G) return playSetup();
    playBoard();
    // Partie fortsetzen, die stehen blieb, weil die Ansicht verlassen wurde, während der Computer am Zug war
    if (
      (G.busy || G.line.recs.length) &&
      !G.thinking &&
      !G.ev &&
      !G.over &&
      new Chess(G.line.fens[G.line.fens.length - 1]).turn() !== G.me
    )
      botTurn();
  };
  function playSetup() {
    $("#main").innerHTML =
      `<h1 class="page">Spielen</h1><p class="sub">Wähle deinen Gegner. Dein Coach kommentiert jeden deiner Züge.</p>
  <div class="stage"><div class="panel"><div class="pb">
   <div class="sec" style="margin-top:0">Gegner</div><div class="bots">${BOTS.map((b, i) => `<button class="bot" data-i="${i}" aria-pressed="${i === setup.bot}"><svg viewBox="0 0 40 40"><use href="#b${b.p}"/></svg><b>${esc(b.n)}</b><small>${b.e >= 3200 ? "max" : b.e} · ${esc(b.d)}</small></button>`).join("")}</div>
   <div class="sec">Farbe</div><div class="seg" id="col"><button data-c="w" aria-pressed="true">Weiß</button><button data-c="r" aria-pressed="false">Zufall</button><button data-c="b" aria-pressed="false">Schwarz</button></div>
   <div class="sec">Bedenkzeit</div><div class="seg" id="tc">${[
     ["0", "Ohne"],
     ["3+2", "3+2"],
     ["5+0", "5+0"],
     ["10+0", "10+0"],
     ["15+10", "15+10"],
   ]
     .map(([v, t]) => `<button data-t="${v}" aria-pressed="${(setup.tc || "0") === v}">${t}</button>`)
     .join("")}</div>
   <p class="note">Zum Lernen ist „Ohne“ oder 15+10 am besten: Schnellschach verleitet zum Hoffnungsschach.</p>
   ${engSetupHTML()}
   <div class="sec">Dein Coach</div>${coachPick()}
   <div class="sec">Optionen</div>
   <label class="switch"><input type="checkbox" id="coachOn" ${setup.coach ? "checked" : ""}> Züge schon während der Partie bewerten (zeigt sofort, ob ein Zug der beste war)</label>
   <label class="switch" style="margin-top:8px"><input type="checkbox" id="guardOn" ${(setup.guard ?? P.myElo < 1200) ? "checked" : ""}> 🛡 Bedrohte eigene Figuren rot markieren (Einsteiger-Hilfe)</label>
   <label class="switch" style="margin-top:8px"><input type="checkbox" id="evOn" ${setup.ev ? "checked" : ""}> Bewertungsbalken während der Partie zeigen</label><p class="note">Standard: beides aus, damit du selbst denken musst. Nach der Partie bekommst du die volle Auswertung mit Balken und Zugbewertungen.</p>
   <label class="switch" style="margin-top:8px">Meine Elo (für passende Tipps) <input type="number" id="me" value="${P.myElo}" min="100" max="3000" step="50" style="width:6.5em;margin-left:auto"></label>
   <p class="note" id="odds"></p>
   <button class="pri big" id="start" style="margin-top:8px;position:sticky;bottom:10px;z-index:5">Spielen</button>
  </div></div>
  <div class="panel"><div class="pb"><button class="card" id="toPlace" style="width:100%;margin-bottom:14px;color:var(--ink)"><span class="pill">🎯 Einstufung</span><h3>${P.place && P.place.done ? "Deine Einstufung: " + P.place.est + " Elo" : P.place ? "Einstufung fortsetzen (" + P.place.games.length + "/" + P.place.n + ")" : "Wie stark bist du wirklich?"}</h3><p>Mehrere Partien gegen Gegner mit geheimer Stärke. Danach: Elo-Schätzung, Schwächen und Trainingsplan.</p></button><h3>Wie stark ist der Computer?</h3><p class="note" style="font-size:15px">Ganz oben spielt Stockfish 19 mit neuronaler Bewertung (NNUE) ohne Bremse, mit der Denkzeit, die du oben einstellst (1, 3 oder 10 Sekunden pro Zug). In der installierten App rechnet das volle Netz auf allen Prozessorkernen. Sind nur noch 7 Steine oder weniger auf dem Brett, zieht er aus der Endspiel-Datenbank (bewiesen perfekte Züge, braucht Internet). Das ist weit stärker als jeder Mensch (der Weltmeister liegt bei etwa 2830 FIDE-Elo). Ab 1320 benutzt die App Stockfishs eigene, gegen Computer-Ranglisten kalibrierte Elo-Begrenzung. Darunter schwächt die App ihn selbst ab, indem er flacher rechnet und manchmal schlechtere Züge wählt; diese Stufen sind geschätzt.</p>
  <p class="note" style="font-size:15px">Tipp: Spiel gegen einen Gegner etwa 100 bis 200 Punkte über dir. So gewinnst du manchmal und lernst am meisten.</p></div></div></div>`;
    const odds = () => {
      const b = BOTS[setup.bot],
        E = 1 / (1 + 10 ** ((b.e - P.myElo) / 400));
      $("#odds").textContent =
        b.e >= 3200
          ? "Gegen volle Stärke sind Siege praktisch unmöglich – aber du lernst viel."
          : `Nach der Elo-Formel holst du gegen ${b.n} etwa ${Math.round(E * 100)} % der Punkte.`;
    };
    odds();
    $$(".bot[data-i]").forEach(
      (b) =>
        (b.onclick = () => {
          setup.bot = +b.dataset.i;
          store.set("bot", setup.bot);
          $$(".bot[data-i]").forEach((x) => x.setAttribute("aria-pressed", x === b));
          odds();
        }),
    );
    $$("#col button").forEach(
      (b) =>
        (b.onclick = () => {
          setup.color = b.dataset.c;
          $$("#col button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        }),
    );
    $("#coachOn").onchange = (e) => {
      setup.coach = e.target.checked;
      store.set("pcoach", setup.coach);
    };
    $("#guardOn").onchange = (e) => (setup.guard = e.target.checked);
    $("#evOn").onchange = (e) => {
      setup.ev = e.target.checked;
      store.set("pev", setup.ev);
    };
    $$("#tc button").forEach(
      (b) =>
        (b.onclick = () => {
          setup.tc = b.dataset.t;
          $$("#tc button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        }),
    );
    $("#toPlace").onclick = () => go("place");
    $("#me").oninput = (e) => {
      P.myElo = +e.target.value || 1000;
      save();
      odds();
    };
    bindCoachPick();
    bindEngSetup();
    $("#start").onclick = () => {
      const me = setup.color === "r" ? (Math.random() < 0.5 ? "w" : "b") : setup.color;
      const tc = setup.tc && setup.tc !== "0" ? setup.tc.split("+").map(Number) : null;
      G = {
        line: new Line(),
        me,
        bot: BOTS[setup.bot],
        coach: setup.coach,
        over: false,
        id: Date.now(),
        pre: null,
        hint: 0,
        clock: tc ? { w: tc[0] * 60000, b: tc[0] * 60000, inc: tc[1] * 1000, t: performance.now() } : null,
      };
      playBoard();
      if (me === "b") botTurn();
    };
  }
  function playBoard() {
    line = G.line;
    const b = G.bot;
    const PL = G.place;
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><h2>${PL ? `Einstufung · Partie ${PL.k + 1} von ${PL.n}` : "Partie"}</h2><span class="pill" id="opn" style="margin-left:auto"></span></div>
   <div class="pb" id="coach"></div>
   <div class="pb row" style="padding-top:0">${PL ? "" : '<button id="threat">🔎 Was droht?</button><button id="hint">💡 Tipp</button><button id="undo">↶ Zurück</button>'}<button id="resign">Aufgeben</button></div>
   <p class="note" id="prei" style="display:none;margin:0 16px 8px">⏩ Vorauszug gespeichert. Rechtsklick oder Tippen auf ein leeres Feld löscht ihn.</p>
   <div class="moves" id="mv"></div>${typeBox()}
   ${PL ? '<div class="pb"><button id="plsave" style="width:100%">Pause: zur Einstufungsübersicht</button></div>' : '<div class="pb row"><button id="newg">Neue Partie</button><button class="pri" id="rev">Auswerten</button></div>'}`,
      {
        evalbar: !PL && (!!setup.ev || G.over),
        top: PL
          ? strip("Gegner", "Stärke verdeckt", "k", "#6b6b8a", G.me === "w" ? "b" : "w") +
            '<span class="botsay" id="botsay"></span>' +
            (G.clock ? `<span class="clk" data-k="${G.me === "w" ? "b" : "w"}"></span>` : "")
          : strip(b.n, b.e >= 3200 ? "volle Stärke" : b.e + " Elo", b.p, "#8a5a44", G.me === "w" ? "b" : "w") +
            '<span class="botsay" id="botsay"></span>' +
            (G.clock ? `<span class="clk" data-k="${G.me === "w" ? "b" : "w"}"></span>` : ""),
        bottom:
          strip("Du", PL ? "Einstufung" : P.myElo + " Elo", "p", "#3ea87a", G.me) +
          (G.clock ? `<span class="clk" data-k="${G.me}"></span>` : ""),
      },
    );
    drawClock();
    mountBoard({
      canMove: (c) => G && !G.over && !G.busy && line.atEnd && c.turn() === G.me,
      onMove: (m) => playerMoved(m),
      canPremove: () => (P.premove !== false && G && !G.over && line.atEnd && new Chess(line.fen).turn() !== G.me ? G.me : null),
      onPremove: (pr) => {
        const e = $("#prei");
        if (e) e.style.display = pr ? "block" : "none";
      },
    });
    board.orient = G.me;
    showLine();
    drawMoves();
    updOpening();
    if (G.over) coach("Partie vorbei", G.result + " Werte sie jetzt mit deinem Coach aus.");
    else if (!line.recs.length)
      coach(
        G.me === "w" ? "Du spielst Weiß" : "Du spielst Schwarz",
        (PL ? "Einstufungspartie: keine Tipps, kein Zurücknehmen. Spiel so gut du kannst. " : "") +
          (G.me === "w" ? "Du beginnst. Viel Erfolg!" : `${b.n} beginnt.`),
        null,
        "",
        PL ? "placeStart" : "start",
      );
    if (!G.over && !line.recs.length) setTimeout(() => botSay(bl("hi")), 600);
    else {
      const r = [...line.recs].reverse().find((x) => x.cls);
      r ? recCoach(r) : coach("Weiter geht’s", "Du bist am Zug.");
    }
    bindType();
    if (!PL) {
      $("#hint").onclick = hint;
      $("#threat").onclick = () => threat(line.fen, G.me);
      $("#undo").onclick = undo;
    } else $("#plsave").onclick = () => go("place");
    $("#resign").onclick = () => {
      if (!G.over) {
        G.resigned = true;
        endGame("Du hast aufgegeben.", G.me === "w" ? "0-1" : "1-0");
      }
    };
    if (PL)
      return void (cur = {
        onNav() {
          drawMoves();
          board.setMarks({});
        },
      });
    $("#newg").onclick = () => {
      G = null;
      playSetup();
    };
    $("#rev").onclick = () => {
      if (!line.recs.length) return;
      go("analysis", { pgn: G.line.pgn(hdr()), me: G.me });
    };
    cur = {
      onNav() {
        drawMoves();
        if (line.atEnd) guardMarks();
        else board.setMarks({});
        const r = line.recs[line.view - 1];
        if (r && r.cls) recCoach(r);
      },
    };
    if (!G.over && line.atEnd && new Chess(line.fen).turn() === G.me) startPre();
  }
  /* Uhr: läuft für den Spieler, wenn er am Zug ist, und für den Computer, während er rechnet; die Bewertung durch den Lehrer kostet keine Zeit */
  function clockSide() {
    if (!G || !G.clock || G.over) return null;
    const t = new Chess(G.line.fens[G.line.fens.length - 1]).turn();
    if (t === G.me) return G.busy ? null : t;
    return G.thinking ? t : null;
  }
  setInterval(() => {
    if (!G || !G.clock) return;
    const now = performance.now(),
      s = clockSide();
    if (s) {
      G.clock[s] -= now - G.clock.t;
      if (G.clock[s] <= 0) {
        G.clock[s] = 0;
        if (!G.over) {
          const youLost = s === G.me;
          const opp = s === "w" ? "b" : "w";
          endGame(
            youLost ? "Deine Zeit ist abgelaufen." : G.bot.n + " hat die Zeit überschritten. Du gewinnst!",
            s === "w" ? "0-1" : "1-0",
          );
        }
      }
    }
    G.clock.t = now;
    if (route === "play") drawClock();
  }, 200);
  function drawClock() {
    if (!G || !G.clock) return;
    const s = clockSide();
    $$(".clk").forEach((e) => {
      const ms = Math.max(0, G.clock[e.dataset.k]);
      const m = Math.floor(ms / 60000),
        sec = Math.floor(ms / 1000) % 60;
      e.textContent = `${m}:${String(sec).padStart(2, "0")}${ms < 10000 ? "." + (Math.floor(ms / 100) % 10) : ""}`;
      e.classList.toggle("on", s === e.dataset.k);
      e.classList.toggle("low", ms < 20000);
    });
  }
  function addInc(col) {
    if (G && G.clock) G.clock[col] += G.clock.inc;
  }
  const hdr = () => ({ White: G.me === "w" ? "Du" : G.bot.n, Black: G.me === "b" ? "Du" : G.bot.n, Result: G.res || "*" });
  function updOpening() {
    const n = openingOf(line.fens.slice(0, line.view + 1));
    const e = $("#opn");
    if (e) e.textContent = n || "";
    e && (e.style.display = n ? "" : "none");
  }
  function startPre() {
    const i = line.fens.length - 1,
      id = G.id,
      f = line.fens[i];
    if (new Chess(f).isGameOver()) return;
    const tn = new Chess(f).turn();
    G.pre = {
      i,
      p: eng.go(f, {
        depth: 14,
        multipv: 2,
        onInfo: (ls) => {
          if (G && G.id === id && ls[0] && ls[0].depth >= 5) setEval(i, ls[0], tn);
        },
      }),
    };
    G.pre.p.then((a) => {
      if (G && G.id === id && a.lines[0]) setEval(i, a.lines[0], new Chess(f).turn());
    });
  }
  async function playerMoved() {
    const g = G;
    if (!g) return;
    const mv = board.chess(); // Brett hat den Zug schon gemacht
    const last = board.last;
    board.setMarks({});
    const m = line.push(last);
    addInc(g.me);
    g.busy = true;
    g.hint = 0;
    showLine();
    drawMoves();
    updOpening();
    const r = line.recs[line.recs.length - 1],
      i = line.fens.length - 2;
    if (!g.coach && !g.place) {
      // neutrale Momente kommentieren (verrät nichts über die Stellung)
      const evk = m.promotion ? "promo" : /[kq]/.test(m.flags) ? "castle" : m.san.includes("+") && !m.san.includes("#") ? "check" : null;
      if (evk) coach({ promo: "Umwandlung", castle: "Rochade", check: "Schach" }[evk], "", null, "", evk);
    }
    if (g.coach) {
      coach(CO().name + " schaut sich deinen Zug an …");
      const prev = line.recs.length >= 2 ? line.recs[line.recs.length - 2].cls : null;
      g.ev = true;
      const a1 = await evalMove(r, prev, P.myElo, g.pre && g.pre.i === i ? await g.pre.p : null);
      g.ev = false;
      if (G !== g) return;
      // Ansicht inzwischen verlassen: nicht in fremde Ansichten schreiben, VIEWS.play setzt die Partie beim Zurückkommen fort
      if (line !== g.line) return;
      if (a1 && a1.lines[0]) setEval(i + 1, a1.lines[0], new Chess(r.fenAfter).turn());
      showLine();
      drawMoves();
      recCoach(r);
      if (["brilliant", "great", "best"].includes(r.cls)) sound("good");
      else if (["mistake", "blunder", "miss"].includes(r.cls)) sound("bad");
    }
    // während der Bewertung aufgegeben oder Zeit abgelaufen: Partie nicht ein zweites Mal beenden, Computer nicht mehr rechnen lassen
    if (g.over) {
      g.busy = false;
      return;
    }
    const c = new Chess(line.fens[line.fens.length - 1]);
    if (c.isGameOver()) {
      g.busy = false;
      return over(c);
    }
    // Dreifache Stellungswiederholung: ein Chess-Objekt aus der FEN kennt den Partieverlauf nicht, deshalb hier selbst zählen
    const posKey = (f) => f.split(" ").slice(0, 4).join(" "),
      nowKey = posKey(line.fens[line.fens.length - 1]);
    if (line.fens.filter((f) => posKey(f) === nowKey).length >= 3) {
      g.busy = false;
      return endGame("Dreifache Wiederholung – Remis.", "1/2-1/2");
    }
    await botTurn();
  }
  async function botTurn() {
    const g = G;
    g.busy = true;
    const gl = g.line || line; // Zugliste DIESER Partie, auch wenn inzwischen eine andere Ansicht offen ist
    const f = gl.fens[gl.fens.length - 1];
    g.thinking = true;
    const bs = g.me === "w" ? "b" : "w"; // nur beim Gegner anzeigen, nicht neben dem eigenen Namen
    $$(".think").forEach((e) => e.classList.toggle("on", e.dataset.th === bs));
    const u = await botMove(f, g.bot.e);
    g.thinking = false;
    $$(".think").forEach((e) => e.classList.remove("on"));
    if (G !== g || !u) return;
    if (g.over) return;
    const sr = botMove.last && botMove.last.fen === f ? botMove.last : null;
    const m = gl.push({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }, sr ? { bot: true, sr } : { bot: true });
    addInc(m.color);
    g.busy = false;
    if (route === "play" && board && line === gl) {
      showLine(true);
      guardMarks();
      drawMoves();
      updOpening();
      const c = new Chess(line.fen);
      playSound(m, c);
      const d = C.describeMove(m, line.fens[line.fens.length - 2]);
      const why = `${g.bot.n} antwortet ${C.de(m.san)}${d ? " und " + d.replace(/^setzt matt$/, "setzt matt") : ""}.`;
      const lr = line.recs[line.recs.length - 2];
      botReact(m, lr);
      if (lr && lr.cls) {
        recCoach(lr, why);
        if (["mistake", "blunder", "miss"].includes(lr.cls) && !new Chess(line.fen).isGameOver()) {
          const bb = $("#coach .bubble");
          if (bb) {
            bb.insertAdjacentHTML(
              "beforeend",
              '<p><button class="pri" id="tryAgain">↶ Zug zurücknehmen und besser spielen</button></p>',
            );
            $("#tryAgain").onclick = undo;
          }
        }
      } else coach(`${g.bot.n} spielt ${C.de(m.san)}`, why + " Du bist am Zug.");
    }
    const c = new Chess(gl.fen);
    if (c.isGameOver()) {
      if (board && line === gl) board.pre = null;
      return over(c);
    }
    // Dreifache Stellungswiederholung auch nach dem Zug des Gegners prüfen
    const posKey = (x) => x.split(" ").slice(0, 4).join(" "),
      nowKey = posKey(gl.fen);
    if (gl.fens.filter((x) => posKey(x) === nowKey).length >= 3) {
      if (board && line === gl) board.pre = null;
      return endGame("Dreifache Wiederholung – Remis.", "1/2-1/2");
    }
    if (line !== gl) return; // Ansicht gewechselt: beim Zurückkommen geht es weiter
    startPre();
    if (board && board.pre && route === "play") {
      const pr = board.pre;
      board.pre = null;
      const e = $("#prei");
      if (e) e.style.display = "none";
      const lm = c.moves({ square: pr.from, verbose: true }).find((m) => m.to === pr.to);
      if (lm) {
        await board.tryMove(pr.from, pr.to, false, lm.promotion ? "q" : undefined);
      } else {
        board.render();
        toast("Vorauszug war nicht mehr möglich");
      }
    }
  }
  function over(c) {
    let t, res;
    if (c.isCheckmate()) {
      const youWin = c.turn() !== G.me;
      t = youWin ? "Schachmatt – du gewinnst! 🎉" : "Schachmatt. Diesmal gewinnt " + G.bot.n + ".";
      res = c.turn() === "w" ? "0-1" : "1-0";
    } else {
      res = "1/2-1/2";
      t = c.isStalemate()
        ? "Patt – Remis."
        : c.isThreefoldRepetition()
          ? "Dreifache Wiederholung – Remis."
          : c.isInsufficientMaterial()
            ? "Zu wenig Material – Remis."
            : "Remis (50-Züge-Regel).";
    }
    endGame(t, res);
  }
  function endGame(t, res) {
    activity();
    // per „Zurück“ wieder geöffnete Partie: das neue Ergebnis ersetzt das alte, sonst zählt dieselbe Partie doppelt
    const old = G.rec ? P.games.indexOf(G.rec) : -1;
    if (old >= 0) P.games.splice(old, 1);
    else dg("g");
    G.over = true;
    G.result = t;
    G.res = res;
    sound("end");
    const youRes = res === "1/2-1/2" ? "Remis" : (res === "1-0") === (G.me === "w") ? "Sieg" : "Niederlage";
    P.games.unshift({
      date: new Date().toLocaleDateString("de-DE"),
      pgn: G.line.pgn(hdr()),
      res: youRes,
      bot: G.place ? "Einstufung (" + G.bot.e + ")" : G.bot.n,
      elo: G.bot.e,
      me: G.me,
    });
    G.rec = P.games[0];
    P.games = P.games.slice(0, 40);
    save();
    if (G.place) {
      coach("Partie vorbei", t);
      plAfterGame(youRes);
      return;
    }
    coach(
      "Partie vorbei",
      t,
      null,
      `<p><button class="pri" id="rev2">Partie mit deinem Coach auswerten</button></p>`,
      G.resigned ? "resign" : { Sieg: "win", Remis: "draw", Niederlage: "loss" }[youRes],
    );
    const b = $("#rev2");
    if (b) b.onclick = () => go("analysis", { pgn: G.line.pgn(hdr()), me: G.me });
    botSay(bl(youRes === "Sieg" ? "ggLost" : youRes === "Remis" ? "ggDraw" : "gg"));
    if (route === "play") endModal(youRes, t);
  }
  function endModal(youRes, t) {
    const g = G,
      mine = g.line.recs.filter((r) => r.move.color === g.me && r.cls);
    const acc = mine.length ? Math.round(mine.reduce((s, r) => s + C.accOf(Math.max(0, r.wb - r.wa)), 0) / mine.length) : null;
    const cnt = (k) => mine.filter((r) => r.cls === k).length;
    const ks = ["brilliant", "great", "best", "book", "inacc", "mistake", "miss", "blunder"].filter((k) => cnt(k));
    const em = { Sieg: "🏆", Remis: "🤝", Niederlage: "💪" }[youRes],
      co = CO();
    const d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = `<div class="mbox" role="dialog" aria-label="Partie vorbei"><button class="mx" aria-label="Schließen">✕</button>
   <div class="mem">${em}</div><h2>${{ Sieg: "Du hast gewonnen!", Remis: "Remis", Niederlage: "Verloren" }[youRes]}</h2><p class="note">${esc(t)}</p>
   ${
     acc != null
       ? `<div class="macc"><div><b>${acc}</b><small>Genauigkeit</small></div><div><b>${g.line.recs.filter((r) => r.move.color === g.me).length}</b><small>Züge</small></div></div>
   <div class="mcls">${ks.map((k) => `<span title="${C.CLS[k].t}"><i style="background:${C.CLS[k].c}">${C.CLS[k].s}</i>${cnt(k)}</span>`).join("")}</div>`
       : ""
   }
   <p class="say" style="margin:10px 0"><b>${esc(co.name)}:</b> ${esc(say(P.coachId || "max", g.resigned ? "resign" : { Sieg: "win", Remis: "draw", Niederlage: "loss" }[youRes]) || "Gut gespielt!")}</p>
   <button class="pri big" data-a="rev">📊 Partie auswerten</button>
   ${(() => {
     const n = openingOf(g.line.fens.slice(0, 25));
     const o = n && OPENINGS.find((x) => n.startsWith(x.family));
     return o ? `<button data-a="op:${o.id}" style="width:100%;margin-top:8px">📖 Eröffnung lernen: ${esc(o.name)}</button>` : "";
   })()}
   <div class="row" style="margin-top:8px"><button data-a="again" style="flex:1">🔁 Revanche</button><button data-a="new" style="flex:1">Neuer Gegner</button></div></div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    d.onclick = (e) => {
      const a = e.target.closest("[data-a]")?.dataset.a;
      if (e.target === d || e.target.closest(".mx")) return close();
      if (!a) return;
      close();
      if (a === "rev") go("analysis", { pgn: g.line.pgn(hdr()), me: g.me });
      else if (a.startsWith("op:")) go("openings", a.slice(3));
      else if (a === "new") {
        G = null;
        playSetup();
      } else {
        setup.color = g.me === "w" ? "b" : "w";
        G = null;
        playSetup();
        $("#start").click();
      }
    };
  }
  async function hint() {
    if (!G || G.place || G.over || G.busy || !line.atEnd) return;
    const i = line.fens.length - 1,
      g = G;
    if (new Chess(line.fen).turn() !== G.me) return;
    if (!G.pre || G.pre.i !== i) startPre();
    const a = await G.pre.p;
    // inzwischen gezogen, zurückgenommen oder Ansicht gewechselt: Tipp gehört nicht mehr zur Stellung
    if (G !== g || line !== g.line || line.fens.length - 1 !== i || !board) return;
    const l = a.lines[0];
    if (!l) return;
    const m = C.pvSan(line.fens[i], l.pv, 1)[0];
    if (!m) return;
    G.hint++;
    if (G.hint === 1) {
      board.setMarks({ [m.from]: "hint" });
      coach("Tipp", `Schau dir ${C.AKK[m.piece]} auf ${m.from} an. Was kann er Gutes tun?`, null, "", "hint");
    } else {
      board.setMarks({});
      board.setArrows([{ from: m.from, to: m.to, c: "#4a86e0" }]);
      coach("Tipp", `Der stärkste Zug ist ${C.de(m.san)}. Idee: ${C.fmtLine(line.fens[i], l.pv, 5)}.`);
    }
  }
  function undo() {
    if (!G || G.place || G.busy || !line.recs.length) return;
    // Nach Zeitüberschreitung zurückgenommen: kleine Gutschrift, sonst fällt die Uhr im nächsten Takt sofort wieder
    if (G.clock) {
      for (const k of ["w", "b"]) if (G.clock[k] <= 0) G.clock[k] = 30000 + G.clock.inc;
      G.clock.t = performance.now();
    }
    G.over = false;
    G.resigned = false;
    G.id = Date.now();
    let n = line.recs[line.recs.length - 1].bot ? 2 : 1;
    line.pop(Math.min(n, line.recs.length));
    showLine();
    drawMoves();
    updOpening();
    coach("Zurückgenommen", "Versuch einen anderen Zug.", null, "", "undo");
    if (new Chess(line.fen).turn() !== G.me) botTurn();
    else startPre();
  }

  /* Drohungen erkennen: Zugrecht tauschen und den besten gegnerischen Zug suchen */
  async function threat(fen, me) {
    const c = new Chess(fen);
    const opp = me === "w" ? "b" : "w";
    const out = [];
    const hang = c
      .board()
      .flat()
      .filter((p) => p && p.color === me && p.type !== "k" && p.type !== "p" && C.hangs(c, p.square));
    if (hang.length) out.push("Ungedeckt oder angreifbar: " + hang.map((p) => C.NAME[p.type] + " " + p.square).join(", ") + ".");
    let arrows = [];
    if (c.turn() === me && !c.inCheck()) {
      const parts = fen.split(" ");
      parts[1] = opp;
      parts[3] = "-";
      const f2 = parts.join(" ");
      let ok = true;
      try {
        new Chess(f2);
      } catch {
        ok = false;
      }
      if (ok) {
        coach("Ich schaue, was der Gegner vorhat …");
        const b0 = board;
        const [a, b] = await Promise.all([eng.go(f2, { depth: 12 }), eng.go(fen, { depth: 12 })]);
        if (board !== b0) return; // Ansicht gewechselt
        const l = a.lines[0],
          base = b.lines[0];
        if (l && base) {
          const gain = l.cp - -base.cp;
          const m = C.pvSan(f2, l.pv, 1)[0];
          if (m && (l.mate > 0 || gain >= 150)) {
            {
              const d = C.describeMove(m, f2);
              out.unshift(
                `Achtung: Der Gegner droht ${C.de(m.san)}${l.mate > 0 ? ", das führt zu Matt" : d ? ", das " + d : ""}.`,
              );
            }
            arrows = [{ from: m.from, to: m.to, c: "#d9352c" }];
          } else out.unshift("Der Gegner hat gerade keine starke Drohung. Du kannst in Ruhe deinen Plan verfolgen.");
        }
      }
    } else if (c.turn() !== me) out.unshift("Der Gegner ist am Zug.");
    if (board) board.setArrows(arrows);
    coach(
      "Was droht?",
      out.join(" ") || "Alles sicher.",
      null,
      '<p class="tip">Frag dich das vor jedem Zug: Was will der Gegner?</p>',
    );
  }

  /* Endspiel-Übungen aus Lektionen */
  function playGoal(arg) {
    const L = new Line(arg.fen),
      me = new Chess(arg.fen).turn();
    line = L;
    const st = { moves: 0, done: false, id: Date.now() };
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><h2>${esc(arg.title)}</h2></div><div class="pb" id="coach"></div><div class="moves" id="mv"></div>
   <div class="pb row"><button id="again">Nochmal</button><button id="back">Zur Lektion</button></div>`,
      {
        evalbar: false,
        top: strip("Computer", "volle Stärke", "k", "#8a5a44"),
        bottom: strip(
          "Du",
          "Ziel: " + { mate: "Matt setzen", promote: "Bauer umwandeln", draw: "Remis halten" }[arg.goal],
          "p",
          "#3ea87a",
        ),
      },
    );
    mountBoard({
      canMove: (c) => !st.done && !st.busy && line.atEnd && c.turn() === me,
      onMove: async () => {
        line.push(board.last);
        st.moves++;
        showLine();
        drawMoves();
        let c = new Chess(line.fen);
        if (arg.goal === "promote" && board.last.promotion) return fin(true, "Umgewandelt! Genau so geht es.");
        if (c.isCheckmate()) return fin(true, "Schachmatt! Aufgabe gelöst.");
        if (c.isGameOver())
          return fin(
            arg.goal === "draw",
            "Remis" + (arg.goal === "draw" ? " – geschafft!" : ". Achtung, Patt! Lass dem König immer ein Feld."),
          );
        if (arg.goal === "draw" && st.moves >= arg.moves) return fin(true, `${arg.moves} Züge gehalten. Stark verteidigt!`);
        if (arg.goal !== "draw" && st.moves >= arg.moves)
          return fin(false, `Die ${arg.moves} Züge sind um. Versuch es nochmal mit dem Plan aus der Lektion.`);
        st.busy = true;
        coach("Der Computer überlegt …", `Zug ${st.moves} von höchstens ${arg.moves}.`);
        const u = await botMove(line.fen, 3200);
        if (L !== line) return;
        st.busy = false;
        const m = line.push({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        showLine(true);
        drawMoves();
        c = new Chess(line.fen);
        playSound(m, c);
        if (m.promotion && arg.goal === "draw")
          return fin(false, "Der Bauer ist durch. Halte den Turm auf der 6. Reihe, bis der Bauer vorrückt.");
        if (c.isCheckmate()) return fin(false, "Du wurdest matt gesetzt.");
        if (c.isGameOver()) return fin(arg.goal === "draw", "Remis.");
        if (arg.goal === "promote" && m.captured === "p") return fin(false, "Der Bauer ist weg. Versuch es nochmal.");
        coach(`Computer: ${C.de(m.san)}`, "Du bist am Zug.");
      },
    });
    board.orient = me;
    showLine();
    drawMoves();
    coach(
      "Los geht’s",
      { mate: "Setze den König matt.", promote: "Bring den Bauern durch.", draw: "Halte das Remis." }[arg.goal] +
        ` Du hast ${arg.moves} Züge.`,
    );
    function fin(ok, t) {
      st.done = true;
      sound(ok ? "good" : "bad");
      coach(ok ? "Geschafft!" : "Nicht geschafft", t, null, "", ok && arg.lesson ? "lessonDone" : null);
      if (ok && arg.lesson) {
        P.lessons[arg.lesson] = true;
        dg("l");
        save();
        activity();
      }
    }
    $("#again").onclick = () => playGoal(arg);
    $("#back").onclick = () => go("learn", arg.lesson);
    cur = {
      onNav() {
        drawMoves();
      },
    };
  }

  /* ---------- Puzzles ---------- */
  const PZ = { filter: null, lesson: null, p: null, rush: null };
  VIEWS.puzzles = async (arg) => {
    if (arg && arg.themes) {
      PZ.filter = arg.themes;
      PZ.lesson = arg.lesson ? { id: arg.lesson, n: 0 } : null;
      PZ.p = null;
    }
    if (arg && arg.daily) {
      PZ.filter = null;
      PZ.lesson = null;
      PZ.rush = null;
      PZ.p = null;
      PZ.daily = true;
    }
    $("#main").innerHTML = "<p>Puzzles laden …</p>";
    await puzP;
    if (route !== "puzzles") return; // während des Ladens woanders hingegangen
    const counts = {};
    for (const p of PUZ) for (const t of p.themes) counts[t] = (counts[t] || 0) + 1;
    const chips = Object.keys(THEMES).filter((t) => counts[t] >= 3);
    line = new Line();
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><div><div class="note">Puzzle-Wertung</div><div class="big" id="pzr">${P.pzRating}</div></div><div style="margin-left:auto;text-align:right"><div class="note">Serie</div><div class="big" id="pzs">${P.streak}</div></div></div>
   <div class="pb"><select id="theme" style="width:100%"><option value="">Alle Themen</option>${chips.map((t) => `<option value="${t}" ${PZ.filter && PZ.filter.length === 1 && PZ.filter[0] === t ? "selected" : ""}>${THEMES[t]} (${counts[t]})</option>`).join("")}</select>${PZ.lesson ? `<p class="note" id="lessonInfo"></p>` : ""}</div>
   <div class="pb" id="coach"></div>
   <div class="pb row"><button id="phint">💡 Tipp</button><button id="psol">Lösung</button><button id="pagain">Nochmal</button></div>
   <div class="pb"><button class="pri big" id="pnext">Nächstes Puzzle</button><button id="mine" style="width:100%;margin-top:10px">🎯 Meine Fehler üben (${(P.myPz || []).length})</button><label class="switch" style="margin-top:10px"><input type="checkbox" id="pzAuto" ${P.pzAuto ? "checked" : ""}> Nach dem Lösen automatisch weiter</label><div class="row" style="margin-top:10px"><button id="rush" style="flex:1">🔥 Serie${P.rushBest ? " (Rekord " + P.rushBest + ")" : " (3 Leben)"}</button><button id="sprint" style="flex:1">⏱ 3-Min-Sprint${P.sprintBest ? " (Rekord " + P.sprintBest + ")" : ""}</button></div></div>`,
      { evalbar: false, top: "", bottom: "" },
    );
    mountBoard({
      canMove: (c) => PZ.p && !PZ.p.done && !PZ.p.busy && line.atEnd && c.turn() === PZ.p.side,
      onMove: () => pzMove(),
    });
    $("#pzAuto").onchange = (e) => {
      P.pzAuto = e.target.checked;
      save();
    };
    $("#theme").onchange = (e) => {
      PZ.filter = e.target.value ? [e.target.value] : null;
      PZ.lesson = null;
      nextPuzzle();
    };
    $("#pnext").onclick = () => {
      if (PZ.rush) {
        PZ.rush = null;
        $("#rush").textContent = "🔥 Serie neu starten";
      }
      nextPuzzle();
    };
    $("#mine").onclick = () => {
      const L = P.myPz || [];
      if (!L.length) {
        toast("Noch keine. Werte eine eigene Partie aus, dann landen deine Fehler hier.");
        return;
      }
      PZ.rush = null;
      startPuzzle(L[Math.floor(Math.random() * L.length)]);
    };
    $("#rush").onclick = () => {
      PZ.rush = { score: 0, lives: 3, r: Math.max(500, P.pzRating - 300) };
      PZ.filter = null;
      PZ.lesson = null;
      $("#theme").value = "";
      nextPuzzle();
    };
    $("#sprint").onclick = () => {
      const R = { score: 0, lives: 3, r: Math.max(500, P.pzRating - 300), end: Date.now() + 180000, sprint: true };
      PZ.rush = R;
      PZ.filter = null;
      PZ.lesson = null;
      $("#theme").value = "";
      nextPuzzle();
      const iv = setInterval(() => {
        if (PZ.rush !== R || route !== "puzzles") {
          clearInterval(iv);
          if (PZ.rush === R) PZ.rush = null; // Ansicht verlassen: Sprint abbrechen, sonst liefe er ohne Uhr weiter
          return;
        }
        const left = Math.max(0, R.end - Date.now());
        const t = $("#rushT");
        if (t) t.textContent = `⏱ ${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
        if (!left) {
          clearInterval(iv);
          R.lives = 0;
          if (PZ.p) PZ.p.done = true;
          rushNext();
        }
      }, 250);
    };
    $("#phint").onclick = pzHint;
    $("#psol").onclick = async () => {
      const r = PZ.rush;
      await pzSolution();
      if (r && PZ.rush === r) rushNext();
    };
    $("#pagain").onclick = () => PZ.p && startPuzzle(PZ.p.src, true);
    cur = { onNav() {} };
    if (!PUZ.length) {
      coach("Keine Puzzles gefunden", "Die Puzzle-Datei konnte nicht geladen werden.");
      return;
    }
    if (PZ.daily) {
      PZ.daily = false;
      const d = new Date(),
        seed = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
      const pool = PUZ.filter((p) => Math.abs(p.rating - P.pzRating) < 250);
      const src = pool.length ? pool : PUZ;
      const p = src[((seed * 2654435761) >>> 0) % src.length];
      PZ.isDaily = p.id;
      startPuzzle(p);
      return;
    }
    if (arg && arg.mine && (P.myPz || []).length) {
      $("#mine").click();
      return;
    }
    if (PZ.p && !PZ.p.done) startPuzzle(PZ.p.src, true);
    else nextPuzzle();
  };
  function pickPuzzle() {
    const done = new Set(P.pzDone);
    let pool = PUZ.filter((p) => !done.has(p.id) && (!PZ.filter || PZ.filter.some((t) => p.themes.includes(t))));
    if (!pool.length) pool = PUZ.filter((p) => !PZ.filter || PZ.filter.some((t) => p.themes.includes(t)));
    const target = PZ.rush ? PZ.rush.r : P.pzRating;
    pool.sort((a, b) => Math.abs(a.rating - target) - Math.abs(b.rating - target));
    const top = pool.slice(0, 8);
    return top[Math.floor(Math.random() * top.length)];
  }
  function nextPuzzle() {
    const p = pickPuzzle();
    if (p) startPuzzle(p);
  }
  async function startPuzzle(p, retry = false) {
    const c = new Chess(p.fen);
    const side = c.turn() === "w" ? "b" : "w";
    PZ.p = { src: p, step: 1, side, failed: retry ? true : false, done: false, busy: true, hint: 0, retry };
    line = new Line(p.fen);
    const L = line;
    board.orient = side;
    showLine();
    $("#stTop").innerHTML =
      `<div class="note">${p.mine ? "Aus deiner eigenen Partie" : `Puzzle #${p.id + 1} · Wertung ${retry ? "(Wiederholung)" : "verdeckt"}`}</div>`;
    $("#stBot").innerHTML =
      `<div class="av" style="background:${side === "w" ? "#f5f2ea" : "#333"}"></div><div>Du spielst ${side === "w" ? "Weiß" : "Schwarz"}</div>`;
    if (PZ.lesson) $("#lessonInfo") && ($("#lessonInfo").textContent = `Lektion: ${PZ.lesson.n} von 5 Puzzles gelöst`);
    coach("Schau genau hin …", "Der Gegner zieht gleich.");
    await sleep(700);
    if (!board || line !== L) return; // anderes Puzzle oder andere Ansicht
    if (PZ.p.src !== p) return;
    const u = p.moves[0];
    const m = line.push({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    showLine(true);
    playSound(m, new Chess(line.fen));
    PZ.p.busy = false;
    coach(
      `Finde den besten Zug für ${side === "w" ? "Weiß" : "Schwarz"}`,
      "Der Gegner hat gerade einen Fehler gemacht. Wie bestrafst du ihn?",
      null,
      rushInfo(),
    );
  }
  async function pzMove() {
    const pz = PZ.p,
      p = pz.src,
      m = board.last,
      exp = p.moves[pz.step];
    const L = line;
    const c = new Chess(line.fen);
    c.move({ from: m.from, to: m.to, promotion: m.promotion });
    const ok = C.uciOf(m) === exp || c.isCheckmate();
    if (!ok) {
      pz.busy = true;
      board.setMarks({ [m.to]: "bad" });
      sound("bad");
      if (!pz.failed) {
        pz.failed = true;
        rate(false);
      }
      if (PZ.rush) {
        coach("Daneben", "Hier die Lösung.", null, rushInfo());
        await sleep(600);
        if (!board || line !== L) return;
        board.setMarks({});
        showLine();
        pz.busy = false;
        await pzSolution(true);
        rushNext();
        return;
      }
      coach("Nicht ganz", "Das war nicht der Zug. Versuch es nochmal – oder nimm einen Tipp.", null, "", "pzFail");
      const wf = c.fen(),
        wsan = C.de(c.history().slice(-1)[0] || "");
      if (!c.isGameOver())
        eng.go(wf, { depth: 10 }).then((a) => {
          const l = a.lines[0];
          if (!l || PZ.p !== pz || pz.done) return;
          const r = C.pvSan(wf, l.pv, 1)[0];
          if (!r) return;
          const d = C.describeMove(r, wf);
          coach(
            "Nicht ganz",
            `Nach ${wsan} antwortet der Gegner ${C.de(r.san)}${d ? " und " + d : ""}${l.mate > 0 ? " – das führt zu Matt" : ""}. Versuch es nochmal oder nimm einen Tipp.`,
          );
        });
      await sleep(700);
      if (!board || line !== L) return;
      if (PZ.p !== pz) return;
      board.setMarks({});
      showLine();
      pz.busy = false;
      return;
    }
    line.push(m);
    pz.step++;
    board.setMarks({ [m.to]: "good" });
    if (pz.step >= p.moves.length || c.isCheckmate()) return solved();
    sound("good");
    coach("Richtig! ✓", "Weiter so, der Gegner antwortet …", null, "", "pzOk");
    pz.busy = true;
    await sleep(550);
    if (!board || line !== L) return;
    if (PZ.p !== pz) return;
    const u = p.moves[pz.step];
    const r = line.push({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
    pz.step++;
    showLine(true);
    playSound(r, new Chess(line.fen));
    pz.busy = false;
    coach("Richtig! Und jetzt?", "Finde den nächsten Zug.");
  }
  function rate(win) {
    if (PZ.p.retry || PZ.p.src.mine) return;
    if (PZ.rush) {
      if (!win) rushFail();
      return 0;
    }
    const pr = PZ.p.src.rating,
      E = 1 / (1 + 10 ** ((pr - P.pzRating) / 400)),
      K = P.pzHist.length < 20 ? 40 : 20;
    const d = Math.round(K * ((win ? 1 : 0) - E));
    P.pzRating = Math.max(100, P.pzRating + d);
    if (win) dg("p");
    P.pzHist.push(P.pzRating);
    P.pzHist = P.pzHist.slice(-200);
    P.pzTried++;
    if (win) {
      activity();
      P.pzSolved++;
      P.streak++;
      P.best = Math.max(P.best, P.streak);
    } else P.streak = 0;
    if (!P.pzDone.includes(PZ.p.src.id)) P.pzDone.push(PZ.p.src.id);
    save();
    $("#pzr").innerHTML =
      `${P.pzRating} <small class="${d >= 0 ? "ok" : "no"}" style="font-size:16px">${d >= 0 ? "+" : ""}${d}</small>`;
    $("#pzs").textContent = P.streak;
    return d;
  }
  function rushInfo() {
    const R = PZ.rush;
    return R
      ? `<p class="tip">${R.sprint ? '<b id="rushT">⏱</b> · ' : "🔥 Serie: "}${R.score} gelöst · ${"❤️".repeat(Math.max(0, R.lives))}${"🤍".repeat(3 - Math.max(0, R.lives))}</p>`
      : "";
  }
  function rushFail() {
    const R = PZ.rush;
    R.lives--;
  }
  async function rushNext() {
    const R = PZ.rush;
    if (!R) return;
    if (R.lives <= 0 && R.sprint) {
      const best = Math.max(P.sprintBest || 0, R.score);
      const rec = R.score > (P.sprintBest || 0);
      P.sprintBest = best;
      save();
      PZ.rush = null;
      activity();
      coach(
        R.end <= Date.now() ? "Zeit ist um!" : "Sprint vorbei",
        `Du hast ${R.score} Puzzles gelöst.${rec ? " Neuer Rekord! 🎉" : " Rekord: " + best + "."}`,
        null,
        "",
        rec ? "pzSolved" : null,
      );
      const b = $("#sprint");
      if (b) b.textContent = "⏱ Nochmal (Rekord " + best + ")";
      return;
    }
    if (R.lives <= 0) {
      const best = Math.max(P.rushBest || 0, R.score);
      const rec = R.score > (P.rushBest || 0);
      P.rushBest = best;
      save();
      PZ.rush = null;
      coach("Serie vorbei", `Du hast ${R.score} Puzzles geschafft.${rec ? " Neuer Rekord! 🎉" : " Rekord: " + best + "."}`);
      const b = $("#rush");
      if (b) b.textContent = "🔥 Nochmal (Rekord " + best + ")";
      return;
    }
    await sleep(1400);
    if (PZ.rush === R && route === "puzzles") nextPuzzle();
  }
  function solved() {
    const pz = PZ.p;
    pz.done = true;
    sound("good");
    showLine();
    if (pz.src.mine) {
      if (!pz.failed) {
        P.myPz = (P.myPz || []).filter((x) => x.id !== pz.src.id);
        save();
      }
      const mb = $("#mine");
      if (mb) mb.textContent = `🎯 Meine Fehler üben (${P.myPz.length})`;
      coach(
        pz.failed ? "Geschafft – im zweiten Anlauf" : "Diesmal richtig! 🎉",
        pz.failed
          ? "Die Stellung bleibt in deiner Liste, bis du sie auf Anhieb löst."
          : "Diesen Fehler machst du so schnell nicht wieder. Die Stellung ist aus deiner Liste entfernt.",
      );
      return;
    }
    if (PZ.isDaily === pz.src.id) {
      P.daily = new Date().toDateString();
      save();
      toast("Tagesaufgabe gelöst! ✓");
    }
    if (PZ.rush) {
      const R = PZ.rush;
      if (!pz.failed) {
        R.score++;
        R.r += 70;
      }
      coach(pz.failed ? "Gelöst, aber mit Fehler" : "Richtig! 🔥", "", null, rushInfo());
      rushNext();
      return;
    }
    if (!pz.failed) rate(true);
    const th = pz.src.themes.map((t) => THEMES[t]).filter(Boolean);
    if (PZ.lesson && !pz.failed) {
      PZ.lesson.n++;
      if (PZ.lesson.n >= 5) {
        P.lessons[PZ.lesson.id] = true;
        dg("l");
        save();
        activity();
        toast("Lektion abgeschlossen! 🎉");
      }
    }
    coach(
      pz.failed ? "Gelöst – im zweiten Anlauf" : "Gelöst! 🎉",
      `Puzzle-Wertung dieser Aufgabe: ${pz.src.rating}.${th.length ? " Thema: " + th.join(", ") + "." : ""}`,
      null,
      `${pz.src.themes
        .filter((t) => THEME_DESC[t])
        .slice(0, 2)
        .map((t) => `<p class="tip">📘 ${esc(THEME_DESC[t])}</p>`)
        .join("")}<p class="tip">Lösung: ${esc(C.fmtLine(line.fens[1] || pz.src.fen, pz.src.moves.slice(1), 12))}</p>${line.recs
        .filter((r) => r.move.color === pz.side)
        .map((r) => {
          const d = C.describeMove(r.move, r.fenBefore);
          return d ? `<p class="tip">✓ ${esc(C.de(r.move.san))} ${esc(d)}.</p>` : "";
        })
        .join("")}<p><button id="pzAn">Stellung mit deinem Coach analysieren</button></p>`,
      pz.failed ? null : P.streak >= 3 && P.streak % 3 === 0 ? "pzStreak" : "pzSolved",
    );
    const ab = $("#pzAn");
    if (ab)
      ab.onclick = () => {
        go("analysis", { pgn: line.pgn({ FEN: pz.src.fen, SetUp: "1" }) });
      };
    if (P.pzAuto && !pz.failed)
      setTimeout(() => {
        if (PZ.p === pz && route === "puzzles" && !PZ.rush) nextPuzzle();
      }, 1800);
  }
  function pzHint() {
    const pz = PZ.p;
    if (!pz || pz.done || pz.busy) return;
    const u = pz.src.moves[pz.step];
    pz.hint++;
    if (!pz.failed) {
      pz.failed = true;
      rate(false);
    }
    if (pz.hint === 1) {
      board.setMarks({ [u.slice(0, 2)]: "hint" });
      coach("Tipp", "Mit dieser Figur geht es los.", null, "", "hint");
    } else {
      board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), c: "#4a86e0" }]);
      coach("Tipp", "So geht der Zug.");
    }
  }
  async function pzSolution(quiet) {
    const pz = PZ.p;
    if (!pz || pz.done) return;
    if (!pz.failed) {
      pz.failed = true;
      rate(false);
    }
    pz.busy = true;
    const L = line;
    while (pz.step < pz.src.moves.length) {
      const u = pz.src.moves[pz.step];
      const m = line.push({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
      pz.step++;
      showLine(true);
      playSound(m, new Chess(line.fen));
      await sleep(700);
      if (!board || line !== L) return;
      if (PZ.p !== pz) return;
    }
    pz.done = true;
    coach(
      "Lösung",
      C.fmtLine(line.fens[1] || pz.src.fen, pz.src.moves.slice(1), 12) +
        (quiet ? "." : ". Mit „Nochmal“ kannst du es selbst spielen."),
      null,
      rushInfo(),
    );
  }

  /* ---------- Analyse ---------- */
  const AN = { line: null, headers: {}, state: "input", me: null, engine: false, retry: null };
  VIEWS.analysis = (arg) => {
    if (arg && arg.pgn) {
      AN.pgnText = arg.pgn;
      AN.me = arg.me || null;
      if (!loadReview(arg.pgn)) {
        // nicht lesbar oder ohne Züge: Eingabe mit Fehlermeldung zeigen statt einer kaputten Auswertung
        AN.state = "input";
        anInput();
        loadReview(arg.pgn);
        return;
      }
    } else if (AN.state === "input" || !AN.line) return anInput();
    anBoard();
  };
  function anInput() {
    $("#main").innerHTML =
      `<h1 class="page">Partie analysieren</h1><p class="sub">Füge eine Partie ein (PGN von Chess.com, Lichess oder aus dieser App). Dein Coach bewertet jeden Zug und zeigt dir die Wendepunkte.</p>
  <div class="stage"><div class="panel"><div class="pb">
   <textarea id="pgn" spellcheck="false" placeholder="1. e4 e5 2. Sf3 …  oder eine Stellung als FEN">${esc(AN.pgnText || "")}</textarea>
   <div class="row" style="margin-top:10px"><button id="ex">Beispiel: Opernpartie</button><button class="pri" id="go">Partie auswerten</button></div><p class="note" id="err"></p></div></div>
   <div class="panel"><div class="ph"><h2>Meine Partien</h2></div><div class="pb" style="display:grid;gap:6px">${P.games.length ? P.games.map((g, i) => `<button class="card" style="padding:10px" data-g="${i}"><b>${esc(g.res)} gegen ${esc(g.bot)} (${g.elo >= 3200 ? "max" : g.elo})</b><span class="note">${esc(g.date)} · du mit ${g.me === "w" ? "Weiß" : "Schwarz"}</span></button>`).join("") : '<p class="note">Noch keine Partien. Spiel eine Partie gegen den Computer, sie erscheint dann hier.</p>'}</div></div></div>`;
    $("#ex").onclick = () =>
      ($("#pgn").value =
        '[White "Paul Morphy"]\n[Black "Herzog Karl / Graf Isouard"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0');
    $("#go").onclick = () => {
      const t = $("#pgn").value.trim();
      if (!t) return;
      if (!loadReview(t)) return;
      anBoard();
    };
    $$("[data-g]").forEach(
      (b) =>
        (b.onclick = () => {
          const g = P.games[+b.dataset.g];
          AN.me = g.me;
          if (loadReview(g.pgn)) anBoard();
        }),
    );
  }
  function loadReview(text) {
    const ft = text.trim();
    if (/^[rnbqkpRNBQKP1-8]+(\/[rnbqkpRNBQKP1-8]+){7} [wb] /.test(ft)) {
      let ok = true;
      try {
        new Chess(ft);
      } catch (e) {
        ok = false;
        const er = $("#err");
        if (er) er.textContent = "Diese FEN ist ungültig: " + (e.message || e);
      }
      if (!ok) return false;
      const L = new Line(ft);
      AN.line = L;
      AN.headers = { White: "Weiß", Black: "Schwarz" };
      AN.state = "done";
      AN.engine = true;
      AN.pgnText = text;
      AN.retry = null;
      AN.tour = null;
      AN.run = (AN.run || 0) + 1;
      return true;
    }
    const c = new Chess();
    try {
      c.loadPgn(
        // deutsche Figurenbuchstaben nur im Zugteil übersetzen, nicht in Kopfzeilen und Kommentaren (sonst wird aus „Läufer Leo“ „Läufer Beo“)
        text.replace(/\[[^\]\n]*\]|\{[^}]*\}|\b([SLTD])(?=[a-h1-8x])|=([SLTD])\b/g, (m, a, pr) =>
          a || pr ? (a ? "" : "=") + { S: "N", L: "B", T: "R", D: "Q" }[a || pr] : m,
        ),
        { strict: false },
      );
    } catch (e) {
      const er = $("#err");
      if (er) er.textContent = "Diese PGN konnte ich nicht lesen: " + (e.message || e);
      return false;
    }
    const h = c.history({ verbose: true });
    if (!h.length) {
      const er = $("#err");
      if (er) er.textContent = "Keine Züge gefunden.";
      return false;
    }
    const L = new Line(h[0].before);
    for (const m of h) L.push(m.san);
    L.view = 0;
    AN.line = L;
    AN.tour = null;
    AN.headers = Object.fromEntries(Object.entries(c.getHeaders ? c.getHeaders() : {}).filter(([k, v]) => v && v !== "?"));
    AN.state = "running";
    AN.pgnText = text;
    AN.retry = null;
    AN.run = (AN.run || 0) + 1;
    runReview(AN.run);
    return true;
  }
  async function runReview(run) {
    await engReady;
    await bookP;
    const L = AN.line,
      res = [];
    for (let i = 0; i < L.fens.length; i++) {
      if (AN.run !== run) return;
      const b = new Chess(L.fens[i]);
      if (terminal(b)) continue;
      const q = await eng.go(L.fens[i], { depth: 8 });
      if (AN.run !== run) return;
      if (q.lines[0] && !L.evals[i]) {
        const sg = b.turn() === "w" ? 1 : -1,
          l = q.lines[0];
        L.evals[i] = { cp: sg * l.cp, mate: l.mate != null ? sg * l.mate : null };
      }
      if (route === "analysis" && line === L && (i % 6 === 0 || i === L.fens.length - 1)) {
        drawGraph();
        drawEval();
      }
    }
    // Gespeicherte Suche des stärksten Gegners für Stellung i (nur wenn er dort genau diesen Zug gespielt hat)
    const botSaved = (i, d) => {
      const sv = L.recs[i] ? botEvals.get(L.fens[i], d) : null;
      return sv && sv.pv[0] === C.uciOf(L.recs[i].move) ? sv : null;
    };
    // Mit vollem Netz etwas tiefer, aber nur wenn es keine Zeit kostet (gesparte Stellungen oder sehr schneller Rechner)
    const dBase = REVD[P.revDepth || "normal"],
      dR = dBase + eng.depthBonus(L.fens.filter((f, i) => botSaved(i, dBase + 1)).length / L.fens.length);
    // Das volle Netz rechnet pro Sekunde nur halb so viele Knoten wie lite. Damit die Auswertung nicht länger dauert:
    // Buchzüge am Anfang rechnet lite wie bisher (dort lautet die Einstufung ohnehin "Buch"), alle anderen Stellungen
    // das volle Netz mit einer Knotengrenze pro Stellung (eng.revNodes: so viel Rechenzeit, wie lite im Mittel braucht).
    let nBook = 0;
    while (nBook < L.recs.length && nBook < 30 && inBook(L.recs[nBook].fenAfter)) nBook++;
    for (let i = 0; i < L.fens.length; i++) {
      if (AN.run !== run) return;
      const b = new Chess(L.fens[i]);
      const t = terminal(b);
      // Züge des stärksten Gegners: seine eigene Suche zählt, wenn sie mindestens so tief war wie die eingestellte Tiefe
      const sv = t ? null : botSaved(i, dBase);
      if (t) res[i] = { lines: [t] };
      else if (sv) res[i] = { lines: [sv] };
      else {
        res[i] = await eng.go(
          L.fens[i],
          i < nBook ? { depth: dBase, multipv: 2, lite: true } : { depth: dR, multipv: 2, nodes: eng.revNodes(dR) },
        );
        // Flachere gespeicherte Suche: Sie zählt trotzdem, wenn die Auswertung hier selbst nicht tiefer gekommen ist
        const s2 = botSaved(i, 1);
        if (s2 && res[i].lines[0] && s2.depth >= res[i].lines[0].depth) res[i] = { lines: [s2] };
      }
      if (AN.run !== run) return;
      if (res[i].lines[0]) {
        const s = b.turn() === "w" ? 1 : -1,
          l = res[i].lines[0];
        L.evals[i] = { cp: s * l.cp, mate: l.mate != null ? s * l.mate : null };
      }
      if (i > 0) {
        const r = L.recs[i - 1];
        r.bl = res[i - 1].lines;
        r.al = res[i].lines[0];
        r.bestUci = r.bl[0]?.pv[0];
        if (r.bl[0] && r.al) {
          const cl = C.classify(r, i > 1 ? L.recs[i - 2].cls : null, i <= 30 && inBook(r.fenAfter));
          r.cls = cl.k;
          r.wb = cl.wb;
          r.wa = cl.wa;
          r.text = C.explain(r, cl, cl.k === "book" ? openingOf(L.fens.slice(0, i + 1)) : "");
          r.tip = C.tipFor(P.myElo, cl.k);
        }
      }
      if (route === "analysis" && line === L) {
        const p = $("#prog i");
        if (p) p.style.width = ((i + 1) / L.fens.length) * 100 + "%";
        if (i % 3 === 0 || i === L.fens.length - 1) {
          drawMoves();
          drawGraph();
          if (line.view <= i) showLine();
        }
      }
    }
    AN.state = "done";
    if (AN.me) {
      P.myPz = P.myPz || [];
      L.recs.forEach((r, i) => {
        if (i < 1 || r.move.color !== AN.me || !["mistake", "blunder", "miss"].includes(r.cls) || !r.bestUci) return;
        const prev = L.recs[i - 1];
        const fen = prev.fenBefore;
        if (P.myPz.some((x) => x.fen === fen)) return;
        P.myPz.push({
          fen,
          moves: [C.uciOf(prev.move), r.bestUci],
          rating: P.pzRating,
          themes: [],
          mine: true,
          id: "m" + Date.now() + i,
        });
      });
      P.myPz = P.myPz.slice(-60);
      save();
    }
    if (route === "analysis" && line === L) {
      anPanel();
      showLine();
      anNav();
    }
  }
  function anBoard() {
    line = AN.line;
    const h = AN.headers;
    $("#main").innerHTML = stageHTML('<div id="anp"></div>', {
      top: strip(h.Black || "Schwarz", "", "k", "#333", "b"),
      bottom: strip(h.White || "Weiß", "", "k", "#c9c2b0", "w"),
    });
    AN.var = null;
    mountBoard({
      canMove: (c) =>
        AN.retry != null ? !AN.retry.busy && c.turn() === AN.line.recs[AN.retry.i].move.color : AN.state === "done",
      onMove: (m) => (AN.retry != null ? retryMove() : explore()),
    });
    if (AN.me === "b") {
      board.orient = "b";
      $("#stTop").innerHTML = strip(h.White || "Weiß", "", "k", "#c9c2b0", "w");
      $("#stBot").innerHTML = strip(h.Black || "Schwarz", "", "k", "#333", "b");
    }
    anPanel();
    showLine();
    cur = {
      onNav: anNav,
      leave() {
        engTok++; // laufende und wartende Linien-Suchen sind ab jetzt veraltet
        if (AN.engine) {
          AN.engine = false;
          eng.stop();
        }
        if (AN.state === "running") {
          AN.run++;
          AN.state = "input";
        }
      },
    };
  }
  // Eigene Varianten: vom gezeigten Zug aus frei weiterziehen, Engine rechnet mit
  function explore() {
    const m = board.last;
    if (!AN.var) {
      const base = line.view;
      const L = new Line(line.fens[base]);
      AN.var = { base, line: L };
      line = L;
      if (!AN.engine) {
        AN.engine = true;
        const e = $("#engOn");
        if (e) e.checked = true;
      }
    } else if (!line.atEnd) {
      line.pop(line.fens.length - 1 - line.view);
    }
    line.push(m);
    showLine();
    anNav();
  }
  function backToGame() {
    if (!AN.var) return;
    const b = AN.var.base;
    AN.var = null;
    line = AN.line;
    nav(b);
  }
  function sideStats(col) {
    const rs = AN.line.recs.filter((r) => r.move.color === col && r.cls);
    const acc = rs.map((r) => C.accOf(Math.max(0, r.wb - r.wa)));
    const mean = acc.reduce((a, b) => a + b, 0) / (acc.length || 1),
      harm = acc.length / acc.reduce((a, b) => a + 1 / Math.max(b, 1), 0);
    const cnt = {};
    for (const r of rs) cnt[r.cls] = (cnt[r.cls] || 0) + 1;
    return { acc: acc.length ? (mean + harm) / 2 : 0, cnt };
  }
  function anPanel() {
    const h = AN.headers,
      el = $("#anp");
    if (!el) return;
    if (AN.state === "running") {
      el.innerHTML = `<div class="ph"><h2>Auswertung läuft …</h2></div><div class="pb"><div class="prog"><i style="width:0%"></i></div><p class="note">Du kannst schon durch die Züge blättern.</p></div><div class="pb" id="coach"></div><div class="moves" id="mv"></div>`;
      coach("Ich schaue mir die Partie an", "Jeder Zug wird mit Stockfish geprüft.");
      drawMoves();
      return;
    }
    if (!AN.line.recs.length) {
      el.innerHTML = `<div class="ph"><h2>Stellung analysieren</h2><button id="newAn" style="margin-left:auto">Neue</button></div><div class="pb" id="coach"></div>
   <div class="pb row" style="padding-top:0"><button id="threat">🔎 Was droht?</button><button id="flipB">⟲ Brett drehen</button></div>
   <div class="pb" style="padding-top:0"><label class="switch"><input type="checkbox" id="engOn" ${AN.engine ? "checked" : ""}> Engine-Linien anzeigen</label><div class="lines" id="lines" style="margin-top:6px"></div></div><div class="moves" id="mv"></div>`;
      $("#newAn").onclick = () => {
        AN.state = "input";
        AN.run++;
        go("analysis");
      };
      $("#threat").onclick = () => threat(line.fen, new Chess(line.fen).turn());
      $("#flipB").onclick = () => {
        board.flip();
      };
      $("#engOn").onchange = (e) => {
        AN.engine = e.target.checked;
        anEngine();
      };
      drawMoves();
      anNav();
      return;
    }
    const W = sideStats("w"),
      B = sideStats("b");
    const crit = AN.line.recs
      .map((r, i) => ({ i, d: (r.wb || 0) - (r.wa || 0) }))
      .filter((x) => x.d >= 10)
      .sort((a, b) => b.d - a.d)
      .slice(0, 3)
      .sort((a, b) => a.i - b.i);
    const opn = openingOf(AN.line.fens.slice(0, 31));
    el.innerHTML = `<div class="ph"><div><h2>Partie-Auswertung</h2>${opn ? `<span class="note">Eröffnung: ${esc(opn)}</span>` : ""}</div><button id="newAn" style="margin-left:auto">Neue</button></div>
  <div class="pb"><svg class="graph" id="graph"></svg></div>
  <div class="pb" style="padding-top:0"><div class="rev"><span></span><span class="h">${esc((h.White || "Weiß").slice(0, 12))}</span><span class="h">${esc((h.Black || "Schwarz").slice(0, 12))}</span>
   <span><b>Genauigkeit</b></span><b class="big" style="font-size:24px">${W.acc.toFixed(1)}</b><b class="big" style="font-size:24px">${B.acc.toFixed(1)}</b>
   ${C.ORDER.filter((k) => W.cnt[k] || B.cnt[k])
     .map(
       (k) =>
         `<span><i style="background:${C.CLS[k].c}">${C.CLS[k].s}</i>${C.CLS[k].t}</span><span style="color:${C.CLS[k].c};font-weight:800">${W.cnt[k] || 0}</span><span style="color:${C.CLS[k].c};font-weight:800">${B.cnt[k] || 0}</span>`,
     )
     .join("")}</div>
   ${
     crit.length
       ? `<p style="margin:12px 0 4px"><b>Wendepunkte:</b></p><div class="row">${crit
           .map((x) => {
             const r = AN.line.recs[x.i];
             return `<button data-i="${x.i + 1}">${Math.floor(+r.fenBefore.split(" ")[5])}${r.move.color === "w" ? "." : "…"} ${esc(C.de(r.move.san))} (−${Math.round(x.d)} %)</button>`;
           })
           .join("")}</div>`
       : ""
   }</div>
  ${recoHTML()}
  <div class="pb tourb" style="padding-bottom:0"><button class="pri big" id="tour">▶ Geführte Auswertung mit ${esc(CO().name)}</button></div>
  <div class="pb" id="coach"></div>
  <div class="pb row" style="padding-top:0"><button id="threat">🔎 Was droht?</button><button id="best">Besten Zug zeigen</button><button id="retry">Nochmal versuchen</button></div>
  <div class="pb row" style="padding-top:0"><button id="pErr">◀ Voriger Fehler</button><button id="nErr">Nächster Fehler ▶</button></div>
  <div class="pb" style="padding-top:0"><label class="switch"><input type="checkbox" id="engOn" ${AN.engine ? "checked" : ""}> Engine-Linien anzeigen</label><div class="lines" id="lines" style="margin-top:6px"></div></div>
  <div class="moves" id="mv"></div>`;
    $("#newAn").onclick = () => {
      AN.state = "input";
      AN.run++;
      go("analysis");
    };
    // Wendepunkte, Fehler-Knöpfe, Graph, Tour, bester Zug und Nochmal-Versuch meinen immer die Partie:
    // aus einer eigenen Variante vorher sauber zur Partie zurück (backToGame tut ohne Variante nichts)
    $$("#anp .row button[data-i]").forEach((b) => (b.onclick = () => (backToGame(), nav(+b.dataset.i))));
    $("#best").onclick = () => {
      backToGame();
      // im Nochmal-Versuch steht das Brett schon vor dem Zug: dann dessen besten Zug zeigen, nicht den des Zuges davor
      const k = AN.retry ? AN.retry.i : line.view - 1,
        r = AN.line.recs[k];
      if (r && r.bestUci) {
        AN.retry = null;
        line.view = k;
        showLine();
        board.setArrows([{ from: r.bestUci.slice(0, 2), to: r.bestUci.slice(2, 4), c: "#62a744" }]);
        drawMoves();
        coach(
          "Der beste Zug",
          `${C.de(C.pvSan(r.fenBefore, r.bl[0].pv, 1)[0].san)} – Idee: ${C.fmtLine(r.fenBefore, r.bl[0].pv, 6)}`,
        );
      }
    };
    $("#retry").onclick = startRetry;
    $("#tour").onclick = tourStep;
    $("#threat").onclick = () => threat(line.fen, new Chess(line.fen).turn());
    const errs = () =>
      AN.line.recs
        .map((r, i) =>
          ["inacc", "mistake", "blunder", "miss"].includes(r.cls) && (!AN.me || r.move.color === AN.me) ? i + 1 : 0,
        )
        .filter(Boolean);
    $("#nErr").onclick = () => {
      backToGame();
      const e = errs().find((i) => i > line.view);
      e ? nav(e) : toast("Keine weiteren Fehler");
    };
    $("#pErr").onclick = () => {
      backToGame();
      const e = errs()
        .reverse()
        .find((i) => i < line.view);
      e ? nav(e) : toast("Keine früheren Fehler");
    };
    $$("[data-nav]").forEach((b) => (b.onclick = () => (backToGame(), nav(+b.dataset.nav))));
    $$("[data-reco]").forEach((b) => (b.onclick = () => (b.dataset.reco === "pz" ? go("puzzles") : go("learn", b.dataset.reco))));
    $("#engOn").onchange = (e) => {
      AN.engine = e.target.checked;
      anEngine();
    };
    $("#graph").onclick = (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      backToGame();
      nav(Math.round(((e.clientX - r.left) / r.width) * (AN.line.fens.length - 1)));
    };
    drawGraph();
    drawMoves();
    anNav();
  }
  function tourStep() {
    backToGame();
    const bt = $("#tour");
    const T = AN.tour;
    if (!T || T.pos >= T.list.length) {
      const key = ["brilliant", "great", "mistake", "blunder", "miss"];
      const list = AN.line.recs
        .map((r, i) =>
          key.includes(r.cls) && (!AN.me || r.move.color === AN.me || ["mistake", "blunder"].includes(r.cls)) ? i + 1 : 0,
        )
        .filter(Boolean)
        .slice(0, 12);
      AN.tour = { list, pos: -1 };
      AN.retry = null; // ein offener Nochmal-Versuch gehört zu einer anderen Stellung
      const st = sideStats(AN.me || "w"),
        opn = openingOf(AN.line.fens.slice(0, 31));
      line.view = 0;
      showLine();
      drawMoves();
      drawGraph();
      coach(
        "Lass uns die Partie durchgehen",
        `${opn ? "Eröffnung: " + opn + ". " : ""}${AN.me ? "Deine" : "Die"} Genauigkeit${AN.me ? "" : " von Weiß"}: ${st.acc.toFixed(1)}. Ich zeige dir ${list.length ? list.length + " wichtige Momente" : "die Partie – es gab keine großen Fehler oder Glanzzüge"}.`,
        null,
        "",
        "review",
      );
      bt.textContent = list.length ? `Weiter ▶ (1/${list.length})` : "Fertig";
      if (!list.length) AN.tour.pos = 0;
      return;
    }
    T.pos++;
    if (T.pos < T.list.length) {
      nav(T.list[T.pos]);
      bt.textContent = T.pos + 1 < T.list.length ? `Weiter ▶ (${T.pos + 2}/${T.list.length})` : "Zusammenfassung ▶";
      if (innerWidth < 1000) $("#bd")?.scrollIntoView({ block: "start", behavior: "smooth" });
      return;
    }
    const col = AN.me || "w",
      bad = AN.line.recs.filter((r) => r.move.color === col && ["mistake", "blunder", "miss"].includes(r.cls)).length;
    coach(
      "Zusammenfassung",
      bad
        ? `${bad} ${bad === 1 ? "Fehler kostete" : "Fehler kosteten"} wichtige Punkte. Übe genau diese Stellungen unter Puzzles → „Meine Fehler üben“ und schau dir die Empfehlungen oben an.`
        : "Starke Partie ohne grobe Fehler! Spiel als Nächstes gegen einen etwas stärkeren Gegner.",
      null,
      `<p><button class="pri" id="tPz">🎯 Meine Fehler üben</button></p>`,
      bad ? "loss" : "win",
    );
    const tp = $("#tPz");
    if (tp) tp.onclick = () => go("puzzles", { mine: true });
    bt.textContent = "↺ Nochmal von vorn";
    AN.tour.pos = T.list.length;
  }
  function motif(r) {
    if (r.cls === "miss") return "pz";
    if (r.al && r.al.mate > 0) return "matt1";
    const rep = C.pvSan(r.fenAfter, r.al?.pv, 1)[0];
    if (rep) {
      const b = new Chess(r.fenAfter);
      b.move(rep.san);
      const t = b
        .board()
        .flat()
        .filter(
          (p) =>
            p &&
            p.color === r.move.color &&
            (p.type === "k" ? b.inCheck() : C.VAL[p.type] >= 3) &&
            b.attackers(p.square, rep.color).includes(rep.to),
        );
      if (t.length >= 2) return "gabel";
      if (rep.captured && C.VAL[rep.captured] >= 3) return "werte";
    }
    return "hope";
  }
  // Wo hat die Partie das Eröffnungsbuch verlassen, und was wäre üblich gewesen?
  function bookExit() {
    if (!LINES || !AN.line || AN.line.fens[0] !== START) return "";
    const col = AN.me || "w";
    const sans = AN.line.recs.map((r) => r.move.san);
    for (let i = 0; i < Math.min(sans.length, 30); i++) {
      const pre = sans.slice(0, i).join(" ");
      const cnt = {};
      for (const l of LINES) {
        const t = l[2];
        if (pre && !t.startsWith(pre + " ")) continue;
        const nx = (pre ? t.slice(pre.length + 1) : t).split(" ")[0];
        if (nx) cnt[nx] = (cnt[nx] || 0) + 1;
      }
      const keys = Object.keys(cnt);
      if (!keys.length) return "";
      if (cnt[sans[i]]) continue;
      const r = AN.line.recs[i];
      if (r.move.color !== col)
        return `<p class="note" style="margin:8px 0 0">📖 Dein Gegner hat in Zug ${Math.floor(+r.fenBefore.split(" ")[5])} das Eröffnungsbuch verlassen (${esc(C.de(sans[i]))}).</p>`;
      const best = keys
        .sort((a, b) => cnt[b] - cnt[a])
        .slice(0, 2)
        .map((x) => C.de(x));
      return `<p class="note" style="margin:8px 0 0">📖 In Zug ${Math.floor(+r.fenBefore.split(" ")[5])} hast du das Eröffnungsbuch verlassen: ${esc(C.de(sans[i]))}. Üblich ist ${esc(best.join(" oder "))}. <button data-nav="${i + 1}" style="min-height:32px;font-size:13px;padding:0 10px">Ansehen</button></p>`;
    }
    return "";
  }
  function recoHTML() {
    const col = AN.me || "w";
    const bad = AN.line.recs.filter((r) => r.move.color === col && ["mistake", "blunder", "miss"].includes(r.cls));
    if (!bad.length)
      return `<div class="pb" style="padding-top:0"><b>Was du lernen kannst:</b> <span class="note">${AN.me ? "Du hast keine groben Fehler gemacht" : "Keine groben Fehler von " + (col === "w" ? "Weiß" : "Schwarz")}. Stark!</span>${bookExit()}</div>`;
    const cnt = {};
    for (const r of bad) {
      const m = motif(r);
      cnt[m] = (cnt[m] || 0) + 1;
    }
    const why = {
      matt1: "Matt übersehen",
      gabel: "Gabel übersehen",
      werte: "Figur eingestellt",
      hope: "Drohung des Gegners übersehen",
      pz: "Taktik nicht genutzt",
    };
    const tgt = { matt1: "matt1", gabel: "gabel", werte: "werte", hope: "hope", pz: "pz" };
    return `<div class="pb" style="padding-top:0"><b>Was ${AN.me ? "du" : "Weiß"} lernen ${AN.me ? "kannst" : "kann"}:</b><div class="row" style="margin-top:6px">${Object.entries(
      cnt,
    )
      .sort((a, b) => b[1] - a[1])
      .map(([k, n]) => `<button data-reco="${tgt[k]}">${why[k]} (${n}×) → ${k === "pz" ? "Puzzles" : "Lektion"}</button>`)
      .join("")}</div>${bookExit()}</div>`;
  }
  function drawGraph() {
    const g = $("#graph");
    if (!g) return;
    const L = AN.line,
      n = L.fens.length - 1 || 1,
      w = g.clientWidth || 300,
      h = 90;
    const ys = L.fens.map((_, i) => {
      const e = L.evals[i];
      const p = e ? (e.mate != null ? (e.mate > 0 ? 100 : e.mate < 0 ? 0 : 50) : C.win(e.cp)) : 50;
      return h - (p / 100) * h;
    });
    let d = `M0 ${h} ` + ys.map((y, i) => `L${((i / n) * w).toFixed(1)} ${y.toFixed(1)}`).join(" ") + ` L${w} ${h}Z`;
    const dots = L.recs
      .map((r, i) =>
        r.cls && ["blunder", "mistake", "miss", "brilliant", "great"].includes(r.cls)
          ? `<circle cx="${(((i + 1) / n) * w).toFixed(1)}" cy="${ys[i + 1].toFixed(1)}" r="4" fill="${C.CLS[r.cls].c}" stroke="#fff" stroke-width="1"/>`
          : "",
      )
      .join("");
    g.setAttribute("viewBox", `0 0 ${w} ${h}`);
    g.innerHTML = `<path d="${d}" fill="#f2eee4"/><line x1="0" x2="${w}" y1="${h / 2}" y2="${h / 2}" stroke="#888" stroke-dasharray="3 3"/><line x1="${((L.view / n) * w).toFixed(1)}" x2="${((L.view / n) * w).toFixed(1)}" y1="0" y2="${h}" stroke="#3ea87a" stroke-width="2"/>${dots}`;
  }
  function anNav() {
    if (AN.var) {
      drawMoves();
      const n = line.fens.length - 1;
      coach(
        "Eigene Variante",
        `${n} ${n === 1 ? "Zug" : "Züge"} ab der Partiestellung. Zieh weiter, wie du willst – die Engine rechnet mit.`,
        null,
        `<p><button id="backG">⟲ Zurück zur Partie</button></p>`,
      );
      $("#backG").onclick = backToGame;
      anEngine();
      return;
    }
    drawMoves();
    drawGraph();
    const r = AN.line.recs[line.view - 1];
    AN.retry = null;
    if (r) recCoach(r);
    else if (!AN.line.recs.length)
      coach(
        "Stellung analysieren",
        "Die Engine zeigt dir unten die besten Züge. Zieh selbst auf dem Brett, um Varianten auszuprobieren.",
      );
    else
      coach(
        "Startstellung",
        "Klick auf einen Zug oder nutze die Pfeiltasten. Du kannst auch selbst auf dem Brett ziehen und eigene Varianten ausprobieren.",
      );
    const bad = r && ["inacc", "mistake", "blunder", "miss"].includes(r.cls);
    const rb = $("#retry");
    if (rb) rb.disabled = !bad;
    const bb = $("#best");
    if (bb) bb.disabled = !r || !r.bestUci || C.uciOf(r.move) === r.bestUci;
    if (r && bad && r.bestUci)
      board.setArrows([{ from: r.bestUci.slice(0, 2), to: r.bestUci.slice(2, 4), c: "#62a744", o: 0.75 }]);
    anEngine();
  }
  let engTok = 0,
    engLive = 0;
  async function anEngine() {
    const el = $("#lines");
    if (!el) return;
    el.innerHTML = "";
    // jede frühere Linien-Suche ist ab hier veraltet, auch wenn die Linien nur ausgeschaltet wurden
    const tok = ++engTok;
    if (engLive) eng.stop();
    if (!AN.engine || AN.state !== "done") return;
    const fen = line.fen;
    if (new Chess(fen).isGameOver()) return;
    // erst starten, wenn die Engine frei ist und nicht schon weitergeblättert wurde; sonst stauen sich Suchen bis Tiefe 30
    await eng.run(() => {});
    if (tok !== engTok) return;
    engLive++;
    await eng.go(fen, {
      depth: 30,
      multipv: 3,
      onInfo: (ls) => {
        if (tok !== engTok) return eng.stop(); // veraltete Suche beendet sich selbst
        const t = new Chess(fen).turn(),
          s = t === "w" ? 1 : -1;
        if (ls[0] && line && line.fen === fen) setEval(line.view, ls[0], t);
        el.innerHTML =
          ls
            .map((l) => {
              const e = { cp: s * l.cp, mate: l.mate != null ? s * l.mate : null };
              return `<div data-u="${l.pv[0]}"><b class="${(e.mate != null ? e.mate < 0 : e.cp < 0) ? "n" : ""}">${C.evalTxt(e)}</b><span>${esc(C.fmtLine(fen, l.pv, 8))}</span></div>`;
            })
            .join("") + `<span class="note">Tiefe ${ls[0]?.depth || ""}</span>`;
        el.onclick = (e) => {
          const d = e.target.closest("[data-u]");
          if (d) {
            const u = d.dataset.u;
            board.setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), c: "#4a86e0" }]);
          }
        };
      },
    });
    engLive--;
  }
  function startRetry() {
    backToGame();
    // läuft schon ein Versuch, dann denselben Zug neu starten (sonst wandert jeder Klick einen Zug weiter zurück)
    const i = AN.retry ? AN.retry.i : line.view - 1,
      r = AN.line.recs[i];
    if (!r) return;
    line.view = i;
    showLine();
    drawMoves();
    AN.retry = { i, busy: false, tries: 0 };
    coach(
      "Nochmal versuchen",
      `Finde einen besseren Zug als ${C.de(r.move.san)}. ${r.move.color === "w" ? "Weiß" : "Schwarz"} ist am Zug.`,
    );
  }
  async function retryMove() {
    const R = AN.retry,
      r = AN.line.recs[R.i],
      m = board.last;
    R.busy = true;
    R.tries++;
    if (C.uciOf(m) === r.bestUci) {
      sound("good");
      coach("Genau! ★", "Das ist der beste Zug. Idee: " + C.fmtLine(r.fenBefore, r.bl[0].pv, 6));
      return; // R.busy bleibt gesetzt: Brett zeigt den gefundenen Zug und bleibt gesperrt, bis man weiterblättert
    }
    if (C.uciOf(m) === C.uciOf(r.move)) {
      sound("bad");
      coach("Das war der Partiezug", "Such nach etwas Besserem.");
      await sleep(700);
      if (!board || !line) return;
      showLine();
      R.busy = false;
      return;
    }
    coach("Moment …", "Ich prüfe deinen Zug.");
    const a = await eng.go(board.fen, { depth: 13 });
    const l = a.lines[0];
    const cp = l ? -l.cp : 0;
    const drop = C.win(r.bl[0].cp) - C.win(cp);
    if (drop <= 5) {
      sound("good");
      coach("Gut gefunden! ✓", `Fast so stark wie der beste Zug (${C.de(C.pvSan(r.fenBefore, [r.bestUci], 1)[0].san)}).`);
    } else {
      sound("bad");
      coach(
        "Noch nicht ganz",
        R.tries >= 2
          ? `Tipp: Schau dir ${C.AKK[C.pvSan(r.fenBefore, [r.bestUci], 1)[0].piece]} an.`
          : "Dieser Zug ist auch nicht viel besser. Versuch es nochmal.",
      );
      await sleep(800);
      if (!board || !line) return;
      if (AN.retry === R) {
        line.view = R.i;
        showLine();
        R.busy = false;
      }
    }
  }

  /* ---------- Eröffnungen ---------- */
  // Wiederholung in wachsenden Abständen: 1, 3, 7, 14, 30 Tage
  const DAY = 86400000,
    GAPS = [1, 3, 7, 14, 30];
  function opState(id) {
    const v = P.openings[id];
    if (!v) return null;
    return v === true ? { n: 1, last: 0 } : v;
  }
  // Kurse: Kapitelinhalte aus js/courses_w.js und js/courses_b.js. Ohne Kurs (leeres Objekt) gilt die alte Einzelvariante.
  const COURSES = { ...COURSES_W, ...COURSES_B };
  function crs(id) {
    const c = COURSES[id];
    return c && Array.isArray(c.chapters) && c.chapters.length ? c : null;
  }
  function opDue(id) {
    const c = crs(id);
    if (c && c.chapters.some((k) => chDue(id, k.id))) return true;
    const s = opState(id);
    if (c && s && c.chapters.some((k) => (chSt(id, k.id) || {}).n)) return false; // im Kurs gelten die Kapitelstände
    return s && Date.now() - s.last >= GAPS[Math.min(s.n, GAPS.length) - 1] * DAY;
  }
  const OP = { sel: null, mode: "view", idx: 0, mist: 0, line: null, courses: COURSES };
  const allOps = () => [...OPENINGS, ...TRAPS.map((t) => ({ ...t, trap: true, level: "Falle" }))];
  VIEWS.openings = async (arg) => {
    if (arg) {
      OP.sel = allOps().find((o) => o.id === arg) || null;
      OP.mode = "view";
    }
    if (!OP.sel) return opList();
    await Promise.all([bookP, linesP]);
    if (route !== "openings" || !OP.sel) return;
    if (crs(OP.sel.id)) ocOverview();
    else opDetail();
    OP.shown = (OP.shown || 0) + 1;
  };
  const STEPS = [
    ["read", "Idee verstehen"],
    ["watch", "Züge ansehen"],
    ["quiz", "Quiz: Warum?"],
    ["prac", "Auswendig üben"],
    ["var", "Abweichungen"],
    ["play", "Selbst spielen"],
  ];
  const opc = (id) => (P.opc = P.opc || {})[id] || (P.opc[id] = {});
  function opStep(id, k) {
    const s = opc(id);
    if (s[k]) return;
    s[k] = true;
    dg("l");
    save();
    const ST = stepsOf(id),
      me = ST.find(([x]) => x === k);
    const n = ST.filter(([x]) => s[x]).length;
    renderSteps();
    if (!me) return;
    if (n === ST.length) {
      toast(crs(id) ? "Alle Lernschritte dieses Kurses geschafft!" : "🎓 Eröffnung gemeistert!");
      activity();
    } else toast("✓ Lernschritt geschafft: " + me[1]);
  }
  function fitsMe(id) {
    const m = OPMETA[id];
    return m && P.myElo >= m.elo[0] && P.myElo <= m.elo[1];
  }
  function repHTML() {
    const R0 = REPERTOIRE.find((r) => P.myElo < r.max) || REPERTOIRE[REPERTOIRE.length - 1];
    const RO = P.recOps;
    const R = RO ? { ...R0, w: RO.w, e4: RO.e4, d4: RO.d4, title: "aus deiner Einstufung", alt: null } : R0;
    const O = (id) => OPENINGS.find((o) => o.id === id);
    const c = (lbl, [id, why]) => {
      const o = O(id);
      return o
        ? `<button class="card rep" data-o="${id}"><span class="pill">${lbl}</span><h3>${esc(o.name)}</h3><p>${esc(why)}</p></button>`
        : "";
    };
    return `<div class="panel" style="margin-bottom:6px"><div class="pb"><div class="row" style="align-items:center;margin-bottom:4px"><h3>Dein Repertoire <span class="note">(${esc(R.title)})</span></h3><label class="note" style="margin-left:auto">Meine Elo <input id="repElo" type="number" value="${P.myElo}" step="100" min="100" max="3000" style="width:6em;min-height:36px"></label></div><p class="note" style="margin:0 0 10px;font-size:15px">${esc(R.tip)}</p>
   <div class="grid">${c("Mit Weiß", R.w)}${c("Schwarz gegen 1.e4", R.e4)}${c("Schwarz gegen 1.d4", R.d4)}${R.alt ? c("Alternative mit Weiß", R.alt) : ""}</div>
   <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">Empfehlungen für alle Spielstärken</summary><div class="reptab">${REPERTOIRE.map((r) => `<div><b>${esc(r.title)}</b><span>Weiß: ${esc(O(r.w[0]).name)}${r.alt ? " (oder " + esc(O(r.alt[0]).name) + ")" : ""}</span><span>Gegen 1.e4: ${esc(O(r.e4[0]).name)}</span><span>Gegen 1.d4: ${esc(O(r.d4[0]).name)}</span><small class="note">${esc(r.tip)}</small></div>`).join("")}</div></details>
   <p class="note" style="margin:10px 0 0">Jede Eröffnung ist ein Kurs mit Lernschritten: Ideen lesen, Kapitel durchspielen, aus dem Gedächtnis üben, Fallen, Quiz und gemischtes Training.</p></div></div>`;
  }
  function opList() {
    const card = (o) => {
      const m = OPMETA[o.id],
        cc = crs(o.id),
        s = o.level === "Falle" && !cc ? null : (P.opc || {})[o.id] || {},
        ST = stepsOf(o.id),
        n = s ? ST.filter(([x]) => s[x]).length : 0,
        pct = s ? ocPct(o.id) : 0;
      const dr = (P.drill || {})[o.id];
      return `<button class="card opc" data-o="${o.id}">${miniBoard(fenAfter(o.moves), o.side === "b" ? "b" : "w")}<div><div class="meta" style="margin:0">${dr ? `<span class="pill" style="background:rgba(74,134,224,.25)">🏋️ ${mastery(o.id)} %</span>` : ""}<span class="pill">${esc(o.level)}</span>${m ? `<span class="pill">Elo ${m.elo[0]}–${m.elo[1] >= 3000 ? "∞" : m.elo[1]}</span>` : ""}${fitsMe(o.id) ? '<span class="pill ok">passt zu dir</span>' : ""}${P.openings[o.id] ? (opDue(o.id) ? '<span class="pill" style="background:#e8a33a;color:#fff">Wiederholen</span>' : '<span class="pill ok">✓ sitzt ' + opState(o.id).n + "×</span>") : ""}</div><h3>${esc(o.name)}</h3><p>${esc(o.idea)}</p>${m ? `<p class="note" style="margin:0">Stil: ${esc(m.style)}</p>` : ""}${s ? `<div class="prog" style="margin-top:8px"><i style="width:${pct}%"></i></div><small class="note oc-cardp"><b>${pct} %</b> · ${cc ? `${cc.chapters.filter((k) => (chSt(o.id, k.id) || {}).n).length} von ${cc.chapters.length} Kapiteln sitzen` : `${n}/${ST.length} Lernschritte`}</small>` : ""}</div></button>`;
    };
    $("#main").innerHTML =
      `<h1 class="page">Eröffnungen</h1><p class="sub">Lerne die Ideen, sieh dir die Züge an und übe sie, bis sie sitzen. Fang mit einer Eröffnung pro Farbe an.</p>${repHTML()}
  <div class="card drillc" style="cursor:default;margin-top:14px"><div><h3>🏋️ Repertoire-Drill</h3><p>Zufällige Eröffnungen aus deinem Repertoire, aus dem Gedächtnis gespielt. Schwache Linien kommen öfter dran, bis alles sitzt.</p></div><button class="pri" id="drill" style="min-width:200px">Drill starten</button></div>
  <div class="sec">Für Weiß</div><div class="grid">${OPENINGS.filter((o) => o.side === "w")
    .map(card)
    .join("")}</div>
  <div class="sec">Für Schwarz</div><div class="grid">${OPENINGS.filter((o) => o.side === "b")
    .map(card)
    .join("")}</div>
  <div class="sec">Fallen, die du kennen musst</div><div class="grid">${TRAPS.map((t) => card({ ...t, level: "Falle" })).join("")}</div>`;
    $$("[data-o]").forEach((b) => (b.onclick = () => go("openings", b.dataset.o)));
    $("#drill").onclick = drillNext;
    $("#repElo").onchange = (e) => {
      P.myElo = Math.max(100, Math.min(3000, +e.target.value || 1000));
      save();
      opList();
    };
  }
  function opDetail() {
    const o = OP.sel,
      mv = o.moves.split(" ");
    line = new Line();
    OP.line = line;
    OP.mode = "view";
    OP.quiz = null;
    for (const s of mv) line.push(s);
    line.view = 0;
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><button id="opBack" aria-label="Zurück">←</button><h2>${esc(o.name)}</h2></div>
   ${o.trap ? "" : '<div class="pb steps" id="steps"></div>'}
   <div class="pb"><p style="margin:0 0 8px">${esc(o.idea)}</p>${o.plans ? `<b style="font-size:14px">Pläne</b><ul style="margin:4px 0 0;padding-left:20px;font-size:15px">${o.plans.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
   ${OPMETA[o.id] ? `<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700;font-size:14px">⚠ Typische Fehler in dieser Eröffnung</summary><ul style="margin:4px 0 0;padding-left:20px;font-size:15px">${OPMETA[o.id].mistakes.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></details><p class="note" style="margin:6px 0 0">Geeignet für Elo ${OPMETA[o.id].elo[0]}–${OPMETA[o.id].elo[1] >= 3000 ? "Weltklasse" : OPMETA[o.id].elo[1]} · Stil: ${esc(OPMETA[o.id].style)}</p>` : ""}</div>
   <div class="pb" id="coach"></div>
   <div class="pb row oact" style="padding-top:0"><button class="pri" id="opNext">Nächster Zug ▶</button><button id="opPrac">Üben</button>${o.trap ? "" : '<button id="opQuiz">🧠 Quiz</button><button id="opVar">Abweichungen üben</button>'}</div>
   <div class="pb" style="padding-top:0"><label class="switch"><input type="checkbox" id="opHelp" ${(P.opHelp ?? !opc(o.id).prac) ? "checked" : ""}> 🟢 Hilfspfeile beim Üben (zeigen den nächsten Zug)</label></div>
   ${
     (OPTRAPS[o.id] || []).length
       ? `<div class="pb" style="padding-top:0"><b style="font-size:14px">🪤 Fallen, die zu dieser Eröffnung gehören</b><div class="row" style="margin-top:6px">${OPTRAPS[
           o.id
         ]
           .map((t) => {
             const x = TRAPS.find((y) => y.id === t);
             return x ? `<button data-trap="${t}" style="font-size:14px">${esc(x.name)}</button>` : "";
           })
           .join("")}</div></div>`
       : ""
   }
   <div class="pb" style="padding-top:0"><b style="font-size:14px">Bekannte Fortsetzungen (Eröffnungsbuch)</b><div class="explorer" id="exp"></div></div>
   <div class="moves" id="mv"></div>`,
      { evalbar: false, top: "", bottom: "" },
    );
    mountBoard({
      canMove: (c) => (OP.mode === "practice" ? !OP.busy && line.atEnd && c.turn() === o.side : OP.mode === "free"),
      onMove: opMove,
    });
    board.orient = o.side;
    showLine();
    drawMoves();
    opInfo();
    opArrow();
    if (!o.trap) {
      renderSteps();
      opStep(o.id, "read");
    }
    OP.help = $("#opHelp").checked;
    $("#opHelp").onchange = (e) => {
      OP.help = e.target.checked;
      P.opHelp = OP.help;
      save();
      if (!OP.help && OP.mode === "practice") board.setArrows([]);
      opArrow();
    };
    const qb = $("#opQuiz");
    if (qb) qb.onclick = () => opQuiz();
    $$("[data-trap]").forEach((x) => (x.onclick = () => go("openings", x.dataset.trap)));
    $("#opBack").onclick = () => {
      OP.sel = null;
      OP.drill = false;
      go("openings");
    };
    $("#opNext").onclick = () => {
      if (OP.mode !== "view") {
        opDetail();
        return;
      }
      nav(line.view + 1);
    };
    $("#opPrac").onclick = () => {
      if (OP.mode === "practice") {
        const exp = OP.target[line.recs.length];
        if (!exp || OP.busy) return;
        const em = new Chess(line.fen).move(exp);
        board.setArrows([{ from: em.from, to: em.to, c: "#4a86e0" }]);
        OP.mist++;
        coach("Tipp", `Zieh ${C.AKK[em.piece] || "die Figur"} von ${em.from} nach ${em.to}.`);
        return;
      }
      opPractice(mv);
    };
    const vb = $("#opVar");
    if (vb)
      vb.onclick = () => {
        const fam = o.family,
          first = mv.slice(0, 2).join(" ");
        const dv = (s) => {
          let d = 0;
          while (d < s.length && s[d] === mv[d]) d++;
          return d;
        };
        const cand = LINES.filter((l) => {
          if (!BOOK.names[l[1]].startsWith(fam) || !l[2].startsWith(first)) return false;
          const s = l[2].split(" ");
          const d = dv(s);
          return s.length >= 6 && d < s.length && s.length >= d + 3;
        });
        if (!cand.length) return toast("Keine Varianten gefunden");
        const pick = cand[Math.floor(Math.random() * cand.length)];
        opPractice(pick[2].split(" "), BOOK.names[pick[1]]);
      };
    cur = {
      onNav() {
        drawMoves();
        opInfo();
        opArrow();
      },
    };
  }
  const OPTRAPS = {
    italienisch: ["legal", "friedliver", "schaefer"],
    zweispringer: ["friedliver", "schaefer"],
    vierspringer: ["legal", "schaefer"],
    schottisch: ["schaefer"],
    wiener: ["schaefer"],
    spanisch: ["schaefer"],
    damengambit: ["elefant", "englund"],
    london: ["englund"],
    slawisch: ["elefant"],
    caro: ["schaefer"],
    skandinavisch: ["schaefer"],
  };
  function renderSteps() {
    const el = $("#steps");
    if (!el || !OP.sel) return;
    const s = opc(OP.sel.id),
      cc = crs(OP.sel.id),
      ST = stepsOf(OP.sel.id);
    const next = ST.find(([k]) => !s[k]);
    const HINT = cc
      ? {
          read: "lies Einleitung und Leitideen.",
          watch: "spiel jedes Kapitel einmal bis zum Ende durch.",
          prac: "spiel jedes Kapitel ohne Hilfspfeile fehlerfrei aus dem Gedächtnis.",
          trap: "spiel die Fallen im Reiter „Fallen“ durch.",
          quiz: "beantworte im Reiter „Quiz“ mindestens 70 % der Fragen richtig.",
          var: "löse im gemischten Training drei Aufgaben fehlerfrei.",
        }
      : {
          read: "lies die Idee unten.",
          watch: "klick dich mit „Nächster Zug“ bis zum Ende.",
          quiz: "starte das Quiz und erkläre die Züge.",
          prac: "spiel die Hauptvariante fehlerfrei mit „Üben“.",
          var: "übe eine Abweichung des Gegners fehlerfrei.",
          play: "spiel ab der Endstellung gegen den Computer weiter.",
        };
    const pct = ocPct(OP.sel.id);
    el.innerHTML = `<div class="stepper">${ST.map(([k, t], i) => `<span class="${s[k] ? "ok" : next && next[0] === k ? "nx" : ""}" title="${t}"><i>${s[k] ? "✓" : i + 1}</i><small>${t}</small></span>`).join("")}</div>${cc ? `<div class="oc-pct"><div class="prog"><i style="width:${pct}%"></i></div><b>${pct} %</b></div>` : ""}${next ? `<p class="note" style="margin:6px 0 0">Nächster Schritt: <b>${next[1]}</b> – ${HINT[next[0]]}</p>` : `<p class="note" style="margin:6px 0 0">${cc ? "Alle Lernschritte geschafft. Fällige Kapitel wiederholst du über den großen Knopf." : "🎓 Alle Schritte geschafft. Wiederhole die Eröffnung ab und zu, damit sie sitzt."}</p>`}`;
  }
  // Quiz: Warum wird dieser Zug gespielt? Drei Antworten, eine stimmt.
  function opQuiz() {
    const o = OP.sel,
      mv = o.moves.split(" "),
      notes = o.notes || {};
    const qs = Object.keys(notes)
      .map(Number)
      .filter((i) => i < mv.length)
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    if (qs.length < 2) return toast("Für diese Eröffnung gibt es noch kein Quiz.");
    const pool = [];
    const pc = (s) => (/^[NBRQK]/.test(s) ? s[0] : s.startsWith("O-O") ? "O" : "p");
    for (const x of OPENINGS)
      if (x.id !== o.id) {
        const xm = x.moves.split(" ");
        for (const [k, t] of Object.entries(x.notes || {})) pool.push({ t, s: xm[k] || "" });
      }
    OP.mode = "quiz";
    const Q = { qs, k: 0, score: 0 };
    OP.quiz = Q;
    $("#opNext").textContent = "Zurück zum Ansehen";
    const ask = () => {
      if (OP.quiz !== Q) return;
      if (Q.k >= Q.qs.length) {
        const ok = Q.score >= Math.ceil(Q.qs.length * 0.7);
        OP.mode = "view";
        $("#opNext").textContent = "Nächster Zug ▶";
        coach(
          ok ? "Quiz bestanden! 🎉" : "Quiz vorbei",
          `${Q.score} von ${Q.qs.length} richtig.${ok ? "" : " Lies die Erklärungen nochmal und versuch es erneut."}`,
          null,
          `<p><button class="pri" id="qAgain">Nochmal</button></p>`,
          ok ? "quizOk" : "quizFail",
        );
        $("#qAgain").onclick = () => opQuiz();
        if (ok) opStep(o.id, "quiz");
        return;
      }
      const i = Q.qs[Q.k];
      line.view = i;
      showLine();
      drawMoves();
      const c = new Chess(line.fens[i]),
        m = c.move(mv[i]);
      board.setArrows([{ from: m.from, to: m.to, c: "#e8a33a" }]);
      const right = notes[i];
      const wrong = [];
      const cand = pool.filter((x) => pc(x.s) !== pc(mv[i]) && x.t !== right && !/Zentrum/.test(x.t));
      let g = 0;
      while (wrong.length < 2 && g++ < 200) {
        const t = cand[Math.floor(Math.random() * cand.length)]?.t;
        if (t && !wrong.includes(t)) wrong.push(t);
      }
      const opts = [right, ...wrong].sort(() => Math.random() - 0.5);
      coach(
        `Frage ${Q.k + 1} von ${Q.qs.length}: Warum ${C.de(m.san)}?`,
        "Wähle die richtige Erklärung für den markierten Zug.",
        null,
        `<div class="quiz">${opts.map((t, j) => `<button data-q="${j}">${esc(t)}</button>`).join("")}</div>`,
      );
      $$("[data-q]").forEach(
        (btn) =>
          (btn.onclick = async () => {
            if (Q.lock) return;
            Q.lock = true;
            const ok = opts[+btn.dataset.q] === right;
            btn.classList.add(ok ? "qok" : "qno");
            if (!ok)
              $$("[data-q]").forEach((x) => {
                if (opts[+x.dataset.q] === right) x.classList.add("qok");
              });
            sound(ok ? "good" : "bad");
            if (ok) Q.score++;
            await sleep(ok ? 900 : 2200);
            Q.lock = false;
            Q.k++;
            ask();
          }),
      );
    };
    ask();
  }
  function autoNote(r) {
    const d = C.describeMove(r.move, r.fenBefore);
    const n = openingOf([r.fenAfter]);
    return (d ? C.de(r.move.san) + " " + d + "." : "") + (n ? (d ? " " : "") + "Name der Stellung: " + n + "." : "");
  }
  // Hilfspfeile: beim Ansehen zeigt ein Pfeil den nächsten Zug, beim Üben (zuschaltbar) den erwarteten eigenen Zug
  function opArrow() {
    if (!board || !OP.sel) return;
    if (OP.mode === "view") {
      const r = line.recs[line.view];
      board.setArrows(r ? [{ from: r.move.from, to: r.move.to, c: r.move.color === "w" ? "#4a86e0" : "#e8a33a", o: 0.75 }] : []);
      return;
    }
    if (OP.mode === "practice") {
      board.setArrows([]);
      const exp = OP.target[line.recs.length];
      if (!OP.help || !exp || OP.busy || new Chess(line.fen).turn() !== OP.sel.side) {
        return;
      }
      try {
        const m = new Chess(line.fen).move(exp);
        board.setArrows([{ from: m.from, to: m.to, c: "#3ea87a", o: 0.6 }]);
        OP.usedHelp = true;
      } catch {}
    }
  }
  function opInfo() {
    if (OP.mode === "quiz") return;
    const o = OP.sel,
      i = line.view - 1;
    const n = openingOf(line.fens.slice(0, line.view + 1));
    if (OP.mode === "view") {
      const r = line.recs[i];
      if (!r) coach("Los geht’s", "Klick auf „Nächster Zug“ und lies zu jedem wichtigen Zug die Erklärung.");
      else
        coach(
          `${Math.floor(+r.fenBefore.split(" ")[5])}${r.move.color === "w" ? "." : "…"} ${C.de(r.move.san)}`,
          (o.notes && o.notes[i]) || autoNote(r),
        );
      if (i >= 0 && line.atEnd && !o.trap) {
        opStep(o.id, "watch");
      }
      if (i >= 0 && line.atEnd && !o.trap)
        coach(
          "Ende der Hauptvariante",
          "Jetzt üben: Du spielst die Züge selbst, der Computer antwortet. Oder lass dir eine zufällige Nebenvariante geben.",
        );
    }
    explorer();
  }
  function explorer() {
    const el = $("#exp");
    if (!el || !LINES) return;
    if (OP.mode === "practice" || OP.mode === "quiz") {
      el.innerHTML = '<p class="note" style="margin:6px 0">Beim Üben ausgeblendet, sonst wäre es zu leicht.</p>';
      return;
    }
    const sans = line.recs.slice(0, line.view).map((r) => r.move.san),
      pre = sans.join(" ");
    const next = {};
    for (const l of LINES) {
      const t = l[2];
      if (pre && !t.startsWith(pre + " ")) continue;
      const rest = (pre ? t.slice(pre.length + 1) : t).split(" ");
      if (!rest[0]) continue;
      const k = rest[0];
      next[k] = next[k] || { n: 0, name: BOOK.names[l[1]], len: 99 };
      next[k].n++;
      if (rest.length < next[k].len) {
        next[k].len = rest.length;
        next[k].name = BOOK.names[l[1]];
      }
    }
    const arr = Object.entries(next)
      .sort((a, b) => b[1].n - a[1].n)
      .slice(0, 8);
    el.innerHTML = arr.length
      ? arr
          .map(
            ([k, v]) => `<button data-s="${esc(k)}"><b>${esc(C.de(k))}</b><small>${esc(v.name)} · ${v.n} Var.</small></button>`,
          )
          .join("")
      : '<p class="note">Hier endet das Eröffnungsbuch.</p>';
    el.onclick = (e) => {
      const b = e.target.closest("[data-s]");
      if (!b) return;
      if (OP.mode === "practice") return;
      OP.mode = "free";
      line.fens.length = line.view + 1;
      line.recs.length = line.view;
      line.push(b.dataset.s);
      showLine(true);
      drawMoves();
      opInfo();
      coach(C.de(b.dataset.s), openingOf(line.fens) || "");
    };
  }
  async function opMove() {
    const o = OP.sel;
    if (OP.mode === "free") {
      line.fens.length = line.view + 1;
      line.recs.length = line.view;
      line.push(board.last);
      showLine();
      drawMoves();
      explorer();
      const n = openingOf(line.fens);
      coach(C.de(board.last.san), inBook(line.fen) ? n || "Buchzug" : "Dieser Zug steht nicht im Eröffnungsbuch.");
      return;
    }
    const exp = OP.target[line.recs.length];
    const m = board.last;
    if (m.san !== exp) {
      sound("bad");
      OP.mist++;
      OP.busy = true;
      board.setMarks({ [m.to]: "bad" });
      const c = new Chess(line.fen),
        em = c.move(exp);
      coach(
        "Nicht der Buchzug",
        OP.wrongHere ? `Richtig ist ${C.de(exp)}.` : "Probier es nochmal. Denk an die Idee der Eröffnung.",
      );
      if (OP.wrongHere) board.setArrows([{ from: em.from, to: em.to, c: "#4a86e0" }]);
      OP.wrongHere = true;
      await sleep(700);
      if (!board || !line) return;
      board.setMarks({});
      showLine();
      if (OP.wrongHere && OP.mist) board.setArrows(OP.wrongHere ? [{ from: em.from, to: em.to, c: "#4a86e0", o: 0.5 }] : []);
      OP.busy = false;
      return;
    }
    OP.wrongHere = false;
    line.push(m);
    sound("good");
    showLine();
    drawMoves();
    const i = line.recs.length - 1;
    coach("Richtig ✓", (OP.notes && OP.notes[i]) || autoNote(line.recs[i]));
    await opAuto();
  }
  async function opAuto() {
    const o = OP.sel;
    while (line.recs.length < OP.target.length && new Chess(line.fen).turn() !== o.side) {
      OP.busy = true;
      await sleep(500);
      if (!board || !line) return;
      const m = line.push(OP.target[line.recs.length]);
      showLine(true);
      drawMoves();
      playSound(m, new Chess(line.fen));
      const n = OP.notes && OP.notes[line.recs.length - 1];
      if (OP.dev && OP.dev.i === line.recs.length - 1)
        coach(
          `Abweichung: ${C.de(m.san)}`,
          `Hier verlässt der Gegner die Hauptvariante${OP.dev.main ? " (dort kommt " + C.de(OP.dev.main) + ")" : ""}. Merke dir die richtige Antwort darauf – genau solche Züge kommen in echten Partien.`,
        );
      else if (n) coach(`Gegner: ${C.de(m.san)}`, n);
    }
    OP.busy = false;
    opArrow();
    if (line.recs.length >= OP.target.length) {
      const ok = OP.mist === 0 && !OP.help;
      sound("good");
      coach(
        ok ? "Perfekt! 🎉" : "Geschafft!",
        ok
          ? "Alle Züge richtig. Übe morgen nochmal, dann sitzt es."
          : OP.help
            ? "Mit Hilfspfeilen durchgespielt. Jetzt schalte die Hilfspfeile aus und spiel die Züge aus dem Gedächtnis. Erst dann zählt der Lernschritt."
            : `Mit ${OP.mist} Fehler${OP.mist > 1 ? "n" : ""}. Übe die Variante gleich nochmal.`,
        null,
        `<p class="tip">${esc(OP.name || OP.sel.name)}</p><p><button class="pri" id="opPlay">Ab hier gegen den Computer weiterspielen</button></p>`,
      );
      if (OP.drill && !o.trap && !OP.help) {
        const d = (P.drill = P.drill || {})[o.id] || { n: 0, ok: 0 };
        d.n++;
        if (ok) d.ok++;
        P.drill[o.id] = d;
        save();
        dg("l");
        const bb = $("#coach .bubble");
        if (bb)
          bb.insertAdjacentHTML(
            "beforeend",
            `<p class="note">Beherrschung ${esc(o.name)}: <b>${mastery(o.id)} %</b></p><p><button class="pri" id="drillNx">🏋️ Nächste Drill-Aufgabe</button></p>`,
          );
        const nx = $("#drillNx");
        if (nx) nx.onclick = drillNext;
      }
      if (ok && !o.trap) {
        opStep(o.id, OP.isVar ? "var" : "prac");
        (P.oprev = P.oprev || {})[o.id] = Date.now();
        save();
      }
      const pb = $("#opPlay");
      if (pb)
        pb.onclick = () => {
          if (!o.trap) opStep(o.id, "play");
          const L = new Line();
          for (const r of line.recs) L.push(r.move.san);
          const bi = BOTS.findIndex((b) => b.e >= P.myElo);
          G = { line: L, me: o.side, bot: BOTS[bi < 0 ? 3 : bi], coach: true, over: false, id: Date.now(), pre: null, hint: 0 };
          go("play");
          if (new Chess(L.fen).turn() !== o.side) botTurn();
        };
      if (!OP.isVar && !OP.help) {
        const s = opState(o.id) || { n: 0, last: 0 };
        P.openings[o.id] = { n: ok ? s.n + 1 : Math.max(1, s.n), last: Date.now() };
        save();
        activity();
      }
    }
  }
  function mastery(id) {
    const d = (P.drill || {})[id];
    if (!d) return 0;
    return Math.round((100 * d.ok) / (d.n + 1));
  }
  function drillPool() {
    const R = P.recOps || REPERTOIRE.find((r) => P.myElo < r.max) || REPERTOIRE[REPERTOIRE.length - 1];
    const ids = new Set([R.w[0], R.e4[0], R.d4[0]]);
    for (const id of Object.keys(P.opc || {})) if (OPENINGS.some((o) => o.id === id)) ids.add(id);
    return [...ids].filter((id) => OPENINGS.some((o) => o.id === id));
  }
  async function drillNext() {
    const pool = drillPool();
    const w = pool.map((id) => 1.2 - mastery(id) / 100);
    let r = Math.random() * w.reduce((a, b) => a + b, 0),
      k = 0;
    while (r > w[k] && k < w.length - 1) {
      r -= w[k];
      k++;
    }
    const id = pool[k],
      old = $("#opPrac");
    if (crs(id)) {
      // Kurs: Der Drill zieht ein zufälliges Kapitel oder eine Abweichung
      const tok = OP.shown;
      go("openings", id);
      for (let t = 0; t < 60 && !(OP.shown !== tok && OP.sel && OP.sel.id === id); t++) await sleep(50);
      if (!OP.sel || OP.sel.id !== id || route !== "openings") return;
      OP.drill = true;
      ocMixed();
      return;
    }
    go("openings", id);
    for (let t = 0; t < 60 && !(OP.sel && OP.sel.id === id && $("#opPrac") && $("#opPrac") !== old && board); t++)
      await sleep(50);
    if (!OP.sel || !$("#opPrac") || $("#opPrac") === old || !board) return;
    OP.drill = true;
    OP.help = false;
    if ($("#opHelp")) $("#opHelp").checked = false;
    if (mastery(id) >= 50 && Math.random() < 0.6 && $("#opVar")) $("#opVar").click();
    else $("#opPrac").click();
  }
  function opPractice(moves, name) {
    line = new Line();
    OP.line = line;
    OP.mode = "practice";
    OP.target = moves;
    {
      const mm = OP.sel.moves.split(" ");
      let d = 0;
      while (d < moves.length && moves[d] === mm[d]) d++;
      OP.dev = name && d < moves.length ? { i: d, main: mm[d] } : null;
    }
    OP.mist = 0;
    OP.wrongHere = false;
    OP.notes = name ? null : OP.sel.notes;
    OP.isVar = !!name;
    OP.name = name;
    board.orient = OP.sel.side;
    showLine();
    drawMoves();
    explorer();
    coach(
      name ? "Variante: " + name : "Üben",
      `Du spielst ${OP.sel.side === "w" ? "Weiß" : "Schwarz"}. Spiel die Züge der Eröffnung, der Computer antwortet.${OP.dev && (OP.dev.i % 2 === 0) === (OP.sel.side === "w") ? " Achtung: In dieser Variante spielst du selbst im " + (Math.floor(OP.dev.i / 2) + 1) + ". Zug etwas anderes als in der Hauptvariante." : ""}`,
    );
    $("#opNext").textContent = "Zurück zum Ansehen";
    const pb = $("#opPrac");
    if (pb) pb.textContent = "💡 Tipp";
    opAuto();
  }

  /* ---------- Eröffnungskurse: Kapitel, Abweichungen, Fallen, Quiz, gemischtes Training ---------- */
  const CSTEPS = [
    ["read", "Ideen lesen"],
    ["watch", "Kapitel durchspielen"],
    ["prac", "Aus dem Gedächtnis"],
    ["trap", "Fallen kennen"],
    ["quiz", "Quiz"],
    ["var", "Gemischt üben"],
  ];
  function stepsOf(id) {
    return crs(id) ? CSTEPS : STEPS;
  }
  const FREQ = { "sehr häufig": 4, häufig: 3, gelegentlich: 2, selten: 1 };
  const sanCache = new Map();
  // Zugfolge einmal durchspielen: liefert die SAN so, wie chess.js sie schreibt (mit + und #), bricht bei einem illegalen Zug ab
  function sansOf(moves) {
    if (sanCache.has(moves)) return sanCache.get(moves);
    const c = new Chess(),
      out = [];
    for (const s of String(moves || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)) {
      let m = null;
      try {
        m = c.move(s);
      } catch {}
      if (!m) break;
      out.push(m.san);
    }
    sanCache.set(moves, out);
    return out;
  }
  // Lernstand je Kapitel: P.opch[eröffnung][kapitelId] = {n, last, seen}. Fallen liegen unter dem Schlüssel "t:<index>".
  function chSt(id, cid) {
    return ((P.opch || {})[id] || {})[cid] || null;
  }
  function chSet(id, cid) {
    P.opch = P.opch || {};
    const m = P.opch[id] || (P.opch[id] = {});
    return m[cid] || (m[cid] = { n: 0, last: 0 });
  }
  function chDue(id, cid) {
    const s = chSt(id, cid);
    return !!(s && s.n > 0 && Date.now() - s.last >= GAPS[Math.min(s.n, GAPS.length) - 1] * DAY);
  }
  function chState(id, cid) {
    const s = chSt(id, cid);
    if (!s || (!s.n && !s.seen)) return ["new", "neu"];
    if (!s.n) return ["seen", "durchgespielt"];
    if (chDue(id, cid)) return ["due", "Wiederholung fällig"];
    return ["ok", "sitzt " + s.n + "×"];
  }
  // Fortschritt in Prozent. Alte opc-Flags zählen weiter als erledigte Schritte.
  function ocPct(id) {
    const s = (P.opc || {})[id] || {},
      c = crs(id);
    if (!c) return Math.round((100 * STEPS.filter(([k]) => s[k]).length) / STEPS.length);
    const st = c.chapters.map((k) => chSt(id, k.id) || {}),
      tr = c.traps || [];
    const seen = s.watch ? 1 : st.filter((x) => x.seen || x.n).length / st.length;
    const mem = s.prac ? 1 : st.filter((x) => x.n).length / st.length;
    const tp = s.trap ? 1 : tr.length ? tr.filter((_, i) => (chSt(id, "t:" + i) || {}).seen).length / tr.length : s.read ? 1 : 0;
    return Math.round(10 * (s.read ? 1 : 0) + 25 * seen + 35 * mem + 10 * tp + 10 * (s.quiz ? 1 : 0) + 10 * (s.var ? 1 : 0));
  }
  function ocItem(kind, idx) {
    const c = crs(OP.sel.id);
    if (kind === "trap") {
      const t = c.traps[idx];
      return { kind, idx, id: "t:" + idx, title: t.title, sans: sansOf(t.moves), notes: t.notes || {}, key: new Set(), alts: [], plan: t.lesson || "", src: t };
    }
    const k = c.chapters[idx],
      sans = sansOf(k.moves);
    return {
      kind: "ch",
      idx,
      id: k.id,
      title: k.title,
      sans,
      notes: k.notes || {},
      key: new Set(k.key || []),
      alts: (k.alts || []).filter((a) => a && a.at >= 0 && a.at < sans.length && a.san),
      plan: k.plan || "",
      src: k,
    };
  }
  // Was als Nächstes sinnvoll ist: fällige Wiederholung, dann neue Kapitel, üben, Fallen, Quiz, gemischt
  function ocNext(o, c) {
    const s = opc(o.id),
      ch = c.chapters;
    let i = ch.findIndex((k) => chDue(o.id, k.id));
    if (i >= 0) return ["Wiederholen: " + ch[i].title, () => ocChapter(ocItem("ch", i), true)];
    i = ch.findIndex((k) => {
      const x = chSt(o.id, k.id);
      return !(x && (x.seen || x.n));
    });
    if (i >= 0) return [`Kapitel ${i + 1} durchspielen`, () => ocChapter(ocItem("ch", i))];
    i = ch.findIndex((k) => !(chSt(o.id, k.id) || {}).n);
    if (i >= 0) return [`Kapitel ${i + 1} aus dem Gedächtnis üben`, () => ocChapter(ocItem("ch", i), true)];
    i = (c.traps || []).findIndex((_, j) => !(chSt(o.id, "t:" + j) || {}).seen);
    if (i >= 0 && !s.trap) return ["Falle durchspielen", () => ocChapter(ocItem("trap", i))];
    if (!s.quiz && (c.quiz || []).length)
      return [
        "Quiz starten",
        () => {
          ocTab("quiz");
          ocQuiz();
          $("#ocTab").scrollIntoView({ block: "center" });
        },
      ];
    return ["Gemischtes Training starten", () => ocMixed()];
  }
  function ocOverview() {
    const o = OP.sel,
      c = crs(o.id),
      m = OPMETA[o.id];
    board = null;
    line = null;
    cur = null;
    OP.mode = "course";
    OP.ch = null;
    OP.t = null;
    OP.quiz = null;
    OP.drill = false;
    const nx = ocNext(o, c);
    $("#main").innerHTML = `<div class="oc">
  <div class="panel"><div class="ph"><button id="opBack" aria-label="Zurück zu allen Eröffnungen">←</button><h2>${esc(o.name)}</h2></div>
   <div class="pb"><div class="oc-chm"><span class="pill">${o.trap ? "Falle" : "Kurs für " + (o.side === "w" ? "Weiß" : "Schwarz")}</span>${o.level && !o.trap ? `<span class="pill">${esc(o.level)}</span>` : ""}${m ? `<span class="pill">Elo ${m.elo[0]}–${m.elo[1] >= 3000 ? "∞" : m.elo[1]}</span>` : ""}${fitsMe(o.id) ? '<span class="pill ok">passt zu dir</span>' : ""}<span class="pill">${c.chapters.length} Kapitel</span></div>
   <p class="oc-intro">${esc(c.intro || o.idea || "")}</p>
   <div class="steps" id="steps"></div>
   <div class="row oc-main"><button class="pri" id="ocGo">${esc(nx[0])}</button><button id="ocMix">Gemischtes Training</button></div></div></div>
  <div class="sec">Kapitel</div>
  <div class="oc-chs">${c.chapters
    .map((k, i) => {
      const [sk, stx] = chState(o.id, k.id),
        f = FREQ[k.freq] || 0;
      return `<div class="oc-ch" data-ch="${esc(k.id)}"><div class="oc-chn">${i + 1}</div><div class="oc-chb"><h3>${esc(k.title)}</h3><div class="oc-chm">${k.freq ? `<span class="pill oc-fq" title="So oft kommt die Variante vor"><span class="oc-dots" aria-hidden="true">${[1, 2, 3, 4].map((x) => `<i${x <= f ? ' class="on"' : ""}></i>`).join("")}</span>${esc(k.freq)}</span>` : ""}${k.eco ? `<span class="pill">${esc(k.eco)}</span>` : ""}<span class="pill oc-st oc-st-${sk}">${esc(stx)}</span></div><p>${esc(k.why || "")}</p></div><div class="oc-cha"><button data-chv="${i}">Durchspielen</button><button data-chp="${i}"${sk === "due" || sk === "seen" ? ' class="pri"' : ""}>Üben</button></div></div>`;
    })
    .join("")}</div>
  <div class="oc-tabs" role="tablist">${[
    ["ideen", "Ideen"],
    ["fallen", "Fallen"],
    ["fehler", "Fehler"],
    ["plaene", "Pläne"],
    ["quiz", "Quiz"],
  ]
    .map(([k, t]) => `<button role="tab" data-tab="${k}" aria-selected="false">${t}</button>`)
    .join("")}</div>
  <div class="panel"><div class="pb oc-tab" id="ocTab"></div></div></div>`;
    renderSteps();
    opStep(o.id, "read");
    // Schritte ohne Inhalt (Kurs ohne Fallen oder ohne Quiz) gelten als erledigt
    for (const [k, list] of [
      ["trap", c.traps],
      ["quiz", c.quiz],
    ])
      if (!(list || []).length && !opc(o.id)[k]) {
        opc(o.id)[k] = true;
        save();
        renderSteps();
      }
    ocTab(OP.tab && OP.tabOf === o.id ? OP.tab : "ideen");
    $("#opBack").onclick = () => {
      OP.sel = null;
      OP.drill = false;
      go("openings");
    };
    $("#ocGo").onclick = nx[1];
    $("#ocMix").onclick = () => ocMixed();
    $$(".oc-tabs [data-tab]").forEach((b) => (b.onclick = () => ocTab(b.dataset.tab)));
    $$("[data-chv]").forEach((b) => (b.onclick = () => ocChapter(ocItem("ch", +b.dataset.chv))));
    $$("[data-chp]").forEach((b) => (b.onclick = () => ocChapter(ocItem("ch", +b.dataset.chp), true)));
  }
  function ocTab(k) {
    const o = OP.sel,
      c = crs(o.id),
      m = OPMETA[o.id],
      el = $("#ocTab");
    if (!el) return;
    OP.tab = k;
    OP.tabOf = o.id;
    OP.quiz = null;
    $$(".oc-tabs [data-tab]").forEach((b) => b.setAttribute("aria-selected", b.dataset.tab === k ? "true" : "false"));
    const ul = (a) =>
      a && a.length ? `<ul class="oc-ul">${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : '<p class="note">Dazu gibt es in diesem Kurs noch nichts.</p>';
    if (k === "ideen")
      el.innerHTML = `${c.structure ? `<h4>Bauernstruktur</h4><p>${esc(c.structure)}</p>` : ""}<h4>Leitideen</h4>${ul(c.goals && c.goals.length ? c.goals : o.plans)}${m ? `<h4>Für wen passt das?</h4><p>Geeignet für Elo ${m.elo[0]} bis ${m.elo[1] >= 3000 ? "Weltklasse" : m.elo[1]}. Stil: ${esc(m.style)}.${fitsMe(o.id) ? " Das passt zu deiner Spielstärke." : ""}</p>` : ""}`;
    else if (k === "fehler") el.innerHTML = `<h4>Typische Fehler</h4>${ul(c.mistakes && c.mistakes.length ? c.mistakes : m ? m.mistakes : [])}`;
    else if (k === "plaene")
      el.innerHTML = `<h4>Mittelspielpläne und Motive</h4>${ul(c.middlegame)}${c.endgame ? `<h4>Im Endspiel</h4><p>${esc(c.endgame)}</p>` : ""}`;
    else if (k === "quiz") {
      const n = (c.quiz || []).length;
      el.innerHTML = n
        ? `<h4>Quiz</h4><p>${n} Fragen zum Verständnis. Nach jeder Antwort siehst du die Begründung. Ab 70 % ist das Quiz bestanden.${opc(o.id).quiz ? " Du hast es schon einmal bestanden." : ""}</p><div class="row"><button class="pri" id="ocQuizGo">Quiz starten</button></div>`
        : '<p class="note">Für diesen Kurs gibt es noch kein Quiz.</p>';
      if (n) $("#ocQuizGo").onclick = ocQuiz;
    } else {
      const tr = c.traps || [],
        rel = (OPTRAPS[o.id] || []).map((t) => TRAPS.find((y) => y.id === t)).filter(Boolean);
      el.innerHTML =
        (tr.length
          ? tr
              .map((t, i) => {
                const mine = t.winner === o.side,
                  st = chSt(o.id, "t:" + i) || {};
                return `<div class="oc-trap"><div class="oc-chm"><span class="pill ${mine ? "ok" : "oc-warn"}">${mine ? "Diese Falle stellst du" : "In diese Falle darfst du nicht laufen"}</span>${st.n ? '<span class="pill ok">Bestrafung gefunden</span>' : st.seen ? '<span class="pill">durchgespielt</span>' : ""}</div><h3>${esc(t.title)}</h3><p>${esc(t.lesson || "")}</p><div class="row"><button data-trv="${i}">Durchspielen</button>${mine ? `<button data-trp="${i}" class="pri">Finde die Bestrafung</button>` : ""}</div></div>`;
              })
              .join("")
          : '<p class="note">Zu diesem Kurs gibt es keine eigenen Fallen.</p>') +
        (rel.length
          ? `<h4>Verwandte Fallen</h4><div class="row">${rel.map((x) => `<button data-trap="${x.id}">${esc(x.name)}</button>`).join("")}</div>`
          : "");
      $$("[data-trv]").forEach((b) => (b.onclick = () => ocChapter(ocItem("trap", +b.dataset.trv))));
      $$("[data-trp]").forEach((b) => (b.onclick = () => ocChapter(ocItem("trap", +b.dataset.trp), true)));
      $$("#ocTab [data-trap]").forEach((b) => (b.onclick = () => go("openings", b.dataset.trap)));
    }
  }
  // Quiz aus course.quiz: Frage, Antworten in zufälliger Reihenfolge, danach die Begründung
  function ocQuiz() {
    const o = OP.sel,
      c = crs(o.id),
      el = $("#ocTab");
    const qs = (c.quiz || []).filter((q) => q && Array.isArray(q.a) && q.a.length > 1).sort(() => Math.random() - 0.5);
    if (!el || !qs.length) return;
    const Q = { k: 0, score: 0 };
    OP.quiz = Q;
    const ask = () => {
      if (OP.quiz !== Q || !el.isConnected) return;
      if (Q.k >= qs.length) {
        const ok = Q.score >= Math.ceil(qs.length * 0.7);
        el.innerHTML = `<div class="oc-q"><h3>${ok ? "Quiz bestanden" : "Noch nicht bestanden"}</h3><p>${Q.score} von ${qs.length} richtig.${ok ? "" : " Lies die Begründungen und versuch es nochmal."}</p><div class="row"><button class="pri" id="ocQuizGo">Nochmal</button></div></div>`;
        $("#ocQuizGo").onclick = ocQuiz;
        const ql = say(P.coachId || "max", ok ? "quizOk" : "quizFail");
        if (ql) el.querySelector(".oc-q")?.insertAdjacentHTML("beforeend", `<p class="say"><b>${esc(CO().name)}:</b> ${esc(ql)}</p>`);
        sound(ok ? "good" : "bad");
        if (ok) opStep(o.id, "quiz");
        return;
      }
      const q = qs[Q.k],
        ord = q.a.map((_, i) => i).sort(() => Math.random() - 0.5);
      el.innerHTML = `<div class="oc-q"><div class="note">Frage ${Q.k + 1} von ${qs.length}</div><h3>${esc(q.q)}</h3><div class="quiz">${ord.map((i) => `<button data-q="${i}">${esc(q.a[i])}</button>`).join("")}</div><div id="ocQw"></div></div>`;
      $$("#ocTab [data-q]").forEach(
        (b) =>
          (b.onclick = () => {
            if (Q.lock) return;
            Q.lock = true;
            const ok = +b.dataset.q === q.ok;
            b.classList.add(ok ? "qok" : "qno");
            if (!ok)
              $$("#ocTab [data-q]").forEach((x) => {
                if (+x.dataset.q === q.ok) x.classList.add("qok");
              });
            sound(ok ? "good" : "bad");
            if (ok) Q.score++;
            $("#ocQw").innerHTML =
              `<div class="oc-why"><b>${ok ? "Richtig." : "Nicht ganz."}</b> ${esc(q.why || "")}</div><div class="row"><button class="pri" id="ocQn">${Q.k + 1 < qs.length ? "Nächste Frage" : "Ergebnis ansehen"}</button></div>`;
            $("#ocQn").onclick = () => {
              Q.lock = false;
              Q.k++;
              ask();
            };
          }),
      );
    };
    ask();
  }
  // Brettansicht für Kapitel, Fallen und gemischtes Training
  function ocStage(head, sub, prac) {
    const o = OP.sel;
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><button id="opBack" aria-label="Zurück zur Kursübersicht">←</button><h2 class="oc-cht">${esc(head)}</h2></div>
   <div class="pb oc-sub"><span class="note">${esc(sub)}</span><div class="prog"><i id="ocBar" style="width:0%"></i></div></div>
   <div class="pb" id="coach"></div>
   <div class="pb row oact" style="padding-top:0"><button class="pri" id="opNext">Nächster Zug</button><button id="opPrac"${prac ? "" : " hidden"}>${esc(prac || "Üben")}</button></div>
   <div class="pb oc-alt" id="ocAlt"></div>
   <div class="pb" style="padding-top:0"><label class="switch"><input type="checkbox" id="opHelp"> Hilfspfeile beim Üben (zeigen den nächsten Zug)</label></div>
   <div class="moves" id="mv"></div>`,
      { evalbar: false, top: "", bottom: "" },
    );
    mountBoard({
      canMove: (c) =>
        OP.mode === "practice" && !OP.busy && line.atEnd && !!OP.target && line.recs.length < OP.target.length && c.turn() === o.side,
      onMove: ocMove,
    });
    board.orient = o.side;
    $("#opBack").onclick = () => {
      OP.drill = false;
      OP.t = null;
      go("openings", o.id);
    };
    $("#opNext").onclick = () => {
      if (OP.mode === "practice") {
        if (OP.t && OP.t.kind === "mix") return ocMixed();
        return ocChapter(OP.ch);
      }
      if (OP.mode === "alt") OP.mode = "view";
      nav(line.view + 1);
    };
    $("#opPrac").onclick = () => {
      if (OP.mode === "practice") return ocTip();
      ocStartPractice();
    };
    $("#opHelp").onchange = (e) => {
      OP.help = e.target.checked;
      if (!OP.t || OP.t.kind !== "mix") {
        P.opHelp = OP.help;
        save();
      }
      if (!OP.help && OP.mode === "practice") board.setArrows([]);
      opArrow();
    };
    cur = {
      onNav() {
        if (OP.mode === "alt") OP.mode = "view";
        ocDraw();
        ocInfo();
        opArrow();
      },
    };
  }
  function ocChapter(it, practice) {
    const o = OP.sel,
      trap = it.kind === "trap";
    OP.ch = it;
    OP.quiz = null;
    OP.t = null;
    OP.busy = false;
    line = new Line();
    OP.line = line;
    OP.mode = "view";
    for (const s of it.sans) line.push(s);
    line.view = 0;
    ocStage(
      it.title,
      `${o.name} · ${trap ? "Falle" : "Kapitel " + (it.idx + 1)}`,
      trap ? (it.src.winner === o.side ? "Finde die Bestrafung" : "") : "Üben",
    );
    ocHelpDefault(it);
    showLine();
    ocDraw();
    ocInfo();
    opArrow();
    if (practice && $("#opPrac") && !$("#opPrac").hidden) ocStartPractice();
  }
  // Hilfspfeile: ohne eigene Einstellung nur an, solange das Kapitel noch nie durchgespielt wurde; bei Fallen-Aufgaben aus
  function ocHelpDefault(it) {
    const st = chSt(OP.sel.id, it.id) || {};
    OP.help = it.kind === "trap" ? false : (P.opHelp ?? !(st.seen || st.n));
    const h = $("#opHelp");
    if (h) h.checked = OP.help;
  }
  function ocDraw() {
    drawMoves();
    const it = OP.ch;
    if (it && OP.mode !== "practice")
      for (const k of it.key) {
        const e = $(`#mv .m[data-i="${k + 1}"]`);
        if (e) e.classList.add("oc-key");
      }
    const b = $("#ocBar");
    if (b && line)
      b.style.width =
        (OP.mode === "practice" && OP.target ? line.recs.length / Math.max(1, OP.target.length) : line.view / Math.max(1, line.recs.length)) * 100 + "%";
  }
  const plyNo = (i) => `${Math.floor(i / 2) + 1}${i % 2 === 0 ? "." : "…"}`;
  function ocInfo() {
    const it = OP.ch,
      o = OP.sel;
    if (!it || !line || OP.mode !== "view") return;
    const i = line.view - 1,
      r = line.recs[i],
      trap = it.kind === "trap";
    if (!r)
      coach(
        trap ? "Falle durchspielen" : "Kapitel durchspielen",
        `Klick auf „Nächster Zug“. Zu jedem Zug steht hier, wozu er gut ist.${it.key.size ? " Schlüsselzüge sind in der Zugliste markiert." : ""}`,
      );
    else {
      const end = line.atEnd,
        canP = $("#opPrac") && !$("#opPrac").hidden;
      coach(
        `${plyNo(i)} ${C.de(r.move.san)}`,
        it.notes[i] || autoNote(r),
        null,
        (it.key.has(i) ? '<p class="oc-keytag">Schlüsselzug. Den musst du sicher können.</p>' : "") +
          (end && it.plan ? `<div class="oc-plan"><b>${trap ? "Das lernst du daraus" : "Dein Plan ab hier"}</b><p>${esc(it.plan)}</p></div>` : "") +
          (end
            ? `<p class="oc-endrow">${canP ? `<button class="pri" id="ocEndP">${trap ? "Finde die Bestrafung" : "Jetzt aus dem Gedächtnis üben"}</button>` : ""}<button id="ocToCourse">Zur Kursübersicht</button></p>`
            : ""),
      );
      if (end) {
        if ($("#ocEndP")) $("#ocEndP").onclick = ocStartPractice;
        $("#ocToCourse").onclick = () => go("openings", o.id);
      }
    }
    const el = $("#ocAlt");
    if (el) {
      el.innerHTML = it.alts
        .map((a, j) => {
          if (a.at !== line.view && a.at !== line.view - 1) return "";
          let m = null;
          try {
            m = new Chess(line.fens[a.at]).move(a.san);
          } catch {}
          return m ? `<button class="oc-altb" data-alt="${j}">Was, wenn der Gegner ${plyNo(a.at)} ${esc(C.de(m.san))} spielt?</button>` : "";
        })
        .join("");
      $$("#ocAlt [data-alt]").forEach((b) => (b.onclick = () => ocAltShow(+b.dataset.alt)));
    }
    if (r && line.atEnd) ocSeen();
  }
  // Abweichung des Gegners zeigen: abweichender Zug (orange) und empfohlene Antwort (grün), danach zurück zur Hauptfolge
  function ocAltShow(j) {
    const it = OP.ch,
      a = it.alts[j];
    let c, m, rm = null;
    try {
      c = new Chess(line.fens[a.at]);
      m = c.move(a.san);
    } catch {
      return;
    }
    const fenA = c.fen();
    if (a.reply)
      try {
        rm = c.move(a.reply);
      } catch {}
    const fenR = c.fen();
    OP.mode = "alt";
    board.set(fenA, { last: m, animate: true });
    board.setBadge(null);
    board.setArrows([{ from: m.from, to: m.to, c: "#e8a33a", o: 0.75 }, ...(rm ? [{ from: rm.from, to: rm.to, c: "#3ea87a", o: 0.85 }] : [])]);
    $("#ocAlt").innerHTML = "";
    coach(
      `Abweichung: ${plyNo(a.at)} ${C.de(m.san)}`,
      a.note || "",
      null,
      `<p class="tip">In der Hauptfolge kommt hier ${esc(C.de(it.sans[a.at]))}.</p>${rm ? `<div class="oc-plan"><b>Deine Antwort: ${esc(C.de(rm.san))}</b><p>Der grüne Pfeil zeigt sie auf dem Brett.</p></div>` : ""}<p class="oc-endrow"><button class="pri" id="ocAltBack">Zurück zur Hauptfolge</button>${rm ? '<button id="ocAltPlay">Antwort vorspielen</button>' : ""}</p>`,
    );
    $("#ocAltBack").onclick = () => nav(a.at + 1);
    if (rm)
      $("#ocAltPlay").onclick = () => {
        if (OP.mode !== "alt" || !board) return;
        board.set(fenR, { last: rm, animate: true });
        board.setArrows([]);
        playSound(rm, new Chess(fenR));
      };
  }
  function ocSeen() {
    const o = OP.sel,
      it = OP.ch,
      c = crs(o.id),
      s = chSet(o.id, it.id);
    if (!s.seen) {
      s.seen = true;
      save();
      dg("l");
    }
    if (it.kind === "ch") {
      if (
        c.chapters.every((k) => {
          const x = chSt(o.id, k.id);
          return x && (x.seen || x.n);
        })
      )
        opStep(o.id, "watch");
    } else if ((c.traps || []).every((_, i) => (chSt(o.id, "t:" + i) || {}).seen)) opStep(o.id, "trap");
  }
  // Ab welchem Halbzug die Lernseite bei „Finde die Bestrafung“ selbst zieht: direkt nach dem Fehler des Gegners
  function punishStart(it, side) {
    const n = it.sans.length,
      mine = (i) => (i % 2 === 0 ? "w" : "b") === side;
    const ks = Object.keys(it.notes)
      .map(Number)
      .filter((i) => i + 1 < n && !mine(i))
      .sort((a, b) => a - b);
    let e = ks.find((i) => /fehler|patzer|greift .*zu|schnappt|gierig|übersieht|falsch/i.test(it.notes[i]));
    if (e == null && ks.length) e = ks[ks.length - 1];
    if (e != null) return e + 1;
    let st = n - 1,
      cnt = 0;
    for (let i = n - 1; i >= 0; i--)
      if (mine(i)) {
        st = i;
        if (++cnt >= 3) break;
      }
    return Math.max(0, st);
  }
  function ocStartPractice() {
    const it = OP.ch,
      o = OP.sel;
    if (it.kind === "trap")
      return ocPractice({
        kind: "trap",
        it,
        sans: it.sans,
        notes: it.notes,
        start: punishStart(it, o.side),
        title: "Finde die Bestrafung",
        intro: "Der Gegner hat gerade den Fehler gemacht. Zieh selbst und bestrafe ihn, bis die Falle zuschnappt.",
      });
    if (P.opHelp == null) ocHelpDefault(it);
    ocPractice({ kind: "ch", it, sans: it.sans, notes: it.notes, start: 0, title: "Aus dem Gedächtnis" });
  }
  function ocPractice(t) {
    const o = OP.sel;
    line = new Line();
    OP.line = line;
    OP.mode = "practice";
    OP.t = t;
    OP.target = t.sans;
    OP.mist = 0;
    OP.wrongHere = 0;
    OP.busy = false;
    OP.usedHelp = false;
    for (let k = 0; k < (t.start || 0); k++) line.push(t.sans[k]);
    board.orient = o.side;
    showLine();
    ocDraw();
    const el = $("#ocAlt");
    if (el) el.innerHTML = "";
    coach(
      t.title,
      t.intro || `Du spielst ${o.side === "w" ? "Weiß" : "Schwarz"}. Zieh die Kurszüge aus dem Gedächtnis, der Gegner antwortet von selbst.`,
      null,
      "",
      "opStart",
    );
    $("#opNext").textContent = t.kind === "mix" ? "Andere Aufgabe" : "Zurück zum Ansehen";
    const pb = $("#opPrac");
    pb.hidden = false;
    pb.textContent = "Tipp";
    ocAuto();
  }
  const ocNote = (t, i) => (t.dev && i >= t.dev.i ? (i === t.dev.i + 1 ? t.dev.note : "") : (t.notes && t.notes[i]) || "");
  // Tipp in Stufen: erst die Idee (Notiz ohne den Zug), dann die Figur, erst zuletzt die Lösung
  function ocHint(lv) {
    const t = OP.t,
      i = line.recs.length,
      em = new Chess(line.fens[i]).move(OP.target[i]),
      de = C.de(em.san).replace(/[+#]/g, ""),
      note = ocNote(t, i);
    if (!note) lv++;
    if (lv <= 1) {
      // den Zug selbst nicht verraten: Figurenzüge und Schlagzüge in der Notiz ersetzen (Felder wie „d4“ bleiben stehen)
      let tx = note.startsWith(de + " ") ? "Der gesuchte Zug" + note.slice(de.length) : note;
      if (de.length > 2) tx = tx.split(de).join("der gesuchte Zug");
      return ["Tipp: " + tx, null];
    }
    if (lv === 2) return [`Tipp: Zieh ${C.AKK[em.piece] || "die Figur"} von ${em.from}.`, { marks: { [em.from]: "hint" } }];
    return [`Die Lösung ist ${C.de(em.san)}. Präg dir den Zug ein.`, { arrow: em }];
  }
  function ocFx(fx) {
    if (!fx || !board) return;
    if (fx.marks) board.setMarks(fx.marks);
    if (fx.arrow) board.setArrows([{ from: fx.arrow.from, to: fx.arrow.to, c: "#4a86e0", o: 0.6 }]);
  }
  function ocTip() {
    if (OP.busy || !OP.t || !line.atEnd || line.recs.length >= OP.target.length) return;
    OP.mist++;
    OP.wrongHere++;
    const [txt, fx] = ocHint(OP.wrongHere);
    coach("Tipp", txt.replace(/^Tipp: /, ""), null, "", OP.wrongHere === 1 ? "hint" : null);
    ocFx(fx);
  }
  async function ocMove() {
    const t = OP.t;
    if (!t || OP.mode !== "practice") return;
    const i = line.recs.length,
      m = board.last;
    let exp = OP.target[i];
    if (!exp) return;
    if (m.san !== exp && t.kind === "mix") {
      // gleiche Vorgeschichte, aber der Zug gehört zu einem anderen Kapitel: dorthin wechseln statt als Fehler werten
      const pre = t.sans.slice(0, i).join(" "),
        c = crs(OP.sel.id);
      const j = c.chapters.findIndex((k) => {
        const s = sansOf(k.moves);
        return s.length > i && s[i] === m.san && s.slice(0, i).join(" ") === pre;
      });
      if (j >= 0) {
        t.it = ocItem("ch", j);
        t.sans = t.it.sans;
        t.notes = t.it.notes;
        t.dev = null;
        OP.ch = t.it;
        OP.target = t.sans;
        exp = m.san;
      }
    }
    if (m.san !== exp) {
      sound("bad");
      OP.mist++;
      OP.wrongHere++;
      OP.busy = true;
      board.setMarks({ [m.to]: "bad" });
      const [txt, fx] = ocHint(OP.wrongHere);
      coach(
        "Das ist nicht der Kurszug",
        "Der Zug wird zurückgenommen. Versuch es nochmal.",
        null,
        `<p class="oc-tip">${esc(txt)}</p>`,
        OP.wrongHere === 1 ? "opFail" : null,
      );
      await sleep(700);
      if (!board || !line || OP.t !== t) return;
      board.setMarks({});
      showLine();
      OP.busy = false;
      opArrow();
      ocFx(fx);
      return;
    }
    OP.wrongHere = 0;
    board.setMarks({});
    line.push(m);
    sound("good");
    showLine();
    ocDraw();
    coach(
      "Richtig",
      ocNote(t, i) || autoNote(line.recs[i]),
      null,
      t.kind === "ch" && t.it.key.has(i) ? '<p class="oc-keytag">Das war ein Schlüsselzug.</p>' : "",
      "opOk",
    );
    await ocAuto();
  }
  async function ocAuto() {
    const o = OP.sel,
      t = OP.t;
    while (line.recs.length < OP.target.length && new Chess(line.fens[line.recs.length]).turn() !== o.side) {
      OP.busy = true;
      await sleep(500);
      if (!board || !line || OP.t !== t || OP.mode !== "practice") return;
      const m = line.push(OP.target[line.recs.length]);
      showLine(true);
      ocDraw();
      playSound(m, new Chess(line.fen));
      const i = line.recs.length - 1;
      if (t.dev && t.dev.i === i)
        coach(`Abweichung: ${C.de(m.san)}`, `Der Gegner verlässt die Hauptfolge (dort kommt ${C.de(t.dev.main)}). Finde die beste Antwort.`);
      else if (t.kind !== "trap" && ocNote(t, i)) coach(`Gegner: ${C.de(m.san)}`, ocNote(t, i));
      else if (i > (t.start || 0)) coach(`Gegner: ${C.de(m.san)}`, "Du bist am Zug.");
    }
    if (OP.t !== t) return;
    OP.busy = false;
    opArrow();
    if (line.recs.length >= OP.target.length) ocDone();
  }
  // Kapitel fehlerfrei aus dem Gedächtnis: Lernstand weiterschalten (gleiche Abstände wie GAPS), alte Profilfelder mitpflegen
  function chOk(o, cid) {
    const c = crs(o.id),
      due = chDue(o.id, cid),
      s = chSet(o.id, cid);
    if (!s.n || due) s.n++;
    s.last = Date.now();
    s.seen = true;
    const ls = opState(o.id) || { n: 0, last: 0 },
      ldue = !ls.n || Date.now() - ls.last >= GAPS[Math.min(ls.n, GAPS.length) - 1] * DAY;
    P.openings[o.id] = { n: ldue ? ls.n + 1 : ls.n, last: Date.now() };
    (P.oprev = P.oprev || {})[o.id] = Date.now();
    save();
    dg("l");
    activity();
    if (c.chapters.every((k) => (chSt(o.id, k.id) || {}).n)) opStep(o.id, "prac");
  }
  function ocDone() {
    const o = OP.sel,
      t = OP.t,
      c = crs(o.id),
      help = !!(OP.usedHelp || OP.help),
      ok = OP.mist === 0 && !help;
    const fail = help
      ? "Mit Hilfspfeilen zählt es nicht als gelernt. Schalte sie aus und spiel die Züge aus dem Gedächtnis."
      : `Mit ${OP.mist} Fehler${OP.mist > 1 ? "n" : ""} oder Tipp${OP.mist > 1 ? "s" : ""}. Spiel es gleich nochmal, bis es ohne klappt.`;
    const back = '<button id="ocToCourse">Zur Kursübersicht</button>';
    let head = "Geschafft",
      txt = fail,
      extra = "";
    sound("good");
    if (t.kind === "ch") {
      if (ok) {
        chOk(o, t.it.id);
        head = "Fehlerfrei aus dem Gedächtnis";
        txt = "Das Kapitel sitzt. Es kommt in wachsenden Abständen zur Wiederholung wieder.";
      }
      const ni = c.chapters.findIndex((k) => !(chSt(o.id, k.id) || {}).n);
      extra =
        (t.it.plan ? `<div class="oc-plan"><b>Dein Plan ab hier</b><p>${esc(t.it.plan)}</p></div>` : "") +
        `<p class="oc-endrow">${ok ? (ni >= 0 ? `<button class="pri" id="ocNextCh" data-i="${ni}">Weiter mit Kapitel ${ni + 1}</button>` : '<button class="pri" id="ocMixNx">Gemischtes Training</button>') : '<button class="pri" id="ocAgain">Nochmal üben</button>'}<button id="opPlay">Ab hier gegen den Computer spielen</button>${back}</p>`;
    } else if (t.kind === "mix") {
      if (!help) {
        const d = (P.drill = P.drill || {})[o.id] || { n: 0, ok: 0 };
        d.n++;
        if (ok) d.ok++;
        P.drill[o.id] = d;
        save();
        dg("l");
      }
      if (ok) {
        OP.mixOk = (OP.mixOk || 0) + 1;
        if (!t.dev) chOk(o, t.it.id);
        if (OP.mixOk >= 3) opStep(o.id, "var");
        head = "Richtig gelöst";
        txt = "";
      }
      txt = `Das war ${t.dev ? "eine Abweichung aus dem" : "das"} Kapitel „${t.it.title}“. ${txt}`;
      extra =
        (t.dev && t.dev.note ? `<p class="tip">${esc(t.dev.note)}</p>` : "") +
        `<p class="note">Beherrschung ${esc(o.name)}: <b>${mastery(o.id)} %</b>${opc(o.id).var ? "" : ` · ${Math.min(3, OP.mixOk || 0)} von 3 fehlerfreien Aufgaben für den Lernschritt`}</p><p class="oc-endrow">${OP.drill ? '<button class="pri" id="drillNx">Nächste Drill-Aufgabe</button><button id="ocMixNx">Noch eine aus diesem Kurs</button>' : '<button class="pri" id="ocMixNx">Nächste Aufgabe</button>'}${back}</p>`;
    } else {
      if (ok) {
        const s = chSet(o.id, t.it.id);
        s.n = (s.n || 0) + 1;
        s.last = Date.now();
        s.seen = true;
        save();
        dg("l");
        head = "Bestrafung gefunden";
        txt = "Genau so schnappt die Falle zu.";
        if ((c.traps || []).every((_, i) => (chSt(o.id, "t:" + i) || {}).seen)) opStep(o.id, "trap");
      }
      extra =
        (t.it.plan ? `<div class="oc-plan"><b>Das lernst du daraus</b><p>${esc(t.it.plan)}</p></div>` : "") +
        `<p class="oc-endrow">${ok ? "" : '<button class="pri" id="ocAgain">Nochmal versuchen</button>'}${back}</p>`;
    }
    coach(head, txt, null, extra, ok ? "opDone" : null);
    const on = (id, f) => {
      const e = $("#" + id);
      if (e) e.onclick = f;
    };
    on("ocToCourse", () => go("openings", o.id));
    on("ocAgain", ocStartPractice);
    on("ocNextCh", () => ocChapter(ocItem("ch", +$("#ocNextCh").dataset.i)));
    on("ocMixNx", () => ocMixed());
    on("drillNx", drillNext);
    on("opPlay", () => {
      opc(o.id).play = true;
      save();
      const L = new Line();
      for (const r of line.recs) L.push(r.move.san);
      const bi = BOTS.findIndex((b) => b.e >= P.myElo);
      G = { line: L, me: o.side, bot: BOTS[bi < 0 ? 3 : bi], coach: true, over: false, id: Date.now(), pre: null, hint: 0 };
      go("play");
      if (new Chess(L.fen).turn() !== o.side) botTurn();
    });
  }
  // Gemischtes Training: Der Gegner wählt zufällig ein Kapitel (häufige und fällige öfter) oder eine Abweichung daraus
  function ocMixed() {
    const o = OP.sel,
      c = crs(o.id);
    if (!c) return;
    const ws = c.chapters.map((k) => (FREQ[k.freq] || 2) * (chDue(o.id, k.id) ? 2 : 1));
    let r = Math.random() * ws.reduce((a, b) => a + b, 0),
      idx = 0;
    while (r > ws[idx] && idx < ws.length - 1) {
      r -= ws[idx];
      idx++;
    }
    if (ws.length > 1 && OP.lastMix === o.id + idx) idx = (idx + 1 + Math.floor(Math.random() * (ws.length - 1))) % ws.length;
    OP.lastMix = o.id + idx;
    const it = ocItem("ch", idx),
      alts = it.alts.filter((a) => a.reply);
    let sans = it.sans,
      dev = null;
    if (alts.length && Math.random() < 0.4) {
      const a = alts[Math.floor(Math.random() * alts.length)];
      try {
        const g = new Chess();
        for (const s of it.sans.slice(0, a.at)) g.move(s);
        const m1 = g.move(a.san),
          m2 = g.move(a.reply);
        sans = it.sans.slice(0, a.at).concat([m1.san, m2.san]);
        dev = { i: a.at, main: it.sans[a.at], note: a.note || "" };
      } catch {}
    }
    OP.ch = it;
    OP.quiz = null;
    ocStage("Gemischtes Training", `${o.name} · der Gegner wählt die Variante`, "Tipp");
    OP.help = false;
    $("#opHelp").checked = false;
    ocPractice({
      kind: "mix",
      it,
      sans,
      notes: it.notes,
      dev,
      start: 0,
      title: "Gemischtes Training",
      intro: `Du spielst ${o.side === "w" ? "Weiß" : "Schwarz"}. Der Gegner wählt eine Variante aus dem Kurs oder weicht ab. Antworte jedes Mal mit dem Kurszug.`,
    });
  }

  /* ---------- Lernen ---------- */
  VIEWS.learn = (arg) => {
    const l = arg && LESSONS.find((x) => x.id === arg);
    if (!l) {
      const groups = [...new Set(LESSONS.map((x) => x.group))];
      $("#main").innerHTML =
        `<h1 class="page">Lernen</h1><p class="sub">Kurze Lektionen mit Übungen. Arbeite sie der Reihe nach durch oder such dir ein Thema aus.</p>
    <div class="grid" style="margin-bottom:14px"><button class="card" id="coordGo"><span class="pill">Spiel · 30 Sekunden</span><h3>Koordinaten-Training</h3><p>Lerne die Felder blind zu finden. Das brauchst du, um Notation und Erklärungen schnell zu lesen.${P.coordBest ? " Rekord: " + P.coordBest : ""}</p></button></div>
    <div class="prog" style="max-width:420px"><i style="width:${(Object.keys(P.lessons).length / LESSONS.length) * 100}%"></i></div><p class="note">${Object.keys(P.lessons).length} von ${LESSONS.length} Lektionen geschafft</p>
    ${groups
      .map(
        (g) =>
          `<div class="sec">${esc(g)}</div><div class="grid">${LESSONS.filter((x) => x.group === g)
            .map(
              (x) =>
                `<button class="card" data-l="${x.id}"><div class="meta" style="margin:0">${P.lessons[x.id] ? '<span class="pill ok">✓ geschafft</span>' : x === LESSONS.find((y) => !P.lessons[y.id]) ? '<span class="pill" style="background:var(--warn);color:#1b1f1d">▶ Als Nächstes</span>' : '<span class="pill">offen</span>'}</div><h3>${esc(x.title)}</h3><p>${esc(x.text[0])}</p></button>`,
            )
            .join("")}</div>`,
      )
      .join("")}`;
      $("#main").insertAdjacentHTML(
        "beforeend",
        `<div class="sec">Meisterpartien</div><p class="note" style="margin-top:-6px">Berühmte Partien, Zug für Zug von deinem Coach bewertet. Achte auf die brillanten Züge!</p><div class="grid">${MASTERS.map((m) => `<button class="card" data-m="${m.id}"><span class="pill">${esc(m.who)}</span><h3>${esc(m.title)}</h3><p>${esc(m.lesson)}</p></button>`).join("")}</div>`,
      );
      $$("[data-m]").forEach(
        (b) =>
          (b.onclick = () => {
            const m = MASTERS.find((x) => x.id === b.dataset.m);
            go("analysis", { pgn: m.pgn });
          }),
      );
      $$("[data-l]").forEach((b) => (b.onclick = () => go("learn", b.dataset.l)));
      $("#coordGo").onclick = () => go("coords");
      return;
    }
    const pr = l.practice;
    let btn = "",
      desc = "";
    if (pr.puzzles) {
      btn = "5 Puzzles lösen";
      desc = "Löse 5 passende Puzzles ohne Fehler, dann ist die Lektion geschafft.";
    } else if (pr.fen) {
      btn = "Übung starten";
      desc = "Du spielst gegen den Computer auf voller Stärke.";
    } else if (pr.opening) {
      btn = "Eröffnung lernen";
      desc = "Weiter zur Italienischen Partie.";
    } else if (pr.play) {
      btn = "Übungspartie spielen";
      desc = `Gegen einen Gegner mit etwa ${pr.play} Elo.`;
    }
    $("#main").innerHTML =
      `<div class="stage"><div class="panel lesson"><div class="ph"><button id="lBack" aria-label="Zurück">←</button><div><span class="pill">${esc(l.group)}</span><h2 style="margin-top:4px">${esc(l.title)}</h2></div></div>
   <div class="pb" style="font-size:17px">${l.text.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
   <div class="pb"><p class="note">${esc(desc)}</p><button class="pri big" id="lGo">${esc(btn)}</button>
   ${!pr.puzzles && !pr.fen ? '<button id="lDone" style="margin-top:10px;width:100%">Als gelernt markieren</button>' : ""}
   ${(() => {
     const i = LESSONS.indexOf(l),
       n = LESSONS[i + 1];
     return n ? `<button id="lNext" style="margin-top:10px;width:100%">Nächste Lektion: ${esc(n.title)} ▶</button>` : "";
   })()}</div></div>
   <div class="panel"><div class="ph"><h2 style="font-size:19px">Beispiel</h2></div><div class="pb"><div id="lbd" style="max-width:440px;margin:auto"></div><p class="note" id="lcap" style="margin:10px 0"></p><button id="lDemo" style="width:100%">▶ Beispiel abspielen</button>${P.lessons[l.id] ? '<p class="ok"><b>✓ Diese Lektion hast du schon geschafft.</b></p>' : ""}</div></div></div>`;
    lessonDemo(l);
    $("#lBack").onclick = () => go("learn");
    $("#lGo").onclick = () => {
      if (pr.puzzles) go("puzzles", { themes: pr.puzzles, lesson: l.id });
      else if (pr.fen) go("play", { fen: pr.fen, goal: pr.goal, moves: pr.moves, title: l.title, lesson: l.id });
      else if (pr.opening) go("openings", pr.opening);
      else {
        P.lessons[l.id] = true;
        save();
        go("play", { elo: pr.play });
      }
    };
    const ln = $("#lNext");
    if (ln) ln.onclick = () => go("learn", LESSONS[LESSONS.indexOf(l) + 1].id);
    const d = $("#lDone");
    if (d)
      d.onclick = () => {
        P.lessons[l.id] = true;
        save();
        toast("Gespeichert ✓");
        go("learn");
      };
  };

  async function lessonDemo(l) {
    const pr = l.practice,
      bd = new Board($("#lbd"), {});
    let fen,
      moves = [],
      cap = "";
    if (pr.puzzles) {
      await puzP;
      if (!document.body.contains(bd.el)) return; // Lektion inzwischen verlassen
      const cand = PUZ.filter((p) => p.themes.includes(pr.puzzles[0])).sort((a, b) => a.rating - b.rating);
      const ex = cand.find((p) => p.moves.length >= 4 && p.rating < 1500) || cand[0];
      if (ex) {
        const c = new Chess(ex.fen);
        const m0 = c.move({ from: ex.moves[0].slice(0, 2), to: ex.moves[0].slice(2, 4), promotion: ex.moves[0][4] });
        fen = c.fen();
        moves = ex.moves.slice(1);
        cap = `${c.turn() === "w" ? "Weiß" : "Schwarz"} ist am Zug, nachdem der Gegner ${C.de(m0.san)} gespielt hat. Findest du die Idee? Dann spiel das Beispiel ab.`;
        bd.orient = c.turn();
      }
    } else if (pr.fen) {
      fen = pr.fen;
      bd.orient = new Chess(fen).turn();
      cap = "So beginnt die Übung. Überleg dir einen Plan, bevor du startest.";
      $("#lDemo").style.display = "none";
    } else if (pr.opening) {
      const o = OPENINGS.find((x) => x.id === pr.opening);
      const c = new Chess();
      const ms = o.moves.split(" ").slice(0, 8);
      fen = START;
      moves = ms.map((s) => {
        const t = new Chess(c.fen());
        const m = c.move(s);
        return m.from + m.to;
      });
      cap = "Die ersten Züge der Italienischen Partie: Zentrum, Entwicklung, Rochade vorbereiten.";
    } else {
      fen = START;
      cap = "Spiel langsam und geh vor jedem Zug die Checkliste durch.";
      $("#lDemo").style.display = "none";
    }
    if (!fen) {
      $("#lbd").closest(".panel").style.display = "none";
      return;
    }
    bd.set(fen);
    $("#lcap").textContent = cap;
    $("#lDemo").onclick = async () => {
      bd.set(fen);
      let f = fen;
      for (const u of moves) {
        await sleep(750);
        if (!document.body.contains(bd.el)) return;
        const c = new Chess(f);
        const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        f = c.fen();
        bd.set(f, { last: m, animate: true });
        playSound(m, c);
        bd.setArrows([{ from: m.from, to: m.to, c: "#3ea87a", o: 0.6 }]);
      }
      if (pr.puzzles) $("#lcap").textContent = "Lösung: " + C.fmtLine(fen, moves, 12) + ". Jetzt bist du dran!";
    };
  }

  /* ---------- Koordinaten-Training ---------- */
  VIEWS.coords = () => {
    const st = { on: false, score: 0, target: "", t: 0, timer: null, orient: "w" };
    // bewusst keine Zugliste: mit einer Line würden die Pfeiltasten die Grundstellung auf das leere Brett setzen
    $("#main").innerHTML = stageHTML(
      `<div class="ph"><h2>Koordinaten-Training</h2></div><div class="pb" style="text-align:center"><div class="note">Klicke auf das Feld</div><div class="big" id="ct" style="font-size:72px;margin:6px 0">–</div>
   <div class="row" style="justify-content:center;gap:24px"><div><div class="note">Punkte</div><div class="big" id="cs">0</div></div><div><div class="note">Zeit</div><div class="big" id="cz">30</div></div></div></div>
   <div class="pb"><div class="seg" id="cor"><button data-o="w" aria-pressed="true">Weiß unten</button><button data-o="b" aria-pressed="false">Schwarz unten</button></div><button class="pri big" id="cgo" style="margin-top:10px">Start</button><p class="note" id="cres"></p></div>`,
      { evalbar: false },
    );
    mountBoard({});
    $(".ctrl").style.display = "none";
    board.set("8/8/8/8/8/8/8/8 w - - 0 1");
    board.el.querySelectorAll(".co").forEach((e) => (e.style.display = "none"));
    const hideCo = () => board.el.querySelectorAll(".co").forEach((e) => (e.style.visibility = st.on ? "hidden" : "visible"));
    const pick = () => {
      st.target = "abcdefgh"[Math.floor(Math.random() * 8)] + (1 + Math.floor(Math.random() * 8));
      $("#ct").textContent = st.target;
    };
    $$("#cor button").forEach(
      (b) =>
        (b.onclick = () => {
          st.orient = b.dataset.o;
          board.orient = st.orient;
          board.render();
          hideCo();
          $$("#cor button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        }),
    );
    board.el.addEventListener("pointerdown", (e) => {
      if (!st.on) return;
      const s = e.target.closest(".sq")?.dataset.s;
      if (!s) return;
      if (s === st.target) {
        st.score++;
        $("#cs").textContent = st.score;
        board.setMarks({ [s]: "good" });
        sound("good");
      } else {
        board.setMarks({ [s]: "bad" });
        sound("bad");
      }
      hideCo();
      pick();
    });
    $("#cgo").onclick = () => {
      if (st.on) return;
      st.on = true;
      st.score = 0;
      st.t = 30;
      $("#cs").textContent = 0;
      $("#cres").textContent = "";
      board.setMarks({});
      hideCo();
      pick();
      st.timer = setInterval(() => {
        st.t--;
        const z = $("#cz");
        if (!z) {
          clearInterval(st.timer);
          return;
        }
        z.textContent = st.t;
        if (st.t <= 0) {
          clearInterval(st.timer);
          st.on = false;
          hideCo();
          $("#ct").textContent = "–";
          const rec = st.score > (P.coordBest || 0);
          P.coordBest = Math.max(P.coordBest || 0, st.score);
          save();
          $("#cres").textContent = `${st.score} Felder in 30 Sekunden.${rec ? " Neuer Rekord! 🎉" : " Rekord: " + P.coordBest}`;
          sound("end");
        }
      }, 1000);
    };
    cur = {
      leave() {
        clearInterval(st.timer);
      },
    };
  };

  /* Leistungs-Elo aus den Partien gegen den Computer: Ø Gegner + 400·log10(p/(1−p)), p auf 5–95 % begrenzt */

  /* ---------- Einstufung: mehrere Partien gegen verdeckte Gegner, danach Elo-Schätzung und Schwächenprofil ---------- */
  const PL_STEP = [350, 300, 250, 200, 175, 150, 125, 100, 100, 100, 100, 100];
  const PL_DEPTH = 16;
  // Gegnerwahl: immer auf deine aktuell wahrscheinlichste Stärke, so lernt die Einstufung pro Partie am meisten
  function plElo(st) {
    if (!st.games.length) return Math.max(400, Math.min(2600, Math.round(st.start / 25) * 25));
    const q = plPost(st);
    return Math.max(400, Math.min(2600, Math.round(q.mean / 25) * 25));
  }
  // Qualität deiner Züge als Elo-Hinweis: mittlerer Centipawn-Verlust in noch offenen Stellungen
  function plQual(st) {
    let n = 0,
      c = 0;
    for (const g of st.games)
      if (g.st) {
        n += g.st.n2 || 0;
        c += g.st.cpl2 || 0;
      }
    return n >= 20 ? { elo: Math.round(3100 * Math.exp((-0.01 * c) / n)), n, acpl: Math.round(c / n) } : null;
  }
  /* Bayes-Schätzung: Vorwissen (deine Selbsteinschätzung, sehr unsicher) × Wahrscheinlichkeit jedes Ergebnisses nach der Elo-Formel
   × Hinweis aus der Zugqualität. Ergebnis: Mittelwert, Streuung und die ganze Verteilung für die Grafik. */
  function plPost(st, { qual = true, prior = true } = {}) {
    const G0 = [];
    for (let R = 100; R <= 3000; R += 10) G0.push(R);
    const Q = qual ? plQual(st) : null;
    const lp = G0.map((R) => {
      let l = prior ? -((R - st.start) ** 2) / (2 * 450 ** 2) : 0;
      for (const g of st.games) {
        const E = 1 / (1 + 10 ** ((g.e - R) / 400)),
          sc = g.res === "Sieg" ? 1 : g.res === "Remis" ? 0.5 : 0;
        l += sc * Math.log(E) + (1 - sc) * Math.log(1 - E);
      }
      if (Q) l += -((R - Q.elo) ** 2) / (2 * 350 ** 2);
      return l;
    });
    const mx = Math.max(...lp),
      w = lp.map((v) => Math.exp(v - mx)),
      sw = w.reduce((a, b) => a + b, 0),
      mean = G0.reduce((a, R, k) => a + R * w[k], 0) / sw,
      sd = Math.sqrt(G0.reduce((a, R, k) => a + (R - mean) ** 2 * w[k], 0) / sw);
    return { mean, sd, grid: G0, w: w.map((v) => v / Math.max(...w)), Q };
  }
  /* Eröffnungsempfehlung aus der Einstufung: Stil aus dem Schwächenprofil, Elo-Bereich aus OPMETA, bevorzugt was du schon gespielt und gut gespielt hast */
  function plOpenings(st, R) {
    const sc = (id) => (R.cat.find((c) => c.id === id) || {}).s,
      tac = sc("tac"),
      hang = sc("hang"),
      op = sc("open");
    const sharp = (tac ?? 50) >= 60 && (hang ?? 50) >= 50,
      simple = (op ?? 60) < 45;
    const played = [];
    if (BOOK)
      for (const g of st.games) {
        try {
          const c = new Chess();
          c.loadPgn(g.pgn);
          const h = c.history({ verbose: true });
          const f = [START, ...h.map((m) => m.after)];
          const n = openingOf(f.slice(0, 25));
          const o = n && OPENINGS.find((x) => n.startsWith(x.family));
          played.push({ me: g.me, name: n || "unbekannt", id: o ? o.id : null, res: g.res, first: h[0] ? h[0].san : "" });
        } catch {}
      }
    const fits = (id) => {
      const m = OPMETA[id];
      return m && R.est >= m.elo[0] - 100 && R.est <= m.elo[1];
    };
    const good = (id, me) => played.some((x) => x.id === id && x.me === me && x.res !== "Niederlage");
    const pick = (list, me) => {
      const f = list.filter(fits);
      const pg = f.find((id) => good(id, me));
      return pg ? [pg, true] : [f[0] || list[0], false];
    };
    const why = (id, kept) => {
      const o = OPENINGS.find((x) => x.id === id),
        m = OPMETA[id];
      return (
        (kept ? "Du hast sie in der Einstufung schon gut gespielt, bleib dabei. " : "") +
        (sharp
          ? "Passt zu deiner Stärke in der Taktik: "
          : simple
            ? "Einfache, feste Pläne, damit du in der Eröffnung weniger Fehler machst: "
            : "Solide Stellungen, in denen du weniger Figuren einstellst: ") +
        (m ? m.style : o.idea)
      );
    };
    const W = sharp
      ? ["italienisch", "wiener", "schottisch", "spanisch"]
      : simple
        ? ["london", "italienisch", "damengambit"]
        : ["london", "italienisch", "damengambit", "englisch"];
    const E = sharp
      ? ["sizilianisch", "skandinavisch", "pirc", "caro"]
      : simple
        ? ["skandinavisch", "caro", "franzoesisch"]
        : ["caro", "franzoesisch", "skandinavisch"];
    const D = sharp && R.est >= 1400 ? ["koenigsindisch", "slawisch"] : ["slawisch", "koenigsindisch"];
    const [w, kw] = pick(W, "w"),
      [e, ke] = pick(E, "b"),
      [d, kd] = pick(D, "b");
    return {
      w: [w, why(w, kw)],
      e4: [e, why(e, ke)],
      d4: [d, why(d, kd)],
      played,
      style: sharp ? "taktisch" : simple ? "einfach und systematisch" : "solide",
    };
  }
  function plCurve(q, est, lo, hi) {
    const W = 600,
      H = 120,
      x = (R) => ((R - 100) / 2900) * W;
    let d = "M0," + H;
    q.grid.forEach((R, k) => {
      d += ` L${x(R).toFixed(1)},${(H - q.w[k] * (H - 14)).toFixed(1)}`;
    });
    d += ` L${W},${H} Z`;
    return `<svg viewBox="0 0 ${W} ${H + 18}" style="width:100%;max-width:640px;display:block;margin:10px 0"><rect x="${x(lo)}" y="0" width="${x(hi) - x(lo)}" height="${H}" fill="rgba(255,255,255,.08)"/><path d="${d}" fill="rgba(62,168,122,.45)" stroke="var(--acc)" stroke-width="2"/>
   <line x1="${x(est)}" x2="${x(est)}" y1="0" y2="${H}" stroke="#fff" stroke-width="2"/>${[500, 1000, 1500, 2000, 2500].map((R) => `<text x="${x(R)}" y="${H + 15}" fill="currentColor" font-size="12" text-anchor="middle" opacity=".7">${R}</text>`).join("")}</svg>`;
  }
  function plBegin(n, tc) {
    P.place = { n, tc, start: Math.max(600, Math.min(1600, P.myElo || 1000)), games: [], t: Date.now() };
    save();
    plStart();
  }
  function plStart() {
    const st = P.place;
    if (!st) return go("place");
    const k = st.games.length;
    if (k >= st.n) return go("place");
    if (G && G.place && !G.over && G.place.k === k) return go("play");
    const e = plElo(st),
      me = k % 2 === 0 ? "w" : "b",
      tc = st.tc && st.tc !== "0" ? st.tc.split("+").map(Number) : null;
    G = {
      line: new Line(),
      me,
      bot: { n: "Gegner", e, p: "k" },
      coach: false,
      place: { k, n: st.n },
      over: false,
      id: Date.now(),
      pre: null,
      hint: 0,
      clock: tc ? { w: tc[0] * 60000, b: tc[0] * 60000, inc: tc[1] * 1000, t: performance.now() } : null,
    };
    go("play");
    if (me === "b") botTurn();
  }
  function plAfterGame(youRes) {
    const g = G,
      st = P.place;
    if (!st || st.games.length !== g.place.k) return;
    st.games.push({ pgn: g.line.pgn(hdr()), me: g.me, e: g.bot.e, res: youRes, st: null });
    save();
    if (route !== "play") {
      G = null;
      plAnalyze(st.games.length - 1);
      return;
    }
    const last = st.games.length >= st.n;
    const d = document.createElement("div");
    d.className = "modal";
    d.innerHTML = `<div class="mbox" role="dialog" aria-label="Einstufungspartie vorbei">
   <div class="mem">${{ Sieg: "🏆", Remis: "🤝", Niederlage: "💪" }[youRes]}</div><h2>Partie ${st.games.length} von ${st.n}: ${youRes}</h2>
   <p class="note">Die Gegnerstärke bleibt bis zum Schluss geheim. Stockfish rechnet jede Stellung dieser Partie gründlich durch. Das läuft im Hintergrund weiter, du kannst schon ${last ? "kurz warten" : "weiterspielen"}.</p>
   <div class="prog" style="margin:14px 0 6px"><i id="plp" style="width:0%"></i></div><p class="note" id="plt">Analyse läuft …</p>
   <button class="pri big" id="plgo">${last ? "📊 Ergebnis ansehen" : "▶ Nächste Partie"}</button>
   <button id="plpause" style="width:100%;margin-top:8px">Pause machen (später weiter)</button></div>`;
    document.body.appendChild(d);
    // per Ansichtswechsel geschlossen: wie „Pause machen“, die fertige Einstufungspartie bleibt nicht als laufende Partie stehen
    d.onGone = () => {
      if (G === g) G = null;
    };
    const go2 = () => {
      d.remove();
      G = null;
      last ? go("place") : plStart();
    };
    $("#plpause").onclick = () => {
      d.remove();
      G = null;
      go("place");
    };
    const i = st.games.length - 1;
    $("#plgo").onclick = go2;
    plAnalyze(i, (p) => {
      const b = $("#plp");
      if (b) b.style.width = Math.round(p * 100) + "%";
    }).then((ok) => {
      const t = $("#plt");
      if (t) {
        const s = st.games[i].st;
        t.textContent = ok && s ? `Analyse fertig. Deine Genauigkeit: ${s.acc} %.` : "Analyse fertig.";
      }
    });
  }
  // Nicht-Bauern-Material beider Seiten, für die Partiephase
  function npm(fen) {
    let s = 0;
    for (const ch of fen.split(" ")[0]) s += { n: 3, b: 3, r: 5, q: 9, N: 3, B: 3, R: 5, Q: 9 }[ch] || 0;
    return s;
  }
  function phaseOf(fen) {
    const m = npm(fen),
      q = /[qQ]/.test(fen.split(" ")[0]);
    if (m <= 20 || (!q && m <= 26)) return "e";
    return +fen.split(" ")[5] <= 12 ? "o" : "m";
  }
  const capE = (cp) => Math.max(-1000, Math.min(1000, cp));
  const plBusy = {},
    plCb = {};
  let plE = null;
  function plEng() {
    if (!plE) {
      plE = new Engine({ lite: true, threads: 1 });
      plE.ready = plE.init();
    }
    return plE;
  }
  async function plAnalyze(i, onProg) {
    const st = P.place;
    const g = st && st.games[i];
    if (!g) return false;
    if (g.st) return true;
    if (onProg) plCb[i] = onProg;
    // nur dieselbe Partie wiederverwenden: nach einer neuen Einstufung steht unter dem Index eine andere Partie
    const pg = (plAnalyze.g = plAnalyze.g || {});
    if (pg[i] !== g) plBusy[i] = null;
    pg[i] = g;
    if (plBusy[i]) return plBusy[i];
    return (plBusy[i] = (async () => {
      const E = plEng();
      await E.ready;
      await bookP;
      const c = new Chess();
      c.loadPgn(g.pgn);
      const h = c.history({ verbose: true });
      const L = new Line(h[0] ? h[0].before : START);
      for (const m of h) L.push(m.san);
      const res = [];
      for (let j = 0; j < L.fens.length; j++) {
        const b = new Chess(L.fens[j]);
        const t = terminal(b);
        res[j] = t ? { lines: [t] } : await E.go(L.fens[j], { depth: PL_DEPTH, multipv: 2 });
        plCb[i] && plCb[i]((j + 1) / L.fens.length);
        if (j > 0) {
          const r = L.recs[j - 1];
          r.bl = res[j - 1].lines;
          r.al = res[j].lines[0];
          r.bestUci = r.bl[0]?.pv[0];
          if (r.bl[0] && r.al) {
            const cl = C.classify(r, j > 1 ? L.recs[j - 2].cls : null, j <= 30 && inBook(r.fenAfter));
            r.cls = cl.k;
            r.wb = cl.wb;
            r.wa = cl.wa;
            r.matLoss = cl.matLoss;
            r.bestCp = cl.bestCp;
          }
        }
      }
      const S = {
        n: 0,
        loss: 0,
        cpl: 0,
        n2: 0,
        cpl2: 0,
        cls: {},
        ph: { o: [0, 0], m: [0, 0], e: [0, 0] },
        hang: 0,
        tacOpp: 0,
        tacHit: 0,
        mateOpp: 0,
        mateHit: 0,
        conv: 0,
        def: [0, 0],
        worst: null,
      };
      L.recs.forEach((r, j) => {
        if (r.move.color !== g.me || !r.cls) return;
        const loss = Math.max(0, r.wb - r.wa);
        S.n++;
        S.loss += loss;
        S.cls[r.cls] = (S.cls[r.cls] || 0) + 1;
        const best = r.bl[0],
          played = C.uciOf(r.move) === best.pv[0];
        const cl = Math.max(0, capE(best.cp) - capE(played ? best.cp : -r.al.cp));
        S.cpl += cl;
        if (Math.abs(best.cp) < 500) {
          S.n2++;
          S.cpl2 += cl;
        }
        const ph = phaseOf(r.fenBefore);
        if (Math.abs(best.cp) < 500) {
          S.ph[ph][0]++;
          S.ph[ph][1] += loss;
        }
        if (["mistake", "blunder", "miss"].includes(r.cls) && r.matLoss >= 2) S.hang++;
        if (r.wb < 35 && r.wb >= 8) {
          S.def[0]++;
          S.def[1] += loss;
        }
        if (r.wb >= 85 && j < L.recs.length - 1) S.conv = 1;
        // Taktik-Chance: der beste Zug gewinnt deutlich mehr als der zweitbeste
        const bm = C.pvSan(r.fenBefore, best.pv, 1)[0];
        if (best.mate > 0 && best.mate <= 3) {
          S.mateOpp++;
          if (played || (r.al.mate != null && r.al.mate < 0)) S.mateHit++;
        } else if (bm && r.bl[1] && r.wb - C.win(r.bl[1].cp) >= 15 && (bm.captured || bm.san.includes("+"))) {
          S.tacOpp++;
          if (loss < 8) S.tacHit++;
        }
        if (!S.worst || loss > S.worst.loss)
          S.worst = {
            loss: Math.round(loss),
            ply: j,
            san: r.move.san,
            best: bm ? bm.san : "",
            no: Math.floor(+r.fenBefore.split(" ")[5]),
            col: r.move.color,
          };
      });
      {
        const open = L.recs.filter((r) => r.move.color === g.me && r.cls && Math.abs(r.bl[0].cp) < 500),
          use = open.length >= 5 ? open : L.recs.filter((r) => r.move.color === g.me && r.cls);
        S.acc = use.length ? Math.round(use.reduce((s, r) => s + C.accOf(Math.max(0, r.wb - r.wa)), 0) / use.length) : 0;
        S.nAcc = use.length;
      }
      S.acpl = S.n ? Math.round(S.cpl / S.n) : 0;
      if (S.conv && g.res === "Sieg") S.conv = 2; // 1 = Gewinnstellung erreicht, aber nicht gewonnen; 2 = verwertet
      g.st = S;
      save();
      return true;
    })());
  }
  // Leistungs-Elo: die Wertung, bei der die erwarteten Punkte den erzielten entsprechen
  function plPerf(games) {
    const n = games.length;
    if (!n) return null;
    let pts = games.reduce((a, g) => a + (g.res === "Sieg" ? 1 : g.res === "Remis" ? 0.5 : 0), 0);
    pts = Math.min(n - 0.5, Math.max(0.5, pts));
    let lo = 0,
      hi = 3400;
    for (let k = 0; k < 40; k++) {
      const R = (lo + hi) / 2,
        E = games.reduce((a, g) => a + 1 / (1 + 10 ** ((g.e - R) / 400)), 0);
      if (E < pts) lo = R;
      else hi = R;
    }
    return Math.round((lo + hi) / 2);
  }
  function plReport(st) {
    const gs = st.games.filter((g) => g.st);
    const A = gs.reduce(
      (a, g) => {
        const s = g.st;
        a.n += s.n;
        a.cpl += s.cpl;
        a.n2 += s.n2 || 0;
        a.cpl2 += s.cpl2 || 0;
        a.loss += s.loss;
        a.hang += s.hang;
        a.tacOpp += s.tacOpp;
        a.tacHit += s.tacHit;
        a.mateOpp += s.mateOpp;
        a.mateHit += s.mateHit;
        for (const p of "ome") {
          a.ph[p][0] += s.ph[p][0];
          a.ph[p][1] += s.ph[p][1];
        }
        a.def[0] += s.def[0];
        a.def[1] += s.def[1];
        if (s.conv) a.convN++;
        if (s.conv === 2) a.convW++;
        for (const [k, v] of Object.entries(s.cls)) a.cls[k] = (a.cls[k] || 0) + v;
        return a;
      },
      {
        n: 0,
        cpl: 0,
        n2: 0,
        cpl2: 0,
        loss: 0,
        hang: 0,
        tacOpp: 0,
        tacHit: 0,
        mateOpp: 0,
        mateHit: 0,
        ph: { o: [0, 0], m: [0, 0], e: [0, 0] },
        def: [0, 0],
        convN: 0,
        convW: 0,
        cls: {},
      },
    );
    const acpl = A.n2 >= 8 ? A.cpl2 / A.n2 : A.n ? A.cpl / A.n : 100,
      eAcc = Math.round(3100 * Math.exp(-0.01 * acpl)),
      eP = plPerf(st.games);
    const post = plPost(st),
      est = Math.round(post.mean / 25) * 25,
      pm = Math.max(50, Math.round((post.sd * 1.28) / 25) * 25),
      eRes = Math.round(plPost(st, { qual: false, prior: false }).mean / 25) * 25;
    const sc = (x) => Math.round(100 * Math.exp(-x / 6)),
      avg = ([n, s]) => (n ? s / n : null);
    const cat = [
      [
        "hang",
        "Figuren einstellen und Drohungen übersehen",
        A.n >= 10 ? sc((A.hang / A.n) * 100 * 1.2) : null,
        `${A.hang} Fehler mit Materialverlust in ${A.n} Zügen`,
        "Prüfe vor jedem Zug: Welche Figur greift der Gegner an, und ist sie nach meinem Zug noch gedeckt? Danach: Schachs, Schläge, Drohungen.",
        [
          ["puzzles:hanging", "Puzzles: Hängende Figuren"],
          ["learn:prophylaxe", "Lektion: Was will der Gegner?"],
        ],
      ],
      [
        "tac",
        "Taktiken erkennen (Gabeln, Fesseln, Schläge)",
        A.tacOpp >= 3 ? Math.round((A.tacHit / A.tacOpp) * 100) : null,
        `${A.tacHit} von ${A.tacOpp} taktischen Chancen genutzt`,
        "Suche in jeder Stellung zuerst nach erzwingenden Zügen: Schach, Schlagen, Drohung. Gabeln und Fesselungen tauchen in fast jeder Partie auf.",
        [
          ["puzzles:fork,pin,discovered", "Puzzles: Gabel, Fesselung, Abzug"],
          ["learn:gabel", "Lektion: Gabel"],
        ],
      ],
      [
        "mate",
        "Mattangriffe zu Ende bringen",
        A.mateOpp >= 2 ? Math.round((A.mateHit / A.mateOpp) * 100) : null,
        `${A.mateHit} von ${A.mateOpp} Matts in bis zu 3 Zügen gefunden`,
        "Wenn der gegnerische König wenig Felder hat: alle Schachs durchrechnen, auch Opfer.",
        [
          ["puzzles:mate,mateIn1,mateIn2,backRank", "Puzzles: Matt"],
          ["learn:matt1", "Lektion: Matt in 1 und 2"],
        ],
      ],
      [
        "open",
        "Eröffnung",
        A.ph.o[0] >= 6 ? sc(avg(A.ph.o)) : null,
        A.ph.o[0] ? `Ø ${avg(A.ph.o).toFixed(1)} % Gewinnchance verloren pro Zug (Züge 1 bis 12, offene Stellungen)` : "",
        `Halte dich an die Grundregeln und lerne eine feste Eröffnung pro Farbe. Ein Repertoire, das zu deiner Elo passt, findest du unter Eröffnungen.`,
        [
          ["openings", "Eröffnungs-Repertoire"],
          ["learn:prinzipien", "Lektion: Eröffnungsprinzipien"],
        ],
      ],
      [
        "mid",
        "Mittelspiel und Pläne",
        A.ph.m[0] >= 8 ? sc(avg(A.ph.m)) : null,
        A.ph.m[0] ? `Ø ${avg(A.ph.m).toFixed(1)} % Gewinnchance verloren pro Zug` : "",
        "Frag dich bei ruhigen Stellungen: Welche ist meine schlechteste Figur? Wo ist der Gegner schwach?",
        [
          ["learn:figur", "Lektion: Schlechteste Figur verbessern"],
          ["learn:struktur", "Lektion: Bauernstrukturen"],
        ],
      ],
      [
        "end",
        "Endspiel",
        A.ph.e[0] >= 6 ? sc(avg(A.ph.e)) : null,
        A.ph.e[0] ? `Ø ${avg(A.ph.e).toFixed(1)} % Gewinnchance verloren pro Zug` : "",
        "Im Endspiel ist der König eine starke Figur: aktivieren! Lerne die Grundendspiele, sie entscheiden viele Partien.",
        [
          ["learn:bauer", "Lektion: König und Bauer"],
          ["learn:turmregeln", "Lektion: Turmendspiele"],
          ["puzzles:endgame,promotion", "Puzzles: Endspiel"],
        ],
      ],
      [
        "conv",
        "Gewonnene Stellungen verwerten",
        A.convN ? Math.round((A.convW / A.convN) * 100) : null,
        A.convN ? `${A.convW} von ${A.convN} Partien mit Gewinnstellung auch gewonnen` : "",
        "Wenn du vorne liegst: Figuren tauschen, keine Risiken, alle Drohungen des Gegners zuerst prüfen.",
        [
          ["learn:hope", "Lektion: Hoffnungsschach vermeiden"],
          ["learn:werte", "Lektion: Figurenwerte und Tauschen"],
        ],
      ],
      [
        "def",
        "Verteidigen in schlechteren Stellungen",
        A.def[0] >= 6 ? sc(avg(A.def)) : null,
        A.def[0] ? `Ø ${avg(A.def).toFixed(1)} % verloren pro Zug, wenn du schlechter standest` : "",
        "Nicht aufgeben: In schlechten Stellungen Figuren aktiv halten, Fallen stellen und Tausche vermeiden, wenn du Material weniger hast.",
        [
          ["learn:prophylaxe", "Lektion: Prophylaxe"],
          ["learn:opposition", "Lektion: Opposition"],
        ],
      ],
    ].map(([id, t, s, info, tip, acts]) => ({ id, t, s, info, tip, acts }));
    return {
      A,
      acpl: Math.round(acpl),
      eAcc,
      eP,
      est,
      pm,
      post,
      eRes,
      cat,
      acc: (() => {
        const w = gs.reduce((a, g) => a + (g.st.nAcc || g.st.n), 0);
        return w ? Math.round(gs.reduce((a, g) => a + g.st.acc * (g.st.nAcc || g.st.n), 0) / w) : 0;
      })(),
    };
  }
  VIEWS.place = () => {
    const st = P.place;
    const m = $("#main");
    if (!st || (!st.games.length && !st.done)) {
      let n = 8,
        tc = "0";
      m.innerHTML = `<h1 class="page">Einstufung: Wie stark bist du wirklich?</h1><p class="sub">Spiel mehrere Partien gegen Gegner mit geheimer Stärke. Danach weißt du deine Elo, deine Stärken und genau, was du trainieren solltest.</p>
    <div class="panel"><div class="pb">
     <h3>So läuft es ab</h3>
     <ul class="note" style="font-size:15px;line-height:1.6;margin:6px 0 0 18px;padding:0">
      <li>Die Gegnerstärke ist verdeckt und passt sich nach jeder Partie an: gewinnst du, wird der nächste Gegner stärker, verlierst du, wird er schwächer.</li>
      <li>Keine Tipps, kein Zurücknehmen, kein Bewertungsbalken. Spiel so, wie du wirklich spielst.</li>
      <li>Nach jeder Partie rechnet Stockfish 19 jede Stellung gründlich durch (Tiefe ${PL_DEPTH}).</li>
      <li>Am Ende siehst du alle Gegnerstärken, deine geschätzte Elo und ein Schwächenprofil mit Trainingsplan.</li>
      <li>Du kannst jederzeit Pause machen. Der Stand bleibt gespeichert.</li></ul>
     <div ${P.gate && !P.onboarded ? 'style="display:none"' : ""}><div class="sec">Anzahl Partien</div><div class="seg" id="pln">${[
       [5, "5 · schnell"],
       [8, "8 · empfohlen"],
       [12, "12 · am genauesten"],
     ]
       .map(([v, t]) => `<button data-n="${v}" aria-pressed="${v === n}">${t}</button>`)
       .join("")}</div></div>
     <div class="sec">Bedenkzeit</div><div class="seg" id="pltc">${[
       ["0", "Ohne Uhr"],
       ["10+5", "10+5"],
       ["15+10", "15+10"],
     ]
       .map(([v, t]) => `<button data-t="${v}" aria-pressed="${v === tc}">${t}</button>`)
       .join("")}</div>
     <p class="note">Je mehr Partien, desto genauer die Schätzung. Mit Uhr wird es realistischer, ohne Uhr kannst du in Ruhe nachdenken.</p>
     <button class="pri big" id="plstart" style="margin-top:12px">🎯 Einstufung starten</button>
     ${P.gate && !P.onboarded ? '<button id="plskip0" style="width:100%;margin-top:8px">Überspringen und direkt zur App</button>' : ""}</div></div>`;
      if ($("#plskip0")) $("#plskip0").onclick = gateSkip;
      $$("#pln button").forEach(
        (b) =>
          (b.onclick = () => {
            n = +b.dataset.n;
            $$("#pln button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          }),
      );
      $$("#pltc button").forEach(
        (b) =>
          (b.onclick = () => {
            tc = b.dataset.t;
            $$("#pltc button").forEach((x) => x.setAttribute("aria-pressed", x === b));
          }),
      );
      $("#plstart").onclick = () => plBegin(n, tc);
      return;
    }
    const doneAll = st.games.length >= st.n;
    if (!doneAll) {
      m.innerHTML = `<h1 class="page">Einstufung läuft</h1><p class="sub">Partie ${st.games.length} von ${st.n} gespielt. Die Gegnerstärken siehst du am Ende.</p>
    <div class="panel"><div class="pb"><div class="prog" style="margin-bottom:12px"><i style="width:${(st.games.length / st.n) * 100}%"></i></div>
     ${st.games.map((g, k) => `<div class="row" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span>Partie ${k + 1} · ${g.me === "w" ? "Weiß" : "Schwarz"}</span><span>Gegner ?</span><b>${g.res}</b></div>`).join("")}
     <button class="pri big" id="plnext" style="margin-top:14px">▶ Partie ${st.games.length + 1} spielen</button>
     ${P.gate && !P.onboarded ? '<button id="plskip" style="width:100%;margin-top:8px">Überspringen und direkt zur App</button>' : '<button id="plstop" style="width:100%;margin-top:8px">Einstufung abbrechen</button>'}</div></div>`;
      $("#plnext").onclick = plStart;
      if ($("#plskip")) {
        $("#plskip").onclick = gateSkip;
        st.games.forEach((g, k) => {
          if (!g.st) plAnalyze(k);
        });
        return;
      }
      $("#plstop").onclick = () => {
        if (confirmBtn($("#plstop"))) {
          P.place = null;
          save();
          go("place");
        }
      };
      st.games.forEach((g, k) => {
        if (!g.st) plAnalyze(k);
      });
      return;
    }
    // alle Partien gespielt: fehlende Analysen nachholen
    const miss = st.games.map((g, k) => (g.st ? null : k)).filter((x) => x != null);
    if (miss.length) {
      m.innerHTML = `<h1 class="page">Einstufung wird ausgewertet</h1><p class="sub">Stockfish analysiert noch ${miss.length} ${miss.length === 1 ? "Partie" : "Partien"} …</p><div class="panel"><div class="pb"><div class="prog"><i id="plp2" style="width:0%"></i></div></div></div>`;
      (async () => {
        for (let q = 0; q < miss.length; q++) {
          await plAnalyze(miss[q], (p) => {
            const b = $("#plp2");
            if (b) b.style.width = ((q + p) / miss.length) * 100 + "%";
          });
        }
        // nur neu zeichnen, wenn wirklich alles analysiert ist (sonst Endlosschleife, die die Seite einfriert)
        if (route === "place" && P.place === st && st.games.every((g) => g.st)) VIEWS.place();
      })();
      return;
    }
    const R = plReport(st);
    const first = P.gate && !P.onboarded;
    if (!st.done) {
      st.done = Date.now();
      st.est = R.est;
      setTimeout(() => toast(CO().name + ": " + (say(P.coachId || "max", "placeDone") || "Deine Einstufung ist fertig.")), 900);
      if (first) {
        P.myElo = R.est;
        const bi = BOTS.findIndex((b) => b.e >= R.est + 100);
        setup.bot = bi < 0 ? BOTS.length - 2 : bi;
        store.set("bot", setup.bot);
      }
      save();
      activity();
    }
    if (first) {
      P.onboarded = true;
      P.gate = false;
      save();
      document.body.classList.remove("gated");
    }
    const known = R.cat.filter((c) => c.s != null).sort((a, b) => a.s - b.s),
      weak = known.slice(0, 3),
      strong = known
        .slice(-2)
        .reverse()
        .filter((c) => c.s >= 50 && !weak.includes(c));
    const bar = (s) =>
      `<div class="prog" style="height:8px;margin:4px 0"><i style="width:${s}%;background:${s >= 70 ? "#3ea87a" : s >= 45 ? "#e8a33a" : "#d9534f"}"></i></div>`;
    const act = (a) => a.map(([k, t]) => `<button data-pa="${k}" style="margin:4px 6px 0 0">${esc(t)}</button>`).join("");
    const co = CO();
    m.innerHTML = `<h1 class="page">Deine Einstufung</h1><p class="sub">${st.games.length} Partien, jede Stellung mit Stockfish 19 (Tiefe ${PL_DEPTH}) geprüft.</p>
   <div class="hero"><div><p style="margin:0;opacity:.85">Geschätzte Elo</p><h1 style="font-size:56px;margin:4px 0">${R.est}</h1><p>Mit 80 % Wahrscheinlichkeit liegt deine Stärke zwischen <b>${Math.max(100, R.est - R.pm)}</b> und <b>${R.est + R.pm}</b>.</p>${plCurve(R.post, R.est, Math.max(100, R.est - R.pm), R.est + R.pm)}
    <p class="note">Nur aus den Ergebnissen: ${R.eRes}. Nur aus der Zugqualität (Ø ${R.acpl} Centipawns Verlust pro Zug in offenen Stellungen, Genauigkeit ${R.acc} %): etwa ${R.eAcc}. Die Schätzung verbindet beides; je mehr Partien, desto schmaler der Bereich.</p>
    <p class="say"><b style="color:${co.ring}">${esc(co.name)}:</b> ${esc(weak[0] ? `Deine größte Baustelle: ${weak[0].t}. Daran arbeiten wir zuerst.` : "Starke Leistung!")}</p>
    <div class="row" style="max-width:560px">${first ? '<button class="pri" data-go="home">Weiter zur App ▶</button>' : '<button class="pri" id="pltake">Als meine Elo übernehmen</button>'}<button id="plagain">Neue Einstufung</button><button id="plreset">Einstufung verwerfen</button></div></div></div>
   <div class="sec">Deine Gegner (jetzt aufgedeckt)</div>
   <div class="panel"><div class="pb">${st.games
     .map(
       (
         g,
         k,
       ) => `<div class="row" style="justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);flex-wrap:wrap;gap:6px">
     <span style="min-width:120px">Partie ${k + 1} · ${g.me === "w" ? "Weiß" : "Schwarz"}</span><b style="min-width:90px">${g.e} Elo</b><span style="min-width:90px">${g.res}</span><span style="min-width:120px">Genauigkeit ${g.st.acc} %</span>
     <span class="note" style="flex:1;min-width:200px">${g.st.worst && g.st.worst.loss >= 10 ? `Größter Fehler: ${g.st.worst.no}${g.st.worst.col === "w" ? "." : "…"} ${C.de(g.st.worst.san)}${g.st.worst.best ? " (besser " + C.de(g.st.worst.best) + ")" : ""}` : "Keine groben Fehler"}</span>
     <button data-pg="${k}">Ansehen</button></div>`,
     )
     .join("")}</div></div>
   ${(() => {
     const OR = plOpenings(st, R);
     P.recOps = { w: OR.w, e4: OR.e4, d4: OR.d4, est: R.est, t: Date.now() };
     save();
     const O = (id) => OPENINGS.find((o) => o.id === id);
     const c = (lbl, [id, why]) => {
       const o = O(id);
       return o
         ? `<button class="card opc" data-oprec="${id}">${miniBoard(fenAfter(o.moves), o.side)}<span class="pill">${lbl}</span><h3>${esc(o.name)}</h3><p>${esc(why)}</p></button>`
         : "";
     };
     return `<div class="sec">Deine besten Eröffnungen</div><p class="note" style="margin:-4px 0 10px">Dein Stil laut Einstufung: <b>${OR.style}</b>. Dazu passt bei etwa ${R.est} Elo:</p><div class="grid">${c("Mit Weiß", OR.w)}${c("Schwarz gegen 1.e4", OR.e4)}${c("Schwarz gegen 1.d4", OR.d4)}</div>
      ${OR.played.length ? `<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">Was du in der Einstufung gespielt hast</summary><div style="margin-top:6px">${OR.played.map((x, k) => `<div class="note" style="padding:3px 0">Partie ${k + 1} (${x.me === "w" ? "Weiß" : "Schwarz"}): ${esc(x.name)} · ${x.res}</div>`).join("")}</div></details>` : ""}`;
   })()}
   <div class="sec">Deine größten Schwächen: das solltest du trainieren</div>
   <div class="grid">${weak.map((c, i) => `<div class="card" style="cursor:default"><span class="pill">${i + 1}. Baustelle · ${c.s}/100</span><h3>${esc(c.t)}</h3>${bar(c.s)}<p class="note">${esc(c.info)}</p><p>${esc(c.tip)}</p><div>${act(c.acts)}</div></div>`).join("") || '<p class="note">Zu wenig Daten. Spiel mehr Partien.</p>'}</div>
   ${strong.length ? `<div class="sec">Deine Stärken</div><div class="grid">${strong.map((c) => `<div class="card" style="cursor:default"><span class="pill">💪 ${c.s}/100</span><h3>${esc(c.t)}</h3>${bar(c.s)}<p class="note">${esc(c.info)}</p></div>`).join("")}</div>` : ""}
   <div class="sec">Alle Bereiche</div>
   <div class="panel"><div class="pb">${R.cat.map((c) => `<div style="padding:6px 0"><div style="display:flex;justify-content:space-between;gap:10px"><b>${esc(c.t)}</b><span style="white-space:nowrap">${c.s == null ? "zu wenig Daten" : c.s + "/100"}</span></div>${c.s == null ? "" : bar(c.s)}<small class="note">${esc(c.info)}</small></div>`).join("")}</div></div>
   <div class="sec">Zugbewertungen in allen Partien</div>
   <div class="panel"><div class="pb"><div class="mcls" style="justify-content:flex-start">${C.ORDER.filter((k) => R.A.cls[k])
     .map(
       (k) =>
         `<span title="${C.CLS[k].t}"><i style="background:${C.CLS[k].c}">${C.CLS[k].s}</i>${R.A.cls[k]} ${C.CLS[k].t}</span>`,
     )
     .join("")}</div>
   <p class="note" style="margin-top:10px">Wie die Schätzung entsteht: Für jede mögliche Elo rechnet die App aus, wie wahrscheinlich deine Ergebnisse gegen die verdeckten Gegner wären (Elo-Formel), und nimmt die Qualität deiner Züge laut Stockfish als zweiten Hinweis dazu. Daraus entsteht die Kurve oben. Der nächste Gegner wurde immer auf deine bis dahin wahrscheinlichste Stärke gesetzt. Die Gegnerstufen ab 1320 nutzen Stockfishs eigene Elo-Begrenzung, darunter sind sie geschätzt. Die Zahl ist eine Orientierung, keine offizielle Wertung.</p></div></div>`;
    $$("[data-oprec]").forEach((b) => (b.onclick = () => go("openings", b.dataset.oprec)));
    $$("[data-pg]").forEach(
      (b) =>
        (b.onclick = () => {
          const g = st.games[+b.dataset.pg];
          go("analysis", { pgn: g.pgn, me: g.me });
        }),
    );
    $$("[data-pa]").forEach(
      (b) =>
        (b.onclick = () => {
          const [r, a] = b.dataset.pa.split(":");
          if (r === "puzzles") go("puzzles", { themes: a.split(",") });
          else a ? go(r, a) : go(r);
        }),
    );
    $$("#main [data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
    if (first) toast("Deine Elo ist jetzt " + R.est + ". Die App ist freigeschaltet!");
    if ($("#pltake"))
      $("#pltake").onclick = () => {
        P.myElo = R.est;
        const i = BOTS.findIndex((b) => b.e >= R.est + 100);
        setup.bot = i < 0 ? BOTS.length - 2 : i;
        store.set("bot", setup.bot);
        save();
        toast("Deine Elo ist jetzt " + R.est + ". Gegner, Tipps und Repertoire passen sich an.");
      };
    $("#plreset").onclick = (e) => {
      if (!confirmBtn(e.target)) return;
      resetPlacement();
      toast("Einstufung verworfen, Elo zurückgesetzt.");
      go("home");
    };
    $("#plagain").onclick = () => {
      P.placeOld = (P.placeOld || []).concat({ t: st.t, est: R.est }).slice(-10);
      P.place = null;
      save();
      go("place");
    };
  };
  function confirmBtn(b) {
    if (b.dataset.sure) return true;
    b.dataset.sure = 1;
    b.textContent = "Wirklich abbrechen? Nochmal tippen";
    return false;
  }

  function perf() {
    const gs = P.games.filter((g) => g.elo < 3200).slice(0, 20);
    if (gs.length < 3) return null;
    const avg = gs.reduce((a, g) => a + g.elo, 0) / gs.length,
      pts = gs.reduce((a, g) => a + (g.res === "Sieg" ? 1 : g.res === "Remis" ? 0.5 : 0), 0),
      p = Math.min(0.95, Math.max(0.05, pts / gs.length));
    return {
      elo: Math.round((avg + 400 * Math.log10(p / (1 - p))) / 10) * 10,
      n: gs.length,
      pct: Math.round((pts / gs.length) * 100),
      avg: Math.round(avg),
    };
  }

  /* ---------- Fortschritt ---------- */
  VIEWS.progress = () => {
    const w = P.games.filter((g) => g.res === "Sieg").length,
      d = P.games.filter((g) => g.res === "Remis").length,
      l = P.games.filter((g) => g.res === "Niederlage").length;
    $("#main").innerHTML = `<h1 class="page">Fortschritt</h1><p class="sub">Alles wird nur in diesem Browser gespeichert.</p>
  <div class="stats"><div class="stat"><b>${P.pzRating}</b><span>Puzzle-Wertung (beste Serie ${P.best})</span></div><div class="stat"><b>${P.pzSolved}/${P.pzTried}</b><span>Puzzles auf Anhieb gelöst</span></div>
   <div class="stat"><b>${w} / ${d} / ${l}</b><span>Siege / Remis / Niederlagen</span></div>
   <div class="stat"><b>${perf() ? perf().elo : "–"}</b><span>${perf() ? `Leistungs-Elo aus ${perf().n} Partien (${perf().pct} % gegen Ø ${perf().avg})` : "Leistungs-Elo: ab 3 Partien gegen den Computer"}</span></div><div class="stat"><b>${Object.keys(P.lessons).length}</b><span>Lektionen geschafft</span></div></div>
  <div class="sec">Puzzle-Wertung</div><div class="panel"><div class="pb"><svg id="pzc" style="width:100%;height:160px"></svg></div></div>
  <div class="sec">Elo verstehen</div>
  <div class="panel"><div class="pb">
   <p style="margin-top:0">Erwartete Punkte: <b>E = 1 / (1 + 10<sup>(Gegner − Du)/400</sup>)</b>. Neue Wertung = alte + K × (Ergebnis − Erwartung).</p>
   <div class="row"><label>Du <input id="ea" type="number" value="${P.myElo}" style="width:6.5em"></label><label>Gegner <input id="eb" type="number" value="${P.myElo + 200}" style="width:6.5em"></label>
   <label>K <select id="ek"><option>40</option><option selected>20</option><option>10</option></select></label><label>Ergebnis <select id="er"><option value="1">Sieg</option><option value="0.5">Remis</option><option value="0">Niederlage</option></select></label></div>
   <p class="big" style="font-size:26px;margin:12px 0" id="eout"></p><div class="hbar" id="ebars"></div>
   <p class="note" style="margin-top:14px">K-Faktor bei der FIDE: 40 für neue Spieler und Jugendliche unter 2300, 20 bis 2400, danach 10. Wertungen von FIDE, Chess.com und Lichess sind nicht direkt vergleichbar; Lichess liegt im unteren Bereich oft 200 bis 400 Punkte höher.</p><p class="note">Leistungs-Elo = Durchschnitt deiner Gegner + 400 · log10(p / (1 − p)), wobei p dein Punkteanteil ist. Beispiel: 75 % gegen Ø 1000 ergibt etwa 1190. Gegen den Computer ist das eine Orientierung, keine offizielle Wertung.</p></div></div>
  <div class="sec">Meine Partien</div><div style="display:grid;gap:8px">${P.games.length ? P.games.map((g, i) => `<button class="card" style="padding:12px" data-g="${i}"><b>${esc(g.res)} gegen ${esc(g.bot)}</b><span class="note">${esc(g.date)} · Auswerten →</span></button>`).join("") : '<p class="note">Noch keine Partien.</p>'}</div>
  <div class="sec">Einstellungen</div><div class="panel"><div class="pb row"><label>Oberfläche <select id="ui"><option value="dark" ${(P.ui || "dark") === "dark" ? "selected" : ""}>Dunkel</option><option value="light" ${P.ui === "light" ? "selected" : ""}>Hell</option></select></label> <label>Brettfarben <select id="bt">${Object.keys(
    THEMESB,
  )
    .map(
      (k) =>
        `<option value="${k}" ${P.boardTheme === k ? "selected" : ""}>${{ petrol: "Petrol und Sand", gruen: "Grün", braun: "Holz", blau: "Blau-Grau", lila: "Lila" }[k]}</option>`,
    )
    .join("")}</select></label>
   <label>Analyse-Gründlichkeit <select id="rd">${[
     ["schnell", "Schnell (Tiefe 12)"],
     ["normal", "Normal (Tiefe 15)"],
     ["gruendlich", "Gründlich (Tiefe 18, langsamer)"],
   ]
     .map(([v, t]) => `<option value="${v}" ${(P.revDepth || "normal") === v ? "selected" : ""}>${t}</option>`)
     .join("")}</select></label>
   <label>Meine Elo <input id="myE" type="number" value="${P.myElo}" step="50" style="width:6.5em"></label></div><div class="pb" style="padding-top:0"><button class="pri" id="toLay2">🎨 Layout anpassen</button></div><div class="pb" style="padding-top:0"><b>Coach</b>${coachPick()}</div></div>
  ${ACC ? `<div class="sec">Konto</div><div class="panel"><div class="pb"><p style="margin:0 0 10px">Angemeldet als <b>${esc(ACC.user.name)}</b>. Die Konten gelten nur für dieses Gerät und diesen Browser.</p><button id="accOut2">Abmelden</button> <button id="accDel">Konto löschen …</button><div id="accDelBox" style="display:none;margin-top:12px"><label>Passwort zur Bestätigung <input id="accDelPw" type="password" autocomplete="current-password" style="width:12em"></label> <button id="accDelGo" style="color:var(--bad)">Konto und Fortschritt endgültig löschen</button> <span class="note" id="accDelMsg"></span></div></div></div>` : ""}
  <div class="sec">Daten</div><button id="reset">Fortschritt zurücksetzen</button> <span class="note" id="rs"></span>`;
    const calc = () => {
      const a = +$("#ea").value || 0,
        b = +$("#eb").value || 0,
        k = +$("#ek").value,
        r = +$("#er").value,
        E = 1 / (1 + 10 ** ((b - a) / 400)),
        dd = k * (r - E);
      $("#eout").textContent =
        `Erwartung ${(E * 100).toFixed(0)} % · ${dd >= 0 ? "+" : ""}${dd.toFixed(1)} → ${Math.round(a + dd)}`;
      $("#ebars").innerHTML =
        [0, 100, 200, 300, 400, 600, 800]
          .map((x) => `<span>+${x} Elo</span><div style="width:${(100 / (1 + 10 ** (-x / 400))).toFixed(1)}%"></div>`)
          .join("") + '<span></span><span class="note">Erwartete Punkte des Stärkeren</span>';
    };
    ["#ea", "#eb", "#ek", "#er"].forEach((s) => $(s).addEventListener("input", calc));
    calc();
    $("#toLay2").onclick = () => go("layout");
    bindCoachPick();
    $("#rd").onchange = (e) => {
      P.revDepth = e.target.value;
      save();
    };
    $("#ui").onchange = (e) => {
      P.ui = e.target.value;
      save();
      applyUi();
    };
    $("#bt").onchange = (e) => {
      P.boardTheme = e.target.value;
      save();
      applyBoard();
    };
    $("#myE").oninput = (e) => {
      P.myElo = +e.target.value || 1000;
      save();
    };
    $$("[data-g]").forEach(
      (b) =>
        (b.onclick = () => {
          const g = P.games[+b.dataset.g];
          go("analysis", { pgn: g.pgn, me: g.me });
        }),
    );
    let armed = false;
    if ($("#accOut2")) {
      $("#accOut2").onclick = () => accLogout();
      $("#accDel").onclick = () => {
        $("#accDelBox").style.display = "block";
        $("#accDelPw").focus();
      };
      $("#accDelGo").onclick = async () => {
        const ok = await ACC.deleteAccount($("#accDelPw").value);
        if (!ok) $("#accDelMsg").textContent = "Passwort stimmt nicht.";
      };
    }
    $("#reset").onclick = () => {
      if (!armed) {
        armed = true;
        $("#rs").textContent = "Nochmal klicken zum Bestätigen.";
        return;
      }
      for (const k of Object.keys(P)) delete P[k];
      Object.assign(P, {
        myElo: 1000,
        pzRating: 1000,
        pzHist: [],
        pzDone: [],
        pzSolved: 0,
        pzTried: 0,
        games: [],
        lessons: {},
        openings: {},
        sound: true,
        streak: 0,
        best: 0,
      });
      save();
      go("progress");
    };
    const svg = $("#pzc"),
      hs = [1000, ...P.pzHist],
      W = svg.clientWidth || 600,
      H = 160;
    const mn = Math.min(...hs) - 50,
      mx = Math.max(...hs) + 50;
    const pts = hs
      .map(
        (v, i) =>
          `${((i / (hs.length - 1 || 1)) * (W - 40) + 30).toFixed(1)},${(H - 10 - ((v - mn) / (mx - mn)) * (H - 20)).toFixed(1)}`,
      )
      .join(" ");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML =
      `<text x="0" y="14" font-size="12" fill="currentColor" opacity=".6">${Math.round(mx)}</text><text x="0" y="${H - 2}" font-size="12" fill="currentColor" opacity=".6">${Math.round(mn)}</text><polyline points="${pts}" fill="none" stroke="#3ea87a" stroke-width="3" stroke-linejoin="round"/>` +
      (hs.length < 2
        ? `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".6">Noch keine Puzzles gelöst.</text>`
        : "");
  };

  /* ---------- Start ---------- */
  buildNav();
  loadSprite().then(() => {
    const r = (location.hash || "").slice(1);
    go(VIEWS[r] ? r : "home");
  });
  addEventListener("hashchange", () => {
    const r = location.hash.slice(1);
    if (VIEWS[r] && r !== route) go(r);
  });
  window.__app = {
    tbProbe,
    botMove,
    get route() {
      return route;
    },
    go,
    get line() {
      return line;
    },
    get G() {
      return G;
    },
    get PZ() {
      return PZ;
    },
    get AN() {
      return AN;
    },
    get OP() {
      return OP;
    },
    get board() {
      return board;
    },
    P,
    eng,
    get plAnalyze() {
      return plAnalyze;
    },
    get plReport() {
      return plReport;
    },
  };
}
