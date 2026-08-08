/* Lehrplan Teil 3 – Kapitel 8 bis 10 */
window.CURRICULUM = window.CURRICULUM || [];

window.CURRICULUM.push({
  id: 'ch8',
  icon: '🏗️',
  title: 'Eigene Typen',
  subtitle: 'struct, enum und Klassen',
  lessons: [

    {
      id: 'l8-1',
      title: 'struct & enum class',
      summary: 'Zusammengesetzte Daten und benannte Zustände.',
      blocks: [
        { type: 'text', md:
`Ein \`struct\` fasst mehrere Werte zu einem neuen Typ zusammen. Statt drei lose Variablen herumzureichen, gibt es dann ein Objekt.` },
        { type: 'code', code:
`struct Punkt
{
    double x {};
    double y {};
};

int main()
{
    Punkt p {3.0, 4.0};     // aggregate initialization
    Punkt q {};             // beide Werte 0

    std::cout << p.x << ", " << p.y;
    p.y = 10.0;
}` },
        { type: 'warn', md:
`Nach der schließenden Klammer eines \`struct\` oder einer \`class\` steht ein **Semikolon**. Fehlt es, produziert der Compiler eine Kaskade unverständlicher Folgefehler.` },
        { type: 'text', md:
`Structs lassen sich verschachteln und als Parameter oder Rückgabewert nutzen:` },
        { type: 'code', code:
`struct Person
{
    std::string name {};
    int alter {};
    Punkt wohnort {};
};

Person aeltester(const std::vector<Person>& leute)
{
    Person max {leute.at(0)};
    for (const auto& p : leute)
        if (p.alter > max.alter)
            max = p;
    return max;
}` },
        { type: 'text', md:
`### enum class

Ein Aufzählungstyp gibt einer festen Menge von Zuständen Namen. \`enum class\` (statt des alten \`enum\`) hält die Namen in ihrem eigenen Bereich und verhindert die versehentliche Umwandlung nach \`int\`.` },
        { type: 'code', code:
`enum class Farbe
{
    rot,
    gruen,
    blau
};

Farbe f {Farbe::rot};        // Praefix ist Pflicht

if (f == Farbe::rot)
    std::cout << "rot\\n";

// int n = f;                // FEHLER - genau das ist gewollt
int n = static_cast<int>(f); // 0 - wenn du es wirklich willst` },
        { type: 'tip', md:
`\`enum class\` plus \`switch\` ist ein starkes Paar: Vergisst du einen Fall, warnt der Compiler mit \`-Wall\`, dass nicht alle Enum-Werte behandelt sind.` }
      ],
      quiz: [
        {
          q: 'Was fehlt in diesem Code?',
          code: `struct Punkt\n{\n    int x{};\n    int y{};\n}`,
          options: ['Ein public:', 'Das Semikolon nach der schließenden Klammer', 'Ein Konstruktor', 'Nichts'],
          answer: 1,
          why: 'Klassen- und struct-Definitionen enden mit }; – das Semikolon ist Pflicht.'
        },
        {
          q: 'Warum ist `enum class` dem alten `enum` vorzuziehen?',
          options: [
            'Es ist schneller.',
            'Die Namen sind auf den Enum-Bereich beschränkt und werden nicht implizit zu int.',
            'Es kann mehr Werte speichern.',
            'Es funktioniert mit std::string.'
          ],
          answer: 1,
          why: 'Ein einfaches enum schüttet seine Namen in den umgebenden Bereich und lässt sich stillschweigend mit Zahlen vergleichen – beides Fehlerquellen.'
        }
      ]
    },

    {
      id: 'l8-2',
      title: 'Klassen & Kapselung',
      summary: 'private, public und warum Daten versteckt gehören.',
      blocks: [
        { type: 'text', md:
`Eine \`class\` ist technisch fast dasselbe wie ein \`struct\` — mit einem Unterschied: Bei \`class\` sind Mitglieder standardmäßig **private**, bei \`struct\` **public**.

Der eigentliche Gewinn ist die **Kapselung**: Die Daten sind geschützt, der Zugriff läuft über Methoden. So kann kein fremder Code das Objekt in einen ungültigen Zustand bringen.` },
        { type: 'code', code:
`class Konto
{
private:
    std::string inhaber {};
    double stand {0.0};

public:
    void einzahlen(double betrag)
    {
        if (betrag > 0.0)
            stand += betrag;
    }

    bool abheben(double betrag)
    {
        if (betrag <= 0.0 || betrag > stand)
            return false;
        stand -= betrag;
        return true;
    }

    double getStand() const   // const: aendert das Objekt nicht
    {
        return stand;
    }
};` },
        { type: 'code', code:
`Konto k {};
k.einzahlen(100.0);
k.abheben(30.0);
std::cout << k.getStand();    // 70

// k.stand = 1'000'000.0;     // FEHLER: private` },
        { type: 'text', md:
`Ohne Kapselung könnte jeder \`stand\` direkt auf einen negativen Wert setzen. Mit Kapselung ist die Regel "nie negativ" an genau einer Stelle im Code verankert.` },
        { type: 'text', md:
`### const-Methoden

Eine Methode, die das Objekt nicht verändert, bekommt hinter der Parameterliste ein \`const\`. Nur solche Methoden dürfen auf einem \`const\`-Objekt aufgerufen werden.` },
        { type: 'code', code:
`double getStand() const { return stand; }   // liest nur

void zeige(const Konto& k)
{
    std::cout << k.getStand();   // geht nur, weil getStand const ist
}` },
        { type: 'tip', md:
`Markiere jede Methode als \`const\`, die das Objekt nicht ändert. Das kostet nichts, dokumentiert die Absicht und ist Voraussetzung dafür, dass Objekte per \`const&\` weitergereicht werden können.` }
      ],
      quiz: [
        {
          q: 'Was ist der einzige technische Unterschied zwischen `class` und `struct`?',
          options: [
            'struct kann keine Methoden haben.',
            'Die Standard-Zugriffsrechte: bei class private, bei struct public.',
            'class liegt auf dem Heap, struct auf dem Stack.',
            'struct kann nicht vererbt werden.'
          ],
          answer: 1,
          why: 'Ansonsten sind sie identisch. Konvention: struct für reine Datenbündel, class wenn es Invarianten zu schützen gibt.'
        },
        {
          q: 'Warum lässt sich `getStand()` ohne `const` nicht auf einem `const Konto&` aufrufen?',
          options: [
            'Weil const-Objekte keine Methoden haben.',
            'Weil der Compiler ohne const annehmen muss, dass die Methode das Objekt verändert.',
            'Weil getStand privat ist.',
            'Das geht sehr wohl.'
          ],
          answer: 1,
          why: 'Der Compiler prüft nur die Signatur, nicht den Körper. Ohne const-Markierung gilt die Methode als potenziell verändernd.'
        }
      ]
    },

    {
      id: 'l8-3',
      title: 'Konstruktoren & Destruktor',
      summary: 'Objekte korrekt erzeugen und aufräumen.',
      blocks: [
        { type: 'text', md:
`Ein **Konstruktor** heißt wie die Klasse, hat keinen Rückgabetyp und läuft automatisch bei der Erzeugung. Er sorgt dafür, dass ein Objekt nie in einem halbfertigen Zustand existiert.` },
        { type: 'code', code:
`class Rechteck
{
private:
    double breite {};
    double hoehe {};

public:
    Rechteck()                                // Standardkonstruktor
        : breite {1.0}, hoehe {1.0}
    {
    }

    Rechteck(double b, double h)              // mit Parametern
        : breite {b}, hoehe {h}
    {
        if (b <= 0.0 || h <= 0.0)
            throw std::invalid_argument{"Seiten muessen positiv sein"};
    }

    double flaeche() const { return breite * hoehe; }
};` },
        { type: 'code', code:
`Rechteck a {};           // Standardkonstruktor -> 1x1
Rechteck b {3.0, 4.0};   // -> Flaeche 12` },
        { type: 'text', md:
`### Die Initialisierungsliste

Der Teil nach dem Doppelpunkt heißt **Member-Initializer-List**. Die Mitglieder werden dort direkt initialisiert, statt erst leer angelegt und dann zugewiesen zu werden. Das ist schneller — und für \`const\`-Mitglieder und Referenzen sogar der einzige Weg.` },
        { type: 'code', code:
`// Zuweisung im Koerper: erst Standardkonstruktion, dann Zuweisung
Rechteck(double b) { breite = b; }

// Initialisierungsliste: direkt richtig konstruiert   <- besser
Rechteck(double b) : breite {b} { }` },
        { type: 'warn', md:
`Die Mitglieder werden in der Reihenfolge ihrer **Deklaration in der Klasse** initialisiert, nicht in der Reihenfolge der Initialisierungsliste. Schreib die Liste in derselben Reihenfolge auf, sonst entsteht ein irreführender Eindruck.` },
        { type: 'text', md:
`### Destruktor

Der Destruktor \`~Klasse()\` läuft automatisch, wenn das Objekt zerstört wird. Er ist der Ort, an dem Ressourcen freigegeben werden — die Grundlage von RAII.` },
        { type: 'code', code:
`class Datei
{
    std::FILE* handle {nullptr};

public:
    explicit Datei(const char* pfad)
        : handle {std::fopen(pfad, "r")}
    { }

    ~Datei()
    {
        if (handle)
            std::fclose(handle);   // laeuft garantiert, auch bei Exceptions
    }
};` },
        { type: 'tip', md:
`**Rule of Zero:** Verwaltet deine Klasse keine rohe Ressource, schreib gar keinen Destruktor, Kopierkonstruktor oder Zuweisungsoperator. Verwende \`std::string\`, \`std::vector\` und Smart Pointer als Mitglieder — die kümmern sich selbst darum, und die vom Compiler erzeugten Varianten sind dann korrekt.` }
      ],
      quiz: [
        {
          q: 'In welcher Reihenfolge werden Mitglieder initialisiert?',
          options: [
            'In der Reihenfolge der Initialisierungsliste',
            'In der Reihenfolge ihrer Deklaration in der Klasse',
            'Alphabetisch',
            'Undefiniert'
          ],
          answer: 1,
          why: 'Die Deklarationsreihenfolge entscheidet. Weicht die Liste davon ab, warnt der Compiler mit -Wall (Wreorder).'
        },
        {
          q: 'Wann wird der Destruktor eines lokalen Objekts aufgerufen?',
          options: [
            'Beim Programmende',
            'Wenn das Objekt seinen Gültigkeitsbereich verlässt – auch bei Exception oder return',
            'Nur bei delete',
            'Wenn man ihn selbst aufruft'
          ],
          answer: 1,
          why: 'Genau diese Garantie macht RAII möglich: Aufräumen passiert auf jedem Ausgangspfad automatisch.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch9',
  icon: '🧬',
  title: 'Vererbung & Polymorphie',
  subtitle: 'Typen erweitern und austauschbar machen',
  lessons: [

    {
      id: 'l9-1',
      title: 'Vererbung',
      summary: 'Basisklasse, abgeleitete Klasse, protected.',
      blocks: [
        { type: 'text', md:
`Eine abgeleitete Klasse übernimmt alle Mitglieder der Basisklasse und ergänzt eigene. Damit modellierst du eine **"ist ein"**-Beziehung: Ein Hund *ist ein* Tier.` },
        { type: 'code', code:
`class Tier
{
protected:                      // fuer abgeleitete Klassen zugaenglich
    std::string name {};

public:
    explicit Tier(std::string n) : name {std::move(n)} { }

    void schlafen() const { std::cout << name << " schlaeft\\n"; }
};

class Hund : public Tier
{
public:
    explicit Hund(std::string n) : Tier {std::move(n)} { }   // Basis zuerst

    void bellen() const { std::cout << name << ": Wuff!\\n"; }
};` },
        { type: 'code', code:
`Hund h {"Rex"};
h.bellen();     // eigene Methode
h.schlafen();   // von Tier geerbt` },
        { type: 'text', md:
`### Die drei Zugriffsebenen

- \`public\` — für alle sichtbar
- \`protected\` — für die Klasse selbst und ihre Ableitungen
- \`private\` — nur für die Klasse selbst (auch Ableitungen kommen nicht heran)` },
        { type: 'warn', md:
`Der Konstruktor der Basisklasse muss in der Initialisierungsliste aufgerufen werden — er läuft **vor** dem eigenen Körper. Zerstört wird in umgekehrter Reihenfolge: erst die abgeleitete Klasse, dann die Basis.` },
        { type: 'info', md:
`Vererbung ist nicht immer die richtige Antwort. Frag dich: *Ist X wirklich ein Y?* Ein Auto *hat* einen Motor — hier ist ein Mitglied (**Komposition**) passender als Vererbung.` }
      ],
      quiz: [
        {
          q: 'Welche Mitglieder der Basis kann eine abgeleitete Klasse direkt nutzen?',
          options: ['Alle', 'Nur public', 'public und protected', 'Nur private'],
          answer: 2,
          why: 'private-Mitglieder bleiben auch für Ableitungen gesperrt. Wer Zugriff für Ableitungen will, nimmt protected.'
        },
        {
          q: 'In welcher Reihenfolge laufen die Konstruktoren?',
          options: [
            'Abgeleitete Klasse, dann Basis',
            'Basis, dann abgeleitete Klasse',
            'Gleichzeitig',
            'Nur der der abgeleiteten Klasse'
          ],
          answer: 1,
          why: 'Die Basis wird zuerst vollständig konstruiert – die abgeleitete Klasse baut auf ihr auf. Destruktoren laufen genau umgekehrt.'
        }
      ]
    },

    {
      id: 'l9-2',
      title: 'virtual & Polymorphie',
      summary: 'Verschiedene Typen über eine gemeinsame Schnittstelle ansprechen.',
      blocks: [
        { type: 'text', md:
`Ohne \`virtual\` entscheidet der **statische** Typ, welche Methode aufgerufen wird. Mit \`virtual\` entscheidet der **tatsächliche** Typ zur Laufzeit — das ist Polymorphie.` },
        { type: 'code', code:
`class Form
{
public:
    virtual double flaeche() const = 0;   // = 0: rein virtuell (abstrakt)
    virtual ~Form() = default;            // WICHTIG: virtueller Destruktor
};

class Kreis : public Form
{
    double r {};
public:
    explicit Kreis(double radius) : r {radius} { }
    double flaeche() const override { return 3.14159265 * r * r; }
};

class Quadrat : public Form
{
    double a {};
public:
    explicit Quadrat(double seite) : a {seite} { }
    double flaeche() const override { return a * a; }
};` },
        { type: 'code', code:
`#include <memory>
#include <vector>

std::vector<std::unique_ptr<Form>> formen;
formen.push_back(std::make_unique<Kreis>(2.0));
formen.push_back(std::make_unique<Quadrat>(3.0));

for (const auto& f : formen)
    std::cout << f->flaeche() << '\\n';   // ruft je nach echtem Typ die richtige Methode` },
        { type: 'text', md:
`Eine Klasse mit mindestens einer rein virtuellen Methode (\`= 0\`) ist **abstrakt**: Sie lässt sich nicht instanziieren und dient als Schnittstelle. Jede Ableitung muss alle rein virtuellen Methoden implementieren.` },
        { type: 'warn', md:
`Fehlt der **virtuelle Destruktor** in der Basisklasse, wird beim Löschen über einen Basiszeiger nur der Basis-Destruktor aufgerufen. Ergebnis: Speicherleck und undefiniertes Verhalten. Merksatz: *Wer virtuelle Methoden hat, braucht einen virtuellen Destruktor.*` },
        { type: 'text', md:
`### override

\`override\` sagt dem Compiler: *Diese Methode soll eine virtuelle Methode der Basis ersetzen.* Passt die Signatur nicht exakt — etwa weil ein \`const\` fehlt — ist das ein Fehler statt einer stillschweigend neuen Methode.` },
        { type: 'code', code:
`class B { public: virtual void f(int) const; };

class D : public B
{
public:
    void f(int);            // ohne override: neue Methode, ueberschreibt NICHTS
    // void f(int) override; // mit override: Compilerfehler -> Bug sofort sichtbar
};` },
        { type: 'text', md:
`### Object Slicing

Speicherst du ein abgeleitetes Objekt **per Wert** in einer Basisvariablen, wird der zusätzliche Teil abgeschnitten. Polymorphie funktioniert nur über Referenzen oder Zeiger:` },
        { type: 'code', code:
`Kreis k {2.0};

Form  kopie = k;   // FEHLER bzw. Slicing - der Kreis-Teil geht verloren
Form& ref   = k;   // OK - Polymorphie funktioniert
Form* ptr   = &k;  // OK` }
      ],
      quiz: [
        {
          q: 'Was passiert ohne virtuellen Destruktor bei `delete basiszeiger;`?',
          options: [
            'Alles ist in Ordnung.',
            'Nur der Basis-Destruktor läuft – undefiniertes Verhalten, meist ein Leck.',
            'Das Programm stürzt immer ab.',
            'Der Compiler lehnt es ab.'
          ],
          answer: 1,
          why: 'Der Destruktor der abgeleiteten Klasse wird übersprungen, ihre Ressourcen bleiben liegen.'
        },
        {
          q: 'Was gibt dieser Code aus?',
          code: `struct A { virtual void f() { std::cout << "A"; } };\nstruct B : A { void f() override { std::cout << "B"; } };\n\nA* p = new B{};\np->f();`,
          options: ['A', 'B', 'AB', 'Compilerfehler'],
          answer: 1,
          why: 'f ist virtual, also entscheidet der tatsächliche Typ zur Laufzeit – das Objekt ist ein B.'
        },
        {
          q: 'Wozu dient `override`?',
          options: [
            'Es macht die Methode virtuell.',
            'Es lässt den Compiler prüfen, ob wirklich eine virtuelle Basismethode überschrieben wird.',
            'Es verbietet weiteres Überschreiben.',
            'Es beschleunigt den Aufruf.'
          ],
          answer: 1,
          why: 'Es fängt Tippfehler und Signaturabweichungen ab. Weiteres Überschreiben verbietet dagegen final.'
        }
      ]
    },

    {
      id: 'l9-3',
      title: 'Operatoren überladen',
      summary: 'Eigene Typen wie eingebaute benutzen.',
      blocks: [
        { type: 'text', md:
`Du kannst festlegen, was \`+\`, \`==\` oder \`<<\` für deine eigenen Typen bedeuten. Richtig eingesetzt macht das Code deutlich lesbarer.` },
        { type: 'code', code:
`class Vektor2
{
public:
    double x {};
    double y {};

    Vektor2 operator+(const Vektor2& r) const
    {
        return Vektor2{x + r.x, y + r.y};
    }

    Vektor2& operator+=(const Vektor2& r)
    {
        x += r.x;
        y += r.y;
        return *this;          // Referenz auf sich selbst
    }

    bool operator==(const Vektor2& r) const
    {
        return x == r.x && y == r.y;
    }
};` },
        { type: 'code', code:
`Vektor2 a {1.0, 2.0};
Vektor2 b {3.0, 4.0};

Vektor2 c = a + b;    // {4.0, 6.0}
a += b;
if (a == c) { }` },
        { type: 'text', md:
`### Ausgabeoperator

\`<<\` muss als **freie Funktion** geschrieben werden, weil der linke Operand der Stream ist und nicht deine Klasse:` },
        { type: 'code', code:
`std::ostream& operator<<(std::ostream& os, const Vektor2& v)
{
    return os << '(' << v.x << ", " << v.y << ')';
}

std::cout << a << '\\n';    // (4, 6)` },
        { type: 'text', md:
`### this

In jeder nicht-statischen Methode zeigt \`this\` auf das Objekt, für das sie aufgerufen wurde. \`*this\` ist das Objekt selbst — nötig etwa, um bei \`+=\` eine Referenz zurückzugeben und Ketten wie \`a += b += c\` zu ermöglichen.` },
        { type: 'warn', md:
`Überlade Operatoren nur, wenn die Bedeutung **offensichtlich** ist. \`+\` für Vektoraddition: gut. \`+\` für "Datei speichern": schlecht. Im Zweifel ist eine benannte Methode die bessere Wahl.` },
        { type: 'tip', md:
`Ab C++20 spart der Spaceship-Operator viel Tipparbeit: \`auto operator<=>(const Vektor2&) const = default;\` erzeugt alle sechs Vergleichsoperatoren auf einmal.` }
      ],
      quiz: [
        {
          q: 'Warum muss `operator<<` eine freie Funktion sein?',
          options: [
            'Weil er sonst zu langsam wäre.',
            'Weil der linke Operand der Stream ist, nicht die eigene Klasse.',
            'Weil Methoden keine Referenzen zurückgeben dürfen.',
            'Muss er gar nicht.'
          ],
          answer: 1,
          why: 'Bei einer Methode ist der linke Operand immer das eigene Objekt. Man müsste also std::ostream erweitern, was nicht geht.'
        },
        {
          q: 'Was ist `*this` in einer Methode?',
          options: [
            'Ein Zeiger auf das Objekt',
            'Das Objekt selbst, für das die Methode aufgerufen wurde',
            'Die Basisklasse',
            'Eine Kopie des Objekts'
          ],
          answer: 1,
          why: 'this ist der Zeiger, *this dereferenziert ihn zum Objekt. Deshalb liefert return *this; eine Referenz auf sich selbst.'
        }
      ]
    }
  ]
});

window.CURRICULUM.push({
  id: 'ch10',
  icon: '🚦',
  title: 'Weiterführende Themen',
  subtitle: 'Templates, Exceptions, Lambdas & modernes C++',
  lessons: [

    {
      id: 'l10-1',
      title: 'Templates',
      summary: 'Eine Implementierung für viele Typen.',
      blocks: [
        { type: 'text', md:
`Ein Template ist eine Bauanleitung: Der Compiler erzeugt daraus für jeden verwendeten Typ eine eigene Funktion oder Klasse. Statt \`maximum\` dreimal zu schreiben, schreibst du es einmal.` },
        { type: 'code', code:
`template <typename T>
T maximum(T a, T b)
{
    return (a > b) ? a : b;
}

maximum(3, 7);              // T = int
maximum(2.5, 1.5);          // T = double
maximum<double>(3, 7.5);    // Typ explizit angeben` },
        { type: 'text', md:
`### Klassen-Templates` },
        { type: 'code', code:
`template <typename T>
class Box
{
    T inhalt {};

public:
    explicit Box(T wert) : inhalt {std::move(wert)} { }

    const T& get() const { return inhalt; }
    void set(T wert) { inhalt = std::move(wert); }
};

Box<int> zahl {42};
Box<std::string> text {"Hallo"};` },
        { type: 'warn', md:
`Template-Definitionen gehören **in den Header**. Der Compiler braucht den vollständigen Code an der Stelle der Verwendung, um die passende Variante zu erzeugen — steht die Definition in einer \`.cpp\`, meldet der Linker "undefined reference".` },
        { type: 'text', md:
`### Concepts (C++20)

Ohne Einschränkung erzeugt ein falsch benutztes Template seitenlange Fehlermeldungen. **Concepts** formulieren die Anforderung direkt und liefern eine verständliche Meldung:` },
        { type: 'code', code:
`#include <concepts>

template <typename T>
requires std::totally_ordered<T>
T maximum(T a, T b)
{
    return (a > b) ? a : b;
}

// Kurzform:
auto minimum(std::totally_ordered auto a, std::totally_ordered auto b)
{
    return (a < b) ? a : b;
}` },
        { type: 'info', md:
`Die gesamte Standardbibliothek ist auf Templates gebaut: \`std::vector<int>\` und \`std::vector<std::string>\` entstehen aus derselben Vorlage.` }
      ],
      quiz: [
        {
          q: 'Wo müssen Template-Definitionen stehen?',
          options: [
            'In der .cpp-Datei',
            'Im Header',
            'Egal',
            'In einer eigenen .tpl-Datei'
          ],
          answer: 1,
          why: 'Die Instanziierung passiert an der Verwendungsstelle. Ohne sichtbare Definition kann der Compiler keinen Code erzeugen.'
        },
        {
          q: 'Was passiert bei `maximum(3, 7.5)` mit `template <typename T> T maximum(T a, T b)`?',
          options: [
            'T wird double, 3 wird umgewandelt.',
            'Compilerfehler – T kann nicht gleichzeitig int und double sein.',
            'T wird int, 7.5 wird abgeschnitten.',
            'Es gibt 7.5 zurück.'
          ],
          answer: 1,
          why: 'Beide Parameter nutzen dasselbe T, die Herleitung ist mehrdeutig. Abhilfe: maximum<double>(3, 7.5) oder zwei Typparameter.'
        }
      ]
    },

    {
      id: 'l10-2',
      title: 'Exceptions',
      summary: 'Fehler melden, die eine Funktion nicht selbst lösen kann.',
      blocks: [
        { type: 'text', md:
`Mit \`throw\` meldest du einen Fehler, der an der aktuellen Stelle nicht behandelbar ist. Der Aufrufer fängt ihn mit \`try\`/\`catch\`. Alle Objekte auf dem Weg dorthin werden ordentlich zerstört ("stack unwinding").` },
        { type: 'code', code:
`#include <stdexcept>

double teile(double a, double b)
{
    if (b == 0.0)
        throw std::invalid_argument{"Division durch Null"};
    return a / b;
}

int main()
{
    try
    {
        std::cout << teile(10.0, 0.0);
    }
    catch (const std::invalid_argument& e)
    {
        std::cerr << "Fehler: " << e.what() << '\\n';
    }
    catch (const std::exception& e)     // allgemeiner: muss NACH dem speziellen stehen
    {
        std::cerr << "Anderer Fehler: " << e.what() << '\\n';
    }
}` },
        { type: 'text', md:
`### Die wichtigsten Standardtypen

Alle erben von \`std::exception\` und bieten \`what()\`:

- \`std::invalid_argument\` — unzulässiges Argument
- \`std::out_of_range\` — Index außerhalb des gültigen Bereichs (wirft z. B. \`.at()\`)
- \`std::runtime_error\` — Fehler, der erst zur Laufzeit erkennbar ist
- \`std::bad_alloc\` — Speicheranforderung fehlgeschlagen` },
        { type: 'warn', md:
`Fang **immer per const-Referenz** (\`catch (const std::exception& e)\`). Fängst du per Wert, wird das Exception-Objekt kopiert und dabei auf den Basistyp zugeschnitten (Slicing) — die eigentliche Information geht verloren.` },
        { type: 'text', md:
`### Wann Exceptions, wann nicht?

Exceptions sind für **außergewöhnliche** Situationen gedacht, nicht für den normalen Ablauf. Eine fehlgeschlagene Nutzereingabe ist erwartbar — dafür reicht ein Rückgabewert wie \`bool\` oder \`std::optional\`.` },
        { type: 'code', code:
`#include <optional>

std::optional<int> parseZahl(const std::string& s)
{
    try
    {
        return std::stoi(s);
    }
    catch (const std::exception&)
    {
        return std::nullopt;    // "kein Wert" statt Fehlerfall
    }
}

if (auto z = parseZahl(eingabe))
    std::cout << *z;
else
    std::cout << "keine gueltige Zahl\\n";` },
        { type: 'tip', md:
`Dank RAII musst du in \`catch\` nichts von Hand aufräumen: Destruktoren aller lokalen Objekte laufen beim Abwickeln automatisch. Genau deshalb passen Smart Pointer und Exceptions so gut zusammen.` }
      ],
      quiz: [
        {
          q: 'Warum sollte man Exceptions per const-Referenz fangen?',
          options: [
            'Weil es schneller ist.',
            'Weil sonst kopiert und auf den Basistyp zugeschnitten wird (Slicing).',
            'Weil catch by value nicht kompiliert.',
            'Reine Stilfrage.'
          ],
          answer: 1,
          why: 'Beim Fangen per Wert verlierst du den abgeleiteten Teil – inklusive der spezifischen Fehlerinformation.'
        },
        {
          q: 'In welcher Reihenfolge müssen catch-Blöcke stehen?',
          options: [
            'Allgemeine zuerst',
            'Spezielle zuerst, allgemeine danach',
            'Egal',
            'Alphabetisch'
          ],
          answer: 1,
          why: 'Der erste passende catch gewinnt. Steht std::exception oben, erreicht kein spezielleres Handler-Statement je seinen Fall.'
        }
      ]
    },

    {
      id: 'l10-3',
      title: 'Lambdas',
      summary: 'Kleine Funktionen direkt an Ort und Stelle.',
      blocks: [
        { type: 'text', md:
`Ein Lambda ist eine namenlose Funktion, die du direkt dort schreibst, wo du sie brauchst — vor allem als Kriterium für Algorithmen.` },
        { type: 'code', code:
`//  [Capture] (Parameter) -> Rueckgabetyp { Koerper }
auto verdopple = [](int x) { return x * 2; };

std::cout << verdopple(21);    // 42

std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });` },
        { type: 'text', md:
`### Capture – Zugriff auf die Umgebung

In den eckigen Klammern legst du fest, welche äußeren Variablen das Lambda sehen darf und wie:

- \`[]\` — gar nichts
- \`[x]\` — \`x\` als **Kopie**
- \`[&x]\` — \`x\` als **Referenz** (Änderungen wirken nach außen)
- \`[=]\` — alles Benutzte per Kopie
- \`[&]\` — alles Benutzte per Referenz
- \`[this]\` — das umgebende Objekt` },
        { type: 'code', code:
`int grenze {10};

auto ueberGrenze = [grenze](int x) { return x > grenze; };   // Kopie
auto anzahl = std::count_if(v.begin(), v.end(), ueberGrenze);

int summe {0};
std::for_each(v.begin(), v.end(), [&summe](int x) { summe += x; });   // Referenz` },
        { type: 'warn', md:
`Ein Lambda, das per Referenz captured, darf die erfassten Variablen nicht überleben. Gibst du so ein Lambda aus einer Funktion zurück, verweist es auf zerstörte lokale Objekte — undefiniertes Verhalten. Capture in dem Fall per Kopie.` },
        { type: 'text', md:
`### mutable und generische Lambdas` },
        { type: 'code', code:
`// Kopien sind standardmaessig const - mutable hebt das auf
auto zaehler = [n = 0]() mutable { return ++n; };
zaehler();   // 1
zaehler();   // 2

// auto-Parameter: funktioniert mit jedem Typ (C++14)
auto ausgeben = [](const auto& x) { std::cout << x << '\\n'; };
ausgeben(42);
ausgeben("Text");` },
        { type: 'tip', md:
`Wird ein Lambda länger als ein paar Zeilen oder brauchst du es mehrfach, mach eine benannte Funktion daraus. Lambdas glänzen bei kurzen, einmalig verwendeten Kriterien.` }
      ],
      quiz: [
        {
          q: 'Was bedeutet `[&]` in einem Lambda?',
          options: [
            'Es captured nichts.',
            'Alle benutzten äußeren Variablen werden per Referenz erfasst.',
            'Alle werden kopiert.',
            'Es gibt eine Referenz zurück.'
          ],
          answer: 1,
          why: 'Änderungen wirken damit nach außen – aber das Lambda darf die erfassten Variablen nicht überleben.'
        },
        {
          q: 'Warum braucht dieses Lambda `mutable`?',
          code: `auto z = [n = 0]() mutable { return ++n; };`,
          options: [
            'Damit es einen Wert zurückgeben kann',
            'Weil per Kopie erfasste Variablen sonst const sind',
            'Damit es schneller läuft',
            'Es braucht es nicht'
          ],
          answer: 1,
          why: 'Der Aufrufoperator eines Lambdas ist standardmäßig const. mutable erlaubt das Verändern der kopierten Captures.'
        }
      ]
    },

    {
      id: 'l10-4',
      title: 'Modernes C++ im Alltag',
      summary: 'Namespaces, structured bindings, optional und gute Gewohnheiten.',
      blocks: [
        { type: 'text', md:
`### Namespaces

Ein Namensraum gruppiert Namen und verhindert Kollisionen zwischen Bibliotheken.` },
        { type: 'code', code:
`namespace mathe
{
    double quadrat(double x) { return x * x; }
}

std::cout << mathe::quadrat(3.0);

namespace m = mathe;      // Kurzalias` },
        { type: 'warn', md:
`Schreib \`using namespace std;\` nicht in Header-Dateien und am besten gar nicht global. Es zieht tausende Namen in deinen Bereich — Kollisionen mit eigenen Funktionen wie \`count\` oder \`distance\` sind vorprogrammiert. Gezielt geht es aber: \`using std::cout;\`.` },
        { type: 'text', md:
`### Structured Bindings (C++17)

Mehrere Werte auf einen Schlag auspacken:` },
        { type: 'code', code:
`std::pair<int, std::string> p {1, "eins"};
auto [nummer, name] = p;

for (const auto& [schluessel, wert] : meineMap)
    std::cout << schluessel << " = " << wert << '\\n';` },
        { type: 'text', md:
`### std::optional (C++17)

Drückt "vielleicht kein Wert" typsicher aus — besser als ein magischer Rückgabewert wie \`-1\`.` },
        { type: 'code', code:
`#include <optional>

std::optional<double> wurzel(double x)
{
    if (x < 0.0) return std::nullopt;
    return std::sqrt(x);
}

if (auto r = wurzel(16.0))
    std::cout << *r;                  // 4
std::cout << wurzel(-1.0).value_or(0.0);   // 0` },
        { type: 'text', md:
`### Kurz-Checkliste für sauberes modernes C++

- Initialisiere jede Variable, bevorzugt mit \`{}\`
- \`const\` / \`constexpr\`, wo immer möglich
- Große Objekte als \`const&\` übergeben
- Kein \`new\`/\`delete\` von Hand — \`std::vector\`, \`std::string\`, Smart Pointer
- Algorithmen aus \`<algorithm>\` statt handgeschriebener Schleifen
- Kompiliere mit \`-Wall -Wextra\` und nimm Warnungen ernst
- \`.at()\` statt \`[]\`, solange du beim Debuggen bist` },
        { type: 'tip', md:
`Zwei Werkzeuge, die dir echte Fehler zeigen, bevor sie teuer werden:

\`g++ -fsanitize=address,undefined -g main.cpp\` findet Speicherfehler und UB zur Laufzeit. Und ein Blick auf **cppreference.com** klärt fast jede Frage zur Standardbibliothek.` }
      ],
      quiz: [
        {
          q: 'Warum ist `using namespace std;` im Header problematisch?',
          options: [
            'Es verlangsamt das Kompilieren spürbar.',
            'Es zwingt jede Datei, die den Header einbindet, in denselben Namensraum – Kollisionen inklusive.',
            'Es funktioniert nur in main.',
            'Es ist gar kein Problem.'
          ],
          answer: 1,
          why: 'Nutzer deines Headers können sich nicht dagegen wehren. Im .cpp-Bereich einer einzelnen Datei ist es dagegen vertretbar.'
        },
        {
          q: 'Was gibt `wurzel(-1.0).value_or(0.0)` zurück, wenn die Funktion `std::nullopt` liefert?',
          options: ['nullopt', '0.0', '-1.0', 'Eine Exception'],
          answer: 1,
          why: 'value_or liefert den Ersatzwert, wenn kein Wert vorhanden ist. Mit .value() gäbe es dagegen eine std::bad_optional_access-Exception.'
        }
      ]
    }
  ]
});
