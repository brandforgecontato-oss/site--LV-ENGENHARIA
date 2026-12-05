import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { diferenciais } from "@/content/servicos";

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-grafite py-24 md:py-40">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
              <Line>Como conduzimos{" "}</Line>
              <Line>cada obra</Line>
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {diferenciais.map((d) => (
            <li key={d.titulo} className="border-t border-white/15 py-9 first:border-t-0 first:pt-0 md:py-12">
              <Reveal className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
                <h3 className="text-[length:var(--text-h3)] font-light">{d.titulo}</h3>
                <p className="leading-relaxed text-concreto">{d.texto}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
