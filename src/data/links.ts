/**
 * Risorse esterne. Ogni voce è stata verificata: niente link inventati, e
 * dove l'informazione cambia (orari, tratte) il testo lo dichiara.
 */
export type Link = { name: string; url: string; note: string };
/** Agenzia di riferimento: ha un riquadro suo, con logo e telefono, sopra ai link. */
export type Partner = {
  name: string;
  logo: string;
  title: string;
  note: string;
  phone: string;
  url: string;
  urlLabel: string;
};
export type Section = {
  id: string;
  icon: string;
  title: string;
  intro: string;
  partner?: Partner;
  links: Link[];
};

export const SECTIONS: Section[] = [
  {
    id: "arrivare",
    icon: "⛴",
    title: "Arrivare dall'Italia",
    intro:
      "Il traghetto diretto Bari – Sami (circa 14 ore) ora c'è tutto l'anno, con Superfast Ferries. In alternativa si arriva a Patrasso (da Venezia, Ancona o Bari) e da lì a Sami, oppure a Igoumenitsa, che ha più partenze dall'Italia: da lì si prosegue in auto fino ad Astakos (traghetto per Sami) o fino a Vasiliki, sull'isola di Lefkada (traghetto per Fiskardo, da giugno a ottobre). Dal Peloponneso la traversata più breve è Kyllini – Poros, circa 1 ora e 30, tutti i giorni dell'anno; Patrasso – Sami, circa 3 ore, parte anch'essa ogni giorno. Orari e periodi cambiano ogni anno: per quelli aggiornati c'è l'agenzia qui sotto.",
    partner: {
      name: "Ellade Viaggi",
      logo: "/foto/logo-ellade-viaggi.jpg",
      title: "Orari aggiornati e prenotazioni online",
      note: "Agenzia specializzata nei traghetti per la Grecia, compresi quelli per Cefalonia.",
      phone: "0836 801578",
      url: "https://www.elladetraghetti.it",
      urlLabel: "www.elladetraghetti.it",
    },
    links: [
      {
        name: "Aeroporto di Cefalonia (EFL)",
        url: "https://www.efl-airport.gr/en/flight-list",
        note: "Arrivi e partenze in tempo reale. D'estate ci sono voli diretti dall'Italia, d'inverno si passa da Atene.",
      },
    ],
  },
  {
    id: "tartarughe",
    icon: "🐢",
    title: "Le tartarughe di Argostoli",
    intro:
      "Nel porto di Argostoli e nella laguna di Koutavos vivono tartarughe marine Caretta caretta. Vederle è una delle esperienze che segnano una vacanza qui — ma c'è un modo giusto e uno sbagliato di starci vicino.",
    links: [
      {
        name: "Wildlife Sense",
        url: "https://wildlifesense.com/",
        note: "L'organizzazione che le studia e le protegge. Monitora il porto ogni giorno e in dieci anni ha identificato oltre 600 esemplari. Accoglie volontari.",
      },
      {
        name: "Diventare volontario",
        url: "https://wildlifesense.com/en/volunteer/",
        note: "Programmi di volontariato sul campo: monitoraggio delle spiagge, pulizia, protezione dei nidi.",
      },
    ],
  },
  {
    id: "natura",
    icon: "⛰",
    title: "Natura e luoghi",
    intro:
      "Cefalonia è la più grande delle Ionie e la più varia: il monte più alto dell'arcipelago, grotte, spiagge che finiscono su tutte le cartoline.",
    links: [
      {
        name: "Parco Nazionale del Monte Ainos",
        url: "https://www.ainosnp.gr/en/",
        note: "1.628 metri, la vetta più alta delle Ionie. Parco nazionale dal 1962 e area Natura 2000: ci cresce l'abete di Cefalonia, e nei boschi vivono cavallini semi-selvatici.",
      },
      {
        name: "Comune di Argostoli — turismo",
        url: "https://www.argostoli.gov.gr/",
        note: "Informazioni ufficiali del comune capoluogo.",
      },
    ],
  },
  {
    id: "pratico",
    icon: "🛟",
    title: "Numeri e cose pratiche",
    intro:
      "Le informazioni che cerchi di fretta, quando serve. Il numero unico di emergenza in Grecia è il 112, lo stesso di tutta l'Unione europea, e risponde anche in inglese.",
    links: [
      {
        name: "112 — Emergenze",
        url: "tel:112",
        note: "Numero unico europeo, valido in Grecia. Ambulanza, polizia, vigili del fuoco, soccorso in mare.",
      },
      {
        name: "Ambasciata d'Italia ad Atene",
        url: "https://ambatene.esteri.it/it/",
        note: "Assistenza consolare per i cittadini italiani in Grecia. Utile salvarne il contatto prima di partire.",
      },
      {
        name: "Viaggiare Sicuri — Grecia",
        url: "https://www.viaggiaresicuri.it/find-country/country/GRC",
        note: "La scheda ufficiale della Farnesina: documenti, sanità, avvisi.",
      },
    ],
  },
];
