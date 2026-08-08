/* Datenpools für die vier Minispiele */

/* ---------- 1. Output-Orakel: Was gibt der Code aus? ---------- */
window.GAME_OUTPUT = [
  { code: `int a{7};\nstd::cout << a / 2;`, options: ['3.5', '3', '4', '3,5'], answer: 1,
    why: 'Zwei ints -> Ganzzahldivision, der Rest fällt weg.' },
  { code: `int i{3};\nstd::cout << i++ << i;`, options: ['34', '44', '33', '43'], answer: 0,
    why: 'i++ liefert erst den alten Wert 3, danach ist i gleich 4.' },
  { code: `std::cout << 10 % 3;`, options: ['3', '1', '0', '3.33'], answer: 1,
    why: 'Modulo liefert den Rest: 10 = 3*3 + 1.' },
  { code: `int x{5};\nint& r{x};\nr = 8;\nstd::cout << x;`, options: ['5', '8', '0', 'Adresse'], answer: 1,
    why: 'r ist ein Zweitname für x – die Zuweisung trifft das Original.' },
  { code: `for (int i{0}; i < 3; ++i)\n    std::cout << i;`, options: ['012', '123', '0123', '3'], answer: 0,
    why: 'i läuft von 0 bis einschließlich 2 – drei Durchläufe.' },
  { code: `std::cout << (5 > 3);`, options: ['true', '1', 'ja', '5'], answer: 1,
    why: 'bool wird ohne std::boolalpha als 1 oder 0 ausgegeben.' },
  { code: `std::string s{"Hallo"};\nstd::cout << s.size();`, options: ['4', '5', '6', '1'], answer: 1,
    why: 'size() zählt die Zeichen; das abschließende Nullzeichen gehört nicht dazu.' },
  { code: `int n{0};\nwhile (n < 3) { std::cout << n; ++n; }`, options: ['012', '123', '0123', 'Endlos'], answer: 0,
    why: 'Die Bedingung wird vor jedem Durchlauf geprüft, n endet bei 3.' },
  { code: `switch (2)\n{\n  case 1: std::cout << "A";\n  case 2: std::cout << "B";\n  case 3: std::cout << "C";\n}`,
    options: ['B', 'BC', 'ABC', 'C'], answer: 1,
    why: 'Ohne break läuft die Ausführung nach case 2 in case 3 weiter.' },
  { code: `std::vector<int> v{1,2,3};\nv.push_back(4);\nstd::cout << v.size();`,
    options: ['3', '4', '5', '0'], answer: 1,
    why: 'push_back hängt ein viertes Element an.' },
  { code: `std::cout << 7 / 2.0;`, options: ['3', '3.5', '4', '2'], answer: 1,
    why: 'Ein double-Operand genügt, damit gleitkomma gerechnet wird.' },
  { code: `int a{2};\nint b{a++ + ++a};\nstd::cout << a;`, options: ['2', '3', '4', '5'], answer: 2,
    why: 'a wird zweimal erhöht und ist danach 4. Der Wert von b ist dagegen nicht festgelegt – solchen Code nie schreiben.' },
  { code: `void f(int x) { x = 99; }\nint a{1};\nf(a);\nstd::cout << a;`,
    options: ['99', '1', '0', 'Fehler'], answer: 1,
    why: 'x ist eine Kopie. Ohne Referenz bleibt das Original unberührt.' },
  { code: `std::cout << static_cast<int>('A');`, options: ['A', '65', '0', '97'], answer: 1,
    why: "'A' hat den ASCII-Wert 65." },
  { code: `int arr[3]{1,2,3};\nstd::cout << arr[1];`, options: ['1', '2', '3', 'Fehler'], answer: 1,
    why: 'Indizes beginnen bei 0 – arr[1] ist das zweite Element.' },
  { code: `std::cout << (true && false) << (true || false);`,
    options: ['01', '10', '00', '11'], answer: 0,
    why: 'UND ergibt false (0), ODER ergibt true (1).' },
  { code: `int i{0};\nfor (; i < 5; ++i)\n    if (i == 3) break;\nstd::cout << i;`,
    options: ['3', '4', '5', '0'], answer: 0,
    why: 'break verlässt die Schleife sofort, bevor ++i läuft – i bleibt 3.' },
  { code: `std::cout << 3.0 / 0.0;`, options: ['0', 'inf', 'Absturz', '3'], answer: 1,
    why: 'Gleitkommadivision durch 0 ergibt inf. Bei Ganzzahlen wäre es undefiniertes Verhalten.' },
  { code: `std::string a{"ab"};\nstd::string b{"cd"};\nstd::cout << a + b;`,
    options: ['abcd', 'ab cd', 'Fehler', 'a+b'], answer: 0,
    why: 'operator+ verkettet zwei std::string.' },
  { code: `int n{5};\nstd::cout << (n > 3 ? "gross" : "klein");`,
    options: ['gross', 'klein', '1', 'true'], answer: 0,
    why: 'Der ternäre Operator liefert bei wahrer Bedingung den ersten Zweig.' },
  { code: `std::vector<int> v{1,2,3};\nfor (auto x : v) x *= 2;\nstd::cout << v[0];`,
    options: ['2', '1', '0', '6'], answer: 1,
    why: 'Ohne & arbeitet die Schleife auf Kopien – der Vektor bleibt unverändert.' },
  { code: `static int z{0};\n// f() wird dreimal aufgerufen und macht jeweils ++z\nstd::cout << z;`,
    options: ['1', '3', '0', 'undefiniert'], answer: 1,
    why: 'static behält den Wert zwischen den Aufrufen: 0+1+1+1 = 3.' },
  { code: `std::cout << sizeof(char);`, options: ['1', '2', '4', '8'], answer: 0,
    why: 'sizeof(char) ist per Definition immer genau 1.' },
  { code: `int x{10};\nx += 5;\nx /= 3;\nstd::cout << x;`, options: ['5', '4', '3', '15'], answer: 0,
    why: '10 + 5 = 15, dann 15 / 3 = 5 (Ganzzahldivision geht hier glatt auf).' }
];

/* ---------- 2. Bug-Jagd: Welche Zeile ist falsch? ---------- */
window.GAME_BUGS = [
  {
    lines: ['#include <iostream>', 'int main()', '{', '    int x = 5', '    std::cout << x;', '}'],
    bug: 3, why: 'Das Semikolon am Ende der Anweisung fehlt.'
  },
  {
    lines: ['int summe(int a, int b)', '{', '    int s = a + b;', '}'],
    bug: 3, why: 'Die Funktion verspricht einen int, gibt aber nichts zurück. Es fehlt "return s;".'
  },
  {
    lines: ['std::vector<int> v {1, 2, 3};', 'for (int i = 0; i <= v.size(); ++i)', '{', '    std::cout << v[i];', '}'],
    bug: 1, why: 'i <= v.size() greift ein Element zu weit. Richtig ist i < v.size().'
  },
  {
    lines: ['struct Punkt', '{', '    int x{};', '    int y{};', '}'],
    bug: 4, why: 'Nach der schließenden Klammer eines struct fehlt das Semikolon: };'
  },
  {
    lines: ['int i = 0;', 'while (i < 10)', '{', '    std::cout << i;', '}'],
    bug: 3, why: 'i wird nie erhöht – Endlosschleife. Im Körper fehlt ++i.'
  },
  {
    lines: ['if (x = 5)', '{', '    std::cout << "fuenf";', '}'],
    bug: 0, why: 'Zuweisung statt Vergleich. Gemeint ist x == 5.'
  },
  {
    lines: ['int* p = nullptr;', 'std::cout << *p;'],
    bug: 1, why: 'Ein Nullzeiger wird dereferenziert – undefiniertes Verhalten. Vorher auf nullptr prüfen.'
  },
  {
    lines: ['switch (n)', '{', '    case 1: std::cout << "eins";', '    case 2: std::cout << "zwei"; break;', '}'],
    bug: 2, why: 'Nach case 1 fehlt das break – die Ausführung fällt in case 2 durch.'
  },
  {
    lines: ['double d = 3.9;', 'int n { d };', 'std::cout << n;'],
    bug: 1, why: 'Die Listen-Initialisierung verbietet die verengende Umwandlung double -> int. Mit static_cast<int>(d) wäre es korrekt.'
  },
  {
    lines: ['int* p = new int{5};', 'std::cout << *p;', 'return 0;'],
    bug: 2, why: 'Vor dem return fehlt delete p – Speicherleck. Besser gleich std::unique_ptr verwenden.'
  },
  {
    lines: ['class Basis', '{', 'public:', '    virtual void f() {}', '    ~Basis() {}', '};'],
    bug: 4, why: 'Bei virtuellen Methoden muss der Destruktor ebenfalls virtual sein, sonst leckt das Löschen über einen Basiszeiger.'
  },
  {
    lines: ['std::string s {"abc"};', 'if (s.find("z") != -1)', '{', '    std::cout << "gefunden";', '}'],
    bug: 1, why: 'find liefert bei Misserfolg std::string::npos, nicht -1. Der Vergleich muss gegen npos gehen.'
  },
  {
    lines: ['void f(std::vector<int> v)', '{', '    v.push_back(1);', '}'],
    bug: 0, why: 'Der Vektor wird per Wert kopiert. Soll die Änderung außen ankommen, braucht es std::vector<int>&.'
  },
  {
    lines: ['for (int i = 0; i < 5; ++i);', '{', '    std::cout << i;', '}'],
    bug: 0, why: 'Das Semikolon hinter dem for-Kopf macht den Schleifenkörper leer. Der Block darunter läuft nur einmal – und i ist dort gar nicht mehr sichtbar.'
  },
  {
    lines: ['int a[5];', 'for (int i = 0; i < 5; ++i)', '    std::cout << a[i];'],
    bug: 0, why: 'Das Array ist nicht initialisiert – die gelesenen Werte sind undefiniert. Richtig: int a[5]{};'
  },
  {
    lines: ['std::map<std::string,int> m;', 'if (m["fehlt"] == 0)', '{', '    std::cout << "leer";', '}'],
    bug: 1, why: 'operator[] legt den fehlenden Schlüssel an, statt nur nachzusehen. Zum Prüfen m.count() oder m.contains() nutzen.'
  },
  {
    lines: ['try {', '    riskant();', '} catch (std::exception e) {', '    std::cerr << e.what();', '}'],
    bug: 2, why: 'Die Exception wird per Wert gefangen – dabei wird der abgeleitete Teil abgeschnitten. Richtig: catch (const std::exception& e).'
  },
  {
    lines: ['int f()', '{', '    int lokal {42};', '    return &lokal;', '}'],
    bug: 3, why: 'Zwei Fehler in einer Zeile: Der Rückgabetyp ist int, nicht int*, und die Adresse einer lokalen Variablen ist nach dem Verlassen der Funktion ungültig.'
  }
];

/* ---------- 3. Code-Puzzle: Zeilen in die richtige Reihenfolge bringen ---------- */
window.GAME_PUZZLES = [
  {
    task: 'Ein Programm, das "Hallo" ausgibt.',
    lines: ['#include <iostream>', 'int main()', '{', '    std::cout << "Hallo\\n";', '    return 0;', '}']
  },
  {
    task: 'Eine Funktion, die zwei Zahlen addiert, und ihr Aufruf.',
    lines: ['int addiere(int a, int b)', '{', '    return a + b;', '}', 'int main()', '{', '    std::cout << addiere(2, 3);', '}']
  },
  {
    task: 'Eine Schleife, die 0 bis 4 ausgibt.',
    lines: ['int main()', '{', '    for (int i {0}; i < 5; ++i)', '    {', '        std::cout << i;', '    }', '}']
  },
  {
    task: 'Eine Klasse mit Konstruktor und einer const-Methode.',
    lines: ['class Kreis', '{', '    double r {};', 'public:', '    explicit Kreis(double radius) : r {radius} { }', '    double flaeche() const { return 3.14159 * r * r; }', '};']
  },
  {
    task: 'Einen Wert einlesen und das Doppelte ausgeben.',
    lines: ['#include <iostream>', 'int main()', '{', '    int n {};', '    std::cin >> n;', '    std::cout << n * 2;', '}']
  },
  {
    task: 'Einen Vektor anlegen, sortieren und ausgeben.',
    lines: ['std::vector<int> v {3, 1, 2};', 'std::sort(v.begin(), v.end());', 'for (const auto& x : v)', '{', '    std::cout << x;', '}']
  },
  {
    task: 'Eine Exception werfen und fangen.',
    lines: ['try', '{', '    throw std::runtime_error{"Fehler"};', '}', 'catch (const std::exception& e)', '{', '    std::cerr << e.what();', '}']
  },
  {
    task: 'Eine Template-Funktion für das Maximum.',
    lines: ['template <typename T>', 'T maximum(T a, T b)', '{', '    return (a > b) ? a : b;', '}']
  },
  {
    task: 'Eine Zahl auf Gerade/Ungerade prüfen.',
    lines: ['int n {};', 'std::cin >> n;', 'if (n % 2 == 0)', '    std::cout << "gerade";', 'else', '    std::cout << "ungerade";']
  },
  {
    task: 'Eine abgeleitete Klasse mit override.',
    lines: ['class Tier', '{', 'public:', '    virtual void laut() const = 0;', '    virtual ~Tier() = default;', '};', 'class Hund : public Tier', '{', 'public:', '    void laut() const override { std::cout << "Wuff"; }', '};']
  }
];

/* ---------- 4. Typen-Sortierer: Token einer Kategorie zuordnen ---------- */
window.GAME_TOKENS = {
  categories: ['Schlüsselwort', 'Datentyp', 'Operator', 'Literal'],
  items: [
    { token: 'while',     cat: 0 }, { token: 'double',     cat: 1 },
    { token: '&&',        cat: 2 }, { token: '42',         cat: 3 },
    { token: 'return',    cat: 0 }, { token: 'bool',       cat: 1 },
    { token: '%',         cat: 2 }, { token: '"text"',     cat: 3 },
    { token: 'class',     cat: 0 }, { token: 'std::string', cat: 1 },
    { token: '<<',        cat: 2 }, { token: 'true',       cat: 3 },
    { token: 'virtual',   cat: 0 }, { token: 'int',        cat: 1 },
    { token: '!=',        cat: 2 }, { token: '3.14',       cat: 3 },
    { token: 'const',     cat: 0 }, { token: 'char',       cat: 1 },
    { token: '++',        cat: 2 }, { token: "'a'",        cat: 3 },
    { token: 'template',  cat: 0 }, { token: 'std::vector', cat: 1 },
    { token: '->',        cat: 2 }, { token: 'nullptr',    cat: 3 },
    { token: 'namespace', cat: 0 }, { token: 'float',      cat: 1 },
    { token: '?:',        cat: 2 }, { token: '0x1F',       cat: 3 },
    { token: 'switch',    cat: 0 }, { token: 'unsigned',   cat: 1 },
    { token: '+=',        cat: 2 }, { token: 'false',      cat: 3 },
    { token: 'try',       cat: 0 }, { token: 'size_t',     cat: 1 },
    { token: '::',        cat: 2 }, { token: '1e9',        cat: 3 },
    { token: 'explicit',  cat: 0 }, { token: 'void',       cat: 1 },
    { token: '||',        cat: 2 }, { token: '1000u',      cat: 3 },
    { token: 'constexpr', cat: 0 }, { token: 'long',       cat: 1 },
    { token: '<=',        cat: 2 }, { token: "'\\n'",      cat: 3 },
    { token: 'static',    cat: 0 }, { token: 'std::map',   cat: 1 }
  ]
};
