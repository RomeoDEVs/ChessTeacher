# Schachlehrer

Eine deutschsprachige Schach-Lern-App, die komplett im Browser läuft. Stockfish 19 rechnet direkt auf deinem Gerät.

- Einstufung mit 8 Partien gegen verdeckte Gegner: Elo-Schätzung, Schwächenprofil, passende Eröffnungen
- Partien gegen den Computer (400 Elo bis volle Stärke), Vorauszüge, Auswertung mit Zugbewertungen
- Puzzles mit eigener Wertung, Serie und 3-Minuten-Sprint
- Eröffnungskurs mit Repertoire nach Elo, Quiz und Repertoire-Drill
- Lektionen zu Taktik, Strategie und Endspiel

## Installieren

Öffne die Seite von GitHub Pages (Link oben rechts unter „About“ bzw. in den Repository-Einstellungen unter „Pages“):

- **Computer (Chrome oder Edge):** In der Adressleiste auf das Installieren-Symbol klicken.
- **Android (Chrome):** Menü ⋮ → „App installieren“.
- **iPhone/iPad (Safari):** Teilen → „Zum Home-Bildschirm“.

Danach startet die App wie eine normale App, funktioniert auch offline und aktualisiert sich selbst.

## Automatische Updates

Jeder Push auf `main` veröffentlicht die App über GitHub Actions neu auf GitHub Pages. Die installierte App lädt beim nächsten Start mit Internet automatisch die neue Version.

Einmalig nötig: Repository-Einstellungen → **Pages** → Source: **GitHub Actions**.

## Lizenzen

- Stockfish 19 (GPLv3), Build aus dem npm-Paket `stockfish`
- chess.js (BSD-2-Clause)
- Figuren: Cburnett, Wikimedia Commons (CC BY-SA 3.0)
- Eröffnungsnamen: lichess-org/chess-openings (CC0)
