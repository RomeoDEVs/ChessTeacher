// Eröffnungskurse für Weiß (Schema: tools/COURSE_SCHEMA.md)
// BEISPIELDATEN nur zum Testen der Oberfläche. Wird beim Zusammenführen durch die echten Kurse ersetzt.
export const COURSES_W={
 italienisch:{
  intro:'Die Italienische Partie ist die klassische Eröffnung zum Lernen: schnelle Entwicklung, Läufer nach c4, früh rochieren. Sie passt zu dir, wenn du offene Stellungen und klare Pläne magst.',
  structure:'Meist entsteht ein Zentrum mit e4 gegen e5. Mit c3 und d4 baust du zwei Bauern nebeneinander auf. Tauscht Schwarz auf d4, bekommst du offene Linien für die Türme.',
  goals:['Der Läufer auf c4 zielt auf f7, den schwächsten Punkt im schwarzen Lager.','Mit c3 bereitest du d4 vor und baust ein Bauernzentrum.','Rochiere früh und stelle einen Turm nach e1.','Spiele d4 erst, wenn es gedeckt ist.'],
  chapters:[
   {id:'giuoco-piano',title:'Hauptvariante: Giuoco Piano mit c3 und d4',eco:'C54',freq:'sehr häufig',
    why:'Entsteht, wenn Schwarz den Läufer spiegelt. Das ist die wichtigste Stellung der ganzen Eröffnung.',
    moves:'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5',
    notes:{0:'Besetzt das Zentrum und öffnet Linien für Dame und Läufer.',1:'Schwarz hält im Zentrum dagegen.',2:'Entwickelt und greift e5 an.',3:'Deckt e5 und entwickelt.',4:'Der Läufer zielt auf f7.',5:'Schwarz spiegelt die Idee, sein Läufer zielt auf f2.',6:'Bereitet d4 vor. Der Bauer nimmt dem Springer zwar das Feld c3, aber das Zentrum ist wichtiger.',7:'Greift e4 an und entwickelt.',8:'Der Zentrumsvorstoß mit Tempo auf den Läufer c5.',9:'Schwarz muss tauschen, sonst verliert er Zeit.',10:'Jetzt stehen zwei Bauern im Zentrum.',11:'Das Schach gewinnt Zeit für Schwarz.',12:'Blockt das Schach und bietet den Tausch an.',13:'Schwarz tauscht, damit e4 nicht mehr gedeckt werden kann.',14:'Der Springer nimmt zurück und deckt e4.',15:'Der Gegenschlag im Zentrum. Ohne ihn stünde Weiß klar besser.'},
    key:[6,8],plan:'Nach dem Tausch auf d5 hast du einen vereinzelten Bauern auf d4, dafür aktive Figuren. Rochiere, stelle die Türme auf e1 und c1 und nutze das Feld e5 für einen Springer.',
    alts:[{at:7,san:'d6',note:'Schwarz spielt passiver und gibt das Zentrum nicht auf. Du baust es trotzdem sofort auf.',reply:'d4'},
          {at:11,san:'Bb6',note:'Ohne das Schach verliert Schwarz kein Tempo, aber du bekommst Raum. Stoße mit d5 vor und vertreibe den Springer.',reply:'d5'}]},
   {id:'pianissimo',title:'Ruhig: Giuoco Pianissimo mit d3',eco:'C50',freq:'häufig',
    why:'Du hältst das Zentrum geschlossen und entwickelst erst alles. Gut, wenn du Theorie vermeiden willst.',
    moves:'e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6 c3 d6 O-O O-O Re1 a6 Bb3 Ba7',
    notes:{6:'Deckt e4 solide. Der Vorstoß d4 kommt später.',8:'Bereitet d4 vor und gibt dem Läufer das Rückzugsfeld c2.',10:'Der König geht in Sicherheit.',12:'Der Turm deckt e4 und stützt später d4.',14:'Der Läufer weicht ...Sa5 und ...b5 aus.'},
    key:[6,8],plan:'Bringe den Springer über d2 und f1 nach g3. Danach folgt d4 im richtigen Moment. Spiele h3, damit ...Lg4 dich nicht fesselt.',
    alts:[{at:9,san:'d5',note:'Schwarz schlägt sofort im Zentrum zu. Nimm auf d5 und greife dann e5 an.',reply:'exd5'}]},
   {id:'zweispringer-sg5',title:'Zweispringerspiel: der Angriff mit Sg5',eco:'C58',freq:'häufig',
    why:'Spielt Schwarz 3...Sf6 statt 3...Lc5, kannst du sofort f7 angreifen. Die Antwort musst du genau kennen.',
    moves:'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5',
    notes:{5:'Schwarz greift e4 an und lässt f7 ungedeckt.',6:'Der Springer greift f7 ein zweites Mal an.',7:'Der einzige gute Zug: Schwarz sperrt die Läuferdiagonale.',8:'Nimmt den Bauern und greift weiter an.',9:'Schwarz jagt den Läufer.',10:'Das Schach rettet den Läufer mit Tempo.',14:'Der Läufer geht zurück. Du hast einen Bauern mehr, Schwarz hat Entwicklung.'},
    key:[6,10,14],plan:'Du hast einen Bauern mehr, musst aber erst fertig entwickeln. Rochiere schnell und gib den Bauern lieber zurück, als unter Angriff zu geraten.',
    alts:[{at:9,san:'Nxd5',note:'Der bekannte Fehler: Schwarz nimmt mit dem Springer zurück. Jetzt opferst du auf f7 und jagst den König ins Zentrum.',reply:'Nxf7'}]},
   {id:'ungarisch',title:'Ungarische Verteidigung mit ...Le7',eco:'C50',freq:'selten',
    why:'Schwarz stellt sich passiv auf. Du bekommst ohne Risiko Raumvorteil.',
    moves:'e4 e5 Nf3 Nc6 Bc4 Be7 d4 exd4 Nxd4 Nf6 Nc3 O-O O-O d6',
    notes:{5:'Schwarz entwickelt den Läufer zurückhaltend.',6:'Sofort im Zentrum zugreifen, Schwarz kann es nicht bestrafen.',8:'Der Springer steht stark im Zentrum.'},
    key:[6],plan:'Du hast mehr Raum. Stelle den Läufer nach f4 oder e3, die Dame nach d2 und die Türme in die Mitte.'}
  ],
  traps:[
   {title:'Seekadettenmatt im Italiener',moves:'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
    notes:{7:'Schwarz fesselt den Springer.',9:'Der Fehler: Der Läufer bleibt auf der Diagonale und ist ungedeckt.',10:'Der Springer schlägt trotz Fesselung.',11:'Schwarz greift gierig zu und nimmt die Dame.',12:'Schach auf f7, der König muss nach e7.',14:'Matt mit drei Leichtfiguren.'},
    winner:'w',lesson:'Eine Fesselung gilt nur, solange dahinter nichts Besseres wartet als die gefesselte Figur.'},
   {title:'Die Falle mit ...Sd4',moves:'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#',
    notes:{5:'Schwarz stellt eine Falle und lässt e5 hängen.',6:'Der Fehler: Der Bauer ist vergiftet.',7:'Doppelangriff auf Springer und g2.',13:'Ersticktes Matt.'},
    winner:'b',lesson:'Nimm keinen Bauern, wenn der Gegner dafür mit der Dame in deine Stellung eindringt.'}
  ],
  quiz:[
   {q:'Warum spielt Weiß im Giuoco Piano c3?',a:['Um d4 vorzubereiten und ein Bauernzentrum zu bauen','Um die Dame nach b3 zu bringen','Um den Springer nach c3 zu entwickeln'],ok:0,why:'c3 stützt den Vorstoß d4. Nach dem Tausch auf d4 nimmt der c-Bauer zurück und Weiß hat zwei Zentrumsbauern.'},
   {q:'Worauf zielt der Läufer c4?',a:['Auf den Bauern b7','Auf den Punkt f7','Auf den Springer c6'],ok:1,why:'f7 wird am Anfang nur vom König gedeckt. Deshalb ist es das natürliche Angriffsziel.'},
   {q:'Schwarz spielt im Zweispringerspiel nach Sg5 d5 exd5 den Zug ...Sxd5. Was nun?',a:['Ruhig rochieren','Den Springer g5 zurückziehen','Auf f7 opfern oder mit d4 nachlegen'],ok:2,why:'Nach ...Sxd5 ist f7 nicht mehr zu halten. Das Opfer auf f7 zieht den König ins Zentrum.'}
  ],
  mistakes:['Du spielst d4, ohne es mit c3 vorbereitet zu haben.','Du ziehst Sg5, obwohl Schwarz schon rochiert hat.','Du lässt den Läufer c4 nach ...Sa5 abtauschen.'],
  middlegame:['Springertour Sb1-d2-f1-g3 mit Blick auf f5.','Der Hebel d4 öffnet das Zentrum, wenn alle Figuren stehen.','Druck auf der e-Linie nach dem Tausch im Zentrum.'],
  endgame:'Mit einem vereinzelten d-Bauern willst du Figuren behalten. Ohne ihn ist dein Raumvorteil im Endspiel angenehm.'
 },
 legal:{
  intro:'Das Seekadettenmatt ist die bekannteste Mattfalle mit Leichtfiguren. Du lernst, wann eine Fesselung nur scheinbar wirkt.',
  structure:'Offene Stellung nach e4 e5. Der schwarze Läufer auf g4 ist ungedeckt, das ist der Schlüssel.',
  goals:['Erkenne ungedeckte Figuren des Gegners.','Prüfe bei jeder Fesselung, ob du trotzdem ziehen kannst.','Drei Leichtfiguren können allein matt setzen.'],
  chapters:[{id:'matt',title:'Das Matt Zug für Zug',freq:'gelegentlich',why:'Entsteht, wenn Schwarz früh ...Lg4 spielt und dann einen Zug vertrödelt.',
    moves:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
    notes:{5:'Schwarz fesselt den Springer an die Dame.',7:'Der Fehler: ein verlorenes Tempo.',8:'Der Springer schlägt trotz Fesselung.',9:'Schwarz nimmt die Dame und läuft ins Matt.',10:'Schach, der König hat nur e7.',12:'Matt.'},
    key:[8,10,12],plan:'Nimmt Schwarz die Dame nicht, sondern den Springer auf e5, schlägst du auf g4 und hast einen Bauern mehr.'}],
  traps:[],
  quiz:[{q:'Warum darf der gefesselte Springer auf e5 schlagen?',a:['Weil die Dame gedeckt ist','Weil danach Matt oder Materialgewinn folgt','Weil Schwarz nicht schlagen darf'],ok:1,why:'Nimmt Schwarz die Dame, folgt Matt. Nimmt er den Springer, fällt der ungedeckte Läufer g4.'}],
  mistakes:['Du opferst die Dame, obwohl der Läufer g4 gedeckt ist.'],middlegame:[]
 }
};
// Testhilfe: fehlende Notizen auffüllen, damit jeder Halbzug eine hat (nur Beispieldaten)
for(const c of Object.values(COURSES_W))for(const k of c.chapters){const n=k.moves.split(' ').length;for(let i=0;i<n;i++)if(!k.notes[i])k.notes[i]=(i%2===0?'Weiß':'Schwarz')+' entwickelt sich und folgt dem Plan der Variante.'}
