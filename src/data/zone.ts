/**
 * Dove dormire e come prenotare.
 *
 * Zone, non strutture: come per la tavola, qui non si consiglia nessun albergo
 * per nome. Chi sa quale zona fa per lui la struttura la trova.
 *
 * L'imposta di soggiorno greca (climate resilience fee) va ricontrollata ogni
 * anno: gli importi qui sotto sono quelli del 2026, stagione aprile-ottobre.
 */

export type Zona = { nome: string; per: string; testo: string };

export const ZONE: Zona[] = [
  {
    nome: "Argostoli",
    per: "Per la prima volta",
    testo:
      "Il capoluogo, a un quarto d'ora dall'aeroporto. Negozi, taverne e passeggio sul porto fino a tardi, e da qui partono gli autobus per il resto dell'isola. Per il mare ci si sposta di pochi minuti.",
  },
  {
    nome: "Lassi",
    per: "Mare vicino, anche senza auto",
    testo:
      "La zona balneare accanto ad Argostoli: spiagge di sabbia, molti alberghi e appartamenti, aeroporto vicino. È la più turistica, e la più pratica per chi non vuole guidare.",
  },
  {
    nome: "Skala",
    per: "Per le famiglie",
    testo:
      "A sud-est, con una spiaggia lunga dove il fondale scende piano e un paese che si gira a piedi. Dall'aeroporto ci vogliono tra i tre quarti d'ora e un'ora di auto.",
  },
  {
    nome: "Sami e Agia Efimia",
    per: "Per girare l'isola",
    testo:
      "La costa est: la grotta di Melissani, la spiaggia di Antisamos, i traghetti per Itaca da Sami. Agia Efimia è più piccola e raccolta, attorno al suo porticciolo.",
  },
  {
    nome: "Fiskardo",
    per: "Per la tranquillità, spendendo di più",
    testo:
      "La punta nord, con le case veneziane che il terremoto del 1953 ha risparmiato. Bellissima e di solito la più cara; Argostoli è a più di un'ora di curve.",
  },
  {
    nome: "Lixouri e Paliki",
    per: "Per l'isola meno turistica",
    testo:
      "La penisola a ovest, di fronte ad Argostoli. Ritmi più greci che da vacanza, e la spiaggia di Xi con la sua sabbia rossa.",
  },
];

/** Importi 2026, aprile-ottobre: a camera o alloggio, per notte. */
export const IMPOSTA: { tipo: string; importo: string }[] = [
  { tipo: "Hotel 1-2 stelle, camere in affitto", importo: "2 €" },
  { tipo: "Hotel 3 stelle", importo: "5 €" },
  { tipo: "Appartamenti in affitto breve", importo: "8 €" },
  { tipo: "Hotel 4 stelle", importo: "10 €" },
  { tipo: "Hotel 5 stelle, ville, case oltre 80 m²", importo: "15 €" },
];

export const CONSIGLI_PRENOTARE: string[] = [
  "Per luglio e agosto conviene muoversi con mesi di anticipo. A giugno e settembre c'è più scelta, il mare è caldo e si spende meno.",
  "Guardare i minuti, non i chilometri. Argostoli e Fiskardo distano una cinquantina di chilometri, ma la strada è di montagna e ci vuole più di un'ora.",
  "Se è una casa privata, nell'annuncio deve comparire il numero AMA: è la registrazione obbligatoria presso il fisco greco. Se manca, chiederlo prima di pagare. Gli alberghi hanno un numero diverso.",
  "Diffidare dei prezzi troppo belli e di chi chiede un bonifico fuori dal sito dove si è trovato l'annuncio. È così che si perde la caparra.",
  "Farsi scrivere le condizioni di cancellazione, e se aria condizionata e pulizie finali sono comprese.",
  "Per i ristoranti ad agosto basta di solito una telefonata il giorno prima, o passare nel pomeriggio. Con una tavolata, prima è meglio.",
];
