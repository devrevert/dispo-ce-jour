export interface FinderOption {
  value: string;
  label: string;
  /** Mots-clés utilisés quand le produit ne porte pas l’attribut attendu. */
  keywords?: string[];
  /** Filtres d’attributs : nom de l’attribut → valeurs acceptées. */
  filters?: Record<string, string[]>;
}

export interface FinderQuestion {
  id: string;
  title: string;
  help: string;
  options: FinderOption[];
}

export interface FinderAnswer {
  questionId: string;
  questionTitle: string;
  option: FinderOption;
}

/** Raccourci de déclaration d’une option de réponse. */
export function option(
  value: string,
  label: string,
  keywords: string[] = [],
  filters?: Record<string, string[]>,
): FinderOption {
  return { value, label, keywords, ...(filters ? { filters } : {}) };
}

/** Raccourci de déclaration d’une question. */
export function question(
  id: string,
  title: string,
  help: string,
  options: FinderOption[],
): FinderQuestion {
  return { id, title, help, options };
}

/** Option commune « je ne sais pas », qui n’exclut aucun produit. */
export function unknownOption(label = "Je ne sais pas encore"): FinderOption {
  return { value: "any", label };
}
