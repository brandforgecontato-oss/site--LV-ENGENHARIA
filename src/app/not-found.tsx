import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Cota from "@/components/ui/Cota";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="pb-24 pt-36 sm:pt-44">
      <Container>
        <div className="border border-aco p-6 sm:p-12">
          <div className="mb-10 flex items-center justify-between gap-4">
            <span className="rotulo">Folha 404 · Escala 1:1</span>
            <span className="rotulo">Prancha não localizada</span>
          </div>
          <p aria-hidden="true" className="font-expandida text-display font-light text-aco">
            404
          </p>
          <Cota label="ERRO 404" trigger="mount" className="my-8 max-w-xl" />
          <h1 className="text-h1">Página não encontrada</h1>
          <p className="mt-5 max-w-xl text-lead text-concreto">
            O endereço pode ter mudado ou não existir. Volte ao início ou veja as obras executadas pela LV Engenharia.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/">Ir para o início</Button>
            <Button href="/obras/" variant="ghost">
              Ver obras
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
