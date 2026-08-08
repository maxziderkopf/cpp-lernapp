/* Referenz-Spickzettel: schnelles Nachschlagen der Syntax */
window.REFERENCE = [
  {
    id: 'r-grund', icon: '🚀', title: 'Programmgerüst & Ausgabe',
    entries: [
      { label: 'Grundgerüst', code: `#include <iostream>\n\nint main()\n{\n    std::cout << "Hallo\\n";\n    return 0;\n}` },
      { label: 'Ausgabe verketten', code: `std::cout << "a=" << a << ", b=" << b << '\\n';\nstd::cerr << "Fehlermeldung\\n";   // ungepuffert` },
      { label: 'Eingabe', code: `int n {};\nstd::cin >> n;                    // ein Wort/Wert\nstd::getline(std::cin, zeile);    // ganze Zeile\nstd::cin >> std::ws;              // Whitespace verwerfen` },
      { label: 'Kompilieren', code: `g++ -std=c++20 -Wall -Wextra main.cpp -o app\ng++ -fsanitize=address,undefined -g main.cpp   # Fehlersuche` }
    ]
  },
  {
    id: 'r-var', icon: '🔢', title: 'Variablen & Typen',
    entries: [
      { label: 'Initialisierung', code: `int a {5};          // bevorzugt\nint b {};           // 0\nauto c {3.14};      // double\nconst int d {10};   // unveraenderlich\nconstexpr int e {8}; // zur Compilezeit bekannt` },
      { label: 'Eingebaute Typen', code: `bool     b {true};\nchar     c {'A'};\nint      i {42};\nlong long ll {9'000'000'000};\nfloat    f {1.5f};\ndouble   d {1.5};\nunsigned u {7u};` },
      { label: 'Feste Breiten', code: `#include <cstdint>\nstd::int32_t  a {};\nstd::uint64_t b {};\nstd::size_t   i {};   // fuer Indizes und Groessen` },
      { label: 'Umwandlung', code: `double q = static_cast<double>(a) / b;\nint n = static_cast<int>(3.9);   // 3 (abgeschnitten)` },
      { label: 'Grenzen', code: `#include <limits>\nstd::numeric_limits<int>::max();\nstd::numeric_limits<double>::min();` }
    ]
  },
  {
    id: 'r-op', icon: '➗', title: 'Operatoren',
    entries: [
      { label: 'Arithmetik', code: `a + b   a - b   a * b\na / b   // Ganzzahldivision bei zwei ints!\na % b   // Rest, nur fuer Ganzzahlen` },
      { label: 'Zuweisung', code: `a += b;  a -= b;  a *= b;  a /= b;  a %= b;\n++a;     // Praefix: erhoeht, liefert neuen Wert\na++;     // Postfix: liefert alten Wert` },
      { label: 'Vergleich & Logik', code: `==  !=  <  <=  >  >=\n&&  ||  !          // mit Kurzschluss-Auswertung\nbedingung ? x : y  // ternaerer Operator` },
      { label: 'Bitweise', code: `a & b   a | b   a ^ b   ~a\na << 2  // links schieben (mal 4)\na >> 1  // rechts schieben (durch 2)` }
    ]
  },
  {
    id: 'r-flow', icon: '🔀', title: 'Kontrollfluss',
    entries: [
      { label: 'if / else', code: `if (bedingung)\n{\n    // ...\n}\nelse if (andere)\n{\n}\nelse\n{\n}\n\nif (int r = f(); r > 0) { }   // C++17` },
      { label: 'switch', code: `switch (wert)\n{\n    case 1:\n        // ...\n        break;\n    case 2:\n    case 3:\n        break;\n    default:\n        break;\n}` },
      { label: 'Schleifen', code: `while (bedingung) { }\n\ndo { } while (bedingung);\n\nfor (int i {0}; i < n; ++i) { }\n\nfor (const auto& x : container) { }` },
      { label: 'Sprung', code: `break;     // Schleife/switch verlassen\ncontinue;  // naechste Iteration\nreturn x;  // Funktion verlassen` }
    ]
  },
  {
    id: 'r-fn', icon: '🧰', title: 'Funktionen',
    entries: [
      { label: 'Definition & Deklaration', code: `int addiere(int a, int b);          // Deklaration (Header)\n\nint addiere(int a, int b)           // Definition (.cpp)\n{\n    return a + b;\n}` },
      { label: 'Parameterübergabe', code: `void f(int x);                 // Kopie - kleine Typen\nvoid f(const std::string& s);  // ohne Kopie, nur lesend\nvoid f(std::vector<int>& v);   // veraendernd\nvoid f(std::string_view s);    // nur lesender Text` },
      { label: 'Überladung & Defaults', code: `int  max(int a, int b);\ndouble max(double a, double b);\n\nvoid log(std::string t, bool zeit = true);   // Default nur im Header` },
      { label: 'Lambda', code: `auto f = [](int x) { return x * 2; };\n\n[]      // nichts erfassen\n[x]     // x als Kopie\n[&x]    // x als Referenz\n[=] [&] // alles per Kopie / Referenz\n[n = 0]() mutable { return ++n; };` }
    ]
  },
  {
    id: 'r-ptr', icon: '📍', title: 'Referenzen, Zeiger & Speicher',
    entries: [
      { label: 'Referenz', code: `int  x {5};\nint& r {x};       // Zweitname, muss initialisiert werden\nr = 8;            // x ist jetzt 8` },
      { label: 'Zeiger', code: `int* p {&x};      // Adresse von x\nstd::cout << *p;  // dereferenzieren\np = nullptr;\nif (p) { }        // vor Zugriff pruefen` },
      { label: 'Smart Pointer', code: `#include <memory>\n\nauto u = std::make_unique<int>(42);   // ein Besitzer\nauto s = std::make_shared<int>(42);   // mehrere Besitzer\n// kein delete noetig` },
      { label: 'Roh (vermeiden)', code: `int* p = new int{5};\ndelete p;\n\nint* a = new int[10];\ndelete[] a;      // Klammern nicht vergessen!` }
    ]
  },
  {
    id: 'r-str', icon: '📝', title: 'std::string',
    entries: [
      { label: 'Anlegen', code: `#include <string>\n\nstd::string s {"Hallo"};\nstd::string t (3, 'x');   // "xxx"\ns += " Welt";` },
      { label: 'Zugriff & Info', code: `s.size();  s.length();  s.empty();\ns[0];      s.at(0);     // at() prueft den Index\ns.front(); s.back();` },
      { label: 'Suchen & Ändern', code: `s.find("Welt");            // Index oder std::string::npos\ns.substr(0, 5);\ns.replace(0, 5, "Hey");\ns.push_back('!');\ns.insert(0, ">> ");\ns.erase(0, 3);\ns.clear();` },
      { label: 'Umwandeln', code: `int n = std::stoi("42");\ndouble d = std::stod("3.14");\nstd::string s = std::to_string(42);` }
    ]
  },
  {
    id: 'r-cont', icon: '📦', title: 'Container',
    entries: [
      { label: 'std::vector', code: `#include <vector>\n\nstd::vector<int> v {1, 2, 3};\nstd::vector<int> w (10);      // 10 Nullen!\n\nv.push_back(4);  v.pop_back();\nv.size();  v.empty();  v.clear();\nv.at(0);   v.front();  v.back();\nv.insert(v.begin(), 0);\nv.erase(v.begin());\nv.reserve(1000);` },
      { label: 'std::array', code: `#include <array>\nstd::array<int, 5> a {1, 2, 3, 4, 5};\na.size();  a.at(2);` },
      { label: 'std::map / set', code: `#include <map>\n#include <set>\n\nstd::map<std::string, int> m;\nm["a"] = 1;                 // legt fehlende Schluessel an!\nm.count("a");  m.contains("a");   // C++20\nm.find("a") != m.end();\n\nstd::set<int> s {3, 1, 3};   // {1, 3} sortiert, ohne Duplikate` },
      { label: 'Durchlaufen', code: `for (const auto& x : v) { }                 // lesen\nfor (auto& x : v) { x *= 2; }               // aendern\nfor (std::size_t i {0}; i < v.size(); ++i) { }\nfor (const auto& [k, wert] : m) { }         // C++17` }
    ]
  },
  {
    id: 'r-algo', icon: '⚙️', title: 'Algorithmen',
    entries: [
      { label: 'Sortieren & Suchen', code: `#include <algorithm>\n\nstd::sort(v.begin(), v.end());\nstd::sort(v.begin(), v.end(), [](int a, int b){ return a > b; });\nstd::reverse(v.begin(), v.end());\n\nauto it = std::find(v.begin(), v.end(), 5);\nauto it2 = std::find_if(v.begin(), v.end(), [](int x){ return x > 3; });\nstd::binary_search(v.begin(), v.end(), 5);   // nur auf sortiertem Bereich` },
      { label: 'Zählen & Rechnen', code: `#include <numeric>\n\nstd::count(v.begin(), v.end(), 3);\nstd::count_if(v.begin(), v.end(), pred);\nstd::accumulate(v.begin(), v.end(), 0);\n*std::max_element(v.begin(), v.end());\nstd::minmax_element(v.begin(), v.end());` },
      { label: 'Ändern & Entfernen', code: `std::fill(v.begin(), v.end(), 0);\nstd::transform(v.begin(), v.end(), v.begin(),\n               [](int x){ return x * 2; });\n\nstd::erase_if(v, [](int x){ return x < 0; });   // C++20\n// vorher: v.erase(std::remove_if(...), v.end());` },
      { label: 'Ranges (C++20)', code: `#include <ranges>\nstd::ranges::sort(v);\nstd::ranges::find(v, 5);` }
    ]
  },
  {
    id: 'r-class', icon: '🏗️', title: 'Klassen & Vererbung',
    entries: [
      { label: 'struct & enum', code: `struct Punkt\n{\n    double x {};\n    double y {};\n};   // Semikolon!\n\nenum class Farbe { rot, gruen, blau };\nFarbe f {Farbe::rot};` },
      { label: 'Klasse', code: `class Konto\n{\nprivate:\n    double stand {0.0};\n\npublic:\n    explicit Konto(double start) : stand {start} { }\n    ~Konto() = default;\n\n    void einzahlen(double b) { stand += b; }\n    double getStand() const { return stand; }\n};` },
      { label: 'Vererbung', code: `class Basis\n{\npublic:\n    virtual void f() const = 0;    // rein virtuell -> abstrakt\n    virtual ~Basis() = default;    // Pflicht!\n};\n\nclass Ab : public Basis\n{\npublic:\n    void f() const override { }\n};` },
      { label: 'Operatoren', code: `Vektor operator+(const Vektor& r) const;\nVektor& operator+=(const Vektor& r);\nbool operator==(const Vektor& r) const;\nauto operator<=>(const Vektor&) const = default;  // C++20\n\nstd::ostream& operator<<(std::ostream& os, const Vektor& v);` }
    ]
  },
  {
    id: 'r-adv', icon: '🚦', title: 'Templates, Fehler & Modernes',
    entries: [
      { label: 'Template', code: `template <typename T>\nT maximum(T a, T b)\n{\n    return (a > b) ? a : b;\n}\n// Definition gehoert in den Header!\n\ntemplate <typename T>\nclass Box { T inhalt {}; };` },
      { label: 'Exceptions', code: `#include <stdexcept>\n\nthrow std::invalid_argument{"Text"};\n\ntry\n{\n}\ncatch (const std::out_of_range& e)   // speziell zuerst\n{\n    std::cerr << e.what();\n}\ncatch (const std::exception& e)      // allgemein danach\n{\n}` },
      { label: 'optional & bindings', code: `#include <optional>\n\nstd::optional<int> f();\nif (auto r = f()) std::cout << *r;\nf().value_or(0);\n\nauto [a, b] = std::pair{1, 2};    // C++17` },
      { label: 'Namespaces', code: `namespace mathe\n{\n    double quadrat(double x);\n}\nmathe::quadrat(3.0);\nnamespace m = mathe;\n\nusing std::cout;   // gezielt statt "using namespace std;"` }
    ]
  },
  {
    id: 'r-fehler', icon: '⚠️', title: 'Häufige Fehler',
    entries: [
      { label: 'Ganzzahldivision', code: `7 / 2        // 3, nicht 3.5\n7 / 2.0      // 3.5\nstatic_cast<double>(a) / b` },
      { label: 'Off-by-one', code: `for (int i {0}; i <= v.size(); ++i)  // FALSCH: eins zu weit\nfor (std::size_t i {0}; i < v.size(); ++i)  // richtig` },
      { label: 'Gleitkomma-Vergleich', code: `if (a == b)                        // unzuverlaessig\nif (std::abs(a - b) < 1e-9)        // richtig` },
      { label: 'Zuweisung statt Vergleich', code: `if (x = 5)    // setzt x auf 5, ist immer wahr\nif (x == 5)   // gemeint` },
      { label: 'Fehlendes break / Semikolon', code: `case 1: f();          // faellt in case 2 durch\ncase 1: f(); break;   // richtig\n\nstruct A { int x; }   // Semikolon fehlt\nstruct A { int x; };  // richtig` },
      { label: 'Kopie statt Referenz', code: `for (auto x : v) x *= 2;    // wirkungslos\nfor (auto& x : v) x *= 2;   // aendert den Container` },
      { label: 'Uninitialisiert', code: `int x;              // undefinierter Wert\nint x {};           // 0\nint* p;             // gefaehrlich\nint* p {nullptr};   // sicher` }
    ]
  }
];
