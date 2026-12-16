// Stockfish 19 im Web Worker, mit Warteschlange.
// Zwei Motoren hinter einer Fassade: "lite" (kleines Netz, startet sofort) und "voll" (großes NNUE-Netz,
// 99 MB, wird im Hintergrund aus 5 Teilen geladen und dauerhaft im Cache Storage gehalten).
const LITE_MT = "stockfish-19-lite.js",
  LITE_ST = "stockfish-19-lite-single.js";
let FULL_DIR = "engine/";
try {
  FULL_DIR = new URL("../engine/", import.meta.url).href;
} catch {}
const FULL_JS = FULL_DIR + "stockfish-19.js";
export const FULL_CACHE = "sf19-full-v1";
const MODE_KEY = "sl2_engMode",
  TRY_KEY = "sl2_engTry", // gesetzt, solange die volle Engine startet: bleibt es stehen, ist der Browser dabei abgestürzt
  NOTE_KEY = "sl2_engNote",
  EV_KEY = "sl2_botev",
  LOCK = "sl2-sf19-full";
const ls = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch {}
  },
};
const deErr = (e) => {
  const m = String((e && e.message) || e || "Fehler");
  return /fetch|network|load failed/i.test(m) ? "keine Verbindung" : /memory|alloc/i.test(m) ? "zu wenig Arbeitsspeicher" : m;
};

export function isolated() {
  try {
    return self.crossOriginIsolated === true && typeof SharedArrayBuffer !== "undefined";
  } catch {
    return false;
  }
}
const cores = () => navigator.hardwareConcurrency || 2;
function isMobile() {
  const ua = navigator.userAgent || "";
  if (navigator.userAgentData && navigator.userAgentData.mobile) return true;
  if (/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua)) return true;
  return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; // iPadOS gibt sich als Mac aus
}
export function getMode() {
  try {
    const v = String(localStorage.getItem(MODE_KEY) || "").replace(/"/g, "");
    return v === "full" || v === "lite" ? v : "auto";
  } catch {
    return "auto";
  }
}
// Darf dieses Gerät das volle Netz laden? Gibt "" zurück, wenn ja, sonst den Grund.
export function fullBlocker(mode = getMode()) {
  if (mode === "lite") return "abgeschaltet";
  if (!isolated()) {
    // Ohne Cross-Origin-Isolation gibt es keinen gemeinsamen Speicher für mehrere Kerne
    let emb = false;
    try {
      emb = self.top !== self;
    } catch {
      emb = true;
    }
    return emb ? "läuft nur in der installierten App oder direkt auf der Webseite" : "dieser Browser erlaubt hier keine Mehrkern-Berechnung";
  }
  if (typeof caches === "undefined" && mode !== "full") return "kein Zwischenspeicher";
  if (mode === "full") return "";
  if (isMobile()) return "Mobilgerät";
  if (navigator.deviceMemory != null && navigator.deviceMemory < 4) return "zu wenig Arbeitsspeicher";
  if (cores() < 4) return "zu wenige Kerne";
  if (navigator.connection && navigator.connection.saveData) return "Datensparmodus";
  return "";
}
// Hash-Größe in MB: Der WASM-Build darf bis 2 GB wachsen, das Netz belegt rund 100 MB davon.
function fullHash() {
  const dm = navigator.deviceMemory;
  if (dm == null) return 128;
  return dm >= 8 ? (cores() >= 8 ? 512 : 256) : dm >= 4 ? 128 : 64;
}
const fullThreads = () => Math.max(1, Math.min(12, cores() - 1));

/* ---------- Volles Netz: 5 Teile laden, zusammensetzen, als Blob-URL übergeben ---------- */
let fullMeta = null;
export async function loadFullWasm(onProg = () => {}, strict = false) {
  let cache = null;
  try {
    cache = await caches.open(FULL_CACHE);
  } catch {}
  if (strict && cache && navigator.storage && navigator.storage.estimate && !(await cache.match(FULL_DIR + "stockfish-19.wasm.part0"))) {
    // Auto lädt nur, wenn das Netz danach auch dauerhaft gespeichert werden kann
    const q = await navigator.storage.estimate().catch(() => null);
    if (q && q.quota && q.quota - (q.usage || 0) < 130e6) throw new Error("zu wenig Speicherplatz");
  }
  if (!fullMeta) {
    const u = FULL_DIR + "parts.json";
    let r = cache ? await cache.match(u) : null;
    if (!r) {
      r = await fetch(u);
      if (!r.ok) throw new Error("parts.json: HTTP " + r.status);
      if (cache) cache.put(u, r.clone()).catch(() => {});
    }
    fullMeta = await r.json();
  }
  const meta = fullMeta,
    blobs = [];
  let done = 0,
    fresh = false;
  for (let i = 0; i < meta.parts.length; i++) {
    const url = FULL_DIR + meta.parts[i],
      size = meta.partSizes[i];
    let b = null;
    if (cache) {
      const hit = await cache.match(url);
      if (hit) {
        b = await hit.blob();
        if (b.size !== size) {
          b = null;
          await cache.delete(url);
        }
      }
    }
    if (!b) {
      fresh = true;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Teil " + (i + 1) + ": HTTP " + res.status);
      const rd = res.body.getReader(),
        chunks = [];
      let n = 0;
      for (;;) {
        const { done: end, value } = await rd.read();
        if (end) break;
        chunks.push(value);
        n += value.byteLength;
        onProg(Math.min(0.99, (done + n) / meta.size));
      }
      b = new Blob(chunks, { type: "application/octet-stream" });
      if (b.size !== size) throw new Error("Teil " + (i + 1) + " ist unvollständig");
      if (cache) {
        try {
          // Der Service Worker legt den Teil meist schon selbst ab; sonst hier nachholen
          if (!(await cache.match(url)))
            await cache.put(url, new Response(b, { headers: { "Content-Type": "application/octet-stream", "Content-Length": String(size) } }));
        } catch {}
      }
    }
    done += size;
    onProg(Math.min(0.99, done / meta.size));
    blobs.push(b);
  }
  const wasm = new Blob(blobs, { type: "application/wasm" });
  if (wasm.size !== meta.size) throw new Error("Größe stimmt nicht");
  if (fresh && meta.sha256 && self.crypto && crypto.subtle) {
    // Nur direkt nach dem Herunterladen prüfen (einmalig), nicht bei jedem Start
    const h = new Uint8Array(await crypto.subtle.digest("SHA-256", await wasm.arrayBuffer()));
    const hex = [...h].map((x) => x.toString(16).padStart(2, "0")).join("");
    if (hex !== meta.sha256) {
      if (cache) for (const p of meta.parts) await cache.delete(FULL_DIR + p).catch(() => {});
      throw new Error("Prüfsumme stimmt nicht");
    }
  }
  // Browser bitten, den Cache nicht von selbst zu räumen (Firefox würde dafür nachfragen, dort lassen wir es)
  if (navigator.storage && navigator.storage.persist && !/Firefox/i.test(navigator.userAgent)) navigator.storage.persist().catch(() => {});
  return URL.createObjectURL(wasm);
}

/* ---------- Ein Worker ---------- */
class Core {
  constructor(url, { threads = 1, hash = 64, full = false } = {}) {
    this.threads = threads;
    this.hash = hash;
    this.full = full;
    this.on = null;
    this.fail = null;
    this.dead = false;
    this.name = "";
    this.w = new Worker(url);
    this.w.onmessage = (e) => {
      const l = typeof e.data === "string" ? e.data : String(e.data);
      this.last = Date.now();
      if (l.startsWith("id name ")) this.name = l.slice(8);
      if (this.on) this.on(l);
    };
    // Nur die volle Engine wird bei einem Fehler abgeschaltet (dann übernimmt lite); lite verhält sich wie bisher
    if (full)
      this.w.onerror = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        this.die(new Error((e && e.message) || "Worker-Fehler"));
      };
  }
  die(err) {
    if (this.dead) return;
    this.dead = true;
    const f = this.fail;
    this.fail = null;
    this.on = null;
    try {
      this.w.terminate();
    } catch {}
    if (f) f(err);
  }
  terminate() {
    this.die(new Error("beendet"));
  }
  send(c) {
    if (!this.dead) this.w.postMessage(c);
  }
  wait(c, tok, ms = 0) {
    return new Promise((r, rej) => {
      if (this.dead) return rej(new Error("Engine beendet"));
      let t = 0;
      const end = (f, v) => {
        clearTimeout(t);
        this.on = null;
        this.fail = null;
        f(v);
      };
      if (ms)
        t = setTimeout(() => {
          this.fail = null;
          rej(new Error("Zeitüberschreitung"));
        }, ms);
      this.fail = (e) => end(rej, e);
      this.on = (l) => {
        if (l.startsWith(tok)) end(r);
      };
      this.send(c);
    });
  }
  async init(ms = 0) {
    await this.wait("uci", "uciok", ms);
    this.send("setoption name Hash value " + this.hash);
    if (this.threads > 1) this.send("setoption name Threads value " + this.threads);
    await this.wait("isready", "readyok", ms);
  }
  // depth | movetime ; multipv ; elo (>=1320 limits strength) ; onInfo(lines) for live updates
  // nodes: zusätzliche Knotengrenze zu depth (die Suche endet, sobald Tiefe ODER Knotenzahl erreicht ist)
  go(fen, { depth, movetime, nodes = 0, multipv = 1, elo = 0, onInfo } = {}) {
    return new Promise((res, rej) => {
      if (this.dead) return rej(new Error("Engine beendet"));
      const lines = [];
      let wd = 0;
      const end = (f, v) => {
        clearInterval(wd);
        this.on = null;
        this.fail = null;
        f(v);
      };
      this.fail = (e) => end(rej, e);
      if (this.full) {
        // Wachhund nur für die volle Engine: lange Funkstille heißt abgestürzt (z. B. Speicher voll)
        this.last = Date.now();
        const lim = (movetime || 0) + 90000;
        let tick = Date.now();
        wd = setInterval(() => {
          const now = Date.now();
          if (now - tick > 15000) this.last = now; // Rechner hat geschlafen oder der Tab war gedrosselt
          tick = now;
          if (now - this.last > lim) this.die(new Error("keine Antwort"));
        }, 5000);
      }
      this.send("setoption name UCI_LimitStrength value " + (elo ? "true" : "false"));
      if (elo) this.send("setoption name UCI_Elo value " + elo);
      this.send("setoption name MultiPV value " + multipv);
      this.send("position fen " + fen);
      this.on = (l) => {
        if (l.startsWith("info ") && l.includes(" pv ") && !l.includes("bound")) {
          const t = l.split(" ");
          let i = 0,
            o = { pv: [] };
          while (i < t.length) {
            const k = t[i];
            if (k === "depth") o.depth = +t[++i];
            else if (k === "multipv") o.mpv = +t[++i];
            else if (k === "nodes") o.nodes = +t[++i];
            else if (k === "nps") {
              o.nps = +t[++i];
              if (o.nodes > 200000) this.nps = o.nps; // gemessene Geschwindigkeit dieses Motors
            }
            else if (k === "score") {
              const ty = t[++i],
                v = +t[++i];
              if (ty === "cp") o.cp = v;
              else {
                o.mate = v;
                o.cp = v > 0 ? 10000 - v : -10000 - v;
              }
            } else if (k === "pv") {
              o.pv = t.slice(i + 1);
              break;
            }
            i++;
          }
          lines[(o.mpv || 1) - 1] = o;
          if (onInfo && (o.mpv || 1) === multipv) onInfo(lines.filter(Boolean));
        } else if (l.startsWith("bestmove")) {
          const bm = l.split(" ")[1];
          end(res, { lines: lines.filter(Boolean), best: bm && bm !== "(none)" ? bm : null });
        }
      };
      this.send(movetime ? "go movetime " + movetime : "go depth " + depth + (nodes ? " nodes " + Math.round(nodes) : ""));
    });
  }
  stop() {
    this.send("stop");
  }
}

/* ---------- Fassade: wählt pro Suche den stärksten verfügbaren Motor ---------- */
let fullOwner = null; // es gibt höchstens EINE volle Engine pro Seite
export class Engine {
  // { lite:true } erzwingt das kleine Netz (Hintergrundanalyse), { threads } begrenzt die Kerne
  constructor({ lite = false, threads = 0 } = {}) {
    this.q = Promise.resolve();
    this.onlyLite = lite;
    this.ok = false;
    const mt = isolated();
    const n = mt ? Math.max(1, Math.min(8, threads || cores() - 1)) : 1;
    this.lite = new Core(n > 1 ? LITE_MT : LITE_ST, { threads: n, hash: 64 });
    this.full = null;
    this.cur = this.lite;
    this.act = null;
    this.fullState = "off"; // off | loading | ready | failed
    this.prog = 0;
    this.err = "";
    this.tok = 0;
    this.onStatus = null;
    this.loadMs = 0;
    this.unlock = null;
    this.trying = false;
    if (!lite && typeof addEventListener === "function") {
      addEventListener("online", () => {
        if (this.fullState === "failed" && this.retry) this.applyMode();
      });
      // Normales Schließen oder Neuladen ist kein Absturz
      addEventListener("pagehide", () => {
        if (this.trying) ls.set(TRY_KEY, null);
      });
    }
  }
  get threads() {
    return this.cur.threads;
  }
  get isFull() {
    return !!this.full && this.cur === this.full;
  }
  get mode() {
    return getMode();
  }
  emit() {
    try {
      this.onStatus && this.onStatus(this);
    } catch {}
  }
  run(f) {
    const p = this.q.then(f);
    this.q = p.catch(() => {});
    return p;
  }
  init() {
    return this.run(() => this.lite.init()).then(() => {
      this.ok = true;
      this.emit();
      if (!this.onlyLite) this.applyMode();
    });
  }
  setMode(m) {
    ls.set(MODE_KEY, JSON.stringify(m === "full" || m === "lite" ? m : "auto"));
    ls.set(NOTE_KEY, null);
    this.applyMode();
  }
  // Hinweis für die Anzeige, z. B. "crash": nach einem Absturz beim Laden wurde auf Lite gestellt
  get note() {
    return ls.get(NOTE_KEY) || "";
  }
  applyMode() {
    if (this.onlyLite) return;
    const why = fullBlocker();
    if (!why) {
      if (this.fullState === "off" || this.fullState === "failed") this.startFull();
    } else {
      this.tok++; // bricht ein laufendes Laden ab
      if (this.full || this.fullState !== "off") this.run(() => this.dropFull("off"));
    }
    this.emit();
  }
  dropFull(state, err = "") {
    const c = this.full;
    this.full = null;
    this.cur = this.lite;
    this.fullState = state;
    this.err = err;
    if (fullOwner === this) fullOwner = null;
    if (c) c.terminate();
    if (this.unlock) this.unlock();
    this.unlock = null;
    this.emit();
  }
  // Auch über mehrere Fenster hinweg nur eine volle Engine: Sperre halten, solange sie läuft
  lockFull() {
    if (!navigator.locks || !navigator.locks.request) return Promise.resolve(true);
    return new Promise((res) => {
      navigator.locks
        .request(LOCK, { ifAvailable: true }, (lock) => {
          if (!lock) return res(false);
          res(true);
          return new Promise((r) => (this.unlock = r));
        })
        .catch(() => res(true));
    });
  }
  async startFull() {
    if (this.fullState === "loading" || this.fullState === "ready") return;
    if (fullOwner && fullOwner !== this) return;
    fullOwner = this;
    const tok = ++this.tok,
      t0 = Date.now();
    this.fullState = "loading";
    this.prog = 0;
    this.err = "";
    this.emit();
    let url = null,
      core = null;
    this.retry = false;
    try {
      if (!(await this.lockFull())) throw new Error("läuft schon in einem anderen Fenster");
      if (tok !== this.tok) throw new Error("abgebrochen");
      if (ls.get(TRY_KEY)) {
        // Niemand hält die Sperre, aber ein früherer Start wurde nie fertig: Der Browser ist dabei abgestürzt
        // (zu wenig Speicher). Nicht noch einmal riskieren, bis du es selbst wieder einschaltest.
        ls.set(TRY_KEY, null);
        ls.set(MODE_KEY, JSON.stringify("lite"));
        ls.set(NOTE_KEY, "crash");
        throw new Error("beim letzten Laden abgestürzt");
      }
      let lastP = -1;
      this.retry = true; // Ladefehler: bei neuer Verbindung noch einmal versuchen
      url = await loadFullWasm((p) => {
        this.prog = p;
        const r = Math.round(p * 100);
        if (r !== lastP) {
          lastP = r;
          this.emit();
        }
      }, getMode() === "auto");
      this.retry = false;
      if (tok !== this.tok) throw new Error("abgebrochen");
      ls.set(TRY_KEY, "1");
      this.trying = true;
      core = new Core(FULL_JS + "#" + encodeURIComponent(url), { threads: fullThreads(), hash: fullHash(), full: true });
      await core.init(180000);
      this.trying = false;
      ls.set(TRY_KEY, null);
      if (tok !== this.tok) throw new Error("abgebrochen");
      // Erst zwischen zwei Suchen umschalten: eine laufende Suche rechnet auf lite zu Ende
      await this.run(() => {
        if (tok !== this.tok) throw new Error("abgebrochen");
        this.full = core;
        this.cur = core;
        this.fullState = "ready";
        this.prog = 1;
        this.loadMs = Date.now() - t0;
      });
    } catch (e) {
      if (core) core.terminate();
      if (this.trying) ls.set(TRY_KEY, null);
      this.trying = false;
      if (fullOwner === this) fullOwner = null;
      if (this.unlock) this.unlock();
      this.unlock = null;
      if (tok === this.tok) {
        this.fullState = "failed";
        this.err = deErr(e);
      } else if (this.fullState === "loading") this.fullState = "off";
    } finally {
      if (url) URL.revokeObjectURL(url);
    }
    this.emit();
  }
  // Suchen mit Elo-Begrenzung und sehr flache Suchen (schwächere Gegner, schnelle Vorschau der Auswertung)
  // laufen immer auf lite, wie bisher. Alles andere nimmt den stärksten Motor, der gerade bereit ist.
  // { lite:true } erzwingt lite für diese eine Suche (beide Worker bleiben geladen, das Wechseln kostet nichts).
  // { nodes } gilt nur für das volle Netz: lite rechnet immer bis zur verlangten Tiefe.
  go(fen, opts = {}) {
    return this.run(async () => {
      const c = opts.lite || opts.elo || (!opts.movetime && opts.depth <= 10) ? this.lite : this.cur;
      if (opts.nodes && !c.full) opts = { ...opts, nodes: 0 };
      this.act = c;
      try {
        const r = await c.go(fen, opts);
        r.full = c.full;
        r.threads = c.threads;
        return r;
      } catch (e) {
        if (c !== this.full && !c.full) throw e;
        // Volle Engine ausgefallen: nie hängen bleiben, mit lite weiterrechnen
        if (this.full === c) this.dropFull("failed", deErr(e));
        this.act = this.lite;
        const r = await this.lite.go(fen, { ...opts, nodes: 0 });
        r.full = false;
        r.threads = this.lite.threads;
        return r;
      } finally {
        this.act = null;
      }
    });
  }
  stop() {
    (this.act || this.cur).stop();
  }
  // Um wie viele Halbzüge die Auswertung tiefer rechnen darf, ohne spürbar länger zu dauern (nur volles Netz):
  // +1, wenn gespeicherte Suchen des stärksten Gegners mindestens 40 % der Stellungen sparen,
  // +1, wenn dieser Rechner sehr schnell ist (gemessene Knoten pro Sekunde, vor der ersten Messung geschätzt).
  depthBonus(saved = 0) {
    if (!this.isFull) return 0;
    const n = this.full.nps || this.full.threads * 300000;
    return (saved >= 0.4 ? 1 : 0) + (n >= 6e6 ? 1 : 0);
  }
  // Knotengrenze pro Stellung für die Auswertung mit vollem Netz. Das volle Netz schafft nur etwa halb so viele
  // Knoten pro Sekunde wie lite (gemessen: 0,71 gegen 1,41 Mio. auf 3 Kernen). Es bekommt deshalb pro Stellung
  // höchstens halb so viele Knoten, wie lite im Mittel für Tiefe d braucht (lite, Tiefe 15, 2 Linien: 815 000 Knoten,
  // je Halbzug Faktor 1,6). So dauert keine Stellung länger als bei lite im Mittel.
  revNodes(d) {
    if (!this.isFull) return 0;
    return Math.round(407500 * Math.pow(1.6, d - 15));
  }
  info() {
    return {
      full: this.isFull,
      state: this.fullState,
      mode: getMode(),
      threads: this.cur.threads,
      hash: this.cur.hash,
      name: this.cur.name,
      prog: this.prog,
      err: this.err,
      blocker: fullBlocker(),
      iso: isolated(),
      note: this.note,
      loadMs: this.loadMs,
    };
  }
  statusText() {
    const k = (n) => n + (n === 1 ? " Kern" : " Kerne");
    if (!this.ok) return "Stockfish lädt …";
    if (this.isFull) return `Stockfish 19 · volles Netz · ${k(this.full.threads)}`;
    let s = `Stockfish 19 lite · ${k(this.lite.threads)}`;
    if (this.onlyLite) return s;
    if (this.fullState === "loading") s += ` · Volles Netz lädt … ${Math.round(this.prog * 100)} %`;
    else if (this.fullState === "failed") s += " · volles Netz nicht geladen (" + (this.err || "Fehler") + ")";
    else if (getMode() === "full" && fullBlocker()) s += " · volles Netz: " + fullBlocker();
    return s;
  }
}

/* ---------- Gespeicherte Suchergebnisse des stärksten Gegners (für die Auswertung) ---------- */
// Schlüssel: FEN der Stellung, in der der Gegner am Zug war. Wert: [Tiefe, cp, Matt|null, pv]
let evMap = null;
function evLoad() {
  if (evMap) return evMap;
  evMap = new Map();
  try {
    for (const [f, ...v] of JSON.parse(localStorage.getItem(EV_KEY) || "[]")) evMap.set(f, v);
  } catch {}
  return evMap;
}
let evT = 0;
export const botEvals = {
  put(fen, l) {
    if (!l || !l.pv || !l.pv[0] || !l.depth) return;
    const m = evLoad();
    m.delete(fen);
    m.set(fen, [l.depth, l.cp, l.mate ?? null, l.pv.slice(0, 10).join(" ")]);
    while (m.size > 500) m.delete(m.keys().next().value);
    clearTimeout(evT);
    evT = setTimeout(() => {
      try {
        localStorage.setItem(EV_KEY, JSON.stringify([...m].map(([f, v]) => [f, ...v])));
      } catch {}
    }, 400);
  },
  // Ergebnis im Format einer Engine-Linie, wenn die gespeicherte Tiefe reicht
  get(fen, minDepth = 0) {
    const v = evLoad().get(fen);
    if (!v || v[0] < minDepth) return null;
    const o = { depth: v[0], cp: v[1], pv: v[3].split(" "), saved: true };
    if (v[2] != null) o.mate = v[2];
    return o;
  },
};
