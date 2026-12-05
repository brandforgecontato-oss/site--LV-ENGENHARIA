import Reveal, { Line } from "@/components/ui/Reveal";
import Cota from "@/components/ui/Cota";
import Container from "@/components/ui/Container";
import CurtainMedia from "./CurtainMedia";
import LazyVideo from "./LazyVideo";
import { site } from "@/lib/site";

export default function Manifesto() {
  return (
    <section id="empresa" className="relative bg-gelo py-24 text-grafite md:py-40">
      <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
            <Line>Não entregamos apenas construções.{" "}</Line>
            <Line>Entregamos soluções de engenharia{" "}</Line>
            <Line>com responsabilidade, planejamento{" "}</Line>
            <Line>e atenção aos detalhes.</Line>
          </Reveal>

          <Reveal className="mt-14 grid gap-8 md:ml-[18%] md:max-w-xl">
            <p className="text-[length:var(--text-lead)] leading-relaxed text-aco">{site.descricao}</p>
            <p className="leading-relaxed text-aco">
              A LV Engenharia atua em Goiânia com obras residenciais, comerciais e industriais. Cada projeto passa por escopo,
              orçamento e cronograma definidos antes da execução, com responsabilidade técnica clara em todas as etapas.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-4 lg:pt-24">
          <div className="mx-auto w-[78%] max-w-sm sm:w-[60%] lg:w-full">
            <CurtainMedia className="aspect-[9/14] bg-aco/20" parallax={6}>
              <LazyVideo
                src="/media/home/varanda-a.mp4"
                poster="/media/home/varanda-a-poster.webp"
                w={720}
                h={1280}
                mode="inview"
              />
            </CurtainMedia>
            <Cota label="varanda · acabamento" className="mt-5" />
          </div>
        </div>
      </Container>
    </section>
  );
}
