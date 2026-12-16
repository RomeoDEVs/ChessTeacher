// Coach-Persönlichkeiten: eigene Figuren mit selbst gezeichneten Avataren, keine echten Personen
export const COACHES={
  prof:{name:'Minka',art:m=>cat(m),ring:'#e59a55',short:'Still, genau, gnadenlos ehrlich',desc:'Die Katze sagt wenig, aber was sie sagt, stimmt. Sachliche Erklärungen ohne Show.',rate:1,pitch:1.25,lines:{
    start:['Miau. Setz dich. Wir spielen sauber.'],blunder:['Ich habe schon Mäuse besser entkommen sehen. Schau dir an, was hing.'],win:['Schnurr. Gut gemacht.'],loss:['Auch Katzen fallen mal vom Regal. Wir schauen, warum.'],brilliant:['Jetzt bin sogar ich wach. Brillant.'],pzSolved:['Gefangen. Wie eine Maus.']}},
  max:{name:'Coach Max',art:m=>human('max',m),ring:'#e8a33a',short:'Laut, witzig, Streamer-Stil',desc:'Kommentiert jeden Zug wie eine Live-Sendung: mit Jubel, Drama und viel Humor.',rate:1.12,pitch:1.1,lines:{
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
  lina:{name:'Jonas',art:m=>human('lina',m),ring:'#4a86e0',short:'Geduldig und ermutigend',desc:'Ideal für Einsteiger: lobt viel und erklärt Fehler freundlich.',rate:.98,pitch:1.05,lines:{
    brilliant:['Wunderschön! Darauf kannst du richtig stolz sein.'],great:['Toll gefunden! Das war nicht leicht.'],best:['Sehr gut, genau richtig.','Prima, das ist der beste Zug.'],
    excellent:['Schön gespielt!'],good:['Gut gemacht. Schau gleich, ob es noch etwas Besseres gab.'],book:['Schön, ein bekannter Eröffnungszug.'],
    inacc:['Fast. Mit etwas Übung findest du den besseren Zug.'],mistake:['Kein Problem, Fehler gehören zum Lernen. Schau dir den Tipp an.'],
    miss:['Hier hattest du eine Chance. Nächstes Mal siehst du sie!'],blunder:['Das passiert jedem. Atme durch und prüf vor jedem Zug: Was greift mein Gegner an?'],
    start:['Schön, dass du spielst! Nimm dir Zeit für jeden Zug.'],win:['Du hast gewonnen! Ganz toll!'],loss:['Nicht schlimm. Wir schauen uns zusammen an, was du lernen kannst.'],draw:['Remis, gut gekämpft!'],
    oppBad:['Hier hat dein Gegner einen Fehler gemacht. Schau, wie du ihn ausnutzen kannst.'],quizOk:['Super, du hast die Ideen verstanden!'],review:['Schauen wir uns in Ruhe an, was gut lief und was du lernen kannst.'],pzOk:['Richtig!'],pzFail:['Nicht ganz. Schau nochmal, welche Figuren ungeschützt sind.'],pzSolved:['Super, gelöst!']}},
  sam:{name:'Sam',art:m=>human('sam',m),ring:'#f0b63a',short:'Entspannt, mit Urlaubslaune',desc:'Nimmt Schach locker und erklärt mit Bildern aus dem Alltag. Kein Stress, aber klare Pläne.',rate:1,pitch:.95,lines:{
    brilliant:['Hui! Der Zug schmeckt wie Ananas am Strand. Brillant!','Stark, mein Freund. Das war ein Opfer mit Stil.'],great:['Genau der eine Zug. Entspannt gefunden!'],best:['Bester Zug. Ganz locker aus dem Handgelenk.','Passt. So soll es sein.'],
    excellent:['Sehr schön, läuft bei dir.'],good:['Kann man machen. Es gab noch einen Tick Besseres.'],book:['Theorie, sehr gut. Den Anfang kennst du schon.'],
    inacc:['Kleiner Sonnenbrand, nichts Schlimmes. Es ging etwas genauer.'],mistake:['Ui, da ist die Welle über dich drüber. Schau, was der Gegner jetzt hat.'],
    miss:['Da lag eine Kokosnuss vor deinen Füßen und du bist drüber gestiegen. Chance verpasst!'],blunder:['Oha. Figur über Bord. Vor jedem Zug kurz fragen: Was hängt?'],
    start:['Hey! Schön, dass du da bist. Ganz entspannt, Zug für Zug.','Brett aufgebaut, Getränk steht. Los geht es.'],win:['Sieg! Das feiern wir. Sauber gespielt.'],loss:['Verloren, halb so wild. Wir schauen in Ruhe, wo es gekippt ist.'],draw:['Remis. Fair geteilt.'],
    oppBad:['Dein Gegner hat gerade etwas liegen lassen. Greif zu!'],quizOk:['Sitzt! Du verstehst die Idee dahinter.'],review:['Liegestuhl raus, wir schauen uns die Partie an.'],pzOk:['Jawoll, weiter!'],pzFail:['Knapp daneben. Schau, welche Figur ungedeckt ist.'],pzSolved:['Gelöst, ganz entspannt!']}},
  meme:{name:'Der Starrer',art:m=>human('meme',m),ring:'#e0474d',short:'Meme-Coach: starrt dich an',desc:'Nur zum Spaß. Er blinzelt nie und kommentiert alles mit maximalem Ernst.',rate:.85,pitch:.6,lines:{
    brilliant:['… … … Ich habe geblinzelt. Das ist seit 2019 nicht passiert. Brillant.','Ich starre. Und ich sehe: Genie.'],great:['Ich habe es gesehen. Ich sehe alles. Großartig.'],best:['Bester Zug. Ich starre zufrieden.','Korrekt. Ich starre weiter.'],
    excellent:['Fast perfekt. Mein Blick wird milder.'],good:['Okay. Ich beobachte dich trotzdem.'],book:['Buchzug. Ich habe das Buch angestarrt, bis es mir alles verraten hat.'],
    inacc:['Hm. Meine Augen werden größer.','Ungenau. Ich habe es gesehen.'],mistake:['Ich starre jetzt intensiver.','Fehler. Meine Augen können nicht mehr weiter aufgehen. Doch. Jetzt.'],
    miss:['Du hast es nicht gesehen. Ich schon. Ich sehe es immer noch.'],blunder:['… … … Warum.','Ich starre auf die Figur, die jetzt weg ist.','Patzer. Ich werde heute Nacht daran denken. Mit offenen Augen.'],
    start:['Ich schaue zu. Die ganze Partie. Ohne Blinzeln.','Fang an. Ich starre.'],win:['Sieg. Ich lächle innerlich. Außen sieht man nichts.'],loss:['Verloren. Ich habe jeden Fehler gesehen. Jeden.'],draw:['Remis. Ich starre unentschieden.'],
    oppBad:['Der Gegner hat gepatzt. Ich habe ihn dabei angestarrt.'],quizOk:['Richtig. Ich nicke. Minimal.'],review:['Wir schauen uns die Partie an. Ich habe sie schon gesehen. Alles davon.'],pzOk:['Ja.'],pzFail:['Nein. Ich starre.'],pzSolved:['Gelöst. Ich bin beeindruckt. So sieht das aus, wenn ich beeindruckt bin.']}}
};
// ---- Gezeichnete Avatare (eigene Figuren). m = Stimmung: 'n' neutral, 'joy', 'shock'
const A={
  max:{bg:['#5b3034','#24191b'],skin:['#f6d0ab','#dca47a'],ink:'#2b2421',iris:'#5b3d24',top:['#c22a31','#7f161c'],hood:1,glasses:1,
    hair:'<path d="M10.900 17.200c-1.700-9 3.600-13.600 9.300-13.600 6.300 0 10.300 4.900 8.800 13.600-.9-3.600-2.600-6-4.300-7.200-3 1.300-7.700 1.500-10.300.3-1.900 1.500-3 3.900-3.500 6.900z" fill="#2b2421"/><path d="M14.500 7.600q3.500-3 8.500-1.900" fill="none" stroke="#5a4a42" stroke-width=".8" stroke-linecap="round"/>',
    beard:'<path d="M11.400 18.600c.1 7.800 3.700 12 8.600 12s8.500-4.200 8.600-12c-.8 2.500-1.800 3.400-3.200 3.500q-5.400-1.800-10.800 0c-1.400-.1-2.400-1-3.200-3.500z" fill="#3a2a21"/><path d="M14 27q6 4.500 12 0" fill="none" stroke="#56402f" stroke-width=".6" opacity=".7"/>'},
  lina:{bg:['#34507a','#1b2536'],skin:['#f8d6b6','#e2ac85'],ink:'#5c3720',iris:'#4f7396',top:['#eceef2','#b3b6be'],hood:1,
    hair:'<g fill="#8a5530"><circle cx="11.800" cy="12.300" r="3.900"/><circle cx="15.200" cy="8.300" r="4.400"/><circle cx="20.500" cy="6.600" r="4.700"/><circle cx="25.800" cy="8.300" r="4.200"/><circle cx="28.700" cy="12.400" r="3.600"/><circle cx="10.900" cy="16" r="2.700"/><circle cx="29.300" cy="15.800" r="2.400"/><circle cx="18" cy="10.800" r="3.600"/><circle cx="23.500" cy="11" r="3.300"/></g><g fill="none" stroke="#b27a48" stroke-width=".8" stroke-linecap="round"><path d="M12.800 8.600q1.800-2.600 4.300-2.300M19 4.700q2.600-1.100 4.600.6M25.500 6.800q2.300.9 2.800 3.200M10.200 12q.3-2 1.800-2.900"/></g>'},
  sam:{bg:['#6a5520','#27210f'],skin:['#d9a273','#b47a4d'],ink:'#191717',iris:'#2e1d12',top:['#377257','#1f4634'],shirt:1,
    hair:'<path d="M10.700 17.500c-1.600-9.300 3.700-13.800 9.300-13.800s10.900 4.500 9.300 13.800c-.7-4.300-2.300-6.800-4.100-7.700q-5.200-1.500-10.400 0c-1.800.9-3.400 3.400-4.100 7.700z" fill="#191717"/><path d="M14.300 7.200q5.500-2.900 11.400 0" fill="none" stroke="#3d3938" stroke-width=".8" stroke-linecap="round"/>',
    beard:'<path d="M11.200 18c-.3 8.700 3.800 12.600 8.800 12.600s9.100-3.900 8.800-12.600c-.8 2.900-1.900 3.900-3.300 4q-5.500-1.800-11 0c-1.400-.1-2.500-1.100-3.300-4z" fill="#191717"/><path d="M14 27.300q6 4.300 12 0" fill="none" stroke="#3d3938" stroke-width=".6"/>'},
  meme:{bg:['#3a0c0f','#050505'],skin:['#f3dfd1','#cfae9b'],ink:'#141314',iris:'#4a3324',top:['#a81d23','#5e1014'],hood:1,stare:1,
    hair:'<path d="M11.100 18.200c-2-10 3.200-14.600 8.900-14.600s10.900 4.600 8.900 14.600c-.7-5.300-2.900-8.700-8.900-10.300-6 1.600-8.200 5-8.900 10.300z" fill="#141314"/><path d="M20 4.200v3.600" stroke="#3a3839" stroke-width=".5"/>',
    beard:'<path d="M16.400 23.300q3.600-1.700 7.200 0l-.5.900q-3.100-1.300-6.200 0z" fill="#141314"/><path d="M18.400 26.900h3.200l-.6 3.700q-1 .6-2 0z" fill="#141314"/>'}
};
function human(id,m){const o=A[id],s=o.stare,g=id+'G';
  const r=s?(m==='shock'?3.600:3.200):m==='shock'?2.300:1.800,ir=s?(m==='shock'?.9:1.300):m==='shock'?.85:1.150;
  const eyes=m==='joy'&&!s?`<path d="M14.300 18.100q2-2.600 4 0M21.700 18.100q2-2.600 4 0" fill="none" stroke="${o.ink}" stroke-width="1.100" stroke-linecap="round"/>`
    :[16.300,23.700].map(x=>`<ellipse cx="${x}" cy="17.500" rx="${r}" ry="${s?r:r*.88}" fill="#fff" stroke="rgba(0,0,0,.3)" stroke-width=".3"/><circle cx="${x}" cy="17.600" r="${ir}" fill="${o.iris}"/><circle cx="${x}" cy="17.600" r="${ir*.5}" fill="#0c0c0c"/><circle cx="${x+.45}" cy="17.100" r=".38" fill="#fff"/>`).join('')+(s?'':`<path d="M14.400 16.500q1.900-1.500 3.800 0M21.800 16.500q1.900-1.500 3.800 0" fill="none" stroke="${o.ink}" stroke-width=".5" stroke-linecap="round" opacity="${m==='shock'?0:.8}"/>`);
  const by=(m==='shock'?-1.700:m==='joy'?-.7:0)+(s?-2:o.glasses?-.9:0);
  const brows=`<g transform="translate(0 ${by})" fill="none" stroke="${o.ink}" stroke-width="${s?.8:1.100}" stroke-linecap="round"><path d="M13.900 14.700q2.300-${m==='shock'?1.900:1.300} 4.500-.3M26.100 14.700q-2.300-${m==='shock'?1.900:1.300}-4.500-.3"/></g>`;
  const mouth=s?(m==='joy'?'<path d="M17.300 25.100q2.700 1.100 5.400 0" fill="none" stroke="#6b3a34" stroke-width=".8" stroke-linecap="round"/>':m==='shock'?'<ellipse cx="20" cy="25.400" rx="1" ry="1.200" fill="#3a1414"/>':'<path d="M17.600 25.300h4.800" stroke="#6b3a34" stroke-width=".8" stroke-linecap="round"/>')
    :m==='joy'?'<path d="M15.500 23q4.500 1.300 9 0q-.5 4.900-4.500 4.900t-4.500-4.900z" fill="#551c1c"/><path d="M15.800 23.100q4.200 1.200 8.400 0l-.3 1.500q-3.900.9-7.800 0z" fill="#fff"/><path d="M17.900 27q2.100-1.600 4.200 0q-2.100 1.300-4.200 0z" fill="#e4737d"/>'
    :m==='shock'?'<ellipse cx="20" cy="25.300" rx="2" ry="2.500" fill="#5a1b1b" stroke="#c98a80" stroke-width=".5"/><path d="M18.500 24q1.500-.7 3 0" stroke="#fff" stroke-width=".7" fill="none"/>'
    :`<path d="M16.800 24q3.200 2.300 6.400 0" fill="${o.beard?'#fff':'none'}" stroke="${o.beard?'#fff':'#a05a48'}" stroke-width="${o.beard?.3:.9}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const top=o.shirt?`<path d="M2 40c.3-7.400 5.800-10.200 12.500-11l5.500 4 5.500-4c6.700.8 12.200 3.600 12.500 11z" fill="url(#${g}t)"/><path d="M14.500 29l5.500 6.500 5.500-6.500-2.200-.8-3.300 3-3.300-3z" fill="${o.skin[1]}"/><path d="M14.500 29l-2.300 1.300 4.300 5.200 3.500-0zM25.500 29l2.300 1.300-4.300 5.200-3.500 0z" fill="${o.top[1]}" opacity=".85"/><g fill="#f2bb3d" stroke="#c88a1d" stroke-width=".3"><ellipse cx="7.800" cy="36.800" rx="1.700" ry="2.300"/><ellipse cx="12" cy="33.300" rx="1.500" ry="2"/><ellipse cx="28.200" cy="33.500" rx="1.500" ry="2"/><ellipse cx="32.400" cy="37" rx="1.700" ry="2.300"/></g><path d="M7.800 34.500l-1.400-2 1.400.7 0-1.200 0 1.200 1.400-.7zM12 31.300l-1.200-1.800 1.200.6 1.200-.6zM28.200 31.500l-1.200-1.800 1.200.6 1.200-.6zM32.400 34.700l-1.400-2 1.400.7 1.400-.7z" fill="#79c862"/>`
    :`<path d="M9.500 31q10.500-8.500 21 0q-10.500 6.500-21 0z" fill="${o.top[1]}"/><path d="M2 40c.3-7.400 5.800-10.200 12.500-11l5.500 3 5.500-3c6.700.8 12.200 3.600 12.500 11z" fill="url(#${g}t)"/><path d="M13.500 29.600q6.500 5.800 13 0" fill="none" stroke="${o.top[1]}" stroke-width="1.200"/><path d="M17.300 33.200v4.300M22.700 33.200v4.300" stroke="#f4f4f4" stroke-width=".7" stroke-linecap="round" opacity=".85"/>`;
  return `<defs><radialGradient id="${g}b" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/></radialGradient><radialGradient id="${g}s" cx=".42" cy=".35" r=".8"><stop offset="0" stop-color="${o.skin[0]}"/><stop offset="1" stop-color="${o.skin[1]}"/></radialGradient><linearGradient id="${g}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.top[0]}"/><stop offset="1" stop-color="${o.top[1]}"/></linearGradient></defs>
<rect width="40" height="40" fill="url(#${g}b)"/>${top}<path d="M16 25h8v4.800l-4 2.700-4-2.700z" fill="${o.skin[1]}"/><path d="M16 26.500q4 3 8 0v1.500q-4 2.600-8 0z" fill="rgba(0,0,0,.18)"/>
<ellipse cx="11.300" cy="18.600" rx="1.500" ry="2.300" fill="${o.skin[1]}"/><ellipse cx="28.700" cy="18.600" rx="1.500" ry="2.300" fill="${o.skin[1]}"/>
<path d="M11.600 16.800c0-6.800 3.500-10.300 8.400-10.300s8.400 3.500 8.400 10.300c0 6.400-3.600 12-8.400 12s-8.400-5.600-8.400-12z" fill="url(#${g}s)"/>
${s?'':'<circle cx="14.300" cy="21.600" r="1.700" fill="#e8756b" opacity=".22"/><circle cx="25.700" cy="21.600" r="1.700" fill="#e8756b" opacity=".22"/>'}
${o.beard||''}<path d="M19.200 21.300q.8.700 1.600 0" fill="none" stroke="rgba(90,40,20,.55)" stroke-width=".6" stroke-linecap="round"/>${o.hair}${eyes}${brows}${mouth}
${o.glasses?'<g fill="rgba(200,230,255,.16)" stroke="#f6f6f6" stroke-width="1.100"><rect x="12.700" y="14.900" width="6.600" height="5.300" rx="2"/><rect x="20.700" y="14.900" width="6.600" height="5.300" rx="2"/></g><path d="M19.300 16.900h1.400M12.700 16.700l-1.400-.5M27.300 16.700l1.400-.5" stroke="#f6f6f6" stroke-width=".9"/><path d="M13.700 16l1.600-.5M21.700 16l1.600-.5" stroke="#fff" stroke-width=".5" opacity=".7"/>':''}
${s?'<path d="M13.300 21q1.300.9 2.800.9M26.700 21q-1.300.9-2.800.9" fill="none" stroke="rgba(80,40,40,.35)" stroke-width=".5"/>':''}`}
function cat(m){
  const eyes=m==='joy'?'<path d="M12.300 21.600q2.500-3.400 5 0M22.700 21.600q2.500-3.400 5 0" fill="none" stroke="#2b2a1c" stroke-width="1.200" stroke-linecap="round"/>'
    :[14.800,25.200].map(x=>`<ellipse cx="${x}" cy="20.800" rx="${m==='shock'?3.300:2.900}" ry="${m==='shock'?3.700:3.300}" fill="#1f2416"/><ellipse cx="${x}" cy="20.800" rx="${m==='shock'?2.900:2.500}" ry="${m==='shock'?3.300:2.900}" fill="#4d6a2d"/><ellipse cx="${x}" cy="20.900" rx="${m==='shock'?.7:1.700}" ry="${m==='shock'?2.600:2.500}" fill="#11130c"/><circle cx="${x+1}" cy="19.500" r=".85" fill="#fff"/><circle cx="${x-.9}" cy="22.100" r=".4" fill="#fff" opacity=".8"/>`).join('');
  const mouth=m==='joy'?'<path d="M17.300 26.900q1.400 1.500 2.700 0q1.300 1.500 2.700 0" fill="none" stroke="#8a6048" stroke-width=".8" stroke-linecap="round"/>'
    :m==='shock'?'<ellipse cx="20" cy="28" rx="1.300" ry="1.600" fill="#5a2424"/>':'<path d="M17.700 28.300q1.200-1.500 2.300-1.300 1.100-.2 2.300 1.300" fill="none" stroke="#8a6048" stroke-width=".8" stroke-linecap="round"/>';
  return `<defs><radialGradient id="catb" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#5a4634"/><stop offset="1" stop-color="#211b17"/></radialGradient><radialGradient id="catf" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#fde7c6"/><stop offset="1" stop-color="#eec38f"/></radialGradient></defs>
<rect width="40" height="40" fill="url(#catb)"/><path d="M7.500 40c0-7 5-9.500 12.500-9.500s12.500 2.500 12.500 9.500z" fill="#f1cd9c"/><ellipse cx="20" cy="37" rx="5" ry="4.200" fill="#fff7e8"/>
<path d="M8 15.500l.2-12 9.300 6.500zM32 15.500l-.2-12-9.300 6.500z" fill="#eaa864"/><path d="M9.800 12.800l.2-6.300 5 3.500zM30.200 12.800l-.2-6.300-5 3.500z" fill="#f7bdb4"/>
<path d="M7.300 21c0-6.500 5.200-11.300 12.700-11.300s12.700 4.800 12.700 11.300c0 2-.6 3.500-2 4.300l1 1.500-2.600-.4c-2.300 2.800-5.500 4.300-9.100 4.300s-6.800-1.500-9.100-4.300l-2.600.4 1-1.500c-1.400-.8-2-2.300-2-4.300z" fill="url(#catf)"/>
<g fill="none" stroke="#e39350" stroke-width="1.400" stroke-linecap="round"><path d="M20 10.300v3.800M16.600 10.900l.9 3.200M23.400 10.900l-.9 3.200M8.200 18.800l2.800 1M7.900 22.300l2.800-.2M31.800 18.800l-2.800 1M32.100 22.300l-2.800-.2"/></g>
<ellipse cx="20" cy="26.600" rx="4.600" ry="3.300" fill="#fff7e8"/>${eyes}<path d="M18.700 24.300h2.600l-1.300 1.600z" fill="#ea8c8c"/><path d="M20 25.900v1.100" stroke="#8a6048" stroke-width=".7"/>${mouth}
<g stroke="#fff" stroke-width=".35" opacity=".75" stroke-linecap="round"><path d="M15.500 26.300l-6-1M15.500 27.400l-5.800 1M24.500 26.300l6-1M24.500 27.400l5.800 1"/></g>
${m==='shock'?'<path d="M9.500 18.500l3.500 0M27 18.500l3.500 0" stroke="none"/>':''}`}
const MOOD={brilliant:'joy',great:'joy',best:'joy',excellent:'joy',win:'joy',pzSolved:'joy',pzOk:'joy',quizOk:'joy',start:'joy',mistake:'shock',miss:'shock',blunder:'shock',loss:'shock',pzFail:'shock',oppBad:'shock'};
export const moodOf=k=>MOOD[k]||'n';
export const faceSVG=(c,m='n')=>c.art?c.art(m):`<use href="#${c.face||'wn'}"/>`;
export function say(id,k){const c=COACHES[id]||COACHES.prof,l=c.lines[k];return l&&l.length?l[Math.floor(Math.random()*l.length)]:''}
let voices=[];function loadV(){try{voices=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang))}catch{}}
try{loadV();speechSynthesis.onvoiceschanged=loadV}catch{}
export const canSpeak=typeof speechSynthesis!=='undefined';
export function speak(text,id){if(!canSpeak||!text)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/[🎉🔥✓💡📘→·]/g,'').slice(0,260));u.lang='de-DE';if(voices[0])u.voice=voices[0];
  const c=COACHES[id]||COACHES.prof;u.rate=c.rate;u.pitch=c.pitch;speechSynthesis.speak(u)}catch{}}
