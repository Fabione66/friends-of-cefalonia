import { useEffect, useRef, useState } from "react";
import { useLingua } from "@/i18n";

/**
 * «Mi piace» e «Condividi», per il sito: due bottoncini arancioni nella
 * testata, a destra della lingua. Il giallo resta al pulsante della canzone.
 * Dove la testata è piena (telefoni, e menu in linea da xl) stanno uno sopra
 * l'altro.
 *
 * Il «Mi piace» è nostro e non di Facebook: Meta ha ritirato il suo pulsante
 * per i siti esterni il 10 febbraio 2026. Il conto lo tiene GoatCounter, che
 * già conta le visite: ogni tocco è un evento chiamato «mi-piace». Il totale
 * pubblicato da GoatCounter arriva con ritardo, quindi a chi ha appena toccato
 * si mostra subito il suo voto in più, ricordato nel browser insieme al fatto
 * di aver già votato. Un evento non si può ritirare: il pulsante vale una volta.
 */
const GOATCOUNTER = "https://friendsofcefalonia.goatcounter.com";
const EVENTO = "mi-piace";
const INDIRIZZO = "https://friendsofcefalonia.it/";

type GoatCounter = { count?: (v: { path: string; title: string; event: boolean }) => void };

/* Il totale che questo browser ha visto dopo il proprio voto; 0 = non ha votato.
   La memoria può essere bloccata (navigazione privata): si vota lo stesso. */
function leggi() {
  try { return Number(localStorage.getItem(EVENTO)) || 0; } catch { return 0; }
}
function scrivi(n: number) {
  try { localStorage.setItem(EVENTO, String(n)); } catch { /* vedi sopra */ }
}

const TONDO = `relative w-7 h-7 flex items-center justify-center rounded-full bg-[#F0883A] text-[#0F3440]
  shadow-sm ring-1 ring-black/5 hover:bg-[#f39a57] transition-colors`;
const VOCE = "block w-full px-4 py-2.5 text-left text-sm text-[#24424C] hover:bg-[#F6FAF9] transition-colors";

export default function MiPiace() {
  const { lingua, t } = useLingua();
  const [pubblicato, setPubblicato] = useState(0);
  const [mio, setMio] = useState(leggi);
  const [aperto, setAperto] = useState(false);
  const [copiato, setCopiato] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let attivo = true;
    fetch(`${GOATCOUNTER}/counter/${EVENTO}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<{ count: string }>) : null))
      .then((d) => { if (attivo && d) setPubblicato(Number(d.count.replace(/\D/g, "")) || 0); })
      .catch(() => { /* senza numero il pulsante funziona lo stesso */ });
    return () => { attivo = false; };
  }, []);

  /* Si chiude toccando fuori o con Esc, come l'elenco delle lingue. */
  useEffect(() => {
    if (!aperto) return;
    const fuori = (e: MouseEvent) => { if (!menu.current?.contains(e.target as Node)) setAperto(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAperto(false); };
    document.addEventListener("mousedown", fuori);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fuori);
      document.removeEventListener("keydown", esc);
    };
  }, [aperto]);

  const votato = mio > 0;
  const totale = Math.max(pubblicato, mio);

  const vota = () => {
    if (votato) return;
    setMio(pubblicato + 1);
    const gc = (window as { goatcounter?: GoatCounter }).goatcounter;
    if (!gc?.count) return; // contatore bloccato: non si ricorda un voto mai partito
    gc.count({ path: EVENTO, title: "Mi piace", event: true });
    scrivi(pubblicato + 1);
  };

  const titolo = t("Friends of Cefalonia · Guida e risorse per chi viene sull'isola");
  const copia = async () => {
    try {
      await navigator.clipboard.writeText(INDIRIZZO);
      setCopiato(true);
      setTimeout(() => setCopiato(false), 2500);
    } catch {
      window.prompt(t("Copia il link"), INDIRIZZO);
    }
  };

  const numero = totale > 0 ? totale.toLocaleString(lingua) : "";
  const breve = totale > 0 ? new Intl.NumberFormat("en", { notation: "compact" }).format(totale) : "";

  return (
    <div className="shrink-0 flex flex-col sm:flex-row xl:flex-col items-center gap-1 sm:gap-2 xl:gap-1">
      <button type="button" onClick={vota} aria-pressed={votato} title={t("Mi piace")}
        aria-label={`${t("Mi piace")} ${numero}`.trim()}
        className={`${TONDO} ${votato ? "cursor-default" : ""}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill={votato ? "currentColor" : "none"}
          stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5h4V21H3zM7 10.5 11.5 2.5c1.7 0 2.8 1.3 2.5 3L13.3 9H19a2.2 2.2 0 0 1 2.1 2.7l-1.7 7.4A2.4 2.4 0 0 1 17 21H7z" />
        </svg>
        {breve && (
          <span aria-hidden="true"
            className="absolute top-0 left-5 min-w-3.5 h-3.5 px-1 rounded-full bg-[#0F3440] text-white text-[9px] font-semibold leading-[14px] text-center">
            {breve}
          </span>
        )}
      </button>
      <div ref={menu} className="relative">
        <button type="button" onClick={() => setAperto((v) => !v)} aria-expanded={aperto}
          aria-label={t("Condividi")} title={t("Condividi")} className={TONDO}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" />
          </svg>
        </button>
        {aperto && (
          <div className="absolute right-0 top-9 z-50 w-48 rounded-2xl border border-[#E4EDEC] bg-white shadow-xl py-1.5">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(INDIRIZZO)}`}
              target="_blank" rel="noreferrer" onClick={() => setAperto(false)} className={VOCE}>
              Facebook
            </a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${titolo} ${INDIRIZZO}`)}`}
              target="_blank" rel="noreferrer" onClick={() => setAperto(false)} className={VOCE}>
              WhatsApp
            </a>
            <button type="button" onClick={copia} className={VOCE}>
              <span aria-live="polite">{copiato ? t("Link copiato") : t("Copia il link")}</span>
            </button>
            {"share" in navigator && (
              <button type="button" className={VOCE}
                onClick={() => { navigator.share({ title: titolo, url: INDIRIZZO }).catch(() => { /* annullata */ }); }}>
                {t("Altro…")}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
