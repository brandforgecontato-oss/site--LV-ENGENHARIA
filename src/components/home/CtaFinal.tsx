import Reveal, { Line } from "@/components/ui/Reveal";
import Cota from "@/components/ui/Cota";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { site, whatsappLink } from "@/lib/site";

export default function CtaFinal() {
  return (
    <section id="contato" className="relative overflow-hidden bg-grafite-2 py-28 md:py-44">
      <Container>
        <Cota label="da planta à entrega" className="mb-16 max-w-md md:mb-24" />
        <Reveal as="h2" mode="mask" className="max-w-5xl text-[length:var(--text-display)] font-light">
          <Line>Sua obra começa{" "}</Line>
          <Line>com um bom plano.</Line>
        </Reveal>
        <Reveal className="mt-10 max-w-xl" delay={0.3}>
          <p className="text-[length:var(--text-lead)] leading-relaxed text-concreto">
            Conte o que você pretende construir ou reformar. Os engenheiros da LV avaliam o seu caso e retornam pelo WhatsApp.
          </p>
        </Reveal>
        <Reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" delay={0.5}>
          <Button href="/orcamento/">Solicitar orçamento</Button>
          <a
            href={whatsappLink(site.whatsapp.comercial)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center border-b border-white/30 pb-1 font-medium transition-colors hover:border-latao hover:text-latao"
          >
            Falar direto no WhatsApp
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
