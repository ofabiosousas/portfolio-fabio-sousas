/**
 * =========================================================================
 * CONFIGURAÇÃO EDITÁVEL & CATÁLOGO DE PROJETOS — FÁBIO SOUSA
 * =========================================================================
 * Contatos reais, oferta empacotada e os 16 trabalhos reais organizados por
 * segmento do comprador (sem alterar o número de WhatsApp nem remover projetos).
 */

window.SITE_CONFIG = {
  brandName: "Fábio Sousa",
  city: "Goiânia-GO",
  whatsappNumber: "5562992172744",
  whatsappDisplay: "+55 (62) 99217-2744",
  whatsappDefaultMessage:
    "Olá, Fábio! Quero meu diagnóstico gratuito de conteúdo. Meu Instagram é @_ e meu negócio é _.",
  instagramHandle: "@ofabiosousas",
  instagramUrl: "https://instagram.com/ofabiosousas",

  // Dados comerciais editáveis (centralizados para atualização rápida)
  oferta: {
    vagasDiagnosticoMes: 4,
    prazoEntregaVideos: "até 7 dias úteis",
    rodadasAjuste: 2,
    precoDiaConteudo: "a partir de R$ 1.200",
    precoMensal: "a partir de R$ 2.490/mês",
    permanenciaMinimaMensal: "3 meses",
    precoLandingPage: "a partir de R$ 1.000",
  },

  // Mensagens específicas por intenção de clique
  whatsappMessages: {
    diagnostico:
      "Olá, Fábio! Quero meu diagnóstico gratuito de conteúdo. Meu Instagram é @_ e meu negócio é _.",
    "dia-de-conteudo":
      "Olá, Fábio! Quero saber mais sobre o Dia de Conteúdo para a minha marca.",
    "conteudo-trafego":
      "Olá, Fábio! Quero saber mais sobre o pacote Conteúdo + Tráfego.",
    "landing-page":
      "Olá, Fábio! Quero uma landing page que vende para o meu negócio.",
  },
};

/**
 * Segmentos do comprador (filtros da vitrine):
 *  - "marcas-pessoais"  -> Marcas pessoais
 *  - "empresas-locais"  -> Empresas locais
 *  - "eventos-igrejas"  -> Eventos e igrejas
 *  - "sites-ia"         -> Sites e IA
 *
 * Ordem estratégica em "Todos": porta de entrada (Marcas pessoais e Empresas
 * locais) primeiro, seguido por Sites e IA e Eventos e igrejas como prova de campo.
 */
window.PORTFOLIO_PROJECTS = [
  /* =====================================================================
     MARCAS PESSOAIS (3 trabalhos reais)
  ===================================================================== */
  {
    id: "cine-natalia-queiroz",
    category: "marcas-pessoais",
    categoryLabel: "Marcas pessoais",
    creditLabel: "SAÚDE & ESTÉTICA • REELS • CAPTAÇÃO + EDIÇÃO",
    mediaBadge: "Reel",
    year: "2026",
    title: "Reels Estratégico — Natália Queiroz",
    client: "Marca Pessoal · Saúde & Estética",
    excerpt:
      "Vídeo vertical roteirizado e dirigido para gerar conexão rápida e chamar pacientes qualificados para conversar no WhatsApp.",
    description:
      "Reel produzido para posicionamento de marca pessoal com direção de cena, ritmo pensado para retenção nos primeiros segundos e acabamento visual limpo. Assista à prévia de 5 segundos acima e abra o vídeo completo no Google Drive.",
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
      "Direção em locação e captação vertical",
      "Edição dinâmica com ritmo focado em retenção",
      "Finalização de cor e áudio pronta para Instagram e anúncios",
    ],
    specs: ["Reels 9:16", "Direção de Cena", "Marca Pessoal", "Pós-produção"],
    externalUrl: "https://drive.google.com/file/d/1L7UwnFfe5uuPkrgrk-bgX3_BAxE4aBRk/view",
    externalLabel: "Assistir Completo no Drive",
  },
  {
    id: "cine-entrevista-marcos",
    category: "marcas-pessoais",
    categoryLabel: "Marcas pessoais",
    creditLabel: "MARCA PESSOAL • ENTREVISTA • CAPTAÇÃO + EDIÇÃO",
    mediaBadge: "Entrevista",
    year: "2026",
    title: "Entrevista de Autoridade — Marcos",
    client: "Marca Pessoal · Posicionamento",
    excerpt:
      "Entrevista conduzida para transmitir confiança, clareza de discurso e posicionamento sólido diante do público.",
    description:
      "Produção de entrevista com condução de fala, enquadramento limpo, áudio tratado e acabamento consistente para reforçar autoridade no perfil. Veja a prévia de 5s e abra o vídeo completo no Drive.",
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
      "Finalização de cor consistente",
    ],
    specs: ["Entrevista", "Autoridade", "Áudio Tratado", "Storytelling"],
    externalUrl: "https://drive.google.com/file/d/1ndTqPi-OnG6GgYoQE67mILfVLxI5cysx/view",
    externalLabel: "Assistir Completo no Drive",
  },
  {
    id: "editorial-moda-sara",
    category: "marcas-pessoais",
    categoryLabel: "Marcas pessoais",
    creditLabel: "MODA & RETRATO • EDITORIAL • DIREÇÃO + FOTOGRAFIA",
    mediaBadge: "Editorial",
    year: "2026",
    title: "Editorial de Moda — Sara",
    client: "Marca Pessoal & Moda",
    excerpt:
      "Ensaio editorial com direção de pose e controle de luz para elevar percepção de valor na vitrine digital.",
    description:
      "Produção fotográfica voltada para moda e posicionamento editorial com a modelo Sara. Direção expressiva de pose, controle de luz e tratamento que valoriza alfaiataria, texturas e naturalidade de pele.",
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
    specs: ["Fotografia de Moda", "Editorial", "Direção de Pose", "Alta Resolução"],
    externalUrl: "https://drive.google.com/drive/folders/1jaWaZ3O9n0mHUWqeWTV7nRbZE6qIsNaJ",
    externalLabel: "Ver Ensaio Completo no Drive",
  },

  /* =====================================================================
     EMPRESAS LOCAIS (2 trabalhos reais)
  ===================================================================== */
  {
    id: "barbearia-af",
    category: "empresas-locais",
    categoryLabel: "Empresas locais",
    creditLabel: "BARBEARIA • GOIÂNIA • FOTOGRAFIA + TRATAMENTO",
    mediaBadge: "Comercial",
    year: "2026",
    title: "Barbearia AF — Experiência & Making Of",
    client: "Barbearia AF · Empresa Local (Goiânia)",
    excerpt:
      "Banco de imagens comercial destacando ambiente, precisão do atendimento e posicionamento da marca no Instagram.",
    description:
      "Cobertura fotográfica realizada na Barbearia AF unindo retratos de making of, close-ups técnicos do atendimento e registros espontâneos da experiência do cliente para fortalecer redes sociais e campanhas locais.",
    thumbnail: "./assets/foto-making-of-noivo.jpg",
    media: [
      {
        type: "image",
        src: "./assets/foto-making-of-noivo.jpg",
        caption: "Making of · Atmosfera de atendimento",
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
      "Retratos de making of e detalhes do serviço",
      "Tratamento de cor com contraste sóbrio e consistente",
    ],
    specs: ["Fotografia Comercial", "Empresa Local", "Making Of", "Anúncios"],
    externalUrl: "https://drive.google.com/drive/folders/1UJHBiePqt0OkrArXXGGqOqVyHZRre1p7",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "cine-colecao-reels",
    category: "empresas-locais",
    categoryLabel: "Empresas locais",
    creditLabel: "ESTÉTICA & SERVIÇOS • REELS • CAPTAÇÃO + EDIÇÃO",
    mediaBadge: "3 Reels",
    year: "2026",
    title: "Coleção CINE — Reels Comercial & Depoimento",
    client: "Estética & Serviços Locais · Depoimento · Reels",
    excerpt:
      "Seleção com 3 produções reais: depoimento de paciente para clínica, storytelling e reel comercial — prévias de 5s no player.",
    description:
      "Curadoria de produções audiovisuais que mostram prova social em vídeo (depoimento real de paciente), storytelling emocional e edição comercial pronta para redes e tráfego pago. Use as miniaturas abaixo para alternar entre as 3 prévias de 5s.",
    thumbnail: "./assets/cine-reel-07.jpg",
    media: [
      {
        type: "teaser",
        src: "./assets/clips/reel-07-5s.mp4",
        poster: "./assets/cine-reel-07.jpg",
        driveUrl: "https://drive.google.com/file/d/1DQ08rdIk12xF6xr_jTCHQ4vn0nr1W53i/view",
        caption: "01 · Reel Comercial 07",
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
      "Finalização pronta para Instagram e anúncios",
    ],
    specs: ["Reels", "Depoimentos", "Prova Social", "Anúncios"],
    externalUrl: "https://drive.google.com/drive/folders/1XYkjOnjhlKbXHqUO5nxpkIJ1piOzcKrF",
    externalLabel: "Abrir Pasta CINE no Drive",
  },

  /* =====================================================================
     SITES E IA (7 projetos reais criados por Fábio)
  ===================================================================== */
  {
    id: "portal-dra-fernanda",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "BIOMEDICINA ESTÉTICA • PORTAL WEB + CRM",
    mediaBadge: "Portal & CRM",
    year: "2026",
    title: "Portal Estratégico & Onboarding — Dra. Fernanda",
    client: "Biomedicina Estética · Perfiloplastia",
    excerpt:
      "Portal completo de onboarding e gestão com calendário editorial, playbook, CRM de leads, diagnóstico em 6 etapas e guia em PDF.",
    description:
      "Sistema web exclusivo desenvolvido com estética editorial limpa para centralizar toda a operação estratégica da Dra. Fernanda: fluxo de trabalho, calendário interativo, playbook de conteúdo, contrato, CRM de leads e diagnóstico de alinhamento em 6 passos.",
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
    specs: ["Portal Web", "CRM Integrado", "Design Editorial", "Vercel"],
    externalUrl: "https://portal-dra-fernanda.vercel.app/",
    externalLabel: "Abrir Portal Online",
  },
  {
    id: "relatorio-store-goias",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "EMPRESA LOCAL • DASHBOARD + RELATÓRIO PDF",
    mediaBadge: "Dashboard",
    year: "2026",
    title: "Dashboard de Entregas — Store Goiás",
    client: "Store Goiás · Empresa Local",
    excerpt:
      "Relatório executivo interativo com indicadores de entregas, moodboard visual, vitrine 3D e exportação em PDF.",
    description:
      "Painel web de prestação de contas criado para a Store Goiás. Consolida o ciclo de implantação em 18 dias, contadores de entregas (Stories, Vídeo Feed, visitas presenciais e fotos de produtos), moodboard e próximos passos com geração de PDF.",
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
    specs: ["Dashboard Web", "KPIs", "Exportação PDF", "UI Responsiva"],
    externalUrl: "https://ofabiosousas.github.io/relatorio-store-goias/",
    externalLabel: "Abrir Dashboard Online",
  },
  {
    id: "proposta-instituto-natalia-queiroz",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "SAÚDE & ESTÉTICA • GOIÂNIA • PROPOSTA WEB",
    mediaBadge: "Proposta Web",
    year: "2026",
    title: "Proposta Interativa — Instituto Natália Queiroz",
    client: "Setor Sul, Goiânia · Saúde & Estética",
    excerpt:
      "Proposta comercial web interativa com arquitetura de parceria, diagnóstico, operação e botão de aprovação direta.",
    description:
      "Experiência digital construída sob medida para apresentar a arquitetura estratégica da Dra. Natália Queiroz e do Instituto Natália Queiroz. Substitui PDFs estáticos por uma apresentação interativa com exportação em PDF e aprovação imediata.",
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
      "Design editorial de alto padrão",
      "Botão de aprovação de parceria e salvamento em PDF",
    ],
    specs: ["Proposta Interativa", "Design Editorial", "Exportação PDF", "GitHub Pages"],
    externalUrl: "https://ofabiosousas.github.io/proposta-instituto-natalia-queiroz/",
    externalLabel: "Ver Proposta Online",
  },
  {
    id: "diagnostico-marketing-vendas",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "CAPTAÇÃO DE LEADS • APP DIAGNÓSTICO",
    mediaBadge: "App Diagnóstico",
    year: "2026",
    title: "Diagnóstico 360° de Marketing & Vendas",
    client: "Captação Inteligente de Leads",
    excerpt:
      "Aplicação interativa de diagnóstico em 2 minutos que avalia 4 pilares do Instagram, aponta gargalos e direciona ao WhatsApp.",
    description:
      "Funil interativo de qualificação desenvolvido para transformar visitantes em conversas qualificadas. Em 2 minutos o empresário responde ao diagnóstico, recebe a leitura dos 4 pilares comerciais e identifica ações imediatas.",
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
    specs: ["App Interativo", "Funil de Leads", "WhatsApp", "Conversão"],
    externalUrl: "https://ofabiosousas.github.io/diagnostico-marketing/",
    externalLabel: "Testar Diagnóstico Online",
  },
  {
    id: "central-aprovacao-conteudo",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "OPERAÇÃO DE CONTEÚDO • SISTEMA WEB",
    mediaBadge: "Sistema Web",
    year: "2026",
    title: "Central de Aprovação de Conteúdo",
    client: "Operação de Conteúdo · Modo Agência e Cliente",
    excerpt:
      "Aplicação web para montar grades de conteúdo, roteiros e gerar links diretos de aprovação para o cliente.",
    description:
      "Ferramenta web desenvolvida para eliminar aprovações desorganizadas no WhatsApp. Permite criar grades semanais ou mensais com data, formato, tema e roteiro, salvar automaticamente e gerar um link direto na visão do cliente.",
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
    specs: ["Sistema Web", "Fluxo de Aprovação", "Produtividade", "IA"],
    externalUrl: "",
    externalLabel: "",
  },
  {
    id: "galeria-download-fotos",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "ENTREGA FOTOGRÁFICA • SISTEMA WEB",
    mediaBadge: "Sistema Estúdio",
    year: "2026",
    title: "Galeria & Entrega de Fotos — Estúdio",
    client: "Plataforma de Entrega para Clientes",
    excerpt:
      "Sistema web próprio de entrega de ensaios fotográficos com proteção por senha, importação em lote e download organizado.",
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
    id: "jornada-jose-e-jo",
    category: "sites-ia",
    categoryLabel: "Sites e IA",
    creditLabel: "ESTUDO BÍBLICO • WEB APP INTERATIVO",
    mediaBadge: "Web App",
    year: "2026",
    title: "Jornada de Estudo Bíblico: José & Jó",
    client: "Aplicação Web Interativa · 20 Dias",
    excerpt:
      "Caderno digital de estudo bíblico em 20 dias com trilhas independentes, temas claro/escuro, checklist diário e caderno de reflexão.",
    description:
      "Aplicação web editorial desenvolvida com experiência de leitura imersiva e salvamento local de progresso. Conta com trilhas personalizadas, alternância entre modo escuro e claro, comentários aplicados e caderno de anotações pessoais.",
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

  /* =====================================================================
     EVENTOS E IGREJAS (4 trabalhos reais — Prova de campo)
  ===================================================================== */
  {
    id: "alexandre-magnani",
    category: "eventos-igrejas",
    categoryLabel: "Eventos e igrejas",
    creditLabel: "PALCO & SHOW • COBERTURA FOTOGRÁFICA",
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
        caption: "Detalhes de palco · Teclado em baixa luz",
      },
    ],
    deliverables: [
      "Cobertura fotográfica completa do show ao vivo",
      "Tratamento editorial respeitando a iluminação cênica",
      "Galeria organizada em alta resolução no Drive",
    ],
    specs: ["Fotografia de Palco", "Baixa Luz", "Congresso JUBEG", "Pós-produção"],
    externalUrl: "https://drive.google.com/drive/folders/1HglepYmsw1BJWrbas8m10sTXKNh8DcR-",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "louvorzao-pib-atlantico",
    category: "eventos-igrejas",
    categoryLabel: "Eventos e igrejas",
    creditLabel: "EVENTOS • ANÁPOLIS & ATLÂNTICO • FOTOGRAFIA",
    mediaBadge: "Eventos",
    year: "2026",
    title: "Louvorzão — PIB Anápolis & Atlântico",
    client: "Cobertura Fotográfica de Grandes Eventos",
    excerpt:
      "Registros em preto e branco e cor que capturam música ao vivo e a energia da plateia em dois grandes encontros.",
    description:
      "Cobertura documental dos encontros Louvorzão PIB Anápolis e Louvorzão Atlântico. Composição minimalista em P&B de alto contraste aliada a frames coloridos com foco na emoção real.",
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
      "Seleção autoral em P&B e cores consistentes",
      "Entrega ágil para cobertura pós-evento nas redes",
    ],
    specs: ["Eventos", "Preto & Branco", "Baixa Luz", "Documental"],
    externalUrl: "https://drive.google.com/drive/folders/1rkUZamYLlE3BiruW-STeww-bIqkInugw",
    externalLabel: "Ver Galeria Completa",
  },
  {
    id: "evangelismo-mvn",
    category: "eventos-igrejas",
    categoryLabel: "Eventos e igrejas",
    creditLabel: "AÇÃO URBANA • FOTOGRAFIA DOCUMENTAL",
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
    category: "eventos-igrejas",
    categoryLabel: "Eventos e igrejas",
    creditLabel: "MÚSICA & IGREJA • COBERTURA FOTOGRÁFICA",
    mediaBadge: "Música",
    year: "2026",
    title: "Louvorzão IBJE — Palco & Público",
    client: "Cobertura Musical & Institucional",
    excerpt:
      "Registros vibrantes da banda, músicos e participação espontânea da igreja durante o Louvorzão IBJE.",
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
];
