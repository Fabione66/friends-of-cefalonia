import { useEffect, useState } from "react";
import { useLingua } from "@/i18n";

/**
 * «Mi piace» e «Condividi», per il sito.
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

const PILLOLA = "rounded-full h-10 px-4 flex items-center gap-2 border text-sm transition-colors";
const CHIARA = `${PILLOLA} border-[#CADEDD] text-[#135E73] hover:border-[#2E93A6]`;

export default function MiPiace() {
  const { lingua, t } = useLingua();
  const [pubblicato, setPubblicato] = useState(0);
  const [mio, setMio] = useState(leggi);
  const [aperto, setAperto] = useState(false);
  const [copiato, setCopiato] = useState(false);

  useEffect(() => {
    let attivo = true;
    fetch(`${GOATCOUNTER}/counter/${EVENTO}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<{ count: string }>) : null))
      .then((d) => { if (attivo && d) setPubblicato(Number(d.count.replace(/\D/g, "")) || 0); })
      .catch(() => { /* senza numero il pulsante funziona lo stesso */ });
    return () => { attivo = false; };
  }, []);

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

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2.5">
        <button type="button" onClick={vota} aria-pressed={votato}
          className={votato ? `${PILLOLA} border-[#135E73] bg-[#135E73] text-white cursor-default` : CHIARA}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill={votato ? "currentColor" : "none"}
            stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 10.5h4V21H3zM7 10.5 11.5 2.5c1.7 0 2.8 1.3 2.5 3L13.3 9H19a2.2 2.2 0 0 1 2.1 2.7l-1.7 7.4A2.4 2.4 0 0 1 17 21H7z" />
          </svg>
          {t("Mi piace")}
          {totale > 0 && <strong className="font-semibold">{totale.toLocaleString(lingua)}</strong>}
        </button>
        <button type="button" onClick={() => setAperto((v) => !v)} aria-expanded={aperto} className={CHIARA}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" />
          </svg>
          {t("Condividi")}
        </button>
      </div>
      {/* Le scelte si aprono in linea: un menu a tendina verrebbe tagliato dal
          bordo della sezione d'apertura. */}
      {aperto && (
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(INDIRIZZO)}`}
            target="_blank" rel="noreferrer"
            className={`${PILLOLA} border-[#1877F2] bg-[#1877F2] text-white hover:bg-[#1668d6]`}>
            Facebook
          </a>
          <a href={`https://wa.me/?text=${encodeURIComponent(`${titolo} ${INDIRIZZO}`)}`}
            target="_blank" rel="noreferrer"
            className={`${PILLOLA} border-[#128C4B] bg-[#128C4B] text-white hover:bg-[#0f7a41]`}>
            WhatsApp
          </a>
          <button type="button" onClick={copia} className={CHIARA}>
            <span aria-live="polite">{copiato ? t("Link copiato") : t("Copia il link")}</span>
          </button>
          {"share" in navigator && (
            <button type="button" className={CHIARA}
              onClick={() => { navigator.share({ title: titolo, url: INDIRIZZO }).catch(() => { /* annullata */ }); }}>
              {t("Altro…")}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
