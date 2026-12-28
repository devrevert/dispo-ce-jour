import { normalizeCatalogSearch, type StoreProduct } from "@/lib/catalog";
import { budgetQuestion, ELECTRICITY_QUESTIONS } from "./questions-electricite";
import { LOCKSMITH_QUESTIONS } from "./questions-serrurerie";
import { VISSERIE_QUESTIONS } from "./questions-visserie";
import type { FinderAnswer, FinderOption, FinderQuestion } from "./types";

export type { FinderAnswer, FinderOption, FinderQuestion } from "./types";

/** Questions propres à chaque famille de produits. */
export const GUIDED_FINDER_QUESTIONS: Record<string, FinderQuestion[]> = {
  ...ELECTRICITY_QUESTIONS,
  ...LOCKSMITH_QUESTIONS,
  ...VISSERIE_QUESTIONS,
};

const BUDGET_QUESTION_ID = "budget";
const NO_PREFERENCE_VALUES = new Set(["any", "all"]);

/** Questions à poser pour une famille : les questions techniques puis le budget. */
export function getQuestionsForCategory(categorySlug: string, categoryLabel: string): FinderQuestion[] {
  const technical = GUIDED_FINDER_QUESTIONS[categorySlug];
  if (!technical || technical.length === 0) return [budgetQuestion(categoryLabel)];
  return [...technical, budgetQuestion(categoryLabel)];
}

export function findAnswerOption(question: FinderQuestion, value: string | undefined): FinderOption | undefined {
  if (!value) return undefined;
  return question.options.find((option) => option.value === value);
}

/** Réponses réellement exploitables (hors « je ne sais pas » et budget). */
export function resolveFilterAnswers(
  questions: FinderQuestion[],
  answers: Record<string, string>,
): FinderAnswer[] {
  return questions
    .filter((question) => question.id !== BUDGET_QUESTION_ID)
    .map((question) => {
      const option = findAnswerOption(question, answers[question.id]);
      if (!option || NO_PREFERENCE_VALUES.has(option.value)) return undefined;
      return { questionId: question.id, questionTitle: question.title, option };
    })
    .filter((answer): answer is FinderAnswer => answer !== undefined);
}

export function filterByBudget(products: StoreProduct[], budget: string | undefined): StoreProduct[] {
  if (!budget || NO_PREFERENCE_VALUES.has(budget)) return products;
  return products.filter((product) => {
    if (product.price === undefined) return false;
    if (budget === "under-20") return product.price < 20;
    if (budget === "20-50") return product.price >= 20 && product.price <= 50;
    if (budget === "over-50") return product.price > 50;
    return true;
  });
}

function normalized(value: string) {
  return normalizeCatalogSearch(value).trim();
}

function productSearchText(product: StoreProduct): string {
  return normalized([
    product.name,
    product.description,
    product.category,
    ...(product.features ?? []),
    ...Object.values(product.attributes ?? {}),
  ].filter(Boolean).join(" "));
}

function matchesAttributeFilters(product: StoreProduct, filters: Record<string, string[]>): boolean {
  return Object.entries(filters).every(([attribute, accepted]) => {
    const actual = product.attributes?.[attribute];
    if (!actual) return false;
    const normalizedActual = normalized(actual);
    return accepted.some((value) => {
      const normalizedValue = normalized(value);
      return normalizedActual === normalizedValue || normalizedActual.includes(normalizedValue);
    });
  });
}

/** Un produit correspond à une réponse par ses attributs, sinon par ses mots-clés. */
export function productMatchesOption(product: StoreProduct, option: FinderOption): boolean {
  const filters = option.filters;
  const hasFilteredAttribute = filters
    ? Object.keys(filters).some((attribute) => product.attributes?.[attribute] !== undefined)
    : false;
  if (filters && hasFilteredAttribute && matchesAttributeFilters(product, filters)) {
    return true;
  }
  const keywords = (option.keywords ?? []).map(normalized).filter(Boolean);
  if (keywords.length === 0) return false;
  const text = productSearchText(product);
  return keywords.some((keyword) => text.includes(keyword));
}

export interface FinderRecommendation {
  products: StoreProduct[];
  /** Vrai quand aucun produit ne cumule tous les critères et qu’on montre les plus proches. */
  isRelaxed: boolean;
  answeredCount: number;
}

/**
 * Classe les produits selon les réponses : d’abord ceux qui respectent tous les
 * critères (comme des filtres combinés), puis, si aucun ne les cumule, les
 * produits qui en respectent le plus.
 */
export function recommendProducts(
  products: StoreProduct[],
  questions: FinderQuestion[],
  answers: Record<string, string>,
): FinderRecommendation {
  const affordable = filterByBudget(products, answers[BUDGET_QUESTION_ID]);
  const filterAnswers = resolveFilterAnswers(questions, answers);

  if (filterAnswers.length === 0) {
    return { products: affordable, isRelaxed: false, answeredCount: 0 };
  }

  const scored = affordable.map((product) => ({
    product,
    score: filterAnswers.reduce(
      (total, answer) => total + (productMatchesOption(product, answer.option) ? 1 : 0),
      0,
    ),
  }));
  const sortByScore = (
    left: { product: StoreProduct; score: number },
    right: { product: StoreProduct; score: number },
  ) =>
    right.score - left.score ||
    (left.product.price ?? Number.MAX_SAFE_INTEGER) - (right.product.price ?? Number.MAX_SAFE_INTEGER);

  const strictMatches = scored.filter((result) => result.score === filterAnswers.length);
  if (strictMatches.length > 0) {
    return {
      products: strictMatches.sort(sortByScore).map((result) => result.product),
      isRelaxed: false,
      answeredCount: filterAnswers.length,
    };
  }

  const partialMatches = scored.filter((result) => result.score > 0);
  return {
    products: (partialMatches.length > 0 ? partialMatches : scored).sort(sortByScore).map((result) => result.product),
    isRelaxed: true,
    answeredCount: filterAnswers.length,
  };
}
