# Schema der Eröffnungskurse (js/courses_w.js, js/courses_b.js)

`export const COURSES_W = { <openingId>: Course, ... }` bzw. `COURSES_B`.
`openingId` ist die id aus `OPENINGS` in js/content.js. Die Lernseite ist `OPENINGS[id].side` ('w' oder 'b').

```js
Course = {
  intro: 'string',        // 2–4 Sätze: Charakter der Eröffnung, für wen sie passt
  structure: 'string',    // typische Bauernstruktur und was daraus folgt (2–3 Sätze)
  goals: ['string', ...], // 3–5 Leitideen, je ein Satz
  chapters: [Chapter, ...],   // Hauptkurse: 4–7 Kapitel; Fallen-Kurse: 1–3
  traps: [Trap, ...],     // 1–3 typische Fallen (bei Hauptkursen Pflicht, sonst optional)
  quiz: [Quiz, ...],      // 6–8 Verständnisfragen (Fallen-Kurse: 3–5)
  mistakes: ['string', ...],   // 3–5 typische Fehler von Lernenden
  middlegame: ['string', ...], // 3–5 typische Mittelspielpläne und Motive
  endgame: 'string'       // optional: was die Struktur im Endspiel bedeutet
}
Chapter = {
  id: 'kebab-case',       // eindeutig innerhalb des Kurses, [a-z0-9-]+
  title: 'string',        // z. B. 'Hauptvariante: Giuoco Piano mit c3 und d4'
  eco: 'C54',             // optional
  freq: 'sehr häufig' | 'häufig' | 'gelegentlich' | 'selten',  // wie oft die Variante in der Praxis vorkommt
  why: 'string',          // 1–2 Sätze: wann sie entsteht und warum man sie können muss
  moves: 'e4 e5 Nf3 ...', // SAN (englische Figurenbuchstaben) ab der Grundstellung, 12–26 Halbzüge (Fallen-Kurse ab 6)
  notes: { 0: 'string', 1: 'string', ... }, // Halbzug-Index (0 = erster weißer Zug) → Erklärung. JEDER Halbzug braucht eine Notiz.
  key: [6, 8],            // 1–4 Halbzug-Indizes der Schlüsselzüge der Lernseite
  plan: 'string',         // 2–4 Sätze: Was tue ich nach der Variante im Mittelspiel?
  alts: [Alt, ...]        // optional, 0–4: typische Abweichungen des GEGNERS
}
Alt = {
  at: 9,                  // Halbzug-Index, an dem der Gegner abweicht (muss ein Zug des Gegners sein)
  san: 'Bb6',             // der abweichende Zug (legal, ungleich dem Hauptzug)
  note: 'string',         // warum das anders/schwächer ist und worauf ich achte
  reply: 'e5'             // optional: meine beste Antwort (SAN, legal nach san)
}
Trap = {
  title: 'string',
  moves: 'e4 e5 ...',     // SAN ab der Grundstellung, vollständige Falle bis zum Gewinn
  notes: { <halbzug>: 'string', ... }, // mindestens 3 Notizen, darunter der Fehler und die Bestrafung
  winner: 'w' | 'b',      // wer von der Falle profitiert
  lesson: 'string'        // ein Satz: was man daraus lernt
}
Quiz = { q: 'string', a: ['string', 'string', 'string'], ok: 0, why: 'string' } // 3–4 Antworten, ok = Index der richtigen
```

Sprache: Deutsch, du-Form. In Erklärtexten deutsche Figurenbuchstaben (K, D, T, L, S), z. B. „Sf3", „...Lg4", „0-0".
Im Feld `moves`, `san`, `reply` dagegen englische SAN (K, Q, R, B, N; Rochade `O-O`), so wie chess.js sie erzeugt.
Prüfen: `node tools/validate_courses.mjs` (alle) oder `node tools/validate_courses.mjs w` / `b`.
