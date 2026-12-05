# Site LV Engenharia: design

Data: 2026-12-05 · Fonte: briefing do cliente (colado na conversa), 8 reels do Drive, Instagram @_lvengenharia.

## 1. Intenção

Site institucional, portfólio e qualificador de leads da LV Engenharia (Goiânia–GO). Ele precisa:
1. **Posicionar:** transmitir solidez, confiança, excelência e profissionalismo, com padrão visual de escritório de arquitetura de referência.
2. **Gerar desejo:** mostrar obras reais com imagem grande, detalhe e ficha técnica.
3. **Qualificar e converter:** um formulário estratégico filtra o lead (tipo de obra, local, metragem, prazo, faixa de investimento) e o envia já organizado para o **WhatsApp comercial (62) 99574-5335**.

Jornada: conhecer a empresa → serviços → obras → reconhecer qualidade → confiar → desejar → pedir orçamento.

## 2. Metas, não-metas e antimetas

**Metas**
- Muita animação, mas com propósito: hero 3D, rolagem suave, revelações coreografadas, transições entre páginas.
- Excelente no celular (a maior parte do tráfego vem do Instagram).
- SEO local completo (Goiânia) e legível por IAs.

**Não-metas**
- Não guardar leads em servidor nem banco de dados (decisão do cliente: só WhatsApp).
- Não ter blog, área do cliente nem painel administrativo.
- Não publicar preços.

**Antimetas (é falha mesmo que funcione)**
- Inventar dados: números, depoimentos, localizações de obra, prêmios ou nomes de clientes.
- Apresentar imagem gerada por IA como obra executada.
- Prometer resultado, usar superlativo comparativo ("a melhor de Goiânia") ou omitir o responsável técnico e o CREA (normas de publicidade do CREA).
- Deixar a animação travar o celular ou esconder o conteúdo de quem não roda JavaScript.

## 3. Restrições

- Material real: só os 8 reels verticais 1080×1920 a 60 fps. Os quatro empreendimentos identificados estão na seção 6. Fotos e logo oficiais chegam depois: o site precisa aceitar a troca **só substituindo arquivos** em `public/media` e `public/brand`.
- Os reels têm legenda queimada e pessoas falando para a câmera. Usamos apenas **trechos limpos** (sem texto sobreposto), cortados pelo Opus antes dos agentes.
- Dados pendentes (exibir só quando existirem; campo `null` esconde o bloco): CREA do Eng. Lucas, registro PJ no CREA, e-mail, domínio, local de cada obra.
- Domínio provisório: `https://www.lvengenharia.com.br` (constante única em `src/lib/site.ts`).

## 4. Abordagens consideradas

| Abordagem | Prós | Contras |
|---|---|---|
| **A. Next.js (App Router) com exportação estática + Tailwind + GSAP/ScrollTrigger + Lenis + Three.js (R3F)** ← escolhida | Framework pedido pelo cliente; páginas por obra geradas a partir de um arquivo de dados; HTML estático (rápido, barato, SEO forte); hospeda na Vercel ou em qualquer servidor | Mais dependências que HTML puro |
| B. Astro + GSAP | HTML mais leve | Ecossistema React/3D menos direto; agentes produzem menos rápido |
| C. HTML/CSS/JS puro | Zero build | Repetição entre páginas; manutenção pior com 4+ obras |

Como os leads vão só para o WhatsApp, não há backend: a exportação estática (`output: 'export'`) basta.

## 5. Identidade visual

**Conceito:** *"A obra subindo."* O site é tratado como uma prancha técnica viva. Linhas de cota, carimbo e ficha técnica vêm do desenho de engenharia; o movimento mostra a construção acontecendo.

**Elemento memorável (hero 3D):** uma estrutura em Three.js de pilares e lajes em concreto e aço escuro que **sobe pavimento por pavimento conforme a rolagem**, com linhas de cota em latão medindo a altura. É original, não cópia da Cota Zero, mas tem a mesma ambição. No celular e com `prefers-reduced-motion` vira um vídeo ou poster estático.

**Cores (tokens no `:root` / tema do Tailwind)**
- `grafite` #15181B (fundo principal escuro)
- `aco` #3A4249 (superfícies e linhas)
- `concreto` #A7A49E (texto secundário no escuro)
- `gelo` #ECECE8 (seções claras)
- `branco` #F8F8F6 (texto no escuro)
- `latao` #B8945A (só cotas, foco e detalhes de CTA; nunca em blocos grandes)

O logo é monocromático branco. O site alterna seções escuras (impacto) com seções claras (leitura).

**Tipografia**
- Títulos: **Archivo** variável (largura 112–125, peso 300–600). Títulos grandes e finos, com tracking negativo.
- Anotações técnicas, cotas, carimbo e rótulos de ficha: **IBM Plex Mono** 400/500.
- Corpo: Archivo largura 100, peso 400.
- Escala 1.333, com display fluido via `clamp()`.

**Movimento**
- Lenis em todo o site; GSAP ScrollTrigger para:
  - estrutura 3D que sobe;
  - títulos que se revelam por linha (máscara);
  - cotas que se "desenham" (stroke-dashoffset);
  - imagens com leve parallax e revelação por cortina;
  - números da ficha técnica digitados no estilo Mono.
- Transição entre páginas: cortina grafite com o logo traçando.
- Cursor customizado no desktop (círculo que vira "Ver obra" sobre os cards).
- Vídeo dos cards toca no hover (desktop) ou ao entrar na tela (celular).
- `prefers-reduced-motion` desliga tudo o que não for essencial.

**Logo:** SVG redesenhado a partir do vídeo (dois telhados em linha fina sobrepostos, "LV" manuscrito, "ENGENHARIA", linha de base) em `public/brand/logo.svg`, a ser substituído pelo arquivo oficial.

## 6. Conteúdo e páginas

### Obras (fonte única: `src/content/obras.ts`)
| slug | Título de trabalho | O que os vídeos mostram | Vídeo-fonte |
|---|---|---|---|
| `apartamento-alto-padrao` | Apartamento alto padrão: finalização completa | Marcenaria planejada, ripados, LED embutido em sanca, bancada em pedra, cuba de embutir, painéis, closet | v2 (+ v1: entrega de apartamento novo) |
| `residencia-em-alvenaria` | Residência unifamiliar: obra em andamento | Alvenaria estrutural, gestão de canteiro, leitura de projetos complementares | v3, v4 |
| `galpoes-comerciais` | Galpões comerciais e industriais | Estrutura metálica com tesouras, mezanino com guarda-corpo, fachada com pele de vidro, quadro elétrico | v5, v6 |
| `retrofit-de-fachada` | Retrofit e modernização: antes e depois | Fachada reformada, revestimento, esquadrias, interiores; comparação antes/depois | v7, v8 |

Campos por obra: `slug, titulo, categoria, status ("Concluída" | "Em andamento"), resumo, descricao, servicos[], caracteristicas[], local (null por ora), videoHero, poster, galeria[], antesDepois?`. Nada além do que os vídeos mostram.

### Páginas
1. **`/` Home**
   - Hero 3D: H1 "Construção e gestão de obras de alto padrão em Goiânia" + linha de apoio + CTA primário "Solicitar orçamento" (→ `/orcamento`) e secundário "Ver obras".
   - Manifesto: "Não entregamos apenas construções. Entregamos soluções de engenharia com responsabilidade, planejamento e atenção aos detalhes."
   - Serviços: os 8 do briefing, em lista técnica interativa (hover/abre detalhe), não em grade de cards iguais.
   - Obras em destaque: as 4 com vídeo.
   - Diferenciais: acesso direto à direção e aos responsáveis técnicos; planejamento das etapas; acompanhamento técnico; atenção aos detalhes da estrutura ao acabamento.
   - Método: Planejamento → Execução → Acompanhamento → Entrega. É sequência, então numerar é adequado.
   - Responsáveis técnicos.
   - Para quem é: perfil de cliente, que já qualifica.
   - FAQ (com JSON-LD).
   - CTA final.
2. **`/obras`**: índice filtrável por categoria (Residencial, Comercial/Industrial, Reforma/Retrofit).
3. **`/obras/[slug]`**: hero com vídeo; ficha técnica no estilo carimbo; descrição; serviços executados; galeria com lightbox; antes/depois com controle deslizante (retrofit); próxima obra; CTA.
4. **`/orcamento`**: formulário de qualificação em etapas (detalhe na seção 7).
5. **`/politica-de-privacidade`**: curta, LGPD; deixa claro que os dados vão só ao WhatsApp e nada é armazenado.
6. **404** com a estética de prancha.

### Elementos globais
- Header fixo que some ao rolar para baixo e volta ao rolar para cima; menu em tela cheia no celular.
- Botão flutuante de WhatsApp. Leva para `/orcamento`; um link secundário "Falar direto" abre o WhatsApp sem formulário, porque um cliente quente não pode ser barrado.
- **Rodapé como carimbo de prancha:** empresa; responsáveis técnicos com CREA (Eng. Civil Vitor Rodrigues Pinheiro, CREA-GO 1022460188D-GO; Eng. Civil Lucas da Silva Melo, número oculto até chegar); endereço (Av. Portugal, 808, Sala 207, Galeria CCL, Goiânia–GO, CEP 74150-030); WhatsApp principal e secundário (62) 98510-6970; Instagram @_lvengenharia; "Folha 01/01", data.

## 7. Formulário de qualificação (`/orcamento`)

Etapas, com barra de progresso no estilo de cota:
1. **Tipo de obra:** Residência · Galpão comercial/industrial · Estabelecimento comercial · Reforma · Retrofit/modernização · Gerenciamento de obra · Outro
2. **Local e tamanho:** cidade/bairro (texto) · metragem aproximada (faixas: até 100 m², 100–250, 250–500, 500–1.000, acima de 1.000 m², não sei)
3. **Momento:** previsão de início (Imediato · até 3 meses · 3 a 6 meses · acima de 6 meses · ainda pesquisando) · já possui projeto arquitetônico? (Sim · Em desenvolvimento · Não) · terreno/imóvel já disponível? (Sim · Não)
4. **Investimento previsto:** Até R$ 150 mil · R$ 150–500 mil · R$ 500 mil–1,5 mi · Acima de R$ 1,5 mi · Prefiro conversar
5. **Contato:** nome · WhatsApp · observações (opcional, até 500 caracteres) · aceite da política de privacidade

Envio: monta uma mensagem organizada com `encodeURIComponent` e abre `https://wa.me/5562995745335?text=…`. Validação no cliente, sem dados em URL de terceiros além do próprio wa.me, sem armazenamento. A tela de sucesso mostra um resumo e um botão "Abrir WhatsApp novamente".

**Pontuação interna (não visível):** a mensagem leva uma linha "Prioridade: Alta/Média/Baixa", calculada por prazo + investimento + projeto. Isso ajuda a LV a triar. *Chamada do Opus; o cliente pode vetar.*

## 8. SEO e técnica

- `metadata` por página (title e description em pt-BR prontos), canonical, Open Graph 1200×630 gerado a partir de frame real, `sitemap.ts`, `robots.ts` (rastreadores de IA liberados).
- JSON-LD: `GeneralContractor` (LocalBusiness) com endereço e telefone; `Service` para cada serviço; `FAQPage`; `CreativeWork`/`Project` por obra.
- Um H1 por página; HTML semântico; conteúdo no HTML estático.
- Mídia: MP4 H.264 sem áudio, 720p, cerca de 1,5 Mbps, trechos de 6 a 10 s, `preload="none"` abaixo da dobra; posters e galeria em AVIF e WebP com `width`/`height`.
- Acessibilidade AA, foco visível, alvos ≥ 44 px, menu acessível por teclado.
- Cabeçalhos de segurança (CSP etc.) via `vercel.json` / `_headers`.

## 9. Organização do trabalho

1. **Opus (antes dos agentes):** cortar e comprimir as mídias, criar o logo SVG, preparar o projeto Next base com tokens, fontes, layout e os contratos (`site.ts`, `obras.ts`, tipos).
2. **3 agentes Sonnet em paralelo, em arquivos separados:**
   - **S1, Home e 3D:** hero R3F, seções da home, animações GSAP/Lenis, cursor, transição de página.
   - **S2, Obras:** `/obras`, `/obras/[slug]`, galeria/lightbox, antes/depois, conteúdo de `obras.ts`.
   - **S3, Conversão e base:** `/orcamento` (etapas, validação, WhatsApp), header/menu, rodapé carimbo, botão flutuante, SEO (metadata, sitemap, robots, JSON-LD, OG), privacidade, 404, cabeçalhos de segurança.
3. **Opus:** revisão contra este documento e o briefing; integração; build; teste no navegador (desktop e celular).
4. **Codex (`codex exec`, só leitura):** revisão de segurança e qualidade do código. O Opus aplica as correções e roda o build de novo.

## 10. Deixado para os construtores

Microinterações e timings exatos; textos de apoio seguindo o tom do briefing (sóbrio, técnico, sem superlativos); estrutura interna dos componentes.
