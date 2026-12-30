import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles } from "../../seo-content";
import { Footer, Header, MobileActions, PageHero } from "../../SiteChrome";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
  };
}

export default async function ConseilDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={article.category}
          title={article.title}
          text={article.description}
          image={article.image}
        />

        <section className="section">
          <div className="long-article">
            <div className="article-main">
              <p className="lead">{article.intro}</p>
              {article.sections.map(([heading, body]) => (
                <section key={heading}>
                  <h2>{heading}</h2>
                  <p>{body}</p>
                </section>
              ))}
            </div>
            <aside>
              <h2>À préparer avant le devis</h2>
              <ul>
                {article.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <div className="article-cta">
          <h2>Un projet similaire ?</h2>
          <p>
            Décrivez votre chantier par WhatsApp ou par téléphone : nous revenons vers vous
            rapidement avec un premier avis et un devis.
          </p>
          <a href="/#devis">Demander un devis →</a>
        </div>

        {related.length > 0 && (
          <section className="section">
            <div className="section-title">
              <p className="overline">À lire aussi</p>
              <h2>D&apos;autres guides utiles.</h2>
            </div>
            <div className="advice-grid">
              {related.map((item) => (
                <article key={item.slug}>
                  <span>{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <a className="text-link" href={`/conseils/${item.slug}/`}>
                    Lire le guide →
                  </a>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
