import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import Servicos from "@/components/home/Servicos";
import ObrasDestaque from "@/components/home/ObrasDestaque";
import Diferenciais from "@/components/home/Diferenciais";
import Metodo from "@/components/home/Metodo";
import Responsaveis from "@/components/home/Responsaveis";
import ParaQuem from "@/components/home/ParaQuem";
import Faq from "@/components/home/Faq";
import CtaFinal from "@/components/home/CtaFinal";
import { site } from "@/lib/site";
import JsonLd, { faqLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: { absolute: "LV Engenharia | Construção e gestão de obras de alto padrão em Goiânia" },
  description: site.descricao,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={[faqLd()]} />
      <Hero />
      <Manifesto />
      <Servicos />
      <ObrasDestaque />
      <Diferenciais />
      <Metodo />
      <Responsaveis />
      <ParaQuem />
      <Faq />
      <CtaFinal />
    </>
  );
}
