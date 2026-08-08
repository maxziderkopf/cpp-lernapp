/* Lehrplan Teil 2 – Kapitel 5 bis 7 */
window.CURRICULUM = window.CURRICULUM || [];

window.CURRICULUM.push({
  id: 'ch5',
  icon: '🧰',
  title: 'Funktionen',
  subtitle: 'Code in wiederverwendbare Bausteine zerlegen',
  lessons: [

    {
      id: 'l5-1',
      title: 'Funktionen definieren & aufrufen',
      summary: 'Rückgabetyp, Parameter, Körper – und was beim Aufruf passiert.',
      blocks: [
        { type: 'text', md:
`Eine Funktion bündelt Code unter einem Namen. Die Bestandteile: **Rückgabetyp**, **Name**, **Parameterliste**, **Körper**.` },
        { type: 'code', code:
`// Rueckgabetyp  Name    Parameter
   int          quadrat(int zahl)
{
    return zahl * zahl;   // liefert das Ergebnis an den Aufrufer zurueck
}

int main()
{
    int ergebnis {quadrat(5)};       // ergebnis == 25
    std::cout << quadrat(3) + 1;     // 10
}` },
        { type: 'text', md:
`Beim Aufruf passiert Folgendes: Die Argumente werden ausgewertet und **in die Parameter kopiert**, der Körper läuft, \`return\` liefert einen Wert zurück und der Ablauf geht hinter der Aufrufstelle weiter.` },
        { type: 'text', md:
`### void

Braucht eine Funktion keinen Rückgabewert, ist der Rückgabetyp \`void\`. Ein nacktes \`return;\` beendet sie dann vorzeitig.` },
        { type: 'code', code:
`void begruesse(const std::string& name)
{
    if (name.empty())
        return;                       // vorzeitig raus

    std::cout << "Hallo, " << name << "!\\n";
}` },
        { type: 'warn', md:
`Vergisst du in einer Funktion mit Rückgabetyp das \`return\`, ist das Ergebnis **undefiniertes Verhalten**. Der Compiler warnt mit \`-Wall\` — nimm die Warnung ernst. Einzige Ausnahme: \`main\`.` },
        { type: 'tip', md:
`Eine Funktion sollte **eine** Sache tun und das im Namen sagen. \`berechneDurchschnitt\` ist ein guter Name, \`macheAllesMitDaten\` nicht. Wird eine Funktion länger als etwa 30 Zeilen, lohnt sich meist das Aufteilen.` }
      ],
      quiz: [
        {
          q: 'Was passiert bei einer nicht-void-Funktion ohne return-Anweisung?',
          options: [
            'Sie gibt automatisch 0 zurück.',
            'Undefiniertes Verhalten – der Rückgabewert ist Müll.',
            'Das Programm stürzt garantiert ab.',
            'Der Compiler lehnt es immer ab.'
          ],
          answer: 1,
          why: 'Der Standard erlaubt es dem Compiler durchzuwinken, aber das Lesen des Rückgabewerts ist UB. Nur main darf return weglassen.'
        },
        {
          q: 'Was gibt dieser Code aus?',
          code: `int f(int x)\n{\n    x = x * 2;\n    return x;\n}\n\nint main()\n{\n    int a{5};\n    f(a);\n    std::cout << a;\n}`,
          options: ['10', '5', '0', 'Compilerfehler'],
          answer: 1,
          why: 'x ist eine Kopie von a. Die Verdopplung betrifft nur die Kopie, und der Rückgabewert wird nicht benutzt. a bleibt 5.'
        }
      ]
    },

    {
      id: 'l5-2',
      title: 'Deklaration, Definition & Header',
      summary: 'Vorwärtsdeklarationen und die Aufteilung auf .h und .cpp.',
      blocks: [
        { type: 'text', md:
`Der Compiler liest deine Datei von oben nach unten. Eine Funktion, die er noch nicht kennt, kann er nicht aufrufen. Eine **Deklaration** (auch Prototyp) macht sie ihm vorab bekannt — der Körper darf danach kommen.` },
        { type: 'code', code:
`int addiere(int a, int b);   // Deklaration: Semikolon statt Koerper

int main()
{
    std::cout << addiere(2, 3);   // funktioniert, obwohl die Definition unten steht
}

int addiere(int a, int b)     // Definition
{
    return a + b;
}` },
        { type: 'text', md:
`### Aufteilung auf mehrere Dateien

In echten Projekten liegen Deklarationen im **Header** (\`.h\`) und Definitionen in der **Quelldatei** (\`.cpp\`). Wer die Funktion benutzen will, bindet nur den Header ein.` },
        { type: 'code', code:
`// ---- mathe.h ----
#pragma once            // verhindert doppeltes Einbinden

int addiere(int a, int b);
double mittelwert(int a, int b);` },
        { type: 'code', code:
`// ---- mathe.cpp ----
#include "mathe.h"

int addiere(int a, int b)
{
    return a + b;
}

double mittelwert(int a, int b)
{
    return (a + b) / 2.0;
}` },
        { type: 'code', code:
`// ---- main.cpp ----
#include "mathe.h"      // eigene Header: Anfuehrungszeichen
#include <iostream>     // Standardbibliothek: spitze Klammern

int main()
{
    std::cout << addiere(2, 3);
}` },
        { type: 'warn', md:
`Beim Kompilieren musst du **alle** \`.cpp\`-Dateien angeben, sonst meldet der Linker "undefined reference":

\`g++ main.cpp mathe.cpp -o app\`` },
        { type: 'info', md:
`\`#pragma once\` ist ein Include-Guard: Er sorgt dafür, dass der Header pro Übersetzungseinheit nur einmal eingefügt wird. Alle gängigen Compiler unterstützen ihn. Die klassische Alternative sind \`#ifndef\` / \`#define\` / \`#endif\`.` }
      ],
      quiz: [
        {
          q: 'Wozu dient `#pragma once`?',
          options: [
            'Es kompiliert die Datei nur einmal.',
            'Es verhindert, dass der Header mehrfach in dieselbe Übersetzungseinheit eingefügt wird.',
            'Es macht alle Funktionen inline.',
            'Es beschleunigt den Linker.'
          ],
          answer: 1,
          why: 'Ohne Guard würden Deklarationen bei mehrfachem Einbinden doppelt auftauchen – bei Klassen und structs ein harter Fehler.'
        },
        {
          q: 'Was gehört üblicherweise in die Header-Datei?',
          options: [
            'Die Funktionskörper',
            'Die Deklarationen (Prototypen)',
            'Die main-Funktion',
            'Nur Kommentare'
          ],
          answer: 1,
          why: 'Header enthalten Deklarationen (plus Klassendefinitionen und Templates). Die Definitionen normaler Funktionen gehören in die .cpp – sonst verletzt du die One Definition Rule.'
        }
      ]
    },

    {
      id: 'l5-3',
      title: 'Überladung & Standardargumente',
      summary: 'Gleicher Name, verschiedene Parameter – und optionale Argumente.',
      blocks: [
        { type: 'text', md:
`Mehrere Funktionen dürfen denselben Namen tragen, solange sich ihre **Parameterlisten** unterscheiden. Der Compiler wählt anhand der Argumente die passende aus.` },
        { type: 'code', code:
`int    maximum(int a, int b)          { return (a > b) ? a : b; }
double maximum(double a, double b)     { return (a > b) ? a : b; }
int    maximum(int a, int b, int c)    { return maximum(maximum(a, b), c); }

maximum(3, 7);        // int-Version
maximum(3.5, 7.1);    // double-Version
maximum(1, 2, 3);     // Drei-Parameter-Version` },
        { type: 'warn', md:
`Der **Rückgabetyp allein** reicht zur Unterscheidung nicht aus. \`int f(int);\` und \`double f(int);\` nebeneinander sind ein Compilerfehler — beim Aufruf wäre nicht entscheidbar, welche gemeint ist.` },
        { type: 'text', md:
`### Standardargumente

Ein Parameter kann einen Vorgabewert bekommen. Wird beim Aufruf nichts übergeben, springt der Vorgabewert ein.` },
        { type: 'code', code:
`void log(const std::string& text, bool mitZeit = true, char trenner = ':');

log("Start");                   // mitZeit = true,  trenner = ':'
log("Start", false);            // trenner = ':'
log("Start", false, '-');` },
        { type: 'warn', md:
`Zwei Regeln zu Standardargumenten:

1. Sie müssen **am Ende** der Parameterliste stehen — du kannst keinen Parameter in der Mitte überspringen.
2. Sie stehen genau **einmal** im Code, und zwar in der Deklaration (also im Header), nicht noch einmal in der Definition.` },
        { type: 'text', md:
`### Mehrdeutigkeit

Überladung und Standardargumente zusammen können unauflösbar werden. Der Compiler meldet dann *"call of overloaded ... is ambiguous"*:` },
        { type: 'code', code:
`void zeige(int a, int b = 0);
void zeige(int a);

// zeige(5);   // FEHLER: beide Varianten passen` }
      ],
      quiz: [
        {
          q: 'Welche Überladung darf NICHT existieren?',
          options: [
            'int f(int); und int f(double);',
            'int f(int); und double f(int);',
            'int f(int); und int f(int, int);',
            'void f(); und void f(int);'
          ],
          answer: 1,
          why: 'Überladungen unterscheiden sich über die Parameterliste. Ein unterschiedlicher Rückgabetyp allein genügt nicht.'
        },
        {
          q: 'Was ist an `void f(int a = 1, int b);` falsch?',
          options: [
            'Nichts.',
            'Standardargumente müssen am Ende der Parameterliste stehen.',
            'int darf keinen Standardwert haben.',
            'Es fehlt das const.'
          ],
          answer: 1,
          why: 'Sonst könnte man beim Aufruf f(5) nicht wissen, ob 5 für a oder b gedacht ist. Ab dem ersten Standardargument müssen alle folgenden ebenfalls einen haben.'
        }
      ]
    },

    {
      id: 'l5-4',
      title: 'Gültigkeitsbereich & Lebensdauer',
      summary: 'Lokal, global, static – wo Namen sichtbar sind und wie lange Objekte leben.',
      blocks: [
        { type: 'text', md:
`**Scope** (Gültigkeitsbereich) beantwortet: *Wo ist der Name sichtbar?*
**Lifetime** (Lebensdauer) beantwortet: *Wann existiert das Objekt?* Beides fällt oft, aber nicht immer zusammen.` },
        { type: 'code', code:
`int global {10};        // sichtbar in der ganzen Datei, lebt bis Programmende

void f()
{
    int lokal {5};      // sichtbar nur in f, lebt nur waehrend des Aufrufs

    if (true)
    {
        int innen {1};  // nur in diesem if-Block sichtbar
    }
    // innen existiert hier nicht mehr
}` },
        { type: 'text', md:
`### Verdeckung (Shadowing)

Ein innerer Name verdeckt einen gleichnamigen äußeren. Der äußere ist dann nicht mehr direkt erreichbar:` },
        { type: 'code', code:
`int wert {1};

void f()
{
    int wert {2};       // verdeckt das globale wert
    std::cout << wert;      // 2
    std::cout << ::wert;    // 1  (:: greift auf den globalen Namensraum zu)
}` },
        { type: 'text', md:
`### static in Funktionen

Eine lokale Variable mit \`static\` wird nur **beim ersten Aufruf** initialisiert und behält ihren Wert bis zum Programmende. Sichtbar bleibt sie trotzdem nur lokal.` },
        { type: 'code', code:
`void zaehle()
{
    static int aufrufe {0};   // nur einmal initialisiert
    ++aufrufe;
    std::cout << "Aufruf Nr. " << aufrufe << '\\n';
}

zaehle();   // Aufruf Nr. 1
zaehle();   // Aufruf Nr. 2
zaehle();   // Aufruf Nr. 3` },
        { type: 'warn', md:
`Globale veränderliche Variablen sind eine schlechte Idee: Jede Funktion kann sie ändern, deshalb sind Fehler kaum lokalisierbar. Übergib Werte lieber als Parameter. Globale **Konstanten** (\`constexpr\`) sind dagegen unproblematisch.` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `void f()\n{\n    static int n{0};\n    ++n;\n    std::cout << n;\n}\n\nint main()\n{\n    f(); f(); f();\n}`,
          options: ['111', '123', '333', '000'],
          answer: 1,
          why: 'Die static-Variable wird nur einmal initialisiert und behält ihren Wert zwischen den Aufrufen.'
        },
        {
          q: 'Wie erreichst du eine globale Variable, die lokal verdeckt wird?',
          options: ['global::name', '::name', 'this->name', 'Gar nicht'],
          answer: 1,
          why: 'Der vorangestellte Scope-Resolution-Operator :: verweist auf den globalen Namensraum.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch6',
  icon: '📍',
  title: 'Referenzen, Zeiger & Speicher',
  subtitle: 'Auf Objekte zugreifen, ohne sie zu kopieren',
  lessons: [

    {
      id: 'l6-1',
      title: 'Referenzen',
      summary: 'Zweitnamen für bestehende Objekte – der bequeme Weg.',
      blocks: [
        { type: 'text', md:
`Eine **Referenz** ist ein Zweitname für ein bereits existierendes Objekt. Änderungen über die Referenz betreffen das Original. Sie muss bei der Deklaration gebunden werden und lässt sich danach nicht mehr umhängen.` },
        { type: 'code', code:
`int wert {10};
int& ref {wert};     // ref ist ein anderer Name fuer wert

ref = 20;
std::cout << wert;   // 20 - das Original hat sich geaendert

// int& ungueltig;   // FEHLER: Referenzen brauchen sofort ein Ziel` },
        { type: 'text', md:
`### Der eigentliche Nutzen: Parameter

Ohne Referenz bekommt eine Funktion eine **Kopie** des Arguments und kann das Original nicht ändern. Mit Referenz arbeitet sie direkt auf dem Original.` },
        { type: 'code', code:
`void verdopple(int zahl)     { zahl *= 2; }        // wirkungslos
void verdoppleRef(int& zahl) { zahl *= 2; }        // aendert das Original

int a {5};
verdopple(a);      std::cout << a;   // 5
verdoppleRef(a);   std::cout << a;   // 10` },
        { type: 'text', md:
`### const-Referenz: der Standardfall für große Objekte

Bei \`std::string\`, \`std::vector\` und eigenen Klassen kostet das Kopieren echte Zeit. Eine \`const&\` vermeidet die Kopie und garantiert gleichzeitig, dass die Funktion nichts verändert.` },
        { type: 'code', code:
`void zeige(std::string text);          // kopiert den ganzen String
void zeige(const std::string& text);   // keine Kopie, nur lesend  <- besser` },
        { type: 'tip', md:
`Faustregel für Parameter:

- Kleine Typen (\`int\`, \`double\`, \`char\`, \`bool\`) → **per Wert**
- Große Typen, nur lesend → **\`const T&\`**
- Wenn die Funktion das Argument ändern soll → **\`T&\`**` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `void f(int& x) { x += 1; }\n\nint main()\n{\n    int a{5};\n    f(a);\n    f(a);\n    std::cout << a;\n}`,
          options: ['5', '6', '7', '0'],
          answer: 2,
          why: 'x ist ein Zweitname für a. Beide Aufrufe erhöhen das Original – 5 + 1 + 1 = 7.'
        },
        {
          q: 'Wie übergibst du einen großen std::vector am besten nur zum Lesen?',
          options: [
            'void f(std::vector<int> v)',
            'void f(const std::vector<int>& v)',
            'void f(std::vector<int>& v)',
            'void f(std::vector<int>* v)'
          ],
          answer: 1,
          why: 'const& vermeidet die Kopie und dokumentiert zugleich, dass die Funktion den Vektor nicht verändert.'
        }
      ]
    },

    {
      id: 'l6-2',
      title: 'Zeiger',
      summary: 'Adressen speichern, dereferenzieren, nullptr.',
      blocks: [
        { type: 'text', md:
`Ein **Zeiger** speichert die Speicheradresse eines Objekts. Anders als eine Referenz kann er umgehängt werden und darf "auf nichts" zeigen.

- \`&x\` liefert die Adresse von \`x\`
- \`*p\` greift auf das Objekt zu, auf das \`p\` zeigt (dereferenzieren)` },
        { type: 'code', code:
`int wert {42};
int* p {&wert};      // p speichert die Adresse von wert

std::cout << p    << '\\n';   // z. B. 0x7ffd4c3a
std::cout << *p   << '\\n';   // 42  - Wert an dieser Adresse

*p = 100;
std::cout << wert << '\\n';   // 100` },
        { type: 'text', md:
`### nullptr

Ein Zeiger, der auf nichts zeigt, bekommt \`nullptr\`. Das Dereferenzieren eines Nullzeigers ist undefiniertes Verhalten und stürzt in der Praxis ab — also immer vorher prüfen.` },
        { type: 'code', code:
`int* p {nullptr};

if (p != nullptr)      // oder kurz:  if (p)
{
    std::cout << *p;
}` },
        { type: 'warn', md:
`Ein **uninitialisierter** Zeiger ist gefährlicher als ein Nullzeiger: Er enthält eine zufällige Adresse, und der Zugriff darauf kann fremden Speicher überschreiben, statt sauber abzustürzen. Initialisiere Zeiger immer — notfalls mit \`nullptr\`.` },
        { type: 'text', md:
`### Zeiger oder Referenz?

| | Referenz | Zeiger |
|---|---|---|
| Muss initialisiert werden | ja | nein |
| Kann umgehängt werden | nein | ja |
| Kann "leer" sein | nein | ja (nullptr) |
| Zugriff | \`ref\` | \`*p\` |

**Nimm eine Referenz, wann immer es geht.** Zeiger brauchst du, wenn "kein Wert vorhanden" ein gültiger Zustand ist oder du zwischen Objekten umschalten willst.` },
        { type: 'code', code:
`// Zeiger sinnvoll: Rueckgabe "gefunden oder nicht"
int* suche(std::vector<int>& v, int ziel)
{
    for (auto& element : v)
        if (element == ziel)
            return &element;
    return nullptr;     // nichts gefunden
}` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `int a{5};\nint* p{&a};\n*p = 9;\nstd::cout << a;`,
          options: ['5', '9', 'Eine Adresse', 'Absturz'],
          answer: 1,
          why: '*p greift auf das Objekt zu, dessen Adresse in p steht – also auf a. Die Zuweisung ändert a direkt.'
        },
        {
          q: 'Welche Aussage über Referenzen stimmt?',
          options: [
            'Sie können auf nullptr gesetzt werden.',
            'Sie müssen bei der Deklaration gebunden werden und lassen sich nicht umhängen.',
            'Sie brauchen zum Zugriff einen Stern.',
            'Sie sind langsamer als Zeiger.'
          ],
          answer: 1,
          why: 'Genau das macht Referenzen sicherer: Sie sind immer gültig und der Zugriff sieht aus wie bei einer normalen Variablen.'
        }
      ]
    },

    {
      id: 'l6-3',
      title: 'Dynamischer Speicher & Smart Pointer',
      summary: 'new/delete, Speicherlecks und warum unique_ptr die Antwort ist.',
      blocks: [
        { type: 'text', md:
`Normale Variablen liegen auf dem **Stack**: Der Compiler kennt ihre Größe und räumt sie automatisch auf. Wenn die Größe erst zur Laufzeit feststeht oder ein Objekt die Funktion überleben muss, brauchst du den **Heap**.` },
        { type: 'code', code:
`int* p {new int {42}};   // Speicher auf dem Heap anfordern

std::cout << *p;

delete p;                // MUSS wieder freigegeben werden
p = nullptr;             // sonst bleibt ein "dangling pointer"` },
        { type: 'warn', md:
`Drei klassische Fehler mit \`new\`/\`delete\`:

- **Speicherleck** — \`delete\` vergessen; der Speicher bleibt bis Programmende belegt.
- **Double free** — zweimal \`delete\` auf denselben Zeiger: undefiniertes Verhalten.
- **Dangling pointer** — Zugriff nach dem \`delete\`.

Und der unangenehmste Fall: Wirft zwischen \`new\` und \`delete\` etwas eine Exception, wird das \`delete\` übersprungen.` },
        { type: 'text', md:
`### Smart Pointer

\`std::unique_ptr\` gibt den Speicher automatisch frei, sobald er seinen Gültigkeitsbereich verlässt — auch bei einer Exception. Damit brauchst du in modernem C++ praktisch nie noch \`delete\` zu schreiben.` },
        { type: 'code', code:
`#include <memory>

void f()
{
    auto p {std::make_unique<int>(42)};

    std::cout << *p;

}   // hier wird der Speicher automatisch freigegeben` },
        { type: 'text', md:
`- \`std::unique_ptr\` — genau ein Besitzer, nicht kopierbar (nur verschiebbar). **Der Standardfall.**
- \`std::shared_ptr\` — mehrere Besitzer, zählt Referenzen mit; wird bei 0 freigegeben. Etwas teurer.
- \`std::weak_ptr\` — beobachtet einen \`shared_ptr\`, ohne ihn am Leben zu halten (löst zyklische Abhängigkeiten).` },
        { type: 'tip', md:
`Faustregel für modernes C++: Brauchst du eine Sammlung von Objekten, nimm \`std::vector\`. Brauchst du genau ein dynamisches Objekt, nimm \`std::make_unique\`. \`new\` und \`delete\` von Hand brauchst du im Alltag fast nie.` },
        { type: 'info', md:
`Das dahinterstehende Prinzip heißt **RAII** (Resource Acquisition Is Initialization): Eine Ressource gehört einem Objekt, dessen Destruktor sie freigibt. Das funktioniert genauso für Dateien (\`std::fstream\`) und Sperren (\`std::lock_guard\`).` }
      ],
      quiz: [
        {
          q: 'Was ist das Problem an diesem Code?',
          code: `void f()\n{\n    int* p = new int{5};\n    if (fehler)\n        return;\n    delete p;\n}`,
          options: [
            'new ist falsch geschrieben.',
            'Bei einem frühen return wird delete übersprungen – Speicherleck.',
            'p müsste const sein.',
            'Kein Problem.'
          ],
          answer: 1,
          why: 'Genau dafür gibt es unique_ptr: Der Destruktor läuft auf jedem Ausgangspfad, auch bei return oder Exception.'
        },
        {
          q: 'Wann wird der Speicher eines `std::unique_ptr` freigegeben?',
          options: [
            'Beim Programmende',
            'Sobald der unique_ptr seinen Gültigkeitsbereich verlässt',
            'Wenn man delete aufruft',
            'Durch den Garbage Collector'
          ],
          answer: 1,
          why: 'Der Destruktor des unique_ptr gibt den Speicher frei. C++ hat keinen Garbage Collector – die Freigabe ist deterministisch.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch7',
  icon: '📦',
  title: 'Strings & Container',
  subtitle: 'Text und Datensammlungen aus der Standardbibliothek',
  lessons: [

    {
      id: 'l7-1',
      title: 'std::string',
      summary: 'Text speichern, verketten, durchsuchen.',
      blocks: [
        { type: 'text', md:
`\`std::string\` aus \`<string>\` verwaltet Text beliebiger Länge selbst — kein manuelles Speichermanagement, keine feste Größe.` },
        { type: 'code', code:
`#include <string>

std::string name {"Anna"};
std::string leer {};
std::string wiederholt (5, 'x');   // "xxxxx"

name += " Müller";                 // anhaengen
std::string gruss = "Hallo " + name;` },
        { type: 'text', md:
`### Wichtige Operationen` },
        { type: 'code', code:
`std::string s {"Programmieren"};

s.size();            // 13  (length() ist dasselbe)
s.empty();           // false
s[0];                // 'P'
s.at(0);             // 'P'  - prueft den Index, wirft bei Fehler
s.front();           // 'P'
s.back();            // 'n'
s.substr(0, 7);      // "Program"
s.find("gram");      // 4  - oder std::string::npos, wenn nicht gefunden
s.replace(0, 7, "Codier");
s.push_back('!');
s.clear();` },
        { type: 'warn', md:
`\`s[i]\` prüft den Index **nicht**. Ein Zugriff außerhalb ist undefiniertes Verhalten. \`s.at(i)\` prüft und wirft \`std::out_of_range\` — beim Lernen und Debuggen die sicherere Wahl.` },
        { type: 'text', md:
`### Vergleichen und Suchen` },
        { type: 'code', code:
`std::string a {"apfel"};
std::string b {"banane"};

if (a == b)  { }          // Inhaltsvergleich - anders als bei char*
if (a <  b)  { }          // lexikografisch: "apfel" < "banane"

if (s.find("gram") != std::string::npos)
{
    std::cout << "gefunden\\n";
}` },
        { type: 'tip', md:
`Für Funktionsparameter, die einen String nur **lesen**, ist \`std::string_view\` noch besser als \`const std::string&\`: Es funktioniert ohne Kopie auch mit String-Literalen und Teilstrings.` }
      ],
      quiz: [
        {
          q: 'Was liefert `s.find("xyz")`, wenn nichts gefunden wird?',
          options: ['-1', '0', 'std::string::npos', 'Es wirft eine Exception'],
          answer: 2,
          why: 'npos ist ein sehr großer unsigned Wert. Prüfe deshalb immer gegen std::string::npos, nicht gegen -1.'
        },
        {
          q: 'Was ist der Unterschied zwischen `s[10]` und `s.at(10)` bei einem String der Länge 5?',
          options: [
            'Kein Unterschied.',
            's[10] ist undefiniertes Verhalten, s.at(10) wirft std::out_of_range.',
            'Beide werfen eine Exception.',
            's.at(10) gibt 0 zurück.'
          ],
          answer: 1,
          why: 'operator[] verzichtet aus Performancegründen auf die Prüfung. at() prüft und meldet den Fehler sauber.'
        }
      ]
    },

    {
      id: 'l7-2',
      title: 'std::vector',
      summary: 'Das dynamische Array – der Standardcontainer in C++.',
      blocks: [
        { type: 'text', md:
`\`std::vector\` ist ein Array, das seine Größe zur Laufzeit ändern kann. Es liegt zusammenhängend im Speicher und ist deshalb schnell. **Im Zweifel ist Vector der richtige Container.**` },
        { type: 'code', code:
`#include <vector>

std::vector<int> zahlen {3, 1, 4, 1, 5};
std::vector<int> leer {};
std::vector<int> zehnNullen (10);        // 10 Elemente, alle 0
std::vector<std::string> namen {"Ida", "Ben"};` },
        { type: 'warn', md:
`Achte auf den Unterschied: \`std::vector<int> v (10);\` erzeugt **10 Nullen**, \`std::vector<int> v {10};\` erzeugt **ein Element mit dem Wert 10**. Runde Klammern beschreiben die Größe, geschweifte den Inhalt.` },
        { type: 'text', md:
`### Wichtige Operationen` },
        { type: 'code', code:
`std::vector<int> v {1, 2, 3};

v.push_back(4);          // hinten anhaengen -> {1,2,3,4}
v.pop_back();            // letztes entfernen
v.size();                // Anzahl Elemente
v.empty();               // true, wenn leer
v[0];                    // Zugriff ohne Pruefung
v.at(0);                 // Zugriff mit Pruefung
v.front();  v.back();    // erstes / letztes Element
v.clear();               // alle Elemente loeschen
v.insert(v.begin(), 0);  // vorne einfuegen (langsam - alles rueckt nach)
v.erase(v.begin());      // erstes Element loeschen` },
        { type: 'text', md:
`### Durchlaufen

Drei Varianten, je nachdem ob du den Index brauchst:` },
        { type: 'code', code:
`for (const auto& x : v)                       // Standardwahl
    std::cout << x << ' ';

for (std::size_t i {0}; i < v.size(); ++i)    // wenn du den Index brauchst
    std::cout << i << ": " << v[i] << '\\n';

for (auto& x : v)                              // zum Aendern
    x *= 2;` },
        { type: 'warn', md:
`\`v.size()\` liefert einen **unsigned** Typ. Vergleichst du ihn mit einem \`int\`, warnt der Compiler — und bei einem leeren Vektor ist \`v.size() - 1\` nicht \`-1\`, sondern eine riesige Zahl. Nimm \`std::size_t\` für Indizes.` },
        { type: 'tip', md:
`Weißt du vorab ungefähr, wie viele Elemente kommen, spar dir die Umkopiererei mit \`v.reserve(1000);\`. Das ändert die Größe nicht, reserviert aber schon den Platz.` }
      ],
      quiz: [
        {
          q: 'Wie viele Elemente hat `std::vector<int> v(5);`?',
          options: ['0', '1 (mit Wert 5)', '5 (alle 0)', 'Undefiniert'],
          answer: 2,
          why: 'Runde Klammern = Größenangabe: 5 wertinitialisierte Elemente. Mit {5} wäre es genau ein Element mit dem Wert 5.'
        },
        {
          q: 'Was ist bei einem leeren Vektor `v` das Problem an `for (int i = 0; i <= v.size() - 1; ++i)`?',
          options: [
            'Nichts.',
            'v.size() - 1 läuft bei unsigned auf einen riesigen Wert um – die Schleife greift ins Leere.',
            'i müsste double sein.',
            'size() gibt es nicht.'
          ],
          answer: 1,
          why: '0 - 1 ergibt bei unsigned den maximalen Wert. Die Schleife läuft weit über das Ende hinaus. Schreib besser i < v.size().'
        }
      ]
    },

    {
      id: 'l7-3',
      title: 'Arrays, std::array & assoziative Container',
      summary: 'Feste Größen, C-Arrays und map/set.',
      blocks: [
        { type: 'text', md:
`### C-Style-Arrays

Das eingebaute Array hat eine feste, zur Compilezeit bekannte Größe. Es kennt seine eigene Länge nicht und "zerfällt" bei der Übergabe an eine Funktion zu einem Zeiger.` },
        { type: 'code', code:
`int werte[5] {1, 2, 3, 4, 5};
int leer[3] {};             // alle 0

std::cout << werte[0];
// werte[7] = 1;            // ausserhalb -> undefiniertes Verhalten` },
        { type: 'text', md:
`### std::array

Gleiche feste Größe, aber mit Größenwissen, \`.at()\` und Kompatibilität zu allen Algorithmen — es gibt kaum einen Grund, stattdessen ein rohes Array zu nehmen.` },
        { type: 'code', code:
`#include <array>

std::array<int, 5> a {1, 2, 3, 4, 5};

a.size();       // 5 - kennt sich selbst
a.at(2);        // geprueft
for (const auto& x : a) { }   // funktioniert direkt` },
        { type: 'text', md:
`### std::map – Schlüssel-Wert-Paare

\`std::map\` bildet Schlüssel auf Werte ab und hält sie sortiert. Zugriff und Einfügen kosten logarithmische Zeit.` },
        { type: 'code', code:
`#include <map>

std::map<std::string, int> alter {
    {"Anna", 17},
    {"Ben", 21}
};

alter["Clara"] = 19;              // einfuegen oder ueberschreiben
std::cout << alter["Anna"];       // 17

if (alter.count("Ben"))           // Existenz pruefen
    std::cout << "Ben ist bekannt\\n";

for (const auto& [name, jahre] : alter)      // Structured Bindings (C++17)
    std::cout << name << ": " << jahre << '\\n';` },
        { type: 'warn', md:
`\`alter["Unbekannt"]\` **legt den Eintrag an** (mit Wert 0), statt einen Fehler zu melden. Willst du nur nachsehen, nimm \`alter.find(k)\` oder \`alter.contains(k)\` (C++20).` },
        { type: 'text', md:
`### std::set – Menge ohne Duplikate` },
        { type: 'code', code:
`#include <set>

std::set<int> zahlen {3, 1, 4, 1, 5};   // -> {1, 3, 4, 5}, sortiert, ohne Duplikat

zahlen.insert(9);
zahlen.count(4);      // 1 = enthalten` },
        { type: 'info', md:
`Die \`unordered_\`-Varianten (\`unordered_map\`, \`unordered_set\`) nutzen eine Hashtabelle: im Schnitt schneller, dafür unsortiert. Brauchst du keine Reihenfolge, sind sie meist die bessere Wahl.` }
      ],
      quiz: [
        {
          q: 'Was passiert bei `m["fehlt"]` auf einer std::map, die diesen Schlüssel nicht hat?',
          options: [
            'Es wirft eine Exception.',
            'Der Eintrag wird mit wertinitialisiertem Wert neu angelegt.',
            'Das Programm stürzt ab.',
            'Es gibt -1 zurück.'
          ],
          answer: 1,
          why: 'operator[] legt fehlende Schlüssel automatisch an. Zum reinen Nachschlagen nimm find() oder contains().'
        },
        {
          q: 'Was enthält `std::set<int> s {5, 2, 5, 1};` in welcher Reihenfolge?',
          options: ['{5, 2, 5, 1}', '{1, 2, 5}', '{5, 2, 1}', '{1, 2, 5, 5}'],
          answer: 1,
          why: 'Ein set speichert jeden Wert genau einmal und hält ihn sortiert.'
        }
      ]
    },

    {
      id: 'l7-4',
      title: 'Iteratoren & <algorithm>',
      summary: 'Fertige Bausteine statt handgeschriebener Schleifen.',
      blocks: [
        { type: 'text', md:
`Ein **Iterator** zeigt auf ein Element in einem Container. \`begin()\` liefert den Iterator auf das erste Element, \`end()\` auf die Position **hinter** dem letzten — also nicht auf ein gültiges Element.` },
        { type: 'code', code:
`std::vector<int> v {1, 2, 3};

for (auto it {v.begin()}; it != v.end(); ++it)
{
    std::cout << *it << ' ';    // * dereferenziert wie beim Zeiger
}` },
        { type: 'text', md:
`### Die Standardalgorithmen

\`<algorithm>\` liefert Bausteine, die auf jedem Container mit Iteratoren arbeiten. Sie sind kürzer, getestet und meist schneller als eine handgeschriebene Schleife.` },
        { type: 'code', code:
`#include <algorithm>
#include <numeric>

std::vector<int> v {5, 3, 9, 1};

std::sort(v.begin(), v.end());                       // {1, 3, 5, 9}
std::reverse(v.begin(), v.end());                    // {9, 5, 3, 1}

auto it = std::find(v.begin(), v.end(), 5);
if (it != v.end())
    std::cout << "gefunden an Position " << (it - v.begin());

int summe = std::accumulate(v.begin(), v.end(), 0);
int groesstes = *std::max_element(v.begin(), v.end());
int anzahl = std::count(v.begin(), v.end(), 3);` },
        { type: 'text', md:
`### Mit eigenem Kriterium

Viele Algorithmen haben eine \`_if\`-Variante, der du eine Bedingung als Lambda mitgibst:` },
        { type: 'code', code:
`// absteigend sortieren
std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });

// erste gerade Zahl finden
auto gerade = std::find_if(v.begin(), v.end(),
                           [](int x) { return x % 2 == 0; });

// alle Zahlen < 3 entfernen (erase-remove-Idiom)
v.erase(std::remove_if(v.begin(), v.end(),
                       [](int x) { return x < 3; }),
        v.end());` },
        { type: 'warn', md:
`\`std::remove_if\` **löscht nichts** — es schiebt die zu behaltenden Elemente nach vorne und liefert das neue logische Ende. Erst das anschließende \`erase\` entfernt den Rest wirklich. Ab C++20 gibt es dafür einfacher \`std::erase_if(v, bedingung);\`.` },
        { type: 'tip', md:
`Ab C++20 kannst du dir das \`begin()/end()\`-Paar oft sparen: \`std::ranges::sort(v);\` macht dasselbe wie \`std::sort(v.begin(), v.end());\`.` }
      ],
      quiz: [
        {
          q: 'Worauf zeigt `v.end()`?',
          options: [
            'Auf das letzte Element',
            'Auf die Position hinter dem letzten Element',
            'Auf nullptr',
            'Auf das erste Element'
          ],
          answer: 1,
          why: 'end() markiert das Ende des Bereichs. Es zu dereferenzieren ist undefiniertes Verhalten – deshalb prüft man immer it != v.end().'
        },
        {
          q: 'Was macht `std::remove_if` allein?',
          options: [
            'Es löscht die passenden Elemente.',
            'Es verschiebt die zu behaltenden nach vorne und gibt das neue Ende zurück; die Größe bleibt gleich.',
            'Es sortiert den Container.',
            'Es gibt die Anzahl der Treffer zurück.'
          ],
          answer: 1,
          why: 'Algorithmen kennen nur Iteratoren, nicht den Container – sie können ihn nicht verkleinern. Deshalb das erase-remove-Idiom.'
        }
      ]
    }
  ]
});
