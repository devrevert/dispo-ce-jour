"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CATEGORIES,
  CATEGORY_SUBCATEGORIES,
  getCatalogCategoryPath,
  type StoreProduct,
} from "@/lib/catalog";
import { getCategoryImage, getSubcategoryImage } from "@/lib/category-navigation";
import { getQuestionsForCategory, recommendProducts } from "@/lib/guided-finder";
import type { FinderQuestion } from "@/lib/guided-finder";

interface GuidedFinderProps {
  onClose: () => void;
  initialCategorySlug?: string;
  initialSubcategorySlug?: string;
  products: StoreProduct[];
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
  const questions: FinderQuestion[] = categorySlug
    ? getQuestionsForCategory(categorySlug, category ? category.name.toLocaleLowerCase("fr-FR") : "produit")
    : [];
  const currentQuestion = questions[questionIndex];
  const selectedSubcategory = subcategories.find((item) => item.slug === subcategorySlug);

  const familyProducts = categorySlug ? products.filter((product) => product.category === categorySlug) : [];
  const scopedProducts = subcategorySlug && subcategorySlug !== "__all__"
    ? familyProducts.filter((product) => product.subcategory === subcategorySlug)
    : familyProducts;
  const recommendationPool = scopedProducts.length > 0 ? scopedProducts : familyProducts;
  const recommendation = recommendProducts(recommendationPool, questions, answers);
  const recommendations = recommendation.products;
  const hasBudgetConstraint = Boolean(answers.budget) && answers.budget !== "any";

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

  const answerQuestion = (question: FinderQuestion, value: string) => {
    const nextAnswers = { ...answers };
    questions.slice(questionIndex + 1).forEach((laterQuestion) => delete nextAnswers[laterQuestion.id]);
    nextAnswers[question.id] = value;
    setAnswers(nextAnswers);
    if (questionIndex >= questions.length - 1) setShowResults(true);
    else setQuestionIndex((index) => index + 1);
  };

  const goBack = () => {
    if (showResults) {
      setShowResults(false);
      setQuestionIndex(Math.max(0, questions.length - 1));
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
            <p className="finder-intro">{currentQuestion.help}</p>
            <div className="finder-answer-list" role="group" aria-label={currentQuestion.title}>
              {currentQuestion.options.map((option) => (
                <button className="finder-answer" type="button" key={`${currentQuestion.id}-${option.value}`} onClick={() => answerQuestion(currentQuestion, option.value)}>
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
            {hasBudgetConstraint && recommendations.length === 0 && (
              <p className="finder-notice">Aucun produit renseigné ne correspond à ce budget. Revenez à l’étape précédente pour élargir le budget.</p>
            )}
            {recommendation.isRelaxed && recommendations.length > 0 && recommendation.answeredCount > 0 && (
              <p className="finder-notice">Aucun produit ne cumule tous vos critères : voici ceux qui s’en approchent le plus.</p>
            )}
            <p className="finder-result-count" role="status">{recommendations.length} produit{recommendations.length === 1 ? "" : "s"} à découvrir</p>
            {recommendations.length > 0 ? (
              <ul className="finder-results">
                {recommendations.map((product) => {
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
                <p>{hasBudgetConstraint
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
