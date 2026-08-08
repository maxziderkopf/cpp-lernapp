# C++ Lernapp

Eine installierbare Lern-App (PWA) für C++ — Syntax-Kurs, Quiz, Minispiele, Übungsaufgaben mit
Lösungen und ein Referenz-Spickzettel. Läuft komplett offline und aktualisiert sich selbst.

Reines HTML, CSS und JavaScript. Kein Build-Schritt, kein Framework, keine Abhängigkeiten.

## Inhalt

| | |
|---|---|
| Kapitel | 10 |
| Lektionen | 39 |
| Quizfragen | 82 |
| Übungsaufgaben | 24 (mit Musterlösung und Erklärung) |
| Minispiele | 4 |
| Referenz-Gruppen | 12 |

**Lernpfad:** Erste Schritte → Variablen & Datentypen → Operatoren → Kontrollfluss → Funktionen →
Referenzen, Zeiger & Speicher → Strings & Container → Eigene Typen → Vererbung & Polymorphie →
Templates, Exceptions, Lambdas.

**Minispiele:** Output-Orakel (Was gibt der Code aus?), Bug-Jagd (fehlerhafte Zeile antippen),
Code-Puzzle (Zeilen sortieren), Typen-Blitz (60-Sekunden-Zuordnung).

Fortschritt, XP, Level, Tagesserie und Bestleistungen werden lokal im Browser gespeichert
(`localStorage`) — es gibt kein Konto und keinen Server, der Daten sammelt.

## Lokal starten

Ein Service Worker braucht `http://localhost` oder HTTPS — Doppelklick auf `index.html`
(`file://`) reicht **nicht**, dann funktionieren Offline-Modus und Installation nicht.

```bash
python -m http.server 8321 --directory cpp-lernapp
```

Dann `http://localhost:8321` im Browser öffnen. Alternativ mit Node:

```bash
npx serve cpp-lernapp -l 8321
```

## Aufs Handy bringen

Damit sich die App wie eine native App installieren lässt, muss sie über **HTTPS** erreichbar
sein. Der einfachste kostenlose Weg ist GitHub Pages:

1. Neues GitHub-Repository anlegen und den Inhalt des Ordners `cpp-lernapp/` hochladen
   (`index.html` muss im Wurzelverzeichnis des Repos liegen).
2. Im Repo unter **Settings → Pages** als Quelle den `main`-Branch und den Ordner `/ (root)` wählen.
3. Nach ein paar Minuten ist die App unter `https://<benutzername>.github.io/<repo>/` erreichbar.
4. Diese Adresse auf dem Handy öffnen.

**Android (Chrome):** Es erscheint oben rechts der Button „Installieren", oder im Browsermenü
(⋮) „App installieren" bzw. „Zum Startbildschirm hinzufügen".

**iPhone (Safari):** Teilen-Symbol (Quadrat mit Pfeil) → „Zum Home-Bildschirm". Safari zeigt
keinen automatischen Installations-Button — der Weg über das Teilen-Menü ist dort der einzige.

Danach liegt die App mit eigenem Icon auf dem Homescreen, startet ohne Browserleiste im
Vollbild und funktioniert auch ohne Internetverbindung.

Andere kostenlose Hoster mit HTTPS funktionieren genauso: Netlify, Cloudflare Pages, Vercel —
überall einfach den Ordnerinhalt hochladen.

## Automatische Updates

Die App prüft selbstständig, ob eine neue Fassung vorliegt:

- **3 Sekunden nach dem Start**
- **alle 30 Minuten**, solange sie geöffnet ist
- **jedes Mal, wenn du zur App zurückkehrst** (`visibilitychange`)
- **sobald die Verbindung zurückkommt** (`online`)
- **manuell** über *Profil → Auf Updates prüfen*

Findet sie etwas, erscheint oben ein Banner „Neue Version verfügbar". Ein Tipp auf
*Jetzt aktualisieren* übernimmt sie sofort. Der Fortschritt bleibt dabei erhalten — er liegt in
`localStorage` und wird von Updates nicht angefasst.

### Eine neue Version veröffentlichen

Inhalte ändern (z. B. eine Lektion in `js/data/curriculum-2.js` ergänzen), dann:

```bash
node bump-version.mjs patch "Neue Lektion zu Ranges"
```

Das Skript zählt die Version an allen drei nötigen Stellen gleichzeitig hoch — `sw.js`,
`version.json` und `js/app.js`. Danach die Dateien hochladen, fertig: Installierte Apps holen
sich das Update beim nächsten Öffnen von selbst.

`patch` lässt sich durch `minor`, `major` oder eine feste Version wie `2.0.0` ersetzen.

> Die Versionsnummer **muss** erhöht werden. Ändert sich `sw.js` nicht, erkennt der Browser
> kein Update und liefert weiter die gecachte Fassung aus.

## Aufbau

```
cpp-lernapp/
├── index.html               App-Gerüst, Navigation, Update-Banner
├── manifest.webmanifest     Name, Icons, Startverhalten (macht sie installierbar)
├── sw.js                    Service Worker: Offline-Cache + Update-Erkennung
├── version.json             Vom Server gelesene Versionsnummer
├── bump-version.mjs         Erhöht die Version an allen drei Stellen
├── css/style.css            Design, helles und dunkles Theme
├── icons/                   App-Icons (192, 512, maskable)
└── js/
    ├── app.js               Router, Ansichten, Fortschritt, PWA-Logik
    ├── games.js             Die vier Minispiele
    ├── highlight.js         C++-Syntax-Highlighter
    └── data/
        ├── curriculum-1.js  Kapitel 1–4
        ├── curriculum-2.js  Kapitel 5–7
        ├── curriculum-3.js  Kapitel 8–10
        ├── exercises.js     Übungsaufgaben mit Lösungen
        ├── games-data.js    Fragen und Aufgaben der Minispiele
        └── reference.js     Referenz-Spickzettel
```

### Caching-Strategie

- **App-Shell** wird bei der Installation vollständig vorgeladen → sofort offline nutzbar
- **Seitenaufrufe**: erst Netz, bei Fehler Cache → neue Fassungen kommen schnell an
- **Dateien**: Cache zuerst, im Hintergrund aktualisieren (*stale-while-revalidate*)
- **version.json**: immer aus dem Netz → Grundlage der Update-Erkennung

## Inhalte erweitern

Eine neue Lektion ist ein Objekt in einer der `curriculum-*.js`-Dateien:

```js
{
  id: 'l5-5',                          // muss eindeutig sein
  title: 'Rekursion',
  summary: 'Funktionen, die sich selbst aufrufen.',
  blocks: [
    { type: 'text', md: 'Erklärender Text mit **fett** und `code`.' },
    { type: 'code', code: 'int f(int n) { return n <= 1 ? 1 : n * f(n - 1); }' },
    { type: 'tip',  md: 'Jede Rekursion braucht einen Abbruchfall.' }
  ],
  quiz: [
    { q: 'Was passiert ohne Abbruchbedingung?',
      options: ['Nichts', 'Stack Overflow', 'Rückgabe 0'],
      answer: 1,
      why: 'Die Aufrufe stapeln sich, bis der Stack voll ist.' }
  ]
}
```

Block-Typen: `text`, `code` (optional `caption`, `lang`), `tip`, `warn`, `info`.
Im `text`-Feld funktionieren `**fett**`, `` `code` ``, `### Überschriften`, Aufzählungen mit
`- ` und Links. Neue Übungsaufgaben kommen analog nach `js/data/exercises.js`.

Nach jeder Inhaltsänderung `node bump-version.mjs patch` ausführen, sonst sehen bereits
installierte Apps die Änderung nicht.

## Quellen

Der Aufbau des Lernpfads orientiert sich an der Kapitelreihenfolge von
[learncpp.com](https://www.learncpp.com/) — einem der besten frei verfügbaren C++-Tutorials.
Sämtliche Texte, Code-Beispiele, Quizfragen und Aufgaben in dieser App sind eigenständig
verfasst. Für die vollständige Sprachreferenz ist
[cppreference.com](https://en.cppreference.com/) die richtige Anlaufstelle.

Die Beispiele setzen einen Compiler mit C++17/20 voraus:

```bash
g++ -std=c++20 -Wall -Wextra main.cpp -o programm
```
