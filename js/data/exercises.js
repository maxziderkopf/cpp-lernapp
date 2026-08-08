/* Übungsaufgaben mit Musterlösungen.
   level: 1 = Einsteiger, 2 = Fortgeschritten, 3 = Knifflig */
window.EXERCISES = [

  /* ---------------- Kapitel 1–2: Grundlagen ---------------- */
  {
    id: 'a1', chapter: 'ch1', level: 1, title: 'Steckbrief ausgeben',
    prompt: 'Schreibe ein Programm, das Name, Alter und Lieblingssprache in drei Zeilen ausgibt. Nutze dafür Variablen, keine festen Texte in der Ausgabe.',
    hint: 'std::string für Text, int für das Alter. Mit << lassen sich Text und Variablen in einer Zeile verketten.',
    solution:
`#include <iostream>
#include <string>

int main()
{
    std::string name {"Max"};
    int alter {17};
    std::string sprache {"C++"};

    std::cout << "Name:    " << name << '\\n';
    std::cout << "Alter:   " << alter << '\\n';
    std::cout << "Sprache: " << sprache << '\\n';
}`,
    explain: 'Wichtig ist die Trennung: Die Daten stehen in Variablen, die Ausgabe formatiert sie nur. Willst du den Namen ändern, musst du genau eine Stelle anfassen.'
  },
  {
    id: 'a2', chapter: 'ch1', level: 1, title: 'Rechteck berechnen',
    prompt: 'Lies Breite und Höhe eines Rechtecks als double ein und gib Fläche und Umfang aus.',
    hint: 'Fläche = b * h, Umfang = 2 * (b + h). Mit std::cin >> liest du Werte ein.',
    solution:
`#include <iostream>

int main()
{
    double breite {};
    double hoehe {};

    std::cout << "Breite: ";
    std::cin >> breite;
    std::cout << "Hoehe: ";
    std::cin >> hoehe;

    std::cout << "Flaeche: " << breite * hoehe << '\\n';
    std::cout << "Umfang:  " << 2 * (breite + hoehe) << '\\n';
}`,
    explain: 'Die Klammern bei 2 * (breite + hoehe) sind nötig: * bindet stärker als +. Ohne sie käme 2*breite + hoehe heraus.'
  },
  {
    id: 'a3', chapter: 'ch2', level: 1, title: 'Sekunden umrechnen',
    prompt: 'Lies eine Anzahl Sekunden ein und gib sie im Format "h:mm:ss" aus. 3725 Sekunden ergeben also 1:02:05.',
    hint: 'Ganzzahldivision und Modulo sind hier genau die richtigen Werkzeuge: / 3600 liefert die Stunden, % 60 die Restsekunden.',
    solution:
`#include <iostream>

int main()
{
    int gesamt {};
    std::cout << "Sekunden: ";
    std::cin >> gesamt;

    int stunden  {gesamt / 3600};
    int minuten  {(gesamt % 3600) / 60};
    int sekunden {gesamt % 60};

    std::cout << stunden << ':';
    if (minuten < 10)  std::cout << '0';
    std::cout << minuten << ':';
    if (sekunden < 10) std::cout << '0';
    std::cout << sekunden << '\\n';
}`,
    explain: 'Erst die größte Einheit abziehen, dann mit dem Rest weiterrechnen. Die führende Null musst du selbst ergänzen – oder eleganter mit std::setw(2) und std::setfill(\'0\') aus <iomanip>.'
  },
  {
    id: 'a4', chapter: 'ch2', level: 2, title: 'Zahlen tauschen',
    prompt: 'Schreibe eine Funktion, die die Werte zweier int-Variablen vertauscht. Der Aufrufer soll die Änderung sehen.',
    hint: 'Per Wert übergebene Parameter sind Kopien. Du brauchst Referenzen.',
    solution:
`#include <iostream>

void tausche(int& a, int& b)
{
    int temp {a};
    a = b;
    b = temp;
}

int main()
{
    int x {3};
    int y {8};

    tausche(x, y);
    std::cout << x << ' ' << y << '\\n';   // 8 3
}`,
    explain: 'Ohne die & wären a und b Kopien und der Tausch bliebe wirkungslos. In echtem Code gibt es dafür std::swap(x, y) – aber die Mechanik solltest du verstanden haben.'
  },
  {
    id: 'a5', chapter: 'ch2', level: 2, title: 'Temperatur-Tabelle',
    prompt: 'Gib eine Tabelle von 0 °C bis 100 °C in 10er-Schritten mit der jeweiligen Fahrenheit-Entsprechung aus. Formel: F = C * 9/5 + 32.',
    hint: 'Achtung bei 9/5 – das ist Ganzzahldivision und ergibt 1. Schreib 9.0/5.0.',
    solution:
`#include <iostream>

int main()
{
    std::cout << "C\\tF\\n";

    for (int c {0}; c <= 100; c += 10)
    {
        double f {c * 9.0 / 5.0 + 32.0};
        std::cout << c << '\\t' << f << '\\n';
    }
}`,
    explain: 'Der Klassiker: 9/5 mit zwei ints ergibt 1, alle Werte wären falsch. Sobald ein Operand double ist, rechnet C++ in Gleitkomma.'
  },

  /* ---------------- Kapitel 3–4: Operatoren & Kontrollfluss ---------------- */
  {
    id: 'a6', chapter: 'ch4', level: 1, title: 'Gerade oder ungerade',
    prompt: 'Lies eine ganze Zahl ein und gib aus, ob sie gerade oder ungerade ist. Behandle die 0 gesondert.',
    hint: 'n % 2 == 0 bedeutet gerade. Prüfe die 0 vor allem anderen.',
    solution:
`#include <iostream>

int main()
{
    int n {};
    std::cout << "Zahl: ";
    std::cin >> n;

    if (n == 0)
        std::cout << "Null\\n";
    else if (n % 2 == 0)
        std::cout << "gerade\\n";
    else
        std::cout << "ungerade\\n";
}`,
    explain: 'Die Reihenfolge zählt: Stünde die Prüfung auf gerade zuerst, würde 0 als "gerade" gemeldet – mathematisch korrekt, aber nicht das, was die Aufgabe verlangt.'
  },
  {
    id: 'a7', chapter: 'ch4', level: 1, title: 'FizzBuzz',
    prompt: 'Gib die Zahlen 1 bis 100 aus. Bei Vielfachen von 3 stattdessen "Fizz", bei Vielfachen von 5 "Buzz", bei Vielfachen von beiden "FizzBuzz".',
    hint: 'Prüfe den Fall "durch 3 UND durch 5" zuerst, sonst wird er nie erreicht.',
    solution:
`#include <iostream>

int main()
{
    for (int i {1}; i <= 100; ++i)
    {
        if (i % 15 == 0)
            std::cout << "FizzBuzz\\n";
        else if (i % 3 == 0)
            std::cout << "Fizz\\n";
        else if (i % 5 == 0)
            std::cout << "Buzz\\n";
        else
            std::cout << i << '\\n';
    }
}`,
    explain: 'i % 15 == 0 ist die Kurzform für "durch 3 und durch 5 teilbar". Kommt diese Prüfung nicht zuerst, fängt schon der Fizz-Zweig alle Vielfachen von 15 ab.'
  },
  {
    id: 'a8', chapter: 'ch4', level: 2, title: 'Zahlenraten',
    prompt: 'Das Programm denkt sich eine Zahl zwischen 1 und 100. Der Nutzer rät, das Programm antwortet mit "zu hoch" oder "zu niedrig" und zählt die Versuche.',
    hint: 'do-while passt hier gut. Für Zufall: <random> mit mt19937.',
    solution:
`#include <iostream>
#include <random>

int main()
{
    std::random_device rd {};
    std::mt19937 gen {rd()};
    std::uniform_int_distribution<int> verteilung {1, 100};

    const int gesucht {verteilung(gen)};
    int tipp {};
    int versuche {0};

    do
    {
        std::cout << "Dein Tipp: ";
        std::cin >> tipp;
        ++versuche;

        if (tipp > gesucht)      std::cout << "Zu hoch!\\n";
        else if (tipp < gesucht) std::cout << "Zu niedrig!\\n";
    }
    while (tipp != gesucht);

    std::cout << "Richtig, nach " << versuche << " Versuchen.\\n";
}`,
    explain: 'do-while ist hier richtig, weil mindestens einmal geraten werden muss. <random> ist dem alten rand() vorzuziehen: bessere Verteilung und ein sauber begrenzter Bereich ohne Modulo-Trick.'
  },
  {
    id: 'a9', chapter: 'ch4', level: 2, title: 'Einmaleins-Tafel',
    prompt: 'Gib eine 10x10-Multiplikationstabelle mit sauber ausgerichteten Spalten aus.',
    hint: 'Zwei verschachtelte Schleifen. Für die Ausrichtung std::setw(4) aus <iomanip>.',
    solution:
`#include <iostream>
#include <iomanip>

int main()
{
    for (int zeile {1}; zeile <= 10; ++zeile)
    {
        for (int spalte {1}; spalte <= 10; ++spalte)
            std::cout << std::setw(4) << zeile * spalte;

        std::cout << '\\n';
    }
}`,
    explain: 'setw(4) reserviert vier Zeichen Breite für die nächste Ausgabe. Anders als \\t funktioniert das unabhängig von der Tabulatorbreite des Terminals.'
  },
  {
    id: 'a10', chapter: 'ch4', level: 2, title: 'Quersumme',
    prompt: 'Berechne die Quersumme einer eingelesenen positiven ganzen Zahl. Aus 1234 wird 10.',
    hint: 'n % 10 liefert die letzte Ziffer, n / 10 schneidet sie ab. Wiederholen, bis n gleich 0 ist.',
    solution:
`#include <iostream>

int quersumme(int n)
{
    int summe {0};
    while (n > 0)
    {
        summe += n % 10;
        n /= 10;
    }
    return summe;
}

int main()
{
    int zahl {};
    std::cin >> zahl;
    std::cout << quersumme(zahl) << '\\n';
}`,
    explain: 'Das Paar aus % 10 und / 10 ist das Standardmuster zum Zerlegen von Zahlen in Ziffern. Da n per Wert übergeben wird, darf die Funktion es gefahrlos verändern.'
  },
  {
    id: 'a11', chapter: 'ch4', level: 3, title: 'Primzahlen bis n',
    prompt: 'Gib alle Primzahlen bis zu einer eingelesenen Zahl n aus. Achte darauf, dass die Prüfung nicht unnötig langsam wird.',
    hint: 'Es genügt, Teiler bis zur Wurzel von n zu prüfen – und nach der 2 nur noch ungerade Teiler.',
    solution:
`#include <iostream>

bool istPrim(int n)
{
    if (n < 2)      return false;
    if (n == 2)     return true;
    if (n % 2 == 0) return false;

    for (int t {3}; t * t <= n; t += 2)
        if (n % t == 0)
            return false;

    return true;
}

int main()
{
    int n {};
    std::cin >> n;

    for (int i {2}; i <= n; ++i)
        if (istPrim(i))
            std::cout << i << ' ';

    std::cout << '\\n';
}`,
    explain: 't * t <= n statt t <= sqrt(n) vermeidet Gleitkomma und ist schneller. Hat n einen Teiler größer als seine Wurzel, gibt es zwangsläufig auch einen kleineren – man muss also nur bis dorthin suchen.'
  },

  /* ---------------- Kapitel 5–6: Funktionen, Referenzen ---------------- */
  {
    id: 'a12', chapter: 'ch5', level: 1, title: 'Fakultät',
    prompt: 'Schreibe eine Funktion, die die Fakultät einer Zahl berechnet – einmal iterativ und einmal rekursiv.',
    hint: '0! ist per Definition 1. Die Rekursion braucht genau diesen Abbruchfall.',
    solution:
`#include <iostream>

long long fakultaetIterativ(int n)
{
    long long ergebnis {1};
    for (int i {2}; i <= n; ++i)
        ergebnis *= i;
    return ergebnis;
}

long long fakultaetRekursiv(int n)
{
    if (n <= 1)
        return 1;                          // Abbruchbedingung
    return n * fakultaetRekursiv(n - 1);
}

int main()
{
    std::cout << fakultaetIterativ(10) << '\\n';   // 3628800
    std::cout << fakultaetRekursiv(10) << '\\n';
}`,
    explain: 'long long statt int, weil 13! den int-Bereich bereits sprengt. Jede Rekursion braucht einen Abbruchfall – fehlt er, läuft der Stack über.'
  },
  {
    id: 'a13', chapter: 'ch5', level: 2, title: 'Statistik-Funktionen',
    prompt: 'Schreibe Funktionen für Minimum, Maximum und Durchschnitt eines std::vector<int>. Der Vektor soll nicht kopiert werden.',
    hint: 'const std::vector<int>& als Parameter. Denk an den leeren Vektor.',
    solution:
`#include <iostream>
#include <vector>
#include <stdexcept>

int minimum(const std::vector<int>& v)
{
    if (v.empty())
        throw std::invalid_argument{"leerer Vektor"};

    int kleinstes {v.front()};
    for (const auto& x : v)
        if (x < kleinstes)
            kleinstes = x;
    return kleinstes;
}

double durchschnitt(const std::vector<int>& v)
{
    if (v.empty())
        throw std::invalid_argument{"leerer Vektor"};

    long long summe {0};
    for (const auto& x : v)
        summe += x;

    return static_cast<double>(summe) / v.size();
}

int main()
{
    std::vector<int> werte {4, 8, 15, 16, 23, 42};
    std::cout << minimum(werte) << ' ' << durchschnitt(werte) << '\\n';
}`,
    explain: 'Zwei Details entscheiden über Korrektheit: der static_cast<double> vor der Division (sonst Ganzzahldivision) und die Prüfung auf den leeren Vektor. In der Praxis nimmst du std::min_element und std::accumulate.'
  },
  {
    id: 'a14', chapter: 'ch6', level: 2, title: 'Vektor umkehren',
    prompt: 'Kehre die Reihenfolge der Elemente eines std::vector<int> in-place um, ohne einen zweiten Vektor anzulegen.',
    hint: 'Zwei Indizes: einer von vorn, einer von hinten. Tauschen und aufeinander zulaufen lassen.',
    solution:
`#include <iostream>
#include <vector>

void umkehren(std::vector<int>& v)
{
    std::size_t links {0};
    std::size_t rechts {v.size()};

    while (links + 1 < rechts)
    {
        --rechts;
        std::swap(v[links], v[rechts]);
        ++links;
    }
}

int main()
{
    std::vector<int> v {1, 2, 3, 4, 5};
    umkehren(v);

    for (const auto& x : v)
        std::cout << x << ' ';        // 5 4 3 2 1
}`,
    explain: 'Weil size() unsigned ist, ist v.size() - 1 bei leerem Vektor eine Katastrophe. Deshalb hier das Dekrementieren innerhalb der Schleife statt vorab. Fertige Lösung: std::reverse(v.begin(), v.end()).'
  },
  {
    id: 'a15', chapter: 'ch6', level: 3, title: 'Speicherleck finden',
    prompt: 'Der folgende Code hat drei Probleme. Finde und behebe sie:\n\nvoid f(int n) {\n    int* daten = new int[n];\n    for (int i = 0; i <= n; ++i) daten[i] = i;\n    if (n > 100) return;\n    delete daten;\n}',
    hint: 'Achte auf die Schleifenbedingung, den frühen return und die Form des delete bei Arrays.',
    solution:
`#include <vector>

// Problem 1: i <= n greift ein Element zu weit (off-by-one)
// Problem 2: bei fruehem return wird delete uebersprungen -> Leck
// Problem 3: fuer new[] braucht es delete[], nicht delete

// Direkte Reparatur:
void fRepariert(int n)
{
    int* daten {new int[n]};

    for (int i {0}; i < n; ++i)     // < statt <=
        daten[i] = i;

    delete[] daten;                  // delete[] und vor jedem return
}

// Besser: gar nicht erst von Hand verwalten
void fModern(int n)
{
    std::vector<int> daten (static_cast<std::size_t>(n));

    for (std::size_t i {0}; i < daten.size(); ++i)
        daten[i] = static_cast<int>(i);

}   // Speicher wird automatisch freigegeben - auch bei return oder Exception`,
    explain: 'Alle drei Fehler verschwinden mit std::vector von selbst: Die Größe ist bekannt, die Freigabe passiert im Destruktor auf jedem Ausgangspfad. Genau deshalb ist manuelles new[] in modernem C++ die Ausnahme.'
  },

  /* ---------------- Kapitel 7: Container ---------------- */
  {
    id: 'a16', chapter: 'ch7', level: 1, title: 'Palindrom prüfen',
    prompt: 'Prüfe, ob ein eingelesenes Wort ein Palindrom ist (vorwärts wie rückwärts gleich). Groß-/Kleinschreibung soll egal sein.',
    hint: 'std::tolower aus <cctype> normalisiert die Zeichen. Dann von beiden Enden vergleichen.',
    solution:
`#include <iostream>
#include <string>
#include <cctype>

bool istPalindrom(const std::string& s)
{
    std::size_t links {0};
    std::size_t rechts {s.size()};

    while (links + 1 < rechts)
    {
        --rechts;
        char a {static_cast<char>(std::tolower(static_cast<unsigned char>(s[links])))};
        char b {static_cast<char>(std::tolower(static_cast<unsigned char>(s[rechts])))};

        if (a != b)
            return false;

        ++links;
    }
    return true;
}

int main()
{
    std::string wort {};
    std::cin >> wort;
    std::cout << (istPalindrom(wort) ? "Palindrom" : "kein Palindrom") << '\\n';
}`,
    explain: 'Der Cast auf unsigned char vor std::tolower ist kein Schmuck: Bei negativen char-Werten wäre der Aufruf sonst undefiniertes Verhalten.'
  },
  {
    id: 'a17', chapter: 'ch7', level: 2, title: 'Wörter zählen',
    prompt: 'Lies eine Textzeile ein und zähle, wie oft jedes Wort vorkommt. Gib das Ergebnis alphabetisch sortiert aus.',
    hint: 'std::map<std::string, int> sortiert automatisch. Mit std::istringstream lässt sich eine Zeile in Wörter zerlegen.',
    solution:
`#include <iostream>
#include <sstream>
#include <string>
#include <map>

int main()
{
    std::string zeile {};
    std::getline(std::cin, zeile);

    std::map<std::string, int> haeufigkeit {};
    std::istringstream stream {zeile};
    std::string wort {};

    while (stream >> wort)
        ++haeufigkeit[wort];

    for (const auto& [w, anzahl] : haeufigkeit)
        std::cout << w << ": " << anzahl << '\\n';
}`,
    explain: '++haeufigkeit[wort] nutzt aus, dass operator[] fehlende Schlüssel mit 0 anlegt – der erste Treffer wird also automatisch zu 1. Die map hält die Wörter sortiert, das Ausgeben ist damit erledigt.'
  },
  {
    id: 'a18', chapter: 'ch7', level: 2, title: 'Duplikate entfernen',
    prompt: 'Entferne aus einem std::vector<int> alle doppelten Werte und behalte die ursprüngliche Reihenfolge der ersten Vorkommen bei.',
    hint: 'Ein std::set merkt sich, was schon gesehen wurde. insert() verrät, ob der Wert neu war.',
    solution:
`#include <iostream>
#include <vector>
#include <set>

std::vector<int> ohneDuplikate(const std::vector<int>& v)
{
    std::set<int> gesehen {};
    std::vector<int> ergebnis {};
    ergebnis.reserve(v.size());

    for (const auto& x : v)
        if (gesehen.insert(x).second)   // second == true -> war neu
            ergebnis.push_back(x);

    return ergebnis;
}

int main()
{
    std::vector<int> v {3, 1, 3, 7, 1, 9};

    for (const auto& x : ohneDuplikate(v))
        std::cout << x << ' ';          // 3 1 7 9
}`,
    explain: 'set::insert liefert ein Paar aus Iterator und bool. Das bool ist true, wenn eingefügt wurde – ideal als Wurde-schon-gesehen-Prüfung in einem Schritt. Ein reines std::sort + std::unique wäre schneller, würde aber die Reihenfolge zerstören.'
  },
  {
    id: 'a19', chapter: 'ch7', level: 3, title: 'Note aus Punkten – mit Statistik',
    prompt: 'Lies beliebig viele Punktzahlen (0–100) ein, bis eine negative Zahl kommt. Gib danach Durchschnitt, beste und schlechteste Punktzahl sowie die Notenverteilung aus.',
    hint: 'Sammle die Werte in einem Vektor. Für die Verteilung reicht ein std::map<char, int> oder ein Array.',
    solution:
`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <map>

char note(int punkte)
{
    if (punkte >= 90) return '1';
    if (punkte >= 75) return '2';
    if (punkte >= 60) return '3';
    if (punkte >= 45) return '4';
    return '5';
}

int main()
{
    std::vector<int> punkte {};
    int eingabe {};

    std::cout << "Punkte (negativ = Ende):\\n";
    while (std::cin >> eingabe && eingabe >= 0)
        punkte.push_back(eingabe);

    if (punkte.empty())
    {
        std::cout << "Keine Daten.\\n";
        return 0;
    }

    const int summe {std::accumulate(punkte.begin(), punkte.end(), 0)};
    const auto [min, max] {std::minmax_element(punkte.begin(), punkte.end())};

    std::cout << "Anzahl:       " << punkte.size() << '\\n';
    std::cout << "Durchschnitt: " << static_cast<double>(summe) / punkte.size() << '\\n';
    std::cout << "Bester:       " << *max << '\\n';
    std::cout << "Schlechtester: " << *min << '\\n';

    std::map<char, int> verteilung {};
    for (const auto& p : punkte)
        ++verteilung[note(p)];

    for (const auto& [n, anzahl] : verteilung)
        std::cout << "Note " << n << ": " << std::string(static_cast<std::size_t>(anzahl), '*') << '\\n';
}`,
    explain: 'std::minmax_element liefert beide Extremwerte in einem Durchlauf. Die Structured Bindings packen das zurückgegebene Paar direkt aus. std::string(n, \'*\') erzeugt einen Balken aus n Sternen – ein bequemer Weg zum Textdiagramm.'
  },

  /* ---------------- Kapitel 8–10: Klassen & Fortgeschrittenes ---------------- */
  {
    id: 'a20', chapter: 'ch8', level: 2, title: 'Klasse Bruch',
    prompt: 'Schreibe eine Klasse Bruch mit Zähler und Nenner. Sie soll gekürzt speichern, Addition unterstützen und sich mit << ausgeben lassen. Nenner 0 soll abgelehnt werden.',
    hint: 'Kürzen über den größten gemeinsamen Teiler (std::gcd aus <numeric>). Das Kürzen gehört in den Konstruktor.',
    solution:
`#include <iostream>
#include <numeric>
#include <stdexcept>

class Bruch
{
private:
    int zaehler {0};
    int nenner {1};

    void kuerzen()
    {
        const int t {std::gcd(zaehler, nenner)};
        if (t > 1)
        {
            zaehler /= t;
            nenner  /= t;
        }
        if (nenner < 0)          // Vorzeichen immer im Zaehler
        {
            zaehler = -zaehler;
            nenner  = -nenner;
        }
    }

public:
    Bruch(int z, int n) : zaehler {z}, nenner {n}
    {
        if (n == 0)
            throw std::invalid_argument{"Nenner darf nicht 0 sein"};
        kuerzen();
    }

    Bruch operator+(const Bruch& r) const
    {
        return Bruch{zaehler * r.nenner + r.zaehler * nenner,
                     nenner * r.nenner};
    }

    int getZaehler() const { return zaehler; }
    int getNenner()  const { return nenner; }
};

std::ostream& operator<<(std::ostream& os, const Bruch& b)
{
    return os << b.getZaehler() << '/' << b.getNenner();
}

int main()
{
    Bruch a {1, 2};
    Bruch b {1, 3};
    std::cout << a + b << '\\n';    // 5/6
}`,
    explain: 'Der Konstruktor stellt die Invariante her (gekürzt, Nenner positiv, nie 0) – danach kann kein Bruch-Objekt mehr ungültig sein. Genau dafür gibt es Kapselung. kuerzen() ist private, weil es reine Interna sind.'
  },
  {
    id: 'a21', chapter: 'ch8', level: 2, title: 'Klasse Stack',
    prompt: 'Implementiere eine einfache Stack-Klasse für int mit push, pop, top, empty und size. Nutze intern einen std::vector.',
    hint: 'pop auf einem leeren Stack sollte eine Exception werfen, nicht abstürzen.',
    solution:
`#include <iostream>
#include <vector>
#include <stdexcept>

class Stack
{
private:
    std::vector<int> daten {};

public:
    void push(int wert) { daten.push_back(wert); }

    int pop()
    {
        if (daten.empty())
            throw std::out_of_range{"pop auf leerem Stack"};

        const int oben {daten.back()};
        daten.pop_back();
        return oben;
    }

    int top() const
    {
        if (daten.empty())
            throw std::out_of_range{"top auf leerem Stack"};
        return daten.back();
    }

    bool empty() const { return daten.empty(); }
    std::size_t size() const { return daten.size(); }
};

int main()
{
    Stack s {};
    s.push(1);
    s.push(2);
    s.push(3);

    while (!s.empty())
        std::cout << s.pop() << ' ';    // 3 2 1
}`,
    explain: 'Der Stack braucht weder Destruktor noch Kopierkonstruktor – der vector erledigt die Speicherverwaltung. Das ist die Rule of Zero in Aktion. top() und die Abfragen sind const, weil sie nichts verändern.'
  },
  {
    id: 'a22', chapter: 'ch9', level: 3, title: 'Formen polymorph verwalten',
    prompt: 'Erstelle eine abstrakte Basisklasse Form mit flaeche() und name(). Leite Kreis, Rechteck und Dreieck ab, sammle sie in einem Container und gib alle sortiert nach Fläche aus.',
    hint: 'std::vector<std::unique_ptr<Form>> plus std::sort mit einem Lambda als Kriterium. Denk an den virtuellen Destruktor.',
    solution:
`#include <iostream>
#include <vector>
#include <memory>
#include <algorithm>
#include <string>

class Form
{
public:
    virtual double flaeche() const = 0;
    virtual std::string name() const = 0;
    virtual ~Form() = default;              // Pflicht bei Polymorphie
};

class Kreis : public Form
{
    double r {};
public:
    explicit Kreis(double radius) : r {radius} { }
    double flaeche() const override { return 3.14159265358979 * r * r; }
    std::string name() const override { return "Kreis"; }
};

class Rechteck : public Form
{
    double b {}, h {};
public:
    Rechteck(double breite, double hoehe) : b {breite}, h {hoehe} { }
    double flaeche() const override { return b * h; }
    std::string name() const override { return "Rechteck"; }
};

class Dreieck : public Form
{
    double g {}, h {};
public:
    Dreieck(double grund, double hoehe) : g {grund}, h {hoehe} { }
    double flaeche() const override { return g * h / 2.0; }
    std::string name() const override { return "Dreieck"; }
};

int main()
{
    std::vector<std::unique_ptr<Form>> formen {};
    formen.push_back(std::make_unique<Kreis>(1.0));
    formen.push_back(std::make_unique<Rechteck>(2.0, 3.0));
    formen.push_back(std::make_unique<Dreieck>(4.0, 1.0));

    std::sort(formen.begin(), formen.end(),
              [](const auto& a, const auto& b) { return a->flaeche() < b->flaeche(); });

    for (const auto& f : formen)
        std::cout << f->name() << ": " << f->flaeche() << '\\n';
}`,
    explain: 'unique_ptr ist hier nötig, weil ein vector<Form> wegen der abstrakten Basisklasse gar nicht möglich wäre – und per Wert würde Slicing die abgeleiteten Teile abschneiden. Das Lambda vergleicht die Flächen, ohne dass der Vektor die konkreten Typen kennen muss.'
  },
  {
    id: 'a23', chapter: 'ch10', level: 2, title: 'Generische Funktionen',
    prompt: 'Schreibe eine Template-Funktion, die das größte Element eines std::vector<T> zurückgibt, und eine zweite, die alle Elemente ausgibt.',
    hint: 'template <typename T>. Bei leerem Vektor eine Exception werfen. Rückgabe als const T& vermeidet eine Kopie.',
    solution:
`#include <iostream>
#include <vector>
#include <string>
#include <stdexcept>

template <typename T>
const T& groesstes(const std::vector<T>& v)
{
    if (v.empty())
        throw std::invalid_argument{"leerer Vektor"};

    const T* max {&v.front()};
    for (const auto& x : v)
        if (*max < x)
            max = &x;

    return *max;
}

template <typename T>
void ausgeben(const std::vector<T>& v)
{
    for (const auto& x : v)
        std::cout << x << ' ';
    std::cout << '\\n';
}

int main()
{
    std::vector<int> zahlen {3, 9, 2};
    std::vector<std::string> woerter {"birne", "apfel", "zitrone"};

    ausgeben(zahlen);
    std::cout << groesstes(zahlen) << '\\n';     // 9
    std::cout << groesstes(woerter) << '\\n';    // zitrone
}`,
    explain: 'Die einzige Anforderung an T ist ein funktionierender operator< – deshalb klappt dieselbe Funktion für int und std::string. Die Rückgabe als const T& spart bei großen Typen die Kopie; der Zeiger im Inneren dient nur dazu, kein Objekt kopieren zu müssen.'
  },
  {
    id: 'a24', chapter: 'ch10', level: 3, title: 'Mini-Adressbuch',
    prompt: 'Baue ein Konsolenprogramm mit Menü: Kontakt hinzufügen, alle anzeigen, nach Namen suchen, löschen, beenden. Nutze struct, std::vector und Algorithmen.',
    hint: 'do-while für das Menü, std::find_if zum Suchen, erase-remove zum Löschen. Achte auf das Mischen von >> und getline.',
    solution:
`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>

struct Kontakt
{
    std::string name {};
    std::string telefon {};
};

void anzeigen(const std::vector<Kontakt>& liste)
{
    if (liste.empty())
    {
        std::cout << "(leer)\\n";
        return;
    }
    for (const auto& k : liste)
        std::cout << "- " << k.name << ": " << k.telefon << '\\n';
}

int main()
{
    std::vector<Kontakt> kontakte {};
    int auswahl {};

    do
    {
        std::cout << "\\n1) Hinzufuegen  2) Anzeigen  3) Suchen  4) Loeschen  0) Ende\\n> ";
        if (!(std::cin >> auswahl))
            break;
        std::cin.ignore(10000, '\\n');       // Rest der Zeile verwerfen

        if (auswahl == 1)
        {
            Kontakt k {};
            std::cout << "Name: ";
            std::getline(std::cin, k.name);
            std::cout << "Telefon: ";
            std::getline(std::cin, k.telefon);
            kontakte.push_back(k);
        }
        else if (auswahl == 2)
        {
            anzeigen(kontakte);
        }
        else if (auswahl == 3)
        {
            std::string gesucht {};
            std::cout << "Name: ";
            std::getline(std::cin, gesucht);

            auto it = std::find_if(kontakte.begin(), kontakte.end(),
                                   [&gesucht](const Kontakt& k) { return k.name == gesucht; });

            if (it != kontakte.end())
                std::cout << it->name << ": " << it->telefon << '\\n';
            else
                std::cout << "Nicht gefunden.\\n";
        }
        else if (auswahl == 4)
        {
            std::string gesucht {};
            std::cout << "Name: ";
            std::getline(std::cin, gesucht);

            const auto vorher {kontakte.size()};
            kontakte.erase(std::remove_if(kontakte.begin(), kontakte.end(),
                                          [&gesucht](const Kontakt& k) { return k.name == gesucht; }),
                           kontakte.end());

            std::cout << (vorher - kontakte.size()) << " Eintrag/Eintraege geloescht.\\n";
        }
    }
    while (auswahl != 0);
}`,
    explain: 'Der std::cin.ignore nach dem >> ist der Schlüssel: Ohne ihn bliebe der Zeilenumbruch im Puffer und das erste getline würde sofort leer zurückkommen. Beim Löschen zeigt sich das erase-remove-Idiom: remove_if allein verkleinert den Vektor nicht.'
  }
];
