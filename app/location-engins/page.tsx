import type { Metadata } from "next";
import { machines } from "../data";
import { Footer, Header, MobileActions, PageHero } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Location d'engins avec chauffeur à Marseille",
  description:
    "Mini-pelles, chargeurs et camions disponibles avec chauffeur autour de Marseille et Aubagne : tarifs, gabarit et usage de chaque engin.",
};

export default function LocationEnginsPage() {
  return (
    <>
      <Header />
      <main className="location-page">
        <PageHero
          eyebrow="Catalogue complet"
          title="Un engin, un chauffeur, zéro improvisation."
          text="Mini-pelles, mini-chargeurs et camions choisis selon votre accès et votre chantier. Chaque engin est transporté et opéré par un chauffeur PHENIX STS."
          image="/images/catalogue-mini-pelle-15t.jpg"
        />

        <section className="section rental">
          <div className="section-title">
            <p className="overline">Nos engins</p>
            <h2>Le bon engin pour le bon chantier.</h2>
          </div>
          <div className="catalogue">
            {machines.map((machine, index) => (
              <article className="machine-card" key={machine.slug}>
                <div className="machine-image">
                  <img src={machine.image} alt={machine.title} loading="lazy" />
                </div>
                <div className="machine-info">
                  <span className="machine-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="availability">{machine.ownership}</span>
                  <h3>{machine.title}</h3>
                  <span className="machine-price">{machine.price}</span>
                  <dl>
                    <div>
                      <dt>Transfert</dt>
                      <dd>{machine.transfer}</dd>
                    </div>
                    <div>
                      <dt>Gabarit</dt>
                      <dd>{machine.size}</dd>
                    </div>
                    <div>
                      <dt>Usage</dt>
                      <dd>{machine.use}</dd>
                    </div>
                  </dl>
                  <a href={`/location-engins/${machine.slug}/`}>Fiche détaillée →</a>
                </div>
              </article>
            ))}
          </div>
          <div className="options">
            <span>
              Besoin d&apos;un engin qui ne figure pas ici ? <b>Appelez-nous</b>, nous mobilisons sur
              demande.
            </span>
          </div>
        </section>

        <section className="section">
          <div className="editorial-callout">
            <div>
              <p className="overline">Avant de choisir</p>
              <h2>Comment choisir la bonne mini-pelle ?</h2>
              <p>
                Gabarit, poids et accès : notre guide vous aide à choisir l&apos;engin adapté à votre
                terrain avant de demander un devis.
              </p>
            </div>
            <a className="cta" href="/conseils/choisir-mini-pelle-acces-etroit/">
              Lire le guide
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
