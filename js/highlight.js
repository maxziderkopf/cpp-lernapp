/* Kleiner C++-Syntax-Highlighter (Tokenizer, kein Regex-Ersetzen auf HTML).
   Arbeitet auf Rohtext und erzeugt escapte HTML-Spans -> XSS-sicher. */
(function (global) {
  'use strict';

  const KEYWORDS = new Set([
    'alignas','alignof','and','asm','auto','break','case','catch','class','concept',
    'const','consteval','constexpr','constinit','const_cast','continue','co_await',
    'co_return','co_yield','decltype','default','delete','do','dynamic_cast','else',
    'enum','explicit','export','extern','for','friend','goto','if','inline','mutable',
    'namespace','new','noexcept','not','operator','or','override','private','protected',
    'public','register','reinterpret_cast','requires','return','sizeof','static',
    'static_assert','static_cast','struct','switch','template','this','thread_local',
    'throw','try','typedef','typeid','typename','union','using','virtual','volatile',
    'while','final','nullptr','true','false'
  ]);

  const TYPES = new Set([
    'bool','char','char8_t','char16_t','char32_t','double','float','int','long',
    'short','signed','unsigned','void','wchar_t','size_t','ptrdiff_t',
    'string','string_view','vector','array','map','unordered_map','set','unordered_set',
    'pair','tuple','optional','variant','span','deque','list','queue','stack',
    'unique_ptr','shared_ptr','weak_ptr','function','ostream','istream','ofstream',
    'ifstream','stringstream','ostringstream','istringstream','initializer_list',
    'int8_t','int16_t','int32_t','int64_t','uint8_t','uint16_t','uint32_t','uint64_t',
    'std','byte','exception','runtime_error','invalid_argument','out_of_range'
  ]);

  const esc = (s) => s.replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const span = (cls, text) => `<span class="${cls}">${esc(text)}</span>`;

  const isIdStart = (c) => /[A-Za-z_]/.test(c);
  const isId = (c) => /[A-Za-z0-9_]/.test(c);
  const isDigit = (c) => /[0-9]/.test(c);

  /** Hebt eine einzelne Zeile C++ hervor. Zustandslos genug fuer unsere Snippets. */
  function highlightLine(line) {
    let out = '';
    let i = 0;
    const n = line.length;

    // Praeprozessor-Direktive: ganze Zeile faerben, Strings/Includes hervorheben
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      const lead = line.slice(0, line.length - trimmed.length);
      const cmt = trimmed.indexOf('//');
      const body = cmt >= 0 ? trimmed.slice(0, cmt) : trimmed;
      out += esc(lead) + span('tok-pre', body);
      if (cmt >= 0) out += span('tok-com', trimmed.slice(cmt));
      return out;
    }

    while (i < n) {
      const c = line[i];

      // Zeilenkommentar
      if (c === '/' && line[i + 1] === '/') { out += span('tok-com', line.slice(i)); break; }

      // Blockkommentar (einzeilig in unseren Snippets)
      if (c === '/' && line[i + 1] === '*') {
        const end = line.indexOf('*/', i + 2);
        const stop = end === -1 ? n : end + 2;
        out += span('tok-com', line.slice(i, stop));
        i = stop; continue;
      }

      // String / Zeichen-Literal (mit Escapes)
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < n) {
          if (line[j] === '\\') { j += 2; continue; }
          if (line[j] === c) { j++; break; }
          j++;
        }
        out += span('tok-str', line.slice(i, Math.min(j, n)));
        i = j; continue;
      }

      // Zahl (inkl. Suffixe, Hex, Trennzeichen, Fliesskomma)
      if (isDigit(c) || (c === '.' && isDigit(line[i + 1] || ''))) {
        let j = i;
        while (j < n && /[0-9a-fA-FxXbBoO.'+\-eEuUlLfF]/.test(line[j])) {
          // '+'/'-' nur direkt nach Exponent zulassen
          if ((line[j] === '+' || line[j] === '-') && !/[eE]/.test(line[j - 1] || '')) break;
          j++;
        }
        out += span('tok-num', line.slice(i, j));
        i = j; continue;
      }

      // Bezeichner / Schluesselwort / Typ / Funktionsaufruf
      if (isIdStart(c)) {
        let j = i;
        while (j < n && isId(line[j])) j++;
        const word = line.slice(i, j);
        let k = j;
        while (k < n && line[k] === ' ') k++;
        if (KEYWORDS.has(word)) out += span('tok-key', word);
        else if (TYPES.has(word)) out += span('tok-type', word);
        else if (line[k] === '(') out += span('tok-fn', word);
        else out += esc(word);
        i = j; continue;
      }

      // Operatoren & Satzzeichen
      if (/[+\-*/%=<>!&|^~?:;,.(){}\[\]]/.test(c)) { out += span('tok-op', c); i++; continue; }

      out += esc(c);
      i++;
    }
    return out;
  }

  /** Highlightet mehrzeiligen Code und beruecksichtigt mehrzeilige Blockkommentare. */
  function highlight(code) {
    const lines = String(code).replace(/\r\n?/g, '\n').split('\n');
    let inBlockComment = false;
    return lines.map((line) => {
      if (inBlockComment) {
        const end = line.indexOf('*/');
        if (end === -1) return span('tok-com', line);
        inBlockComment = false;
        return span('tok-com', line.slice(0, end + 2)) + highlightLine(line.slice(end + 2));
      }
      const open = line.indexOf('/*');
      if (open !== -1 && line.indexOf('*/', open + 2) === -1) {
        inBlockComment = true;
        return highlightLine(line.slice(0, open)) + span('tok-com', line.slice(open));
      }
      return highlightLine(line);
    }).join('\n');
  }

  /** Gibt ein Array highlighteter Zeilen zurueck (fuer Zeilen-Auswahl-Spiele). */
  function highlightLines(code) {
    return String(code).replace(/\r\n?/g, '\n').split('\n').map(highlightLine);
  }

  global.CppHighlight = { highlight, highlightLines, escapeHtml: esc };
})(window);
