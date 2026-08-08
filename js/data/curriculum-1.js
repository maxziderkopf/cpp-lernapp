/* Lehrplan Teil 1 – Kapitel 1 bis 4
   Aufbau des Lernpfads angelehnt an die Kapitelreihenfolge von learncpp.com.
   Texte, Beispiele und Aufgaben sind eigenständig formuliert.

   Block-Typen: text | code | tip | warn | info
   text unterstützt: **fett**, `code`, Zeilen mit "- " werden zur Liste,
   Absätze werden durch Leerzeilen getrennt.
*/
window.CURRICULUM = window.CURRICULUM || [];

window.CURRICULUM.push({
  id: 'ch1',
  icon: '🚀',
  title: 'Erste Schritte',
  subtitle: 'Vom leeren Editor zum laufenden Programm',
  lessons: [

    {
      id: 'l1-1',
      title: 'Dein erstes Programm',
      summary: 'Aufbau von main(), #include und die erste Ausgabe.',
      blocks: [
        { type: 'text', md:
`Ein C++-Programm ist reiner Text, den ein **Compiler** in Maschinencode übersetzt. Jedes ausführbare Programm braucht genau einen Startpunkt: die Funktion \`main\`. Sie wird vom Betriebssystem aufgerufen, wenn du das Programm startest.` },
        { type: 'code', caption: 'Das kleinstmögliche vollständige Programm mit Ausgabe.', code:
`#include <iostream>   // bindet die Ein-/Ausgabe-Bibliothek ein

int main()             // Startpunkt jedes Programms
{
    std::cout << "Hallo C++!\\n";
    return 0;          // 0 bedeutet: alles hat geklappt
}` },
        { type: 'text', md:
`Zeile für Zeile:

- \`#include <iostream>\` ist eine **Präprozessor-Direktive**. Sie kopiert die Deklarationen der Ein-/Ausgabe-Bibliothek in deine Datei, bevor der Compiler loslegt.
- \`int main()\` deklariert eine Funktion namens \`main\`, die einen \`int\` zurückgibt.
- Die geschweiften Klammern \`{ }\` umschließen den **Funktionskörper**.
- \`std::cout << ...\` schickt Text auf die Standardausgabe.
- \`return 0;\` beendet das Programm mit dem Statuscode 0 ("kein Fehler").` },
        { type: 'tip', md:
`In \`main\` — und **nur** dort — darfst du \`return 0;\` weglassen. Der Compiler ergänzt es automatisch. In jeder anderen Funktion mit Rückgabetyp wäre das ein Fehler.` },
        { type: 'text', md:
`### Kompilieren und starten

Speichere die Datei als \`main.cpp\` und übersetze sie in der Kommandozeile:` },
        { type: 'code', lang: 'bash', code:
`g++ -std=c++20 -Wall -Wextra main.cpp -o programm
./programm` },
        { type: 'info', md:
`\`-Wall -Wextra\` schaltet zusätzliche Warnungen ein. Gewöhn dir das von Anfang an an — die meisten Anfängerfehler meldet der Compiler dann direkt, statt dass du sie später mühsam suchst.` }
      ],
      quiz: [
        {
          q: 'Welche Funktion ruft das Betriebssystem beim Start eines C++-Programms auf?',
          options: ['start()', 'main()', 'init()', 'program()'],
          answer: 1,
          why: 'main() ist der festgelegte Einstiegspunkt. Es darf genau eine davon im gesamten Programm geben.'
        },
        {
          q: 'Was macht `#include <iostream>`?',
          options: [
            'Es startet die Konsole.',
            'Es macht dem Compiler u. a. std::cout und std::cin bekannt.',
            'Es übersetzt das Programm.',
            'Es reserviert Speicher für Ein- und Ausgabe.'
          ],
          answer: 1,
          why: 'Der Präprozessor fügt den Inhalt des Headers ein — danach kennt der Compiler die Namen std::cout, std::cin usw.'
        },
        {
          q: 'Was gibt dieses Programm aus?',
          code: `#include <iostream>\nint main()\n{\n    std::cout << "A";\n    std::cout << "B";\n}`,
          options: ['A B', 'AB', 'A\\nB', 'Nichts – return fehlt'],
          answer: 1,
          why: 'Es wird nur genau das ausgegeben, was du schickst. Ohne "\\n" oder Leerzeichen landen A und B direkt nebeneinander. Das fehlende return ist in main erlaubt.'
        }
      ]
    },

    {
      id: 'l1-2',
      title: 'Anweisungen, Blöcke & Kommentare',
      summary: 'Semikolon, geschweifte Klammern und wie du Code dokumentierst.',
      blocks: [
        { type: 'text', md:
`Eine **Anweisung** (statement) ist der kleinste ausführbare Baustein und endet mit einem Semikolon. Mehrere Anweisungen fasst du mit \`{ }\` zu einem **Block** zusammen.` },
        { type: 'code', code:
`int main()
{
    int a = 5;          // Anweisung
    int b = a * 2;      // Anweisung

    {                   // eigener Block
        int c = b + 1;  // c lebt nur in diesem Block
        std::cout << c;
    }                   // hier wird c zerstört

    return 0;
}` },
        { type: 'text', md:
`### Kommentare

C++ kennt zwei Formen:

- \`// Zeilenkommentar\` — gilt bis zum Zeilenende.
- \`/* Blockkommentar */\` — kann über mehrere Zeilen gehen, lässt sich aber **nicht verschachteln**.` },
        { type: 'code', code:
`// Berechnet den Mittelwert zweier Messwerte
double mittel = (a + b) / 2.0;

/* Diese Variante war zu langsam:
   double mittel = summe(a, b) / 2.0;
*/` },
        { type: 'warn', md:
`Gute Kommentare erklären **warum**, nicht **was**. \`i = i + 1; // erhöhe i um 1\` ist wertlos — das steht schon im Code. \`// +1, weil der Index bei 1 beginnt\` hilft dagegen wirklich.` },
        { type: 'text', md:
`### Whitespace

Leerzeichen, Tabs und Zeilenumbrüche sind für den Compiler (fast) egal. Das Folgende ist gültig, aber unlesbar — Formatierung ist reine Höflichkeit gegenüber dem nächsten Menschen:` },
        { type: 'code', code:
`int main(){int x=1;if(x>0){std::cout<<"positiv";}return 0;}` }
      ],
      quiz: [
        {
          q: 'Welche Aussage über Blockkommentare ist richtig?',
          options: [
            'Sie dürfen beliebig verschachtelt werden.',
            'Sie können nicht verschachtelt werden – das erste */ beendet den Kommentar.',
            'Sie funktionieren nur außerhalb von Funktionen.',
            'Sie müssen mit einem Semikolon enden.'
          ],
          answer: 1,
          why: 'Ein /* wird durch das nächste */ geschlossen. Ein inneres /* wird ignoriert, das erste */ beendet alles – häufige Fehlerquelle beim Auskommentieren.'
        },
        {
          q: 'Wie lange existiert die Variable `c` in diesem Code?',
          code: `{\n    int b = 2;\n    {\n        int c = b + 1;\n    }\n    // hier\n}`,
          options: [
            'Bis zum Ende von main',
            'Nur bis zur schließenden Klammer ihres inneren Blocks',
            'Bis zum Programmende',
            'Sie existiert gar nicht'
          ],
          answer: 1,
          why: 'Lokale Variablen leben bis zum Ende des Blocks, in dem sie deklariert wurden. Danach ist der Name nicht mehr sichtbar und das Objekt zerstört.'
        }
      ]
    },

    {
      id: 'l1-3',
      title: 'Ausgabe mit std::cout',
      summary: 'Verkettung mit <<, Zeilenumbrüche und häufige Fehler.',
      blocks: [
        { type: 'text', md:
`\`std::cout\` ist ein Objekt, das für die Standardausgabe steht. Mit dem Operator \`<<\` schiebst du Werte hinein. Weil \`<<\` das Stream-Objekt zurückgibt, kannst du beliebig viele Werte verketten.` },
        { type: 'code', code:
`#include <iostream>

int main()
{
    int alter = 17;
    double gewicht = 63.5;

    std::cout << "Alter: " << alter << ", Gewicht: " << gewicht << " kg\\n";
    std::cout << "Summe: " << (3 + 4) << '\\n';
}` },
        { type: 'text', md:
`### \`\\n\` oder \`std::endl\`?

Beide erzeugen einen Zeilenumbruch. \`std::endl\` **leert zusätzlich den Ausgabepuffer**, was Rechenzeit kostet. In Schleifen mit vielen Ausgaben ist das spürbar langsam.` },
        { type: 'tip', md:
`Nimm im Zweifel \`'\\n'\`. \`std::endl\` brauchst du nur, wenn die Ausgabe wirklich sofort sichtbar sein muss — etwa kurz vor einem möglichen Absturz oder bei Fortschrittsanzeigen.` },
        { type: 'text', md:
`### Der häufigste Anfängerfehler

Die Operatoren zeigen in die Richtung, in die die Daten fließen. Bei der Ausgabe fließen sie **in** \`cout\` hinein: \`std::cout << wert\`. Ein \`>>\` an dieser Stelle ist ein Compilerfehler.` },
        { type: 'code', code:
`std::cout << "richtig\\n";   // OK
// std::cout >> "falsch";    // Fehler: falsche Richtung` },
        { type: 'info', md:
`Fehlermeldungen ausgeben solltest du über \`std::cerr\`. Dieser Stream ist ungepuffert und lässt sich in der Konsole getrennt umleiten.` }
      ],
      quiz: [
        {
          q: 'Was ist der praktische Unterschied zwischen `\\n` und `std::endl`?',
          options: [
            'Es gibt keinen.',
            'std::endl bricht die Zeile um und leert zusätzlich den Puffer (langsamer).',
            '\\n funktioniert nur unter Windows.',
            'std::endl schreibt zwei Zeilenumbrüche.'
          ],
          answer: 1,
          why: 'Beide brechen die Zeile um. std::endl ruft zusätzlich flush() auf – in Schleifen ein messbarer Performance-Verlust.'
        },
        {
          q: 'Was gibt dieser Code aus?',
          code: `int x = 2;\nstd::cout << "x" << x << "x\\n";`,
          options: ['x 2 x', 'x2x', 'xx2', 'x2 x'],
          answer: 1,
          why: 'cout fügt niemals selbst Leerzeichen ein. Ausgegeben wird exakt: das Zeichen x, der Wert 2, das Zeichen x.'
        }
      ]
    },

    {
      id: 'l1-4',
      title: 'Eingabe mit std::cin',
      summary: 'Werte einlesen, Whitespace-Verhalten und fehlgeschlagene Eingaben.',
      blocks: [
        { type: 'text', md:
`\`std::cin\` liest von der Standardeingabe. Der Operator \`>>\` zieht Daten **aus** dem Stream **in** deine Variable.` },
        { type: 'code', code:
`#include <iostream>

int main()
{
    std::cout << "Wie alt bist du? ";
    int alter{};
    std::cin >> alter;

    std::cout << "In 10 Jahren bist du " << alter + 10 << ".\\n";
}` },
        { type: 'text', md:
`### Whitespace wird übersprungen

\`>>\` überliest führende Leerzeichen, Tabs und Zeilenumbrüche und stoppt beim **nächsten** Whitespace. Für ein einzelnes Wort ist das ideal — für eine ganze Zeile nicht.` },
        { type: 'code', code:
`std::string name{};
std::cin >> name;              // "Anna Müller" -> name == "Anna"

std::getline(std::cin, name);  // liest die komplette Zeile inkl. Leerzeichen` },
        { type: 'warn', md:
`Mischst du \`>>\` und \`std::getline\`, bleibt der Zeilenumbruch der vorherigen Eingabe im Puffer stehen — \`getline\` liefert dann sofort einen leeren String. Abhilfe:

\`std::cin >> std::ws;\` direkt vor dem \`getline\` verwirft den wartenden Whitespace.` },
        { type: 'text', md:
`### Wenn die Eingabe nicht passt

Tippt der Nutzer \`abc\`, obwohl ein \`int\` erwartet wird, geht \`cin\` in den **Fehlerzustand**. Die Variable bleibt auf 0 und jede weitere Eingabe wird stillschweigend ignoriert, bis du den Zustand zurücksetzt.` },
        { type: 'code', code:
`#include <iostream>
#include <limits>

int zahlEinlesen()
{
    int wert{};
    while (!(std::cin >> wert))
    {
        std::cin.clear();  // Fehlerflag zuruecksetzen
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\\n');
        std::cout << "Bitte eine ganze Zahl eingeben: ";
    }
    return wert;
}` }
      ],
      quiz: [
        {
          q: 'Der Nutzer tippt `Max Mustermann`. Was steht danach in `name`?',
          code: `std::string name{};\nstd::cin >> name;`,
          options: ['"Max Mustermann"', '"Max"', '"Mustermann"', 'Leerer String'],
          answer: 1,
          why: '>> stoppt beim ersten Whitespace. Für die ganze Zeile brauchst du std::getline(std::cin, name).'
        },
        {
          q: 'Was passiert, wenn `std::cin >> zahl` auf ungültige Eingabe trifft?',
          options: [
            'Das Programm stürzt ab.',
            'cin geht in den Fehlerzustand; ohne clear() und ignore() werden alle weiteren Eingaben übersprungen.',
            'Die Variable bekommt einen Zufallswert.',
            'cin fragt automatisch erneut nach.'
          ],
          answer: 1,
          why: 'Das failbit wird gesetzt. Solange es gesetzt ist, sind alle weiteren >>-Operationen wirkungslos – daher clear() plus ignore().'
        }
      ]
    },

    {
      id: 'l1-5',
      title: 'Wie aus Code ein Programm wird',
      summary: 'Präprozessor, Compiler, Linker – und warum welche Fehler wann auftreten.',
      blocks: [
        { type: 'text', md:
`Der Weg vom Quelltext zum Programm hat drei Stufen. Wenn du weißt, welche Stufe gerade meckert, findest du Fehler deutlich schneller.` },
        { type: 'text', md:
`**1. Präprozessor** — bearbeitet alle Zeilen mit \`#\`. Er fügt \`#include\`-Dateien ein, ersetzt Makros und wertet \`#ifdef\` aus. Ergebnis ist eine einzige große Textdatei ("translation unit").

**2. Compiler** — prüft Syntax und Typen und erzeugt aus jeder \`.cpp\` eine Objektdatei (\`.o\` / \`.obj\`). Hier entstehen Meldungen wie *"expected ';'"* oder *"'x' was not declared in this scope"*.

**3. Linker** — fügt alle Objektdateien und Bibliotheken zu einer ausführbaren Datei zusammen. Typische Meldung: *"undefined reference to ..."* — die Funktion war zwar **deklariert**, aber nirgends **definiert**.` },
        { type: 'code', lang: 'bash', code:
`g++ -E main.cpp -o main.i     # nur Praeprozessor
g++ -c main.cpp -o main.o     # kompilieren, nicht linken
g++ main.o hilfe.o -o app     # linken` },
        { type: 'info', md:
`Merksatz zur Fehlersuche:

- **"not declared in this scope"** → Compiler. Ein \`#include\` fehlt oder der Name ist falsch geschrieben.
- **"undefined reference"** → Linker. Der Funktionskörper fehlt, oder eine \`.cpp\`-Datei wurde nicht mitkompiliert.` },
        { type: 'text', md:
`### Die One Definition Rule

Jede Funktion und jede Variable darf im gesamten Programm **genau eine Definition** haben. Deklarationen (also Ankündigungen ohne Körper) dürfen dagegen beliebig oft vorkommen — genau deshalb schreibt man Deklarationen in Header-Dateien und Definitionen in \`.cpp\`-Dateien.` }
      ],
      quiz: [
        {
          q: 'Du bekommst "undefined reference to `berechne(int)`". Welche Stufe meldet das?',
          options: ['Präprozessor', 'Compiler', 'Linker', 'Betriebssystem'],
          answer: 2,
          why: 'Der Compiler war zufrieden – die Deklaration existierte. Erst der Linker sucht den Funktionskörper und findet ihn nicht.'
        },
        {
          q: 'Was macht der Präprozessor mit `#include <vector>`?',
          options: [
            'Er lädt die Bibliothek zur Laufzeit.',
            'Er ersetzt die Zeile durch den Inhalt der Header-Datei.',
            'Er teilt dem Linker mit, welche Bibliothek er braucht.',
            'Er prüft, ob std::vector korrekt benutzt wird.'
          ],
          answer: 1,
          why: '#include ist reines Textersetzen, bevor der Compiler den Code überhaupt sieht.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch2',
  icon: '🔢',
  title: 'Variablen & Datentypen',
  subtitle: 'Werte speichern – und den passenden Typ wählen',
  lessons: [

    {
      id: 'l2-1',
      title: 'Variablen & Initialisierung',
      summary: 'Deklarieren, initialisieren und warum {} die beste Wahl ist.',
      blocks: [
        { type: 'text', md:
`Eine Variable ist ein benannter Speicherbereich mit festem Typ. Der Typ steht **vor** dem Namen und ist nach der Deklaration unveränderlich — C++ ist statisch typisiert.` },
        { type: 'code', code:
`int    anzahl = 5;      // Kopier-Initialisierung
int    breite( 8 );      // Direkt-Initialisierung
int    hoehe { 12 };     // Listen-Initialisierung  <- bevorzugt
int    zaehler {};       // Wert-Initialisierung -> 0
int    muell;            // NICHT initialisiert -> undefinierter Wert!` },
        { type: 'warn', md:
`Eine uninitialisierte lokale Variable enthält **irgendwas** — was gerade im Speicher stand. Sie zu lesen ist *undefiniertes Verhalten*: Das Programm darf abstürzen, Unsinn liefern oder zufällig funktionieren. Initialisiere immer.` },
        { type: 'text', md:
`### Warum \`{ }\`?

Die geschweiften Klammern verbieten **verlustbehaftete Umwandlungen**. Ein Fehler, den die anderen Formen stillschweigend durchwinken:` },
        { type: 'code', code:
`double preis = 9.99;

int a = preis;    // kompiliert, a == 9  (Nachkommastellen weg, evtl. nur Warnung)
int b { preis };  // FEHLER - der Compiler stoppt dich` },
        { type: 'text', md:
`### Mehrere Variablen

Erlaubt, aber fehleranfällig — der Typ gilt pro Variable neu, und \`*\` bzw. \`&\` binden an den Namen:` },
        { type: 'code', code:
`int x{1}, y{2};      // beide int - OK, aber lieber je eine Zeile
int* p, q;           // ACHTUNG: p ist int*, q ist nur int!` },
        { type: 'tip', md:
`Deklariere Variablen **so spät wie möglich** — direkt dort, wo du sie zum ersten Mal brauchst. Das hält ihren Gültigkeitsbereich klein und macht den Code lesbarer.` }
      ],
      quiz: [
        {
          q: 'Welche Zeile lehnt der Compiler ab?',
          code: `double d = 3.7;\nint a = d;\nint b { d };\nint c ( d );`,
          options: ['int a = d;', 'int b { d };', 'int c ( d );', 'Keine – alle sind gültig'],
          answer: 1,
          why: 'Nur die Listen-Initialisierung mit {} verbietet die verengende Umwandlung double -> int. Die anderen kürzen still auf 3 ab.'
        },
        {
          q: 'Was ist der Wert von `n` nach `int n{};`?',
          options: ['Undefiniert', '0', '-1', 'Das kompiliert nicht'],
          answer: 1,
          why: 'Leere geschweifte Klammern bewirken Wert-Initialisierung: bei eingebauten Typen also 0.'
        },
        {
          q: 'Welchen Typ hat `q` in `int* p, q;`?',
          options: ['int*', 'int', 'Beide sind int*', 'Fehler beim Kompilieren'],
          answer: 1,
          why: 'Der Stern gehört zum Deklarator, nicht zum Basistyp. Nur p ist ein Zeiger. Deshalb: eine Deklaration pro Zeile.'
        }
      ]
    },

    {
      id: 'l2-2',
      title: 'Ganzzahlen',
      summary: 'int, long, unsigned – Größen, Grenzen und Überlauf.',
      blocks: [
        { type: 'text', md:
`C++ garantiert nur **Mindestgrößen**, keine exakten. Auf typischen 64-Bit-Systemen gilt:

- \`short\` — mindestens 16 Bit
- \`int\` — mindestens 16 Bit, praktisch fast immer 32 Bit
- \`long\` — mindestens 32 Bit
- \`long long\` — mindestens 64 Bit` },
        { type: 'code', code:
`#include <cstdint>

std::int32_t genau32 {100};   // garantiert 32 Bit
std::int64_t gross {9'000'000'000};  // Ziffern-Trennzeichen ab C++14

std::cout << sizeof(int) << " Bytes\\n";` },
        { type: 'text', md:
`### signed und unsigned

Ohne Zusatz sind Ganzzahltypen **vorzeichenbehaftet**. \`unsigned\` verdoppelt den positiven Bereich, kann dafür nichts Negatives darstellen — und rechnet bei Unterschreitung im Kreis:` },
        { type: 'code', code:
`unsigned int u {0};
u = u - 1;
std::cout << u;   // 4294967295 (bei 32 Bit) - kein Fehler, sondern Umlauf` },
        { type: 'warn', md:
`Vermeide \`unsigned\` für normale Zahlen. Der gefährlichste Fall ist der Vergleich: In \`if (i < v.size())\` wird ein \`int i\` in einen unsigned Typ umgewandelt — ein negatives \`i\` wird dabei zu einer riesigen positiven Zahl und die Bedingung ist unerwartet wahr.` },
        { type: 'text', md:
`### Überlauf bei signed

Wird der Wertebereich eines **signed** Typs überschritten, ist das *undefiniertes Verhalten* — nicht etwa ein garantierter Umlauf. Der Compiler darf darauf aufbauend Code wegoptimieren.` },
        { type: 'code', code:
`#include <limits>

int max = std::numeric_limits<int>::max();
std::cout << max << '\\n';    // 2147483647
// max + 1 -> undefiniertes Verhalten!` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code auf einem System mit 32-Bit-int aus?',
          code: `unsigned int u{3};\nstd::cout << u - 5;`,
          options: ['-2', '4294967294', '0', 'Laufzeitfehler'],
          answer: 1,
          why: 'Unsigned-Arithmetik rechnet modulo 2^32. 3 - 5 läuft um zu 2^32 - 2. Definiertes, aber selten gewünschtes Verhalten.'
        },
        {
          q: 'Welche Aussage über signed-Überlauf stimmt?',
          options: [
            'Er läuft garantiert auf den kleinsten Wert um.',
            'Er ist undefiniertes Verhalten.',
            'Der Compiler wirft immer eine Exception.',
            'Das Ergebnis ist immer 0.'
          ],
          answer: 1,
          why: 'Nur unsigned-Typen haben garantierten Umlauf. Bei signed ist Überlauf UB – der Compiler darf beliebigen Code erzeugen.'
        }
      ]
    },

    {
      id: 'l2-3',
      title: 'Gleitkommazahlen',
      summary: 'float, double und warum 0.1 + 0.2 nicht 0.3 ist.',
      blocks: [
        { type: 'text', md:
`Für Kommazahlen gibt es \`float\` (meist 32 Bit, ~7 signifikante Stellen), \`double\` (meist 64 Bit, ~15 Stellen) und \`long double\`. **Nimm im Zweifel \`double\`** — \`float\` spart Speicher, verliert aber schnell Genauigkeit.` },
        { type: 'code', code:
`double d {3.14};      // Literal ohne Suffix ist double
float  f {3.14f};      // Suffix f -> float
double e {1.6e-19};    // Exponentialschreibweise` },
        { type: 'text', md:
`### Das Genauigkeitsproblem

Gleitkommazahlen werden binär gespeichert. \`0.1\` lässt sich im Binärsystem genauso wenig exakt darstellen wie \`1/3\` im Dezimalsystem — es entstehen winzige Rundungsfehler.` },
        { type: 'code', code:
`#include <iostream>
#include <iomanip>

int main()
{
    std::cout << std::setprecision(20);
    std::cout << 0.1 + 0.2 << '\\n';   // 0.30000000000000004441
    std::cout << (0.1 + 0.2 == 0.3);   // 0  -> also FALSCH!
}` },
        { type: 'warn', md:
`Vergleiche Gleitkommazahlen **nie** mit \`==\`. Prüfe stattdessen, ob der Abstand klein genug ist.` },
        { type: 'code', code:
`#include <cmath>

bool fastGleich(double a, double b, double toleranz = 1e-9)
{
    return std::abs(a - b) <= toleranz;
}` },
        { type: 'tip', md:
`Für Geldbeträge nimm keine \`double\`, sondern rechne in Cent als \`long long\`. So gibt es keine Rundungsfehler bei Beträgen.` }
      ],
      quiz: [
        {
          q: 'Was gibt `std::cout << (0.1 + 0.2 == 0.3);` aus?',
          options: ['1', '0', 'true', 'Compilerfehler'],
          answer: 1,
          why: 'Die Summe ist minimal größer als 0.3. Der Vergleich ist false, und cout gibt bool standardmäßig als 0 aus.'
        },
        {
          q: 'Welchen Typ hat das Literal `3.14`?',
          options: ['float', 'double', 'long double', 'Hängt vom Compiler ab'],
          answer: 1,
          why: 'Gleitkomma-Literale sind ohne Suffix immer double. Für float brauchst du 3.14f.'
        }
      ]
    },

    {
      id: 'l2-4',
      title: 'bool, char und Umwandlungen',
      summary: 'Wahrheitswerte, Zeichen und wie Typen ineinander übergehen.',
      blocks: [
        { type: 'text', md:
`\`bool\` kennt genau zwei Werte: \`true\` und \`false\`. Bei der Ausgabe werden sie standardmäßig als 1 und 0 dargestellt.` },
        { type: 'code', code:
`bool istFertig {true};

std::cout << istFertig << '\\n';                 // 1
std::cout << std::boolalpha << istFertig;        // true` },
        { type: 'text', md:
`### char

Ein \`char\` speichert genau ein Byte, üblicherweise ein ASCII-Zeichen. Intern ist es eine Zahl — \`'A'\` ist 65.` },
        { type: 'code', code:
`char c {'A'};

std::cout << c << '\\n';                    // A
std::cout << static_cast<int>(c) << '\\n';  // 65
std::cout << static_cast<char>(c + 1);      // B` },
        { type: 'warn', md:
`\`'A'\` (einfache Anführungszeichen) ist ein einzelnes Zeichen. \`"A"\` (doppelte) ist ein String aus zwei Bytes: 'A' und dem abschließenden Nullzeichen. Die beiden sind nicht austauschbar.` },
        { type: 'text', md:
`### Implizite Umwandlung

C++ wandelt Typen bei Bedarf automatisch um. Bei "kleinerem → größerem" Typ ist das harmlos, in die andere Richtung droht Datenverlust.` },
        { type: 'code', code:
`int    i {65};
double d = i;      // OK - erweiternd, verlustfrei
char   c = i;      // 'A' - passt hier, aber i = 300 waere Datenmuell
int    n = 3.9;    // 3 - wird abgeschnitten, nicht gerundet!` },
        { type: 'text', md:
`### Explizite Umwandlung

Wenn du eine Umwandlung wirklich willst, schreib sie hin. \`static_cast\` macht die Absicht sichtbar und schaltet die Compiler-Warnung ab:` },
        { type: 'code', code:
`int treffer {7};
int versuche {9};

double quote = static_cast<double>(treffer) / versuche;  // 0.777...
// ohne Cast:   7 / 9  ->  Ganzzahldivision  ->  0` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `int treffer{7};\nint versuche{9};\ndouble q = treffer / versuche;\nstd::cout << q;`,
          options: ['0.777778', '0', '0.8', '1'],
          answer: 1,
          why: 'Beide Operanden sind int, also wird ganzzahlig geteilt: 0. Erst danach wird die 0 in double umgewandelt. Ein static_cast<double> auf einen Operanden löst das.'
        },
        {
          q: 'Was ist der Unterschied zwischen `\'x\'` und `"x"`?',
          options: [
            'Kein Unterschied.',
            "'x' ist ein char (1 Byte), \"x\" ein String-Literal (2 Bytes inkl. Nullzeichen).",
            "'x' ist ein String, \"x\" ein char.",
            'Doppelte Anführungszeichen sind in C++ ungültig.'
          ],
          answer: 1,
          why: "Einfache Anführungszeichen = ein Zeichen. Doppelte = char-Array mit abschließendem '\\0'."
        },
        {
          q: 'Was steht nach `int n = 3.9;` in n?',
          options: ['4', '3', '3.9', 'Compilerfehler'],
          answer: 1,
          why: 'Die Umwandlung double -> int schneidet ab, sie rundet nicht. Zum Runden gibt es std::round aus <cmath>.'
        }
      ]
    },

    {
      id: 'l2-5',
      title: 'const, constexpr und auto',
      summary: 'Werte festschreiben und Typen vom Compiler herleiten lassen.',
      blocks: [
        { type: 'text', md:
`\`const\` markiert eine Variable als nach der Initialisierung unveränderlich. Jeder Schreibversuch ist ein Compilerfehler — kein Laufzeitproblem, sondern eine Garantie.` },
        { type: 'code', code:
`const double pi {3.14159265};
// pi = 3.0;   // FEHLER: assignment of read-only variable

const int maxVersuche {3};   // muss sofort initialisiert werden` },
        { type: 'text', md:
`### constexpr

\`constexpr\` geht weiter: Der Wert muss **zur Compilezeit** feststehen. Damit lässt er sich überall verwenden, wo eine Konstante verlangt wird — etwa als Array-Größe.` },
        { type: 'code', code:
`constexpr int groesse {10};
int werte[groesse];          // OK - groesse ist zur Compilezeit bekannt

int gelesen{};
std::cin >> gelesen;
const int laufzeitWert {gelesen};      // OK: const, aber erst zur Laufzeit
// constexpr int fehler {gelesen};     // FEHLER` },
        { type: 'tip', md:
`Faustregel: Steht der Wert schon beim Kompilieren fest, nimm \`constexpr\`. Steht er erst zur Laufzeit fest, ändert sich danach aber nicht mehr, nimm \`const\`.` },
        { type: 'text', md:
`### auto

\`auto\` lässt den Compiler den Typ aus dem Initialisierer herleiten. Das spart Tipparbeit und verhindert versehentliche Typkonflikte — nützlich vor allem bei langen Container-Typen.` },
        { type: 'code', code:
`auto zahl {42};              // int
auto kommazahl {3.14};       // double
auto text {"Hallo"};         // const char*  (nicht std::string!)

std::vector<std::pair<std::string, int>> daten;
for (const auto& eintrag : daten)   // statt des vollen Typnamens
{
    std::cout << eintrag.first;
}` },
        { type: 'warn', md:
`\`auto\` verwirft \`const\` und Referenzen. \`auto x = meinConstRef;\` erzeugt eine **Kopie** als veränderbaren Wert. Willst du eine Referenz behalten, musst du sie hinschreiben: \`const auto& x = ...\`.` }
      ],
      quiz: [
        {
          q: 'Welche Zeile ist ein Fehler?',
          code: `int n{};\nstd::cin >> n;\nconst int a {n};\nconstexpr int b {n};\nconstexpr int c {5};`,
          options: ['const int a {n};', 'constexpr int b {n};', 'constexpr int c {5};', 'Keine'],
          answer: 1,
          why: 'constexpr verlangt einen zur Compilezeit bekannten Wert. n wird erst zur Laufzeit eingelesen. const ist dagegen zulässig.'
        },
        {
          q: 'Welchen Typ hat `x` in `auto x = "Hallo";`?',
          options: ['std::string', 'const char*', 'char[6]', 'auto'],
          answer: 1,
          why: 'String-Literale sind char-Arrays, die zu const char* zerfallen. Für einen std::string brauchst du das Suffix s oder eine explizite Angabe.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch3',
  icon: '➗',
  title: 'Operatoren',
  subtitle: 'Rechnen, vergleichen, verknüpfen',
  lessons: [

    {
      id: 'l3-1',
      title: 'Arithmetik & Ganzzahldivision',
      summary: 'Die Grundrechenarten und die Falle mit dem /-Operator.',
      blocks: [
        { type: 'text', md:
`Die fünf arithmetischen Operatoren: \`+\`, \`-\`, \`*\`, \`/\` und \`%\` (Rest der Division).` },
        { type: 'code', code:
`std::cout << 7 + 3 << '\\n';    // 10
std::cout << 7 - 3 << '\\n';    // 4
std::cout << 7 * 3 << '\\n';    // 21
std::cout << 7 / 3 << '\\n';    // 2   <- abgeschnitten, nicht gerundet
std::cout << 7 % 3 << '\\n';    // 1   <- Rest` },
        { type: 'warn', md:
`Sind **beide** Operanden Ganzzahlen, führt \`/\` eine Ganzzahldivision durch: Der Rest fällt weg. Ist mindestens einer eine Gleitkommazahl, wird gleitkomma gerechnet.` },
        { type: 'code', code:
`std::cout << 7 / 2   << '\\n';   // 3
std::cout << 7 / 2.0 << '\\n';   // 3.5
std::cout << 7.0 / 2 << '\\n';   // 3.5

int a{7}, b{2};
std::cout << static_cast<double>(a) / b;  // 3.5` },
        { type: 'text', md:
`### Modulo praktisch nutzen

\`%\` funktioniert nur mit Ganzzahlen und ist erstaunlich vielseitig:` },
        { type: 'code', code:
`bool gerade = (n % 2 == 0);          // Teilbarkeit pruefen
int letzteZiffer = n % 10;           // letzte Dezimalstelle
int stunde = (start + dauer) % 24;   // Uhrzeit umlaufen lassen` },
        { type: 'warn', md:
`Division oder Modulo durch **0** ist undefiniertes Verhalten — meist ein sofortiger Absturz. Prüfe den Divisor, bevor du teilst.` }
      ],
      quiz: [
        {
          q: 'Was gibt `std::cout << 17 / 5 << " " << 17 % 5;` aus?',
          options: ['3.4 0', '3 2', '2 3', '3.4 2'],
          answer: 1,
          why: '17/5 ist Ganzzahldivision = 3 (Rest verworfen). 17%5 liefert genau diesen Rest = 2.'
        },
        {
          q: 'Wie berechnest du korrekt den Durchschnitt zweier ints?',
          code: `int a{5}, b{2};`,
          options: [
            'double d = (a + b) / 2;',
            'double d = (a + b) / 2.0;',
            'double d = double(a + b / 2);',
            'int d = (a + b) / 2;'
          ],
          answer: 1,
          why: 'Die 2.0 macht die Rechnung zur Gleitkommadivision: 7 / 2.0 = 3.5. Mit einer glatten 2 käme 3 heraus.'
        }
      ]
    },

    {
      id: 'l3-2',
      title: 'Vergleichs- & Logikoperatoren',
      summary: '==, !=, &&, || und die Kurzschluss-Auswertung.',
      blocks: [
        { type: 'text', md:
`Vergleichsoperatoren liefern immer einen \`bool\`: \`==\`, \`!=\`, \`<\`, \`>\`, \`<=\`, \`>=\`.` },
        { type: 'code', code:
`int alter {17};

bool volljaehrig = (alter >= 18);   // false
bool istSieben  = (alter == 7);      // false
bool nichtSieben = (alter != 7);     // true` },
        { type: 'warn', md:
`\`=\` weist zu, \`==\` vergleicht. \`if (x = 5)\` setzt \`x\` auf 5 und ist danach immer wahr — ein Klassiker. Mit \`-Wall\` warnt der Compiler davor.` },
        { type: 'text', md:
`### Logische Verknüpfung

- \`&&\` — UND: wahr, wenn beide Seiten wahr sind
- \`||\` — ODER: wahr, wenn mindestens eine Seite wahr ist
- \`!\` — NICHT: dreht den Wahrheitswert um` },
        { type: 'code', code:
`bool darfRein = (alter >= 18) && hatAusweis;
bool ermaessigt = istSchueler || istRentner;
bool geschlossen = !istGeoeffnet;` },
        { type: 'text', md:
`### Kurzschluss-Auswertung

C++ wertet \`&&\` und \`||\` von links nach rechts aus und **hört auf, sobald das Ergebnis feststeht**. Bei \`&&\` wird die rechte Seite gar nicht mehr ausgeführt, wenn die linke schon \`false\` ist. Das nutzt man aktiv zur Absicherung:` },
        { type: 'code', code:
`if (index < groesse && daten[index] == gesucht)   // sicher
{
    // daten[index] wird nur geprueft, wenn der Index gueltig ist
}

if (zeiger != nullptr && zeiger->wert > 0)        // sicher` },
        { type: 'warn', md:
`Mathematische Ketten funktionieren nicht wie erwartet: \`if (1 < x < 10)\` wird als \`(1 < x) < 10\` gelesen. Das Ergebnis ist \`true\` oder \`false\`, also 1 oder 0 — und das ist immer kleiner als 10. Richtig ist \`if (x > 1 && x < 10)\`.` }
      ],
      quiz: [
        {
          q: 'Wann wird `pruefe()` aufgerufen?',
          code: `if (a > 0 && pruefe())\n{\n    // ...\n}`,
          options: [
            'Immer',
            'Nur wenn a > 0 ist',
            'Nur wenn a <= 0 ist',
            'Nie'
          ],
          answer: 1,
          why: 'Kurzschluss-Auswertung: Ist die linke Seite von && bereits false, steht das Ergebnis fest und die rechte Seite wird übersprungen.'
        },
        {
          q: 'Für welche x ist `if (1 < x < 10)` wahr?',
          options: ['Nur für x zwischen 2 und 9', 'Für alle x', 'Für kein x', 'Nur für x > 10'],
          answer: 1,
          why: '(1 < x) ergibt 0 oder 1. Beides ist kleiner als 10 – die Bedingung ist also immer wahr. Korrekt: x > 1 && x < 10.'
        }
      ]
    },

    {
      id: 'l3-3',
      title: 'Inkrement, Zuweisung & Rangfolge',
      summary: '++i vs. i++, +=, und wer zuerst rechnet.',
      blocks: [
        { type: 'text', md:
`### Zusammengesetzte Zuweisung

Kurzschreibweise für "Variable verändern und zurückschreiben":` },
        { type: 'code', code:
`int punkte {10};

punkte += 5;    // punkte = punkte + 5   -> 15
punkte -= 3;    // 12
punkte *= 2;    // 24
punkte /= 4;    // 6
punkte %= 4;    // 2` },
        { type: 'text', md:
`### Inkrement und Dekrement

\`++\` erhöht um 1, \`--\` verringert um 1. Der Unterschied liegt im **Rückgabewert**:

- \`++i\` (Präfix) — erhöht zuerst, liefert dann den **neuen** Wert
- \`i++\` (Postfix) — merkt sich den alten Wert, erhöht, liefert den **alten** Wert` },
        { type: 'code', code:
`int i {5};
std::cout << ++i;   // 6  (i ist jetzt 6)

int j {5};
std::cout << j++;   // 5  (j ist danach 6)` },
        { type: 'tip', md:
`Als eigenständige Anweisung sind beide gleichwertig. Gewöhn dir trotzdem \`++i\` an: Bei Iteratoren und eigenen Typen spart die Präfix-Form eine Kopie.` },
        { type: 'warn', md:
`Verändere eine Variable **nie mehrfach in einem Ausdruck**. \`i = i++ + ++i;\` oder \`f(i++, i++)\` haben keine festgelegte Reihenfolge — das Ergebnis ist unvorhersehbar. Schreib solche Ausdrücke in mehrere Anweisungen.` },
        { type: 'text', md:
`### Rangfolge (Precedence)

Grob von stark nach schwach bindend:

1. \`()\` \`[]\` \`.\` \`->\`
2. \`!\` \`++\` \`--\` (unär), \`static_cast\`
3. \`*\` \`/\` \`%\`
4. \`+\` \`-\`
5. \`<\` \`<=\` \`>\` \`>=\`
6. \`==\` \`!=\`
7. \`&&\`
8. \`||\`
9. \`=\` \`+=\` \`-=\` …` },
        { type: 'tip', md:
`Lern die Tabelle nicht auswendig. Setz im Zweifel Klammern — sie kosten nichts und machen die Absicht eindeutig lesbar.` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `int i{3};\nstd::cout << i++ << " " << i;`,
          options: ['3 4', '4 4', '3 3', '4 3'],
          answer: 0,
          why: 'i++ liefert den alten Wert 3 und erhöht i danach auf 4. Das zweite i wird dann als 4 ausgegeben.'
        },
        {
          q: 'Welchen Wert hat `r`?',
          code: `int r = 2 + 3 * 4 > 10 && 1;`,
          options: ['0', '1', '14', 'Compilerfehler'],
          answer: 1,
          why: '3*4=12, +2=14, 14>10 ist true, true && 1 ist true. Als int gespeichert wird daraus 1.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch4',
  icon: '🔀',
  title: 'Kontrollfluss',
  subtitle: 'Entscheiden und wiederholen',
  lessons: [

    {
      id: 'l4-1',
      title: 'if, else if, else',
      summary: 'Verzweigungen und die häufigsten Stolperfallen.',
      blocks: [
        { type: 'text', md:
`\`if\` führt einen Block nur aus, wenn die Bedingung wahr ist. Mit \`else\` hängst du eine Alternative an, mit \`else if\` beliebig viele Zwischenfälle.` },
        { type: 'code', code:
`int punkte {75};

if (punkte >= 90)
{
    std::cout << "Note 1\\n";
}
else if (punkte >= 75)
{
    std::cout << "Note 2\\n";
}
else if (punkte >= 60)
{
    std::cout << "Note 3\\n";
}
else
{
    std::cout << "Nicht bestanden\\n";
}` },
        { type: 'text', md:
`Die Zweige werden **von oben nach unten** geprüft; der erste passende gewinnt, der Rest wird übersprungen. Deshalb muss die Reihenfolge stimmen — stünde \`punkte >= 60\` oben, bekämen auch 95 Punkte die Note 3.` },
        { type: 'warn', md:
`Ohne geschweifte Klammern gehört **nur die nächste Anweisung** zum if. Der folgende Code gibt "Fertig" immer aus, egal wie die Bedingung ausfällt:` },
        { type: 'code', code:
`if (x > 0)
    std::cout << "positiv\\n";
    std::cout << "Fertig\\n";   // gehoert NICHT mehr zum if!` },
        { type: 'tip', md:
`Setz die Klammern immer, auch bei einer einzelnen Zeile. Das kostet zwei Zeichen und verhindert eine ganze Klasse von Fehlern beim späteren Erweitern.` },
        { type: 'text', md:
`### Bedingung mit Initialisierung

Seit C++17 kannst du eine Variable direkt in der Bedingung anlegen. Sie ist dann nur innerhalb des if/else sichtbar:` },
        { type: 'code', code:
`if (int rest = zahl % 3; rest == 0)
{
    std::cout << "durch 3 teilbar\\n";
}
else
{
    std::cout << "Rest: " << rest << '\\n';
}` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code bei `x = -5` aus?',
          code: `if (x > 0)\n    std::cout << "A";\n    std::cout << "B";`,
          options: ['A', 'B', 'AB', 'Nichts'],
          answer: 1,
          why: 'Ohne Klammern gehört nur die erste Zeile zum if. "B" wird unabhängig von der Bedingung ausgeführt.'
        },
        {
          q: 'Welche Ausgabe erzeugt `punkte = 95`?',
          code: `if (punkte >= 60) std::cout << "3";\nelse if (punkte >= 90) std::cout << "1";`,
          options: ['1', '3', '13', 'Nichts'],
          answer: 1,
          why: 'Der erste passende Zweig gewinnt. 95 >= 60 ist wahr, der zweite Zweig wird nie erreicht – die Reihenfolge ist falsch herum.'
        }
      ]
    },

    {
      id: 'l4-2',
      title: 'switch',
      summary: 'Mehrfachverzweigung, break und bewusstes Durchfallen.',
      blocks: [
        { type: 'text', md:
`\`switch\` vergleicht **einen** Ganzzahl- oder Enum-Wert mit mehreren Konstanten. Gegenüber einer langen if-Kette ist es lesbarer und oft schneller.` },
        { type: 'code', code:
`switch (tag)
{
    case 1:
        std::cout << "Montag\\n";
        break;
    case 2:
        std::cout << "Dienstag\\n";
        break;
    case 6:
    case 7:
        std::cout << "Wochenende\\n";   // 6 faellt bewusst zu 7 durch
        break;
    default:
        std::cout << "Ungueltig\\n";
        break;
}` },
        { type: 'warn', md:
`Fehlt ein \`break\`, läuft die Ausführung in den nächsten \`case\` weiter ("fall-through") — auch über dessen Label hinweg. Das ist die mit Abstand häufigste switch-Fehlerquelle.` },
        { type: 'text', md:
`Mehrere Labels ohne Code dazwischen sind dagegen **gewollt** und der übliche Weg, Fälle zusammenzufassen. Beabsichtigtes Durchfallen mit Code dazwischen markierst du ab C++17 mit \`[[fallthrough]];\`, damit Compiler und Leser wissen, dass es kein Versehen ist.` },
        { type: 'info', md:
`\`switch\` funktioniert nur mit Ganzzahlen, \`char\` und \`enum\`. Für \`std::string\` oder Bereiche wie \`x > 10\` brauchst du eine if-else-Kette.` },
        { type: 'code', code:
`// Variablen in einem case brauchen einen eigenen Block:
switch (auswahl)
{
    case 1:
    {
        int temp {berechne()};   // ohne { } waere das ein Fehler
        std::cout << temp;
        break;
    }
    default:
        break;
}` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code bei `n = 1` aus?',
          code: `switch (n)\n{\n    case 1: std::cout << "A";\n    case 2: std::cout << "B"; break;\n    case 3: std::cout << "C";\n}`,
          options: ['A', 'AB', 'ABC', 'B'],
          answer: 1,
          why: 'Nach case 1 fehlt das break, also läuft die Ausführung in case 2 weiter. Erst dessen break beendet den switch.'
        },
        {
          q: 'Womit funktioniert `switch` NICHT?',
          options: ['int', 'char', 'enum class', 'std::string'],
          answer: 3,
          why: 'switch verlangt einen integralen Typ oder ein Enum. Strings musst du mit if/else oder einer Map behandeln.'
        }
      ]
    },

    {
      id: 'l4-3',
      title: 'while & do-while',
      summary: 'Kopfgesteuerte und fußgesteuerte Schleifen.',
      blocks: [
        { type: 'text', md:
`\`while\` prüft die Bedingung **vor** jedem Durchlauf. Ist sie von Anfang an falsch, läuft der Körper kein einziges Mal.` },
        { type: 'code', code:
`int i {0};
while (i < 5)
{
    std::cout << i << ' ';
    ++i;            // ohne das: Endlosschleife!
}
// Ausgabe: 0 1 2 3 4` },
        { type: 'warn', md:
`Die häufigste Endlosschleife entsteht, weil die Abbruchvariable im Körper nicht verändert wird. Frag dich bei jeder \`while\`: *Was genau macht die Bedingung irgendwann falsch?*` },
        { type: 'text', md:
`### do-while

Hier steht die Prüfung **hinter** dem Körper — er läuft also garantiert mindestens einmal. Ideal für Menüs und Eingabewiederholungen. Beachte das Semikolon nach der Bedingung.` },
        { type: 'code', code:
`int auswahl {};
do
{
    std::cout << "1) Neu  2) Laden  0) Ende\\n> ";
    std::cin >> auswahl;
}
while (auswahl < 0 || auswahl > 2);   // Semikolon nicht vergessen!` },
        { type: 'text', md:
`### Endlosschleife mit Abbruch

Manchmal ist die Abbruchbedingung erst mitten im Körper prüfbar. Dann ist eine bewusste Endlosschleife mit \`break\` sauberer als ein künstliches Flag:` },
        { type: 'code', code:
`while (true)
{
    std::string eingabe{};
    std::cin >> eingabe;

    if (eingabe == "ende")
        break;

    std::cout << "Du sagtest: " << eingabe << '\\n';
}` }
      ],
      quiz: [
        {
          q: 'Wie oft läuft der Körper dieser Schleife?',
          code: `int i{10};\nwhile (i < 5)\n{\n    std::cout << i;\n    ++i;\n}`,
          options: ['0 mal', '1 mal', '5 mal', 'Endlos'],
          answer: 0,
          why: 'while prüft vor dem ersten Durchlauf. 10 < 5 ist falsch – der Körper wird nie betreten.'
        },
        {
          q: 'Und bei do-while mit derselben Bedingung?',
          code: `int i{10};\ndo\n{\n    std::cout << i;\n    ++i;\n}\nwhile (i < 5);`,
          options: ['0 mal', '1 mal', '5 mal', 'Endlos'],
          answer: 1,
          why: 'do-while prüft erst nach dem Durchlauf – der Körper läuft immer mindestens einmal.'
        }
      ]
    },

    {
      id: 'l4-4',
      title: 'for & range-based for',
      summary: 'Zählschleifen und die moderne Variante für Container.',
      blocks: [
        { type: 'text', md:
`Die klassische \`for\`-Schleife bündelt Initialisierung, Bedingung und Fortschaltung in einer Zeile:` },
        { type: 'code', code:
`for (int i {0}; i < 5; ++i)
{
    std::cout << i << ' ';
}
// 0 1 2 3 4` },
        { type: 'text', md:
`Ablauf: \`int i{0}\` läuft einmal am Anfang → \`i < 5\` wird vor jedem Durchlauf geprüft → nach jedem Durchlauf folgt \`++i\`. Die Variable \`i\` existiert nur innerhalb der Schleife.` },
        { type: 'warn', md:
`Zähl von \`0\` bis \`< n\`, nicht bis \`<= n\`. Bei \`<=\` läuft die Schleife einen Schritt zu weit — bei Arrays greifst du damit außerhalb des gültigen Bereichs zu ("off-by-one").` },
        { type: 'text', md:
`### Range-based for

Wenn du **alle** Elemente eines Containers durchgehen willst und den Index nicht brauchst, ist diese Form kürzer und kann per Konstruktion nicht danebengreifen:` },
        { type: 'code', code:
`std::vector<int> zahlen {3, 7, 1, 9};

for (int z : zahlen)              // Kopie jedes Elements
{
    std::cout << z << ' ';
}

for (const auto& z : zahlen)      // ohne Kopie, nur lesend  <- Standardwahl
{
    std::cout << z << ' ';
}

for (auto& z : zahlen)            // Referenz: veraendert den Container
{
    z *= 2;
}` },
        { type: 'tip', md:
`Merkhilfe für die Wahl:

- Nur lesen → \`const auto&\`
- Elemente ändern → \`auto&\`
- Nur bei kleinen Typen wie \`int\` ist die Kopie \`auto\` genauso gut.` },
        { type: 'text', md:
`### Verschachtelte Schleifen` },
        { type: 'code', code:
`for (int zeile {1}; zeile <= 3; ++zeile)
{
    for (int spalte {1}; spalte <= 3; ++spalte)
    {
        std::cout << zeile * spalte << '\\t';
    }
    std::cout << '\\n';
}` }
      ],
      quiz: [
        {
          q: 'Wie oft läuft der Körper von `for (int i{0}; i < 5; ++i)`?',
          options: ['4 mal', '5 mal', '6 mal', 'Kommt auf i an'],
          answer: 1,
          why: 'i nimmt die Werte 0,1,2,3,4 an – das sind 5 Durchläufe. Bei i <= 5 wären es 6.'
        },
        {
          q: 'Welche Schleife verdoppelt tatsächlich alle Elemente in `v`?',
          options: [
            'for (int x : v) x *= 2;',
            'for (auto& x : v) x *= 2;',
            'for (const auto& x : v) x *= 2;',
            'for (auto x : v) x *= 2;'
          ],
          answer: 1,
          why: 'Nur die nicht-konstante Referenz auto& greift auf das Original zu. Ohne & wird eine Kopie verändert, const& lässt sich gar nicht zuweisen.'
        }
      ]
    },

    {
      id: 'l4-5',
      title: 'break, continue & goto',
      summary: 'Schleifen vorzeitig verlassen oder überspringen.',
      blocks: [
        { type: 'text', md:
`\`break\` verlässt die Schleife sofort. \`continue\` überspringt nur den Rest des aktuellen Durchlaufs und springt zur nächsten Iteration.` },
        { type: 'code', code:
`for (int i {0}; i < 10; ++i)
{
    if (i == 5)
        break;          // Schleife komplett beenden
    std::cout << i;
}
// 01234

for (int i {0}; i < 10; ++i)
{
    if (i % 2 != 0)
        continue;       // ungerade Zahlen ueberspringen
    std::cout << i;
}
// 02468` },
        { type: 'warn', md:
`\`continue\` in einer \`while\`-Schleife springt direkt zur Bedingung — die Fortschaltung im Körper wird dabei **übersprungen**. Der folgende Code ist eine Endlosschleife:` },
        { type: 'code', code:
`int i {0};
while (i < 10)
{
    if (i == 5)
        continue;     // ++i wird nie erreicht -> haengt bei 5 fest
    std::cout << i;
    ++i;
}` },
        { type: 'text', md:
`In einer \`for\`-Schleife tritt das Problem nicht auf, weil \`++i\` im Schleifenkopf steht und auch bei \`continue\` ausgeführt wird.` },
        { type: 'text', md:
`### Verschachtelte Schleifen verlassen

\`break\` verlässt immer nur die **innerste** Schleife. Um aus mehreren gleichzeitig auszusteigen, nimm eine Flag-Variable oder — meist am saubersten — lagere die Schleifen in eine Funktion aus und benutze \`return\`.` },
        { type: 'code', code:
`bool findePaar(const std::vector<int>& v, int ziel)
{
    for (std::size_t i {0}; i < v.size(); ++i)
        for (std::size_t j {i + 1}; j < v.size(); ++j)
            if (v[i] + v[j] == ziel)
                return true;   // verlaesst beide Schleifen auf einmal
    return false;
}` },
        { type: 'info', md:
`\`goto\` existiert in C++, wird aber praktisch nie gebraucht. Es macht den Kontrollfluss schwer nachvollziehbar — nutz stattdessen Funktionen, \`break\` und \`return\`.` }
      ],
      quiz: [
        {
          q: 'Was gibt dieser Code aus?',
          code: `for (int i{0}; i < 5; ++i)\n{\n    if (i == 2) continue;\n    std::cout << i;\n}`,
          options: ['01234', '0134', '01', '012'],
          answer: 1,
          why: 'continue überspringt nur die Ausgabe für i == 2. Die Schleife läuft normal weiter bis 4.'
        },
        {
          q: 'Wie viele Schleifen verlässt ein `break` in zwei verschachtelten for-Schleifen?',
          options: ['Beide', 'Nur die innere', 'Nur die äußere', 'Keine – es überspringt nur eine Iteration'],
          answer: 1,
          why: 'break wirkt immer nur auf die unmittelbar umgebende Schleife. Für beide brauchst du ein Flag oder return.'
        }
      ]
    }
  ]
});
