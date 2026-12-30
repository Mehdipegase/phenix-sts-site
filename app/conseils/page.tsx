import type { Metadata } from "next";
import { articles } from "../seo-content";
import { Footer, Header, MobileActions, PageHero } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Conseils chantier : terrassement, VRD, agrégats, engins",
  description:
    "Guides pratiques PHENIX STS sur le terrassement, les réseaux, les chemins d'accès, les agrégats et le choix d'un engin à Marseille et Aubagne.",
};

function categoryLink(category: string): string {
  switch (category) {
    case "Agrégats":
      return "/agregats/";
    case "Location d’engins":
      return "/location-engins/";
    default:
      return "/terrassement/";
  }
}

export default function ConseilsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Conseils chantier"
          title="Comprendre avant de décider."
          text="Des guides concrets sur le terrassement, les réseaux, les matériaux et le choix d'un engin, écrits à partir de nos interventions réelles."
          image="/images/terrassement-chemin-premium.png"
        />

        <section className="section jobs-section">
          <div className="job-grid">
            {articles.map((article, index) => (
              <article key={article.slug}>
                <img src={article.image} alt={article.title} loading="lazy" />
                <div>
                  <small>{article.category}</small>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h2>{article.title}</h2>
                  <p>{article.description}</p>
                  <div className="job-actions">
                    <a href={`/conseils/${article.slug}/`}>Lire le guide →</a>
                    <a href={categoryLink(article.category)}>Voir le service</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
