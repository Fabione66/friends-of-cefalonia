/**
 * Un file per lingua: a ogni impronta di una frase italiana corrisponde la sua
 * traduzione. L'italiano non ha file, perché è il testo scritto nel codice.
 * Per controllare cosa manca: `node scripts/i18n.mjs`.
 */
import el from "./el.json";
import en from "./en.json";
import fr from "./fr.json";
import de from "./de.json";
import es from "./es.json";
import sq from "./sq.json";
import ja from "./ja.json";
import zh from "./zh.json";
import pl from "./pl.json";
import ru from "./ru.json";

export const TRADUZIONI: Record<string, Record<string, string>> = { el, en, fr, de, es, sq, ja, zh, pl, ru };
