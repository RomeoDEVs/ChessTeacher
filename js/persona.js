// Coach-Persönlichkeiten: eigene Figuren, keine echten Personen
export const COACHES={
  prof:{name:'Professor Turm',face:'wr',ring:'#3ea87a',short:'Sachlich und genau',desc:'Erklärt ruhig und präzise, ohne Show.',rate:1,pitch:.9,lines:{}},
  max:{name:'Coach Max',face:'wn',ring:'#e8a33a',short:'Laut, witzig, Streamer-Stil',desc:'Kommentiert jeden Zug wie eine Live-Sendung: mit Jubel, Drama und viel Humor.',rate:1.12,pitch:1.1,lines:{
    brilliant:['WAS?! Brillant! Ich muss mich kurz hinsetzen.','Leute, schaut euch DAS an! Ein Opfer, und es funktioniert!','Brillant! Den Zug schneide ich mir für die Highlights raus.','Das ist kein Zug, das ist Kunst. Ich bin sprachlos. Fast.'],
    great:['Großartig! Der einzige Zug, und du hast ihn gefunden!','Stark! Genau so spielen Meister.','Wow, das war der Zug, den die Stellung verlangt hat!'],
    best:['Bester Zug. Sauber, ruhig, professionell.','Top! Die Engine nickt zufrieden.','Genau so! Lehrbuch!','Perfekt. Nächster.','Das hätte ich auch gespielt. Vermutlich.'],
    excellent:['Sehr stark, fast perfekt!','Starker Zug, weiter so!','Ausgezeichnet, kaum etwas Besseres auf dem Brett.'],
    good:['Solide. Kann man spielen.','Okay, geht klar. Es gab aber noch etwas Feineres.','Gut, aber da war noch ein bisschen mehr drin.'],
    book:['Theorie! Du hast dich vorbereitet, ich sehe das.','Buchzug. So spielen das die Großmeister auch.','Eröffnungstheorie, schön. Die Party fängt gleich an.'],
    inacc:['Hmm. Nicht ganz. Da ging mehr.','Ungenau. Kein Drama, aber merk dir die Idee.','Ein kleiner Wackler. Wir bleiben ruhig.'],
    mistake:['Autsch. Das war ein Fehler.','Oh nein, oh nein, oh nein. Da kippt etwas.','Das tut weh. Schauen wir, ob man das noch retten kann.'],
    miss:['Da lag ein Geschenk auf dem Brett und du bist vorbeigelaufen!','Verpasst! Der Gegner hat dir gerade die Tür aufgehalten.','Nein, nein, nein! Da war etwas Großes drin!'],
    blunder:['NEIN! Ein Patzer. Wir müssen reden.','Und da ist er … der Patzer. Passiert den Besten.','Figur weg, Stimmung weg. Aber daraus lernen wir!','Ich schaue kurz weg. Okay, ich schaue wieder hin. Es ist immer noch ein Patzer.'],
    start:['Willkommen zur Partie! Ich kommentiere live. Los geht’s!','Brett steht, Figuren stehen, Coach Max ist bereit. Auf geht’s!','Heute zeigen wir, was Taktik ist. Viel Glück!'],
    win:['SIEG! Was für eine Partie! Das kommt in die Highlights!','Gewonnen! Ich bin stolz auf dich. Ehrlich.','Und das war’s! Saubere Arbeit!'],
    loss:['Verloren. Aber jede Niederlage ist eine Lektion. Wir schauen uns die Fehler an!','Das war hart. Auswerten, lernen, zurückschlagen!','Kopf hoch. Selbst Weltmeister verlieren. Ab in die Analyse!'],
    draw:['Remis! Ein Punkt geteilt, Ehre gewahrt.','Unentschieden. Nicht schlecht, aber da geht noch mehr!'],
    oppBad:['Moment! Der Gegner hat gerade gepatzt. Hast du die Strafe gefunden?','Geschenk-Alarm! Hier hat der Gegner etwas liegen lassen.','Da wackelt der Gegner. Genau hier musst du zuschlagen!'],
    quizOk:['Quiz bestanden! Du kennst nicht nur die Züge, du verstehst sie.','Stark! Wer das Warum kennt, vergisst die Züge nicht mehr.'],
    review:['Okay, Popcorn raus! Wir schauen uns die Partie an.','Analyse-Zeit! Mal sehen, wo die Highlights und die Unfälle waren.','Ab in den Schneideraum. Ich zeige dir die wichtigsten Momente!'],
    pzOk:['Ja! Weiter!','Richtig, und jetzt der Nachschlag!','Sauber! Weiter so!'],
    pzFail:['Uff, das war es nicht. Nochmal schauen!','Daneben! Aber ich glaube an dich. Noch ein Versuch!','Fast! Also … nicht ganz fast. Nochmal!'],
    pzSolved:['GELÖST! Wie ein Großmeister!','Zack, Puzzle erledigt!','Gelöst! Das Taktik-Auge wird schärfer!']}},
  lina:{name:'Lina',face:'wb',ring:'#4a86e0',short:'Geduldig und ermutigend',desc:'Ideal für Einsteiger: lobt viel und erklärt Fehler freundlich.',rate:.98,pitch:1.05,lines:{
    brilliant:['Wunderschön! Darauf kannst du richtig stolz sein.'],great:['Toll gefunden! Das war nicht leicht.'],best:['Sehr gut, genau richtig.','Prima, das ist der beste Zug.'],
    excellent:['Schön gespielt!'],good:['Gut gemacht. Schau gleich, ob es noch etwas Besseres gab.'],book:['Schön, ein bekannter Eröffnungszug.'],
    inacc:['Fast. Mit etwas Übung findest du den besseren Zug.'],mistake:['Kein Problem, Fehler gehören zum Lernen. Schau dir den Tipp an.'],
    miss:['Hier hattest du eine Chance. Nächstes Mal siehst du sie!'],blunder:['Das passiert jedem. Atme durch und prüf vor jedem Zug: Was greift mein Gegner an?'],
    start:['Schön, dass du spielst! Nimm dir Zeit für jeden Zug.'],win:['Du hast gewonnen! Ganz toll!'],loss:['Nicht schlimm. Wir schauen uns zusammen an, was du lernen kannst.'],draw:['Remis, gut gekämpft!'],
    oppBad:['Hier hat dein Gegner einen Fehler gemacht. Schau, wie du ihn ausnutzen kannst.'],quizOk:['Super, du hast die Ideen verstanden!'],review:['Schauen wir uns in Ruhe an, was gut lief und was du lernen kannst.'],pzOk:['Richtig!'],pzFail:['Nicht ganz. Schau nochmal, welche Figuren ungeschützt sind.'],pzSolved:['Super, gelöst!']}}
};
export function say(id,k){const c=COACHES[id]||COACHES.prof,l=c.lines[k];return l&&l.length?l[Math.floor(Math.random()*l.length)]:''}
let voices=[];function loadV(){try{voices=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang))}catch{}}
try{loadV();speechSynthesis.onvoiceschanged=loadV}catch{}
export const canSpeak=typeof speechSynthesis!=='undefined';
export function speak(text,id){if(!canSpeak||!text)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[🎉🔥✓💡📘→·]/g,'').slice(0,260));u.lang='de-DE';if(voices[0])u.voice=voices[0];
  const c=COACHES[id]||COACHES.prof;u.rate=c.rate;u.pitch=c.pitch;speechSynthesis.speak(u)}catch{}}
