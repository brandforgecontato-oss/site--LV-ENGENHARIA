import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Reveal, { Line } from "@/components/ui/Reveal";
import Cota from "@/components/ui/Cota";
import ObrasIndex from "@/components/obras/ObrasIndex";

export const metadata: Metadata = {
  title: "Obras",
  description:
    "Obras reais executadas pela LV Engenharia em Goiânia: residências, galpões comerciais e industriais, reformas e retrofits, com fotos, vídeos e ficha técnica.",
  alternates: { canonical: "/obras/" },
};

export default function ObrasPage() {
  return (
    <main className="pb-32 pt-36 sm:pt-44">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal as="h1" mode="mask" className="text-display font-light lg:col-span-8">
            <Line>Obras</Line>
          </Reveal>
          <Reveal className="lg:col-span-4">
            <p className="text-lead text-concreto">
              Projetos reais executados pela LV Engenharia em Goiânia, da estrutura ao acabamento. Cada obra reúne imagens, vídeos e ficha técnica.
            </p>
          </Reveal>
        </div>
        <Cota label="Portfólio" className="mt-14 mb-16" />
        <ObrasIndex />
      </Container>
    </main>
  );
}
