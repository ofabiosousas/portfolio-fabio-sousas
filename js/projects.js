/**
 * =========================================================================
 * CONFIGURAÇÃO DE CONTATO & CATÁLOGO DE PROJETOS — FÁBIO SOUSAS
 * =========================================================================
 * Contatos reais e projetos curados a partir da pasta "Portfólio de Fábio Sousa".
 */

window.SITE_CONFIG = {
  brandName: "Fábio Sousas",
  whatsappNumber: "5562992172744",
  whatsappDisplay: "+55 (62) 99217-2744",
  whatsappDefaultMessage:
    "Olá Fábio! Vi seu portfólio e gostaria de conversar sobre um projeto.",
  email: "contato@fabiosousas.com",
  instagramHandle: "@ofabiosousas",
  instagramUrl: "https://instagram.com/ofabiosousas",
};

/**
 * Tipos de mídia suportados em `media`:
 *  - { type: "image", src: "./assets/arquivo.jpg", caption: "..." }
 *  - { type: "video", src: "./assets/video.mp4", poster: "./assets/capa.jpg", caption: "..." }
 *  - { type: "embed", src: "https://drive.google.com/file/d/ID/preview", poster: "...", caption: "..." }
 */
window.PORTFOLIO_PROJECTS = [
  /* =====================================================================
     AUDIOVISUAL & REELS (Pasta CINE — Google Drive)
  ===================================================================== */
  {
    id: "cine-natalia-queiroz",
    category: "audiovisual",
    categoryLabel: "Audiovisual & Reels",
    mediaBadge: "Reel 4K",
    year: "2026",
    title: "Reels Cinematográfico — Natália Queiroz",
    client: "CINE · Direção, Captação 4K & Pós-Produção",
    excerpt:
      "Produção audiovisual vertical captada em 4K 10-bit S-Log3 com color grading no DaVinci Resolve e ritmo estratégico para retenção.",
    description:
      "Reel produzido com estética cinematográfica, direção de cena e acabamento de cor no DaVinci Resolve. Assista à prévia de 5 segundos acima e clique para conferir o filme completo em alta qualidade no Google Drive.",
    thumbnail: "./assets/cine-natalia-queiroz.jpg",
    media: [
      {
        type: "teaser",
        src: "./assets/clips/natalia-queiroz-5s.mp4",
        poster: "./assets/cine-natalia-queiroz.jpg",
        driveUrl: "https://drive.google.com/file/d/1L7UwnFfe5uuPkrgrk-bgX3_BAxE4aBRk/view",
        caption: "Prévia 5s · Reel 03 Natália Queiroz",
      },
    ],
    deliverables: [
      "Captação 4K 10-bit S-Log3 e direção em locação",
      "Edição dinâmica com sound design e ritmo de retenção",
      "Color grading autoral no DaVinci Resolve",
    ],
    specs: ["4K 10-Bit S-Log3", "DaVinci Resolve", "Reels 9:16", "Direção de Cena"],
    externalUrl: "https://drive.google.com/file/d/1L7UwnFfe5uuPkrgrk-bgX3_BAxE4aBRk/view",
    externalLabel: "Assistir Completo no Drive",
  },
  {
    id: "cine-entrevista-marcos",
    category: "audiovisual",
    categoryLabel: "Audiovisual & Reels",
    mediaBadge: "Entrevista",
    year: "2026",
    title: "Entrevista Cinematográfica — Marcos",
    client: "CINE · Storytelling & Autoridade",
    excerpt:
      "Entrevista com iluminação controlada, captação limpa de áudio e narrativa pensada para transmitir autoridade e credibilidade.",
    description:
      "Produção de entrevista institucional com linguagem de cinema, enquadramento equilibrado, tratamento de áudio dedicado e colorização fiel à identidade visual do projeto. Veja a prévia de 5s e abra o vídeo completo no Drive.",
    thumbnail: "./assets/cine-entrevista-marcos.jpg",
    media: [
      {
        type: "teaser",
        src: "./assets/clips/entrevista-marcos-5s.mp4",
        poster: "./assets/cine-entrevista-marcos.jpg",
        driveUrl: "https://drive.google.com/file/d/1ndTqPi-OnG6GgYoQE67mILfVLxI5cysx/view",
        caption: "Prévia 5s · Entrevista Marcos",
      },
    ],
    deliverables: [
      "Direção de entrevista e desenho de luz",
      "Captação de áudio limpo e edição narrativa",
      "Color grading no DaVinci Resolve",
    ],
    specs: ["4K 10-Bit S-Log3", "Entrevista", "DaVinci Resolve", "Áudio Profissional"],
    externalUrl: "https://drive.google.com/file/d/1ndTqPi-OnG6GgYoQE67mILfVLxI5cysx/view",
    externalLabel: "Assistir Completo no Drive",
  },
  {
    id: "cine-colecao-reels",
    category: "audiovisual",
    categoryLabel: "Audiovisual & Reels",
    mediaBadge: "3 Reels",
    year: "2026",
    title: "Coleção CINE — Reels, Casal & Depoimento",
    client: "CINE · Marcos + Ericka · Depoimento · Reel 07",
    excerpt:
      "Seleção com 3 produções reais da pasta CINE: Reels Marcos + Ericka, Depoimento de Paciente e Reel 07 — prévias de 5s com link para o Drive.",
    description:
      "Curadoria de produções audiovisuais que mostram versatilidade entre storytelling emocional, prova social em vídeo (depoimento real) e edição comercial de alto impacto. Use as miniaturas abaixo para ver a prévia de 5s de cada vídeo e assistir completo no Drive.",
    thumbnail: "./assets/cine-reel-07.jpg",
    media: [
      {
        type: "teaser",
        src: "./assets/clips/reel-07-5s.mp4",
        poster: "./assets/cine-reel-07.jpg",
        driveUrl: "https://drive.google.com/file/d/1DQ08rdIk12xF6xr_jTCHQ4vn0nr1W53i/view",
        caption: "01 · Reel Cinematográfico 07",
      },
      {
        type: "teaser",
        src: "./assets/clips/marcos-ericka-5s.mp4",
        poster: "./assets/cine-marcos-ericka.jpg",
        driveUrl: "https://drive.google.com/file/d/1jsJdJYEW_BVbKNqplgEJVzqQkvHq0GB4/view",
        caption: "02 · Reels Marcos + Ericka",
      },
      {
        type: "teaser",
        src: "./assets/clips/depoimento-paciente-5s.mp4",
        poster: "./assets/cine-depoimento-paciente.jpg",
        driveUrl: "https://drive.google.com/file/d/1RfJ3BhC3Rx88-YlC9dpphCfdE6_DVUKM/view",
        caption: "03 · Reels Depoimento — Paciente",
      },
    ],
    deliverables: [
      "3 prévias rápidas de 5s com acesso direto aos vídeos completos",
      "Narrativa adaptada para prova social e posicionamento",
      "Finalização 4K pronta para Instagram e anúncios",
    ],
    specs: ["Reels 4K", "Depoimentos", "Storytelling", "DaVinci Resolve"],
    externalUrl: "https://drive.google.com/drive/folders/1XYkjOnjhlKbXHqUO5nxpkIJ1piOzcKrF",
    externalLabel: "Abrir Pasta CINE no Drive",
  },

  /* =====================================================================
     FOTOGRAFIA (Trabalhos reais — Google Drive + Ensaios)
  ===================================================================== */
  {
    id: "alexandre-magnani",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Palco & Show",
    year: "2026",
    title: "Alexandre Magnani — Congresso JUBEG Move",
    client: "Cobertura de Show & Palco",
    excerpt:
      "Cobertura fotográfica ao vivo com luz cênica quente, expressão autêntica no palco e detalhes musicais em baixa luz.",
    description:
      "Registro completo da apresentação de Alexandre Magnani no Congresso JUBEG Move. Fotografias com alta nitidez em baixa iluminação, valorizando emoção de palco, instrumentos e atmosfera do evento.",
    thumbnail: "./assets/drive-magnani_2.jpg",
    media: [
      {
        type: "image",
        src: "./assets/drive-magnani_2.jpg",
        caption: "Alexandre Magnani ao vivo · Luz cênica e expressão",
      },
      {
        type: "image",
        src: "./assets/drive-magnani_1.jpg",
        caption: "Detalhes de palco · Teclado Nord em baixa luz",
      },
    ],
    deliverables: [
      "Cobertura fotográfica completa do show ao vivo",
      "Tratamento editorial respeitando a iluminação cênica",
      "Galeria organizada em alta resolução no Drive",
    ],
    specs: ["Fotografia de Palco", "Baixa Luz", "Congresso JUBEG", "Color Grading"],
    externalUrl: "https://drive.google.com/drive/folders/1HglepYmsw1BJWrbas8m10sTXKNh8DcR-",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "barbearia-af",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Comercial",
    year: "2026",
    title: "Barbearia AF — Experiência & Making Of",
    client: "Barbearia AF · Posicionamento & Lifestyle",
    excerpt:
      "Fotografia comercial e making of destacando precisão no atendimento, atmosfera masculina e identidade visual da marca.",
    description:
      "Cobertura fotográfica realizada na Barbearia AF unindo retratos dramáticos de making of, close-ups técnicos do corte e registros espontâneos da experiência do cliente para fortalecer redes sociais e campanhas.",
    thumbnail: "./assets/foto-making-of-noivo.jpg",
    media: [
      {
        type: "image",
        src: "./assets/foto-making-of-noivo.jpg",
        caption: "Making of · Atmosfera cinematográfica",
      },
      {
        type: "image",
        src: "./assets/drive-barbearia_1.jpg",
        caption: "Detalhe de precisão · Close-up de corte",
      },
      {
        type: "image",
        src: "./assets/drive-barbearia_2.jpg",
        caption: "Ambiente e experiência · Barbearia AF",
      },
    ],
    deliverables: [
      "Banco de imagens comercial para Instagram e anúncios",
      "Retratos cinematográficos de making of",
      "Tratamento de cor com contraste sóbrio e consistente",
    ],
    specs: ["Fotografia Comercial", "Making Of", "Lifestyle", "Sony Alpha"],
    externalUrl: "https://drive.google.com/drive/folders/1UJHBiePqt0OkrArXXGGqOqVyHZRre1p7",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "louvorzao-pib-atlantico",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Eventos",
    year: "2026",
    title: "Louvorzão — PIB Anápolis & Atlântico",
    client: "Cobertura Fotográfica de Grandes Eventos",
    excerpt:
      "Registros em preto e branco e cor que capturam devoção, música ao vivo e a energia da plateia em dois grandes encontros.",
    description:
      "Cobertura documental dos encontros Louvorzão PIB Anápolis e Louvorzão Atlântico. Composição minimalista em P&B de alto contraste aliada a frames coloridos com profundidade de campo reduzida.",
    thumbnail: "./assets/drive-pib_1.jpg",
    media: [
      {
        type: "image",
        src: "./assets/drive-pib_1.jpg",
        caption: "Louvorzão PIB Anápolis · Retrato P&B editorial",
      },
      {
        type: "image",
        src: "./assets/drive-pib_2.jpg",
        caption: "Louvorzão PIB Anápolis · Detalhes musicais",
      },
      {
        type: "image",
        src: "./assets/drive-atlantico_2.jpg",
        caption: "Louvorzão Atlântico · Atmosfera e identidade",
      },
      {
        type: "image",
        src: "./assets/drive-atlantico_1.jpg",
        caption: "Louvorzão Atlântico · Retratos da plateia",
      },
    ],
    deliverables: [
      "Cobertura completa de palco, banda e público",
      "Seleção autoral em P&B e cores cinematográficas",
      "Entrega ágil para cobertura pós-evento nas redes",
    ],
    specs: ["Eventos", "Preto & Branco", "Baixa Luz", "Documental"],
    externalUrl: "https://drive.google.com/drive/folders/1rkUZamYLlE3BiruW-STeww-bIqkInugw",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "evangelismo-mvn",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Documental",
    year: "2026",
    title: "Evangelismo MVN — Fotografia Documental",
    client: "Ação Urbana & Storytelling Visual",
    excerpt:
      "Fotojornalismo sensível de rua registrando encontros reais, mensagens e conexões humanas em P&B e cor.",
    description:
      "Cobertura documental externa acompanhando a ação Evangelismo MVN. Olhar atento ao detalhe humano e enquadramentos limpos que transformam momentos espontâneos em narrativa visual marcante.",
    thumbnail: "./assets/drive-evangelismo_1.jpg",
    media: [
      {
        type: "image",
        src: "./assets/drive-evangelismo_1.jpg",
        caption: "Evangelismo MVN · Retrato documental P&B",
      },
      {
        type: "image",
        src: "./assets/drive-evangelismo_2.jpg",
        caption: "Evangelismo MVN · Ação nas ruas",
      },
    ],
    deliverables: [
      "Cobertura documental externa em luz natural",
      "Curadoria narrativa com edição P&B e cor",
      "Galeria pronta para comunicação institucional",
    ],
    specs: ["Fotojornalismo", "Documental", "Luz Natural", "P&B Editorial"],
    externalUrl: "https://drive.google.com/drive/folders/166jUcUAGjnXsU45TAOQIU_PUpdI2QjX-",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "louvorzao-ibje",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Música",
    year: "2026",
    title: "Louvorzão IBJE — Palco & Público",
    client: "Cobertura Musical & Institucional",
    excerpt:
      "Registros vibrantes da banda, guitarristas e participação espontânea da igreja durante o Louvorzão IBJE.",
    description:
      "Cobertura fotográfica completa focada na dinâmica musical e na conexão com o público, entregando imagens nítidas e consistentes para acervo e divulgação institucional.",
    thumbnail: "./assets/drive-ibje_1.jpg",
    media: [
      {
        type: "image",
        src: "./assets/drive-ibje_1.jpg",
        caption: "Louvorzão IBJE · Detalhe de palco",
      },
      {
        type: "image",
        src: "./assets/drive-ibje_2.jpg",
        caption: "Louvorzão IBJE · Emoção do público",
      },
    ],
    deliverables: [
      "Cobertura de músicos, palco e audiência",
      "Tratamento uniforme de cor e contraste",
      "Galeria completa para redes sociais",
    ],
    specs: ["Fotografia de Eventos", "Música ao Vivo", "Retratos", "Entrega Rápida"],
    externalUrl: "https://drive.google.com/drive/folders/1ZgeF9DE1HLbqspmeL4M5O_N-5rOvu7lW",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "editorial-moda-sara",
    category: "fotografia",
    categoryLabel: "Fotografia",
    mediaBadge: "Moda",
    year: "2026",
    title: "Editorial de Moda — Sara",
    client: "Ensaio de Moda & Posicionamento",
    excerpt:
      "Ensaio editorial de moda com direção de pose, luz quente de recorte e composição sofisticada pensada para campanhas e vitrine de marca.",
    description:
      "Produção fotográfica voltada para moda e posicionamento editorial com a modelo Sara. O ensaio combina direção expressiva de pose, controle fino de luz e tratamento de cor que valoriza alfaiataria, texturas e naturalidade de pele.",
    thumbnail: "./assets/foto-editorial-moda.jpg",
    media: [
      {
        type: "image",
        src: "./assets/foto-editorial-moda.jpg",
        caption: "Editorial de Moda — Sara · Look 01",
      },
      {
        type: "image",
        src: "./assets/sara-moda-1.jpg",
        caption: "Editorial de Moda — Sara · Direção de pose",
      },
      {
        type: "image",
        src: "./assets/sara-moda-2.jpg",
        caption: "Editorial de Moda — Sara · Luz e textura",
      },
      {
        type: "image",
        src: "./assets/sara-moda-3.jpg",
        caption: "Editorial de Moda — Sara · Composição editorial",
      },
      {
        type: "image",
        src: "./assets/sara-moda-4.jpg",
        caption: "Editorial de Moda — Sara · Retrato de moda",
      },
    ],
    deliverables: [
      "Ensaio completo de moda com direção criativa e pose",
      "Tratamento editorial de cor e pele em alta resolução",
      "Galeria completa organizada no Google Drive",
    ],
    specs: ["Fotografia de Moda", "Editorial", "Luz de Recorte", "Alta Resolução"],
    externalUrl: "https://drive.google.com/drive/folders/1jaWaZ3O9n0mHUWqeWTV7nRbZE6qIsNaJ",
    externalLabel: "Ver Ensaio Completo no Drive",
  },

  /* =====================================================================
     SISTEMAS WEB & IA (Portais, Dashboards e Apps reais criados por Fábio)
  ===================================================================== */
  {
    id: "portal-dra-fernanda",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "Portal & CRM",
    year: "2026",
    title: "Portal Estratégico & Onboarding — Dra. Fernanda",
    client: "Biomedicina Estética · Perfiloplastia",
    excerpt:
      "Portal completo de onboarding e gestão com calendário editorial, playbook, CRM de leads, diagnóstico em 6 etapas e guia em PDF.",
    description:
      "Sistema web exclusivo desenvolvido com estética editorial clean para centralizar toda a operação estratégica da Dra. Fernanda: fluxo de trabalho, calendário interativo, playbook de conteúdo, contrato & financeiro, CRM de leads e diagnóstico de alinhamento em 6 passos.",
    thumbnail: "./assets/web-portal-fernanda.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-portal-fernanda.jpg",
        caption: "Portal Estratégico · Onboarding, Calendário & CRM de Leads",
      },
    ],
    deliverables: [
      "Portal web interativo com 5 módulos (Fluxo, Calendário, Playbook, Financeiro e CRM)",
      "Diagnóstico guiado de alinhamento em 6 etapas",
      "Exportação e guia prático integrado em PDF",
    ],
    specs: ["Portal Web", "CRM Integrado", "Design Editorial", "GitHub Pages"],
    externalUrl: "https://ofabiosousas.github.io/portal-dra-fernanda/",
    externalLabel: "Abrir Portal Online",
  },
  {
    id: "relatorio-store-goias",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "Dashboard",
    year: "2026",
    title: "Dashboard de Entregas — Store Goiás",
    client: "Store Goiás × Gênese Digital",
    excerpt:
      "Relatório executivo interativo com indicadores de entregas (KPIs animados), moodboard visual, vitrine 3D e exportação em PDF.",
    description:
      "Painel web de prestação de contas e resultados criado para a Store Goiás. Consolida o ciclo de implantação em 18 dias, contadores de entregas (Stories, Vídeo Feed, visitas presenciais e fotos de produtos), moodboard e próximos passos com geração de PDF.",
    thumbnail: "./assets/web-relatorio-goias.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-relatorio-goias.jpg",
        caption: "Relatório Executivo Interativo · Store Goiás",
      },
    ],
    deliverables: [
      "Dashboard executivo com KPIs e resumo de entregas",
      "Seções de Moodboard, Fechamento e Próximos Passos",
      "Botão nativo de exportação para PDF",
    ],
    specs: ["Dashboard Web", "KPIs Animados", "Exportação PDF", "UI Responsiva"],
    externalUrl: "https://ofabiosousas.github.io/relatorio-store-goias/",
    externalLabel: "Abrir Dashboard Online",
  },
  {
    id: "central-aprovacao-conteudo",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "SaaS Agência",
    year: "2026",
    title: "Central de Aprovação de Conteúdo",
    client: "Gênese Digital · Sistema Web Interno",
    excerpt:
      "Aplicação web estilo SaaS com modo Agência e modo Cliente para montar grades de conteúdo, roteiros e gerar links de aprovação.",
    description:
      "Ferramenta web desenvolvida para eliminar aprovações desorganizadas no WhatsApp. Permite criar grades semanais/mensais com data, formato, tema e roteiro, salvar automaticamente e gerar um link direto na visão do cliente para aprovação rápida.",
    thumbnail: "./assets/web-central-aprovacao.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-central-aprovacao.jpg",
        caption: "Central de Aprovação · Modo Agência & Visão do Cliente",
      },
    ],
    deliverables: [
      "Construtor modular de grades de conteúdo e roteiros",
      "Alternância instantânea entre Modo Agência e Modo Cliente",
      "Geração e cópia rápida de link compartilhável",
    ],
    specs: ["Sistema Web SaaS", "Dark UI", "Fluxo de Aprovação", "Produtividade & IA"],
    externalUrl: "",
    externalLabel: "",
  },
  {
    id: "diagnostico-marketing-vendas",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "App Diagnóstico",
    year: "2026",
    title: "Diagnóstico 360° de Marketing & Vendas",
    client: "Gênese Digital · Captação Inteligente",
    excerpt:
      "Aplicação interativa de diagnóstico em 2 minutos que avalia 4 pilares do Instagram, aponta gargalos prioritários e gera plano de ação.",
    description:
      "Funil interativo de qualificação desenvolvido para converter visitantes em leads qualificados. Em 2 minutos o empresário responde ao diagnóstico, recebe a leitura dos 4 pilares comerciais, identifica os 2 maiores gargalos e recebe 3 ações imediatas.",
    thumbnail: "./assets/web-diagnostico-mkt.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-diagnostico-mkt.jpg",
        caption: "Diagnóstico 360° · Avaliação interativa em 4 pilares",
      },
    ],
    deliverables: [
      "Questionário interativo focado em retenção e conversão",
      "Cálculo automático de gargalos e recomendações práticas",
      "Integração direta para agendamento no WhatsApp",
    ],
    specs: ["App Interativo", "Funil de Leads", "Estratégia Digital", "Alta Conversão"],
    externalUrl: "https://ofabiosousas.github.io/diagnostico-marketing/",
    externalLabel: "Testar Diagnóstico Online",
  },
  {
    id: "galeria-download-fotos",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "Sistema Estúdio",
    year: "2026",
    title: "Galeria & Entrega de Fotos — Estúdio",
    client: "Gênese Digital · Plataforma para Clientes",
    excerpt:
      "Sistema web próprio de entrega de ensaios fotográficos com proteção por senha, importação em lote de links e download organizado.",
    description:
      "Plataforma criada para elevar a experiência de entrega fotográfica. No modo estúdio, permite configurar nome do cliente, mensagem de boas-vindas, senha opcional e colar links em lote; no modo cliente, exibe uma galeria limpa pronta para visualização e download.",
    thumbnail: "./assets/web-galeria-fotos.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-galeria-fotos.jpg",
        caption: "Plataforma de Entrega Fotográfica · Estúdio & Cliente",
      },
    ],
    deliverables: [
      "Painel de criação de galerias com senha opcional",
      "Importação de múltiplos links de fotos de uma vez",
      "Visualização elegante focada na experiência do cliente",
    ],
    specs: ["Web App Fotografia", "Link Compartilhável", "Proteção por Senha", "UI Editorial"],
    externalUrl: "https://ofabiosousas.github.io/galeria-download-fotos/",
    externalLabel: "Abrir Sistema Online",
  },
  {
    id: "proposta-instituto-natalia-queiroz",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "Proposta Web",
    year: "2026",
    title: "Proposta Interativa — Instituto Natália Queiroz",
    client: "Posicionamento 2027 · Setor Sul, Goiânia",
    excerpt:
      "Proposta comercial web de alto padrão com arquitetura de parceria, diagnóstico, operação, investimento e botão de aprovação direta.",
    description:
      "Experiência digital construída sob medida para apresentar a arquitetura estratégica 2027 da Dra. Natália Queiroz e do Instituto Natália Queiroz. Substitui PDFs estáticos por uma apresentação interativa com exportação em PDF e aprovação imediata.",
    thumbnail: "./assets/web-proposta-natalia.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-proposta-natalia.jpg",
        caption: "Proposta Comercial Interativa · Instituto Natália Queiroz",
      },
    ],
    deliverables: [
      "Apresentação web interativa com navegação por seções",
      "Design editorial de alto padrão (Biomecânica & Estética)",
      "Botão de aprovação de parceria e salvamento em PDF",
    ],
    specs: ["Proposta Interativa", "Design de Luxo", "Exportação PDF", "GitHub Pages"],
    externalUrl: "https://ofabiosousas.github.io/proposta-instituto-natalia-queiroz/",
    externalLabel: "Ver Proposta Online",
  },
  {
    id: "jornada-jose-e-jo",
    category: "web-ia",
    categoryLabel: "Sistemas Web & IA",
    mediaBadge: "Web App",
    year: "2026",
    title: "Jornada de Estudo Bíblico: José & Jó",
    client: "Aplicação Web Interativa · 20 Dias",
    excerpt:
      "Caderno digital de estudo bíblico em 20 dias com trilhas independentes (Homem e Mulher Cristã), temas claro/escuro, checklist diário e caderno de reflexão.",
    description:
      "Aplicação web editorial desenvolvida com experiência de leitura imersiva e salvamento local de progresso. Conta com trilhas personalizadas (Homem Cristão em dourado e Mulher Cristã em rosé), alternância entre modo escuro e claro, comentários aplicados e caderno de anotações pessoais.",
    thumbnail: "./assets/web-jornada-jose-jo.jpg",
    media: [
      {
        type: "image",
        src: "./assets/web-jornada-jose-jo.jpg",
        caption: "Jornada José & Jó · Caderno Digital com Trilhas e Temas",
      },
    ],
    deliverables: [
      "Web app completo de 20 dias com duas trilhas independentes",
      "Sistema de temas adaptativos (dark/light + trilha masculina/feminina)",
      "Checklist diário, progresso salvo e caderno pessoal de reflexão",
    ],
    specs: ["Web App Interativo", "Multi-Temas", "LocalStorage", "Vercel"],
    externalUrl: "https://jornada-jose-e-jo.vercel.app/",
    externalLabel: "Acessar Aplicação Online",
  },
];
