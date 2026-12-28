"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
  getCatalogCategoryPath,
  normalizeCatalogSearch,
  type StoreProduct,
} from "@/lib/catalog";
import { getCategoryImage, getSubcategoryImage } from "@/lib/category-navigation";

interface GuidedFinderProps {
  onClose: () => void;
  initialCategorySlug?: string;
  initialSubcategorySlug?: string;
  products: StoreProduct[];
}

interface AnswerOption {
  label: string;
  value: string;
  terms?: string[];
}

interface GuideQuestion {
  id: string;
  title: string;
  description: string;
  options: AnswerOption[];
}

const LOCATION_OPTIONS: AnswerOption[] = [
  { label: "À l’intérieur", value: "interieur", terms: ["intérieur", "intérieur", "maison", "pièce"] },
  { label: "À l’extérieur", value: "exterieur", terms: ["extérieur", "jardin", "façade", "portail"] },
  { label: "Au sol ou sur le terrain", value: "sol", terms: ["sol", "terrain", "enterré", "chantier"] },
  { label: "En hauteur ou sur un toit", value: "hauteur", terms: ["toit", "toiture", "hauteur", "extérieur"] },
  { label: "À l’intérieur et à l’extérieur", value: "mixte", terms: ["intérieur", "extérieur", "polyvalent"] },
  { label: "Je ne sais pas encore", value: "any" },
];

const PLACE_OPTIONS: Record<string, AnswerOption[]> = {
  eclairage: [
    { label: "Salon ou pièce de vie", value: "salon", terms: ["salon", "pièce", "intérieur"] },
    { label: "Cuisine ou salle de bain", value: "cuisine", terms: ["cuisine", "salle de bain", "humide"] },
    { label: "Jardin, terrasse ou façade", value: "jardin", terms: ["jardin", "terrasse", "façade", "extérieur"] },
    { label: "Atelier ou chantier", value: "atelier", terms: ["atelier", "chantier", "portatif"] },
    { label: "Autre endroit", value: "any" },
  ],
  conduits: [
    { label: "Dans un mur ou une cloison", value: "mur", terms: ["mur", "cloison", "encastré"] },
    { label: "En apparent dans une pièce", value: "piece", terms: ["intérieur", "apparent", "moulure"] },
    { label: "Au sol ou enterré", value: "sol", terms: ["sol", "enterré", "terrain"] },
    { label: "En extérieur ou sur une toiture", value: "toiture", terms: ["extérieur", "toiture", "toit"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  appareillage: [
    { label: "Tableau électrique", value: "tableau", terms: ["tableau", "modulaire", "disjoncteur"] },
    { label: "Prise ou commande murale", value: "mural", terms: ["prise", "interrupteur", "mural"] },
    { label: "Installation extérieure", value: "exterieur", terms: ["extérieur", "étanche", "ip"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  mesure: [
    { label: "Contrôler une installation électrique", value: "electrique", terms: ["électrique", "tension", "courant"] },
    { label: "Mesurer une distance ou un niveau", value: "distance", terms: ["distance", "niveau", "laser"] },
    { label: "Détecter un élément ou un signal", value: "detection", terms: ["détecteur", "détection", "repérer"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  cables: [
    { label: "Dans le logement ou le local", value: "interieur", terms: ["intérieur", "logement", "local"] },
    { label: "Dans le jardin ou en extérieur", value: "exterieur", terms: ["extérieur", "jardin", "étanche"] },
    { label: "Sur un chantier", value: "chantier", terms: ["chantier", "enrouleur", "protection"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "portes-fenetres": [
    { label: "Porte d’entrée", value: "entree", terms: ["entrée", "porte"] },
    { label: "Porte intérieure", value: "interieur", terms: ["intérieur", "porte"] },
    { label: "Fenêtre, baie ou volet", value: "fenetre", terms: ["fenêtre", "baie", "volet"] },
    { label: "Autre accès", value: "any" },
  ],
  serrures: [
    { label: "Porte d’entrée", value: "entree", terms: ["entrée", "porte", "sécurité"] },
    { label: "Porte intérieure", value: "interieur", terms: ["intérieur", "porte"] },
    { label: "Portail ou cadenas", value: "portail", terms: ["portail", "cadenas", "extérieur"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  cylindres: [
    { label: "Remplacer un cylindre existant", value: "remplacement", terms: ["remplacer", "cylindre", "barillet"] },
    { label: "Renforcer la sécurité", value: "securite", terms: ["sécurité", "renforcé", "protection"] },
    { label: "Accéder sans clé classique", value: "connecte", terms: ["connecté", "empreinte", "bluetooth"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "controle-acces": [
    { label: "Maison individuelle", value: "maison", terms: ["maison", "entrée"] },
    { label: "Immeuble ou copropriété", value: "immeuble", terms: ["immeuble", "collectif", "interphone"] },
    { label: "Local professionnel", value: "professionnel", terms: ["professionnel", "entreprise", "accès"] },
    { label: "Portail ou accès extérieur", value: "portail", terms: ["portail", "extérieur"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  portails: [
    { label: "Portail coulissant", value: "coulissant", terms: ["coulissant", "guides"] },
    { label: "Portail battant", value: "battant", terms: ["battant", "charnière"] },
    { label: "Porte de garage ou clôture", value: "garage", terms: ["garage", "clôture"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  coffres: [
    { label: "Protéger des objets de valeur", value: "valeurs", terms: ["coffre-fort", "sécurité", "code"] },
    { label: "Ranger des clés", value: "cles", terms: ["clés", "armoire", "boîte à clés"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "boites-lettres": [
    { label: "Maison individuelle", value: "individuelle", terms: ["individuelle", "maison"] },
    { label: "Immeuble ou copropriété", value: "collective", terms: ["collective", "immeuble"] },
    { label: "Accessoires ou remplacement", value: "accessoires", terms: ["accessoire", "serrure", "porte"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  agencement: [
    { label: "Meuble ou agencement intérieur", value: "meuble", terms: ["meuble", "agencement", "charnière"] },
    { label: "Rangement ou déplacement", value: "rangement", terms: ["rangement", "roulette", "pied"] },
    { label: "Fixer ou assembler", value: "fixer", terms: ["fixation", "visserie", "support"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "visserie-fixations": [
    { label: "Bois ou agencement", value: "bois", terms: ["bois", "agencement", "meuble"] },
    { label: "Métal", value: "metal", terms: ["métal", "acier", "inox"] },
    { label: "Maçonnerie ou béton", value: "maconnerie", terms: ["béton", "maçonnerie", "cheville"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "adhesifs-isolants": [
    { label: "Isoler ou protéger un raccord", value: "isoler", terms: ["isolant", "isoler", "protection"] },
    { label: "Fixer ou maintenir", value: "fixer", terms: ["fixation", "adhésif", "attache"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "piles-batteries": [
    { label: "Appareil du quotidien", value: "quotidien", terms: ["pile", "alcaline", "appareil"] },
    { label: "Outil ou équipement professionnel", value: "pro", terms: ["batterie", "outil", "rechargeable"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "protection-epi": [
    { label: "Protéger les mains", value: "mains", terms: ["gant", "mains", "protection"] },
    { label: "Protéger les yeux ou la tête", value: "tete", terms: ["lunettes", "visière", "casque"] },
    { label: "Protéger le corps ou les pieds", value: "corps", terms: ["vêtement", "chaussure", "protection"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  raccordement: [
    { label: "Raccorder des fils ou câbles", value: "fils", terms: ["fil", "câble", "raccordement"] },
    { label: "Connecter un appareil", value: "appareil", terms: ["connecteur", "connexion", "appareil"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "rubans-attaches": [
    { label: "Regrouper des câbles", value: "cables", terms: ["câble", "attache", "collier"] },
    { label: "Repérer ou marquer", value: "marquage", terms: ["marquage", "repérage", "ruban"] },
    { label: "Je ne sais pas encore", value: "any" },
  ],
  "visserie-consommables": [
    { label: "Bois ou agencement", value: "bois", terms: ["bois", "agencement", "meuble"] },
    { label: "Métal", value: "metal", terms: ["métal", "acier", "inox"] },
    { label: "Maçonnerie ou béton", value: "maconnerie", terms: ["béton", "maçonnerie", "cheville"] },
    { label: "Équipement de protection", value: "epi", terms: ["protection", "epi", "gant"] },
    { label: "Je cherche un consommable", value: "consommable" },
    { label: "Je ne sais pas encore", value: "any" },
  ],
};

const DEFAULT_PLACE_OPTIONS: AnswerOption[] = [
  { label: "Maison ou appartement", value: "maison", terms: ["maison", "logement", "intérieur"] },
  { label: "Garage ou atelier", value: "atelier", terms: ["garage", "atelier", "chantier"] },
  { label: "Jardin ou accès extérieur", value: "jardin", terms: ["jardin", "extérieur", "portail"] },
  { label: "Local professionnel", value: "professionnel", terms: ["professionnel", "chantier", "atelier"] },
  { label: "Je ne sais pas encore", value: "any" },
];

const PRIORITY_OPTIONS: AnswerOption[] = [
  { label: "La simplicité d’installation", value: "installation", terms: ["installation", "simple", "facile"] },
  { label: "La robustesse", value: "robustesse", terms: ["robuste", "sécurité", "renforcé"] },
  { label: "Les fonctionnalités", value: "fonctionnalites", terms: ["connecté", "fonction", "réglable"] },
  { label: "Le prix", value: "prix", terms: ["prix", "économique", "lot"] },
  { label: "Pas de préférence", value: "any" },
];

const BUDGET_OPTIONS: AnswerOption[] = [
  { label: "Tous les prix", value: "all" },
  { label: "Moins de 20 €", value: "under-20" },
  { label: "De 20 à 50 €", value: "20-50" },
  { label: "Plus de 50 €", value: "over-50" },
  { label: "Je ne sais pas encore", value: "all" },
];

function makeQuestions(categorySlug: string): GuideQuestion[] {
  const placeOptions = PLACE_OPTIONS[categorySlug] ?? DEFAULT_PLACE_OPTIONS;
  return [
    {
      id: "location",
      title: "Où sera utilisé votre matériel ?",
      description: "Cela nous aide à repérer les produits adaptés à leur environnement.",
      options: LOCATION_OPTIONS,
    },
    {
      id: "place",
      title: categorySlug === "eclairage" ? "Quelle pièce ou zone voulez-vous équiper ?" : "Quel endroit ou type de pose correspond à votre besoin ?",
      description: "Choisissez la réponse la plus proche. Vous pourrez revenir à cette étape.",
      options: placeOptions,
    },
    {
      id: "priority",
      title: "Qu’est-ce qui compte le plus pour vous ?",
      description: "Nous utiliserons ce critère pour classer les produits proposés.",
      options: PRIORITY_OPTIONS,
    },
    {
      id: "budget",
      title: "Quel budget souhaitez-vous prévoir ?",
      description: "Cette étape est facultative : vous pouvez afficher tous les prix.",
      options: BUDGET_OPTIONS,
    },
  ];
}

function illustrationFor(slug: string | undefined, familySlug?: string) {
  if (!slug) return undefined;
  return familySlug ? getSubcategoryImage(familySlug, slug) : getCategoryImage(slug);
}

function formatPrice(price?: number) {
  return price === undefined
    ? "Prix à confirmer"
    : `${price.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
}

export function GuidedFinder({ onClose, initialCategorySlug, initialSubcategorySlug, products }: GuidedFinderProps) {
  const [groupSlug, setGroupSlug] = useState<string | null>(null);
  const [categorySlug, setCategorySlug] = useState<string | null>(initialCategorySlug ?? null);
  const [subcategorySlug, setSubcategorySlug] = useState<string | null>(initialSubcategorySlug ?? null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    setGroupSlug(null);
    setCategorySlug(initialCategorySlug ?? null);
    setSubcategorySlug(initialSubcategorySlug ?? null);
    setQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
  }, [initialCategorySlug, initialSubcategorySlug]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const groups = CATEGORIES.filter((item) => item.children.length > 0);
  const group = groups.find((item) => item.slug === groupSlug);
  const children = group
    ? group.children.map((slug) => CATEGORIES.find((item) => item.slug === slug)).filter((item) => item !== undefined)
    : [];
  const category = CATEGORIES.find((item) => item.slug === categorySlug);
  const subcategories = categorySlug ? CATEGORY_SUBCATEGORIES[categorySlug] ?? [] : [];
  const questions = useMemo(() => categorySlug ? makeQuestions(categorySlug) : [], [categorySlug]);
  const currentQuestion = questions[questionIndex];
  const selectedSubcategory = subcategories.find((item) => item.slug === subcategorySlug);

  const familyProducts = categorySlug ? products.filter((product) => product.category === categorySlug) : [];
  const scopedProducts = subcategorySlug && subcategorySlug !== "__all__"
    ? familyProducts.filter((product) => product.subcategory === subcategorySlug)
    : familyProducts;
  const recommendationPool = scopedProducts.length > 0 ? scopedProducts : familyProducts;
  const affordableProducts = recommendationPool.filter((product) => {
    const budget = answers.budget ?? "all";
    if (budget === "under-20") return product.price !== undefined && product.price < 20;
    if (budget === "20-50") return product.price !== undefined && product.price >= 20 && product.price <= 50;
    if (budget === "over-50") return product.price !== undefined && product.price > 50;
    return true;
  });
  const recommendations = useMemo(() => {
    const selectedOptions = questions
      .filter((question) => question.id !== "budget")
      .map((question) => question.options.find((option) => option.value === answers[question.id]))
      .filter((option): option is AnswerOption => Boolean(option?.terms?.length));
    const scored = affordableProducts.map((product) => {
      const productText = normalizeCatalogSearch([
        product.name,
        product.description,
        ...(product.features ?? []),
        ...Object.values(product.attributes ?? {}),
      ].filter(Boolean).join(" "));
      const score = selectedOptions.reduce((sum, option) => sum + (option.terms?.some((term) => productText.includes(normalizeCatalogSearch(term))) ? 1 : 0), 0);
      return { product, score };
    });
    const contextualMatches = scored.filter((result) => result.score > 0);
    const ranked = contextualMatches.length > 0 ? contextualMatches : scored;
    return ranked.sort((a, b) => b.score - a.score || (a.product.price ?? Number.MAX_SAFE_INTEGER) - (b.product.price ?? Number.MAX_SAFE_INTEGER));
  }, [answers, affordableProducts, questions]);

  const selectCategory = (slug: string) => {
    setCategorySlug(slug);
    setSubcategorySlug(null);
    setQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  const selectSubcategory = (slug: string) => {
    setSubcategorySlug(slug);
    setQuestionIndex(0);
    setAnswers({});
    setShowResults(false);
  };

  const answerQuestion = (question: GuideQuestion, option: AnswerOption) => {
    const nextAnswers = { ...answers };
    questions.slice(questionIndex + 1).forEach((laterQuestion) => delete nextAnswers[laterQuestion.id]);
    nextAnswers[question.id] = option.value;
    setAnswers(nextAnswers);
    if (questionIndex >= questions.length - 1) setShowResults(true);
    else setQuestionIndex((index) => index + 1);
  };

  const goBack = () => {
    if (showResults) {
      setShowResults(false);
      setQuestionIndex(questions.length - 1);
      return;
    }
    if (questionIndex > 0) {
      setQuestionIndex((index) => index - 1);
      return;
    }
    setAnswers({});
    if (subcategorySlug) setSubcategorySlug(null);
    else setCategorySlug(null);
  };

  const hasCategoryPicker = Boolean(category && subcategories.length > 0 && !subcategorySlug);
  const isQuestionStage = Boolean(category && !hasCategoryPicker && !showResults);

  return (
    <section className="finder-page" aria-labelledby="finder-title">
      <div className="finder-panel">
        <div className="finder-heading">
          <div>
            <p className="finder-kicker">Recherche intelligente</p>
            <h1 id="finder-title">On vous aide à choisir le bon produit</h1>
          </div>
          <button className="finder-close" type="button" aria-label="Quitter la recherche intelligente" onClick={onClose}>×</button>
        </div>

        {!group && !category && (
          <>
            <button className="finder-back finder-back-start" type="button" onClick={onClose}>← Retour</button>
            <p className="finder-intro">Répondez à quelques questions : nous vous orienterons vers les produits qui correspondent à votre besoin.</p>
            <h2 className="finder-step-title">Quel type de matériel recherchez-vous ?</h2>
            <div className="finder-options">
              {groups.map((option) => {
                const image = illustrationFor(option.children[0]);
                return (
                  <button className="finder-option" type="button" key={option.slug} onClick={() => setGroupSlug(option.slug)}>
                    {image && <span className="finder-option-visual" aria-hidden="true"><Image src={image} alt="" fill sizes="(max-width: 640px) 40vw, 180px" /></span>}
                    <span className="finder-option-copy"><strong>{option.name}</strong><span>Commencer →</span></span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {group && !category && (
          <>
            <button className="finder-back" type="button" onClick={() => setGroupSlug(null)}>← Retour aux catégories</button>
            <p className="finder-intro">Dans {group.name.toLocaleLowerCase("fr-FR")}, quel rayon correspond le mieux à votre besoin ?</p>
            <div className="finder-options">
              {children.map((option) => {
                const image = illustrationFor(option.slug);
                return (
                  <button className="finder-option" type="button" key={option.slug} onClick={() => selectCategory(option.slug)}>
                    {image && <span className="finder-option-visual" aria-hidden="true"><Image src={image} alt="" fill sizes="(max-width: 640px) 40vw, 180px" /></span>}
                    <span className="finder-option-copy"><strong>{option.name}</strong><span>Continuer →</span></span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {hasCategoryPicker && category && (
          <>
            <button className="finder-back" type="button" onClick={() => setCategorySlug(null)}>← Retour aux familles</button>
            <p className="finder-intro">Quelques questions vont nous aider à trouver le bon produit dans {category.name.toLocaleLowerCase("fr-FR")}.</p>
            <h2 className="finder-step-title">Quel type de produit cherchez-vous ?</h2>
            <div className="finder-options">
              {subcategories.map((option) => {
                const image = illustrationFor(option.slug, category.slug);
                return (
                  <button className="finder-option" type="button" key={option.slug} onClick={() => selectSubcategory(option.slug)}>
                    {image && <span className="finder-option-visual" aria-hidden="true"><Image src={image} alt="" fill sizes="(max-width: 640px) 40vw, 180px" /></span>}
                    <span className="finder-option-copy"><strong>{option.name}</strong><span>Continuer →</span></span>
                  </button>
                );
              })}
              <button className="finder-option finder-option-all" type="button" onClick={() => selectSubcategory("__all__")}>
                <span className="finder-option-copy"><strong>Toute la famille</strong><span>Je veux comparer →</span></span>
              </button>
            </div>
          </>
        )}

        {isQuestionStage && category && currentQuestion && (
          <>
            <div className="finder-progress" aria-label={`Étape ${questionIndex + 1} sur ${questions.length}`}>
              <span style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
            </div>
            <div className="finder-step-meta">ÉTAPE {questionIndex + 1} SUR {questions.length}</div>
            <p className="finder-context">{category.name}{selectedSubcategory ? ` · ${selectedSubcategory.name}` : ""}</p>
            <button className="finder-back" type="button" onClick={goBack}>← {questionIndex === 0 ? "Modifier le type de produit" : "Étape précédente"}</button>
            <h2 className="finder-step-title">{currentQuestion.title}</h2>
            <p className="finder-intro">{currentQuestion.description}</p>
            <div className="finder-answer-list" role="group" aria-label={currentQuestion.title}>
              {currentQuestion.options.map((option) => (
                <button className="finder-answer" type="button" key={`${currentQuestion.id}-${option.value}-${option.label}`} onClick={() => answerQuestion(currentQuestion, option)}>
                  <span>{option.label}</span><span aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </>
        )}

        {showResults && category && (
          <>
            <div className="finder-progress" aria-label="Questionnaire terminé"><span style={{ width: "100%" }} /></div>
            <div className="finder-step-meta">VOTRE SÉLECTION</div>
            <button className="finder-back" type="button" onClick={goBack}>← Modifier mes réponses</button>
            <h2 className="finder-step-title">{selectedSubcategory ? `Résultats pour ${selectedSubcategory.name.toLocaleLowerCase("fr-FR")}` : "Les produits qui correspondent à votre recherche"}</h2>
            <div className="finder-answer-summary">
              {questions.map((question) => {
                const answer = question.options.find((option) => option.value === answers[question.id]);
                return answer && answer.value !== "any" && answer.value !== "all"
                  ? <span key={question.id}><strong>{question.title}</strong> {answer.label}</span>
                  : null;
              })}
            </div>
            {selectedSubcategory && scopedProducts.length === 0 && familyProducts.length > 0 && (
              <p className="finder-notice">Aucune fiche n’est encore reliée à cette sous-catégorie. Voici les produits disponibles dans la famille pour vous aider à poursuivre.</p>
            )}
            {answers.budget && answers.budget !== "all" && affordableProducts.length === 0 && (
              <p className="finder-notice">Aucun produit renseigné ne correspond à ce budget. Revenez à l’étape précédente pour élargir le budget.</p>
            )}
            <p className="finder-result-count" role="status">{recommendations.length} produit{recommendations.length === 1 ? "" : "s"} à découvrir</p>
            {recommendations.length > 0 ? (
              <ul className="finder-results">
                {recommendations.map(({ product }) => {
                  const image = product.imageUrl ?? illustrationFor(product.category);
                  return (
                    <li key={product.id}>
                      <Link href={`/produit/${product.id}`}>
                        {image && <span className="finder-result-visual" aria-hidden="true" style={{ backgroundImage: `url("${image}")` }} />}
                        <span className="finder-result-details">
                          <span className="finder-result-main"><span>{product.name}</span><strong>{formatPrice(product.price)}</strong></span>
                          {product.reference && <small>Réf. {product.reference}</small>}
                          <small>{product.description}</small>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="finder-empty">
                <p>{answers.budget && answers.budget !== "all"
                  ? "Aucun produit renseigné ne correspond à ce budget."
                  : "Aucun produit n’est renseigné dans cette famille pour le moment."}</p>
                <p>Vous pouvez modifier vos réponses ou parcourir le catalogue.</p>
                <button className="xbtn" type="button" onClick={goBack}>Modifier mes réponses</button>
              </div>
            )}
            <div className="finder-actions">
              <Link className="xbtn alt" href={getCatalogCategoryPath(category.slug)} scroll={false}>Parcourir la famille</Link>
              {category.slug === "cylindres" && <Link className="xbtn" href="/configurateur-cylindre">Configurer un cylindre</Link>}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
