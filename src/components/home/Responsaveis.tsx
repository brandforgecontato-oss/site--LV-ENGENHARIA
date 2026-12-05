import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";

export default function Responsaveis() {
  return (
    <section id="responsaveis" className="bg-grafite py-24 md:py-40">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
            <Line>Responsáveis{" "}</Line>
            <Line>técnicos</Line>
          </Reveal>
          <Reveal className="mt-8 max-w-sm" delay={0.3}>
            <p className="leading-relaxed text-concreto">
              Quem assina a obra é quem fala com você. O cliente tem acesso direto aos engenheiros responsáveis, do
              planejamento à entrega.
            </p>
          </Reveal>
        </div>

        <ul className="lg:col-span-7">
          {site.responsaveis.map((r) => (
            <li key={r.nome} className="border-t border-white/15 py-8 last:border-b md:py-10">
              <Reveal className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
                <h3 className="text-[length:var(--text-h3)] font-light">{r.nome}</h3>
                <p className="rotulo">
                  {r.titulo}
                  {r.crea ? <> · {r.crea}</> : null}
                </p>
              </Reveal>
            </li>
          ))}
          {site.creaPJ ? (
            <li className="pt-6">
              <p className="rotulo">Registro da empresa · {site.creaPJ}</p>
            </li>
          ) : null}
        </ul>
      </Container>
    </section>
  );
}
