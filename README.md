# ⚽ Hooghouden

Een vrolijk 3D-voetbalspel voor kinderen, gemaakt door **Jonathan B.**

## Het spel

Hooghouden is een eenvoudig maar verslavend spel: druk op **B** (of de HOOGHOUDEN-knop op je telefoon) om de bal hoog te houden. Elke keer dat je de bal raaktim, gaat hij een aantal meters omhoog. Hoe hoger de bal, hoe hoger je record!

- **Elke 5 meter** record-verbetering = **€100** + een félicitatie-geluid
- Koop betere **voetballen** en **voetbalschoenen** in de winkel
- Hoe beter je spullen, hoe meer meters per hooghoud-beurt
- Haal **100 meter** om de beker-uitdaging vrij te spelen
- Haal **200 meter** om de **🏆 beker** te winnen en de **ranglijst** te ontgrendelen

## Besturing

| Actie | Computer | Telefoon |
|---|---|---|
| Hooghouden | `B` toets | HOOGHOUDEN-knop |
| Bewegen | Pijltjestoetsen of WASD | Swipe over het scherm |

## Snel starten (zonder server)

1. Open `index.html` in een browser
2. Klaar! Het spel werkt volledig offline

Je voortgang (geld, record, spullen) wordt automatisch opgeslagen op je apparaat.

## Met online ranglijst (optioneel)

Wil je dat spelers hun records kunnen delen? Start dan de meegeleverde server:

```bash
npm install
npm start
```

Open daarna http://localhost:3000 in je browser.

De server gebruikt SQLite om scores op te slaan. Je kunt hem hosten op elke Node.js-hosting (bijv. Railway, Render, Fly.io, of een eigen server).

## Bestanden

| Bestand | Beschrijving |
|---|---|
| `index.html` | Het complete spel (HTML + CSS + JavaScript + Three.js) |
| `server.js` | Optionele Node.js server voor online ranglijst |
| `package.json` | Dependencies voor de server |

## winkel

### Voetballen (11 stuks)

| Niveau | Naam | Prijs | Bonus |
|---|---|---|---|
| 0 | Gewone voetbal | Gratis | +0m |
| 1 | Trainingsvoetbal | €200 | +1m |
| 2 | Clubvoetbal | €400 | +2m |
| 3 | Profvoetbal | €600 | +3m |
| 4 | Supervoetbal | €800 | +4m |
| 5 | Hypervoetbal | €1.000 | +5m |
| 6 | Megavoetbal | €1.200 | +6m |
| 7 | Ultravoetbal | €1.400 | +7m |
| 8 | Fantastische voetbal | €1.600 | +8m |
| 9 | Legendarische voetbal | €1.800 | +9m |
| 10 | ULTIEME VOETBAL | €2.000 | +10m |

### Voetbalschoenen (11 paar)

Zelfde prijzen en bonuses als de voetballen, van Gewone schoenen (€0) tot ULTIEME SCHOENEN (€2.000).

**Meters per hooghoud-beurt = 1 + voetbal-bonus + schoenen-bonus**

Voorbeeld: met Profvoetbal (+3m) en Superschoenen (+4m) krijg je **8 meter** per keer!

## Techniek

- **Three.js** voor de 3D-graphics
- **Web Audio API** voor alle geluiden (geen audiobestanden nodig)
- **localStorage** voor het opslaan van voortgang
- Werkt op computer én telefoon (responsive + touch-besturing)
