import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import JsonLd, { faqLd, organizationLd, servicesLd } from "@/components/seo/JsonLd";
import { navegacao, site, whatsappLink } from "@/lib/site";

const cell = "bg-grafite p-5 sm:p-6";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="rotulo mb-3 uppercase tracking-[0.12em]">{children}</p>;
}

export default function Footer() {
  const ano = new Date().getFullYear();
  const { endereco } = site;
  const linkCls = "inline-flex min-h-11 items-center text-branco transition-colors hover:text-latao sm:min-h-0";

  return (
    <footer className="border-t border-aco bg-grafite pb-10 pt-20 sm:pt-28">
      <Container>
        <div className="mb-16 flex flex-col gap-8 sm:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <p className="font-expandida max-w-3xl text-h2 font-light">
            Sua obra merece planejamento, responsabilidade técnica e atenção aos detalhes.
          </p>
          <div className="shrink-0">
            <Button href="/orcamento/">Solicitar orçamento →</Button>
          </div>
        </div>

        {/* Carimbo de prancha */}
        <div className="border border-aco bg-aco">
          <div className="grid gap-px md:grid-cols-12">
            <section aria-label="Empresa" className={`${cell} md:col-span-4`}>
              <Label>Empresa</Label>
              <Logo className="mb-4 h-10 w-auto text-branco" />
              <p className="text-[0.95rem] text-concreto">Construção, reforma e gestão de obras em {site.cidade}.</p>
              {site.creaPJ && <p className="rotulo mt-3">Registro PJ: {site.creaPJ}</p>}
            </section>

            <section aria-label="Responsáveis técnicos" className={`${cell} md:col-span-4`}>
              <Label>Responsáveis técnicos</Label>
              <ul className="space-y-4">
                {site.responsaveis.map((r) => (
                  <li key={r.nome}>
                    <p className="text-branco">{r.nome}</p>
                    <p className="rotulo mt-1">
                      {r.titulo}
                      {r.crea ? ` · ${r.crea}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Endereço" className={`${cell} md:col-span-4`}>
              <Label>Endereço</Label>
              <address className="text-[0.95rem] not-italic leading-relaxed text-branco">
                {endereco.logradouro}
                {endereco.bairro ? `, ${endereco.bairro}` : ""}
                <br />
                {endereco.cidade}–{endereco.uf}
                <br />
                <span className="rotulo">CEP {endereco.cep}</span>
              </address>
            </section>

            <section aria-label="Contato" className={`${cell} md:col-span-6`}>
              <Label>Contato</Label>
              <ul className="space-y-1 text-[0.95rem]">
                <li>
                  <a className={linkCls} href={whatsappLink(site.whatsapp.comercial)} target="_blank" rel="noopener noreferrer">
                    WhatsApp comercial · {site.whatsapp.comercialFormatado}
                  </a>
                </li>
                <li>
                  <a className={linkCls} href={whatsappLink(site.whatsapp.secundario)} target="_blank" rel="noopener noreferrer">
                    WhatsApp · {site.whatsapp.secundarioFormatado}
                  </a>
                </li>
                <li>
                  <a className={linkCls} href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                    Instagram · @{site.instagram.usuario}
                  </a>
                </li>
                {site.email && (
                  <li>
                    <a className={linkCls} href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                  </li>
                )}
              </ul>
            </section>

            <div className="grid grid-cols-2 gap-px md:col-span-6">
              <div className={cell}>
                <Label>Folha</Label>
                <p className="font-mono text-branco">01/01</p>
              </div>
              <div className={cell}>
                <Label>Escala</Label>
                <p className="font-mono text-branco">1:1</p>
              </div>
              <div className={cell}>
                <Label>Data</Label>
                <p className="font-mono text-branco">{ano}</p>
              </div>
              <div className={cell}>
                <Label>Desenho</Label>
                <p className="font-mono text-branco">LV Engenharia</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9rem] text-concreto">
            {navegacao.map((n) => (
              <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center transition-colors hover:text-branco">
                {n.label}
              </Link>
            ))}
            <Link href="/politica-de-privacidade/" className="inline-flex min-h-11 items-center transition-colors hover:text-branco">
              Política de privacidade
            </Link>
          </nav>
          <p className="rotulo">
            © {ano} {site.nome}
          </p>
        </div>
      </Container>
      <JsonLd data={[organizationLd(), servicesLd(), faqLd()]} />
    </footer>
  );
}
