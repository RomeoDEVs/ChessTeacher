// Stockfish 19 (lite, single-threaded) im Web Worker, mit Warteschlange
export class Engine {
  constructor() {
    this.q = Promise.resolve();
    this.on = null;
    this.gen = 0;
    // Mehrere Kerne nur, wenn der Browser SharedArrayBuffer erlaubt (cross-origin isolated)
    this.threads = 1;
    let mt = false;
    try {
      mt = self.crossOriginIsolated === true && typeof SharedArrayBuffer !== "undefined";
    } catch {}
    if (mt) this.threads = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 2) - 1));
    this.w = new Worker(this.threads > 1 ? "stockfish-19-lite.js" : "stockfish-19-lite-single.js");
    this.w.onmessage = (e) => {
      const l = typeof e.data === "string" ? e.data : String(e.data);
      if (this.on) this.on(l);
    };
  }
  send(c) {
    this.w.postMessage(c);
  }
  wait(c, tok) {
    return new Promise((r) => {
      this.on = (l) => {
        if (l.startsWith(tok)) {
          this.on = null;
          r();
        }
      };
      this.send(c);
    });
  }
  run(f) {
    const p = this.q.then(f);
    this.q = p.catch(() => {});
    return p;
  }
  init() {
    return this.run(async () => {
      await this.wait("uci", "uciok");
      this.send("setoption name Hash value 64");
      if (this.threads > 1) this.send("setoption name Threads value " + this.threads);
      await this.wait("isready", "readyok");
    });
  }
  // depth | movetime ; multipv ; elo (>=1320 limits strength) ; onInfo(lines) for live updates
  go(fen, { depth, movetime, multipv = 1, elo = 0, onInfo } = {}) {
    return this.run(
      () =>
        new Promise((res) => {
          const lines = [];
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
              this.on = null;
              const bm = l.split(" ")[1];
              res({ lines: lines.filter(Boolean), best: bm && bm !== "(none)" ? bm : null });
            }
          };
          this.send(movetime ? "go movetime " + movetime : "go depth " + depth);
        }),
    );
  }
  stop() {
    this.send("stop");
  }
}
