import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getObra, obras } from "@/content/obras";
import type { Categoria } from "@/content/types";
import { site } from "@/lib/site";
import { serializeJsonLd } from "@/components/seo/JsonLd";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Cota from "@/components/ui/Cota";
import Reveal, { Line } from "@/components/ui/Reveal";
import Curtain from "@/components/obras/Curtain";
import VideoPlayer from "@/components/obras/VideoPlayer";
import AntesDepois from "@/components/obras/AntesDepois";
import Galeria from "@/components/obras/Galeria";

export const dynamicParams = false;

export function generateStaticParams() {
  return obras.map((o) => ({ slug: o.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const obra = getObra(slug);
  if (!obra) return {};
  const image = `${site.url}${obra.capa.src}`;
  return {
    title: obra.titulo,
    description: obra.resumo,
    alternates: { canonical: `/obras/${obra.slug}/` },
    openGraph: {
      title: obra.titulo,
      description: obra.resumo,
      type: "article",
      images: [{ url: image, width: obra.capa.w, height: obra.capa.h, alt: obra.capa.alt }],
    },
  };
}

const tipoPorCategoria: Record<Categoria, string> = {
  Residencial: "residencia",
  "Comercial e industrial": "galpao",
  "Reforma e retrofit": "retrofit",
};

function Campo({ rotulo, children, className = "" }: { rotulo: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`border-aco p-5 sm:p-6 ${className}`}>
      <dt className="rotulo">{rotulo}</dt>
      <dd className="mt-3 text-[1rem] leading-relaxed text-gelo">{children}</dd>
    </div>
  );
}

export default async function ObraPage({ params }: Params) {
  const { slug } = await params;
  const obra = getObra(slug);
  if (!obra) notFound();

  const idx = obras.findIndex((o) => o.slug === obra.slug);
  const proxima = obras[(idx + 1) % obras.length];
  const retrato = obra.video.h > obra.video.w;
  const galeria = [obra.capa, ...obra.galeria.filter((m) => m.src !== obra.capa.src)];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: obra.titulo,
    description: obra.resumo,
    image: `${site.url}${obra.capa.src}`,
    url: `${site.url}/obras/${obra.slug}/`,
    creator: { "@type": "Organization", name: site.nome, url: site.url },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />

      {/* Hero */}
      <section className="pb-24 pt-32 sm:pt-40 lg:pb-32">
        <Container>
          <nav aria-label="Trilha" className="rotulo mb-10">
            <Link href="/obras/" className="transition-colors hover:text-latao">
              Obras
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{obra.categoria}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal as="h1" mode="mask" className="text-h1 font-light">
                <Line>{obra.titulo}</Line>
              </Reveal>
              <Reveal className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rotulo border border-aco px-3 py-1.5">{obra.categoria}</span>
                <span
                  className={`rotulo px-3 py-1.5 ${obra.status === "Em andamento" ? "bg-latao text-grafite" : "border border-aco"}`}
                >
                  {obra.status}
                </span>
              </Reveal>
              <Reveal className="mt-10">
                <p className="max-w-xl text-lead text-concreto">{obra.resumo}</p>
              </Reveal>
            </div>
            <div className={`flex gap-3 lg:col-span-5 ${retrato ? "lg:justify-end" : ""}`}>
              <div className="min-w-0 flex-1" style={retrato ? { maxWidth: "26rem" } : undefined}>
                <Curtain>
                  <VideoPlayer
                    video={obra.video}
                    alt={`Vídeo da obra: ${obra.titulo}`}
                    eager
                    className="h-auto w-full bg-grafite-2 object-cover"
                  />
                </Curtain>
              </div>
              <Cota label="Registro em vídeo" orientation="vertical" trigger="mount" className="h-auto! shrink-0 self-stretch" />
            </div>
          </div>
        </Container>
      </section>

      {/* Ficha técnica (carimbo) */}
      <section aria-labelledby="ficha" className="pb-24 lg:pb-32">
        <Container>
          <h2 id="ficha" className="sr-only">
            Ficha técnica
          </h2>
          <dl className="grid border border-aco bg-grafite-2 sm:grid-cols-2 lg:grid-cols-12 [&>div]:border-aco">
            <Campo rotulo="Empreendimento" className="border-b sm:col-span-2 lg:col-span-6 lg:border-r">
              <span className="text-h3 font-light">{obra.titulo}</span>
            </Campo>
            <Campo rotulo="Categoria" className="border-b sm:border-r lg:col-span-3">
              {obra.categoria}
            </Campo>
            <Campo rotulo="Status" className="border-b lg:col-span-3 lg:border-l-0">
              {obra.status}
            </Campo>
            {obra.local !== null && (
              <Campo rotulo="Local" className="border-b sm:col-span-2 lg:col-span-12">
                {obra.local}
              </Campo>
            )}
            <Campo rotulo="Serviços executados" className="border-b sm:col-span-2 lg:col-span-7 lg:border-b-0 lg:border-r">
              <ul className="space-y-1.5">
                {obra.servicos.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Campo>
            <Campo rotulo="Responsáveis técnicos" className="sm:col-span-2 lg:col-span-5">
              <ul className="space-y-3">
                {site.responsaveis.map((r) => (
                  <li key={r.nome}>
                    {r.nome}
                    <span className="block text-[0.9rem] text-concreto">
                      {r.titulo}
                      {r.crea !== null && <span className="rotulo block pt-0.5">{r.crea}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </Campo>
          </dl>
        </Container>
      </section>

      {/* Descrição */}
      <section className="pb-24 lg:pb-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-6 lg:col-start-1">
              <Reveal className="space-y-6">
                {obra.descricao.map((p) => (
                  <p key={p} className="text-lead leading-relaxed text-gelo/90">
                    {p}
                  </p>
                ))}
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="rotulo">Características</h2>
              <ul className="mt-4 border-t border-aco">
                {obra.caracteristicas.map((c) => (
                  <li key={c} className="border-b border-aco py-4 text-[1rem] text-gelo">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Antes / depois */}
      {obra.antesDepois && obra.antesDepois.length > 0 && (
        <section aria-labelledby="antes-depois" className="bg-gelo py-24 text-grafite lg:py-32">
          <Container>
            <div className="mb-12 grid gap-6 lg:grid-cols-12">
              <Reveal as="h2" mode="mask" className="text-h2 font-light lg:col-span-7">
                <Line>Antes e depois</Line>
              </Reveal>
              <p className="text-lead text-aco lg:col-span-4 lg:col-start-9">
                Mova o controle para comparar o estado do imóvel antes da obra e depois da entrega.
              </p>
            </div>
            <span id="antes-depois" className="sr-only">
              Comparação antes e depois
            </span>
            <div className="mx-auto max-w-5xl [&_[role=tab]]:text-grafite [&_[role=tab][aria-selected=false]]:border-aco/50 [&_[role=tab][aria-selected=false]:hover]:text-aco">
              <AntesDepois pares={obra.antesDepois} />
            </div>
          </Container>
        </section>
      )}

      {/* Galeria */}
      <section aria-labelledby="galeria" className="py-24 lg:py-32">
        <Container>
          <div className="mb-12 flex items-end justify-between gap-6">
            <Reveal as="h2" mode="mask" className="text-h2 font-light">
              <Line>Galeria</Line>
            </Reveal>
            <p className="rotulo pb-2">{String(galeria.length).padStart(2, "0")} imagens</p>
          </div>
          <span id="galeria" className="sr-only">
            Galeria de imagens
          </span>
          <Galeria itens={galeria} titulo={obra.titulo} />
        </Container>
      </section>

      {/* Segundo vídeo, faixa ambiente */}
      {obra.video2 && (
        <section aria-label={`Registro em vídeo da obra ${obra.titulo}`} className="relative h-[70svh] min-h-[380px] overflow-hidden bg-grafite-2">
          <VideoPlayer
            video={obra.video2}
            mode="view"
            alt={`Vídeo ambiente da obra: ${obra.titulo}`}
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        </section>
      )}

      {/* Próxima obra */}
      <section aria-label="Próxima obra" className="border-t border-aco py-24 lg:py-32">
        <Container>
          <Link href={`/obras/${proxima.slug}/`} data-cursor="obra" className="group block">
            <p className="rotulo">Próxima obra · {proxima.categoria}</p>
            <p className="font-expandida mt-6 text-display font-light transition-colors duration-500 group-hover:text-latao">
              {proxima.titulo}
            </p>
          </Link>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-grafite-2 py-24 lg:py-32">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal as="h2" mode="mask" className="text-h2 font-light lg:col-span-7">
              <Line>Quer uma obra com esse padrão?</Line>
            </Reveal>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="mb-8 text-concreto">
                Conte o que você pretende construir ou reformar. A equipe técnica retorna pelo WhatsApp.
              </p>
              <Button href={`/orcamento/?tipo=${tipoPorCategoria[obra.categoria]}`}>Solicitar orçamento</Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
