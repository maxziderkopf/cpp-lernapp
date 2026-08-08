/* Hauptanwendung: Router, Ansichten, Fortschritt und PWA-Update */
(function () {
  'use strict';

  const APP_VERSION = '1.0.0';   // muss zu sw.js und version.json passen (siehe bump-version.mjs)
  const esc = window.CppHighlight.escapeHtml;
  const hi = window.CppHighlight.highlight;

  const view = document.getElementById('view');
  const toastEl = document.getElementById('toast');

  /* ==========================================================
     Fortschritt (localStorage)
     ========================================================== */

  const KEY = 'cpp-lernapp:state:v1';

  const DEFAULT_STATE = {
    xp: 0,
    lektionenFertig: {},   // lessonId -> true
    quizErgebnis: {},      // lessonId -> { richtig, gesamt }
    aufgabenFertig: {},    // exerciseId -> true
    highscores: {},        // gameId -> punkte
    tage: [],              // ISO-Daten der aktiven Tage
    letzteLektion: null
  };

  let state = laden();

  function laden() {
    try {
      const roh = localStorage.getItem(KEY);
      if (!roh) return { ...DEFAULT_STATE };
      return { ...DEFAULT_STATE, ...JSON.parse(roh) };
    } catch (_) {
      return { ...DEFAULT_STATE };
    }
  }

  function speichern() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* Speicher voll oder gesperrt */ }
  }

  function heute() { return new Date().toISOString().slice(0, 10); }

  function tagMarkieren() {
    const d = heute();
    if (!state.tage.includes(d)) {
      state.tage.push(d);
      state.tage = state.tage.slice(-400);
      speichern();
    }
  }

  /** Zusammenhängende Tagesserie bis heute (oder gestern). */
  function serie() {
    if (!state.tage.length) return 0;
    const menge = new Set(state.tage);
    const tag = new Date();
    if (!menge.has(tag.toISOString().slice(0, 10))) tag.setDate(tag.getDate() - 1);

    let n = 0;
    while (menge.has(tag.toISOString().slice(0, 10))) {
      n++;
      tag.setDate(tag.getDate() - 1);
    }
    return n;
  }

  function xpVergeben(betrag) {
    state.xp += betrag;
    speichern();
    xpAnzeigen();
  }

  function xpAnzeigen() {
    const el = document.getElementById('xp-value');
    if (el) el.textContent = String(state.xp);
  }

  function level() { return Math.floor(state.xp / 250) + 1; }

  function toast(text, ms = 2000) {
    toastEl.textContent = text;
    toastEl.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { toastEl.hidden = true; }, ms);
  }

  const API = {
    awardXp: xpVergeben,
    toast,
    getHighscore: (id) => state.highscores[id] || 0,
    setHighscore: (id, wert) => { state.highscores[id] = wert; speichern(); }
  };

  /* ==========================================================
     Mini-Markdown (nur die Teilmenge, die die Inhalte nutzen)
     ========================================================== */

  function inline(text) {
    let s = esc(text);
    s = s.replace(/`([^`]+)`/g, (_, c) => `<code>${c}</code>`);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return s;
  }

  function md(text) {
    const absaetze = String(text).split(/\n\s*\n/);
    return absaetze.map((abs) => {
      const zeilen = abs.split('\n');

      if (zeilen[0].startsWith('### ')) {
        return `<h3>${inline(zeilen[0].slice(4))}</h3>` +
               (zeilen.length > 1 ? md(zeilen.slice(1).join('\n')) : '');
      }

      // Tabelle im Pipe-Format
      if (zeilen.length > 1 && zeilen[0].trim().startsWith('|') && /^\|[\s:|-]+\|$/.test(zeilen[1].trim())) {
        const zellen = (z) => z.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        const kopf = zellen(zeilen[0]);
        const rest = zeilen.slice(2).filter((z) => z.trim());
        return `<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px">
          <thead><tr>${kopf.map((c) => `<th style="text-align:left;padding:7px 10px;border-bottom:1px solid var(--line)">${inline(c)}</th>`).join('')}</tr></thead>
          <tbody>${rest.map((z) => `<tr>${zellen(z).map((c) =>
            `<td style="padding:7px 10px;border-bottom:1px solid var(--line)">${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>`;
      }

      if (zeilen.every((z) => z.trim().startsWith('- '))) {
        return `<ul>${zeilen.map((z) => `<li>${inline(z.trim().slice(2))}</li>`).join('')}</ul>`;
      }

      if (zeilen.every((z) => /^\d+\.\s/.test(z.trim()))) {
        return `<ol>${zeilen.map((z) => `<li>${inline(z.trim().replace(/^\d+\.\s/, ''))}</li>`).join('')}</ol>`;
      }

      return `<p>${zeilen.map(inline).join('<br>')}</p>`;
    }).join('');
  }

  function codeBlock(code, caption, lang) {
    const gehighlightet = (lang && lang !== 'cpp') ? esc(code) : hi(code);
    return `
      <div class="codeblock">
        <div class="codeblock__head">
          <span>${esc(lang || 'C++')}</span>
          <button class="codeblock__copy" data-copy>Kopieren</button>
        </div>
        <pre><code>${gehighlightet}</code></pre>
      </div>
      ${caption ? `<p class="codeblock__caption">${inline(caption)}</p>` : ''}`;
  }

  function callout(art, text) {
    const label = { tip: 'Tipp', warn: 'Achtung', info: 'Hinweis' }[art] || 'Hinweis';
    return `<div class="callout callout--${art}">
      <span class="callout__label">${label}</span>${md(text).replace(/^<p>|<\/p>$/g, '')}</div>`;
  }

  function blockHtml(b) {
    switch (b.type) {
      case 'code': return codeBlock(b.code, b.caption, b.lang);
      case 'tip':
      case 'warn':
      case 'info': return callout(b.type, b.md);
      default: return md(b.md);
    }
  }

  /* ==========================================================
     Datenzugriff
     ========================================================== */

  const CURRICULUM = window.CURRICULUM || [];

  function alleLektionen() {
    return CURRICULUM.flatMap((k) => k.lessons.map((l) => ({ ...l, chapterId: k.id })));
  }

  function findeKapitel(id) { return CURRICULUM.find((k) => k.id === id); }

  function findeLektion(lessonId) {
    for (const k of CURRICULUM) {
      const i = k.lessons.findIndex((l) => l.id === lessonId);
      if (i !== -1) return { kapitel: k, lektion: k.lessons[i], index: i };
    }
    return null;
  }

  function nachbarLektion(lessonId, richtung) {
    const flach = alleLektionen();
    const i = flach.findIndex((l) => l.id === lessonId);
    if (i === -1) return null;
    return flach[i + richtung] || null;
  }

  function kapitelFortschritt(k) {
    const fertig = k.lessons.filter((l) => state.lektionenFertig[l.id]).length;
    return { fertig, gesamt: k.lessons.length, prozent: Math.round((fertig / k.lessons.length) * 100) };
  }

  /* ==========================================================
     Ansichten
     ========================================================== */

  function viewLernen() {
    const flach = alleLektionen();
    const fertig = flach.filter((l) => state.lektionenFertig[l.id]).length;
    const prozent = Math.round((fertig / flach.length) * 100);

    const naechste = flach.find((l) => !state.lektionenFertig[l.id]) || flach[0];

    return `
      <div class="page-head">
        <h1>Lernpfad</h1>
        <p>${CURRICULUM.length} Kapitel · ${flach.length} Lektionen · von den Grundlagen bis zu Templates und Lambdas.</p>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong style="font-size:15px">Dein Fortschritt</strong>
          <span style="color:var(--text-dim);font-size:13px">${fertig} / ${flach.length}</span>
        </div>
        <div class="bar"><div class="bar__fill" style="width:${prozent}%"></div></div>
        <div class="nav-btns">
          <a class="btn btn--accent btn--block" style="text-align:center;text-decoration:none"
             href="#/lektion/${naechste.id}">
            ${fertig === 0 ? 'Jetzt starten' : fertig === flach.length ? 'Wiederholen' : 'Weiterlernen'}
          </a>
        </div>
      </div>

      <div class="section-title">Kapitel</div>
      ${CURRICULUM.map((k) => {
        const p = kapitelFortschritt(k);
        return `
          <a class="chapter" href="#/kapitel/${k.id}">
            <span class="chapter__icon">${k.icon}</span>
            <span class="chapter__body">
              <span class="chapter__title">${esc(k.title)}</span>
              <span class="chapter__meta">${esc(k.subtitle)}</span>
              <span class="bar"><span class="bar__fill" style="width:${p.prozent}%"></span></span>
              <span class="chapter__meta">${p.fertig} von ${p.gesamt} Lektionen</span>
            </span>
            ${p.fertig === p.gesamt ? '<span class="chapter__done">✓</span>' : ''}
          </a>`;
      }).join('')}

      <p class="center-note">
        Der Aufbau des Lernpfads orientiert sich an der Kapitelreihenfolge von
        <a href="https://www.learncpp.com/" target="_blank" rel="noopener noreferrer">learncpp.com</a>.
        Texte, Beispiele und Aufgaben in dieser App sind eigenständig formuliert.
      </p>`;
  }

  function viewKapitel(id) {
    const k = findeKapitel(id);
    if (!k) return '<div class="center-note">Kapitel nicht gefunden.</div>';
    const p = kapitelFortschritt(k);

    return `
      <div class="crumbs"><a href="#/lernen">Lernpfad</a> <span>›</span> <span>${esc(k.title)}</span></div>
      <div class="page-head">
        <h1>${k.icon} ${esc(k.title)}</h1>
        <p>${esc(k.subtitle)}</p>
      </div>
      <div class="bar" style="margin-bottom:18px"><div class="bar__fill" style="width:${p.prozent}%"></div></div>

      ${k.lessons.map((l, i) => {
        const done = !!state.lektionenFertig[l.id];
        return `
          <a class="lesson-row${done ? ' lesson-row--done' : ''}" href="#/lektion/${l.id}">
            <span class="lesson-row__num">${done ? '✓' : i + 1}</span>
            <span style="flex:1;min-width:0">
              <span class="lesson-row__title">${esc(l.title)}</span>
              <span class="lesson-row__sum">${esc(l.summary)}</span>
            </span>
          </a>`;
      }).join('')}`;
  }

  function viewLektion(lessonId) {
    const treffer = findeLektion(lessonId);
    if (!treffer) return '<div class="center-note">Lektion nicht gefunden.</div>';

    const { kapitel, lektion, index } = treffer;
    state.letzteLektion = lessonId;
    speichern();

    const vor = nachbarLektion(lessonId, -1);
    const zurueck = nachbarLektion(lessonId, 1);
    const done = !!state.lektionenFertig[lessonId];

    return `
      <div class="crumbs">
        <a href="#/lernen">Lernpfad</a> <span>›</span>
        <a href="#/kapitel/${kapitel.id}">${esc(kapitel.title)}</a> <span>›</span>
        <span>Lektion ${index + 1}</span>
      </div>

      <div class="page-head">
        <h1>${esc(lektion.title)}</h1>
        <p>${esc(lektion.summary)}</p>
      </div>

      <div class="prose">${lektion.blocks.map(blockHtml).join('')}</div>

      ${lektion.quiz && lektion.quiz.length ? `
        <div class="section-title">Verständnis-Check</div>
        <div data-quiz="${esc(lessonId)}"></div>` : ''}

      <div class="card" style="margin-top:20px;text-align:center">
        <button class="btn ${done ? '' : 'btn--accent'} btn--block" data-fertig>
          ${done ? '✓ Als erledigt markiert' : 'Lektion abschließen (+25 XP)'}
        </button>
      </div>

      <div class="nav-btns">
        ${vor ? `<a class="btn" style="text-align:center;text-decoration:none" href="#/lektion/${vor.id}">← Zurück</a>` : '<span style="flex:1"></span>'}
        ${zurueck ? `<a class="btn btn--accent" style="text-align:center;text-decoration:none" href="#/lektion/${zurueck.id}">Weiter →</a>` : '<span style="flex:1"></span>'}
      </div>`;
  }

  /** Quiz nachträglich einhängen (braucht Event-Handler). */
  function quizMounten() {
    const box = view.querySelector('[data-quiz]');
    if (!box) return;

    const lessonId = box.dataset.quiz;
    const treffer = findeLektion(lessonId);
    if (!treffer) return;

    const fragen = treffer.lektion.quiz;
    let index = 0;
    let richtigGesamt = 0;
    const beantwortet = new Set();

    function zeige() {
      if (index >= fragen.length) {
        state.quizErgebnis[lessonId] = { richtig: richtigGesamt, gesamt: fragen.length };
        speichern();
        box.innerHTML = `
          <div class="card" style="text-align:center">
            <div style="font-size:34px">${richtigGesamt === fragen.length ? '🎉' : '📘'}</div>
            <p style="margin:8px 0 0;font-weight:700">${richtigGesamt} von ${fragen.length} richtig</p>
            <p style="margin:4px 0 0;color:var(--text-dim);font-size:13.5px">
              ${richtigGesamt === fragen.length ? 'Sitzt.' : 'Schau dir die markierten Stellen oben nochmal an.'}
            </p>
            <div class="nav-btns"><button class="btn btn--block" data-neu>Quiz wiederholen</button></div>
          </div>`;
        box.querySelector('[data-neu]').addEventListener('click', () => {
          index = 0; richtigGesamt = 0; beantwortet.clear(); zeige();
        });
        return;
      }

      const f = fragen[index];
      box.innerHTML = `
        <div class="card">
          <div style="font-size:12px;color:var(--text-dim);font-weight:700;margin-bottom:8px">
            FRAGE ${index + 1} / ${fragen.length}
          </div>
          <p style="font-weight:600;margin:0 0 12px;line-height:1.5">${inline(f.q)}</p>
          ${f.code ? codeBlock(f.code) : ''}
          <div data-optionen>
            ${f.options.map((o, i) => `
              <button class="opt" data-i="${i}">
                <span class="opt__key">${String.fromCharCode(65 + i)}</span>
                <span>${inline(o)}</span>
              </button>`).join('')}
          </div>
          <div data-fb></div>
        </div>`;

      const optBox = box.querySelector('[data-optionen]');
      const fb = box.querySelector('[data-fb]');

      optBox.querySelectorAll('.opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (beantwortet.has(index)) return;
          beantwortet.add(index);

          const gewaehlt = Number(btn.dataset.i);
          const richtig = gewaehlt === f.answer;

          optBox.querySelectorAll('.opt').forEach((b, bi) => {
            b.disabled = true;
            if (bi === f.answer) b.classList.add('opt--right');
            else if (bi === gewaehlt) b.classList.add('opt--wrong');
            else b.classList.add('opt--dim');
          });

          if (richtig) { richtigGesamt++; xpVergeben(10); }

          fb.innerHTML = `
            <div class="feedback feedback--${richtig ? 'right' : 'wrong'}">
              <strong>${richtig ? 'Richtig' : 'Nicht ganz'}</strong>${inline(f.why)}
            </div>
            <div class="nav-btns">
              <button class="btn btn--accent btn--block" data-weiter>
                ${index + 1 < fragen.length ? 'Nächste Frage' : 'Auswertung'}
              </button>
            </div>`;
          fb.querySelector('[data-weiter]').addEventListener('click', () => { index++; zeige(); });
        });
      });
    }

    zeige();
  }

  function viewSpiele() {
    return `
      <div class="page-head">
        <h1>Minispiele</h1>
        <p>Kurze Runden, echtes Training. Jede richtige Antwort bringt XP.</p>
      </div>
      ${window.Games.LIST.map((g) => {
        const hs = state.highscores[g.id] || 0;
        return `
          <a class="game-card" href="#/spiel/${g.id}">
            <span class="game-card__icon">${g.icon}</span>
            <span style="flex:1;min-width:0">
              <span class="game-card__title">${esc(g.title)}</span>
              <span class="game-card__desc">${esc(g.desc)}</span>
              ${hs ? `<span class="game-card__hs">Bestleistung: ${hs}</span>` : ''}
            </span>
          </a>`;
      }).join('')}`;
  }

  function viewSpiel(id) {
    const g = window.Games.LIST.find((x) => x.id === id);
    if (!g) return '<div class="center-note">Spiel nicht gefunden.</div>';
    return `
      <div class="crumbs"><a href="#/spiele">Spiele</a> <span>›</span> <span>${esc(g.title)}</span></div>
      <div class="page-head"><h1>${g.icon} ${esc(g.title)}</h1></div>
      <div id="game-mount"></div>`;
  }

  function viewAufgaben(filter) {
    const alle = window.EXERCISES;
    const aktiv = filter || 'alle';
    const gefiltert = aktiv === 'alle' ? alle : alle.filter((a) => String(a.level) === aktiv);
    const fertig = alle.filter((a) => state.aufgabenFertig[a.id]).length;
    const stufen = { 1: 'Einsteiger', 2: 'Fortgeschritten', 3: 'Knifflig' };

    return `
      <div class="page-head">
        <h1>Übungsaufgaben</h1>
        <p>${alle.length} Aufgaben mit Musterlösung und Erklärung. Erst selbst probieren, dann aufklappen.</p>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong style="font-size:15px">Erledigt</strong>
          <span style="color:var(--text-dim);font-size:13px">${fertig} / ${alle.length}</span>
        </div>
        <div class="bar"><div class="bar__fill" style="width:${Math.round((fertig / alle.length) * 100)}%"></div></div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
        ${['alle', '1', '2', '3'].map((f) => `
          <button class="btn btn--tiny${f === aktiv ? ' btn--accent' : ''}" data-filter="${f}">
            ${f === 'alle' ? 'Alle' : esc(stufen[f])}
          </button>`).join('')}
      </div>

      ${gefiltert.map((a) => {
        const done = !!state.aufgabenFertig[a.id];
        return `
          <div class="card">
            <div class="task__meta">
              <span class="pill pill--${a.level}">${esc(stufen[a.level])}</span>
              <span class="pill">${esc((findeKapitel(a.chapter) || {}).title || a.chapter)}</span>
              ${done ? '<span class="pill" style="color:var(--good)">✓ erledigt</span>' : ''}
            </div>
            <h3 style="margin:0 0 8px;font-size:16.5px">${esc(a.title)}</h3>
            <div class="task__prompt prose">${md(a.prompt)}</div>

            <details class="reveal">
              <summary>💡 Tipp anzeigen</summary>
              <div class="prose" style="font-size:14px">${md(a.hint)}</div>
            </details>

            <details class="reveal" data-loesung="${esc(a.id)}">
              <summary>✅ Musterlösung anzeigen</summary>
              <div>
                ${codeBlock(a.solution)}
                <div class="callout callout--info" style="margin:0">
                  <span class="callout__label">Warum so?</span>${inline(a.explain)}
                </div>
              </div>
            </details>

            <div class="nav-btns">
              <button class="btn ${done ? '' : 'btn--accent'} btn--block" data-aufgabe="${esc(a.id)}">
                ${done ? '✓ Als gelöst markiert' : 'Als gelöst markieren (+30 XP)'}
              </button>
            </div>
          </div>`;
      }).join('')}`;
  }

  function viewReferenz() {
    return `
      <div class="page-head">
        <h1>Referenz</h1>
        <p>Der Spickzettel zum schnellen Nachschlagen – auch offline.</p>
      </div>
      ${window.REFERENCE.map((gruppe) => `
        <details class="reveal" style="background:var(--surface);margin-bottom:10px">
          <summary style="font-size:15px">${gruppe.icon} ${esc(gruppe.title)}</summary>
          <div>
            ${gruppe.entries.map((e) => `
              <div style="margin-bottom:12px">
                <div style="font-size:12.5px;font-weight:700;color:var(--text-dim);margin-bottom:6px;
                            letter-spacing:.03em;text-transform:uppercase">${esc(e.label)}</div>
                ${codeBlock(e.code)}
              </div>`).join('')}
          </div>
        </details>`).join('')}

      <p class="center-note">
        Für die vollständige Sprachreferenz:
        <a href="https://en.cppreference.com/" target="_blank" rel="noopener noreferrer">cppreference.com</a>
      </p>`;
  }

  function viewProfil() {
    const flach = alleLektionen();
    const lektionen = flach.filter((l) => state.lektionenFertig[l.id]).length;
    const aufgaben = window.EXERCISES.filter((a) => state.aufgabenFertig[a.id]).length;
    const quizGesamt = Object.values(state.quizErgebnis)
      .reduce((acc, q) => ({ r: acc.r + q.richtig, g: acc.g + q.gesamt }), { r: 0, g: 0 });
    const naechstesLevel = level() * 250;

    return `
      <div class="page-head">
        <h1>Dein Profil</h1>
        <p>Level ${level()} · noch ${naechstesLevel - state.xp} XP bis Level ${level() + 1}</p>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div class="bar"><div class="bar__fill" style="width:${((state.xp % 250) / 250) * 100}%"></div></div>
      </div>

      <div class="stat-grid">
        <div class="stat"><div class="stat__num">${state.xp}</div><div class="stat__lbl">XP gesamt</div></div>
        <div class="stat"><div class="stat__num">${serie()}</div><div class="stat__lbl">Tage in Folge</div></div>
        <div class="stat"><div class="stat__num">${lektionen}/${flach.length}</div><div class="stat__lbl">Lektionen</div></div>
        <div class="stat"><div class="stat__num">${aufgaben}/${window.EXERCISES.length}</div><div class="stat__lbl">Aufgaben</div></div>
      </div>

      <div class="section-title">Quiz-Bilanz</div>
      <div class="card">
        ${quizGesamt.g > 0
          ? `<p style="margin:0">${quizGesamt.r} von ${quizGesamt.g} Quizfragen richtig
             (${Math.round((quizGesamt.r / quizGesamt.g) * 100)} %).</p>`
          : '<p style="margin:0;color:var(--text-dim)">Noch keine Quizfrage beantwortet.</p>'}
      </div>

      <div class="section-title">Spiel-Bestleistungen</div>
      <div class="card">
        ${window.Games.LIST.map((g) => `
          <div class="setting-row">
            <div><div class="setting-row__label">${g.icon} ${esc(g.title)}</div></div>
            <strong>${state.highscores[g.id] || '–'}</strong>
          </div>`).join('')}
      </div>

      <div class="section-title">App</div>
      <div class="card">
        <div class="setting-row">
          <div>
            <div class="setting-row__label">Version</div>
            <div class="setting-row__hint" id="version-info">${APP_VERSION}</div>
          </div>
          <button class="btn btn--tiny" data-update-check>Auf Updates prüfen</button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-row__label">Design</div>
            <div class="setting-row__hint">Folgt standardmäßig deinem Systemdesign.</div>
          </div>
          <button class="btn btn--tiny" data-theme-toggle>Umschalten</button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-row__label">Auf dem Homescreen</div>
            <div class="setting-row__hint" id="install-hint">Wird geprüft …</div>
          </div>
          <button class="btn btn--tiny btn--accent" data-install-profil hidden>Installieren</button>
        </div>
        <div class="setting-row">
          <div>
            <div class="setting-row__label">Fortschritt zurücksetzen</div>
            <div class="setting-row__hint">Löscht XP, erledigte Lektionen und Bestleistungen.</div>
          </div>
          <button class="btn btn--tiny btn--danger" data-reset>Zurücksetzen</button>
        </div>
      </div>

      <p class="center-note">
        Lernpfad-Struktur inspiriert von
        <a href="https://www.learncpp.com/" target="_blank" rel="noopener noreferrer">learncpp.com</a> ·
        Inhalte dieser App eigenständig verfasst.
      </p>`;
  }

  /* ==========================================================
     Router
     ========================================================== */

  const ROUTES = [
    { re: /^\/lernen$/,             tab: 'lernen',   render: () => viewLernen() },
    { re: /^\/kapitel\/(.+)$/,      tab: 'lernen',   render: (m) => viewKapitel(m[1]) },
    { re: /^\/lektion\/(.+)$/,      tab: 'lernen',   render: (m) => viewLektion(m[1]) },
    { re: /^\/spiele$/,             tab: 'spiele',   render: () => viewSpiele() },
    { re: /^\/spiel\/(.+)$/,        tab: 'spiele',   render: (m) => viewSpiel(m[1]) },
    { re: /^\/aufgaben$/,           tab: 'aufgaben', render: () => viewAufgaben('alle') },
    { re: /^\/referenz$/,           tab: 'referenz', render: () => viewReferenz() },
    { re: /^\/profil$/,             tab: 'profil',   render: () => viewProfil() }
  ];

  function route() {
    window.Games.cleanup();

    const pfad = (location.hash || '#/lernen').slice(1) || '/lernen';
    let treffer = null;
    let match = null;

    for (const r of ROUTES) {
      const m = pfad.match(r.re);
      if (m) { treffer = r; match = m; break; }
    }

    if (!treffer) { location.hash = '#/lernen'; return; }

    view.innerHTML = treffer.render(match);
    document.querySelectorAll('.tab').forEach((t) =>
      t.classList.toggle('tab--active', t.dataset.tab === treffer.tab));

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

    // Sekundäre Verdrahtung je nach Ansicht
    quizMounten();
    verdrahteAllgemein();

    const gm = document.getElementById('game-mount');
    if (gm) window.Games.render(match[1], gm, API);

    const untertitel = document.getElementById('topbar-sub');
    if (untertitel) {
      const l = findeLektion(pfad.replace('/lektion/', ''));
      untertitel.textContent = pfad.startsWith('/lektion/') && l
        ? l.kapitel.title : 'Syntax · Aufgaben · Spiele';
    }
  }

  /** Handler, die in mehreren Ansichten vorkommen. */
  function verdrahteAllgemein() {
    // Code kopieren
    view.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.closest('.codeblock').querySelector('code').innerText;
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = 'Kopiert ✓';
        } catch (_) {
          btn.textContent = 'Nicht möglich';
        }
        setTimeout(() => { btn.textContent = 'Kopieren'; }, 1600);
      });
    });

    // Lektion abschließen
    const fertigBtn = view.querySelector('[data-fertig]');
    if (fertigBtn) {
      fertigBtn.addEventListener('click', () => {
        const id = (location.hash.match(/^#\/lektion\/(.+)$/) || [])[1];
        if (!id || state.lektionenFertig[id]) return;
        state.lektionenFertig[id] = true;
        speichern();
        xpVergeben(25);
        tagMarkieren();
        fertigBtn.textContent = '✓ Als erledigt markiert';
        fertigBtn.classList.remove('btn--accent');
        toast('Lektion abgeschlossen · +25 XP');
      });
    }

    // Aufgaben-Filter
    view.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        view.innerHTML = viewAufgaben(btn.dataset.filter);
        verdrahteAllgemein();
      });
    });

    // Aufgabe als gelöst markieren
    view.querySelectorAll('[data-aufgabe]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.aufgabe;
        if (state.aufgabenFertig[id]) return;
        state.aufgabenFertig[id] = true;
        speichern();
        xpVergeben(30);
        tagMarkieren();
        btn.textContent = '✓ Als gelöst markiert';
        btn.classList.remove('btn--accent');
        toast('Aufgabe erledigt · +30 XP');
      });
    });

    // Profil-Aktionen
    const reset = view.querySelector('[data-reset]');
    if (reset) {
      reset.addEventListener('click', () => {
        if (!confirm('Wirklich den gesamten Fortschritt löschen? Das lässt sich nicht rückgängig machen.')) return;
        state = { ...DEFAULT_STATE, lektionenFertig: {}, quizErgebnis: {}, aufgabenFertig: {}, highscores: {}, tage: [] };
        speichern();
        xpAnzeigen();
        route();
        toast('Fortschritt zurückgesetzt');
      });
    }

    const themeBtn = view.querySelector('[data-theme-toggle]');
    if (themeBtn) themeBtn.addEventListener('click', themeUmschalten);

    const updateBtn = view.querySelector('[data-update-check]');
    if (updateBtn) {
      updateBtn.addEventListener('click', async () => {
        updateBtn.disabled = true;
        updateBtn.textContent = 'Prüfe …';
        const gefunden = await updatePruefen(true);
        updateBtn.disabled = false;
        updateBtn.textContent = 'Auf Updates prüfen';
        if (!gefunden) toast('Du hast bereits die neueste Version.');
      });
    }

    installHinweisAktualisieren();
  }

  /* ==========================================================
     Theme
     ========================================================== */

  function themeAnwenden() {
    const gespeichert = localStorage.getItem('cpp-lernapp:theme');
    if (gespeichert) document.documentElement.setAttribute('data-theme', gespeichert);
    else document.documentElement.removeAttribute('data-theme');
  }

  function themeUmschalten() {
    const jetzt = document.documentElement.getAttribute('data-theme');
    const systemDunkel = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const aktuellDunkel = jetzt ? jetzt === 'dark' : systemDunkel;
    const neu = aktuellDunkel ? 'light' : 'dark';
    localStorage.setItem('cpp-lernapp:theme', neu);
    themeAnwenden();
    toast(neu === 'dark' ? 'Dunkles Design' : 'Helles Design');
  }

  /* ==========================================================
     PWA: Installation
     ========================================================== */

  let installPrompt = null;
  const installBtn = document.getElementById('install-btn');

  function istInstalliert() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true;
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    if (!istInstalliert()) installBtn.hidden = false;
    installHinweisAktualisieren();
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    installBtn.hidden = true;
    toast('App installiert 🎉');
    installHinweisAktualisieren();
  });

  async function installieren() {
    if (!installPrompt) return false;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    installPrompt = null;
    installBtn.hidden = true;
    return outcome === 'accepted';
  }

  installBtn.addEventListener('click', installieren);

  function installHinweisAktualisieren() {
    const hint = document.getElementById('install-hint');
    const btn = view.querySelector('[data-install-profil]');
    if (!hint) return;

    if (istInstalliert()) {
      hint.textContent = 'Installiert – die App läuft im eigenen Fenster.';
      if (btn) btn.hidden = true;
    } else if (installPrompt) {
      hint.textContent = 'Bereit zur Installation.';
      if (btn) { btn.hidden = false; btn.onclick = installieren; }
    } else {
      const istIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      hint.textContent = istIOS
        ? 'In Safari: Teilen-Symbol → „Zum Home-Bildschirm".'
        : 'Im Browsermenü: „App installieren" bzw. „Zum Startbildschirm hinzufügen".';
      if (btn) btn.hidden = true;
    }
  }

  /* ==========================================================
     PWA: Service Worker & automatisches Update
     ========================================================== */

  const banner = document.getElementById('update-banner');
  const bannerText = banner.querySelector('.banner__text');
  const applyBtn = document.getElementById('update-apply');
  const dismissBtn = document.getElementById('update-dismiss');

  let wartenderWorker = null;
  let ladeNeu = false;

  function updateAnbieten(worker, hinweis) {
    wartenderWorker = worker;
    bannerText.textContent = hinweis || 'Neue Version verfügbar.';
    banner.hidden = false;
  }

  applyBtn.addEventListener('click', () => {
    if (wartenderWorker) {
      wartenderWorker.postMessage({ type: 'SKIP_WAITING' });
      applyBtn.disabled = true;
      applyBtn.textContent = 'Aktualisiere …';
      // Falls controllerchange ausbleibt (z. B. erster Start), nach kurzer Frist neu laden.
      setTimeout(() => { if (!ladeNeu) location.reload(); }, 2500);
    } else {
      location.reload();
    }
  });

  dismissBtn.addEventListener('click', () => { banner.hidden = true; });

  let registrierung = null;

  async function swStarten() {
    if (!('serviceWorker' in navigator)) return;

    try {
      registrierung = await navigator.serviceWorker.register('./sw.js', { scope: './' });

      // Bereits ein Update installiert und wartend?
      if (registrierung.waiting && navigator.serviceWorker.controller) {
        updateAnbieten(registrierung.waiting);
      }

      registrierung.addEventListener('updatefound', () => {
        const neu = registrierung.installing;
        if (!neu) return;
        neu.addEventListener('statechange', () => {
          // Nur melden, wenn schon eine alte Version aktiv war (sonst ist es die Erstinstallation).
          if (neu.state === 'installed' && navigator.serviceWorker.controller) {
            updateAnbieten(neu);
          }
        });
      });

      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (ladeNeu) return;
        ladeNeu = true;
        location.reload();
      });

      // Manche Browser überspringen den Wartezustand und aktivieren sofort.
      // Dann läuft im Tab noch der alte Code -> Reload anbieten statt still bleiben.
      navigator.serviceWorker.addEventListener('message', (ev) => {
        const d = ev.data || {};
        if (d.type === 'ACTIVATED' && d.version && d.version !== APP_VERSION) {
          updateAnbieten(null, `Version ${d.version} ist bereit.`);
        }
      });

      // Regelmäßig und bei Rückkehr in die App nach Updates sehen.
      setInterval(() => updatePruefen(false), 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') updatePruefen(false);
      });
      window.addEventListener('online', () => updatePruefen(false));

      // Direkt beim Start einmal prüfen (leicht verzögert, damit der Start flott bleibt).
      setTimeout(() => updatePruefen(false), 3000);
    } catch (err) {
      console.warn('[app] Service Worker nicht registriert:', err);
    }
  }

  /** Prüft auf ein Update. Gibt true zurück, wenn eines gefunden wurde. */
  async function updatePruefen(laut) {
    let gefunden = false;

    // 1. version.json vergleichen – zeigt auch die Versionsnummer im Profil an.
    try {
      const res = await fetch('./version.json', { cache: 'no-store' });
      if (res.ok) {
        const info = await res.json();
        const el = document.getElementById('version-info');
        if (el) el.textContent = `${APP_VERSION}${info.version && info.version !== APP_VERSION ? ` → ${info.version} verfügbar` : ' (aktuell)'}`;
        if (info.version && info.version !== APP_VERSION) gefunden = true;
      }
    } catch (_) { /* offline: kein Problem */ }

    // 2. Service Worker nach einer neuen Fassung fragen.
    if (registrierung) {
      try {
        await registrierung.update();
        if (registrierung.waiting && navigator.serviceWorker.controller) {
          updateAnbieten(registrierung.waiting);
          gefunden = true;
        }
      } catch (_) { /* offline */ }
    }

    // Banner immer zeigen, wenn etwas Neues da ist – auch bei der Hintergrundprüfung.
    if (gefunden && banner.hidden) {
      updateAnbieten(registrierung && registrierung.waiting, 'Neue Version verfügbar.');
    }
    return gefunden;
  }

  /* ==========================================================
     Start
     ========================================================== */

  function start() {
    themeAnwenden();
    xpAnzeigen();
    tagMarkieren();

    if (!location.hash) location.hash = '#/lernen';
    window.addEventListener('hashchange', route);
    route();

    if (istInstalliert()) installBtn.hidden = true;
    swStarten();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
