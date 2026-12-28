import Link from "next/link";
import { formatArticleDate, type Article } from "@/lib/articles";

interface ArticleDetailProps {
  article: Article;
}

export function ArticleDetail({ article }: ArticleDetailProps) {
  return (
    <article className="article-page">
      <div className="xpg">
        <nav className="xcrumb" aria-label="Fil d’Ariane">
          <Link href="/">Accueil</Link> <span aria-hidden="true">/</span>{" "}
          <Link href="/conseils">Conseils et guides</Link> <span aria-hidden="true">/</span>{" "}
          <span className="xcr">{article.categoryLabel}</span>
        </nav>
        <header className="article-head">
          <p className="article-meta">
            {article.categoryLabel}
            <span aria-hidden="true"> · </span>
            {article.readingMinutes} min de lecture
            <span aria-hidden="true"> · </span>
            {formatArticleDate(article.publishedAt)}
          </p>
          <h1>{article.title}</h1>
          <p className="article-excerpt">{article.excerpt}</p>
        </header>
        <figure className="article-figure">
          <span
            className="article-figure-visual"
            role="img"
            aria-label={article.imageAlt}
            style={{ backgroundImage: `url("${article.image}")` }}
          />
        </figure>
        <div className="article-body">
          {article.sections.map((section, index) => (
            <section className="article-section" key={section.heading ?? `section-${index}`}>
              {section.heading && <h2>{section.heading}</h2>}
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && (
                <ul>
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>
        {article.relatedLinks.length > 0 && (
          <aside className="article-related" aria-label="Liens utiles">
            <h2>Pour aller plus loin</h2>
            <div className="article-related-links">
              {article.relatedLinks.map((link) => (
                <Link className="xbtn" href={link.href} key={link.href}>{link.label}</Link>
              ))}
            </div>
          </aside>
        )}
        <p className="article-back">
          <Link href="/conseils">← Tous les guides</Link>
        </p>
      </div>
    </article>
  );
}
