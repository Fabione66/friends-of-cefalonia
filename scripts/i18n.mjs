/**
 * Controllo delle traduzioni.
 *
 *   node scripts/i18n.mjs            elenca, lingua per lingua, le frasi italiane
 *                                    che non hanno ancora una traduzione
 *   node scripts/i18n.mjs --foglio   stampa tutte le frasi da tradurre con la loro
 *                                    impronta, nel formato dei file di
 *                                    src/i18n/lingue/ (utile per aggiungerne una)
 *   node scripts/i18n.mjs --pulisci  toglie dai file di lingua le traduzioni di
 *                                    frasi che nel sito non ci sono più
 *
 * Le frasi si trovano da sole: sono i testi passati a t() o a daTradurre() nei
 * componenti, e tutti i testi dei file di src/data/ (tranne site.ts e i campi
 * che non sono testo: indirizzi, icone, nomi greci e latini, prezzi).
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const RADICE = path.resolve(import.meta.dirname, "..");
const SRC = path.join(RADICE, "src");
const LINGUE_DIR = path.join(SRC, "i18n", "lingue");
const DATI_ESCLUSI = new Set(["site.ts", "gallery.ts"]);
const CAMPI_NON_TESTO = new Set(["id", "icon", "url", "logo", "phone", "urlLabel", "greco",
  "latino", "importo", "img", "store", "answer"]);

/* La stessa impronta di src/i18n/index.tsx. */
function impronta(testo) {
  let h = 0x811c9dc5;
  for (let i = 0; i < testo.length; i++) {
    h ^= testo.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

function file(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? file(path.join(dir, d.name)) : /\.tsx?$/.test(d.name) ? [path.join(dir, d.name)] : []);
}

const frasi = new Map();
for (const f of file(SRC)) {
  const sorgente = ts.createSourceFile(f, fs.readFileSync(f, "utf8"), ts.ScriptTarget.Latest, true);
  const dati = path.dirname(f) === path.join(SRC, "data") && !DATI_ESCLUSI.has(path.basename(f));
  const visita = (n) => {
    if (ts.isCallExpression(n) && ts.isIdentifier(n.expression)
        && (n.expression.text === "t" || n.expression.text === "daTradurre")
        && n.arguments[0] && ts.isStringLiteralLike(n.arguments[0])) {
      frasi.set(impronta(n.arguments[0].text), n.arguments[0].text);
    }
    if (dati && ts.isStringLiteralLike(n) && !ts.isImportDeclaration(n.parent)
        && !ts.isLiteralTypeNode(n.parent)) {
      const p = n.parent;
      const campo = ts.isPropertyAssignment(p) && p.name && ts.isIdentifier(p.name) ? p.name.text : null;
      if (!campo || !CAMPI_NON_TESTO.has(campo)) frasi.set(impronta(n.text), n.text);
    }
    ts.forEachChild(n, visita);
  };
  visita(sorgente);
}

const argomento = process.argv[2];
if (argomento === "--foglio") {
  console.log(JSON.stringify(Object.fromEntries(frasi), null, 1));
  process.exit(0);
}

let mancanti = 0;
for (const nome of fs.readdirSync(LINGUE_DIR).filter((n) => n.endsWith(".json")).sort()) {
  const percorso = path.join(LINGUE_DIR, nome);
  const lingua = JSON.parse(fs.readFileSync(percorso, "utf8"));
  const assenti = [...frasi].filter(([k]) => !(k in lingua));
  const vecchie = Object.keys(lingua).filter((k) => !frasi.has(k));
  mancanti += assenti.length;
  console.log(`${nome}: ${frasi.size - assenti.length}/${frasi.size} tradotte` +
    (vecchie.length ? `, ${vecchie.length} non più usate` : ""));
  for (const [k, v] of assenti) console.log(`  manca ${k}: ${v}`);
  if (argomento === "--pulisci" && vecchie.length) {
    for (const k of vecchie) delete lingua[k];
    fs.writeFileSync(percorso, JSON.stringify(lingua, null, 1) + "\n");
  }
}
process.exitCode = mancanti ? 1 : 0;
