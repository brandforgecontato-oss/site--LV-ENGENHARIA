import Link from "next/link";
import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import CurtainMedia from "./CurtainMedia";
import LazyVideo from "./LazyVideo";
import { obras } from "@/content/obras";

/** Posição e proporção de cada card: composição editorial, sem grade uniforme. */
const layout = [
  { col: "lg:col-span-7", aspect: "aspect-[4/5]", offset: "" },
  { col: "lg:col-span-4 lg:col-start-9", aspect: "aspect-[3/4]", offset: "lg:mt-40", mobile: "ml-auto w-[82%] lg:w-auto" },
  { col: "lg:col-span-5 lg:col-start-2", aspect: "aspect-[3/4]", offset: "lg:-mt-16", mobile: "w-[88%] lg:w-auto" },
  { col: "lg:col-span-6 lg:col-start-7", aspect: "aspect-[4/3]", offset: "lg:mt-28", mobile: "" },
] as const;

export default function ObrasDestaque() {
  return (
    <section id="obras" className="bg-gelo py-24 text-grafite md:py-40">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal as="h2" mode="mask" className="text-[length:var(--text-h2)] font-light">
            <Line>Obras em destaque</Line>
          </Reveal>
          <Link
            href="/obras/"
            className="inline-flex min-h-11 items-center border-b border-grafite/40 pb-1 font-medium transition-colors hover:border-latao hover:text-aco"
          >
            Ver todas as obras
          </Link>
        </div>

        <div className="mt-16 grid gap-y-16 lg:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          {obras.map((o, i) => {
            const l = layout[i] ?? layout[0];
            return (
              <article key={o.slug} className={`${l.col} ${l.offset} ${"mobile" in l ? l.mobile : ""}`}>
                <Link
                  href={`/obras/${o.slug}/`}
                  data-cursor="obra"
                  data-video-host
                  className="group block focus-visible:outline-offset-8"
                >
                  <CurtainMedia className={`${l.aspect} bg-aco/20`} parallax={5}>
                    <LazyVideo
                      src={o.video.src}
                      poster={o.video.poster}
                      w={o.video.w}
                      h={o.video.h}
                      mode="hover"
                      className="transition-transform duration-[1200ms] ease-[var(--ease-obra)] group-hover:scale-[1.03]"
                    />
                  </CurtainMedia>
                  <div className="mt-5 flex items-start justify-between gap-6">
                    <div>
                      <h3 className="text-[length:var(--text-h3)] font-light">{o.titulo}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-aco">{o.resumo}</p>
                    </div>
                    <p className="rotulo shrink-0 pt-2 text-right !text-aco">
                      {o.categoria}
                      <br />
                      <span className="inline-flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${o.status === "Em andamento" ? "bg-latao" : "bg-aco"}`}
                        />
                        {o.status}
                      </span>
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
