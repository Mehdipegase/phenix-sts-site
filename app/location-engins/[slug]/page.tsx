import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { machines } from "../../data";
import { Footer, Header, MobileActions, PageHero } from "../../SiteChrome";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return machines.map((machine) => ({ slug: machine.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const machine = machines.find((m) => m.slug === slug);
  if (!machine) return {};
  return {
    title: `Location ${machine.title} avec chauffeur`,
    description: `${machine.title} disponible avec chauffeur : ${machine.use}. ${machine.price}.`,
  };
}

export default async function MachineDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const machine = machines.find((m) => m.slug === slug);
  if (!machine) notFound();

  const whatsappMessage = encodeURIComponent(
    `Bonjour, je souhaite un devis pour la location de : ${machine.title}.`
  );

  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow={machine.badge}
          title={machine.title}
          text={machine.use}
          image={machine.image}
        />

        <section className="section machine-detail">
          <div className="machine-detail-main">
            <p>{machine.use}</p>

            <div className="capability-grid">
              <article>
                <span>01</span>
                <h3>Gabarit</h3>
                <p>{machine.size}</p>
              </article>
              <article>
                <span>02</span>
                <h3>Tarif</h3>
                <p>{machine.price}</p>
              </article>
              <article>
                <span>03</span>
                <h3>Transfert</h3>
                <p>{machine.transfer}</p>
              </article>
              <article>
                <span>04</span>
                <h3>Disponibilité</h3>
                <p>{machine.ownership}</p>
              </article>
            </div>

            <div className="machine-booking">
              <small>Tarif indicatif</small>
              <strong>{machine.price}</strong>
              <p>
                Confirmez votre chantier, votre accès et vos disponibilités par WhatsApp : nous
                revenons vers vous avec un devis précis.
              </p>
              <a className="cta" href={`https://wa.me/33610040890?text=${whatsappMessage}`}>
                Demander ce devis sur WhatsApp
              </a>
            </div>

            <div className="machine-links">
              <a href="/location-engins/">← Tout le catalogue</a>
              <a href="/#devis">Demander un devis →</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
