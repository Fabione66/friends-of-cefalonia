import { useEffect, useRef, useState } from "react";
import { LINGUE, useLingua } from "@/i18n";

/**
 * Il selettore della lingua, nella testata: la bandiera della lingua in uso,
 * e al tocco l'elenco di tutte, ognuna con la sua bandiera e il suo nome
 * scritto nella sua lingua (chi cerca il russo cerca «Русский», non «Russo»).
 *
 * Le bandiere sono immagini in `public/flags/` e non emoji: su Windows le
 * emoji delle bandiere non esistono e compaiono due lettere al loro posto.
 */
function Bandiera({ codice, className = "" }: { codice: string; className?: string }) {
  return (
    <img src={`/flags/${codice}.svg`} alt="" width={24} height={18}
      className={`w-6 h-[18px] object-cover rounded-[3px] ring-1 ring-black/10 ${className}`} />
  );
}

export default function SceltaLingua() {
  const { lingua, cambia, t } = useLingua();
  const [aperto, setAperto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const attuale = LINGUE.find((l) => l.codice === lingua) ?? LINGUE[0];

  /* Si chiude toccando fuori o con Esc, come ci si aspetta da un menu. */
  useEffect(() => {
    if (!aperto) return;
    const fuori = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setAperto(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setAperto(false); };
    document.addEventListener("mousedown", fuori);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", fuori);
      document.removeEventListener("keydown", esc);
    };
  }, [aperto]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button onClick={() => setAperto((v) => !v)}
        aria-haspopup="listbox" aria-expanded={aperto}
        aria-label={`${t("Lingua")}: ${attuale.nome}`}
        className="h-10 w-10 sm:w-auto sm:px-2.5 flex items-center justify-center gap-1.5 rounded-full border border-[#E4EDEC] hover:bg-[#EFF5F4] transition-colors">
        <Bandiera codice={attuale.bandiera} />
        <span className="mono text-[11px] uppercase text-[#4A6B75] hidden sm:inline">{attuale.codice}</span>
        <span className="hidden sm:inline text-[10px] text-[#93A9B0]" aria-hidden="true">▾</span>
      </button>

      {aperto && (
        <ul role="listbox" aria-label={t("Lingua")}
          className="absolute right-0 top-12 z-50 w-52 max-h-[70vh] overflow-auto rounded-2xl border border-[#E4EDEC] bg-white shadow-xl py-1.5">
          {LINGUE.map((l) => (
            <li key={l.codice}>
              <button role="option" aria-selected={l.codice === lingua}
                onClick={() => { cambia(l.codice); setAperto(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors
                  ${l.codice === lingua ? "bg-[#EFF5F4] text-[#0F3440] font-semibold" : "text-[#24424C] hover:bg-[#F6FAF9]"}`}>
                <Bandiera codice={l.bandiera} />
                <span>{l.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
