import { useEffect, useState } from "react";

/* Il totale delle visite, visibile solo a chi amministra il sito. Si accende
   aprendo una volta l'indirizzo riservato (/#visite=CHIAVE) e resta acceso in
   quel browser; /#visite=no lo spegne.
   Qui c'è solo l'impronta della chiave, perché il codice è pubblico. È
   discrezione, non protezione: il totale su GoatCounter è leggibile da chi ne
   conosce l'indirizzo. La chiave sta dopo il # così non arriva a nessun server.
   I testi restano in italiano: li legge solo l'amministratore. */
const GOATCOUNTER = "https://friendsofcefalonia.goatcounter.com";
const IMPRONTA = "f23e7c46e2fabe900bc8d1f951d94b3c4c8beef6d7afec15d1c980174db7cf98";
const MEMORIA = "visite-riservate";

async function sha256(testo: string) {
  const dati = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(testo));
  return Array.from(new Uint8Array(dati), (b) => b.toString(16).padStart(2, "0")).join("");
}

/* La memoria del browser può essere bloccata (navigazione privata): in quel
   caso il numero semplicemente non resta acceso. */
function leggi() {
  try { return localStorage.getItem(MEMORIA) === IMPRONTA; } catch { return false; }
}
function scrivi(acceso: boolean) {
  try {
    if (acceso) localStorage.setItem(MEMORIA, IMPRONTA);
    else localStorage.removeItem(MEMORIA);
  } catch { /* vedi sopra */ }
}

export default function VisiteRiservate() {
  const [acceso, setAcceso] = useState(leggi);
  const [testo, setTesto] = useState("…");

  useEffect(() => {
    const controlla = async () => {
      const chiave = window.location.hash.match(/^#visite=(.+)$/)?.[1];
      if (!chiave) return;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      const valida = chiave !== "no" && (await sha256(chiave)) === IMPRONTA;
      if (!valida && chiave !== "no") return;
      scrivi(valida);
      setAcceso(valida);
    };
    void controlla();
    window.addEventListener("hashchange", controlla);
    return () => window.removeEventListener("hashchange", controlla);
  }, []);

  useEffect(() => {
    if (!acceso) return;
    let attivo = true;
    /* Il parametro evita che resti in memoria per ore un vecchio rifiuto, per
       esempio se l'opzione su GoatCounter viene attivata dopo.
       Si legge la pagina «/», l'unica del sito, e non TOTAL: quello somma anche
       gli eventi, cioè i «Mi piace». */
    fetch(`${GOATCOUNTER}/counter/${encodeURIComponent("/")}.json?v=${Date.now()}`)
      .then(async (r) => {
        if (r.status === 404) return "0";
        if (!r.ok) throw new Error(String(r.status));
        const { count } = (await r.json()) as { count: string };
        return Number(count.replace(/\D/g, "")).toLocaleString("it");
      })
      .catch(() => "non disponibili")
      .then((v) => { if (attivo) setTesto(v); });
    return () => { attivo = false; };
  }, [acceso]);

  if (!acceso) return null;
  return (
    <a href={GOATCOUNTER} target="_blank" rel="noreferrer"
      className="mono block bg-[#0F3440] text-white text-center text-xs py-1.5">
      Visite: <strong>{testo}</strong> · dettagli
    </a>
  );
}
