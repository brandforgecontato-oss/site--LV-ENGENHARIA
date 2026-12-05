import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { perfilCliente } from "@/content/servicos";

const offsets = ["", "md:ml-[12%]", "md:ml-[24%]"];

export default function ParaQuem() {
  return (
    <section id="para-quem" className="bg-gelo py-24 text-grafite md:py-40">
      <Container>
        <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
          <Line>Para quem trabalhamos</Line>
        </Reveal>

        <ul className="mt-14 md:mt-24">
          {perfilCliente.map((p, i) => (
            <li key={p} className={`border-t border-grafite/20 py-8 md:py-12 ${offsets[i] ?? ""}`}>
              <Reveal>
                <p className="max-w-3xl text-[length:var(--text-lead)] font-light leading-snug md:text-[1.9rem]">{p}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-aco md:ml-[24%]">
          Seu caso é diferente? Conte no orçamento: cada obra é avaliada individualmente.
        </p>
      </Container>
    </section>
  );
}
