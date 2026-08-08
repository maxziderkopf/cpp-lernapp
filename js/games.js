/* Die vier Minispiele.
   Jedes Spiel bekommt ein Mount-Element und die App-API (XP, Toast, Highscore). */
(function (global) {
  'use strict';

  const esc = (s) => global.CppHighlight.escapeHtml(String(s));
  const hi = (code) => global.CppHighlight.highlight(code);

  /** Fisher-Yates, arbeitet auf einer Kopie. */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr, n) {
    return shuffle(arr).slice(0, Math.min(n, arr.length));
  }

  const LIST = [
    { id: 'output', icon: '🔮', title: 'Output-Orakel',
      desc: 'Was gibt dieses Snippet aus? 10 Runden gegen deine eigene Bestmarke.' },
    { id: 'bugs', icon: '🐞', title: 'Bug-Jagd',
      desc: 'In jedem Schnipsel steckt genau ein Fehler. Tippe die falsche Zeile an.' },
    { id: 'puzzle', icon: '🧩', title: 'Code-Puzzle',
      desc: 'Die Zeilen sind durcheinander. Bring sie in die richtige Reihenfolge.' },
    { id: 'tokens', icon: '⚡', title: 'Typen-Blitz',
      desc: '60 Sekunden: Ordne jedes Token seiner Kategorie zu.' }
  ];

  /* ==========================================================
     Gemeinsame Bausteine
     ========================================================== */

  function hud(stats) {
    return `<div class="hud">${stats.map((s) =>
      `<div class="hud__stat">${esc(s.label)}<b>${esc(s.value)}</b></div>`).join('')}</div>`;
  }

  function endScreen(mount, api, gameId, score, max, extra) {
    const best = api.getHighscore(gameId);
    const neuerRekord = score > best;
    if (neuerRekord) api.setHighscore(gameId, score);

    const prozent = max > 0 ? Math.round((score / max) * 100) : 0;
    const fazit = prozent >= 90 ? 'Stark! 🏆'
      : prozent >= 70 ? 'Gut gemacht! 👏'
      : prozent >= 40 ? 'Solide – noch eine Runde? 💪'
      : 'Da geht mehr. Schau nochmal in die Lektionen. 📘';

    mount.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:44px;line-height:1">${neuerRekord ? '🏆' : '🎯'}</div>
        <h2 style="margin:10px 0 4px">${esc(score)} / ${esc(max)}</h2>
        <p style="color:var(--text-dim);margin:0 0 4px">${esc(fazit)}</p>
        ${neuerRekord ? '<p style="color:var(--good);font-weight:700;margin:0">Neue Bestleistung!</p>'
                      : `<p style="color:var(--text-dim);font-size:13px;margin:0">Bestleistung: ${esc(best)}</p>`}
        ${extra || ''}
        <div class="nav-btns">
          <button class="btn btn--accent" data-again>Nochmal</button>
          <button class="btn" data-back>Zur Übersicht</button>
        </div>
      </div>`;

    mount.querySelector('[data-again]').addEventListener('click', () => render(gameId, mount, api));
    mount.querySelector('[data-back]').addEventListener('click', () => { location.hash = '#/spiele'; });
  }

  /* ==========================================================
     1. Output-Orakel
     ========================================================== */

  function gameOutput(mount, api) {
    const runden = pick(global.GAME_OUTPUT, 10);
    let index = 0;
    let score = 0;
    let streak = 0;
    let besteStreak = 0;

    function zeige() {
      if (index >= runden.length) {
        return endScreen(mount, api, 'output', score, runden.length,
          `<p style="color:var(--text-dim);font-size:13px;margin-top:6px">Längste Serie: ${esc(besteStreak)}</p>`);
      }

      const r = runden[index];
      const reihenfolge = shuffle(r.options.map((text, i) => ({ text, richtig: i === r.answer })));

      mount.innerHTML = `
        ${hud([
          { label: 'Runde', value: `${index + 1}/${runden.length}` },
          { label: 'Punkte', value: score },
          { label: 'Serie', value: streak }
        ])}
        <div class="codeblock">
          <div class="codeblock__head"><span>Was gibt dieser Code aus?</span></div>
          <pre><code>${hi(r.code)}</code></pre>
        </div>
        <div data-optionen>
          ${reihenfolge.map((o, i) =>
            `<button class="opt" data-i="${i}">
               <span class="opt__key">${String.fromCharCode(65 + i)}</span>
               <span><code>${esc(o.text)}</code></span>
             </button>`).join('')}
        </div>
        <div data-feedback></div>`;

      const box = mount.querySelector('[data-optionen]');
      const fb = mount.querySelector('[data-feedback]');

      box.querySelectorAll('.opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.i);
          const richtig = reihenfolge[i].richtig;

          box.querySelectorAll('.opt').forEach((b, bi) => {
            b.disabled = true;
            if (reihenfolge[bi].richtig) b.classList.add('opt--right');
            else if (bi === i) b.classList.add('opt--wrong');
            else b.classList.add('opt--dim');
          });

          if (richtig) {
            score++;
            streak++;
            besteStreak = Math.max(besteStreak, streak);
            api.awardXp(10);
          } else {
            streak = 0;
          }

          fb.innerHTML = `
            <div class="feedback feedback--${richtig ? 'right' : 'wrong'}">
              <strong>${richtig ? 'Richtig' : 'Leider falsch'}</strong>${esc(r.why)}
            </div>
            <div class="nav-btns">
              <button class="btn btn--accent btn--block" data-weiter>
                ${index + 1 < runden.length ? 'Weiter' : 'Ergebnis'}
              </button>
            </div>`;

          fb.querySelector('[data-weiter]').addEventListener('click', () => { index++; zeige(); });
          fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }

    zeige();
  }

  /* ==========================================================
     2. Bug-Jagd
     ========================================================== */

  function gameBugs(mount, api) {
    const runden = pick(global.GAME_BUGS, 8);
    let index = 0;
    let score = 0;

    function zeige() {
      if (index >= runden.length) {
        return endScreen(mount, api, 'bugs', score, runden.length, '');
      }

      const r = runden[index];
      const zeilen = global.CppHighlight.highlightLines(r.lines.join('\n'));

      mount.innerHTML = `
        ${hud([
          { label: 'Runde', value: `${index + 1}/${runden.length}` },
          { label: 'Gefunden', value: score }
        ])}
        <div class="codeblock">
          <div class="codeblock__head"><span>Tippe die fehlerhafte Zeile an</span></div>
          <pre><code data-code>${zeilen.map((z, i) =>
            `<span class="code-line code-line--pick" data-line="${i}">${z || ' '}</span>`).join('\n')}</code></pre>
        </div>
        <div data-feedback></div>`;

      const codeEl = mount.querySelector('[data-code]');
      const fb = mount.querySelector('[data-feedback]');

      codeEl.querySelectorAll('.code-line--pick').forEach((el) => {
        el.addEventListener('click', () => {
          const gewaehlt = Number(el.dataset.line);
          const richtig = gewaehlt === r.bug;

          codeEl.querySelectorAll('.code-line--pick').forEach((x) => {
            x.classList.remove('code-line--pick');
            x.style.cursor = 'default';
          });
          codeEl.querySelector(`[data-line="${r.bug}"]`).classList.add('code-line--right');
          if (!richtig) el.classList.add('code-line--wrong');

          if (richtig) { score++; api.awardXp(12); }

          fb.innerHTML = `
            <div class="feedback feedback--${richtig ? 'right' : 'wrong'}">
              <strong>${richtig ? 'Treffer!' : `Der Fehler steckt in Zeile ${r.bug + 1}`}</strong>${esc(r.why)}
            </div>
            <div class="nav-btns">
              <button class="btn btn--accent btn--block" data-weiter>
                ${index + 1 < runden.length ? 'Weiter' : 'Ergebnis'}
              </button>
            </div>`;

          fb.querySelector('[data-weiter]').addEventListener('click', () => { index++; zeige(); });
          fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }

    zeige();
  }

  /* ==========================================================
     3. Code-Puzzle
     ========================================================== */

  function gamePuzzle(mount, api) {
    const runden = pick(global.GAME_PUZZLES, 5);
    let index = 0;
    let score = 0;

    function zeige() {
      if (index >= runden.length) {
        return endScreen(mount, api, 'puzzle', score, runden.length, '');
      }

      const r = runden[index];
      // Reihenfolge: das Original ist die Lösung, wir mischen die Indizes.
      let reihenfolge = shuffle(r.lines.map((_, i) => i));
      // Sicherstellen, dass nicht zufällig schon alles stimmt.
      if (reihenfolge.every((v, i) => v === i) && reihenfolge.length > 1) {
        [reihenfolge[0], reihenfolge[1]] = [reihenfolge[1], reihenfolge[0]];
      }
      let ausgewaehlt = null;
      let geloest = false;

      function zeichne() {
        const liste = mount.querySelector('[data-liste]');
        liste.innerHTML = reihenfolge.map((originalIndex, pos) => `
          <div class="puzzle-line${ausgewaehlt === pos ? ' puzzle-line--sel' : ''}" data-pos="${pos}">
            <span class="puzzle-line__grip">⋮⋮</span>
            <span class="puzzle-line__code">${global.CppHighlight.highlightLines(r.lines[originalIndex])[0] || ' '}</span>
            <span class="puzzle-line__btns">
              <button data-up="${pos}" aria-label="nach oben"${pos === 0 ? ' disabled' : ''}>▲</button>
              <button data-down="${pos}" aria-label="nach unten"${pos === reihenfolge.length - 1 ? ' disabled' : ''}>▼</button>
            </span>
          </div>`).join('');

        liste.querySelectorAll('.puzzle-line').forEach((el) => {
          el.addEventListener('click', (ev) => {
            if (geloest || ev.target.closest('button')) return;
            const pos = Number(el.dataset.pos);
            if (ausgewaehlt === null) ausgewaehlt = pos;
            else if (ausgewaehlt === pos) ausgewaehlt = null;
            else {
              [reihenfolge[ausgewaehlt], reihenfolge[pos]] = [reihenfolge[pos], reihenfolge[ausgewaehlt]];
              ausgewaehlt = null;
            }
            zeichne();
          });
        });

        liste.querySelectorAll('[data-up]').forEach((b) => b.addEventListener('click', () => {
          if (geloest) return;
          const p = Number(b.dataset.up);
          [reihenfolge[p - 1], reihenfolge[p]] = [reihenfolge[p], reihenfolge[p - 1]];
          ausgewaehlt = null;
          zeichne();
        }));

        liste.querySelectorAll('[data-down]').forEach((b) => b.addEventListener('click', () => {
          if (geloest) return;
          const p = Number(b.dataset.down);
          [reihenfolge[p + 1], reihenfolge[p]] = [reihenfolge[p], reihenfolge[p + 1]];
          ausgewaehlt = null;
          zeichne();
        }));
      }

      mount.innerHTML = `
        ${hud([
          { label: 'Aufgabe', value: `${index + 1}/${runden.length}` },
          { label: 'Gelöst', value: score }
        ])}
        <div class="callout callout--info">
          <span class="callout__label">Ziel</span>${esc(r.task)}
        </div>
        <p style="font-size:13px;color:var(--text-dim);margin:0 0 10px">
          Zwei Zeilen antippen tauscht sie – oder nutze die Pfeile.
        </p>
        <div data-liste></div>
        <div class="nav-btns">
          <button class="btn btn--accent btn--block" data-pruefen>Prüfen</button>
        </div>
        <div data-feedback></div>`;

      zeichne();

      const fb = mount.querySelector('[data-feedback]');
      mount.querySelector('[data-pruefen]').addEventListener('click', () => {
        if (geloest) return;
        const richtig = reihenfolge.every((v, i) => v === i);

        if (richtig) {
          geloest = true;
          score++;
          api.awardXp(20);
          mount.querySelector('[data-pruefen]').disabled = true;
          fb.innerHTML = `
            <div class="feedback feedback--right"><strong>Perfekt!</strong>Die Reihenfolge stimmt.</div>
            <div class="nav-btns">
              <button class="btn btn--accent btn--block" data-weiter>
                ${index + 1 < runden.length ? 'Weiter' : 'Ergebnis'}
              </button>
            </div>`;
          fb.querySelector('[data-weiter]').addEventListener('click', () => { index++; zeige(); });
        } else {
          const korrekt = reihenfolge.filter((v, i) => v === i).length;
          fb.innerHTML = `
            <div class="feedback feedback--wrong">
              <strong>Noch nicht ganz</strong>${korrekt} von ${reihenfolge.length} Zeilen stehen an der richtigen Stelle.
            </div>
            <div class="nav-btns">
              <button class="btn" data-skip>Überspringen</button>
            </div>`;
          fb.querySelector('[data-skip]').addEventListener('click', () => { index++; zeige(); });
        }
        fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    zeige();
  }

  /* ==========================================================
     4. Typen-Blitz (60 Sekunden)
     ========================================================== */

  function gameTokens(mount, api) {
    const DAUER = 60;
    const daten = global.GAME_TOKENS;
    let pool = shuffle(daten.items);
    let index = 0;
    let score = 0;
    let versuche = 0;
    let rest = DAUER;
    let timer = null;

    function stopp() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    function fertig() {
      stopp();
      const genauigkeit = versuche > 0 ? Math.round((score / versuche) * 100) : 0;
      endScreen(mount, api, 'tokens', score, versuche || 0,
        `<p style="color:var(--text-dim);font-size:13px;margin-top:6px">Trefferquote: ${genauigkeit}%</p>`);
    }

    function zeige() {
      if (index >= pool.length) pool = shuffle(daten.items), index = 0;
      const item = pool[index];

      mount.innerHTML = `
        ${hud([
          { label: 'Zeit', value: `${rest}s` },
          { label: 'Punkte', value: score },
          { label: 'Versuche', value: versuche }
        ])}
        <div class="timer-bar"><div class="timer-bar__fill" data-fill style="width:${(rest / DAUER) * 100}%"></div></div>
        <div class="token-big">${esc(item.token)}</div>
        <div class="sortcats">
          ${daten.categories.map((c, i) =>
            `<button class="sortcat" data-cat="${i}">${esc(c)}</button>`).join('')}
        </div>
        <div data-feedback style="min-height:26px;margin-top:12px;text-align:center;font-size:13.5px"></div>`;

      const fb = mount.querySelector('[data-feedback]');

      mount.querySelectorAll('.sortcat').forEach((b) => {
        b.addEventListener('click', () => {
          if (rest <= 0) return;
          const gewaehlt = Number(b.dataset.cat);
          versuche++;
          const richtig = gewaehlt === item.cat;

          if (richtig) {
            score++;
            api.awardXp(5);
            b.style.borderColor = 'var(--good)';
            fb.innerHTML = '<span style="color:var(--good);font-weight:700">Richtig ✓</span>';
          } else {
            b.style.borderColor = 'var(--bad)';
            fb.innerHTML = `<span style="color:var(--bad);font-weight:700">
              ${esc(item.token)} ist ein: ${esc(daten.categories[item.cat])}</span>`;
          }

          index++;
          setTimeout(() => { if (rest > 0) zeige(); }, richtig ? 220 : 850);
        });
      });
    }

    timer = setInterval(() => {
      rest--;
      const fill = mount.querySelector('[data-fill]');
      const stat = mount.querySelector('.hud__stat b');
      if (fill) fill.style.width = `${Math.max(0, (rest / DAUER) * 100)}%`;
      if (stat) stat.textContent = `${Math.max(0, rest)}s`;
      if (rest <= 0) fertig();
      // Verlässt der Nutzer die Seite, räumen wir auf.
      if (!document.body.contains(mount)) stopp();
    }, 1000);

    zeige();
    return stopp;   // Cleanup-Funktion für den Router
  }

  /* ========================================================== */

  let aktuellerCleanup = null;

  function render(gameId, mount, api) {
    if (typeof aktuellerCleanup === 'function') { aktuellerCleanup(); aktuellerCleanup = null; }

    switch (gameId) {
      case 'output': return gameOutput(mount, api);
      case 'bugs':   return gameBugs(mount, api);
      case 'puzzle': return gamePuzzle(mount, api);
      case 'tokens': aktuellerCleanup = gameTokens(mount, api); return aktuellerCleanup;
      default:
        mount.innerHTML = '<div class="center-note">Unbekanntes Spiel.</div>';
    }
  }

  function cleanup() {
    if (typeof aktuellerCleanup === 'function') { aktuellerCleanup(); aktuellerCleanup = null; }
  }

  global.Games = { LIST, render, cleanup };
})(window);
