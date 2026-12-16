// Brett-Komponente: SVG-Figuren, Klick- und Zieh-Eingabe, Pfeile, Markierungen, Animation
import { Chess } from "../chess.js";

const FILES = "abcdefgh";
export const sqXY = (s, orient) => {
  let f = s.charCodeAt(0) - 97,
    r = +s[1] - 1;
  if (orient === "b") {
    f = 7 - f;
    r = 7 - r;
  }
  return [f, 7 - r];
};

let spriteReady = null;
export function loadSprite() {
  if (!spriteReady)
    spriteReady = fetch("pieces.svg")
      .then((r) => r.text())
      .then((t) => {
        const d = document.createElement("div");
        d.style.display = "none";
        d.innerHTML = t.replace(/<\?xml[^>]*>/, "");
        document.body.appendChild(d);
      })
      .catch(() => {});
  return spriteReady;
}
export const pieceSvg = (c, t) => `<svg viewBox="0 0 40 40" class="pc"><use href="#${c}${t}"/></svg>`;

let audio = null;
export function sound(kind) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const a = audio,
      t = a.currentTime;
    const o = a.createOscillator(),
      g = a.createGain();
    o.connect(g);
    g.connect(a.destination);
    const f = { move: 420, capture: 260, check: 720, good: 880, bad: 180, end: 330 }[kind] || 400;
    o.type = kind === "capture" ? "triangle" : "sine";
    o.frequency.setValueAtTime(f, t);
    if (kind === "good") o.frequency.setValueAtTime(1175, t + 0.09);
    if (kind === "bad") o.frequency.linearRampToValueAtTime(120, t + 0.2);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (kind === "good" || kind === "bad" ? 0.28 : 0.12));
    o.start(t);
    o.stop(t + 0.3);
  } catch {}
}
export const soundsOn = { v: true };

export class Board {
  constructor(el, opt = {}) {
    this.el = el;
    this.opt = opt;
    this.orient = "w";
    this.fen = new Chess().fen();
    this.last = null;
    this.sel = null;
    this.arrows = [];
    this.userArrows = [];
    this.marks = {};
    this.badge = null;
    this.pre = null;
    el.classList.add("board");
    el.innerHTML = '<div class="sqs"></div><svg class="arw" viewBox="0 0 8 8"></svg><div class="promo"></div>';
    this.sqs = el.querySelector(".sqs");
    this.svg = el.querySelector(".arw");
    this.promoEl = el.querySelector(".promo");
    this.ghost = document.querySelector(".ghost");
    if (!this.ghost) {
      this.ghost = document.createElement("div");
      this.ghost.className = "ghost";
      document.body.appendChild(this.ghost);
    }
    this.bind();
  }
  chess() {
    return new Chess(this.fen, { skipValidation: true });
  }
  set(fen, { last = null, animate = false, orient } = {}) {
    const prev = this.fen;
    // ein noch offener Umwandlungsdialog gehört zur alten Stellung: schließen und den Zug verwerfen
    if (this.promoR) this.promoR(null);
    this.fen = fen;
    this.last = last;
    this.sel = null;
    this.userArrows = [];
    if (orient) this.orient = orient;
    this.render();
    if (animate && last) this.animate(last);
  }
  flip() {
    this.orient = this.orient === "w" ? "b" : "w";
    this.render();
  }
  setArrows(a) {
    this.arrows = a || [];
    this.drawArrows();
  }
  setMarks(m) {
    this.marks = m || {};
    this.render();
  }
  setBadge(b) {
    this.badge = b;
    this.render();
  }
  render() {
    const c = this.chess(),
      legal = this.sel ? c.moves({ square: this.sel, verbose: true }) : [];
    let h = "";
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++) {
        const f = this.orient === "w" ? x : 7 - x,
          r = this.orient === "w" ? 7 - y : y,
          s = FILES[f] + (r + 1),
          p = c.get(s);
        const cl = ["sq", (f + r) % 2 ? "l" : "d"];
        if (this.last && (s === this.last.from || s === this.last.to)) cl.push("last");
        if (s === this.sel) cl.push("sel");
        if (this.pre && (s === this.pre.from || s === this.pre.to)) cl.push("pre");
        if (this.marks[s]) cl.push("mk-" + this.marks[s]);
        if (p && p.type === "k" && p.color === c.turn() && c.inCheck()) cl.push("chk");
        const lm = legal.find((m) => m.to === s);
        if (lm) cl.push(lm.captured ? "cap" : "dot");
        let inner = p ? pieceSvg(p.color, p.type) : "";
        if (x === 0) inner += `<span class="co r">${r + 1}</span>`;
        if (y === 7) inner += `<span class="co f">${FILES[f]}</span>`;
        if (this.badge && this.badge.sq === s)
          inner += `<span class="bdg" style="background:${this.badge.c}">${this.badge.s}</span>`;
        h += `<div class="${cl.join(" ")}" data-s="${s}">${inner}</div>`;
      }
    this.sqs.innerHTML = h;
    this.drawArrows();
  }
  animate(m) {
    const el = this.sqs.querySelector(`[data-s="${m.to}"] .pc`);
    if (!el) return;
    const [x1, y1] = sqXY(m.from, this.orient),
      [x2, y2] = sqXY(m.to, this.orient);
    el.style.transition = "none";
    el.style.transform = `translate(${(x1 - x2) * 100}%,${(y1 - y2) * 100}%)`;
    el.getBoundingClientRect();
    el.style.transition = "transform .18s ease-out";
    el.style.transform = "";
  }
  drawArrows() {
    const one = (a) => {
      if (a.to === a.from || !a.to)
        return `<circle cx="${sqXY(a.from, this.orient)[0] + 0.5}" cy="${sqXY(a.from, this.orient)[1] + 0.5}" r=".44" fill="none" stroke="${a.c}" stroke-width=".08" opacity=".85"/>`;
      const [x1, y1] = sqXY(a.from, this.orient).map((v) => v + 0.5),
        [x2, y2] = sqXY(a.to, this.orient).map((v) => v + 0.5);
      // Springerzug: L-förmiger Pfeil, erst die lange Richtung, dann um die Ecke
      const dx = x2 - x1,
        dy = y2 - y1;
      if ((Math.abs(dx) === 1 && Math.abs(dy) === 2) || (Math.abs(dx) === 2 && Math.abs(dy) === 1)) {
        const [cx, cy] = Math.abs(dx) === 2 ? [x2, y1] : [x1, y2];
        const an = Math.atan2(y2 - cy, x2 - cx),
          ex = x2 - Math.cos(an) * 0.38,
          ey = y2 - Math.sin(an) * 0.38,
          hx = x2 - Math.cos(an) * 0.05,
          hy = y2 - Math.sin(an) * 0.05,
          px = Math.cos(an + Math.PI / 2) * 0.27,
          py = Math.sin(an + Math.PI / 2) * 0.27;
        return `<g opacity="${a.o || 0.8}"><polyline points="${x1},${y1} ${cx},${cy} ${ex},${ey}" fill="none" stroke="${a.c}" stroke-width=".17" stroke-linecap="round" stroke-linejoin="round"/><polygon points="${hx},${hy} ${ex + px},${ey + py} ${ex - px},${ey - py}" fill="${a.c}"/></g>`;
      }
      const an = Math.atan2(y2 - y1, x2 - x1),
        L = Math.hypot(x2 - x1, y2 - y1) - 0.38,
        ex = x1 + Math.cos(an) * L,
        ey = y1 + Math.sin(an) * L,
        hx = x1 + Math.cos(an) * (L + 0.33),
        hy = y1 + Math.sin(an) * (L + 0.33),
        px = Math.cos(an + Math.PI / 2) * 0.27,
        py = Math.sin(an + Math.PI / 2) * 0.27;
      return `<g opacity="${a.o || 0.8}"><line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="${a.c}" stroke-width=".17" stroke-linecap="round"/><polygon points="${hx},${hy} ${ex + px},${ey + py} ${ex - px},${ey - py}" fill="${a.c}"/></g>`;
    };
    this.svg.innerHTML = [...this.arrows, ...this.userArrows].map(one).join("");
  }
  canMove() {
    return this.opt.canMove ? this.opt.canMove(this.chess()) : false;
  }
  sqAt(e) {
    const t = document.elementFromPoint(e.clientX, e.clientY);
    return t && this.el.contains(t) ? t.closest(".sq")?.dataset.s : null;
  }
  bind() {
    const el = this.el;
    let drag = null,
      rdrag = null;
    el.addEventListener("contextmenu", (e) => e.preventDefault());
    el.addEventListener("pointerdown", (e) => {
      const s = e.target.closest(".sq")?.dataset.s;
      if (!s) return;
      if (e.button === 2) {
        if (this.pre) {
          this.clearPre();
          return;
        }
        rdrag = { s };
        return;
      }
      if (this.userArrows.length) {
        this.userArrows = [];
        this.drawArrows();
      }
      if (!this.canMove()) {
        const col = this.opt.canPremove && this.opt.canPremove();
        if (!col) return;
        const c = this.chess(),
          p = c.get(s);
        if (this.sel && s !== this.sel && !(p && p.color === col)) {
          this.setPre(this.sel, s);
          return;
        }
        if (p && p.color === col) {
          const again = this.sel === s;
          if (this.pre) {
            this.pre = null;
            this.opt.onPremove && this.opt.onPremove(null);
          }
          this.sel = s;
          this.render();
          drag = { s, x: e.clientX, y: e.clientY, moved: false, again, pre: true };
          this.ghost.innerHTML = pieceSvg(p.color, p.type);
          const w = this.el.clientWidth / 8;
          this.ghost.style.width = this.ghost.style.height = w + "px";
          el.setPointerCapture(e.pointerId);
        } else {
          this.sel = null;
          this.clearPre();
        }
        return;
      }
      const c = this.chess(),
        p = c.get(s);
      if (this.sel && s !== this.sel && c.moves({ square: this.sel, verbose: true }).some((m) => m.to === s)) {
        this.tryMove(this.sel, s);
        return;
      }
      if (p && p.color === c.turn()) {
        const again = this.sel === s;
        this.sel = s;
        this.render();
        drag = { s, x: e.clientX, y: e.clientY, moved: false, again };
        this.ghost.innerHTML = pieceSvg(p.color, p.type);
        const w = this.el.clientWidth / 8;
        this.ghost.style.width = this.ghost.style.height = w + "px";
        el.setPointerCapture(e.pointerId);
      } else {
        this.sel = null;
        this.render();
      }
    });
    el.addEventListener("pointermove", (e) => {
      if (!drag) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) {
        drag.moved = true;
        this.ghost.style.display = "block";
        const o = this.sqs.querySelector(`[data-s="${drag.s}"] .pc`);
        if (o) o.style.opacity = ".25";
      }
      if (drag.moved) {
        this.ghost.style.left = e.clientX + "px";
        this.ghost.style.top = e.clientY + "px";
      }
    });
    el.addEventListener("pointerup", (e) => {
      if (rdrag) {
        const t = this.sqAt(e) || rdrag.s;
        const i = this.userArrows.findIndex((a) => a.from === rdrag.s && a.to === t);
        if (i >= 0) this.userArrows.splice(i, 1);
        else this.userArrows.push({ from: rdrag.s, to: t, c: "#f2a33a", o: 0.85 });
        rdrag = null;
        this.drawArrows();
        return;
      }
      if (!drag) return;
      const d = drag;
      drag = null;
      this.ghost.style.display = "none";
      if (!d.moved) {
        if (d.again) {
          this.sel = null;
          this.render();
        }
        return;
      }
      const t = this.sqAt(e);
      // Vorauszug nur, solange der Gegner noch am Zug ist. Hat er während des Ziehens gezogen, ist das Loslassen ein normaler Zug
      if (d.pre && !this.canMove()) {
        if (t && t !== d.s) this.setPre(d.s, t);
        else this.render();
        return;
      }
      if (t && t !== d.s && this.canMove()) this.tryMove(d.s, t, true);
      else this.render();
    });
    // Abgebrochene Geste (z. B. das Handy übernimmt die Berührung): wie Loslassen außerhalb des Bretts, sonst bleibt die Figur hängen
    el.addEventListener("pointercancel", () => {
      rdrag = null;
      if (!drag) return;
      const d = drag;
      drag = null;
      this.ghost.style.display = "none";
      if (d.moved) this.render();
    });
  }
  setPre(from, to) {
    this.pre = { from, to };
    this.sel = null;
    this.render();
    this.opt.onPremove && this.opt.onPremove(this.pre);
  }
  clearPre() {
    if (!this.pre && !this.sel) return;
    this.pre = null;
    this.sel = null;
    this.render();
    this.opt.onPremove && this.opt.onPremove(null);
  }
  askPromo(col) {
    if (this.promoR) this.promoR(null);
    return new Promise((r) => {
      const p = this.promoEl;
      const done = (v) => {
        this.promoR = null;
        p.style.display = "none";
        r(v);
      };
      this.promoR = done;
      p.innerHTML =
        "<div>" + ["q", "r", "b", "n"].map((t) => `<button data-p="${t}">${pieceSvg(col, t)}</button>`).join("") + "</div>";
      p.style.display = "grid";
      p.onclick = (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        done(b.dataset.p);
      };
    });
  }
  async tryMove(from, to, dragged, pr) {
    const c = this.chess(),
      mv = c.moves({ square: from, verbose: true }).filter((m) => m.to === to);
    this.sel = null;
    if (!mv.length) {
      this.render();
      return;
    }
    let promo = pr;
    if (mv[0].promotion && !promo) {
      promo = await this.askPromo(mv[0].color);
      // Dialog wurde verworfen (Stellung hat gewechselt) oder man darf inzwischen nicht mehr ziehen (Partie vorbei)
      if (!promo) return;
      if (this.opt.canMove && !this.canMove()) {
        this.render();
        return;
      }
    }
    const m = c.move({ from, to, promotion: promo });
    this.set(c.fen(), { last: m, animate: !dragged });
    playSound(m, c);
    this.opt.onMove && this.opt.onMove(m, c);
  }
}
export function playSound(m, c) {
  if (!soundsOn.v) return;
  sound(c.inCheck() ? "check" : m.captured ? "capture" : "move");
}
