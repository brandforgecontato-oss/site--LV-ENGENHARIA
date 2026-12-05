import { faq, servicos } from "@/content/servicos";
import { site } from "@/lib/site";

type Json = Record<string, unknown>;

/** Serializa JSON-LD escapando `<` para que o conteúdo nunca feche a tag <script>. */
export function serializeJsonLd(data: unknown): string {
  // texto literal \u003c (barra + u003c): JSON.parse devolve "<", e o HTML nunca vê "</script>".
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function JsonLd({ data }: { data: Json | Json[] }) {
  const items = Array.isArray(data) ? data : [data];
  return (
    <>
      {items.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }} />
      ))}
    </>
  );
}

const orgId = `${site.url}/#organizacao`;

export function organizationLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": orgId,
    name: site.nome,
    url: site.url,
    description: site.descricao,
    logo: `${site.url}/brand/logo.svg`,
    image: `${site.url}/media/og-bg.jpg`,
    telephone: "+55-62-99574-5335",
    ...(site.email ? { email: site.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.endereco.logradouro,
      addressLocality: "Goiânia",
      addressRegion: "GO",
      postalCode: site.endereco.cep,
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: "Goiânia" },
    sameAs: [site.instagram.url],
  };
}

export function servicesLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Serviços da LV Engenharia",
    itemListElement: servicos.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.nome,
        description: s.resumo,
        provider: { "@id": orgId },
        areaServed: { "@type": "City", name: "Goiânia" },
      },
    })),
  };
}

export function faqLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };
}
