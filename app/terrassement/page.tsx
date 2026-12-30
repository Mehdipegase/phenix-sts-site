import type { Metadata } from "next";
import { Footer, Header, MobileActions, PageHero } from "../SiteChrome";

export const metadata: Metadata = {
  title: "Terrassement & VRD à Marseille, Aubagne",
  description:
    "Terrassement de masse, VRD, tranchées réseaux, chemins d'accès et démolition technique autour de Marseille et Aubagne. Devis rapide par WhatsApp.",
};

const priorities = [
  {
    num: "01",
    title: "Terrassement de masse & plateformes",
    text: "Préparation de terrain, nivellement et création de plateformes avant construction, extension ou aménagement extérieur.",
    note: "Étude de l'accès et de la nature du sol avant chiffrage.",
    image: "/images/terrassement-hero-noir-jaune.png",
    href: "/agregats/",
  },
  {
    num: "02",
    title: "VRD & réseaux enterrés",
    text: "Tranchées, gaines et raccordements eau, électricité ou assainissement avant pose d'un portail, d'une clôture ou d'une dépendance.",
    note: "Coordination possible avec votre électricien ou plombier.",
    image: "/images/terrassement-vrd-premium.png",
    href: "/conseils/tranchee-reseau-portail-electrique/",
  },
  {
    num: "03",
    title: "Chemins & accès carrossables",
    text: "Décaissement, fond de forme, drainage et finition pour un chemin d'accès solide et durable, en tout-venant ou en gravier.",
    note: "Tout-venant recyclé disponible en livraison.",
    image: "/images/terrassement-chemin-premium.png",
    href: "/conseils/refaire-chemin-acces-gravier-marseille/",
  },
  {
    num: "04",
    title: "Démolition & évacuation",
    text: "Démolition technique, curage et évacuation de terre ou de gravats en filières adaptées, avec tri des matériaux.",
    note: "Bennes et camions dimensionnés selon le chantier.",
    image: "/images/agregats-hero-premium.png",
    href: "/agregats/",
  },
];

const steps = [
  {
    n: "01",
    title: "Étude du terrain",
    text: "Échange par téléphone ou WhatsApp, photos de l'accès, nature du sol et contraintes du chantier.",
  },
  {
    n: "02",
    title: "Intervention engins",
    text: "Mini-pelle, mini-chargeur ou camion choisis selon l'accès réel et le volume à traiter.",
  },
  {
    n: "03",
    title: "Finition & remise en état",
    text: "Nivellement, évacuation des déblais et remise en état du terrain avant la suite du chantier.",
  },
];

const gallery = [
  { image: "/images/terrassement-hero-noir-jaune.png", caption: "Terrassement de plateforme" },
  { image: "/images/terrassement-vrd-premium.png", caption: "Tranchée réseau avant pose de portail" },
  { image: "/images/terrassement-chemin-premium.png", caption: "Chemin d'accès refait en tout-venant" },
];

export default function TerrassementPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Terrassement & VRD"
          title="Chaque mètre carré préparé compte."
          text="Terrassement de masse, tranchées réseaux, chemins d'accès et démolition : une équipe et des engins choisis selon l'accès réel de votre chantier, à Marseille, Aubagne et alentours."
          image="/images/terrassement-hero-noir-jaune.png"
        />

        <section className="section">
          <div className="section-title">
            <p className="overline">Nos interventions</p>
            <h2>De l&apos;étude à la remise en état.</h2>
          </div>
          <div className="priority-grid">
            {priorities.map((p) => (
              <article className="priority-card" key={p.num}>
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="priority-content">
                  <div>
                    <span>Service</span>
                    <b>{p.num}</b>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <small>{p.note}</small>
                  <a href={p.href}>En savoir plus →</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-title">
            <p className="overline">Méthode</p>
            <h2>Trois étapes, un seul interlocuteur.</h2>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.n}>
                <span>{s.n}</span>
                <b>{s.title}</b>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="analysis-note">
            <b>Accès difficile ?</b>
            <p>
              Terrain en pente, portail étroit, pas de place pour un camion : nos mini-pelles et
              mini-chargeurs sont choisis selon votre accès réel, mesuré avant intervention.
            </p>
          </div>
        </section>

        <section className="section proof">
          <div className="section-title">
            <p className="overline">Chantiers réalisés</p>
            <h2>Un aperçu de nos interventions.</h2>
          </div>
          <div className="gallery">
            {gallery.map((g) => (
              <figure key={g.image}>
                <img src={g.image} alt={g.caption} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="editorial-callout">
            <div>
              <p className="overline">Avant de commencer</p>
              <h2>Nos conseils terrassement & VRD.</h2>
              <p>
                Choix d&apos;une mini-pelle, préparation d&apos;un chemin d&apos;accès, tranchée pour un
                portail électrique : retrouvez nos guides pratiques avant de lancer votre chantier.
              </p>
            </div>
            <a className="cta" href="/conseils/">
              Voir les conseils
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
