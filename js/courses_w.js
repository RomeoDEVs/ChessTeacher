// Eröffnungskurse für Weiß (Schema: tools/COURSE_SCHEMA.md)
// Zugfolgen und Bewertungen mit Stockfish geprüft (siehe Abschlussbericht des Kurs-Agenten).
export const COURSES_W = {
  italienisch: {
    intro: 'Die Italienische Partie ist die natürlichste Eröffnung nach 1.e4 e5: Springer und Läufer kommen schnell heraus, der Läufer c4 zielt auf f7, und du rochierst früh. Du lernst hier zwei Spielweisen: das direkte Zentrum mit c3 und d4 und den ruhigen Aufbau mit d3. Sie passt für jeden, der klare Pläne und viele taktische Motive mag.',
    structure: 'Mit c3 und d4 entsteht oft ein weißer Einzelbauer auf d4: Er gibt dir Raum und die Felder e5 und c5, wird aber im Endspiel schwach. Im Aufbau mit d3 bleibt das Zentrum lange geschlossen (e4/d3 gegen e5/d6), und beide Seiten manövrieren, bis d4 oder ...d5 die Stellung öffnet.',
    goals: [
      'Der Läufer c4 und später Dame oder Springer nehmen f7 ins Visier, den schwächsten Punkt von Schwarz.',
      'c3 bereitet d4 vor, damit du nach ...exd4 mit dem Bauern zurückschlägst.',
      'Rochiere früh und stelle den Turm nach e1, bevor du das Zentrum öffnest.',
      'Im ruhigen Aufbau wandert der Springer über d2 und f1 nach g3.',
      'Bestrafe Zeitverlust des Gegners (3...h6, 3...Sd4) mit schneller Linienöffnung durch d4.'
    ],
    chapters: [
      {
        id: 'giuoco-piano-c3-d4',
        title: 'Hauptvariante: Giuoco Piano mit c3 und d4',
        eco: 'C54',
        freq: 'sehr häufig',
        why: 'Die klassische Antwort 3...Lc5 bekommst du am häufigsten aufs Brett. Mit c3 und d4 nimmst du dir sofort das Zentrum und zwingst Schwarz zu genauen Zügen.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Bd2 Bxd2+ Nbxd2 d5 exd5 Nxd5 Qb3 Nce7 O-O O-O',
        notes: {
          0: 'Du besetzt das Zentrum und öffnest die Diagonalen für den Läufer f1 und die Dame.',
          1: 'Schwarz hält dagegen und kontrolliert d4 und f4.',
          2: 'Der Springer greift e5 an und macht die kurze Rochade frei.',
          3: 'Deckt e5 und behält d4 im Auge.',
          4: 'Der Läufer zielt auf f7, den Punkt, den nur der schwarze König deckt.',
          5: 'Schwarz stellt seinen Läufer genauso aktiv auf: Er zielt auf f2 und kontrolliert d4.',
          6: 'Bereitet d4 vor. Schlägt Schwarz dann auf d4, nimmst du mit dem c-Bauern zurück und hast zwei Bauern im Zentrum.',
          7: 'Der beste Zug: Schwarz greift e4 an, bevor dein Zentrum steht.',
          8: 'Der Vorstoß kommt mit Tempo: Der Läufer c5 ist angegriffen, Schwarz muss reagieren.',
          9: 'Praktisch erzwungen. Auf ...Lb6 gewinnt Sxe5 mindestens einen Bauern, siehe Abweichung.',
          10: 'Jetzt stehen e4 und d4 nebeneinander, und der Läufer c5 muss wieder ziehen.',
          11: 'Der Läufer weicht mit Schach aus. So gewinnt Schwarz die Zeit für den Gegenstoß ...d5.',
          12: 'Die sichere Antwort: Du blockst das Schach und bietest den Tausch an. Der Bauer e4 hängt nur scheinbar, siehe die Abweichung ...Sxe4.',
          13: 'Schwarz tauscht den Läufer, damit er gleich ...d5 spielen kann.',
          14: 'Der Springer schlägt zurück, deckt e4 und ist damit entwickelt.',
          15: 'Der wichtigste Befreiungszug: Schwarz greift e4 und den Läufer c4 an und sprengt dein Bauernpaar.',
          16: 'Du tauschst. Nach e5 dxc4 exf6 Dxf6 hätte Schwarz einfach einen Bauern mehr.',
          17: 'Der Springer steht stark auf d5, direkt vor deinem Einzelbauern d4.',
          18: 'Doppelangriff auf d5 und b7. Schwarz muss den Springer ein zweites Mal decken.',
          19: 'Deckt d5 und hält den Springer im Zentrum. Auf ...Sa5 folgt Da4+ und der Springer steht am Rand.',
          20: 'Der König steht sicher, die Türme kommen nach e1 und c1.',
          21: 'Auch Schwarz rochiert. Die Stellung ist im Gleichgewicht, aber deine Figuren stehen aktiver.'
        },
        key: [6, 8, 12, 18],
        plan: 'Du hast einen Einzelbauern auf d4. Er gibt dir Raum und die Felder e5 und c5 für die Springer. Stelle die Türme nach e1 und c1, bringe einen Springer nach e5 oder e4 und spiele auf Angriff, solange viele Figuren auf dem Brett sind. Meide Massenabtausch, denn im Endspiel wird d4 zur Schwäche.',
        alts: [
          {
            at: 9,
            san: 'Bb6',
            note: 'Schwarz weicht dem Tausch aus und lässt e5 hängen. Nach Sxe5 Sxe5 dxe5 Sxe4 greift Dg4 den Springer e4 und den Bauern g7 zugleich an.',
            reply: 'Nxe5'
          },
          {
            at: 11,
            san: 'Bb6',
            note: 'Ohne Schach verliert der Läufer Zeit. Mit e5 greifst du den Springer f6 an; auf den Gegenstoß ...d5 schlägst du auf f6 und stehst klar besser.',
            reply: 'e5'
          },
          {
            at: 13,
            san: 'Nxe4',
            note: 'Schwarz nimmt den Bauern. Nach Lxb4 Sxb4 Lxf7+ Kxf7 Db3+ holst du die Figur zurück, und der schwarze König kann nicht mehr rochieren.',
            reply: 'Bxb4'
          },
          {
            at: 19,
            san: 'Na5',
            note: 'Der Springer greift Dame und Läufer an, aber Da4+ zwingt ihn zurück nach c6 oder kostet Zeit durch ...c6. Danach steht dein Läufer weiter gut.',
            reply: 'Qa4+'
          }
        ]
      },
      {
        id: 'giuoco-pianissimo-d3',
        title: 'Ruhiger Aufbau: Giuoco Pianissimo mit d3',
        eco: 'C53',
        freq: 'sehr häufig',
        why: 'Wenn du den Gegenstoß ...d5 aus der Hauptvariante vermeiden willst, baust du dich mit d3 langsam auf. So spielen heute auch die Stärksten, und die Pläne sind leicht zu merken.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O h3 a6 a4 Ba7 Re1 h6 Nbd2',
        notes: {
          0: 'Zentrum besetzen, Läufer und Dame bekommen freie Bahn.',
          1: 'Schwarz antwortet symmetrisch und nimmt sich seinen Anteil am Zentrum.',
          2: 'Angriff auf e5 und Vorbereitung der Rochade.',
          3: 'Deckt den Bauern e5.',
          4: 'Der Läufer schaut auf f7 und erschwert vorerst ...d5.',
          5: 'Der schwarze Läufer zielt auf f2 und hält d4 unter Kontrolle.',
          6: 'Nimmt dem Springer c6 die Felder b4 und d4 und hält d4 als späteren Hebel bereit.',
          7: 'Greift e4 an. Jetzt musst du dich entscheiden: d4 sofort oder d3.',
          8: 'Die ruhige Spielweise: Du deckst e4 fest und hebst dir d4 für später auf. So gibt es kein ...Lb4+ und kein schnelles ...d5.',
          9: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          10: 'Erst den König sichern. Der Turm kommt gleich nach e1.',
          11: 'Schwarz rochiert ebenfalls. Jetzt wird hinter den Bauern manövriert.',
          12: 'Nimmt dem Läufer c8 und dem Springer f6 das Feld g4. Ohne die Fesselung ...Lg4 bleibt dein Springer f3 beweglich.',
          13: 'Schafft dem Läufer c5 das Rückzugsfeld a7, falls du b4 oder d4 spielst.',
          14: 'Gewinnt Raum am Damenflügel, verhindert ...b5 und gibt deinem Läufer das Feld a2.',
          15: 'Der Läufer geht freiwillig aus der Reichweite von b4 und d4.',
          16: 'Deckt e4 zusätzlich und macht f1 frei für den Springer.',
          17: 'Verhindert Lg5 und Sg5. Beide Seiten haben jetzt ein Luftloch.',
          18: 'Der Springer wandert über f1 nach g3 oder e3. Von dort schaut er auf f5 und d5.'
        },
        key: [8, 12, 14],
        plan: 'Dein Manöver heißt Sbd2-f1-g3, dazu Le3, um den starken Läufer a7 abzutauschen. Der Läufer c4 zieht sich bei Bedarf nach a2 oder b3 zurück. Wenn alle Figuren stehen, öffnest du mit d4 das Zentrum. Spielt Schwarz selbst ...d5, tauschst du auf d5 und drückst mit Turm und Springer auf e5.',
        alts: [
          {
            at: 9,
            san: 'd5',
            note: 'Zu früh. Nach exd5 Sxd5 rochierst du und greifst mit Te1 und b4 den Bauern e5 an, den Schwarz kaum halten kann.',
            reply: 'exd5'
          },
          {
            at: 13,
            san: 'a5',
            note: 'Schwarz stoppt b4 mit dem a-Bauern. Dein Plan bleibt gleich: Te1, Sbd2-f1-g3 und später d4.',
            reply: 'Re1'
          },
          {
            at: 17,
            san: 'Be6',
            note: 'Schwarz bietet den Läufertausch an. Nach Lxe6 fxe6 hat er einen Doppelbauern und du spielst b4 und Le3.',
            reply: 'Bxe6'
          }
        ]
      },
      {
        id: 'zweispringer-sg5',
        title: 'Zweispringerspiel: 3...Sf6 4.Sg5',
        eco: 'C58',
        freq: 'sehr häufig',
        why: 'Auf Vereins- und Online-Niveau spielt fast jeder Zweite 3...Sf6. Mit 4.Sg5 stellst du sofort die Frage nach f7 und gewinnst bei richtigem Spiel einen Bauern.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3 Nd5 Nf3 Bd6 O-O',
        notes: {
          0: 'Der Königsbauer besetzt das Zentrum.',
          1: 'Schwarz hält im Zentrum dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Schwarz deckt e5 mit dem Springer.',
          4: 'Der Läufer nimmt f7 ins Visier.',
          5: 'Das Zweispringerspiel: Schwarz greift sofort e4 an, lässt f7 aber nur vom König gedeckt.',
          6: 'Der direkte Test: Springer und Läufer greifen f7 zweimal an. Du ziehst eine Figur doppelt, aber Schwarz kann f7 nicht bequem decken.',
          7: 'Die einzige gute Verteidigung: Der Bauer sperrt die Diagonale des Läufers c4.',
          8: 'Du nimmst den Bauern und greifst den Springer c6 an.',
          9: 'Der Hauptzug. Schwarz gibt einen Bauern und jagt dafür deinen Läufer. Das Zurückschlagen ...Sxd5 ist der bekannte Fehler.',
          10: 'Das Schach rettet den Läufer mit Tempo und hält den Mehrbauern fest.',
          11: 'Schwarz blockt und greift den Läufer noch einmal an.',
          12: 'Du tauschst, damit der Läufer nicht ohne Gegenwert vertrieben wird.',
          13: 'Schwarz hat einen Bauern weniger, dafür offene Linien und ein Tempo gegen deinen Läufer.',
          14: 'Der moderne Rückzug: Auf d3 deckt der Läufer das Feld e4, über das dein Springer g5 zurück ins Spiel kommt.',
          15: 'Schwarz öffnet der Dame den Blick auf g5 und will mit ...Sf4 deinen Läufer d3 angreifen.',
          16: 'Der Springer zieht sich zurück und greift e5 an.',
          17: 'Deckt e5 und entwickelt den Läufer.',
          18: 'Dein König steht sicher. Du hast einen gesunden Mehrbauern und musst nur noch den Damenflügel entwickeln.'
        },
        key: [6, 10, 14],
        plan: 'Du hast einen Bauern mehr, Schwarz hat Entwicklungsvorsprung. Spiele Te1 und Sc3; kommt ...Sf4, weicht der Läufer nach f1 aus oder du lässt auf d3 tauschen und schlägst mit dem c-Bauern. Tausche Figuren, wo es geht, denn jeder Abtausch macht den Mehrbauern wertvoller. Öffne die Stellung erst, wenn Lc1 und Ta1 mitspielen.',
        alts: [
          {
            at: 7,
            san: 'Bc5',
            note: 'Der wilde Traxler-Gegenangriff: Schwarz ignoriert f7 und droht ...Lxf2+. Am sichersten ist Lxf7+ Ke7 Ld5: Du hast einen Bauern mehr, und der schwarze König steht in der Mitte.',
            reply: 'Bxf7+'
          },
          {
            at: 9,
            san: 'Nxd5',
            note: 'Der häufigste Fehler. Mit dem Opfer Sxf7 (Fried-Liver-Angriff) oder mit d4 bekommst du starken Angriff auf den König in der Mitte.',
            reply: 'Nxf7'
          },
          {
            at: 9,
            san: 'Nd4',
            note: 'Die Fritz-Variante. Mit c3 vertreibst du den Springer sofort; nach ...b5 zieht sich der Läufer nach f1 zurück und du behältst den Bauern.',
            reply: 'c3'
          },
          {
            at: 15,
            san: 'h6',
            note: 'Schwarz vertreibt den Springer. Dank Ld3 hast du das Feld e4: Se4, und nach ...Sd5 rochierst du.',
            reply: 'Ne4'
          }
        ]
      },
      {
        id: 'ungarisch-le7',
        title: 'Ungarische Verteidigung: 3...Le7',
        eco: 'C50',
        freq: 'gelegentlich',
        why: 'Vorsichtige Gegner stellen den Läufer nach e7, um Sg5 zu verhindern. Das ist solide, aber passiv, und du bekommst das Zentrum geschenkt.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 d6 d5 Nb8 Bd3 Nf6 c4 O-O Nc3',
        notes: {
          0: 'Zentrum besetzen und Linien öffnen.',
          1: 'Schwarz stellt seinen Bauern dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Die Ungarische Verteidigung: Schwarz verhindert Sg5 und spielt bewusst zurückhaltend. Auf e7 steht der Läufer sicher, aber ohne Wirkung.',
          6: 'Weil kein Läufer auf c5 steht, kannst du d4 sofort spielen und dir das Zentrum nehmen.',
          7: 'Schwarz hält e5 fest. Nach ...exd4 Sxd4 hättest du freies Figurenspiel.',
          8: 'Du gewinnst Raum und vertreibst den Springer c6.',
          9: 'Der Springer muss zurück auf die Grundreihe. Auf a5 stünde er nach Ld3 am Rand im Abseits.',
          10: 'Auf c4 hat der Läufer nichts mehr zu tun, weil d5 seine Diagonale sperrt. Von d3 deckt er e4 und macht c4 für den Bauern frei.',
          11: 'Entwickelt und greift den gedeckten Bauern e4 an.',
          12: 'Stützt d5 und bereitet den Angriff am Damenflügel mit b4 und c5 vor.',
          13: 'Schwarz rochiert und plant ...Se8 mit ...f5 oder den Hebel ...c6.',
          14: 'Der letzte Springer kommt heraus und deckt e4 und d5.'
        },
        key: [6, 8, 12],
        plan: 'Du hast Raumvorteil. Spiele h3 gegen ...Lg4, rochiere kurz und greife am Damenflügel an: Tb1, b4 und c5 hebeln die Bauernkette bei d6 aus. Kontert Schwarz mit ...f5, tauschst du auf f5 und nutzt das Feld e4 für deine Figuren.',
        alts: [
          {
            at: 7,
            san: 'exd4',
            note: 'Schwarz gibt das Zentrum auf. Nach Sxd4 stehen deine Figuren frei, du rochierst und spielst Sc3 und später f4.',
            reply: 'Nxd4'
          },
          {
            at: 7,
            san: 'Nf6',
            note: 'Schwarz entwickelt, aber dxe5 stört: Auf ...Sxe4 gewinnt Dd5 mit Doppeldrohung auf f7 und e4 eine Figur.',
            reply: 'dxe5'
          }
        ]
      },
      {
        id: 'nebenzug-h6',
        title: 'Frühe Nebenzüge: 3...h6 und 3...Sd4',
        eco: 'C50',
        freq: 'häufig',
        why: 'Unter 1200 Elo siehst du 3...h6 ständig: Schwarz hat Angst vor Sg5. Du lernst, wie du den Tempoverlust mit d4 ausnutzt und warum du auf 3...Sd4 nicht e5 nehmen darfst.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 h6 d4 exd4 Nxd4 Nf6 Nc3 Bc5 Nxc6 bxc6 e5',
        notes: {
          0: 'Du nimmst dir das Zentrum.',
          1: 'Schwarz antwortet im Zentrum.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Der Läufer schaut auf f7.',
          5: 'Ein Angstzug gegen Sg5. Er entwickelt nichts und kostet ein ganzes Tempo.',
          6: 'Bestrafe Zeitverlust mit Linienöffnung: Je offener die Stellung, desto mehr zählt dein Entwicklungsvorsprung.',
          7: 'Schwarz nimmt. Auf ...d6 tauschst du auf e5 und die Damen und gewinnst danach f7 oder e5.',
          8: 'Der Springer steht zentral. Ein c3 brauchst du hier nicht, weil kein Läufer von c5 auf d4 drückt.',
          9: 'Schwarz entwickelt sich und greift e4 an.',
          10: 'Deckt e4 und bringt die nächste Figur ins Spiel.',
          11: 'Greift den Springer d4 an.',
          12: 'Du tauschst den angegriffenen Springer mit Tempo und verdoppelst die schwarzen c-Bauern.',
          13: 'Nach ...dxc6 Dxd8+ Kxd8 Lxf7 hättest du einen Bauern gewonnen.',
          14: 'Vertreibt den Springer f6, den wichtigsten Verteidiger des Königsflügels.'
        },
        key: [6, 12, 14],
        plan: 'Der Springer f6 muss ziehen oder Schwarz spielt ...De7, worauf du mit De2 deckst. Entwickle den Läufer nach f4, rochiere und stelle einen Turm auf die e-Linie. Schwarz hat Doppelbauern und Entwicklungsrückstand: Spiele auf den König, solange er in der Mitte steht.',
        alts: [
          {
            at: 5,
            san: 'Nd4',
            note: 'Die Shilling-Falle. Nimm nicht auf e5, sonst kommt ...Dg5. Tausche auf d4 und rochiere: Dann hat Schwarz nur Zeit verschenkt.',
            reply: 'Nxd4'
          },
          {
            at: 5,
            san: 'd6',
            note: 'Solide, aber passiv. Auch hier nimmst du mit d4 das Zentrum. Nach ...Lg4 denke an das Motiv des Seekadettenmatts.',
            reply: 'd4'
          },
          {
            at: 11,
            san: 'Bb4',
            note: 'Die Fesselung des Springers c3. Du tauschst trotzdem auf c6 und spielst nach ...bxc6 wieder e5.',
            reply: 'Nxc6'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Shilling-Falle: 3...Sd4 und der gierige Griff nach e5',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#',
        notes: {
          5: 'Der Köder: Schwarz zieht den Springer zum zweiten Mal und lässt e5 scheinbar ungedeckt.',
          6: 'Der Fehler. Richtig ist Sxd4 exd4 und dann 0-0 oder c3.',
          7: 'Doppelangriff auf den Springer e5 und den Bauern g2.',
          8: 'Die Gabel auf Dame und Turm sieht stark aus, aber jetzt fällt g2 mit Wucht.',
          11: 'Schach, und der Läufer muss nach e2, wo er gefesselt ist.',
          13: 'Ersticktes Matt: Der König hat kein Feld, und der gefesselte Läufer darf den Springer nicht schlagen.'
        },
        winner: 'b',
        lesson: 'Bietet dir der Gegner in der Eröffnung grundlos einen Bauern an, prüfe zuerst seine Drohungen gegen g2 und f2.'
      },
      {
        title: 'Doppelangriff Dd5 gegen die Ungarische Verteidigung',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Be7 d4 Nf6 dxe5 Nxe4 Qd5 O-O Qxe4',
        notes: {
          7: 'Schwarz entwickelt, übersieht aber, dass e5 jetzt mit Tempo geschlagen wird.',
          8: 'Der Bauer greift den Springer f6 an.',
          9: 'Der Fehler: Der Springer steht auf e4 ungedeckt. Besser war ...Sg4.',
          10: 'Die Dame droht Matt auf f7 und greift zugleich den Springer e4 an.',
          12: 'Schwarz konnte nur das Matt decken. Du hast eine Figur gewonnen.'
        },
        winner: 'w',
        lesson: 'Dame und Läufer auf der Diagonale nach f7 erzeugen oft einen Doppelangriff, wenn eine schwarze Figur ungedeckt im Zentrum steht.'
      }
    ],
    quiz: [
      {
        q: 'Warum spielst du im Giuoco Piano 4.c3?',
        a: [
          'Um d4 vorzubereiten und nach ...exd4 mit dem c-Bauern zurückzuschlagen',
          'Um die Dame nach a4 zu bringen und den Springer c6 zu fesseln',
          'Um den Läufer c4 nach c2 zurückziehen zu können'
        ],
        ok: 0,
        why: 'c3 stützt den Vorstoß d4. Nach ...exd4 cxd4 stehen zwei Bauern nebeneinander im Zentrum und der Läufer c5 wird vertrieben.'
      },
      {
        q: 'In der Hauptvariante spielt Schwarz nach 8.Sbxd2 den Zug ...d5. Was erreicht er damit?',
        a: [
          'Er gewinnt den Läufer c4',
          'Er löst dein Bauernpaar e4/d4 auf und bekommt das Feld d5 für seinen Springer',
          'Er öffnet die e-Linie für einen Angriff auf deinen König'
        ],
        ok: 1,
        why: 'Nach exd5 Sxd5 bleibt dir ein Einzelbauer auf d4, und der schwarze Springer steht davor sehr sicher.'
      },
      {
        q: 'Im ruhigen Aufbau mit d3: Wohin wandert dein Springer b1 typischerweise?',
        a: [
          'Nach c3, um d5 zu kontrollieren',
          'Über a3 und c2 nach b4',
          'Über d2 und f1 nach g3 oder e3'
        ],
        ok: 2,
        why: 'Auf c3 steht dein Bauer. Der Springer geht über d2 und f1 an den Königsflügel und zielt von g3 auf f5.'
      },
      {
        q: 'Nach 3...Sf6 4.Sg5 d5 5.exd5 schlägt Schwarz mit dem Springer auf d5 zurück. Wie ist das zu bewerten?',
        a: [
          'Guter Zug, Schwarz hat das Zentrum zurückerobert',
          'Ein Fehler: Sxf7 oder d4 gibt Weiß starken Angriff, richtig war ...Sa5',
          'Gleichwertig mit ...Sa5, reine Geschmackssache'
        ],
        ok: 1,
        why: 'Der Springer d5 und der König geraten unter Beschuss. Mit ...Sa5 opfert Schwarz lieber einen Bauern für Entwicklung.'
      },
      {
        q: 'Was spielst du auf 3...Sd4?',
        a: [
          'Sxe5, der Bauer ist ja ungedeckt',
          'Lxf7+ mit Opferangriff',
          'Sxd4 exd4 und danach 0-0'
        ],
        ok: 2,
        why: 'Auf Sxe5 folgt ...Dg5 mit Doppelangriff auf e5 und g2. Der einfache Tausch lässt Schwarz mit verschenkter Zeit zurück.'
      },
      {
        q: 'Du hast nach der Hauptvariante einen Einzelbauern auf d4. Was folgt daraus für deinen Plan?',
        a: [
          'Aktiv spielen: Springer nach e5, Türme nach e1 und c1, Figuren auf dem Brett lassen',
          'Schnell alle Figuren tauschen, dann wird der Bauer stark',
          'Den Bauern sofort nach d5 vorstoßen, um ihn loszuwerden'
        ],
        ok: 0,
        why: 'Der Einzelbauer gibt Raum und Stützpunkte im Mittelspiel. Im Endspiel fehlt ihm der Schutz durch Nachbarbauern.'
      },
      {
        q: 'Warum ist 3...h6 ungenau?',
        a: [
          'Der Zug schwächt g6 und verliert sofort Material',
          'Er entwickelt nichts; Weiß öffnet mit d4 das Zentrum und nutzt den Zeitvorsprung',
          'Er verhindert die schwarze Rochade'
        ],
        ok: 1,
        why: 'Der Zug verliert nicht direkt, aber ein Tempo. In offenen Stellungen entscheidet, wer zuerst alle Figuren im Spiel hat.'
      }
    ],
    mistakes: [
      'd4 ohne c3 spielen: Dann tauscht Schwarz auf d4 und dein Zentrum ist weg, bevor es steht.',
      'Auf 3...Sd4 den Bauern e5 nehmen. Nach ...Dg5 verlierst du Material oder wirst matt.',
      'Sg5 spielen, obwohl Schwarz schon rochiert hat oder ...h6 folgen kann: Der Springer wird vertrieben und du hast zwei Tempi verloren.',
      'Im Aufbau mit d3 das Feld g4 vergessen: Ohne h3 fesselt ...Lg4 deinen Springer und ...Sd4 wird lästig.',
      'Mit dem Einzelbauern d4 Figuren tauschen, statt aktiv zu spielen.'
    ],
    middlegame: [
      'Mit Einzelbauer d4: Springer nach e5, Türme nach e1 und c1, Druck auf f7 und die e-Linie.',
      'Im d3-Aufbau: Springermanöver Sbd2-f1-g3, dann Sf5 oder Sh4 mit Angriff am Königsflügel.',
      'Der Hebel d3-d4 zur rechten Zeit öffnet das Zentrum, wenn deine Figuren besser stehen.',
      'Le3 tauscht den starken schwarzen Läufer auf a7 oder b6 ab; nach ...Lxe3 fxe3 hast du die halboffene f-Linie.',
      'Am Damenflügel gewinnen a4 und b4 Raum und drängen Läufer und Springer zurück.'
    ],
    endgame: 'Mit dem Einzelbauern d4 willst du kein reines Leichtfiguren-Endspiel: Dort belagert Schwarz den Bauern. In den d3-Strukturen sind Endspiele ausgeglichen; das Läuferpaar oder der bessere Springer geben den Ausschlag.'
  },
  spanisch: {
    intro: 'Die Spanische Partie ist die gründlichste Eröffnung nach 1.e4 e5. Der Läufer b5 setzt den Verteidiger von e5 unter Druck, und du baust geduldig mit c3 und d4 ein Zentrum auf. Sie passt zu dir, wenn du lieber langfristig drückst, als auf schnelle Tricks zu spielen.',
    structure: 'Typisch ist das Zentrum e4/d4 gegen e5/d6 mit weißem Bauern auf c3. Die Spannung zwischen d4 und e5 bleibt oft lange bestehen. Schließt du mit d5, verlagert sich der Kampf an die Flügel: Du greifst am Königsflügel an, Schwarz am Damenflügel.',
    goals: [
      'Der Läufer b5 drückt auf c6 und damit indirekt auf e5.',
      'Nach der Rochade deckt Te1 den Bauern e4, erst dann wird Lxc6 nebst Sxe5 zur echten Drohung.',
      'c3 und d4 bauen das Zentrum, h3 verhindert vorher die Fesselung ...Lg4.',
      'Der Damenspringer wandert über d2 und f1 nach g3 an den Königsflügel.',
      'Der Läufer zieht sich über a4 und b3 nach c2 zurück und bleibt für den Angriff erhalten.'
    ],
    chapters: [
      {
        id: 'geschlossen-tschigorin',
        title: 'Hauptvariante: Geschlossenes System mit ...Sa5',
        eco: 'C97',
        freq: 'sehr häufig',
        why: 'Das ist die klassische Zugfolge, die Schwarz am häufigsten wählt. Hier lernst du den ganzen spanischen Aufbau: Te1, c3, h3 und d4.',
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2',
        notes: {
          0: 'Der Bauer besetzt das Zentrum und öffnet Läufer und Dame.',
          1: 'Schwarz hält im Zentrum dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer greift den Verteidiger von e5 an. Noch ist e5 nicht zu gewinnen, aber der Druck bleibt die ganze Partie.',
          5: 'Schwarz fragt den Läufer. Der Tausch Lxc6 dxc6 nebst Sxe5 gewinnt nichts, weil ...Dd4 den Bauern zurückholt.',
          6: 'Der Läufer hält die Spannung und bleibt auf der Diagonale zum König.',
          7: 'Gegenangriff auf e4.',
          8: 'Du lässt e4 scheinbar hängen. Nach ...Sxe4 holst du den Bauern mit d4 und Te1 über die e-Linie zurück.',
          9: 'Die geschlossene Verteidigung: Schwarz sperrt die e-Linie und will rochieren.',
          10: 'Jetzt ist e4 gedeckt. Damit droht wirklich Lxc6 nebst Sxe5.',
          11: 'Schwarz vertreibt den Läufer und beseitigt so die Drohung gegen e5.',
          12: 'Der Läufer wechselt auf die Diagonale nach f7.',
          13: 'Stützt e5 fest und öffnet den Läufer c8.',
          14: 'Bereitet d4 vor und gibt dem Läufer das Rückzugsfeld c2, falls ...Sa5 kommt.',
          15: 'Schwarz bringt den König in Sicherheit.',
          16: 'Verhindert ...Lg4. Die Fesselung des Springers f3 würde deinen Vorstoß d4 untergraben.',
          17: 'Die Tschigorin-Idee: Der Springer jagt den Läufer und macht dem c-Bauern den Weg frei.',
          18: 'Der Läufer bleibt erhalten, deckt e4 und schaut später Richtung h7.',
          19: 'Schwarz gewinnt Raum am Damenflügel und nimmt d4 unter Kontrolle.',
          20: 'Das Ziel der letzten Züge: Das Bauernpaar e4/d4 steht.',
          21: 'Die Dame deckt e5 und besetzt die c-Linie.',
          22: 'Der Springer startet seine Reise über f1 nach g3 oder e3.'
        },
        key: [4, 8, 14, 16],
        plan: 'Jetzt ist Geduld gefragt: Sbd2-f1-g3, danach Sf5 oder Sh2-g4 mit Druck am Königsflügel. Im Zentrum entscheidest du, ob du mit d5 schließt und am Königsflügel angreifst oder die Spannung hältst. Am Damenflügel öffnet a4 die a-Linie gegen den Bauern b5.',
        alts: [
          {
            at: 9,
            san: 'b5',
            note: 'Schwarz vertreibt den Läufer sofort und will oft ...Lc5 oder ...Lb7 spielen. Nach Lb3 baust du dich mit c3 und d4 wie gewohnt auf.',
            reply: 'Bb3'
          },
          {
            at: 11,
            san: 'd6',
            note: 'Schwarz deckt e5 mit dem Bauern, jetzt ist der Springer c6 gefesselt. Du spielst c3 und danach d4.',
            reply: 'c3'
          },
          {
            at: 17,
            san: 'Bb7',
            note: 'Der Läufer drückt auf e4. Du spielst trotzdem d4 und deckst e4 mit Sbd2 und dem Läufer von c2.',
            reply: 'd4'
          },
          {
            at: 17,
            san: 'Nb8',
            note: 'Die Breyer-Idee: Der Springer geht über b8 nach d7 und stützt e5. Du spielst d4 und danach Sbd2-f1-g3.',
            reply: 'd4'
          }
        ]
      },
      {
        id: 'berliner-d3',
        title: 'Berliner Verteidigung: 3...Sf6 4.d3',
        eco: 'C65',
        freq: 'häufig',
        why: 'Viele Gegner spielen 3...Sf6 ohne ...a6. Mit 4.d3 vermeidest du das frühe Endspiel der Berliner Mauer und bekommst ein volles Mittelspiel.',
        moves: 'e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 c3 O-O O-O d6 Nbd2 a6 Ba4 Ba7 h3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz antwortet symmetrisch.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Druck auf den Springer c6, den Verteidiger von e5.',
          5: 'Die Berliner Verteidigung: Schwarz greift e4 an, ohne vorher ...a6 einzuschieben.',
          6: 'Du deckst e4 einfach. So vermeidest du den frühen Damentausch nach 0-0 Sxe4 und behältst alle Figuren auf dem Brett.',
          7: 'Der aktivste Platz für den Läufer, weil d4 vorerst nicht droht.',
          8: 'Nimmt dem Springer c6 das Feld d4, bereitet d4 vor und öffnet dem Läufer den Rückweg nach c2.',
          9: 'Schwarz rochiert.',
          10: 'Auch dein König geht in Sicherheit, der Turm kommt nach e1.',
          11: 'Stützt e5 und öffnet den Läufer c8.',
          12: 'Der Springer deckt e4 und geht später über f1 nach g3 oder über c4 nach e3.',
          13: 'Schwarz fragt den Läufer.',
          14: 'Der Läufer bleibt auf der Diagonale. Nach ...b5 geht er über b3 oder c2 weiter.',
          15: 'Der Läufer verlässt c5, bevor d4 oder b4 mit Tempo kommt.',
          16: 'Verhindert ...Lg4 und ...Sg4. Jetzt können Turm und Springer nach e1 und f1.'
        },
        key: [6, 8],
        plan: 'Spiele Te1 und Sf1-g3, danach d4, sobald alles gedeckt ist. Der Läufer a4 wechselt über c2 auf die Diagonale nach h7. Tausche nichts ohne Grund: Die Stellung ähnelt dem ruhigen Italiener, nur steht dein Läufer sicherer vor ...Sa5.',
        alts: [
          {
            at: 7,
            san: 'd6',
            note: 'Solide. Der Läufer f8 geht später nach e7 oder g7. Du rochierst und baust dich mit c3, Te1 und Sbd2 genauso auf.',
            reply: 'O-O'
          },
          {
            at: 7,
            san: 'Ne7',
            note: 'Die Mortimer-Falle: e5 hängt scheinbar. Nimm nicht, denn nach Sxe5 c6 verlierst du eine Figur für zwei Bauern. Entwickle dich einfach mit Sc3.',
            reply: 'Nc3'
          },
          {
            at: 11,
            san: 'd5',
            note: 'Schwarz greift e4 an. Du deckst mit Sbd2 und hältst die Spannung; nach ...dxe4 dxe4 hast du Druck auf e5.',
            reply: 'Nbd2'
          }
        ]
      },
      {
        id: 'steinitz-d6',
        title: 'Steinitz-Verteidigung: 3...d6',
        eco: 'C62',
        freq: 'häufig',
        why: 'Auf Vereinsniveau deckt Schwarz e5 gern sofort mit dem Bauern. Das ist fest, aber passiv, und du musst wissen, wie du den Raumvorteil festhältst.',
        moves: 'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1 exd4 Nxd4 O-O Bf1',
        notes: {
          0: 'Zentrum und offene Linien.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt.',
          4: 'Der Läufer fesselt gleich den Springer c6.',
          5: 'Die Steinitz-Verteidigung: Schwarz deckt e5 mit dem Bauern, sperrt aber den Läufer f8 ein und fesselt den eigenen Springer.',
          6: 'Sofort ins Zentrum: Du drohst d5 mit Gewinn des gefesselten Springers und erhöhst den Druck auf e5.',
          7: 'Schwarz hebt die Fesselung auf.',
          8: 'Entwickelt und deckt e4.',
          9: 'Entwickelt und greift e4 an.',
          10: 'Der König geht in Sicherheit, der Turm kommt nach e1.',
          11: 'Schwarz will rochieren. Das sofortige ...0-0 im nächsten Zug wäre aber ein bekannter Fehler.',
          12: 'Deckt e4. Jetzt droht Lxc6 nebst dxe5 mit Bauerngewinn, deshalb muss Schwarz das Zentrum aufgeben.',
          13: 'Erzwungen: Schwarz tauscht auf d4 und bekommt eine gedrückte, aber feste Stellung.',
          14: 'Der Springer steht stark im Zentrum. Bauer e4 gegen Bauer d6 bedeutet Raumvorteil für dich.',
          15: 'Schwarz hat die Entwicklung beendet.',
          16: 'Der Läufer weicht dem Abtausch ...Sxd4 nebst ...Lxb5 aus. Mit Raumvorteil behältst du die Figuren auf dem Brett.'
        },
        key: [6, 12],
        plan: 'Du hast mehr Raum. Entwickle den Läufer c1 nach b2 oder g5, stelle die Dame nach d2 und einen Turm nach d1. Danach bringen f4 und der Vorstoß e5 oder der Sprung Sd5 Druck. Tausche nicht ohne Not, denn jeder Abtausch erleichtert die enge schwarze Stellung.',
        alts: [
          {
            at: 7,
            san: 'exd4',
            note: 'Schwarz gibt das Zentrum sofort auf. Nach Sxd4 Ld7 Sc3 erreichst du dieselbe Struktur mit Raumvorteil.',
            reply: 'Nxd4'
          },
          {
            at: 13,
            san: 'O-O',
            note: 'Die Tarrasch-Falle: Mit Lxc6 Lxc6 dxe5 dxe5 Dxd8 gewinnst du einen Bauern oder mehr, siehe Fallen.',
            reply: 'Bxc6'
          }
        ]
      },
      {
        id: 'klassisch-lc5',
        title: 'Klassische Verteidigung: 3...Lc5',
        eco: 'C64',
        freq: 'gelegentlich',
        why: 'Wer Italienisch gewohnt ist, stellt den Läufer auch hier nach c5. Mit c3 und d4 gewinnst du Tempo gegen den Läufer und bekommst das ganze Zentrum.',
        moves: 'e4 e5 Nf3 Nc6 Bb5 Bc5 c3 Nf6 O-O O-O d4 Bb6 Re1 d6 h3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz antwortet im Zentrum.',
          2: 'Angriff auf e5.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer drückt auf c6.',
          5: 'Die Klassische Verteidigung: Der Läufer steht aktiv, wird aber zur Zielscheibe für c3 und d4.',
          6: 'Bereitet d4 mit Tempo gegen den Läufer c5 vor.',
          7: 'Gegenangriff auf e4.',
          8: 'Der König verlässt die Mitte. Nimmt Schwarz auf e4, holst du den Bauern mit d4 oder De2 zurück.',
          9: 'Schwarz rochiert ebenfalls.',
          10: 'Das Zentrum steht, und der Läufer c5 muss weichen.',
          11: 'Der Läufer hält den Druck auf d4. Nach ...exd4 cxd4 Lb6 würde e5 den Springer f6 vertreiben.',
          12: 'Deckt e4 und stellt den Turm dem Bauern e5 gegenüber.',
          13: 'Stützt e5 und öffnet den Läufer c8.',
          14: 'Verhindert ...Lg4, das den Springer f3 fesseln und d4 schwächen würde.'
        },
        key: [6, 10],
        plan: 'Du hast das volle Zentrum. Entwickle mit Lg5 (Fesselung des Springers f6) oder Le3 und Sbd2-f1-g3. Halte die Spannung d4 gegen e5 und prüfe immer, ob Lxc6 nebst dxe5 einen Bauern gewinnt. Schwarz hat wenig Gegenspiel, solange d4 fest gedeckt ist.',
        alts: [
          {
            at: 7,
            san: 'Nge7',
            note: 'Schwarz will ...d5 durchsetzen, ohne dass der Springer gefesselt wird. Du rochierst und spielst d4 mit Tempo.',
            reply: 'O-O'
          },
          {
            at: 11,
            san: 'exd4',
            note: 'Schwarz tauscht im Zentrum. Nach cxd4 Lb6 stößt e5 vor und vertreibt den Springer f6.',
            reply: 'cxd4'
          }
        ]
      },
      {
        id: 'offen-sxe4',
        title: 'Offene Verteidigung: 5...Sxe4',
        eco: 'C80',
        freq: 'gelegentlich',
        why: 'Manche Gegner nehmen den Bauern e4 einfach weg. Du musst wissen, wie du ihn zurückholst und welchen Plan der Bauer e5 dir danach gibt.',
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Nxe4 d4 b5 Bb3 d5 dxe5 Be6 Nbd2 Nc5 c3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Druck auf den Springer c6.',
          5: 'Schwarz fragt den Läufer.',
          6: 'Der Läufer bleibt auf der Diagonale.',
          7: 'Gegenangriff auf e4.',
          8: 'Du rochierst und lässt e4 bewusst hängen.',
          9: 'Die Offene Verteidigung: Schwarz nimmt den Bauern und bekommt aktives Figurenspiel, muss ihn aber zurückgeben.',
          10: 'Du öffnest das Zentrum, solange der schwarze König auf e8 steht.',
          11: 'Schwarz vertreibt erst den Läufer. Auf ...exd4 folgt Te1 mit starker Fesselung des Springers e4.',
          12: 'Der Läufer zielt jetzt auf d5 und f7.',
          13: 'Der Bauer stützt den Springer e4 und sperrt den Läufer b3.',
          14: 'Du holst den Bauern zurück. Dein Bauer e5 nimmt Schwarz das Feld f6 und gibt dir Raum am Königsflügel.',
          15: 'Deckt d5, das von Dame und Läufer angegriffen war.',
          16: 'Fordert den starken Springer e4 heraus. Tauscht Schwarz auf d2, entwickelst du dich mit Tempo.',
          17: 'Der Springer weicht aus und greift den Läufer b3 an.',
          18: 'Der Läufer bekommt c2 als Rückzug, und das Feld d4 ist für deinen Springer gesichert.'
        },
        key: [10, 16],
        plan: 'Dein Läufer geht nach c2 und zielt auf h7, der Springer von d2 über b3 nach d4. Mit dem Bauern e5 hast du Raum am Königsflügel: Sd4, f4 und f5 sind der typische Angriff. Schwarz sucht Gegenspiel mit ...c5 und ...d4, halte deshalb das Feld d4 fest unter Kontrolle.',
        alts: [
          {
            at: 11,
            san: 'exd4',
            note: 'Schwarz nimmt den zweiten Bauern. Te1 fesselt den Springer e4 gegen den König, und du gewinnst das Material mit Zinsen zurück.',
            reply: 'Re1'
          },
          {
            at: 17,
            san: 'Be7',
            note: 'Schwarz lässt den Springer auf e4 stehen. Mit c3 und Lc2 zwingst du ihn zur Entscheidung.',
            reply: 'c3'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Arche-Noah-Falle: Der Läufer b3 wird eingesperrt',
        moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 d4 b5 Bb3 Nxd4 Nxd4 exd4 Qxd4 c5 Qd5 Be6 Qc6+ Bd7 Qd5 c4',
        notes: {
          7: 'Schwarz spielt ...d6 statt ...Sf6.',
          8: 'Natürlich, aber hier ungenau. Sicherer sind c3 oder 0-0.',
          14: 'Der Fehler: Die Dame steht im Zentrum, aber der Läufer b3 hat kein Fluchtfeld mehr. Richtig war Ld5 oder c3.',
          15: 'Der Bauer greift die Dame an und nimmt dem Läufer das Feld c4.',
          21: 'Die Bauern a6, b5 und c4 haben den Läufer gefangen. Schwarz gewinnt eine Figur für zwei Bauern.'
        },
        winner: 'b',
        lesson: 'Achte nach ...a6 und ...b5 immer darauf, dass dein Läufer b3 ein Rückzugsfeld hat: c3 gibt ihm c2.'
      },
      {
        title: 'Tarrasch-Falle in der Steinitz-Verteidigung',
        moves: 'e4 e5 Nf3 Nc6 Bb5 d6 d4 Bd7 Nc3 Nf6 O-O Be7 Re1 O-O Bxc6 Bxc6 dxe5 dxe5 Qxd8 Raxd8 Nxe5 Bxe4 Nxe4 Nxe4 Nd3 f5 f3 Bc5+ Nxc5 Nxc5 Bg5 Rd5 Be7 Re8 c4',
        notes: {
          13: 'Der Fehler: Schwarz rochiert, statt auf d4 zu tauschen.',
          14: 'Du beseitigst den Verteidiger von e5.',
          20: 'Bauerngewinn. Schwarz versucht, den Bauern auf e4 zurückzuholen.',
          24: 'Der Springer weicht aus, und der schwarze Springer e4 ist auf der e-Linie vor dem Läufer e7 gefesselt.',
          30: 'Der Läufer greift den Turm d8 an und will nach e7.',
          34: 'Der Turm d5 muss die Deckung des Springers c5 aufgeben. Du gewinnst eine Figur.'
        },
        winner: 'w',
        lesson: 'Steht dein Turm auf e1 hinter dem gedeckten Bauern e4, prüfe in jedem Zug, ob Lxc6 nebst dxe5 Material gewinnt.'
      }
    ],
    quiz: [
      {
        q: 'Warum gewinnt nach 3...a6 der Tausch 4.Lxc6 dxc6 5.Sxe5 keinen Bauern?',
        a: [
          'Weil ...Dd4 Springer und Bauer e4 zugleich angreift und den Bauern zurückholt',
          'Weil der Springer e5 danach gefangen ist',
          'Weil ...Lg4 die weiße Dame gewinnt'
        ],
        ok: 0,
        why: 'Die Dame auf d4 greift e5 und e4 doppelt an. Erst wenn e4 gedeckt ist, wird die Drohung gegen e5 echt.'
      },
      {
        q: 'Wozu dient h3 vor dem Vorstoß d4 im geschlossenen System?',
        a: [
          'Es schafft nur ein Luftloch gegen Grundreihenmatt',
          'Es verhindert ...Lg4: Die Fesselung des Springers f3 würde d4 schwächen',
          'Es bereitet g4 und einen Bauernsturm vor'
        ],
        ok: 1,
        why: 'Der Springer f3 ist der wichtigste Verteidiger von d4. Wird er gefesselt, kann Schwarz das Zentrum unter Druck setzen.'
      },
      {
        q: 'Welchen Weg nimmt dein Damenspringer im Spanier typischerweise?',
        a: [
          'b1-c3-d5',
          'b1-a3-c2-e3',
          'b1-d2-f1-g3'
        ],
        ok: 2,
        why: 'Auf c3 steht dein Bauer. Über d2 und f1 erreicht der Springer g3 oder e3 und unterstützt den Angriff am Königsflügel.'
      },
      {
        q: 'Warum empfehlen wir gegen 3...Sf6 den ruhigen Zug 4.d3?',
        a: [
          'Er deckt e4 und führt zu einem vollen Mittelspiel statt zu frühem Damentausch',
          'Weil 4.0-0 einen Bauern einstellt',
          'Weil der Läufer c1 nach d2 entwickelt werden soll'
        ],
        ok: 0,
        why: 'Nach 4.0-0 Sxe4 tauscht Schwarz in der Hauptvariante früh die Damen. Mit d3 bleibt die Partie voller Figuren und Pläne.'
      },
      {
        q: 'In der Steinitz-Verteidigung rochiert Schwarz nach 7.Te1 sofort. Was übersieht er?',
        a: [
          'Sd5 gewinnt den Läufer e7',
          'Lxc6 und dxe5 gewinnen nach dem Damentausch Material',
          'Lg5 fesselt den Springer und gewinnt die Dame'
        ],
        ok: 1,
        why: 'Nach Lxc6 Lxc6 dxe5 dxe5 Dxd8 und Sxe5 hängt bei Schwarz zu viel. Er muss vorher auf d4 tauschen.'
      },
      {
        q: 'Was will Schwarz mit ...Sa5 und ...c5 erreichen?',
        a: [
          'Den Bauern a2 erobern',
          'Lang rochieren',
          'Den Läufer b3 vertreiben und am Damenflügel Raum gewinnen'
        ],
        ok: 2,
        why: 'Der Springer macht den c-Bauern frei. Du behältst den Läufer mit Lc2 und spielst im Zentrum d4.'
      },
      {
        q: 'Was passiert nach 3...Sf6 4.d3 Se7 5.Sxe5?',
        a: [
          'Weiß hat einen gesunden Bauern mehr',
          '...c6 greift den Läufer an und droht ...Da5+ mit Figurengewinn',
          '...d6 fängt den Springer sofort'
        ],
        ok: 1,
        why: 'Der Läufer b5 muss ziehen, und das Damenschach auf a5 gabelt König und Springer e5. Das ist die Mortimer-Falle.'
      }
    ],
    mistakes: [
      'Zu früh auf c6 tauschen und e5 nehmen: Solange e4 hängt, holt ...Dd4 den Bauern zurück.',
      'h3 auslassen und d4 spielen: Dann fesselt ...Lg4 den Springer f3 und dein Zentrum wackelt.',
      'Den Läufer b3 ohne Rückzugsfeld lassen. Ohne c3 sperren ihn die Bauern a6, b5 und c4 ein.',
      'Ungeduldig angreifen, bevor der Springer von b1 über d2 und f1 am Königsflügel angekommen ist.',
      'Geschenkte Bauern auf e5 nehmen, ohne ...c6 und ...Da5+ zu prüfen.'
    ],
    middlegame: [
      'Springermanöver Sbd2-f1-g3 und danach Sf5: Der Springer auf f5 stört den schwarzen Königsflügel empfindlich.',
      'Schließt du das Zentrum mit d5, greifst du mit Sh2, f4 oder g4 am Königsflügel an.',
      'Der Hebel a4 öffnet die a-Linie gegen den Bauern b5.',
      'Der Läufer c2 zielt hinter dem Bauern e4 auf h7 und wird nach e5 oder exd5 plötzlich stark.',
      'Bei offener d-Linie tauschst du auf e5 und besetzt d5 mit einem Springer.'
    ],
    endgame: 'Die bessere Bauernstruktur und der Raumvorteil bleiben dir oft bis ins Endspiel. Nach dem Tausch auf c6 hat Schwarz einen Doppelbauern: Am Königsflügel hast du dann vier gesunde Bauern gegen drei und kannst einen Freibauern bilden.'
  },
  london: {
    intro: 'Das Londoner System ist ein Aufbau, kein Variantendschungel: Läufer nach f4, Bauern auf d4, e3 und c3, Springer nach f3 und d2. Du kannst es gegen fast alles spielen und kommst mit wenig Theorie zu einer gesunden Stellung. Es passt zu dir, wenn du Pläne lieber verstehst als auswendig lernst.',
    structure: 'Die Bauernpyramide c3-d4-e3 hält das Zentrum fest, der Läufer f4 steht außerhalb der Kette. Das Feld e5 ist dein Vorposten. Tauscht Schwarz auf d4, schlägst du mit dem e-Bauern und bekommst die halboffene e-Linie.',
    goals: [
      'Der Läufer kommt nach f4, bevor e3 ihn einsperrt.',
      'Die Pyramide c3, d4, e3 macht das Zentrum fest und nimmt ...c5 die Wirkung.',
      'Der Springer f3 springt nach e5, gestützt von f4, und der Läufer d3 zielt auf h7.',
      'Auf ...Db6 antwortest du mit Db3: Der Damentausch auf b3 öffnet dir die a-Linie.',
      'Zieht der Läufer c8 früh heraus, greifst du mit c4 und Db3 den Bauern b7 an.'
    ],
    chapters: [
      {
        id: 'hauptaufbau-e6-c5',
        title: 'Hauptaufbau gegen ...d5, ...e6 und ...c5',
        eco: 'D02',
        freq: 'sehr häufig',
        why: 'Das ist der Aufbau, den du am häufigsten bekommst. Hier lernst du die Standardfelder aller Figuren und den Angriff mit Se5 und f4.',
        moves: 'd4 d5 Bf4 Nf6 e3 e6 Nf3 c5 c3 Nc6 Nbd2 Bd6 Bg3 O-O Bd3 b6 Ne5 Bb7 f4',
        notes: {
          0: 'Du besetzt das Zentrum; der Bauer ist von der Dame gedeckt.',
          1: 'Schwarz hält dagegen und nimmt e4 unter Kontrolle.',
          2: 'Der Läufer kommt heraus, bevor e3 ihn einsperrt. Von f4 kontrolliert er e5 und schaut auf c7.',
          3: 'Entwickelt und kontrolliert e4.',
          4: 'Stützt d4 und öffnet den Läufer f1.',
          5: 'Schwarz öffnet den Läufer f8, sperrt aber seinen Läufer c8 ein.',
          6: 'Der Springer kontrolliert e5, sein späteres Sprungfeld.',
          7: 'Angriff auf d4 von der Seite. Oft folgt ...Db6 mit Druck auf b2.',
          8: 'Die Pyramide c3-d4-e3 steht. Nach ...cxd4 schlägst du mit dem e-Bauern zurück und öffnest die e-Linie.',
          9: 'Erhöht den Druck auf d4.',
          10: 'Auf c3 steht ein Bauer, also geht der Springer nach d2. Er stützt e4 und deckt b3 und f3.',
          11: 'Schwarz bietet den Tausch deines guten Läufers an.',
          12: 'Du tauschst nicht selbst. Schlägt Schwarz auf g3, nimmst du mit dem h-Bauern und bekommst die halboffene h-Linie.',
          13: 'Schwarz bringt den König in Sicherheit.',
          14: 'Der Läufer zielt auf h7. Zusammen mit Se5 und Df3 entsteht dein Königsangriff.',
          15: 'Schwarz will den eingesperrten Läufer über b7 entwickeln.',
          16: 'Der Springer besetzt den Vorposten. Schlägt Schwarz ihn, nimmst du mit dem Bauern und vertreibst den Springer f6.',
          17: 'Der Läufer steht jetzt auf der langen Diagonale, wird aber vom eigenen Bauern d5 gebremst.',
          18: 'Stützt den Springer e5. Jetzt kann die Dame nach f3 und der Turm über f3 nach h3.'
        },
        key: [2, 8, 12, 16],
        plan: 'Dein Angriff läuft über Df3, die Rochade und Tf3-h3 oder g4-g5. Läufer d3 und Springer e5 zielen auf h7 und f7. Nimmt Schwarz auf e5, schlägst du mit dem f- oder d-Bauern und gewinnst Raum. Achte auf den Sprung ...Se4: Meist tauschst du diesen Springer sofort ab.',
        alts: [
          {
            at: 11,
            san: 'Qb6',
            note: 'Die Dame greift b2 an. Mit Db3 stellst du dich dagegen; den Damentausch auf b3 beantwortest du mit axb3.',
            reply: 'Qb3'
          },
          {
            at: 13,
            san: 'Bxg3',
            note: 'Schwarz tauscht deinen Läufer. Du schlägst mit dem h-Bauern zum Zentrum hin und nutzt die h-Linie für deinen Turm.',
            reply: 'hxg3'
          }
        ]
      },
      {
        id: 'c5-db6',
        title: 'Druck auf b2: ...c5 und ...Db6',
        eco: 'D02',
        freq: 'sehr häufig',
        why: 'Die Dame auf b6 ist die bekannteste Waffe gegen London, weil der Läufer c1 den Bauern b2 nicht mehr deckt. Mit Db3 und Dc2 hast du eine einfache Lösung.',
        moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 Qb6 Qb3 c4 Qc2 e6 Ngf3 Be7 h3 O-O Be2 Bd7 O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Läufer kommt vor e3 heraus.',
          3: 'Schwarz entwickelt den Springer.',
          4: 'Stützt d4 und öffnet den Läufer f1.',
          5: 'Schwarz greift d4 sofort an und will die Dame nach b6 bringen.',
          6: 'Stützt d4. Nach ...cxd4 kannst du mit dem e-Bauern zurückschlagen.',
          7: 'Mehr Druck auf d4.',
          8: 'Der Springer deckt b3 und hält den Hebel e4 bereit.',
          9: 'Die Dame greift b2 an. Dein Läufer hat c1 verlassen, also brauchst du eine andere Deckung.',
          10: 'Dame gegen Dame. Tauscht Schwarz auf b3, schlägst du mit dem a-Bauern und bekommst die offene a-Linie.',
          11: 'Schwarz gewinnt Raum und vertreibt die Dame.',
          12: 'Die Dame bleibt auf dem Brett und stützt den Hebel e4. Der Bauer c4 hat den Druck von d4 genommen.',
          13: 'Schwarz entwickelt den Königsflügel. Das verlockende ...Lf5 wäre ein Fehler, siehe Abweichung.',
          14: 'Der zweite Springer kommt heraus und kontrolliert e5.',
          15: 'Schwarz bereitet die Rochade vor.',
          16: 'Sichert dem Läufer f4 das Rückzugsfeld h2 gegen ...Sh5.',
          17: 'Der schwarze König steht sicher.',
          18: 'Auf d3 würde der Läufer vom Bauern c4 angegriffen, deshalb geht er nach e2.',
          19: 'Schwarz verbindet die Türme und bereitet ...b5 vor.',
          20: 'Die Entwicklung ist beendet, jetzt folgt der Hebel im Zentrum.'
        },
        key: [10, 12],
        plan: 'Der Bauer c4 entlastet d4, also öffnest du das Zentrum mit e4 oder sprengst die Kette mit b3. Ein Springer auf e5 steht stark. Schwarz spielt am Damenflügel ...b5-b4; dein Spiel im Zentrum ist schneller, wenn du nicht zögerst.',
        alts: [
          {
            at: 11,
            san: 'Qxb3',
            note: 'Der Damentausch hilft dir: Nach axb3 drückt der Turm auf der a-Linie, und der Doppelbauer deckt c4 und a4.',
            reply: 'axb3'
          },
          {
            at: 13,
            san: 'Bf5',
            note: 'Sieht nach Tempogewinn aus, ist aber ein Fehler: Du nimmst mit Dxf5. Nach ...Dxb2 rettet Db1 den Turm, und du behältst eine Figur für zwei Bauern.',
            reply: 'Qxf5'
          }
        ]
      },
      {
        id: 'koenigsindisch-g6',
        title: 'Gegen den königsindischen Aufbau mit ...g6',
        eco: 'A48',
        freq: 'häufig',
        why: 'Viele Gegner stellen sich mit ...Sf6, ...g6 und ...Lg7 auf. Dann zielt dein Läufer d3 ins Leere, und du musst den Aufbau leicht anpassen.',
        moves: 'd4 Nf6 Bf4 g6 Nf3 Bg7 e3 O-O Be2 d6 h3 Nbd7 O-O Qe8 c4 e5 Bh2',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz legt sich noch nicht fest.',
          2: 'Dein Aufbau bleibt derselbe, egal was Schwarz spielt.',
          3: 'Der königsindische Aufbau: Der Bauer macht g7 frei, von dort drückt der Läufer auf d4.',
          4: 'Der Springer kontrolliert e5.',
          5: 'Der Läufer steht auf der langen Diagonale.',
          6: 'Stützt d4 gegen den Läufer g7.',
          7: 'Schwarz rochiert.',
          8: 'Gegen den Bauern g6 hätte ein Läufer auf d3 kein Ziel. Auf e2 deckt er g4 und steht einem späteren ...e4 nicht im Weg.',
          9: 'Schwarz bereitet ...e5 vor, mit Tempo gegen deinen Läufer f4.',
          10: 'Gibt dem Läufer das Feld h2. Nach ...Sh5 oder ...e5 bleibt er auf der Diagonale nach d6.',
          11: 'Stützt den Vorstoß ...e5.',
          12: 'Dein König steht sicher.',
          13: 'Die Dame deckt e5 ein weiteres Mal, jetzt kommt der Vorstoß.',
          14: 'Gegen diesen Aufbau nimmst du mehr Raum: Der c-Bauer geht zwei Schritte, der Springer danach nach c3.',
          15: 'Der Hebel mit Tempo gegen den Läufer.',
          16: 'Der Läufer weicht aus und drückt weiter auf e5 und d6.'
        },
        key: [8, 10, 14],
        plan: 'Entwickle den Springer nach c3 und spiele am Damenflügel: b4, c5 und Tc1 greifen die Bauernkette an ihrer Basis d6 an. Der Läufer h2 wird stark, sobald sich seine Diagonale öffnet. Schiebt Schwarz ...e4, zieht der Springer nach d2 und du greifst den Bauern an.',
        alts: [
          {
            at: 9,
            san: 'd5',
            note: 'Schwarz stellt doch einen Bauern ins Zentrum. Du rochierst und spielst c4 und Sc3 mit Druck auf d5.',
            reply: 'O-O'
          },
          {
            at: 9,
            san: 'c5',
            note: 'Schwarz greift d4 an. Du stützt mit c3 und hast wieder deine Pyramide.',
            reply: 'c3'
          }
        ]
      },
      {
        id: 'frueher-lf5',
        title: 'Schwarz kopiert: frühes ...Lf5',
        eco: 'D02',
        freq: 'häufig',
        why: 'Stellt Schwarz seinen Läufer ebenfalls nach f5, fehlt er am Damenflügel. Dann wechselst du den Plan und greifst mit c4 und Db3 den Bauern b7 an.',
        moves: 'd4 d5 Bf4 Nf6 e3 Bf5 c4 e6 Nc3 c6 Qb3 Qb6 c5 Qxb3 axb3 Nbd7 b4',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Läufer kommt vor e3 heraus.',
          3: 'Schwarz entwickelt den Springer.',
          4: 'Stützt d4 und öffnet den Läufer f1.',
          5: 'Schwarz entwickelt seinen Läufer ebenfalls vor ...e6. Dafür ist b7 jetzt ungedeckt.',
          6: 'Ist der Läufer c8 weg, greifst du mit c4 und Db3 den Damenflügel an. Hier ist c4 stärker als das übliche c3.',
          7: 'Stützt d5 und öffnet den Läufer f8.',
          8: 'Der Springer erhöht den Druck auf d5.',
          9: 'Stützt d5 ein zweites Mal.',
          10: 'Angriff auf b7. Schwarz muss die Dame zur Deckung abstellen.',
          11: 'Deckt b7 und bietet den Damentausch an.',
          12: 'Mit Tempo gegen die Dame gewinnst du Raum am Damenflügel.',
          13: 'Praktisch erzwungen: Nach c7 kann die Dame wegen deines Läufers f4 nicht ausweichen.',
          14: 'Der Doppelbauer stört nicht. Die a-Linie ist offen, und der Bauer b4-b5 wird zum Rammbock.',
          15: 'Schwarz entwickelt sich und plant ...e5.',
          16: 'Der Plan ist b5. Damit öffnest du Linien gegen c6 und a7.'
        },
        key: [6, 10, 12],
        plan: 'Ohne Damen hast du den aktiveren Plan: b5 sprengt c6 auf, und der Turm a1 drückt auf a7. Entwickle Sf3 und Le2; der König steht auch in der Mitte gut. Schwarz sucht den Gegenstoß ...e5, deshalb halten Springer f3 und Läufer f4 das Feld e5 unter Kontrolle.',
        alts: [
          {
            at: 7,
            san: 'c6',
            note: 'Der slawische Aufbau mit Läufer f5. Wieder folgen Sc3 und Db3 mit Druck auf b7.',
            reply: 'Nc3'
          },
          {
            at: 9,
            san: 'Bb4',
            note: 'Schwarz fesselt den Springer. Du spielst trotzdem Db3 und greifst den Läufer b4 an; zieht oder tauscht er, hängt dahinter b7.',
            reply: 'Qb3'
          }
        ]
      },
      {
        id: 'frueher-tausch-c5',
        title: 'Frühes ...c5 mit Tausch auf d4',
        eco: 'D00',
        freq: 'gelegentlich',
        why: 'Greift Schwarz schon im zweiten Zug mit ...c5 an und tauscht auf d4, entsteht eine andere Struktur mit offener e-Linie. Sie ist angenehm für dich, wenn du die Figuren richtig stellst.',
        moves: 'd4 d5 Bf4 c5 e3 cxd4 exd4 Nc6 c3 Nf6 Bd3 Bg4 Qb3 Qd7 Nd2 e6 Ngf3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Läufer kommt vor e3 heraus.',
          3: 'Schwarz greift d4 an, bevor du aufgebaut bist.',
          4: 'Du stützt d4 ruhig. Der Tausch dxc5 würde dein Zentrum aufgeben.',
          5: 'Schwarz tauscht im Zentrum.',
          6: 'Mit dem e-Bauern: Die e-Linie ist halboffen, und e5 wird dein Vorposten.',
          7: 'Druck auf d4.',
          8: 'Macht d4 fest und öffnet der Dame den Weg nach b3.',
          9: 'Schwarz entwickelt den Springer.',
          10: 'Der beste Platz: Der Läufer zielt auf h7 und nimmt dem Läufer c8 das Feld f5.',
          11: 'Schwarz bringt den Läufer vor ...e6 heraus und greift deine Dame d1 an.',
          12: 'Der Läufer deckt b7 nicht mehr: Die Dame weicht seinem Angriff aus und greift b7 und d5 an.',
          13: 'Deckt b7 und d5 zugleich.',
          14: 'Der Springer geht nach d2, weil c3 besetzt ist.',
          15: 'Schwarz öffnet den Läufer f8.',
          16: 'Die Springer stehen bereit für Se5.'
        },
        key: [12],
        plan: 'Du hast die Struktur der Caro-Kann-Abtauschvariante mit aktivem Läufer f4. Rochiere kurz, stelle einen Turm nach e1 und springe mit Se5 hinein. Schwarz will mit ...b5-b4 deinen Bauern c3 angreifen: Halte c3 gut gedeckt und suche dein Spiel am Königsflügel.',
        alts: [
          {
            at: 5,
            san: 'Nc6',
            note: 'Schwarz hält die Spannung. Du spielst c3; nach ...Db6 folgt Db3 wie im Kapitel über den Druck auf b2.',
            reply: 'c3'
          },
          {
            at: 5,
            san: 'Qb6',
            note: 'Die Dame greift b2 sofort an. Hier ist Sc3 stark: Nimmt sie auf b2, gewinnt Sxd5 wegen der Drohung Sc7+.',
            reply: 'Nc3'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Der vergiftete Bauer b2',
        moves: 'd4 d5 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nxd5',
        notes: {
          5: 'Die Dame greift b2 an, bevor Schwarz entwickelt ist.',
          6: 'Du lässt b2 bewusst hängen und entwickelst den Springer mit Blick auf d5 und b5.',
          7: 'Der Fehler: Die Dame frisst den Bauern und steht jetzt abseits.',
          8: 'Der Springer droht die Gabel auf c7 mit Turmgewinn, und Tb1 jagt zusätzlich die Dame. Schwarz verliert entscheidend Material.'
        },
        winner: 'w',
        lesson: 'Nimmt die Dame in der Eröffnung den Bauern b2, suche sofort nach Springerzügen mit Drohung auf c7.'
      }
    ],
    quiz: [
      {
        q: 'Warum spielst du Lf4 schon im zweiten Zug, vor e3?',
        a: [
          'Weil der Läufer sonst hinter dem Bauern e3 eingesperrt wäre',
          'Weil der Läufer sofort c7 schlagen soll',
          'Weil e3 danach nicht mehr legal ist'
        ],
        ok: 0,
        why: 'Der Läufer c1 ist im Damenbauernspiel oft das Sorgenkind. Im London steht er vor der Bauernkette und arbeitet mit.'
      },
      {
        q: 'Schwarz spielt ...c5 und ...Db6 mit Angriff auf b2. Was ist deine Standardantwort?',
        a: [
          'b3, um den Bauern zu decken',
          'Db3, denn nach Damentausch auf b3 öffnet axb3 die a-Linie',
          'Lc1, der Läufer muss zurück'
        ],
        ok: 1,
        why: 'Db3 deckt b2 und neutralisiert die schwarze Dame. b3 würde c3 und die Diagonale a5-e1 schwächen.'
      },
      {
        q: 'Wohin gehört dein Königsläufer gegen den Aufbau mit ...g6 und ...Lg7?',
        a: [
          'Nach d3, wie immer',
          'Nach b5',
          'Nach e2'
        ],
        ok: 2,
        why: 'Auf d3 zielt der Läufer gegen den Bauern g6 ins Leere. Auf e2 steht er sicher und deckt g4.'
      },
      {
        q: 'Schwarz spielt früh ...Lf5. Wie änderst du deinen Plan?',
        a: [
          'Ich spiele c4 und Db3, weil b7 jetzt ungedeckt ist',
          'Ich spiele sofort g4, um den Läufer zu jagen',
          'Gar nicht, c3 und Sbd2 wie immer'
        ],
        ok: 0,
        why: 'Der Läufer c8 hat den Damenflügel verlassen. Der Angriff auf b7 und d5 zwingt Schwarz zu passiven Zügen.'
      },
      {
        q: 'Schwarz stellt den Läufer nach d6 und bietet den Tausch an. Warum ziehst du Lg3?',
        a: [
          'Damit der Läufer nach h4 weiterziehen kann',
          'Weil Lxd6 eine Figur verliert',
          'Nach ...Lxg3 hxg3 bekommst du die halboffene h-Linie, und du entwickelst nicht die schwarze Dame'
        ],
        ok: 2,
        why: 'Tauschst du selbst auf d6, steht die schwarze Dame aktiv. Lässt du tauschen, verbessert sich deine Struktur.'
      },
      {
        q: 'Was ist der typische Angriffsplan im Hauptaufbau?',
        a: [
          'a4-a5 am Damenflügel',
          'Se5, f4, Ld3 und Df3 mit Angriff auf h7',
          'Lange Rochade und sofort g4-g5'
        ],
        ok: 1,
        why: 'Der Springer auf e5 ist die Angriffsbasis. Dame, Läufer und Turm zielen dahinter auf den schwarzen König.'
      }
    ],
    mistakes: [
      'e3 vor Lf4 spielen: Dann bleibt der Läufer c1 eingesperrt und du hast kein London mehr.',
      'Nach ...Db6 den Bauern b2 vergessen oder mit b3 decken. Db3 ist fast immer richtig.',
      'Gegen ...g6 den Läufer stur nach d3 stellen, wo er nichts angreift.',
      'Nur aufbauen und nie angreifen: Ohne Se5, e4 oder c4 hat Schwarz ein bequemes Spiel.'
    ],
    middlegame: [
      'Königsangriff mit Se5, f4, Df3 und Turmschwenk Tf3-h3.',
      'Der Hebel e4 im Zentrum, wenn Schwarz mit ...c4 den Druck von d4 genommen hat.',
      'Nach Damentausch auf b3: a-Linie und Bauernvorstoß b4-b5 gegen c6.',
      'Gegen ...g6: Raumgewinn am Damenflügel mit c4, b4 und c5.'
    ],
    endgame: 'Die feste Pyramide macht deine Endspiele sicher. Mit Bauern auf dunklen Feldern ist dein Läufer f4 die gute Figur; tausche ihn nicht leichtfertig gegen einen Springer.'
  },
  damengambit: {
    intro: 'Das Damengambit ist die klassische Eröffnung mit 1.d4. Du greifst mit c4 den Bauern d5 an und kämpfst um das Zentrum, ohne wirklich etwas zu opfern. Es passt zu dir, wenn du Raum, gesunde Struktur und langfristigen Druck magst.',
    structure: 'Im Zentrum steht d4 gegen d5, dazu dein Bauer auf c4 als Hebel. Lehnt Schwarz mit ...e6 ab, ist sein Läufer c8 eingesperrt. Nimmt er auf c4, bekommst du freie Hand im Zentrum, oft mit einem Einzelbauern auf d4 und aktivem Figurenspiel.',
    goals: [
      'c4 greift d5 an: Entweder gibt Schwarz das Zentrum auf oder er bindet Figuren an die Deckung.',
      'Der Läufer c1 kommt nach g5 oder f4, bevor du e3 spielst.',
      'Der Turm gehört früh nach c1, weil sich die c-Linie fast immer öffnet.',
      'Nach ...dxc4 holst du den Bauern mit e3 und Lxc4 zurück und verhinderst ...b5 mit a4.',
      'Mit Raumvorteil vermeidest du Abtausch, mit Einzelbauer d4 spielst du auf Angriff.'
    ],
    chapters: [
      {
        id: 'abgelehnt-orthodox',
        title: 'Hauptvariante: Abgelehntes Damengambit',
        eco: 'D63',
        freq: 'sehr häufig',
        why: 'Die solideste und häufigste Antwort ist 2...e6. Du lernst den Standardaufbau mit Lg5, e3 und Tc1 und das schwarze Entlastungsmanöver.',
        moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7 O-O',
        notes: {
          0: 'Du besetzt das Zentrum mit dem Damenbauern.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Angriff auf d5 von der Seite. Nimmt Schwarz, hat er das Zentrum aufgegeben und du holst den Bauern leicht zurück.',
          3: 'Abgelehnt: Schwarz stützt d5, sperrt aber seinen Läufer c8 ein.',
          4: 'Der zweite Angreifer auf d5.',
          5: 'Der zweite Verteidiger von d5.',
          6: 'Die Fesselung schwächt die Deckung von d5. Der Läufer kommt heraus, bevor e3 ihn einsperrt.',
          7: 'Schwarz löst die Fesselung.',
          8: 'Stützt d4 und öffnet den Läufer f1.',
          9: 'Der schwarze König steht sicher.',
          10: 'Der letzte Springer kommt heraus und kontrolliert e5.',
          11: 'Stützt den Springer f6 und bereitet ...c5 oder ...c6 vor.',
          12: 'Der Turm besetzt die Linie, die sich nach ...dxc4 oder cxd5 öffnet, und erschwert ...c5.',
          13: 'Schwarz festigt d5 und plant ...dxc4 mit ...Sd5.',
          14: 'Der Läufer zielt auf h7.',
          15: 'Erst jetzt nimmt Schwarz, damit dein Läufer ein Tempo verliert.',
          16: 'Du holst den Bauern zurück, der Läufer steht aktiv.',
          17: 'Das Entlastungsmanöver: Schwarz bietet Figurentausch an, um Platz zu bekommen.',
          18: 'Du tauschst die dunkelfeldrigen Läufer; der schlechte Läufer c8 bleibt Schwarz erhalten.',
          19: 'Die Dame schlägt zurück und stützt ...e5.',
          20: 'Dein König steht sicher, die Entwicklung ist beendet.'
        },
        key: [2, 6, 12],
        plan: 'Du hast mehr Raum und den freieren Läufer. Mit Se4 oder dem Vorstoß e4 besetzt du das Zentrum; die Türme gehören nach c1 und d1. Halte die Befreiungszüge ...e5 und ...c5 unter Kontrolle. Solange der Läufer c8 eingesperrt ist, stehst du bequemer.',
        alts: [
          {
            at: 7,
            san: 'Nbd7',
            note: 'Schwarz stellt die Elefantenfalle: Nach cxd5 exd5 darfst du d5 nicht mit dem Springer nehmen. Spiele ruhig e3.',
            reply: 'e3'
          },
          {
            at: 9,
            san: 'h6',
            note: 'Schwarz fragt den Läufer. Mit Lh4 hältst du die Fesselung aufrecht.',
            reply: 'Bh4'
          }
        ]
      },
      {
        id: 'angenommen',
        title: 'Angenommenes Damengambit: 2...dxc4',
        eco: 'D27',
        freq: 'häufig',
        why: 'Viele nehmen den Bauern einfach. Du musst wissen, dass er nicht zu halten ist und wie du mit dem Einzelbauern d4 auf Angriff spielst.',
        moves: 'd4 d5 c4 dxc4 e3 Nf6 Bxc4 e6 Nf3 c5 O-O a6 a4 Nc6 Qe2 cxd4 Rd1 Be7 exd4 O-O Nc3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Hebel gegen d5.',
          3: 'Angenommen: Schwarz gewinnt einen Bauern, gibt aber d5 und damit das Zentrum auf.',
          4: 'Der einfachste Weg: Der Läufer f1 greift c4 sofort an. Schwarz kann den Bauern nicht gesund halten.',
          5: 'Schwarz entwickelt sich, statt den Bauern zu verteidigen.',
          6: 'Der Bauer ist zurück, und der Läufer steht aktiv.',
          7: 'Schwarz sperrt die Diagonale nach f7 und öffnet den Läufer f8.',
          8: 'Der Springer deckt d4 und bereitet die Rochade vor.',
          9: 'Der wichtigste Befreiungszug: Schwarz greift dein Zentrum an.',
          10: 'Dein König steht sicher.',
          11: 'Bereitet ...b5 mit Tempo gegen deinen Läufer vor.',
          12: 'Verhindert ...b5. Der Preis ist das Feld b4 für einen schwarzen Springer.',
          13: 'Entwickelt und drückt auf d4.',
          14: 'Die Dame macht d1 für den Turm frei und stützt e4.',
          15: 'Schwarz tauscht im Zentrum.',
          16: 'Der Turm stellt sich der schwarzen Dame gegenüber; den Bauern d4 holst du im nächsten Zug.',
          17: 'Schwarz entwickelt und will rochieren.',
          18: 'Du nimmst mit dem Bauern: Der Einzelbauer d4 gibt beiden Läufern offene Diagonalen.',
          19: 'Der schwarze König steht sicher.',
          20: 'Alle Figuren sind entwickelt, der Springer stützt den Vorstoß d5.'
        },
        key: [4, 12],
        plan: 'Der Einzelbauer d4 gibt dir Raum und Angriff. Typisch sind Se5, Lg5 und ein Turm auf der dritten Reihe oder der Durchbruch d5, wenn Schwarz ihn nicht blockiert. Halte die Figuren auf dem Brett. Schwarz will mit ...Sb4-d5 blockieren und abtauschen.',
        alts: [
          {
            at: 5,
            san: 'b5',
            note: 'Schwarz will den Bauern halten. Mit a4 sprengst du die Kette; nach ...c6 axb5 cxb5 gewinnt Df3 eine Figur.',
            reply: 'a4'
          },
          {
            at: 5,
            san: 'e5',
            note: 'Der Gegenstoß im Zentrum. Nach Lxc4 exd4 exd4 hast du schnelle Entwicklung und offene Linien.',
            reply: 'Bxc4'
          }
        ]
      },
      {
        id: 'slawisch-c6',
        title: 'Slawische Verteidigung: 2...c6',
        eco: 'D18',
        freq: 'häufig',
        why: 'Mit ...c6 stützt Schwarz d5, ohne den Läufer c8 einzusperren. Das ist auf jedem Niveau beliebt und verlangt genaues Spiel um den Bauern c4.',
        moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Hebel gegen d5.',
          3: 'Slawisch: Schwarz stützt d5 mit dem c-Bauern, der Läufer c8 bleibt frei.',
          4: 'Entwickelt und kontrolliert e5.',
          5: 'Der Springer deckt d5.',
          6: 'Der zweite Angreifer auf d5.',
          7: 'Jetzt nimmt Schwarz und droht, den Bauern mit ...b5 zu halten.',
          8: 'Verhindert ...b5. Danach holst du c4 mit e3 und Lxc4 zurück.',
          9: 'Der Läufer kommt vor ...e6 heraus und kontrolliert e4.',
          10: 'Öffnet den Läufer f1 mit Angriff auf c4.',
          11: 'Schwarz baut sich solide auf.',
          12: 'Der Bauer ist zurück.',
          13: 'Schwarz nutzt das Feld b4, das a4 geschwächt hat, und fesselt den Springer im Kampf um e4.',
          14: 'Dein König steht sicher.',
          15: 'Auch Schwarz rochiert.',
          16: 'Bereitet e4 vor. Damit gewinnst du Raum und drängst den Läufer f5 zurück.'
        },
        key: [8, 16],
        plan: 'Dein Ziel ist der Vorstoß e4. Danach hast du das volle Zentrum, und der Läufer f5 muss zurück. Schwarz versucht, e4 mit ...Se4 oder ...Lg4 zu verhindern oder mit ...c5 zu kontern. Eine zweite Idee ist Se5 mit f3 und e4.',
        alts: [
          {
            at: 7,
            san: 'e6',
            note: 'Der halbslawische Aufbau: Schwarz sperrt den Läufer c8 doch ein. Du spielst e3 und entwickelst den Läufer nach d3.',
            reply: 'e3'
          },
          {
            at: 9,
            san: 'e6',
            note: 'Ohne ...Lf5 bleibt der schwarze Läufer passiv. Nach e3 und Lxc4 stehst du mit e4 im Rücken sehr bequem.',
            reply: 'e3'
          }
        ]
      },
      {
        id: 'albin-e5',
        title: 'Albins Gegengambit: 2...e5',
        eco: 'D08',
        freq: 'gelegentlich',
        why: 'Angriffslustige Gegner opfern mit 2...e5 einen Bauern für einen Keil auf d4. Ein einziger natürlicher Zug kann dich hier die Partie kosten.',
        moves: 'd4 d5 c4 e5 dxe5 d4 Nf3 Nc6 g3 Be6 Nbd2 Qd7 Bg2 O-O-O O-O Bh3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Hebel gegen d5.',
          3: 'Albins Gegengambit: Schwarz opfert einen Bauern für schnelles Figurenspiel.',
          4: 'Du nimmst den Bauern.',
          5: 'Der Keil auf d4 stört deine Entwicklung. Achtung: e3 wäre jetzt ein bekannter Fehler.',
          6: 'Greift d4 an und entwickelt. Du belagerst den Bauern, statt ihn sofort wegzuhebeln.',
          7: 'Deckt d4 und greift e5 an.',
          8: 'Der Läufer wird auf g2 stark, besonders wenn Schwarz lang rochiert.',
          9: 'Greift c4 an und macht den Weg für die lange Rochade frei.',
          10: 'Deckt c4 und plant Sb3 mit Angriff auf d4.',
          11: 'Die Dame stellt sich hinter den Läufer und bereitet ...Lh3 vor.',
          12: 'Der Läufer steht auf der langen Diagonale mit Blick auf b7.',
          13: 'Schwarz rochiert lang und will am Königsflügel stürmen.',
          14: 'Dein König steht sicher, der Mehrbauer ist noch da.',
          15: 'Schwarz will deinen starken Läufer abtauschen und danach ...h5-h4 spielen.'
        },
        key: [6, 8],
        plan: 'Du hast einen Bauern mehr und den schnelleren Angriff. Öffne Linien am Damenflügel mit b4, dazu Da4 und Tb1 gegen den König auf c8. Auf ...Lxg2 schlägst du mit dem König zurück. Gib den Bauern e5 ruhig zurück, wenn du dafür Zeit gewinnst.',
        alts: [
          {
            at: 7,
            san: 'c5',
            note: 'Schwarz stützt den Keil, verliert aber Zeit. Jetzt ist e3 gefahrlos, weil kein Läuferschach auf b4 mehr möglich ist.',
            reply: 'e3'
          },
          {
            at: 9,
            san: 'Bg4',
            note: 'Schwarz fesselt den Springer. Du entwickelst weiter mit Lg2 und greifst später mit h3 oder Sbd2 an.',
            reply: 'Bg2'
          }
        ]
      },
      {
        id: 'marshall-sf6',
        title: 'Der häufige Fehlgriff 2...Sf6',
        eco: 'D06',
        freq: 'häufig',
        why: 'Unter 1500 Elo deckt Schwarz d5 oft mit dem Springer. Das ist kein grober Fehler, aber du bekommst mit einfachen Zügen das ideale Zentrum.',
        moves: 'd4 d5 c4 Nf6 cxd5 Nxd5 Nf3 e6 e4 Nf6 Nc3 Be7 Bd3 O-O O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Hebel gegen d5.',
          3: 'Der Springer deckt d5, aber nach dem Tausch steht eine Figur statt eines Bauern im Zentrum.',
          4: 'Du tauschst sofort: Schwarz muss mit einer Figur zurückschlagen.',
          5: 'Auf ...Dxd5 folgt Sc3 mit Tempo gegen die Dame.',
          6: 'Genauer als sofort e4: Du verhinderst den Gegenstoß ...e5 und bereitest e4 in Ruhe vor.',
          7: 'Schwarz öffnet den Läufer f8.',
          8: 'Mit Tempo gegen den Springer steht das ideale Zentrum.',
          9: 'Der Springer zieht zum dritten Mal.',
          10: 'Deckt e4 und entwickelt.',
          11: 'Schwarz bereitet die Rochade vor.',
          12: 'Der Läufer deckt e4 und zielt auf h7.',
          13: 'Der schwarze König steht sicher.',
          14: 'Du hast das Zentrum und einen Entwicklungsvorsprung.'
        },
        key: [4, 6],
        plan: 'Du hast das ideale Bauernpaar e4/d4. Spiele De2, Td1 und Lf4 oder Lg5. Der Vorstoß e5 vertreibt den Springer f6 und öffnet die Diagonale des Läufers d3 nach h7. Greift Schwarz mit ...c5 an, antwortest du je nach Lage mit d5 oder dxc5.',
        alts: [
          {
            at: 5,
            san: 'Qxd5',
            note: 'Die Dame kommt zu früh heraus. Sc3 gewinnt ein Tempo, danach folgt e4 mit starkem Zentrum.',
            reply: 'Nc3'
          },
          {
            at: 7,
            san: 'g6',
            note: 'Schwarz will den Läufer nach g7 stellen. Du nimmst dir mit e4 das Zentrum und entwickelst dich mit Tempo.',
            reply: 'e4'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Der gierige Bauer im Angenommenen Damengambit',
        moves: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3',
        notes: {
          5: 'Schwarz klammert sich an den Bauern c4.',
          6: 'Der Hebel gegen die Bauernkette.',
          9: 'Der entscheidende Fehler: Jetzt ist die lange Diagonale offen.',
          10: 'Die Dame greift den Turm a8 an. Schwarz kann ihn nur retten, indem er eine Leichtfigur gibt.'
        },
        winner: 'w',
        lesson: 'Wer den Gambitbauern mit ...b5 festhalten will, öffnet die Diagonale nach a8.'
      },
      {
        title: 'Elefantenfalle: Die Fesselung ist nur scheinbar',
        moves: 'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8',
        notes: {
          7: 'Schwarz deckt den Springer f6 und stellt die Falle.',
          10: 'Der Fehler: Der Springer f6 scheint gefesselt, aber Schwarz darf ihn ziehen.',
          11: 'Schwarz gibt die Dame her.',
          13: 'Der Witz: Auf das Läuferschach musst du deine Dame dazwischenstellen.',
          17: 'Schwarz hat eine Figur mehr.'
        },
        winner: 'b',
        lesson: 'Eine Fesselung gegen die Dame ist nicht absolut: Prüfe, was passiert, wenn die gefesselte Figur trotzdem zieht.'
      },
      {
        title: 'Lasker-Falle im Albin-Gegengambit',
        moves: 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Rxg1 Bg4+',
        notes: {
          6: 'Der Fehler: e3 erlaubt das Läuferschach. Richtig ist Sf3.',
          9: 'Schwarz ignoriert den hängenden Läufer b4.',
          10: 'Gierig. Jetzt bricht der Bauer nach f2 durch.',
          13: 'Unterverwandlung in einen Springer mit Schach. So bleibt keine Zeit für Dxd8+.',
          15: 'Spieß: Der König muss ziehen, und die Dame d1 geht verloren.'
        },
        winner: 'b',
        lesson: 'Gegen den Keil auf d4 entwickelst du zuerst mit Sf3 und g3. Der Hebel e3 kommt erst, wenn kein Schach auf b4 droht.'
      }
    ],
    quiz: [
      {
        q: 'Ist das Damengambit ein echtes Bauernopfer?',
        a: [
          'Nein, nach ...dxc4 holst du den Bauern mit e3 und Lxc4 zurück',
          'Ja, Weiß spielt dauerhaft mit einem Bauern weniger auf Angriff',
          'Nur wenn Schwarz ...c6 spielt'
        ],
        ok: 0,
        why: 'Schwarz kann c4 nicht gesund halten. Der Versuch mit ...b5 scheitert an a4 und Df3.'
      },
      {
        q: 'Warum spielst du im Abgelehnten Damengambit Lg5 vor e3?',
        a: [
          'Damit der König lang rochieren kann',
          'Damit der Läufer vor die Bauernkette kommt und den Verteidiger von d5 fesselt',
          'Weil e3 sonst den Bauern d4 schwächt'
        ],
        ok: 1,
        why: 'Nach e3 wäre der Läufer c1 eingesperrt, genau das Problem, das Schwarz mit seinem Läufer c8 hat.'
      },
      {
        q: 'Nach 4.Lg5 Sbd7 5.cxd5 exd5: Warum darfst du nicht auf d5 schlagen?',
        a: [
          'Weil der Bauer d5 von der Dame gedeckt ist',
          'Weil ...c6 den Springer fängt',
          'Weil ...Sxd5 Lxd8 Lb4+ deine Dame gewinnt und Schwarz eine Figur mehr behält'
        ],
        ok: 2,
        why: 'Der Springer f6 ist nur gegen die Dame gefesselt. Schwarz opfert sie kurz und holt sie mit dem Läuferschach zurück.'
      },
      {
        q: 'Wozu dient a4 im Slawen nach ...dxc4 und im Angenommenen Damengambit nach ...a6?',
        a: [
          'Es bereitet Ta3 vor',
          'Es verhindert ...b5, womit Schwarz c4 stützen oder den Läufer vertreiben würde',
          'Es droht a5 mit Bauerngewinn'
        ],
        ok: 1,
        why: 'Ohne ...b5 kann Schwarz weder den Bauern halten noch am Damenflügel Raum gewinnen. Der Preis ist das Feld b4.'
      },
      {
        q: 'Welche Idee steckt hinter dem frühen Tc1?',
        a: [
          'Der Turm besetzt die c-Linie, die sich nach einem Tausch auf d5 oder c4 öffnet',
          'Der Turm deckt den Springer c3 gegen ...Lb4',
          'Der Turm soll nach c2 und dann nach e2'
        ],
        ok: 0,
        why: 'Fast jeder Bauerntausch im Damengambit öffnet die c-Linie. Wer sie zuerst besetzt, drückt auf c6 oder c7.'
      },
      {
        q: 'Im Albin-Gegengambit steht ein schwarzer Bauer auf d4. Wie gehst du damit um?',
        a: [
          'Sofort e3, um ihn zu tauschen',
          'Mit Sf3, g3 und Lg2 entwickeln und den Bauern später belagern',
          'Mit Da4+ den Bauern e5 decken'
        ],
        ok: 1,
        why: 'Der Hebel e3 läuft in die Lasker-Falle. Ruhige Entwicklung lässt Schwarz mit einem Bauern weniger zurück.'
      },
      {
        q: 'Du hast im Angenommenen Damengambit einen Einzelbauern auf d4. Was ist dein Plan?',
        a: [
          'Figuren tauschen und ins Endspiel gehen',
          'Den Bauern mit allen Figuren passiv decken',
          'Aktiv spielen: Se5, Lg5 und den Durchbruch d5 vorbereiten'
        ],
        ok: 2,
        why: 'Der Einzelbauer ist im Mittelspiel eine Stärke, weil er Raum und offene Linien gibt. Im Endspiel wird er zur Schwäche.'
      }
    ],
    mistakes: [
      'e3 vor der Entwicklung des Läufers c1 spielen und ihn damit einsperren.',
      'Auf d5 mit dem Springer schlagen, obwohl der Springer f6 nur gegen die Dame gefesselt ist.',
      'Im Albin-Gegengambit 4.e3 spielen: Das Schach auf b4 mit ...dxe3 gewinnt für Schwarz.',
      'Dem Bauern c4 mit der Dame hinterherjagen, statt ruhig e3 und Lxc4 zu spielen.'
    ],
    middlegame: [
      'Druck auf der c-Linie mit Tc1 und Dc2 gegen c6 oder c7.',
      'Der Zentrumsvorstoß e4, sobald alle Figuren entwickelt sind.',
      'Mit Einzelbauer d4: Springer nach e5, Läufer nach g5 und d3, Durchbruch d5.',
      'Minoritätsangriff b4-b5 gegen die Bauern c6 und b7, wenn auf d5 getauscht wurde.'
    ],
    endgame: 'Der eingesperrte Läufer c8 bleibt für Schwarz oft bis ins Endspiel ein Problem. Hast du dagegen einen Einzelbauern auf d4, solltest du Endspiele meiden oder vorher mit d5 auflösen.'
  },
  schottisch: {
    intro: 'Die Schottische Partie öffnet das Zentrum schon im dritten Zug mit d4. Es entstehen offene Stellungen mit freiem Figurenspiel, und du diktierst von Anfang an das Geschehen. Sie passt zu dir, wenn du aktive Figuren magst und wenig Theorie lernen willst.',
    structure: 'Nach dem Tausch auf d4 hast du einen Bauern auf e4 gegen einen schwarzen Bauern auf d6 oder d7: Das gibt dir Raum. In der Hauptvariante mit Sxc6 und e5 bekommt Schwarz zerrissene Bauern am Damenflügel, dafür aber aktive Figuren.',
    goals: [
      'Mit 3.d4 öffnest du Linien, bevor Schwarz fertig entwickelt ist.',
      'Der Springer d4 ist nur von der Dame gedeckt: Decke ihn rechtzeitig mit Le3 und c3.',
      'Gegen 4...Sf6 tauschst du auf c6 und vertreibst den Springer mit e5.',
      'Nach ...Sxd4 steht deine Dame auf d4 sicher und du rochierst lang.',
      'Gegen frühe Damenzüge von Schwarz entwickelst du dich mit Tempo, auch wenn es einen Bauern kostet.'
    ],
    chapters: [
      {
        id: 'mieses-sf6',
        title: 'Hauptvariante: 4...Sf6 5.Sxc6 und e5',
        eco: 'C45',
        freq: 'sehr häufig',
        why: 'Der Angriff auf e4 mit 4...Sf6 ist die wichtigste Antwort. Du lernst die eigenartige Stellung, in der beide Damen auf der e-Linie stehen.',
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3 g6 g3 Bg7 Bb2 O-O Bg2',
        notes: {
          0: 'Zentrum besetzen, Läufer und Dame öffnen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Du öffnest das Zentrum sofort, ohne Vorbereitung durch c3. Schwarz muss tauschen, und deine Figuren bekommen freie Linien.',
          5: 'Praktisch erzwungen, sonst schlägst du auf e5.',
          6: 'Der Springer steht zentral. Er ist nur von der Dame gedeckt, darauf zielen viele schwarze Antworten.',
          7: 'Die wichtigste Antwort: Angriff auf e4 mit Entwicklung.',
          8: 'Du tauschst, damit e5 mit Tempo möglich wird. Schwarz bekommt einen Doppelbauern auf der c-Linie.',
          9: 'Zum Zentrum hin. Nach ...dxc6 würdest du die Damen tauschen und Schwarz die Rochade nehmen.',
          10: 'Der Bauer vertreibt den Springer und gewinnt Raum.',
          11: 'Fesselt den Bauern e5 gegen deinen König und zwingt dich, ihn zu decken.',
          12: 'Deckt e5 und hebt die Fesselung auf. Beide Damen stehen jetzt ihren Läufern im Weg.',
          13: 'Der Springer steht im Zentrum, kann aber vom c-Bauern angegriffen werden.',
          14: 'Greift den Springer an und gewinnt Raum.',
          15: 'Schwarz zieht den Springer nicht weg, sondern fesselt den Bauern c4 gegen deine Dame.',
          16: 'Deckt c4 fest, damit die Dame später ziehen kann, ohne den Bauern zu verlieren.',
          17: 'Der Läufer f8 kann wegen der Dame e7 nur über g7 heraus. Von dort greift er e5 an.',
          18: 'Auch dein Läufer f1 ist blockiert und geht über g2 auf die lange Diagonale.',
          19: 'Der Läufer nimmt e5 ins Visier.',
          20: 'Deckt e5 ein weiteres Mal.',
          21: 'Der schwarze König steht sicher.',
          22: 'Der Läufer zielt auf d5 und c6. Im nächsten Zug rochierst du.'
        },
        key: [4, 8, 10, 14],
        plan: 'Rochiere kurz und entwickle den Springer nach d2. Dein Bauer e5 gibt Raum; Schwarz hat aktive Figuren, aber zerrissene Bauern (a7, c7, c6) und den Läufer a6 im Abseits. Muss der Springer d5 nach b6, drückst du auf c6 und spielst f4. Im Endspiel sind die schwarzen Damenflügelbauern schwach.',
        alts: [
          {
            at: 9,
            san: 'dxc6',
            note: 'Schwarz hält die Bauern zusammen, aber nach Dxd8+ Kxd8 kann er nicht mehr rochieren und deine Bauernmehrheit am Königsflügel ist gesund.',
            reply: 'Qxd8+'
          },
          {
            at: 15,
            san: 'Nb6',
            note: 'Der Springer weicht sofort aus. Du entwickelst mit Sc3, danach folgen b3, Lb2 und oft die lange Rochade.',
            reply: 'Nc3'
          }
        ]
      },
      {
        id: 'klassisch-lc5',
        title: 'Klassische Variante: 4...Lc5',
        eco: 'C45',
        freq: 'sehr häufig',
        why: 'Der Läufer greift sofort deinen Springer d4 an. Du musst die genaue Reihenfolge Le3 und c3 kennen, sonst verlierst du Zeit oder Material.',
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 Ne5 Be2 Qg6 O-O d6 f3 O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Das Zentrum wird sofort geöffnet.',
          5: 'Schwarz tauscht.',
          6: 'Der Springer steht zentral.',
          7: 'Angriff auf den Springer d4, der nur von der Dame gedeckt ist.',
          8: 'Deckt den Springer und droht Sxc6 nebst Lxc5 mit Figurengewinn.',
          9: 'Die Dame greift d4 ein drittes Mal an und pariert die Drohung: Auf Sxc6 folgt jetzt ...Lxe3.',
          10: 'Macht den Springer d4 fest. Damit sind alle Drohungen gegen d4 vorbei.',
          11: 'Der Springer geht nach e7, weil f6 von der Dame besetzt ist.',
          12: 'Der Läufer zielt auf f7 und erschwert den Befreiungszug ...d5.',
          13: 'Der Springer greift den Läufer an.',
          14: 'Der Läufer weicht zurück. Der Springer e5 wird bald mit f4 vertrieben.',
          15: 'Doppelangriff auf e4 und g2.',
          16: 'Deckt g2 und bringt den König in Sicherheit. Der Bauer e4 ist indirekt gedeckt.',
          17: 'Schwarz öffnet den Läufer c8.',
          18: 'Deckt e4 dauerhaft. Als Nächstes vertreibt f4 den Springer e5.',
          19: 'Der schwarze König steht sicher.'
        },
        key: [8, 10],
        plan: 'Spiele Sd2, Kh1 und f4: Die Bauern e4 und f4 nehmen den schwarzen Figuren die Felder. Der Springer d4 steht stark, und der Läufer e3 neutralisiert den Läufer c5. Schwarz hat aktive Figuren, aber keinen Bauernhebel; du hast das Zentrum und Zeit.',
        alts: [
          { at: 9, san: 'Nf6', note: 'Ein häufiger Fehler: Jetzt gewinnt Sxc6 bxc6 Lxc5 eine Figur.', reply: 'Nxc6' },
          {
            at: 9,
            san: 'Bb6',
            note: 'Der Läufer zieht sich zurück. Mit Sf5 greifst du g7 an; nach ...Lxe3 Sxe3 kontrollierst du d5 und f5 und stehst bequemer.',
            reply: 'Nf5'
          }
        ]
      },
      {
        id: 'tausch-sxd4',
        title: 'Der frühe Tausch 4...Sxd4',
        eco: 'C45',
        freq: 'häufig',
        why: 'Unter 1400 Elo tauscht Schwarz sehr oft sofort auf d4. Das entwickelt deine Dame, und du bekommst eine bequeme Angriffsstellung.',
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bg5 Be7 O-O-O O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Das Zentrum wird sofort geöffnet.',
          5: 'Schwarz tauscht.',
          6: 'Der Springer steht zentral.',
          7: 'Schwarz tauscht die Springer und bringt damit deine Dame ins Spiel.',
          8: 'Die Dame steht im Zentrum sicher, weil kein Springer c6 sie mehr vertreiben kann.',
          9: 'Schwarz öffnet den Läufer c8 und nimmt e5 unter Kontrolle.',
          10: 'Der Springer deckt e4 und kontrolliert d5.',
          11: 'Schwarz entwickelt den Königsflügel.',
          12: 'Fesselt den Springer f6 und macht den Weg für die lange Rochade frei.',
          13: 'Schwarz hebt die Fesselung auf.',
          14: 'Der Turm steht sofort auf der d-Linie gegen d6, und am Königsflügel können deine Bauern stürmen.',
          15: 'Schwarz rochiert auf die andere Seite.'
        },
        key: [12, 14],
        plan: 'Bei entgegengesetzten Rochaden zählt Tempo. Greife mit f4, h4 und g4 am Königsflügel an; Dame und Turm drücken auf d6. Der Vorstoß e5 ist stark, solange der Springer f6 unter Druck steht. Ziehe keine Bauern vor deinem eigenen König.',
        alts: [
          {
            at: 9,
            san: 'Qf6',
            note: 'Schwarz bietet den Damentausch an. Mit e5 gewinnst du Raum und ein Tempo gegen die Dame.',
            reply: 'e5'
          },
          {
            at: 9,
            san: 'Ne7',
            note: 'Der Springer will über c6 deine Dame angreifen. Du entwickelst mit Sc3 und weichst dann nach e3 aus.',
            reply: 'Nc3'
          }
        ]
      },
      {
        id: 'steinitz-dh4',
        title: 'Steinitz-Variante: 4...Dh4',
        eco: 'C45',
        freq: 'gelegentlich',
        why: 'Die Dame greift e4 an und gewinnt oft einen Bauern. Du musst wissen, dass du ihn bewusst gibst und dafür starken Angriff bekommst.',
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Kd8 O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Angriff auf e5.',
          3: 'Deckung von e5.',
          4: 'Das Zentrum wird sofort geöffnet.',
          5: 'Schwarz tauscht.',
          6: 'Der Springer steht zentral.',
          7: 'Die Dame greift e4 an. Sie gewinnt einen Bauern, steht aber früh im Freien.',
          8: 'Deckt e4 mit Entwicklung. Den Bauern gibst du gleich bewusst her.',
          9: 'Schwarz fesselt den Verteidiger von e4.',
          10: 'Du entwickelst und machst die Rochade möglich. Das ist ein Bauernopfer für Zeit.',
          11: 'Schwarz hat einen Bauern mehr, aber Dame und König stehen auf der offenen e-Linie.',
          12: 'Der Springer droht die Gabel auf c7. Schwarz muss den Läufer geben und den König ziehen.',
          13: 'Schwarz tauscht den Läufer, damit er nicht auf b4 hängt.',
          14: 'Du hast jetzt das Läuferpaar und offene Linien.',
          15: 'Deckt c7, verliert aber das Rochaderecht.',
          16: 'Dein König steht sicher, der schwarze steht mitten auf der d-Linie.'
        },
        key: [8, 12],
        plan: 'Für den Bauern hast du das Läuferpaar, Entwicklungsvorsprung und den König d8 als Ziel. Bringe mit Te1, Lf3 oder La3 und Dd2 alle Figuren mit Tempo ins Spiel. Öffne Linien und tausche die Damen nicht.',
        alts: [
          {
            at: 9,
            san: 'Bc5',
            note: 'Schwarz droht ...Dxf2+ und greift d4 an. Le3 deckt beides, danach folgt Dd2 und die lange Rochade.',
            reply: 'Be3'
          }
        ]
      },
      {
        id: 'philidor-d6',
        title: 'Schwarz hält e5 fest: 3...d6',
        eco: 'C41',
        freq: 'häufig',
        why: 'Unter 1200 Elo deckt Schwarz e5 oft mit dem Bauern, statt auf d4 zu tauschen. Du lernst, wie du ihm mit dem Damentausch die Rochade nimmst.',
        moves: 'e4 e5 Nf3 Nc6 d4 d6 dxe5 dxe5 Qxd8+ Kxd8 Bc4 f6 Be3 Bd6 Nc3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Das Zentrum wird sofort geöffnet.',
          5: 'Schwarz deckt e5, statt zu tauschen. Das ist passiv und erlaubt dir den Damentausch.',
          6: 'Du tauschst im Zentrum und öffnest die d-Linie.',
          7: 'Schwarz schlägt mit dem Bauern zurück. Nach ...Sxe5 Sxe5 dxe5 entsteht dieselbe Struktur.',
          8: 'Der Damentausch nimmt Schwarz das Rochaderecht.',
          9: 'Schlägt der Springer zurück, hängt der Bauer e5.',
          10: 'Angriff auf f7. Schwarz muss einen Zug für die Deckung ausgeben.',
          11: 'Der Bauer verlässt das angegriffene Feld und stützt e5, schwächt aber die Diagonale nach g8 und das Feld e6.',
          12: 'Der Läufer kommt heraus und macht die lange Rochade möglich.',
          13: 'Schwarz entwickelt den Läufer und deckt c7.',
          14: 'Der Springer zielt auf b5 und d5.'
        },
        key: [6, 8],
        plan: 'Ohne Damen hast du die bessere Entwicklung, und der schwarze König steht in der Mitte. Rochiere lang, damit der Turm sofort auf der d-Linie steht, und spiele Sb5 oder Sd5 gegen den Läufer d6 und den Bauern c7. Der Zug ...f6 hat das Feld e6 geschwächt: Dort steht dein Läufer c4 später sehr stark.',
        alts: [
          {
            at: 7,
            san: 'Nxe5',
            note: 'Schwarz schlägt mit dem Springer. Nach Sxe5 dxe5 tauschst du die Damen und spielst Lc4 mit demselben Vorteil.',
            reply: 'Nxe5'
          },
          {
            at: 9,
            san: 'Nxd8',
            note: 'Schwarz will die Rochade behalten, lässt aber e5 ungedeckt. Du nimmst den Bauern.',
            reply: 'Nxe5'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Figurengewinn nach 4...Lc5 5.Le3 Sf6',
        moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Nf6 Nxc6 bxc6 Bxc5',
        notes: {
          7: 'Der Läufer greift den Springer d4 an.',
          8: 'Deckt d4 und stellt eine Drohung auf: Der Läufer c5 ist ungedeckt, und hinter dem Springer d4 zielt dein Läufer e3 auf ihn.',
          9: 'Der Fehler: Schwarz entwickelt natürlich, übersieht aber die Drohung. Richtig war ...Df6 oder ...Lb6.',
          10: 'Abzugsangriff: Der Springer greift die Dame d8 an und gibt dem Läufer e3 den Blick auf c5 frei.',
          12: 'Der Läufer ist weg. Du hast eine Figur mehr.'
        },
        winner: 'w',
        lesson: 'Stehen sich zwei Läufer gegenüber und nur dein Springer steht dazwischen, prüfe immer, ob er mit Tempo abziehen kann.'
      }
    ],
    quiz: [
      {
        q: 'Was ist die Grundidee von 3.d4?',
        a: [
          'Das Zentrum sofort öffnen und die Figuren schnell auf freie Linien bringen',
          'Den Bauern e5 gewinnen',
          'Ein geschlossenes Zentrum mit d5 aufbauen'
        ],
        ok: 0,
        why: 'Nach ...exd4 Sxd4 hast du einen zentralen Springer, offene Diagonalen für beide Läufer und Raumvorteil durch e4.'
      },
      {
        q: 'Nach 4...Lc5 spielst du 5.Le3. Welche Drohung steckt dahinter?',
        a: [
          'Dd2 und lange Rochade',
          'Sxc6 nebst Lxc5 mit Figurengewinn',
          'Sf5 mit Angriff auf g7'
        ],
        ok: 1,
        why: 'Der Läufer c5 ist ungedeckt. Schlägt dein Springer auf c6, greift er die Dame an und öffnet dem Läufer e3 die Diagonale nach c5.'
      },
      {
        q: 'Warum tauschst du in der Hauptvariante mit 5.Sxc6, bevor du e5 spielst?',
        a: [
          'Um die Damen zu tauschen',
          'Weil der Springer d4 sonst verloren geht',
          'Damit e5 den Springer f6 mit Tempo vertreibt und Schwarz Doppelbauern hat'
        ],
        ok: 2,
        why: 'Ohne den Tausch könnte Schwarz auf e5 einfach nehmen. Danach steht der Springer f6 ohne gutes Feld da.'
      },
      {
        q: 'Nach 4...Sxd4 5.Dxd4 steht deine Dame früh im Zentrum. Warum ist das hier gut?',
        a: [
          'Weil die Dame sofort Matt droht',
          'Weil Schwarz keinen Springer c6 mehr hat, der sie mit Tempo vertreibt',
          'Weil Schwarz nicht mehr rochieren kann'
        ],
        ok: 1,
        why: 'Die Regel, die Dame nicht früh zu entwickeln, gilt wegen der Tempoverluste. Ohne Angreifer steht sie auf d4 ideal.'
      },
      {
        q: 'In der Hauptvariante stehen beide Damen auf der e-Linie. Wie kommen die Königsläufer ins Spiel?',
        a: [
          'Über g2 und g7, also über das Fianchetto',
          'Gar nicht, sie werden getauscht',
          'Über d3 und d6'
        ],
        ok: 0,
        why: 'Die Damen blockieren e2 und e7. Deshalb spielen beide Seiten g3 und ...g6 und stellen die Läufer auf die langen Diagonalen.'
      },
      {
        q: 'Schwarz spielt 4...Dh4 und nimmt später den Bauern e4. Wie reagierst du?',
        a: [
          'Ich decke e4 um jeden Preis mit f3',
          'Ich biete sofort den Damentausch an',
          'Ich entwickle mich schnell und nutze mit Sb5 die Schwäche c7'
        ],
        ok: 2,
        why: 'Die Dame hat Zeit verloren. Der Springer auf b5 droht die Gabel auf c7, und der schwarze König bleibt in der Mitte.'
      }
    ],
    mistakes: [
      'Nach 4...Lc5 den Springer d4 ungedeckt lassen: ...Df6 greift dann d4 und f2 an.',
      'Die Hauptvariante ohne Sxc6 spielen und e5 zu früh vorstoßen.',
      'Gegen 4...Dh4 den Bauern e4 passiv mit f3 decken und damit die Entwicklung aufhalten.',
      'In offener Stellung die Rochade aufschieben: Die e-Linie wird schnell gefährlich.'
    ],
    middlegame: [
      'Raumvorteil mit Bauer e4 gegen d6: Figuren hinter dem Bauern aufstellen und f4 vorbereiten.',
      'Lange Rochade mit Bauernsturm f4, g4, h4, wenn Schwarz kurz rochiert hat.',
      'In der Hauptvariante: Druck auf die schwachen Bauern c6 und a7, Springer über d2 nach e4.',
      'Der Vorstoß e5 öffnet Linien, wenn der schwarze König noch in der Mitte steht.'
    ],
    endgame: 'In der Hauptvariante sind die schwarzen Bauern a7, c7 und c6 im Endspiel dauerhafte Ziele. Mit dem Bauern e4 gegen d6 hast du oft die bessere Bauernmehrheit am Königsflügel.'
  },
  englisch: {
    intro: 'Die Englische Eröffnung kontrolliert das Zentrum vom Flügel aus: Der Bauer c4 und der Läufer g2 nehmen das Feld d5 ins Visier. Du spielst positionell und flexibel und kannst je nach Gegner in andere Eröffnungen übergehen. Sie passt zu dir, wenn du Strukturen und Pläne lieber magst als erzwungene Varianten.',
    structure: 'Meist stehen deine Bauern auf c4, d3 und g3, der Läufer auf g2. Gegen ...e5 hast du eine Sizilianische Verteidigung mit vertauschten Farben und einem Mehrtempo. Dein Raum liegt am Damenflügel, wo b4-b5 der wichtigste Hebel ist.',
    goals: [
      'c4 kontrolliert d5, ohne einen Zentrumsbauern festzulegen.',
      'Der Läufer g2 drückt über die lange Diagonale auf d5, c6 und b7.',
      'Am Damenflügel gewinnst du mit a3, Tb1 und b4-b5 Raum.',
      'Spielt Schwarz symmetrisch, brichst du mit d4 zuerst im Zentrum durch.',
      'Gegen ...e6 und ...d5 wechselst du mit d4 in die Strukturen des Damengambits.'
    ],
    chapters: [
      {
        id: 'umgekehrter-drache',
        title: 'Hauptvariante: 1...e5 mit ...d5',
        eco: 'A29',
        freq: 'sehr häufig',
        why: 'Die natürlichste Antwort auf 1.c4 ist 1...e5 mit schnellem ...d5. Es entsteht ein Sizilianer mit vertauschten Farben, in dem du am Damenflügel spielst.',
        moves: 'c4 e5 Nc3 Nf6 g3 d5 cxd5 Nxd5 Bg2 Nb6 Nf3 Nc6 O-O Be7 d3 O-O a3 Be6 b4',
        notes: {
          0: 'Der Bauer kontrolliert d5 vom Flügel aus. Deine Zentrumsbauern bleiben zunächst zurück.',
          1: 'Schwarz nimmt sich das Zentrum. Du spielst jetzt Sizilianisch mit vertauschten Farben und einem Zug mehr.',
          2: 'Der Springer kontrolliert d5 und e4.',
          3: 'Schwarz bereitet ...d5 vor.',
          4: 'Bereitet Lg2 vor: Der Läufer kommt auf die lange Diagonale, die Hauptachse der Englischen Eröffnung.',
          5: 'Schwarz öffnet das Zentrum.',
          6: 'Du tauschst einen Flügelbauern gegen einen Zentrumsbauern, und die Diagonale des Läufers g2 wird frei.',
          7: 'Der Springer schlägt zurück und steht zentral.',
          8: 'Der Läufer greift den Springer d5 an; dahinter steht der Bauer b7.',
          9: 'Der Springer weicht aus, bevor Abtausch auf d5 oder Tricks mit Sxe5 Material kosten.',
          10: 'Entwickelt und greift e5 an.',
          11: 'Der Springer deckt den Bauern e5.',
          12: 'Dein König steht sicher.',
          13: 'Schwarz bereitet die Rochade vor.',
          14: 'Öffnet den Läufer c1 und kontrolliert e4. Das Zentrum gehört deinen Figuren, nicht den Bauern.',
          15: 'Der schwarze König steht sicher.',
          16: 'Bereitet b4 vor. Der Vorstoß am Damenflügel ist dein Hauptplan.',
          17: 'Der Läufer schaut auf b3 und c4.',
          18: 'Gewinnt Raum und droht b5: Dann müsste der Springer c6 ziehen und e5 verlöre seine Deckung.'
        },
        key: [0, 4, 16],
        plan: 'Dein Spiel läuft am Damenflügel: Lb2, Tc1 und ein Springer über e4 oder a4 nach c5, dazu b5. Die halboffene c-Linie und der Läufer g2 drücken auf c7 und b7. Schwarz spielt ...f6 oder ...f5 und ...Sd4; tausche den Springer d4 nur, wenn du danach die c-Linie nutzen kannst.',
        alts: [
          {
            at: 9,
            san: 'Be6',
            note: 'Schwarz hält den Springer im Zentrum. Du entwickelst mit Sf3 und rochierst; danach droht d4 mit Öffnung des Zentrums.',
            reply: 'Nf3'
          },
          {
            at: 9,
            san: 'Nxc3',
            note: 'Schwarz tauscht. Du schlägst mit dem b-Bauern: Das stärkt dein Zentrum und öffnet die b-Linie für den Turm.',
            reply: 'bxc3'
          }
        ]
      },
      {
        id: 'geschlossen-g6',
        title: 'Geschlossener Aufbau: ...Sc6, ...g6 und ...f5',
        eco: 'A25',
        freq: 'häufig',
        why: 'Viele Gegner spielen gegen Englisch einen königsindischen Aufbau mit ...e5. Dann greift Schwarz am Königsflügel an und du am Damenflügel.',
        moves: 'c4 e5 Nc3 Nc6 g3 g6 Bg2 Bg7 d3 d6 Rb1 a5 a3 f5 b4 axb4 axb4 Nf6 b5 Ne7',
        notes: {
          0: 'Der Bauer kontrolliert d5.',
          1: 'Schwarz besetzt das Zentrum.',
          2: 'Der Springer verstärkt die Kontrolle über d5.',
          3: 'Der geschlossene Aufbau: Schwarz verzichtet auf ...d5 und deckt e5.',
          4: 'Bereitet Lg2 vor: Der Läufer kommt auf die lange Diagonale.',
          5: 'Auch Schwarz stellt den Läufer auf die lange Diagonale.',
          6: 'Der Läufer zielt über d5 hinweg auf c6 und b7.',
          7: 'Der Läufer g7 drückt auf deinen Damenflügel.',
          8: 'Öffnet den Läufer c1 und kontrolliert e4.',
          9: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          10: 'Der Turm stützt den Vorstoß b4-b5 und verlässt die Diagonale des Läufers g7.',
          11: 'Schwarz bremst b4 für einen Zug.',
          12: 'Bereitet b4 erneut vor.',
          13: 'Schwarz beginnt sein Spiel am Königsflügel.',
          14: 'Der Bauernhebel am Damenflügel rollt.',
          15: 'Schwarz tauscht und öffnet die a-Linie für seinen Turm.',
          16: 'Der Bauer b4 steht bereit für b5.',
          17: 'Schwarz entwickelt den Springer und bereitet die Rochade vor.',
          18: 'Vertreibt den Springer c6 und verlängert die Diagonale des Läufers g2 bis nach b7.',
          19: 'Der Springer geht an den Königsflügel.'
        },
        key: [10, 18],
        plan: 'Du greifst am Damenflügel an, Schwarz am Königsflügel. Entwickle mit e3 und Sge2: So hältst du f4 unter Kontrolle. Danach folgen die Rochade, Lb2 und Db3, und dein Springer springt nach d5. Gegen den Aufbau mit ...Sf6, ...g6 und ...d6 ohne frühes ...e5 spielst du genauso.',
        alts: [
          {
            at: 11,
            san: 'f5',
            note: 'Schwarz greift an, ohne b4 zu bremsen. Dann spielst du den Hebel sofort.',
            reply: 'b4'
          },
          {
            at: 11,
            san: 'Nf6',
            note: 'Schwarz entwickelt ruhig. Du spielst b4 und danach b5 mit Tempo gegen den Springer c6.',
            reply: 'b4'
          }
        ]
      },
      {
        id: 'symmetrisch-c5',
        title: 'Symmetrische Variante: 1...c5',
        eco: 'A38',
        freq: 'häufig',
        why: 'Schwarz kopiert deine Züge. Du musst wissen, wann und wie du die Symmetrie brichst, sonst passiert nichts.',
        moves: 'c4 c5 Nf3 Nf6 Nc3 Nc6 g3 g6 Bg2 Bg7 O-O O-O d4 cxd4 Nxd4',
        notes: {
          0: 'Der Bauer kontrolliert d5.',
          1: 'Schwarz kopiert und kontrolliert d4.',
          2: 'Der Springer bereitet d4 vor.',
          3: 'Schwarz entwickelt sich symmetrisch.',
          4: 'Der Springer kontrolliert d5 und e4.',
          5: 'Schwarz kopiert weiter und kontrolliert d4.',
          6: 'Der Bauer macht dem Läufer das Feld g2 frei.',
          7: 'Auch Schwarz stellt den Läufer auf die lange Diagonale.',
          8: 'Der Läufer steht auf der langen Diagonale.',
          9: 'Der schwarze Läufer drückt auf d4.',
          10: 'Dein König steht sicher.',
          11: 'Schwarz rochiert ebenfalls.',
          12: 'Du brichst die Symmetrie zuerst. Mit dem Anzugsvorteil öffnest du das Zentrum zu deinen Bedingungen.',
          13: 'Schwarz tauscht, sonst gewinnst du mit d5 Raum.',
          14: 'Dein Springer steht zentral, und der Bauer c4 kontrolliert d5: Du hast Raumvorteil.'
        },
        key: [12],
        plan: 'Der Bauer c4 nimmt Schwarz das Feld d5. Nach ...Sxd4 Dxd4 d6 ziehst du die Dame nach d3 oder d2, spielst b3 und Lb2 und stellst die Türme nach c1 und d1. Der Springer c3 springt nach d5. Schwarz steht fest, aber passiv.',
        alts: [
          {
            at: 5,
            san: 'd5',
            note: 'Schwarz öffnet das Zentrum selbst. Nach cxd5 Sxd5 gewinnst du mit e4 oder g3 Zeit gegen den Springer.',
            reply: 'cxd5'
          }
        ]
      },
      {
        id: 'e6-d5-abtausch',
        title: 'Gegen ...e6 und ...d5: Übergang ins Damengambit',
        eco: 'D35',
        freq: 'häufig',
        why: 'Solide Gegner bauen sich mit ...e6 und ...d5 auf. Der gesündeste Weg ist d4 mit Tausch auf d5: Du bekommst eine feste Struktur mit klarem Plan.',
        moves: 'c4 e6 Nc3 d5 d4 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 c6 Qc2 Nbd7 Nf3',
        notes: {
          0: 'Der Bauer kontrolliert d5.',
          1: 'Schwarz bereitet ...d5 vor.',
          2: 'Der Springer erhöht den Druck auf d5.',
          3: 'Schwarz besetzt das Zentrum mit Bauernstütze.',
          4: 'Du gehst in die Strukturen des Damengambits über. Gegen diesen Aufbau ist das der gesündeste Weg.',
          5: 'Schwarz deckt d5 ein zweites Mal.',
          6: 'Die Abtauschvariante: Du legst die Struktur fest und bekommst einen klaren Plan am Damenflügel.',
          7: 'Schwarz schlägt mit dem Bauern zurück und öffnet seinen Läufer c8.',
          8: 'Der Läufer fesselt den Springer f6 und kommt vor e3 heraus.',
          9: 'Schwarz hebt die Fesselung auf.',
          10: 'Stützt d4 und öffnet den Läufer f1.',
          11: 'Der schwarze König steht sicher.',
          12: 'Der Läufer zielt auf h7.',
          13: 'Schwarz stützt d5.',
          14: 'Dame und Läufer zielen gemeinsam auf h7, und die Dame verhindert ...Lf5.',
          15: 'Schwarz entwickelt den Springer und will ...Te8 und ...Sf8 spielen.',
          16: 'Der letzte Springer kommt heraus und kontrolliert e5.'
        },
        key: [4, 6],
        plan: 'Das ist die Karlsbader Struktur. Dein Hauptplan ist der Minoritätsangriff: Nach der Rochade spielst du Tab1, b4 und b5 und tauschst auf c6. Dann bleibt Schwarz ein schwacher Bauer auf c6 oder d5. Schwarz sucht Gegenspiel mit ...Se4 und Angriff am Königsflügel.',
        alts: [
          {
            at: 7,
            san: 'Nxd5',
            note: 'Schwarz schlägt mit dem Springer. Mit e4 vertreibst du ihn und hast das volle Zentrum.',
            reply: 'e4'
          }
        ]
      },
      {
        id: 'koenigsindisch-sf6-g6',
        title: 'Königsindischer Aufbau: ...Sf6, ...g6 und ...d6',
        eco: 'A26',
        freq: 'häufig',
        why: 'Viele Gegner spielen gegen alles ihren königsindischen Aufbau. Gegen Englisch entsteht daraus dieselbe geschlossene Struktur, und dein Plan am Damenflügel bleibt gleich.',
        moves: 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O Nf3 d6 O-O e5 d3 Nc6 Rb1 a5 a3',
        notes: {
          0: 'Der Bauer kontrolliert d5.',
          1: 'Schwarz legt sich noch nicht fest und kontrolliert d5 und e4.',
          2: 'Der Springer verstärkt die Kontrolle über d5.',
          3: 'Der königsindische Aufbau: Der Bauer macht dem Läufer das Feld g7 frei.',
          4: 'Auch dein Läufer soll auf die lange Diagonale: g3 macht ihm das Feld g2 frei.',
          5: 'Der schwarze Läufer zielt auf c3 und b2.',
          6: 'Der Läufer wirkt über e4 und d5 bis nach b7.',
          7: 'Schwarz bringt den König in Sicherheit.',
          8: 'Der Springer entwickelt sich und bereitet die Rochade vor.',
          9: 'Schwarz bereitet ...e5 vor.',
          10: 'Dein König steht sicher.',
          11: 'Schwarz besetzt das Zentrum. Es ist die geschlossene Struktur entstanden.',
          12: 'Öffnet den Läufer c1 und kontrolliert e4.',
          13: 'Der Springer deckt e5 und kontrolliert d4.',
          14: 'Der Turm stützt b4 und verlässt die Diagonale des Läufers g7.',
          15: 'Schwarz bremst b4 für einen Zug.',
          16: 'Bereitet b4 erneut vor.'
        },
        key: [14],
        plan: 'Dein Plan ist b4-b5: Der Bauer vertreibt den Springer c6 und verlängert die Diagonale des Läufers g2. Danach folgen Lb2 oder Lg5, Sd2 und der Sprung Sd5. Schwarz greift mit ...h6, ...Le6 und ...Dd7 oder mit ...Sh5 und ...f5 am Königsflügel an. Dein Läufer g2 ist der wichtigste Verteidiger: Tausche ihn nicht freiwillig.',
        alts: [
          {
            at: 11,
            san: 'c5',
            note: 'Schwarz wählt eine symmetrische Struktur. Mit d4 öffnest du das Zentrum zuerst und bekommst nach ...cxd4 Sxd4 Raumvorteil.',
            reply: 'd4'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Springergabel auf c7 in der Symmetrischen Variante',
        moves: 'c4 c5 Nf3 Nf6 d4 cxd4 Nxd4 e5 Nb5 d5 cxd5 Nxd5 Qxd5 Qxd5 Nc7+ Kd8 Nxd5',
        notes: {
          7: 'Schwarz vertreibt den Springer mit Tempo.',
          8: 'Der Springer zielt auf d6 und c7.',
          9: 'Schwarz opfert einen Bauern für schnelle Entwicklung.',
          11: 'Der Fehler: Schwarz holt den Bauern sofort zurück. Richtig war ...Lc5 mit Entwicklung.',
          12: 'Ein Scheinopfer der Dame.',
          14: 'Die Gabel auf König und Dame.',
          16: 'Du hast eine Figur mehr.'
        },
        winner: 'w',
        lesson: 'Steht dein Springer auf b5, prüfe jede Abwicklung auf d5 auf die Gabel Sc7+.'
      }
    ],
    quiz: [
      {
        q: 'Was ist die Grundidee von 1.c4?',
        a: [
          'Das Feld d5 vom Flügel aus kontrollieren und die Zentrumsbauern flexibel halten',
          'Den Bauern c4 opfern, um schnell zu entwickeln',
          'Den Damenläufer nach b2 entwickeln'
        ],
        ok: 0,
        why: 'Der c-Bauer wirkt auf d5, ohne dass du dich im Zentrum festlegst. Je nach schwarzem Aufbau spielst du später d3 oder d4.'
      },
      {
        q: 'Welche Rolle spielt der Läufer auf g2?',
        a: [
          'Er deckt nur den König',
          'Er drückt über die lange Diagonale auf d5, c6 und b7 und unterstützt den Damenflügelangriff',
          'Er soll schnell gegen einen Springer getauscht werden'
        ],
        ok: 1,
        why: 'Fast alle englischen Pläne laufen über diese Diagonale. Deshalb vertreibst du mit b5 den Springer c6, der sie verstellt.'
      },
      {
        q: 'In der Hauptvariante mit ...e5 und ...d5 hast du auf d5 getauscht. Wo spielst du?',
        a: [
          'Am Königsflügel mit f4 und g4',
          'Im Zentrum mit sofortigem e4',
          'Am Damenflügel mit a3, b4, Tc1 und einem Springer nach c5'
        ],
        ok: 2,
        why: 'Wie Schwarz im Sizilianer hast du die halboffene c-Linie und den Minoritätsangriff am Damenflügel, nur mit einem Zug mehr.'
      },
      {
        q: 'Wozu dient Tb1 im geschlossenen Aufbau?',
        a: [
          'Der Turm stützt b4-b5 und steht nicht mehr auf der Diagonale des Läufers g7',
          'Der Turm deckt den Springer c3',
          'Der Turm will nach b3 und h3'
        ],
        ok: 0,
        why: 'Auf a1 stünde der Turm im Schussfeld des Läufers g7. Auf b1 unterstützt er den wichtigsten Hebel.'
      },
      {
        q: 'Schwarz kopiert in der Symmetrischen Variante alle Züge. Wie nutzt du den Anzugsvorteil?',
        a: [
          'Gar nicht, die Stellung ist remis',
          'Ich spiele zuerst d4 und bekomme nach dem Tausch Raumvorteil',
          'Ich greife sofort mit h4-h5 an'
        ],
        ok: 1,
        why: 'Wer zuerst im Zentrum durchbricht, bekommt den zentralen Springer und mit dem Bauern c4 die Kontrolle über d5.'
      },
      {
        q: 'Was erreichst du in der Karlsbader Struktur mit dem Minoritätsangriff b4-b5?',
        a: [
          'Einen Freibauern auf der b-Linie',
          'Matt auf der Grundreihe',
          'Nach dem Tausch auf c6 bleibt Schwarz ein schwacher Bauer auf c6 oder d5'
        ],
        ok: 2,
        why: 'Zwei Bauern greifen drei an. Nach dem Abtausch bleibt ein rückständiger oder isolierter Bauer zurück, auf den deine Türme drücken.'
      }
    ],
    mistakes: [
      'Planlos Züge machen: Ohne den Hebel b4-b5 oder d4 hat der Aufbau keine Wirkung.',
      'Den Läufer g2 gegen einen Springer tauschen und damit die hellen Felder um den König schwächen.',
      'Im geschlossenen Aufbau den schwarzen Angriff mit ...f5-f4 unterschätzen: e3 und Sge2 halten f4 unter Kontrolle.',
      'Gegen ...e6 und ...d5 auf d4 verzichten und Schwarz das Zentrum kampflos überlassen.'
    ],
    middlegame: [
      'Damenflügelangriff mit a3, Tb1, b4 und b5 gegen den Springer c6 und den Bauern b7.',
      'Springer auf d5: Der Vorposten wird von c4 gestützt und kann kaum vertrieben werden.',
      'Der Durchbruch d4 im richtigen Moment, besonders gegen symmetrische Aufbauten.',
      'Minoritätsangriff in der Karlsbader Struktur mit Druck auf c6.'
    ],
    endgame: 'Der Läufer g2 und die halboffene c-Linie bleiben auch im Endspiel wirksam. Achte darauf, dass dein Bauer d3 nicht rückständig wird, wenn Schwarz die d-Linie besetzt.'
  },
  wiener: {
    intro: 'Die Wiener Partie beginnt mit 2.Sc3 statt 2.Sf3. Der Springer deckt e4, und dein f-Bauer bleibt frei für den Hebel f4. Du bekommst italienische Stellungen mit einer Zusatzidee, und viele Gegner kennen die Feinheiten nicht.',
    structure: 'Typisch sind Bauern auf e4 und d3 mit Läufer c4 und Springer c3: Du kontrollierst d5 fest. Der f-Bauer ist dein Hebel. Nach f4 öffnet sich die f-Linie gegen f7, nach einem Tausch auf c3 stützt der Doppelbauer c3 den Vorstoß d4.',
    goals: [
      'Sc3 deckt e4 und lässt den f-Bauern frei.',
      'Der Läufer c4 zielt auf f7 und hält d5 unter Kontrolle.',
      'Gegen den Gabeltrick ...Sxe4 spielst du Dh5 statt zurückzuschlagen.',
      'Einen Läufer auf c5 tauschst du mit Sa4 ab, bevor du f4 spielst.',
      'Der Königsspringer geht nach e2 und g3, damit f4 möglich bleibt.'
    ],
    chapters: [
      {
        id: 'hauptvariante-lb4',
        title: 'Hauptvariante: 2...Sf6 3.Lc4 Sc6 4.d3 Lb4',
        eco: 'C28',
        freq: 'häufig',
        why: 'Das ist die natürliche Entwicklung beider Seiten. Du lernst, wie du auf die Fesselung ...Lb4 mit der Gegenfesselung Lg5 antwortest.',
        moves: 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Bb4 Bg5 h6 Bxf6 Bxc3+ bxc3 Qxf6 Ne2 d6 O-O',
        notes: {
          0: 'Du besetzt das Zentrum und öffnest Läufer und Dame.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer deckt e4 und lässt den f-Bauern frei. So bleibt f4 als späterer Hebel möglich.',
          3: 'Schwarz greift e4 an, das schon gedeckt ist.',
          4: 'Der Läufer zielt auf f7 und kontrolliert d5.',
          5: 'Schwarz entwickelt den zweiten Springer.',
          6: 'Deckt e4 und c4 und öffnet den Läufer c1. Damit ist der Gabeltrick ...Sxe4 vom Tisch.',
          7: 'Schwarz fesselt den Springer c3 und will ...d5 durchsetzen.',
          8: 'Du fesselst zurück: Der Springer f6 kann ...d5 nicht mehr unterstützen.',
          9: 'Schwarz fragt den Läufer.',
          10: 'Du tauschst, bevor der Läufer zurück muss, und ziehst die schwarze Dame nach f6.',
          11: 'Zwischentausch: Schwarz verdoppelt deine Bauern, gibt dafür aber sein Läuferpaar ab.',
          12: 'Der Doppelbauer stützt d4 und öffnet die b-Linie für den Turm.',
          13: 'Die Dame schlägt zurück und steht aktiv auf f6.',
          14: 'Der Springer geht über e2 nach g3. So bleibt der f-Bauer frei.',
          15: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          16: 'Dein König steht sicher, der Turm steht schon hinter dem f-Bauern.'
        },
        key: [2, 4, 8],
        plan: 'Die Stellung ist ausgeglichen, aber dein Plan ist klar: Sg3 und dann f4 mit offener f-Linie gegen f7, oder d4 mit starkem Zentrum dank des Bauern c3. Der Turm nutzt die b-Linie gegen b7. Der Läufer c4 ist deine beste Figur: Weiche nach b3 aus, wenn ...Sa5 kommt.',
        alts: [
          {
            at: 7,
            san: 'Be7',
            note: 'Schwarz entwickelt bescheiden. Jetzt ist f4 stark: Du öffnest die f-Linie, und Sf3 deckt alles.',
            reply: 'f4'
          }
        ]
      },
      {
        id: 'gabeltrick-sxe4',
        title: 'Der Gabeltrick 3...Sxe4 und 4.Dh5',
        eco: 'C27',
        freq: 'häufig',
        why: 'Viele Gegner kennen den Trick ...Sxe4 mit der Gabel ...d5. Du musst wissen, dass du nicht zurückschlägst, sondern mit Dh5 selbst drohst.',
        moves: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nd6 Qxe5+ Qe7 Qxe7+ Bxe7 Bb3 Nf5 Nf3 c6 d4 d5 O-O O-O Re1',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer deckt e4.',
          3: 'Schwarz greift e4 an.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Der Gabeltrick: Nach Sxe4 d5 bekäme Schwarz die Figur zurück und hätte das Zentrum.',
          6: 'Du schlägst nicht zurück. Die Dame droht Matt auf f7 und greift zugleich e5 an.',
          7: 'Der einzige gute Zug: Der Springer deckt f7 und greift den Läufer c4 an.',
          8: 'Die sichere Lösung: Du holst den Bauern mit Schach zurück.',
          9: 'Schwarz stellt die Dame dazwischen und bietet den Tausch an.',
          10: 'Du tauschst die Damen; dein Läufer c4 ist danach noch angegriffen.',
          11: 'Schwarz schlägt zurück und entwickelt den Läufer.',
          12: 'Der Läufer weicht aus und bleibt auf der Diagonale nach f7.',
          13: 'Der Springer macht den d-Bauern frei.',
          14: 'Der Königsspringer kommt heraus.',
          15: 'Bereitet ...d5 vor und sperrt deinen Läufer b3 aus.',
          16: 'Du besetzt das Zentrum.',
          17: 'Schwarz zieht nach.',
          18: 'Dein König steht sicher.',
          19: 'Auch Schwarz rochiert.',
          20: 'Der Turm besetzt die einzige offene Linie.'
        },
        key: [6, 8],
        plan: 'Es ist ein ruhiges Mittelspiel ohne Damen mit gleichem Material entstanden. Du hast die e-Linie und etwas mehr Entwicklung: Lf4, Se2-g3 oder Se5 sind gute Züge. Mit c3 und Lc2 wird der Läufer b3 wieder aktiv.',
        alts: [
          {
            at: 7,
            san: 'Nf6',
            note: 'Der Springer greift die Dame an, aber f7 deckt nur der König: Dxf7 ist Matt in einem Zug.',
            reply: 'Qxf7#'
          },
          {
            at: 7,
            san: 'Ng5',
            note: 'Der Springer deckt f7, steht aber unsicher. Mit d4 greifst du ihn mit dem Läufer c1 an und gewinnst Zeit.',
            reply: 'd4'
          }
        ]
      },
      {
        id: 'gegen-lc5-sa4',
        title: 'Gegen ...Lc5: Läuferjagd mit Sa4',
        eco: 'C25',
        freq: 'häufig',
        why: 'Stellt Schwarz den Läufer nach c5, ist ein frühes f4 riskant, weil deine Rochade schwierig wird. Du tauschst den Läufer zuerst ab.',
        moves: 'e4 e5 Nc3 Nc6 Bc4 Bc5 d3 d6 Na4 Bb6 Nxb6 axb6 Ne2 Nf6 O-O O-O f4',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer deckt e4 und lässt den f-Bauern frei.',
          3: 'Schwarz entwickelt den Damenspringer zuerst.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz spiegelt den Aufbau; sein Läufer zielt auf f2 und g1.',
          6: 'Deckt e4 und c4 und öffnet den Läufer c1.',
          7: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          8: 'Du jagst den starken Läufer. Solange er auf der Diagonale nach g1 steht, wäre f4 riskant.',
          9: 'Der Läufer weicht aus, wird aber trotzdem getauscht.',
          10: 'Du hast jetzt das Läuferpaar.',
          11: 'Schwarz bekommt als kleinen Ausgleich die halboffene a-Linie.',
          12: 'Der Springer stützt den Vorstoß f4 und hält den f-Bauern frei.',
          13: 'Schwarz entwickelt den Königsspringer.',
          14: 'Dein König steht sicher, der Turm steht hinter dem f-Bauern.',
          15: 'Auch Schwarz rochiert.',
          16: 'Ohne den Läufer c5 ist der Hebel gefahrlos: Die f-Linie öffnet sich gegen f7.'
        },
        key: [8, 16],
        plan: 'Du hast das Läuferpaar und den Hebel f4. Nach ...exf4 schlägst du mit Springer oder Läufer zurück und drückst auf der f-Linie. Lässt Schwarz die Spannung stehen, spielst du f5 und stürmst mit g4. Gegen ...Sa5 weicht der Läufer c4 nach b3 aus.',
        alts: [
          {
            at: 3,
            san: 'Bc5',
            note: 'Schwarz zieht den Läufer zuerst. Mit Sf3 greifst du e5 an; nach ...d6 folgt d4 mit Tempo gegen den Läufer.',
            reply: 'Nf3'
          },
          {
            at: 7,
            san: 'Nf6',
            note: 'Schwarz entwickelt den Springer vor ...d6. Du jagst den Läufer trotzdem mit Sa4.',
            reply: 'Na4'
          }
        ]
      },
      {
        id: 'laeuferjagd-sa5',
        title: 'Schwarz jagt den Läufer: 4...Sa5',
        eco: 'C28',
        freq: 'gelegentlich',
        why: 'Stärkere Gegner tauschen deinen Läufer c4 mit ...Sa5 ab. Das sieht unangenehm aus, gibt dir aber festen Zugriff auf d5.',
        moves: 'e4 e5 Nc3 Nf6 Bc4 Nc6 d3 Na5 Nge2 Nxc4 dxc4 Bc5 O-O d6 Qd3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer deckt e4.',
          3: 'Schwarz greift e4 an.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz entwickelt den zweiten Springer.',
          6: 'Deckt e4 und c4.',
          7: 'Schwarz jagt deinen besten Läufer.',
          8: 'Du lässt den Tausch zu. Der Springer hält f4 frei und deckt c3 gegen eine Fesselung mit ...Lb4.',
          9: 'Schwarz hat das Läuferpaar, aber drei Züge mit diesem Springer verbraucht.',
          10: 'Der Doppelbauer ist kein Nachteil: c4 und e4 kontrollieren d5, und die d-Linie ist offen.',
          11: 'Der Läufer steht aktiv auf der Diagonale nach f2.',
          12: 'Dein König steht sicher.',
          13: 'Schwarz stützt e5.',
          14: 'Die Dame deckt c4 und e4. Als Nächstes folgen Le3 oder Sa4 gegen den Läufer c5.'
        },
        key: [8],
        plan: 'Schwarz hat das Läuferpaar, du hast die Kontrolle über d5 und die halboffene d-Linie. Tausche den Läufer c5 mit Le3 oder Sa4 ab, stelle einen Springer nach d5 und spiele dann f4. Der Bauer d6 bleibt ein Ziel auf der d-Linie.',
        alts: []
      },
      {
        id: 'frueher-laeufer-lc5',
        title: 'Der frühe Läufer: 2...Lc5',
        eco: 'C25',
        freq: 'gelegentlich',
        why: 'Manche Gegner ziehen sofort den Läufer nach c5, um f4 zu erschweren. Dann wechselst du den Plan: Mit Sf3 und d4 nimmst du dir das Zentrum mit Tempo.',
        moves: 'e4 e5 Nc3 Bc5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nb3 Bb4 Bd3 O-O O-O Bxc3 bxc3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer deckt e4 und lässt den f-Bauern frei.',
          3: 'Schwarz stellt den Läufer sofort auf die Diagonale nach f2. Ein frühes f4 wäre jetzt riskant.',
          4: 'Gegen den frühen Läufer wechselst du den Plan: Der Springer greift e5 an und bereitet d4 vor.',
          5: 'Schwarz deckt e5 mit dem Bauern.',
          6: 'Der Vorstoß greift den Bauern e5 und den Läufer c5 zugleich an.',
          7: 'Schwarz muss tauschen.',
          8: 'Der Springer steht zentral, und du hast Raumvorteil mit e4 gegen d6.',
          9: 'Schwarz entwickelt sich und greift e4 an.',
          10: 'Der Springer weicht dem Druck auf d4 aus und greift selbst den Läufer an. So verliert Schwarz ein Tempo.',
          11: 'Der Läufer fesselt den Springer c3 und erneuert den Druck auf e4.',
          12: 'Der Läufer deckt e4 und macht die Rochade frei.',
          13: 'Der schwarze König steht sicher.',
          14: 'Auch dein König geht in Sicherheit; damit ist die Fesselung aufgehoben.',
          15: 'Schwarz gibt das Läuferpaar, um deine Bauern zu verdoppeln.',
          16: 'Du hast das Läuferpaar, und der Bauer c3 kontrolliert d4.'
        },
        key: [4, 6, 10],
        plan: 'Mit dem Läuferpaar willst du die Stellung öffnen: f4 mit e5 oder Lg5 mit Fesselung des Springers f6 sind die Ideen. Der Springer b3 kommt über d4 zurück ins Zentrum. Halte deine Figuren aktiv, dann wiegen die Läufer den Doppelbauern auf.',
        alts: [
          {
            at: 5,
            san: 'Nc6',
            note: 'Schwarz deckt e5 mit dem Springer. Jetzt geht der Gabeltrick: Nach Sxe5 Sxe5 d4 holst du die Figur zurück und hast das Zentrum.',
            reply: 'Nxe5'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Matt auf f7 nach dem Gabeltrick',
        moves: 'e4 e5 Nc3 Nf6 Bc4 Nxe4 Qh5 Nf6 Qxf7#',
        notes: {
          5: 'Der Gabeltrick: Schwarz rechnet mit Sxe4 d5.',
          6: 'Die Dame droht Matt auf f7 und greift e5 an.',
          7: 'Der Fehler: Der Springer greift die Dame an, lässt aber f7 ungedeckt. Nur ...Sd6 deckt alles.',
          8: 'Matt. Der Läufer c4 deckt die Dame.'
        },
        winner: 'w',
        lesson: 'Dame auf h5 und Läufer auf c4 zielen gemeinsam auf f7: Jeder schwarze Zug muss zuerst diesen Punkt decken.'
      }
    ],
    quiz: [
      {
        q: 'Was ist der Vorteil von 2.Sc3 gegenüber 2.Sf3?',
        a: [
          'Der f-Bauer bleibt frei, sodass f4 später möglich ist',
          'Der Springer greift e5 an',
          'Weiß kann schneller kurz rochieren'
        ],
        ok: 0,
        why: 'Der Springer deckt e4 und verstellt den f-Bauern nicht. Der Hebel f4 öffnet später die f-Linie gegen f7.'
      },
      {
        q: 'Nach 3.Lc4 Sxe4 schlägst du nicht mit dem Springer zurück. Warum?',
        a: [
          'Weil der Springer c3 gefesselt ist',
          'Weil ...d5 Läufer und Springer gabelt und Schwarz mit gutem Zentrum ausgleicht',
          'Weil danach e5 mit Schach fällt'
        ],
        ok: 1,
        why: 'Der Gabeltrick gibt Schwarz die Figur zurück. Mit Dh5 stellst du selbst zwei Drohungen auf.'
      },
      {
        q: 'Was droht 4.Dh5 im Gabeltrick?',
        a: [
          'Nur den Bauern h7',
          'Den Springer e4 zu fangen',
          'Matt auf f7 und den Bauern e5'
        ],
        ok: 2,
        why: 'Dame und Läufer zielen auf f7. Nur ...Sd6 deckt f7 und greift gleichzeitig den Läufer an.'
      },
      {
        q: 'Schwarz hat einen Läufer auf c5. Warum spielst du erst Sa4 und dann f4?',
        a: [
          'Weil der Läufer c5 nach f4 deine Rochade verhindert und über g1 Drohungen schafft',
          'Weil der Springer auf a4 besser steht als auf c3',
          'Weil f4 sonst nicht legal ist'
        ],
        ok: 0,
        why: 'Nach f4 ist die Diagonale g1-a7 offen. Erst wenn der Läufer getauscht ist, wird der Hebel gefahrlos.'
      },
      {
        q: 'Nach ...Lxc3+ bxc3 hast du einen Doppelbauern. Was gibt er dir?',
        a: [
          'Nichts, er ist nur eine Schwäche',
          'Der Bauer c3 stützt d4, und die b-Linie ist für den Turm offen',
          'Einen Freibauern auf der c-Linie'
        ],
        ok: 1,
        why: 'Doppelbauern kontrollieren wichtige Zentrumsfelder. Dafür musst du aktiv spielen, bevor ein Endspiel entsteht.'
      },
      {
        q: 'Wohin entwickelst du in der Wiener Partie oft den Königsspringer?',
        a: [
          'Nach f3, wie immer',
          'Nach h3 und f2',
          'Nach e2 und weiter nach g3, damit der f-Bauer frei bleibt'
        ],
        ok: 2,
        why: 'Auf f3 würde der Springer den Hebel f4 verstellen. Von g3 aus unterstützt er den Angriff am Königsflügel.'
      }
    ],
    mistakes: [
      'Nach 3...Sxe4 mit dem Springer zurückschlagen: Die Gabel ...d5 gleicht sofort aus.',
      'f4 spielen, während ein schwarzer Läufer auf c5 steht: Dann kannst du lange nicht rochieren.',
      'Den Königsspringer gedankenlos nach f3 stellen und sich den Hebel f4 verbauen.',
      'Den Läufer c4 bei ...Sa5 kampflos hergeben, ohne dafür d5 unter Kontrolle zu bringen.'
    ],
    middlegame: [
      'Hebel f4 mit offener f-Linie und Druck auf f7.',
      'Springermanöver Se2-g3-f5 gegen den schwarzen Königsflügel.',
      'Springer auf d5, gestützt von e4 und oft von c4.',
      'Nach dem Tausch auf c3: Zentrum mit d4 und Turm auf der b-Linie.'
    ],
    endgame: 'Doppelbauern auf der c-Linie sind im Endspiel empfindlich. Suche deshalb im Mittelspiel die Initiative über die f-Linie oder das Zentrum, bevor zu viele Figuren getauscht sind.'
  },
  vierspringer: {
    intro: 'Im Vierspringerspiel entwickeln beide Seiten zuerst alle Springer. Die Eröffnung ist gesund, leicht zu lernen und hat trotzdem Gift: Wer nur nachmacht, verliert schnell. Sie passt zu dir, wenn du sicher aus der Eröffnung kommen willst.',
    structure: 'Das Zentrum bleibt lange symmetrisch mit Bauern auf e4/d3 gegen e5/d6. Nach dem Tausch auf c3 bekommst du einen Doppelbauern, der d4 stützt, und das Läuferpaar. Schwarz hat dann die gesündere Struktur, du das Zentrum.',
    goals: [
      'Erst beide Springer, dann der Läufer nach b5 mit Druck auf c6.',
      'Früh rochieren, danach d3 und Lg5 mit Fesselung des Springers f6.',
      'Der Sprung Sd5 ist die Hauptdrohung gegen einen gefesselten Springer f6.',
      'Nach ...Lxc3 bxc3 spielst du d4 und behältst das Läuferpaar.',
      'Gegen einen Läufer auf c5 hilft der Gabeltrick Sxe5 mit d4.'
    ],
    chapters: [
      {
        id: 'symmetrisch-lb4',
        title: 'Hauptvariante: Spanisches Vierspringerspiel mit 4...Lb4',
        eco: 'C49',
        freq: 'sehr häufig',
        why: 'Die symmetrische Antwort 4...Lb4 ist die Hauptvariante. Du lernst, wann die Symmetrie für Schwarz gefährlich wird und wie du das Läuferpaar nutzt.',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7 Re1 Nd8 d4 Ne6 Bc1',
        notes: {
          0: 'Zentrum besetzen, Läufer und Dame öffnen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der zweite Springer deckt e4. Alles ist gedeckt, nichts wird riskiert.',
          5: 'Schwarz entwickelt ebenfalls und greift e4 an.',
          6: 'Die spanische Idee: Druck auf den Springer c6, den Verteidiger von e5.',
          7: 'Schwarz spiegelt: Auch er greift den Verteidiger des e-Bauern an.',
          8: 'Dein König geht in Sicherheit, bevor im Zentrum etwas passiert.',
          9: 'Schwarz rochiert ebenfalls.',
          10: 'Deckt e4 fest und öffnet den Läufer c1.',
          11: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          12: 'Die Fesselung droht Sd5 mit Zerstörung des schwarzen Königsflügels.',
          13: 'Schwarz beseitigt den Springer, bevor er nach d5 springt. Weiteres Nachmachen mit ...Lg4 verliert.',
          14: 'Der Doppelbauer stützt d4, und du hast das Läuferpaar.',
          15: 'Die Dame hebt die Fesselung auf und bereitet das Manöver ...Sd8-e6 vor.',
          16: 'Der Turm deckt e4 und macht f1 für den Läufer frei.',
          17: 'Der Springer will über e6 deinen Läufer g5 vertreiben.',
          18: 'Du nimmst dir das Zentrum, gestützt vom Bauern c3.',
          19: 'Der Springer greift den Läufer g5 an.',
          20: 'Der Läufer geht zurück und bleibt erhalten. Später wirkt er von a3 oder b2.'
        },
        key: [4, 6, 12, 18],
        plan: 'Du hast das Läuferpaar und das Zentrum, Schwarz die bessere Bauernstruktur. Spiele Lf1 und g3 oder a4 und La3 mit Druck auf d6. Halte die Spannung d4 gegen e5. Tausche nicht selbst auf e5, sonst bleiben deine c-Bauern als Schwächen zurück.',
        alts: [
          {
            at: 7,
            san: 'a6',
            note: 'Ein Reflex aus dem Spanier. Nach Lxc6 dxc6 Sxe5 holt Schwarz den Bauern mit ...Sxe4 und ...Dd4 zwar zurück, aber du bist nach 0-0 und Te1 klar besser entwickelt.',
            reply: 'Bxc6'
          },
          {
            at: 13,
            san: 'Bg4',
            note: 'Schwarz macht weiter alles nach. Mit Sd5 greifst du f6 ein zweites Mal an und bist immer einen Zug schneller.',
            reply: 'Nd5'
          }
        ]
      },
      {
        id: 'rubinstein-sd4',
        title: 'Rubinstein-Variante: 4...Sd4',
        eco: 'C48',
        freq: 'häufig',
        why: 'Mit 4...Sd4 bietet Schwarz den Bauern e5 an und hofft auf Verwicklungen. Du lernst die einfachste und sicherste Antwort.',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5 O-O O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der zweite Springer deckt e4.',
          5: 'Schwarz greift e4 an.',
          6: 'Druck auf den Springer c6.',
          7: 'Schwarz zieht den Springer zum zweiten Mal, greift deinen Läufer an und bietet e5 an.',
          8: 'Die einfachste Lösung. Sxe5 ist möglich, führt aber nach ...De7 in scharfe Verwicklungen.',
          9: 'Der Bauer greift deinen Springer c3 an.',
          10: 'Zwischenzug: Statt den Springer zu ziehen, greifst du selbst den Springer f6 an.',
          11: 'Schwarz nimmt den Springer.',
          12: 'Du nimmst auch. Jetzt hängen Bauern auf beiden Seiten.',
          13: 'Der sichere Zug. Das Schach ...cxd2+ würde nur deinen Läufer entwickeln.',
          14: 'Öffnet Dame und Läufer c1. Die Stellung ist symmetrisch.',
          15: 'Der Läufer zielt auf f2.',
          16: 'Dein König steht sicher.',
          17: 'Auch Schwarz rochiert. Material und Struktur sind gleich.'
        },
        key: [8, 10],
        plan: 'Die Stellung ist ausgeglichen und einfach zu spielen. Du bist einen Tick schneller: Ld3 und Dh5 schaffen Drohungen gegen h7, und der Turm besetzt die offene e-Linie. Wer mit 4...Sd4 auf Fallen hofft, bekommt so nichts.',
        alts: [
          {
            at: 13,
            san: 'cxd2+',
            note: 'Das Schach entwickelt deinen Läufer. Nach Lxd2 Dxf6 rochierst du und greifst auf der offenen e-Linie den König an.',
            reply: 'Bxd2'
          }
        ]
      },
      {
        id: 'gabeltrick-lc5',
        title: 'Gegen 4...Lc5: der Gabeltrick Sxe5',
        eco: 'C48',
        freq: 'häufig',
        why: 'Der Läufer auf c5 sieht aktiv aus, erlaubt aber einen bekannten Trick. Damit übernimmst du das Zentrum.',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bc5 O-O O-O Nxe5 Nxe5 d4 Bd6 f4 Nc6 e5 Be7 d5 Nb4 exf6 Bxf6',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der zweite Springer deckt e4.',
          5: 'Schwarz greift e4 an.',
          6: 'Druck auf den Springer c6.',
          7: 'Der Läufer steht aktiv, aber genau auf dem Feld, das den Gabeltrick erlaubt.',
          8: 'Erst den König sichern.',
          9: 'Schwarz rochiert ebenfalls.',
          10: 'Der Gabeltrick: Du gibst den Springer kurz her und holst die Figur mit d4 zurück.',
          11: 'Schwarz nimmt den Springer.',
          12: 'Die Gabel auf Läufer c5 und Springer e5.',
          13: 'Schwarz deckt den Springer und will nach dxe5 mit dem Läufer zurückschlagen.',
          14: 'Stärker als sofort dxe5: Der Springer ist angegriffen, und deine Bauern rollen.',
          15: 'Der Springer zieht zurück.',
          16: 'Wieder eine Gabel, jetzt auf Läufer d6 und Springer f6.',
          17: 'Der Läufer weicht aus und deckt f6.',
          18: 'Du vertreibst erst den Springer c6, bevor du auf f6 nimmst.',
          19: 'Der Springer greift d5 und c2 an.',
          20: 'Du holst die Figur zurück.',
          21: 'Material ist gleich, aber du hast mehr Raum.'
        },
        key: [10, 14],
        plan: 'Du hast Raumvorteil durch die Bauern d5 und f4. Mit a3 vertreibst du den Springer b4 an den Rand; decke vorher d5 mit Lc4 oder Df3. Danach bringt Se4 den Abtausch des starken Läufers f6. Dein Läufer c1 kommt über e3 ins Spiel.',
        alts: [
          {
            at: 9,
            san: 'd6',
            note: 'Schwarz deckt e5 zuerst. Jetzt spielst du d4 mit Tempo gegen den Läufer c5.',
            reply: 'd4'
          },
          {
            at: 13,
            san: 'Bxd4',
            note: 'Schwarz gibt den Läufer zurück. Nach Dxd4 hast du das Läuferpaar und das Zentrum.',
            reply: 'Qxd4'
          }
        ]
      },
      {
        id: 'passiv-d6',
        title: 'Die passive Antwort 4...d6',
        eco: 'C62',
        freq: 'gelegentlich',
        why: 'Vorsichtige Gegner decken e5 mit dem Bauern. Damit fesseln sie ihren eigenen Springer, und du öffnest sofort das Zentrum.',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 d6 d4 exd4 Nxd4 Bd7 O-O Be7 Re1 O-O',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der zweite Springer deckt e4.',
          5: 'Schwarz greift e4 an.',
          6: 'Druck auf den Springer c6.',
          7: 'Schwarz deckt e5 mit dem Bauern und fesselt dabei seinen eigenen Springer c6.',
          8: 'Sofort ins Zentrum: Der gefesselte Springer deckt e5 nicht mehr, und d5 droht ihn zu gewinnen.',
          9: 'Schwarz muss das Zentrum aufgeben.',
          10: 'Jetzt ist der Springer c6 zweimal angegriffen.',
          11: 'Schwarz hebt die Fesselung auf und deckt c6.',
          12: 'Dein König steht sicher.',
          13: 'Schwarz bereitet die Rochade vor.',
          14: 'Der Turm deckt e4 und steht dem Läufer e7 gegenüber.',
          15: 'Schwarz hat seine Entwicklung beendet, steht aber eng.'
        },
        key: [8],
        plan: 'Du hast Raumvorteil durch den Bauern e4 gegen d6. Ziehe den Läufer nach f1 zurück, spiele b3 und Lb2 und stelle Dame und Turm auf die d-Linie. Danach bringen f4 und Sd5 Druck. Tausche nicht ohne Not, denn Schwarz hat wenig Platz.',
        alts: [
          {
            at: 9,
            san: 'Bd7',
            note: 'Schwarz hält e5 zunächst fest. Mit Lxc6 Lxc6 und Dd3 erhöhst du den Druck auf e5, bis Schwarz doch auf d4 tauschen muss.',
            reply: 'Bxc6'
          }
        ]
      },
      {
        id: 'reflex-a6',
        title: 'Der Spanisch-Reflex 4...a6',
        eco: 'C48',
        freq: 'häufig',
        why: 'Wer den Spanier kennt, spielt auch hier automatisch ...a6. Im Vierspringerspiel ist das ungenau, weil dein Springer c3 den Bauern e4 schon deckt.',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 a6 Bxc6 dxc6 Nxe5 Nxe4 Nxe4 Qd4 O-O Qxe5 Re1 Be6 d4 Qf5 Bg5',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der zweite Springer deckt e4.',
          5: 'Schwarz greift e4 an.',
          6: 'Druck auf den Springer c6.',
          7: 'Ein Reflex aus dem Spanier. Hier steht aber schon dein Springer auf c3 und deckt e4.',
          8: 'Du tauschst den Verteidiger von e5 ab.',
          9: 'Schwarz schlägt zurück und öffnet Dame und Läufer.',
          10: 'Im Spanier scheitert das an ...Dd4. Hier ist e4 gedeckt, also kannst du nehmen.',
          11: 'Der einzige Weg, den Bauern zurückzubekommen: Schwarz gibt kurz den Springer.',
          12: 'Du nimmst den Springer.',
          13: 'Doppelangriff auf beide Springer.',
          14: 'Du gibst einen Springer zurück und gewinnst dafür Zeit.',
          15: 'Material ist wieder gleich, aber der schwarze König steht noch auf e8.',
          16: 'Der Turm stellt sich König und Dame gegenüber. Es droht ein Abzug des Springers e4.',
          17: 'Schwarz verstellt die e-Linie.',
          18: 'Mit Tempo gegen die Dame besetzt du das Zentrum.',
          19: 'Die Dame weicht aus und greift den Springer e4 an.',
          20: 'Der Läufer nimmt dem schwarzen Turm das Feld d8 und verhindert so die lange Rochade.'
        },
        key: [8, 10, 14],
        plan: 'Material ist gleich, aber du bist fertig entwickelt und der schwarze König steht in der Mitte. Stelle die Dame nach d2 oder e2 und den zweiten Turm nach d1, dann suchst du den Durchbruch d5 oder einen Springerzug mit Abzug auf der e-Linie. Schwarz hat das Läuferpaar: Halte die Initiative und lasse ihn nicht in Ruhe rochieren.',
        alts: [
          {
            at: 9,
            san: 'bxc6',
            note: 'Schwarz schlägt zum Zentrum hin. Jetzt gewinnt Sxe5 einfach einen Bauern, weil ...Dd4 nicht mehr möglich ist.',
            reply: 'Nxe5'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Die Symmetrie-Falle: Wer nachmacht, wird matt',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bg4 Nd5 Nd4 Nxb4 Nxb5 Nd5 Nd4 Qd2 Qd7 Bxf6 Bxf3 Ne7+ Kh8 Bxg7+ Kxg7 Qg5+ Kh8 Qf6#',
        notes: {
          13: 'Schwarz macht einfach alles nach. Das geht nicht lange gut, weil du immer zuerst drohst.',
          14: 'Der Springer greift f6 ein zweites Mal an.',
          21: 'Der entscheidende Fehler: Schwarz kopiert weiter, statt sich zu verteidigen.',
          22: 'Du schlägst zuerst und reißt den Königsflügel auf.',
          24: 'Das Schach kommt einen Zug vor dem schwarzen Gegenstück.',
          26: 'Das Läuferopfer zieht den König heraus.',
          30: 'Matt: Die Dame gibt Schach auf der Diagonale, und der Springer e7 nimmt dem König das Feld g8.'
        },
        winner: 'w',
        lesson: 'In symmetrischen Stellungen gewinnt, wer die erste echte Drohung aufstellt: Nachmachen ist keine Verteidigung.'
      },
      {
        title: 'Rubinstein-Variante: das voreilige Schach auf d2',
        moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 cxd2+ Bxd2 Qxf6 O-O Be7 Bc3 Qg5 Re1',
        notes: {
          13: 'Der Fehler: Das Schach entwickelt deinen Läufer und öffnet die d-Linie.',
          16: 'Dein König steht sicher, der schwarze steht auf der offenen e-Linie.',
          18: 'Der Läufer greift die Dame an und zielt auf g7.',
          20: 'Der Turm fesselt den Läufer e7. Rochiert Schwarz, verliert er ihn.'
        },
        winner: 'w',
        lesson: 'Ein Schach, das dem Gegner einen Entwicklungszug schenkt, ist oft ein Fehler.'
      }
    ],
    quiz: [
      {
        q: 'Warum ist es für Schwarz gefährlich, im Vierspringerspiel einfach alle Züge nachzumachen?',
        a: [
          'Weil Weiß immer einen Zug früher droht und der Nachahmer irgendwann parieren müsste',
          'Weil Symmetrie laut Regel verboten ist',
          'Weil Schwarz dadurch Bauern verliert'
        ],
        ok: 0,
        why: 'Nach Lg5 und Sd5 kommt jede weiße Drohung zuerst. Kopiert Schwarz weiter, wird er wie in der Symmetrie-Falle matt.'
      },
      {
        q: 'Welche Drohung steckt hinter 7.Lg5 in der Hauptvariante?',
        a: [
          'Lxf6 mit Bauerngewinn auf e5',
          'Sd5 mit zweitem Angriff auf den gefesselten Springer f6',
          'h4-h5 mit Bauernsturm'
        ],
        ok: 1,
        why: 'Schlägt danach etwas auf f6, muss Schwarz mit dem g-Bauern nehmen und sein Königsflügel ist zerstört.'
      },
      {
        q: 'Nach ...Lxc3 bxc3 hast du einen Doppelbauern. Wie spielst du weiter?',
        a: [
          'Ich tausche schnell alle Figuren',
          'Ich greife mit a4-a5 an',
          'Ich spiele d4 und nutze Zentrum und Läuferpaar'
        ],
        ok: 2,
        why: 'Der Bauer c3 stützt d4. Mit dem Läuferpaar willst du eine offene, figurenreiche Stellung, kein Endspiel.'
      },
      {
        q: 'Schwarz spielt 4...Lc5. Welche Idee nutzt du nach der Rochade?',
        a: [
          'Den Gabeltrick Sxe5 nebst d4',
          'Die Fesselung Lg5 mit Sd5',
          'Den Läufertausch Lxc6'
        ],
        ok: 0,
        why: 'Nach Sxe5 Sxe5 d4 greift der Bauer Läufer und Springer an. Du holst die Figur zurück und hast das Zentrum.'
      },
      {
        q: 'Wie antwortest du am einfachsten auf 4...Sd4?',
        a: [
          'Mit Sxe5, um den Bauern zu gewinnen',
          'Mit Sxd4 exd4 und dem Zwischenzug e5',
          'Mit La4 und langer Theorie'
        ],
        ok: 1,
        why: 'Der Abtausch führt zu einer gleichen, einfachen Stellung ohne Risiko. Sxe5 erlaubt ...De7 mit Verwicklungen.'
      },
      {
        q: 'Warum ist nach 4...d6 der Vorstoß 5.d4 so stark?',
        a: [
          'Weil der Bauer d4 gedeckt ist',
          'Weil Schwarz nicht mehr rochieren kann',
          'Weil der Springer c6 gefesselt ist und e5 nicht mehr deckt'
        ],
        ok: 2,
        why: 'Der Läufer b5 fesselt den Springer gegen den König. Schwarz muss auf d4 tauschen und dir das Zentrum überlassen.'
      }
    ],
    mistakes: [
      'Gedankenlos symmetrisch weiterspielen, statt mit Lg5 und Sd5 die erste Drohung aufzustellen.',
      'Nach ...Lxc3 bxc3 selbst auf e5 tauschen: Dann bleiben die c-Bauern schwach und das Zentrum ist weg.',
      'Auf 4...Sd4 den Bauern e5 nehmen, ohne die Folgen von ...De7 zu kennen.',
      'Den Gabeltrick Sxe5 gegen einen Läufer auf c5 übersehen.'
    ],
    middlegame: [
      'Fesselung Lg5 und Springersprung nach d5 gegen den Springer f6.',
      'Zentrum mit d4, gestützt vom Bauern c3, und Läuferpaar in offener Stellung.',
      'Läufermanöver Lc1-a3 mit Druck auf d6, dazu der Turm auf der b-Linie.',
      'Raumvorteil mit e4 gegen d6: Figuren umgruppieren und f4 vorbereiten.'
    ],
    endgame: 'Mit Doppelbauern auf der c-Linie ist das reine Bauernendspiel oft schlechter für dich. Behalte deshalb das Läuferpaar und tausche nur, wenn dein Zentrum dadurch stärker wird.'
  },
  legal: {
    intro: 'Das Seekadettenmatt ist eine der ältesten Fallen im Schach. Du opferst scheinbar die Dame, weil die Fesselung deines Springers f3 nur gegen die Dame wirkt und nicht gegen den König. Nimmt Schwarz die Dame, setzen drei Leichtfiguren matt.',
    structure: 'Es entsteht aus offenen Königsbauernspielen mit schwarzem Bauern auf d6 und Läufer auf g4. Der Punkt f7 ist nur vom König gedeckt, und der Läufer g4 steht oft ungedeckt. Beides zusammen macht das Opfer möglich.',
    goals: [
      'Erkenne die scheinbare Fesselung: Steht hinter dem Springer die Dame, darf er ziehen.',
      'Das Mattbild lautet Läufer f7, Springer e5 und Springer d5.',
      'Prüfe vor Sxe5 immer, ob Schwarz den Springer einfach schlagen kann und dabei den Läufer g4 deckt.',
      'Auch bei bester Verteidigung soll das Opfer mindestens einen Bauern gewinnen.'
    ],
    chapters: [
      {
        id: 'seekadettenmatt',
        title: 'Das Matt: Schwarz spielt sorglos 4...g6 und nimmt die Dame',
        eco: 'C41',
        freq: 'gelegentlich',
        why: 'Dieses Kapitel zeigt die Falle mit den häufigen Fehlern 4...g6 und 5...Lxd1. Du musst das Mattbild sicher erkennen, weil es in vielen Eröffnungen wiederkehrt.',
        moves: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',
        notes: {
          0: 'Zentrum besetzen, Läufer und Dame öffnen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Schwarz deckt e5 mit dem Bauern und sperrt damit seinen Läufer f8 ein.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz fesselt den Springer f3 gegen die Dame. Diese Fesselung ist nur relativ: Der Springer darf ziehen.',
          6: 'Du entwickelst weiter und stellst die Falle: Dieser Springer wird gleich auf d5 gebraucht. Objektiv ist h3 mit Befragung des Läufers noch etwas genauer.',
          7: 'Ein sorgloser Zug, der nichts deckt. Jetzt funktioniert die Kombination.',
          8: 'Das Scheinopfer: Der Springer verlässt die Fesselung und bietet die Dame an.',
          9: 'Der Fehler: Schwarz nimmt die Dame. Richtig war ...dxe5.',
          10: 'Schach mit dem Läufer. Der König hat nur das Feld e7.',
          11: 'Erzwungen, denn d7 ist vom Springer e5 gedeckt.',
          12: 'Matt: Der Springer d5 gibt Schach, Läufer f7 und Springer e5 nehmen dem König alle Fluchtfelder.'
        },
        key: [8, 10, 12],
        plan: 'Merke dir das Mattbild mit Läufer f7 und den Springern e5 und d5. Das Opfer funktioniert nur, wenn du nach der besten Verteidigung ...dxe5 den Läufer g4 mit der Dame schlagen kannst. Rechne deshalb immer zuerst die Antwort durch, bei der Schwarz die Dame nicht nimmt.',
        alts: [
          {
            at: 7,
            san: 'Nc6',
            note: 'Die bessere Entwicklung. Jetzt deckt der Springer c6 das Feld e5, und sofortiges Sxe5 würde eine Figur kosten. Befrage erst den Läufer mit h3.',
            reply: 'h3'
          }
        ]
      },
      {
        id: 'beste-verteidigung',
        title: 'Schwarz verteidigt sich richtig: 5...dxe5',
        eco: 'C41',
        freq: 'gelegentlich',
        why: 'Ein aufmerksamer Gegner nimmt den Springer statt der Dame. Du musst wissen, dass du auch dann nach dem Fehler 4...g6 einen Bauern gewinnst.',
        moves: 'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 dxe5 Qxg4',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Schwarz deckt e5 mit dem Bauern.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Die scheinbare Fesselung des Springers f3.',
          6: 'Du entwickelst den zweiten Springer und stellst die Falle. Objektiv ist h3 noch etwas genauer.',
          7: 'Der sorglose Zug, der das Opfer erlaubt.',
          8: 'Der Springer schlägt e5 und öffnet der Dame den Weg nach g4.',
          9: 'Die beste Antwort: Schwarz nimmt den Springer und lässt die Dame stehen.',
          10: 'Die Dame schlägt den Läufer, der seine Deckung verloren hat. Du hast einen gesunden Bauern mehr.'
        },
        key: [8, 10],
        plan: 'Du hast einen Mehrbauern und die bessere Entwicklung. Rochiere, spiele d3 und Le3 und stelle einen Turm auf die d-Linie. Nebenbei droht Df3 mit Angriff auf f7. Tausche ruhig Figuren, denn im Endspiel entscheidet der Mehrbauer.',
        alts: []
      },
      {
        id: 'mit-sc6-erst-h3',
        title: 'Mit ...Sc6 auf dem Brett: erst h3, dann Sxe5',
        eco: 'C50',
        freq: 'häufig',
        why: 'In der Praxis steht meist schon ein Springer auf c6. Dann ist das sofortige Opfer falsch. Nach dem häufigen Fehler ...Lh5 funktioniert es aber wieder.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 h3 Bh5 Nxe5 Nxe5 Qxh5 Nxc4 Qb5+ c6 Qxc4',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz stützt e5 und öffnet den Läufer c8.',
          6: 'Du entwickelst den zweiten Springer.',
          7: 'Wieder die Fesselung. Hier deckt aber der Springer c6 das Feld e5.',
          8: 'Erst den Läufer befragen. Sofortiges Sxe5 wäre falsch: Nach ...Sxe5 deckt der Springer den Läufer g4 und greift c4 an.',
          9: 'Der Läufer hält die Fesselung, steht auf h5 aber ungedeckt. Sicherer war der Tausch auf f3.',
          10: 'Jetzt geht es, denn der Läufer h5 hängt.',
          11: 'Nimmt Schwarz stattdessen die Dame, folgt wieder Lxf7+ Ke7 Sd5 matt.',
          12: 'Du holst die Figur zurück. Dein Läufer c4 ist jetzt angegriffen.',
          13: 'Schwarz schlägt den Läufer.',
          14: 'Das Schach gabelt König und Springer c4.',
          15: 'Schwarz pariert das Schach.',
          16: 'Die Abrechnung: Du hast einen Bauern gewonnen.'
        },
        key: [8, 10, 14],
        plan: 'Mit dem Mehrbauern entwickelst du dich ruhig: d3, Le3 und Rochade. Deine Dame steht auf c4 aktiv und zielt auf f7. Merke dir die Reihenfolge: Mit Springer auf c6 immer erst h3 spielen und schauen, wohin der Läufer geht.',
        alts: [
          {
            at: 9,
            san: 'Bxf3',
            note: 'Die richtige Antwort: Schwarz tauscht. Nach Dxf3 droht Matt auf f7, und du hast das Läuferpaar.',
            reply: 'Qxf3'
          }
        ]
      }
    ],
    traps: [
      {
        title: 'Das verfrühte Opfer: Sxe5 ohne h3',
        moves: 'e4 e5 Nf3 Nc6 Bc4 d6 Nc3 Bg4 Nxe5 Nxe5',
        notes: {
          7: 'Die Fesselung. Diesmal steht ein schwarzer Springer auf c6 und deckt e5.',
          8: 'Der Fehler: Das Opfer ohne Vorbereitung. Richtig ist zuerst h3.',
          9: 'Der Springer schlägt zurück, deckt den Läufer g4 und greift den Läufer c4 an. Schwarz behält eine Figur mehr.'
        },
        winner: 'b',
        lesson: 'Vor dem Damenopfer immer prüfen, ob Schwarz den Springer e5 einfach schlagen kann und dabei g4 deckt.'
      }
    ],
    quiz: [
      {
        q: 'Warum darf der Springer f3 trotz ...Lg4 ziehen?',
        a: [
          'Weil hinter ihm die Dame steht und nicht der König: Die Fesselung ist nur relativ',
          'Weil der Läufer g4 gefesselt ist',
          'Weil Weiß danach sofort rochieren kann'
        ],
        ok: 0,
        why: 'Nur eine Fesselung gegen den König verbietet den Zug. Hier darf der Springer ziehen, wenn die Folgen stimmen.'
      },
      {
        q: 'Wann ist das Opfer Sxe5 falsch?',
        a: [
          'Wenn Schwarz schon ...g6 gespielt hat',
          'Wenn ein Springer auf c6 e5 deckt und nach ...Sxe5 den Läufer g4 schützt',
          'Wenn dein Springer schon auf c3 steht'
        ],
        ok: 1,
        why: 'Dann schlägt Schwarz einfach den Springer, und du kannst den Läufer g4 nicht nehmen. Deshalb spielst du erst h3.'
      },
      {
        q: 'Schwarz antwortet auf Sxe5 richtig mit ...dxe5. Was hast du erreicht?',
        a: [
          'Nichts, du hast eine Figur weniger',
          'Du setzt trotzdem in drei Zügen matt',
          'Du nimmst mit Dxg4 den Läufer und hast einen Bauern mehr'
        ],
        ok: 2,
        why: 'Der Springer wird gegen den Läufer getauscht, und der Bauer e5 ist gewonnen. Das Opfer lohnt sich also auch ohne Matt.'
      },
      {
        q: 'Welche Figuren bilden das Mattbild?',
        a: [
          'Dame h5 und Läufer c4',
          'Läufer f7, Springer e5 und Springer d5',
          'Turm e1 und Springer f6'
        ],
        ok: 1,
        why: 'Der Läufer gibt zuerst Schach auf f7, die beiden Springer decken alle Fluchtfelder und setzen auf d5 matt.'
      }
    ],
    mistakes: [
      'Sxe5 spielen, obwohl ein Springer auf c6 steht und der Läufer g4 danach gedeckt ist: Das kostet eine Figur.',
      'Nur das Matt sehen und die beste Verteidigung ...dxe5 nicht durchrechnen.',
      'Das Opfer ohne den Springer auf c3 versuchen: Dann fehlt die Figur, die auf d5 matt setzt.'
    ],
    middlegame: [
      'Nach gewonnenem Bauern entwickelst du dich ruhig, rochierst und tauschst Figuren.',
      'Das Motiv kehrt wieder: Ein ungedeckter Läufer auf g4 oder h5 erlaubt oft Sxe5 mit Angebot der Dame.',
      'Der Punkt f7 bleibt dein Ziel: Dame auf f3 und Läufer auf c4 drohen gemeinsam.'
    ]
  },
  friedliver: {
    intro: 'Der Fried-Liver-Angriff entsteht im Zweispringerspiel, wenn Schwarz nach 4.Sg5 d5 5.exd5 mit dem Springer zurückschlägt. Du opferst einen Springer auf f7 und jagst den schwarzen König in die Brettmitte. Auf Vereinsniveau gewinnt dieser Angriff sehr viele Partien.',
    structure: 'Die Stellung ist völlig offen: Der schwarze König steht auf e6, sein Springer d5 ist vom Läufer c4 gefesselt. Es zählt nicht das Material, sondern wie schnell du Linien öffnest und Figuren mit Tempo heranführst.',
    goals: [
      'Mit Sg5 und Lc4 greifst du f7 zweimal an.',
      'Nach ...Sxd5 opferst du auf f7 und ziehst den König mit Df3+ ins Zentrum.',
      'Jede Figur kommt mit Drohung gegen den gefesselten Springer d5: Df3, Sc3, später d4.',
      'Kennt Schwarz die richtige Antwort ...Sa5, spielst du ruhig mit einem Bauern mehr weiter.'
    ],
    chapters: [
      {
        id: 'opfer-auf-f7',
        title: 'Der Angriff nach dem Fehler 5...Sxd5',
        eco: 'C57',
        freq: 'häufig',
        why: 'Dieses Kapitel behandelt den häufigen Fehler 5...Sxd5. Unter 1400 Elo schlagen die meisten Gegner so zurück, und du musst die Angriffszüge genau kennen.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 O-O c6 d4',
        notes: {
          0: 'Zentrum besetzen, Läufer und Dame öffnen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Das Zweispringerspiel: Schwarz greift e4 an, f7 bleibt nur vom König gedeckt.',
          6: 'Der zweite Angreifer auf f7.',
          7: 'Schwarz sperrt die Diagonale des Läufers c4.',
          8: 'Du nimmst den Bauern und greifst den Springer c6 an.',
          9: 'Der Fehler, um den es hier geht. Richtig ist ...Sa5.',
          10: 'Das Opfer: Der König wird ins Freie gezogen. Auch das ruhige d4 ist hier sehr stark.',
          11: 'Schwarz muss nehmen, sonst gabelt der Springer Dame und Turm.',
          12: 'Schach und zweiter Angriff auf den Springer d5, der jetzt vom Läufer c4 gefesselt ist.',
          13: 'Der einzige Zug, der den Springer hält: Der König muss in die Brettmitte.',
          14: 'Der dritte Angreifer auf d5. Jede Figur kommt mit Tempo.',
          15: 'Die zäheste Verteidigung: Der Springer deckt d5 und droht eine Gabel auf c2.',
          16: 'Dein König geht in Sicherheit, und der Turm kann auf die e-Linie.',
          17: 'Schwarz stützt d5 mit dem Bauern.',
          18: 'Du öffnest das Zentrum gegen den König auf e6.'
        },
        key: [6, 10, 12, 14],
        plan: 'Der schwarze König steht mitten im Brett. Öffne Linien mit dxe5 oder Te1 und bringe den Läufer c1 mit Tempo heraus. Du brauchst das Material nicht sofort zurück: Wichtiger ist, dass jede Figur mit einer Drohung kommt. Tausche auf keinen Fall die Damen.',
        alts: [
          {
            at: 13,
            san: 'Kg8',
            note: 'Der König geht zurück, aber jetzt fällt d5 mit Schach und es folgt Matt: Lxd5+ Dxd5 Dxd5+ Le6 Dxe6 matt.',
            reply: 'Bxd5+'
          },
          {
            at: 13,
            san: 'Ke8',
            note: 'Schwarz gibt den Springer zurück. Nach Lxd5 droht Matt auf f7; du hast einen Bauern mehr und weiter Angriff.',
            reply: 'Bxd5'
          }
        ]
      },
      {
        id: 'richtige-verteidigung-sa5',
        title: 'Schwarz kennt die Theorie: 5...Sa5',
        eco: 'C58',
        freq: 'häufig',
        why: 'Stärkere Gegner schlagen nicht auf d5, sondern spielen 5...Sa5. Dann gibt es keinen Fried-Liver-Angriff, aber du behältst einen gesunden Mehrbauern.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Bd3',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz greift e4 an.',
          6: 'Der zweite Angreifer auf f7.',
          7: 'Schwarz sperrt die Läuferdiagonale.',
          8: 'Du nimmst den Bauern.',
          9: 'Die richtige Verteidigung: Schwarz gibt den Bauern und greift deinen Läufer an.',
          10: 'Das Schach rettet den Läufer mit Tempo und hält den Mehrbauern.',
          11: 'Schwarz blockt und greift den Läufer noch einmal an.',
          12: 'Du tauschst, damit der Läufer nicht ohne Gegenwert vertrieben wird.',
          13: 'Schwarz hat offene Linien und Entwicklung für den Bauern.',
          14: 'Der Läufer deckt e4, das Rückzugsfeld deines Springers g5.'
        },
        key: [10, 14],
        plan: 'Du hast einen Bauern mehr, Schwarz hat Entwicklungsvorsprung. Bringe den Springer über e4 oder f3 zurück, rochiere und spiele Te1 und Sc3. Öffne die Stellung nicht zu früh und tausche Figuren, wo es geht. So wird der Mehrbauer immer wertvoller.',
        alts: [
          {
            at: 11,
            san: 'Bd7',
            note: 'Schwarz blockt mit dem Läufer. Mit De2 deckst du den Läufer b5 und greifst e5 an.',
            reply: 'Qe2'
          }
        ]
      },
      {
        id: 'verteidigung-sce7',
        title: 'Nach dem Fehler 5...Sxd5: die schwächere Verteidigung 8...Sce7',
        eco: 'C57',
        freq: 'gelegentlich',
        why: 'Viele Gegner decken d5 nach dem Fehler 5...Sxd5 mit ...Sce7 statt mit ...Sb4. Dann schlägt dein Angriff noch schneller durch, wenn du das Zentrum sofort öffnest.',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Ne7 d4 c6 dxe5 Kd7 Bg5',
        notes: {
          0: 'Zentrum besetzen.',
          1: 'Schwarz hält dagegen.',
          2: 'Der Springer greift e5 an.',
          3: 'Der Springer deckt e5.',
          4: 'Der Läufer zielt auf f7.',
          5: 'Schwarz greift e4 an.',
          6: 'Der zweite Angreifer auf f7.',
          7: 'Schwarz sperrt die Läuferdiagonale.',
          8: 'Du nimmst den Bauern.',
          9: 'Der bekannte Fehler: Schwarz schlägt mit dem Springer zurück.',
          10: 'Das Springeropfer zieht den König heraus.',
          11: 'Schwarz muss nehmen.',
          12: 'Schach und Angriff auf den gefesselten Springer d5.',
          13: 'Der König muss den Springer von e6 aus decken.',
          14: 'Der dritte Angreifer auf d5.',
          15: 'Schwarz deckt d5 mit dem Springer von c6. Das ist schwächer als ...Sb4, weil der Springer den Läufer f8 einsperrt.',
          16: 'Du öffnest sofort das Zentrum, und dein Läufer c1 bekommt freie Bahn.',
          17: 'Schwarz stützt d5 mit dem Bauern.',
          18: 'Du schlägst auf e5: Die d-Linie ist offen, und der Bauer e5 nimmt dem König Felder.',
          19: 'Der König flieht in Richtung Damenflügel.',
          20: 'Der Läufer greift den Springer e7 an, hinter dem die Dame steht. Als Nächstes folgt die lange Rochade.'
        },
        key: [16, 18, 20],
        plan: 'Du hast zwei Bauern für die Figur, und alle deine Figuren greifen an. Rochiere lang: Dann steht der Turm auf der d-Linie dem König gegenüber, und der Springer d5 ist wieder gefesselt. Mit Sxd5 oder Lxd5 holst du das Material zurück und behältst den Angriff. Tausche die Damen nicht.',
        alts: []
      }
    ],
    traps: [
      {
        title: 'Der König geht zurück und wird matt',
        moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Kg8 Bxd5+ Qxd5 Qxd5+ Be6 Qxe6#',
        notes: {
          9: 'Der erste Fehler: Schwarz schlägt mit dem Springer zurück.',
          10: 'Das Springeropfer auf f7.',
          13: 'Der entscheidende Fehler: Der König will sich verstecken, gibt aber den Springer d5 auf.',
          14: 'Der Läufer schlägt mit Schach.',
          18: 'Matt. Der König ist auf g8 von den eigenen Figuren eingesperrt.'
        },
        winner: 'w',
        lesson: 'Nach dem Opfer auf f7 muss der schwarze König nach e6; jeder Rückzug verliert sofort.'
      }
    ],
    quiz: [
      {
        q: 'Welcher schwarze Zug macht den Fried-Liver-Angriff erst möglich?',
        a: [
          '4...d5',
          '5...Sxd5 statt 5...Sa5',
          '3...Sf6'
        ],
        ok: 1,
        why: 'Der Springer d5 wird zum Ziel: Nach dem Opfer auf f7 ist er gefesselt und dreifach angegriffen.'
      },
      {
        q: 'Warum spielst du nach 6.Sxf7 Kxf7 das Schach 7.Df3+?',
        a: [
          'Die Dame greift König und den gefesselten Springer d5 zugleich an und zwingt den König nach e6',
          'Die Dame will auf f7 matt setzen',
          'Um die Damen zu tauschen'
        ],
        ok: 0,
        why: 'Will Schwarz den Springer behalten, muss der König ihn von e6 aus decken. Dort steht er mitten im Feuer.'
      },
      {
        q: 'Du hast eine Figur geopfert. Was ist jetzt am wichtigsten?',
        a: [
          'Schnell Bauern einsammeln',
          'Die Damen tauschen',
          'Jede Figur mit Tempo entwickeln und Linien gegen den König öffnen'
        ],
        ok: 2,
        why: 'Der Angriff lebt von Zeit. Sc3, Rochade und d4 bringen alle Figuren ins Spiel, bevor der König fliehen kann.'
      },
      {
        q: 'Schwarz spielt 5...Sa5. Wie geht es weiter?',
        a: [
          'Trotzdem auf f7 opfern',
          'Mit Lb5+ den Läufer retten und den Mehrbauern behalten',
          'Den Läufer auf c4 stehen lassen'
        ],
        ok: 1,
        why: 'Ohne Springer auf d5 hat das Opfer kein Ziel. Du spielst positionell mit einem Bauern mehr.'
      }
    ],
    mistakes: [
      'Das Opfer auf f7 spielen, obwohl Schwarz gar nicht auf d5 geschlagen hat.',
      'Nach dem Opfer Zeit verlieren, statt mit Df3+, Sc3 und d4 sofort nachzusetzen.',
      'Die Damen tauschen: Ohne Dame ist der Angriff vorbei und die Figur fehlt.',
      'Nach 5...Sa5 den Läufer c4 stehen lassen, statt mit Lb5+ Schach zu geben.'
    ],
    middlegame: [
      'Steht der König in der Mitte, öffnest du Linien mit d4 und Te1, bevor Schwarz sich ordnen kann.',
      'Druck auf den gefesselten Springer d5 mit Dame, Läufer und Springer; oft entscheidet ein weiterer Angreifer.',
      'Nach 5...Sa5 hältst du den Mehrbauern fest, führst den Springer über e4 zurück und tauschst Figuren.'
    ]
  }
};
