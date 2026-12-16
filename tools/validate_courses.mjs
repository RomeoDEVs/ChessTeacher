// Prüft die Eröffnungskurse gegen tools/COURSE_SCHEMA.md. Aufruf: node tools/validate_courses.mjs [w|b]
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {fileURLToPath,pathToFileURL} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'val-'));
const load=async f=>{const t=path.join(tmp,path.basename(f).replace(/\.js$/,'.mjs'));fs.copyFileSync(path.join(root,f),t);return import(pathToFileURL(t).href)};
const {Chess}=await load('chess.js');const C0=await load('js/content.js');const OPENINGS=[...C0.OPENINGS,...C0.TRAPS];
const which=process.argv[2]||'all';
const TRAPIDS=new Set(['schaefer','legal','friedliver','englund','elefant']);
const WANT={w:['italienisch','spanisch','london','damengambit','schottisch','englisch','wiener','vierspringer','legal','friedliver'],
  b:['caro','sizilianisch','franzoesisch','skandinavisch','zweispringer','slawisch','pirc','koenigsindisch','schaefer','englund','elefant']};
let errs=0,warns=0;const E=m=>{errs++;console.log('FEHLER  '+m)},W=m=>{warns++;console.log('warnung '+m)};
const str=(v,min,ctx)=>{if(typeof v!=='string'||v.trim().length<min)E(`${ctx}: Text fehlt oder ist zu kurz (min ${min} Zeichen)`)};
function play(moves,ctx){const c=new Chess();const fens=[c.fen()];const sans=String(moves||'').trim().split(/\s+/).filter(Boolean);
  for(let i=0;i<sans.length;i++){let m=null;try{m=c.move(sans[i])}catch{}if(!m){E(`${ctx}: Zug ${i} "${sans[i]}" ist illegal (FEN ${c.fen()})`);return null}
    if(m.san.replace(/[+#]/g,'')!==sans[i].replace(/[+#]/g,''))W(`${ctx}: Zug ${i} "${sans[i]}" sollte "${m.san}" heißen`);fens.push(c.fen())}
  return {sans,fens}}
function check(set,name,ids){
  for(const id of ids){const o=OPENINGS.find(x=>x.id===id);if(!o){E(`${id}: unbekannte Eröffnungs-id`);continue}
    const c=set[id];if(!c){E(`${name}.${id}: Kurs fehlt`);continue}const trap=TRAPIDS.has(id),side=o.side;
    str(c.intro,60,`${id}.intro`);str(c.structure,40,`${id}.structure`);
    for(const [k,min,max,len] of [['goals',3,5,20],['mistakes',3,5,20],['middlegame',trap?0:3,5,20]]){const a=c[k];
      if(!Array.isArray(a)){if(min)E(`${id}.${k}: Liste fehlt`);continue}if(a.length<min||a.length>max)E(`${id}.${k}: ${a.length} Einträge, erlaubt ${min}–${max}`);a.forEach((t,i)=>str(t,len,`${id}.${k}[${i}]`))}
    const ch=c.chapters;if(!Array.isArray(ch)||ch.length<(trap?1:4)||ch.length>7){E(`${id}.chapters: ${ch?ch.length:0} Kapitel, erlaubt ${trap?1:4}–7`)}
    const seen=new Set();
    for(const [n,k] of (ch||[]).entries()){const cx=`${id}.chapters[${n}]`+(k&&k.id?`(${k.id})`:'');
      if(!/^[a-z0-9-]+$/.test(k.id||''))E(`${cx}: id fehlt oder ist ungültig`);if(seen.has(k.id))E(`${cx}: id doppelt`);seen.add(k.id);
      str(k.title,6,`${cx}.title`);str(k.why,30,`${cx}.why`);str(k.plan,60,`${cx}.plan`);
      if(!['sehr häufig','häufig','gelegentlich','selten'].includes(k.freq))E(`${cx}.freq: ungültig`);
      const r=play(k.moves,`${cx}.moves`);if(!r)continue;const L=r.sans.length;
      if(L<(trap?6:12)||L>26)E(`${cx}.moves: ${L} Halbzüge, erlaubt ${trap?6:12}–26`);
      const notes=k.notes||{};for(let i=0;i<L;i++)if(typeof notes[i]!=='string'||notes[i].trim().length<12)E(`${cx}.notes[${i}] (${r.sans[i]}): Notiz fehlt oder ist zu kurz`);
      for(const i of Object.keys(notes))if(+i>=L)E(`${cx}.notes[${i}]: Index außerhalb der Zugfolge`);
      if(!Array.isArray(k.key)||k.key.length<1||k.key.length>4)E(`${cx}.key: 1–4 Schlüsselzüge nötig`);
      else for(const i of k.key){if(!(i>=0&&i<L))E(`${cx}.key: Index ${i} außerhalb`);else if((i%2===0?'w':'b')!==side)E(`${cx}.key: Halbzug ${i} ist kein Zug der Lernseite (${side})`)}
      for(const [j,a] of (k.alts||[]).entries()){const ax=`${cx}.alts[${j}]`;
        if(!(a.at>=0&&a.at<L)){E(`${ax}.at: außerhalb`);continue}if((a.at%2===0?'w':'b')===side)E(`${ax}.at=${a.at}: muss ein Zug des Gegners sein`);
        str(a.note,25,`${ax}.note`);const g=new Chess(r.fens[a.at]);let m=null;try{m=g.move(a.san)}catch{}
        if(!m){E(`${ax}.san "${a.san}" ist an dieser Stelle illegal`);continue}
        if(m.san.replace(/[+#]/g,'')===r.sans[a.at].replace(/[+#]/g,''))E(`${ax}.san ist der Hauptzug`);
        if(a.reply){let m2=null;try{m2=g.move(a.reply)}catch{}if(!m2)E(`${ax}.reply "${a.reply}" ist illegal`)}}
      if((k.alts||[]).length>4)E(`${cx}.alts: höchstens 4`)}
    const tr=c.traps||[];if(!trap&&(tr.length<1||tr.length>3))E(`${id}.traps: ${tr.length} Fallen, erlaubt 1–3`);
    for(const [n,t] of tr.entries()){const tx=`${id}.traps[${n}]`;str(t.title,5,`${tx}.title`);str(t.lesson,20,`${tx}.lesson`);
      if(!['w','b'].includes(t.winner))E(`${tx}.winner: 'w' oder 'b'`);const r=play(t.moves,`${tx}.moves`);if(!r)continue;
      const ks=Object.keys(t.notes||{});if(ks.length<3)E(`${tx}.notes: mindestens 3 Notizen`);for(const i of ks){if(+i>=r.sans.length)E(`${tx}.notes[${i}]: außerhalb`);str(t.notes[i],12,`${tx}.notes[${i}]`)}}
    const qz=c.quiz||[];const qmin=trap?3:6;if(qz.length<qmin||qz.length>8)E(`${id}.quiz: ${qz.length} Fragen, erlaubt ${qmin}–8`);
    for(const [n,q] of qz.entries()){const qx=`${id}.quiz[${n}]`;str(q.q,15,`${qx}.q`);str(q.why,20,`${qx}.why`);
      if(!Array.isArray(q.a)||q.a.length<3||q.a.length>4)E(`${qx}.a: 3–4 Antworten`);else if(!(Number.isInteger(q.ok)&&q.ok>=0&&q.ok<q.a.length))E(`${qx}.ok: ungültig`)}
    console.log(`ok? ${id}: ${(ch||[]).length} Kapitel, ${tr.length} Fallen, ${qz.length} Fragen`)}
  for(const id of Object.keys(set))if(!ids.includes(id))W(`${name}.${id}: nicht in der Soll-Liste`)}
if(which==='w'||which==='all'){const {COURSES_W}=await load('js/courses_w.js');check(COURSES_W,'COURSES_W',WANT.w)}
if(which==='b'||which==='all'){const {COURSES_B}=await load('js/courses_b.js');check(COURSES_B,'COURSES_B',WANT.b)}
fs.rmSync(tmp,{recursive:true,force:true});
console.log(`\n${errs} Fehler, ${warns} Warnungen`);process.exit(errs?1:0);
