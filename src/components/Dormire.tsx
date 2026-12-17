import { ZONE, IMPOSTA, CONSIGLI_PRENOTARE } from "@/data/zone";
import Fauna from "@/components/Fauna";
import { useLingua } from "@/i18n";

/**
 * Dove dormire, come prenotare, e il portale in preparazione.
 *
 * Come «Terreni»: finché il portale non è pubblicato non ci sono link che ci
 * portino. Quando apre, il pulsante va al posto di «Lavori in corso».
 */
export default function Dormire() {
  const { t } = useLingua();
  return (
    <section id="dormire" className="max-w-4xl mx-auto px-5 pb-16 scroll-mt-20">
      <p className="mono text-xs tracking-[.3em] text-[#2E93A6] uppercase">{t("Dormire e prenotare")}</p>
      <h2 className="display text-3xl md:text-4xl mt-2">{t("In che zona fermarsi")}</h2>
      <p className="text-[#4A6B75] mt-2 max-w-xl text-sm">
        {t("L'isola è grande e la zona conta più della struttura: decide quanta strada farete ogni giorno. Qui niente nomi di alberghi, solo che cosa aspettarsi dai posti.")}
      </p>

      <ul className="mt-8 grid sm:grid-cols-2 gap-3">
        {ZONE.map((z) => (
          <li key={z.nome} className="rounded-2xl border border-[#E4EDEC] bg-white p-5">
            <p className="display text-xl text-[#0F3440]">{t(z.nome)}</p>
            <p className="text-sm font-medium text-[#135E73] mt-0.5">{t(z.per)}</p>
            <p className="text-sm text-[#4A6B75] mt-2">{t(z.testo)}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <h3 className="display text-2xl">{t("Prima di prenotare")}</h3>
        <ul className="mt-5 space-y-3">
          {CONSIGLI_PRENOTARE.map((c, i) => (
            <li key={i} className="flex gap-3 text-[#4A6B75] text-sm">
              <span className="mono text-[#B8892C] shrink-0 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span>{t(c)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12 rounded-3xl bg-[#FDF8EE] border-2 border-[#D9A441]/40 p-6 sm:p-8">
        <h3 className="display text-2xl text-[#0F3440]">{t("La tassa di soggiorno")}</h3>
        <p className="text-[#4A6B75] text-sm mt-2 max-w-2xl">
          {t("In Grecia si paga un'imposta per ogni notte, a camera o alloggio e non a persona. Spesso non è compresa nel prezzo che si vede online: meglio chiedere. Questi sono gli importi 2026 da aprile a ottobre; in inverno sono più bassi.")}
        </p>
        <dl className="mt-5 max-w-xl">
          {IMPOSTA.map((r) => (
            <div key={r.tipo} className="flex justify-between gap-4 py-2.5 border-b border-[#D9A441]/30 last:border-0 text-sm">
              <dt className="text-[#4A6B75]">{t(r.tipo)}</dt>
              <dd className="font-medium text-[#0F3440] tabular-nums whitespace-nowrap">{r.importo}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-12 relative overflow-hidden rounded-3xl bg-[#135E73] text-white p-8 md:p-10">
        <Fauna kind="tartarughe" tone="#7FC3C9" />
        <div className="relative">
          <h3 className="display text-2xl md:text-3xl">
            {t("Alberghi, case e ristoranti: stiamo preparando il portale")}
          </h3>
          <p className="text-[#D8ECEC] mt-3 max-w-2xl">
            {t("Alberghi, ville, case e appartamenti di Cefalonia in un posto solo, da cercare sulla mappa e prenotare online in italiano. L'idea è di aggiungere anche i ristoranti, per fissare un tavolo senza telefonare in greco.")}
          </p>
          <p className="text-[#D8ECEC] mt-3 max-w-2xl">
            {t("È un progetto nostro, come il portale immobiliare: lo diciamo perché sia chiaro chi c'è dietro.")}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3">
            <span className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full border border-dashed border-[#F0C674]/80 text-[#F0C674] mono text-xs tracking-[.2em] uppercase self-start">
              <span className="w-2 h-2 rounded-full bg-[#F0C674] animate-pulse" aria-hidden="true" />
              {t("Lavori in corso")}
            </span>
            <p className="text-sm text-[#D8ECEC]">
              {t("Quando apre lo diciamo qui e nel gruppo.")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
