import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TRADUZIONI } from "@/i18n/lingue";

/**
 * Le lingue del sito.
 *
 * Il testo si scrive in italiano, come sempre, direttamente nei componenti e
 * nei file di `data/`. Ogni frase passa da `t()`, che nelle altre lingue va a
 * cercare la traduzione nei file di `i18n/lingue/`, uno per lingua.
 *
 * Le traduzioni sono indicizzate con un'impronta della frase italiana. Se si
 * cambia una frase in italiano, la sua impronta cambia e, finché qualcuno non
 * la traduce di nuovo, nelle altre lingue compare l'italiano: meglio una frase
 * nella lingua originale che una traduzione di un testo che non c'è più.
 * `node scripts/i18n.mjs` elenca le frasi che mancano.
 */

export type Codice = "it" | "el" | "en" | "fr" | "de" | "es" | "sq" | "ja" | "zh" | "pl" | "ru";

export const LINGUE: { codice: Codice; nome: string; bandiera: string }[] = [
  { codice: "it", nome: "Italiano", bandiera: "it" },
  { codice: "el", nome: "Ελληνικά", bandiera: "gr" },
  { codice: "en", nome: "English", bandiera: "gb" },
  { codice: "fr", nome: "Français", bandiera: "fr" },
  { codice: "de", nome: "Deutsch", bandiera: "de" },
  { codice: "es", nome: "Español", bandiera: "es" },
  { codice: "sq", nome: "Shqip", bandiera: "al" },
  { codice: "ja", nome: "日本語", bandiera: "jp" },
  { codice: "zh", nome: "中文", bandiera: "cn" },
  { codice: "pl", nome: "Polski", bandiera: "pl" },
  { codice: "ru", nome: "Русский", bandiera: "ru" },
];

/** Segna una frase da tradurre scritta fuori da un componente (dove `t` non
    c'è ancora): non la cambia, serve a `scripts/i18n.mjs` per trovarla.
    Al momento di mostrarla va comunque passata da `t()`. */
export const daTradurre = (testo: string) => testo;

/** Impronta FNV-1a a 32 bit, in base 36: corta, stabile, uguale in Node e nel browser. */
export function impronta(testo: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < testo.length; i++) {
    h ^= testo.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}

const CHIAVE = "lingua";

function valida(c: string | null | undefined): Codice | null {
  if (!c) return null;
  const breve = c.toLowerCase().slice(0, 2);
  return LINGUE.some((l) => l.codice === breve) ? (breve as Codice) : null;
}

/* Prima l'indirizzo (?lang=en, utile per condividere il link in una lingua),
   poi la scelta fatta in una visita precedente, poi la lingua del telefono. */
function linguaIniziale(): Codice {
  if (typeof window === "undefined") return "it";
  const daUrl = valida(new URLSearchParams(window.location.search).get("lang"));
  if (daUrl) return daUrl;
  try {
    const salvata = valida(window.localStorage.getItem(CHIAVE));
    if (salvata) return salvata;
  } catch { /* archivio non disponibile: si va avanti */ }
  for (const l of window.navigator.languages ?? [window.navigator.language]) {
    const v = valida(l);
    if (v) return v;
  }
  return "it";
}

type Variabili = Record<string, string | number>;

type Contesto = {
  lingua: Codice;
  cambia: (c: Codice) => void;
  t: (testo: string, variabili?: Variabili) => string;
};

const LinguaContext = createContext<Contesto | null>(null);

/** Lo stesso titolo di index.html: là resta in italiano per chi legge l'HTML senza JavaScript. */
const TITOLO = daTradurre("Friends of Cefalonia · Guida e risorse per chi viene sull'isola");

export function LinguaProvider({ children }: { children: React.ReactNode }) {
  const [lingua, setLingua] = useState<Codice>(linguaIniziale);

  const cambia = useCallback((c: Codice) => {
    setLingua(c);
    try { window.localStorage.setItem(CHIAVE, c); } catch { /* niente */ }
    const url = new URL(window.location.href);
    if (c === "it") url.searchParams.delete("lang"); else url.searchParams.set("lang", c);
    window.history.replaceState(null, "", url);
  }, []);

  const t = useCallback((testo: string, variabili?: Variabili) => {
    let fuori = lingua === "it" ? testo : (TRADUZIONI[lingua]?.[impronta(testo)] ?? testo);
    if (variabili) {
      for (const [k, v] of Object.entries(variabili)) fuori = fuori.split(`{${k}}`).join(String(v));
    }
    return fuori;
  }, [lingua]);

  useEffect(() => {
    document.documentElement.lang = lingua;
    document.title = t(TITOLO);
  }, [lingua, t]);

  const valore = useMemo(() => ({ lingua, cambia, t }), [lingua, cambia, t]);
  return <LinguaContext.Provider value={valore}>{children}</LinguaContext.Provider>;
}

export function useLingua(): Contesto {
  const c = useContext(LinguaContext);
  if (!c) throw new Error("useLingua fuori da LinguaProvider");
  return c;
}

/** Una frase con un pezzo in evidenza, scritto fra <em> e </em> nel testo. */
export function ConEnfasi({ testo, className }: { testo: string; className: string }) {
  return (
    <>
      {testo.split(/(<em>.*?<\/em>)/).map((pezzo, i) =>
        pezzo.startsWith("<em>")
          ? <em key={i} className={className}>{pezzo.slice(4, -5)}</em>
          : pezzo)}
    </>
  );
}
