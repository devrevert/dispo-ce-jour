import Link from "next/link";
import { ARTICLES, formatArticleDate } from "@/lib/articles";

export function ArticlesList() {
  return (
    <div className="xpg articles-page">
      <header className="articles-head">
        <p className="articles-kicker">Conseils et guides</p>
        <h1>Les guides DispoceJour</h1>
        <p className="articles-lead">
          Des réponses courtes et concrètes aux questions qu’on se pose avant d’acheter :
          mesurer, choisir, poser, entretenir. Rédigées pour aller droit au but.
        </p>
      </header>
      <ul className="articles-grid">
        {ARTICLES.map((article) => (
          <li className="article-card" key={article.slug}>
            <Link href={`/conseils/${article.slug}`}>
              <span
                className="article-card-visual"
                role="img"
                aria-label={article.imageAlt}
                style={{ backgroundImage: `url("${article.image}")` }}
              />
              <span className="article-card-body">
                <span className="article-card-meta">
                  {article.categoryLabel}
                  <span aria-hidden="true"> · </span>
                  {article.readingMinutes} min de lecture
                </span>
                <strong className="article-card-title">{article.title}</strong>
                <span className="article-card-excerpt">{article.excerpt}</span>
                <span className="article-card-meta article-card-date">{formatArticleDate(article.publishedAt)}</span>
                <span className="article-card-link">Lire le guide <span aria-hidden="true">→</span></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
