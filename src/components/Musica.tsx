import { useEffect, useRef, useState } from "react";
import { useLingua } from "@/i18n";
import { CANZONE } from "@/data/site";

/**
 * La canzone di sottofondo, con il pulsante che la accende e la spegne.
 *
 * Non parte mai da sola: i browser lo impediscono, e chi apre la pagina in
 * ufficio ringrazia. Il file si scarica solo al primo tocco, così non pesa su
 * chi non vuole ascoltare.
 *
 * Il pulsante resta nell'angolo mentre si scorre, perché chi ha acceso la
 * musica deve poterla spegnere ovunque si trovi. Sul telefono, dopo i primi
 * scorrimenti, si riduce alla sola icona per non coprire il testo.
 */
export default function Musica() {
  const { t } = useLingua();
  const audio = useRef<HTMLAudioElement>(null);
  const daRiprendere = useRef(false);
  const [suona, setSuona] = useState(false);
  const [mancante, setMancante] = useState(false);
  const [ridotto, setRidotto] = useState(false);

  useEffect(() => {
    const onScroll = () => setRidotto(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Se il visitatore passa a un'altra scheda la musica si ferma, e riprende
     quando torna: una canzone che suona da una pagina che non si vede è
     difficile da spegnere. */
  useEffect(() => {
    const onVisibilita = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) {
        daRiprendere.current = !a.paused;
        a.pause();
      } else if (daRiprendere.current) {
        daRiprendere.current = false;
        a.play().catch(() => { /* resta spenta: si riaccende dal pulsante */ });
      }
    };
    document.addEventListener("visibilitychange", onVisibilita);
    return () => document.removeEventListener("visibilitychange", onVisibilita);
  }, []);

  if (!CANZONE || mancante) return null;

  const premi = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      a.volume = 0.6;
      a.play().catch(() => { /* interrotta prima di partire: niente da fare */ });
    } else {
      a.pause();
    }
  };

  const testo = suona ? t("Ferma la musica") : t("Canzone di Cefalonia");

  return (
    <>
      <audio ref={audio} src={CANZONE} preload="none" loop
        onPlay={() => setSuona(true)} onPause={() => setSuona(false)}
        onError={() => setMancante(true)} />
      <button type="button" onClick={premi} aria-label={testo}
        className="fixed z-30 right-4 bottom-4 sm:right-6 sm:bottom-6 h-12 min-w-12 px-3.5 sm:px-5
                   flex items-center justify-center gap-2.5 rounded-full
                   bg-[#D9A441] text-[#0F3440] font-semibold text-sm shadow-lg ring-1 ring-black/5
                   hover:bg-[#e3b45a] transition-colors">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {suona
            ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            : <path d="M9 4.5v10.1A3.6 3.6 0 1 0 11 18V8.4l8-1.9v6.1A3.6 3.6 0 1 0 21 16V2z" />}
        </svg>
        <span className={ridotto ? "hidden sm:inline" : ""}>{testo}</span>
      </button>
    </>
  );
}
