import { createFileRoute } from "@tanstack/react-router";
import { Header, Hero, Services, Routes, Fleet, Why, Contact, Footer } from "@/components/landing/Sections";

const title = "Transporte de carga en la Costa Caribe | Smart Transportadora";
const description =
  "Transportadora de carga en la Costa Caribe colombiana. Envíos de carga liviana, pesada, seca y refrigerada entre Santa Marta, Barranquilla y Valledupar. Cotiza por WhatsApp: 304 620 4315.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  name: "Smart Transportadora",
  slogan: "Cargamos tu confianza, entregamos soluciones.",
  description,
  telephone: "+573046204315",
  address: { "@type": "PostalAddress", addressCountry: "CO", addressRegion: "Caribe" },
  areaServed: ["Santa Marta", "Barranquilla", "Valledupar"].map((name) => ({ "@type": "City", name })),
  makesOffer: ["Carga liviana", "Carga pesada", "Carga seca", "Carga refrigerada"].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "transporte de carga, transportadora, Santa Marta, Barranquilla, Valledupar, camiones furgón, carga refrigerada" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CO" },
      { property: "og:site_name", content: "Smart Transportadora" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Routes />
        <Fleet />
        <Why />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
