import { useLingua } from "@/i18n";

/**
 * La guida di Cefalonia su Amazon, nelle quattro lingue in vendita su Kindle.
 * Ogni copertina porta allo store del paese di quella lingua.
 */
const EDIZIONI = [
  { lingua: "Italiano", store: "Amazon.it", img: "/foto/guida-it.jpg", url: "https://www.amazon.it/dp/B0H7NVPH3N" },
  { lingua: "English", store: "Amazon.co.uk", img: "/foto/guida-en.jpg", url: "https://www.amazon.co.uk/dp/B0HC5YVD9J" },
  { lingua: "Deutsch", store: "Amazon.de", img: "/foto/guida-de.jpg", url: "https://www.amazon.de/dp/B0H2BV55M4" },
  { lingua: "Français", store: "Amazon.fr", img: "/foto/guida-fr.jpg", url: "https://www.amazon.fr/dp/B0HQPH511S" },
];

export default function GuidaLibro() {
  const { t } = useLingua();
  return (
    <section id="guida" className="max-w-4xl mx-auto px-5 pb-16 scroll-mt-20">
      <div className="rounded-3xl bg-[#0F3440] text-white p-7 sm:p-10">
        <p className="mono text-xs tracking-[.3em] text-[#D9A441] uppercase">{t("La nostra guida")}</p>
        <h2 className="display text-3xl md:text-4xl mt-2">{t("Cefalonia, guida dettagliata e illustrata")}</h2>
        <p className="text-white/80 mt-3 max-w-2xl text-sm sm:text-base">
          {t("Quello che le altre guide non ti dicono: spiagge, paesi, storia, cucina, traghetti e consigli pratici, con tante fotografie e oltre 70 QR code che ti portano sul posto con il navigatore. In ebook Kindle e in versione cartacea, in quattro lingue.")}
        </p>
        <ul className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
          {EDIZIONI.map((e) => (
            <li key={e.lingua}>
              <a href={e.url} target="_blank" rel="noreferrer" className="group block">
                <img src={e.img} alt={t("Copertina della guida di Cefalonia, edizione {lingua}", { lingua: e.lingua })}
                  loading="lazy"
                  className="w-full aspect-[5/8] object-cover rounded-lg shadow-lg ring-1 ring-white/10 group-hover:-translate-y-1 transition-transform" />
                <span className="block mt-3 font-medium group-hover:text-[#D9A441] transition-colors">
                  {e.lingua} <span className="text-white/50 font-normal">↗</span>
                </span>
                <span className="block text-xs text-white/60">{e.store}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
