import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como a LV Engenharia trata os dados informados no formulário de orçamento: inseridos numa mensagem de WhatsApp quando você clica no botão final, sem armazenamento no site.",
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
        <>
          <p>
            Enquanto você preenche, as respostas ficam apenas na memória do seu aparelho. O site não as envia a servidor próprio, não usa banco de dados e não as
            guarda em cookies ou no armazenamento do navegador.
          </p>
          <p>
            Quando você clica no botão final (&ldquo;Abrir mensagem no WhatsApp&rdquo;), as respostas (tipo de obra, local, metragem, prazo, projeto, terreno,
            investimento, nome, WhatsApp e observações) são inseridas num link do WhatsApp (wa.me) e saem do seu aparelho para o WhatsApp/Meta nesse momento.
            Esse link pode ficar registrado no histórico do navegador. A mensagem só chega à LV Engenharia quando você toca em &ldquo;Enviar&rdquo; dentro do
            WhatsApp.
          </p>
          <p>
            Finalidade: responder ao seu pedido de orçamento. Base legal: seu consentimento e os procedimentos preliminares de um possível contrato (LGPD, art.
            7º, I e V).
          </p>
        </>
      ),
    },
    {
      t: "A linha “Prioridade” da mensagem",
      c: (
        <p>
          A mensagem traz uma classificação interna automática (Alta, Média ou Baixa), calculada a partir de prazo, investimento, projeto e terreno. Ela viaja junto
          com as demais respostas no link do WhatsApp (passando, portanto, pelo WhatsApp/Meta) e serve somente para a LV Engenharia organizar a ordem de
          resposta. Não é usada em decisões automatizadas com efeito jurídico, e você a vê na mensagem antes de enviar.
        </p>
      ),
    },
    {
      t: "Depois do envio pelo WhatsApp",
      c: (
        <p>
          Ao receber a mensagem, a LV Engenharia a utiliza apenas para responder ao seu pedido. Mantemos as conversas de WhatsApp somente pelo tempo necessário
          à relação comercial, e você pode pedir a exclusão pelo mesmo WhatsApp. O tratamento feito pelo próprio WhatsApp segue a política de privacidade dessa
          plataforma.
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
          por WhatsApp, entre outros direitos do art. 18. Basta nos contatar pelos canais abaixo.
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
