import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { faq } from "@/content/servicos";

export default function Faq() {
  return (
    <section id="faq" className="bg-grafite py-24 md:py-40">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
            <Line>Perguntas{" "}</Line>
            <Line>frequentes</Line>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {faq.map((f) => (
            <details key={f.pergunta} name="faq" className="group border-t border-white/15 last:border-b">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-light transition-colors hover:text-latao md:text-xl [&::-webkit-details-marker]:hidden">
                <span>{f.pergunta}</span>
                <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-latao">
                  <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                  <span className="absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-2xl pb-8 leading-relaxed text-concreto">{f.resposta}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
