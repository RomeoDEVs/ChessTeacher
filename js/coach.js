// Bewertung und Erklärung von Zügen (Lichess-Formeln, Schwellen nach Erwartungspunkten)
import { Chess } from "../chess.js";
export const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
export const NAME = { p: "Bauer", n: "Springer", b: "Läufer", r: "Turm", q: "Dame", k: "König" };
export const AKK = { p: "den Bauern", n: "den Springer", b: "den Läufer", r: "den Turm", q: "die Dame", k: "den König" };
export const NOM = { p: "der Bauer", n: "der Springer", b: "der Läufer", r: "der Turm", q: "die Dame", k: "der König" };
export const CLS = {
  brilliant: { t: "Brillant", s: "!!", c: "#1bb5ad" },
  great: { t: "Großartig", s: "!", c: "#4a86e0" },
  best: { t: "Bester Zug", s: "★", c: "#62a744" },
  excellent: { t: "Exzellent", s: "👍", c: "#8bc24a" },
  good: { t: "Gut", s: "✓", c: "#93a69c" },
  book: { t: "Buchzug", s: "📖", c: "#a98863" },
  inacc: { t: "Ungenauigkeit", s: "?!", c: "#e6b422" },
  mistake: { t: "Fehler", s: "?", c: "#ef8a2a" },
  miss: { t: "Verpasst", s: "✗", c: "#e0604a" },
  blunder: { t: "Patzer", s: "??", c: "#d9352c" },
};
export const ORDER = ["brilliant", "great", "best", "excellent", "good", "book", "inacc", "mistake", "miss", "blunder"];
export const de = (s) => s.replace(/[NBRQ]/g, (c) => ({ N: "S", B: "L", R: "T", Q: "D" })[c]);
export const win = (cp) => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
export const accOf = (d) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * d) - 3.1669));
export const uciOf = (m) => m.from + m.to + (m.promotion || "");
export function pvSan(fen, pv, n = 6) {
  const c = new Chess(fen),
    o = [];
  for (const u of (pv || []).slice(0, n)) {
    try {
      o.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }));
    } catch {
      break;
    }
  }
  return o;
}
export function fmtLine(fen, pv, n = 5) {
  let no = +fen.split(" ")[5],
    side = fen.split(" ")[1],
    s = "";
  for (const m of pvSan(fen, pv, n)) {
    if (side === "w") s += no + ". ";
    else if (!s) s += no + "… ";
    s += de(m.san) + " ";
    if (side === "b") no++;
    side = side === "w" ? "b" : "w";
  }
  return s.trim();
}
export function matDiff(c, col) {
  let d = 0;
  for (const r of c.board()) for (const p of r) if (p) d += (p.color === col ? 1 : -1) * VAL[p.type];
  return d;
}
export function hangs(c, sq) {
  const p = c.get(sq);
  if (!p || p.type === "k") return false;
  const en = p.color === "w" ? "b" : "w";
  const att = c.attackers(sq, en);
  if (!att.length) return false;
  const def = c.attackers(sq, p.color);
  const minA = Math.min(...att.map((s) => VAL[c.get(s).type] || 100));
  return !def.length || minA < VAL[p.type];
}
export function evalTxt(e) {
  if (!e) return "…";
  if (e.mate != null) return (e.mate > 0 ? "+" : "-") + "M" + Math.abs(e.mate);
  return (e.cp > 0 ? "+" : "") + (e.cp / 100).toFixed(1);
}

export function classify(r, prevCls, inBook) {
  const bestL = r.bl[0],
    sec = r.bl[1],
    played = uciOf(r.move);
  const bestCp = bestL.cp,
    playedCp = played === bestL.pv[0] ? bestCp : -r.al.cp;
  const wb = win(bestCp),
    wa = win(playedCp),
    drop = Math.max(0, wb - wa),
    loss = drop / 100;
  let k =
    played === bestL.pv[0] || loss <= 0.0001
      ? "best"
      : loss <= 0.02
        ? "excellent"
        : loss <= 0.05
          ? "good"
          : loss <= 0.1
            ? "inacc"
            : loss <= 0.2
              ? "mistake"
              : "blunder";
  const after = new Chess(r.fenAfter),
    col = r.move.color;
  const c2 = new Chess(r.fenAfter);
  let endMat = matDiff(c2, col);
  for (const m of pvSan(r.fenAfter, r.al.pv || [], 4)) {
    c2.move(m.san);
    endMat = matDiff(c2, col);
  }
  const matLoss = matDiff(new Chess(r.fenBefore), col) - endMat;
  const allowsMate = playedCp <= -9000 && bestCp > -9000;
  if (allowsMate) k = "blunder";
  else if (k === "blunder" && matLoss < 2 && wa > 15) k = "mistake";
  if (k === "best" || k === "excellent") {
    const mv = r.move,
      sac = VAL[mv.piece] >= 3 && !mv.promotion && hangs(after, mv.to) && !(mv.captured && VAL[mv.captured] >= VAL[mv.piece]);
    if (sec && wb - win(sec.cp) >= 20 && wa >= 40 && wb < 97) k = "great";
    if (sac && wa >= 50 && (wb < 95 || playedCp >= 9000)) k = "brilliant";
  }
  if (["inacc", "mistake", "blunder"].includes(k) && ["mistake", "blunder"].includes(prevCls) && wb >= 60 && drop >= 10)
    k = "miss";
  if (inBook && ["best", "excellent", "good", "great"].includes(k)) k = "book";
  return { k, wb, wa, bestCp, playedCp, matLoss, allowsMate, after };
}
export function describeMove(m, fenBefore) {
  const parts = [];
  if (m.san.includes("#")) return "setzt matt";
  if (m.flags.includes("k") || m.flags.includes("q")) parts.push("bringt den König mit der Rochade in Sicherheit");
  else if (m.captured) parts.push("schlägt " + AKK[m.captured] + " auf " + m.to);
  if (m.promotion) parts.push("wandelt in " + (m.promotion === "q" ? "eine Dame" : "einen " + NAME[m.promotion]) + " um");
  if (m.san.includes("+")) parts.push("gibt Schach");
  const mv = +fenBefore.split(" ")[5];
  if (!parts.length && mv <= 12 && ["n", "b"].includes(m.piece) && (m.from[1] === "1" || m.from[1] === "8"))
    parts.push("entwickelt eine Leichtfigur");
  if (!parts.length && m.piece === "p" && ["d4", "e4", "d5", "e5", "c4", "c5"].includes(m.to) && mv <= 10)
    parts.push("kämpft um das Zentrum");
  if (!parts.length) {
    const a = new Chess(fenBefore);
    a.move(m.san);
    const en = m.color === "w" ? "b" : "w";
    const tg = a
      .board()
      .flat()
      .filter((p) => p && p.color === en && p.type !== "p" && hangs(a, p.square));
    if (tg.length) parts.push("greift " + AKK[tg[0].type] + " auf " + tg[0].square + " an");
  }
  return parts.join(" und ");
}
export function tipFor(elo, k) {
  if (!["inacc", "mistake", "blunder", "miss"].includes(k)) return "";
  if (k === "miss")
    return "Frag nach jedem Zug des Gegners zuerst: Was hat er damit aufgegeben? Steht jetzt etwas ungedeckt, und gewinnt ein Schach oder ein Schlagzug etwas?";
  if (elo < 1200)
    return "Prüf vor jedem Zug drei Dinge: Welche Schachs, welche Schlagzüge und welche Drohungen hat der Gegner danach? Zieh erst, wenn du auf alle eine Antwort hast.";
  if (elo < 1600) return "Zähl bei jedem Abtausch Angreifer und Verteidiger und rechne die Schlagfolge zu Ende, bis kein Schach und kein Schlagzug mehr folgt.";
  if (elo < 2000) return "Frag dich vor dem Zug, was der Gegner als Nächstes will (Prophylaxe), und vergleich zwei oder drei Kandidatenzüge, statt den ersten brauchbaren zu spielen.";
  return "Such zuerst die erzwingenden Züge beider Seiten und prüf die Endstellung deiner Variante mit frischem Blick: Hängt dort etwas, gibt es einen Zwischenzug?";
}
export function explain(r, c, opening) {
  const m = r.move,
    bestM = pvSan(r.fenBefore, r.bl[0].pv, 1)[0],
    parts = [];
  const good = ["brilliant", "great", "best", "excellent", "good", "book"].includes(c.k);
  if (c.k === "book")
    parts.push(
      `Ein bewährter Theoriezug${opening ? " (" + opening + ")" : ""}. ${describeMove(m, r.fenBefore) ? "Er " + describeMove(m, r.fenBefore) + "." : ""}`,
    );
  else if (c.k === "brilliant")
    parts.push(
      `${de(m.san)} opfert ${AKK[m.piece]} auf ${m.to}. Die Figur scheint zu hängen, aber das Schlagen bringt dem Gegner nichts ein. Beste Fortsetzung: ${fmtLine(r.fenAfter, r.al.pv, 6)}.`,
    );
  else if (c.k === "great")
    parts.push(
      `Der einzige gute Zug in dieser Stellung. Jede Alternative wäre deutlich schlechter gewesen.${describeMove(m, r.fenBefore) ? " Er " + describeMove(m, r.fenBefore) + "." : ""}`,
    );
  else if (good) {
    const d = describeMove(m, r.fenBefore);
    parts.push(
      (c.k === "best"
        ? "Der beste Zug, genau die erste Wahl der Engine."
        : c.k === "excellent"
          ? "Fast so gut wie der beste Zug."
          : "Spielbar, aber es gab einen stärkeren Zug.") + (d ? " Er " + d + "." : ""),
    );
  }
  if (!good) {
    if (c.allowsMate) {
      const mt = r.al.mate || 1;
      parts.push(`Der Zug lässt ein Matt in ${Math.abs(mt)} zu: ${fmtLine(r.fenAfter, r.al.pv, Math.min(9, Math.abs(mt) * 2))}.`);
    } else {
      const a = c.after,
        mine = a
          .board()
          .flat()
          .filter((p) => p && p.color === m.color && p.type !== "p" && p.type !== "k" && hangs(a, p.square));
      const own = mine.find((p) => p.square === m.to) || mine.sort((x, y) => VAL[y.type] - VAL[x.type])[0];
      if (own && c.matLoss >= 2) {
        const n = NOM[own.type];
        parts.push(
          `Danach steht ${n} auf ${own.square} ${a.attackers(own.square, own.color).length ? "nicht ausreichend gedeckt" : "ungedeckt"}.`,
        );
      }
      const rep = pvSan(r.fenAfter, r.al.pv, 1)[0];
      if (rep) {
        let s = `Der Gegner antwortet am stärksten mit ${de(rep.san)}`;
        const b2 = new Chess(r.fenAfter);
        b2.move(rep.san);
        const targets = b2
          .board()
          .flat()
          .filter(
            (p) =>
              p &&
              p.color === m.color &&
              (p.type === "k" ? b2.inCheck() : VAL[p.type] >= 3) &&
              b2.attackers(p.square, rep.color).includes(rep.to),
          );
        if (targets.length >= 2)
          s += " (Doppelangriff auf " + targets.map((p) => NAME[p.type] + " " + p.square).join(" und ") + ")";
        if (c.matLoss >= 1) s += ` und gewinnt Material im Wert von ${c.matLoss === 1 ? "einem Bauern" : c.matLoss + " Bauern"}`;
        parts.push(s + ": " + fmtLine(r.fenAfter, r.al.pv, 5) + ".");
      }
    }
    if (c.k === "miss") parts.push("Der Gegner hatte mit seinem letzten Zug gepatzt, und diese Chance bleibt hier ungenutzt.");
    const pr = principle(m, r.fenBefore, bestM);
    if (pr) parts.push(pr);
    if (bestM) {
      const d = describeMove(bestM, r.fenBefore);
      const bl = r.bl[0];
      parts.push(
        `Besser war ${de(bestM.san)}${bl.mate > 0 ? ", das erzwingt Matt in " + bl.mate + " und beendet die Partie" : d ? ", das " + d : ""}. Idee: ${fmtLine(r.fenBefore, bl.pv, 5)}.`,
      );
    }
  } else if (c.k === "good" && bestM && uciOf(m) !== r.bl[0].pv[0]) {
    parts.push(`Noch genauer war ${de(bestM.san)}.`);
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
}
// Eröffnungsprinzipien als zusätzliche Erklärung
function principle(m, fen, bestM) {
  const mv = +fen.split(" ")[5];
  if (mv > 12) return "";
  if (bestM && (bestM.flags.includes("k") || bestM.flags.includes("q")))
    return "Prinzip: Bring deinen König früh mit der Rochade in Sicherheit.";
  if (m.piece === "q" && !m.captured && mv <= 8)
    return "Prinzip: Zieh die Dame nicht zu früh. Der Gegner greift sie mit Entwicklungszügen an und gewinnt dabei Zeit.";
  if (m.piece === "k" && !m.flags.includes("k") && !m.flags.includes("q"))
    return "Prinzip: Ein Königszug in der Eröffnung kostet das Rochaderecht, und der König bleibt in der Mitte stehen.";
  if (m.piece === "p" && !m.captured && "abgh".includes(m.from[0]) && mv <= 8)
    return "Prinzip: Züge mit den Flügelbauern kosten in der Eröffnung Zeit. Entwickle lieber Springer und Läufer.";
  if (bestM && ["n", "b"].includes(bestM.piece) && (bestM.from[1] === "1" || bestM.from[1] === "8") && !bestM.captured)
    return "Prinzip: Entwickle in der Eröffnung zuerst deine Leichtfiguren, also Springer und Läufer.";
  return "";
}
