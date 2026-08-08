/* Erhöht die App-Version an allen drei Stellen gleichzeitig.
 *
 *   node bump-version.mjs            -> Patch  (1.0.1 -> 1.0.2)
 *   node bump-version.mjs minor      -> Minor  (1.0.1 -> 1.1.0)
 *   node bump-version.mjs major      -> Major  (1.0.1 -> 2.0.0)
 *   node bump-version.mjs 2.5.0      -> genau diese Version
 *   node bump-version.mjs patch "Neue Lektion zu Ranges"
 *
 * Warum drei Stellen?
 *   sw.js        -> ändert den Cache-Namen, löst die Neuinstallation aus
 *   version.json -> Server-Wahrheit, die die laufende App abfragt
 *   js/app.js    -> Version des gerade laufenden Codes zum Vergleich
 *
 * Nach dem Ausführen einfach die Dateien hochladen – installierte Apps
 * melden sich beim nächsten Start von selbst mit dem Update-Banner.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const p = (...t) => join(root, ...t);

const arg = process.argv[2] || 'patch';
const notiz = process.argv[3] || null;

const versionJson = JSON.parse(readFileSync(p('version.json'), 'utf8'));
const alt = versionJson.version;

function naechste(aktuell, art) {
  if (/^\d+\.\d+\.\d+$/.test(art)) return art;
  const [ma, mi, pa] = aktuell.split('.').map(Number);
  if (art === 'major') return `${ma + 1}.0.0`;
  if (art === 'minor') return `${ma}.${mi + 1}.0`;
  if (art === 'patch') return `${ma}.${mi}.${pa + 1}`;
  throw new Error(`Unbekanntes Argument: ${art} (erlaubt: major | minor | patch | X.Y.Z)`);
}

const neu = naechste(alt, arg);

function ersetze(datei, muster, ersatz) {
  const pfad = p(datei);
  const inhalt = readFileSync(pfad, 'utf8');
  if (!muster.test(inhalt)) throw new Error(`Versionsmuster nicht gefunden in ${datei}`);
  writeFileSync(pfad, inhalt.replace(muster, ersatz), 'utf8');
}

ersetze('sw.js', /const APP_VERSION = '[^']+';/, `const APP_VERSION = '${neu}';`);
ersetze('js/app.js', /const APP_VERSION = '[^']+';/, `const APP_VERSION = '${neu}';`);

versionJson.version = neu;
versionJson.released = new Date().toISOString().slice(0, 10);
if (notiz) versionJson.notes = notiz;
writeFileSync(p('version.json'), JSON.stringify(versionJson, null, 2) + '\n', 'utf8');

console.log(`Version ${alt} -> ${neu}`);
console.log('Aktualisiert: sw.js, js/app.js, version.json');
console.log('Jetzt hochladen – installierte Apps holen sich das Update automatisch.');
