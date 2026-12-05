import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como a LV Engenharia trata os dados informados no formulário de orçamento: usados apenas para montar a mensagem de WhatsApp, sem armazenamento no site.",
  alternates: { canonical: "/politica-de-privacidade/" },
};

const a = "text-branco underline underline-offset-4 transition-colors hover:text-latao";

export default function Privacidade() {
  const wa = whatsappLink(site.whatsapp.comercial);
  const secoes: { t: string; c: React.ReactNode }[] = [
    {
      t: "Quais dados você informa",
      c: (
        <p>
          No formulário de orçamento você informa o tipo de obra, a cidade e o bairro, a metragem aproximada, o prazo de início, a situação do projeto e do
          terreno, a faixa de investimento, seu nome, seu número de WhatsApp e, se quiser, observações.
        </p>
      ),
    },
    {
      t: "Como esses dados são usados",
      c: (
        <p>
          Tudo o que você digita é usado somente no seu aparelho, para montar a mensagem que será enviada pelo WhatsApp. O site não envia essas informações
          a nenhum servidor da LV Engenharia nem de terceiros, e não as armazena em banco de dados, cookies ou armazenamento do navegador.
        </p>
      ),
    },
    {
      t: "Depois do envio pelo WhatsApp",
      c: (
        <p>
          Ao enviar a mensagem, a LV Engenharia a recebe pelo WhatsApp e a utiliza apenas para responder ao seu pedido de orçamento. A partir desse ponto,
          o tratamento feito pelo próprio WhatsApp segue a política de privacidade dessa plataforma.
        </p>
      ),
    },
    {
      t: "Cookies e análise de acesso",
      c: (
        <p>
          Atualmente o site não usa cookies de rastreamento nem ferramentas de análise ou publicidade. Como em qualquer site, a hospedagem pode registrar dados
          técnicos de acesso, como endereço IP, em logs de servidor, para segurança e funcionamento. Se isso mudar, esta página será atualizada.
        </p>
      ),
    },
    {
      t: "Seus direitos (LGPD)",
      c: (
        <p>
          Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir confirmação, acesso, correção ou eliminação dos dados que enviou
          por WhatsApp, entre outros direitos. Basta nos contatar pelos canais abaixo.
        </p>
      ),
    },
    {
      t: "Contato",
      c: (
        <ul className="space-y-1">
          <li>
            WhatsApp:{" "}
            <a className={a} href={wa} target="_blank" rel="noopener noreferrer">
              {site.whatsapp.comercialFormatado}
            </a>
          </li>
          {site.email && (
            <li>
              E-mail:{" "}
              <a className={a} href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          )}
          <li>
            Instagram:{" "}
            <a className={a} href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              @{site.instagram.usuario}
            </a>
          </li>
          <li>
            Endereço: {site.endereco.logradouro}, {site.endereco.cidade}–{site.endereco.uf}, CEP {site.endereco.cep}
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div className="pb-24 pt-32 sm:pt-40">
      <Container>
        <p className="rotulo mb-4">Documento</p>
        <h1 className="text-h1 max-w-4xl">Política de privacidade</h1>
        <p className="rotulo mt-5">Última atualização: dezembro de 2026</p>
        <div className="mt-14 max-w-2xl space-y-12">
          {secoes.map((s, i) => (
            <section key={s.t} aria-labelledby={`sec-${i}`}>
              <h2 id={`sec-${i}`} className="mb-4 flex items-baseline gap-4 text-h3">
                <span className="rotulo !text-latao">{String(i + 1).padStart(2, "0")}</span>
                {s.t}
              </h2>
              <div className="space-y-4 text-[1.02rem] leading-relaxed text-concreto">{s.c}</div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
}
