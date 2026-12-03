export type FreelancePlatformId = "99freelas" | "workana" | "upwork";

export type PlatformProfileField = {
  id: string;
  label: string;
  hint?: string;
  value: string;
  multiline?: boolean;
};

export type FreelancePlatformSetup = {
  id: FreelancePlatformId;
  name: string;
  statusLabel: string;
  unlockNote: string;
  profileUrl: string;
  warning?: string;
  suggestedRate: string;
  projectTicket: string;
  checklist: Array<{ id: string; label: string }>;
  fields: PlatformProfileField[];
  skills: string[];
};

export type ProposalTemplate = {
  id: string;
  title: string;
  whenToUse: string;
  body: string;
};

export const freelancePlatformSetups: FreelancePlatformSetup[] = [
  {
    id: "99freelas",
    name: "99Freelas",
    statusLabel: "Ativo · Dia 01 (Brasil)",
    unlockNote: "Configurar hoje com serviços reais que você já entrega com segurança.",
    profileUrl: "https://www.99freelas.com.br/profile/edit",
    warning: "Regra da 99Freelas: NUNCA coloque WhatsApp, e-mail, Instagram ou links externos nos textos (risco de bloqueio). O Nickname só pode ser alterado 1 única vez.",
    suggestedRate: "R$ 75/h (faixa inicial R$ 65–90/h)",
    projectTicket: "R$ 600 a R$ 2.800 por projeto fechado",
    checklist: [
      { id: "freelance-setup-99-foto", label: "Subir foto nítida com rosto centralizado e boa iluminação (210x210)" },
      { id: "freelance-setup-99-nick", label: "Trocar o Nickname para carlosrocha-ia (lembre: só pode alterar 1 vez)" },
      { id: "freelance-setup-99-textos", label: "Preencher Título, Sobre você e Experiência sem contato ou links" },
      { id: "freelance-setup-99-areas", label: "Selecionar Áreas de interesse e Habilidades e clicar em Salvar" },
    ],
    fields: [
      {
        id: "99-nome",
        label: "Nome completo",
        value: "Carlos Rocha",
      },
      {
        id: "99-nick",
        label: "Nickname (só pode mudar 1 vez!)",
        hint: "Substitui o padrão carlos-rocha-1779282609985 por uma URL limpa com sua marca pessoal.",
        value: "carlosrocha-ia",
      },
      {
        id: "99-titulo",
        label: "Título profissional (até 200 caracteres)",
        value: "Automação de Processos, Sistemas Web Sob Medida e Inteligência Artificial para Empresas",
      },
      {
        id: "99-sobre",
        label: "Conte-nos sobre você (linguagem clara para cliente leigo)",
        multiline: true,
        value: `Ajudo empresas, empreendedores e equipes a economizarem horas por semana eliminando tarefas manuais repetitivas, organizando dados espalhados em planilhas e colocando sites, painéis e automações confiáveis para rodar de verdade.

Meu foco não é entregar soluções complicadas cheias de termos técnicos — é entender o gargalo da sua operação, propor o caminho mais simples e seguro, e entregar uma solução que sua equipe consiga usar no dia a dia sem dor de cabeça.

Como posso ajudar seu negócio hoje:
• Automação de rotinas manuais: scripts e fluxos automáticos para organizar planilhas, gerar relatórios recorrentes, integrar sistemas e reduzir erros humanos.
• Sites profissionais, landing pages e sistemas web sob medida: páginas rápidas, modernas e painéis administrativos claros para gerenciar clientes, operações ou indicadores.
• Organização e análise de dados: limpeza de bases bagunçadas, relatórios claros e painéis para facilitar decisões rápidas.
• Automações com Inteligência Artificial aplicada: fluxos iniciais para agilizar triagem, leitura de informações e rotinas repetitivas com controle e previsibilidade.

Por que trabalhar comigo:
• Comunicação direta, transparente e sem enrolação — explico cada etapa em português claro.
• Mentalidade de operação crítica: trabalho diariamente em ambientes que não podem cair, então prezo por entregas organizadas, testadas e confiáveis.
• Escopo bem combinado antes de começar, prazos cumpridos e acompanhamento na entrega.

Me envie uma mensagem explicando qual processo está travando seu dia ou qual sistema você precisa tirar do papel — vou te responder com uma visão clara de como podemos resolver.`,
      },
      {
        id: "99-experiencia",
        label: "Resuma a sua experiência profissional",
        multiline: true,
        value: `Atuo profissionalmente em operações críticas de infraestrutura e redes de telecomunicações (ambiente de monitoramento 24/7), onde minha rotina envolve diagnosticar problemas complexos sob pressão, acompanhar indicadores de qualidade (SLAs) e criar automações para evitar falhas recorrentes.

Sou graduando em Engenharia de Software com foco prático em desenvolvimento de sistemas web, automação de processos, organização de dados e Inteligência Artificial aplicada a negócios.

Experiências práticas já entregues:
• Desenvolvimento completo de uma plataforma web em produção (sistema SaaS de gestão de eventos, inscrições, financeira e operação em tempo real), passando por planejamento, interface, banco de dados e operação no ar.
• Criação de sites comerciais modernos, páginas de apresentação interativas e painéis administrativos focados em clareza visual e conversão.
• Construção de rotinas automatizadas em Python para limpeza de planilhas, padronização de dados e geração de relatórios executivos sem retrabalho manual.
• Integrações iniciais entre formulários, webhooks e ferramentas de automação de fluxo para agilizar atendimentos e tarefas administrativas.

Meu diferencial é unir a disciplina de quem opera sistemas críticos no dia a dia com a visão prática de negócios: entrego código limpo, bem documentado e pensado para funcionar de forma estável depois que o projeto termina.`,
      },
      {
        id: "99-areas",
        label: "Áreas de interesse (marque no acordeão)",
        multiline: true,
        value: `Principal → Web, Mobile & Software:
• Desenvolvimento Web
• Desenvolvimento de Software / Sistemas
• Automação & Scripts
• Banco de Dados & Ciência de Dados / Análise de Dados

Complementar (opcional) → Suporte Administrativo:
• Processamento de Dados / Planilhas e Relatórios`,
      },
    ],
    skills: [
      "Automação de Processos",
      "Python",
      "Desenvolvimento Web",
      "Inteligência Artificial",
      "Integração de Sistemas",
      "Análise de Dados",
      "Excel / Planilhas",
      "SQL",
      "Webhooks",
      "n8n",
      "Landing Pages",
      "Dashboards",
    ],
  },
  {
    id: "workana",
    name: "Workana",
    statusLabel: "Ativo · Dia 01 (Brasil & LatAm)",
    unlockNote: "Configurar hoje após confirmar que a conta está no modo Freelancer.",
    profileUrl: "https://www.workana.com/freelancers",
    warning: "ATENÇÃO: Nos seus prints, a Workana estava na tela de CLIENTE (/companies/edit — 'Contrate' / 'Publique um projeto'). Antes de preencher, clique no avatar no canto superior direito ou acesse 'Trabalhe como freelancer' para ativar seu Perfil de Freelancer. Nunca coloque dados de contato ou links externos no texto.",
    suggestedRate: "R$ 75/h (ou US$ 15/h na configuração em dólar)",
    projectTicket: "R$ 800 a R$ 3.500 por projeto fechado",
    checklist: [
      { id: "freelance-setup-wk-modo", label: "Confirmar troca do modo Cliente (/companies/edit) para Perfil de Freelancer" },
      { id: "freelance-setup-wk-foto", label: "Subir foto profissional quadrada com rosto nítido (mínimo 120x120)" },
      { id: "freelance-setup-wk-textos", label: "Preencher Nome público, Tagline, Sobre mim, Categoria e Valor/hora" },
      { id: "freelance-setup-wk-skills", label: "Adicionar Habilidades, Idiomas (Português nativo + Inglês técnico) e enviar para aprovação" },
    ],
    fields: [
      {
        id: "wk-nome",
        label: "Nome público / Nome para clientes",
        hint: "Mais curto, forte e alinhado à sua marca pessoal (em vez do nome civil inteiro).",
        value: "Carlos Rocha",
      },
      {
        id: "wk-tagline",
        label: "Tagline / Título profissional",
        value: "Automação de Processos, Sistemas Web e Soluções com IA para Empresas",
      },
      {
        id: "wk-sobre",
        label: "Sobre mim (linguagem focada em resultado para o cliente)",
        multiline: true,
        value: `Transformo rotinas manuais lentas e planilhas desorganizadas em sistemas web claros e automações confiáveis que economizam horas toda semana.

Sou graduando em Engenharia de Software com vivência real em operações críticas de infraestrutura e telecomunicações (ambientes 24/7 que não podem parar). Trago essa mesma disciplina de confiabilidade para projetos de empresas que querem mais velocidade operacional sem depender de soluções frágeis.

O que entrego com clareza e previsibilidade:
• Automação de tarefas repetitivas e integração entre ferramentas (Python, webhooks e fluxos automatizados).
• Sites profissionais, landing pages de alta conversão e painéis administrativos sob medida.
• Organização de planilhas, tratamento de dados e relatórios práticos para tomada de decisão.
• Primeiras aplicações de Inteligência Artificial para agilizar triagem, organização de informações e rotinas internas.

Como funciona meu processo:
1. Entendo a dor real do seu processo em linguagem simples (sem jargão técnico desnecessário).
2. Alinho escopo fechado, prazo realista e entregáveis claros antes de iniciar.
3. Entrego a solução testada, organizada e fácil de usar pela sua equipe.

Já desenvolvi plataforma web completa em produção (gestão operacional e financeira em tempo real), sites comerciais e rotinas de automação de dados. Se você quer tirar um projeto do papel com comunicação transparente e compromisso real com prazo, vamos conversar.`,
      },
      {
        id: "wk-categoria",
        label: "Categoria e Subcategorias recomendadas",
        value: "TI e Programação → Programação Web · Automação & Scripts · Data Science / Dados",
      },
      {
        id: "wk-valor",
        label: "Valor por hora sugerido (Dia 01)",
        hint: "Valor competitivo para conquistar as primeiras 3 avaliações 5 estrelas sem se desvalorizar.",
        value: "R$ 75/hora (ou US$ 15/hora)",
      },
    ],
    skills: [
      "Python",
      "Automação",
      "Desenvolvimento Web",
      "Inteligência Artificial",
      "Análise de Dados",
      "SQL",
      "Webhooks",
      "n8n",
      "Dashboards",
      "APIs",
    ],
  },
  {
    id: "upwork",
    name: "Upwork (Global · USD)",
    statusLabel: "Desbloqueia no Dia 61 · Fim da Fase 1 Bootcamp",
    unlockNote: "Abrir em 02/03/2027 ao fechar a Fase 1 do Bootcamp com 2 projetos visuais prontos (WhatsApp/n8n + IA Privada de PDFs).",
    profileUrl: "https://www.upwork.com/",
    warning: "Estratégia combinada: não abrir agora com portfólio vazio. Entrar no Dia 61 (02/03/2027) já com 2 sistemas reais rodando (Automação WhatsApp + IA Privada para Documentos + vídeos de 60s) para cobrar em dólar desde o primeiro contrato.",
    suggestedRate: "US$ 30–45/h (evoluindo até US$ 65–90/h no Marco 6)",
    projectTicket: "US$ 1.000 a US$ 5.000+ por projeto",
    checklist: [
      { id: "freelance-setup-up-conta", label: "Criar perfil na Upwork no Dia 61 (02/03/2027) já anexando os 2 projetos da Fase 1 com demos visuais" },
      { id: "freelance-setup-up-video", label: "Gravar vídeo de apresentação / demo de 60 segundos mostrando as automações funcionando" },
      { id: "freelance-setup-up-bio", label: "Publicar Title + Overview em inglês focado em ROI, estabilidade e entrega rápida" },
    ],
    fields: [
      {
        id: "up-title",
        label: "Profile Title (English — Fim da Fase 1 / Dia 61)",
        value: "Applied AI & Automation Engineer | Private Document AI (RAG), WhatsApp/n8n & Python APIs",
      },
      {
        id: "up-overview",
        label: "Overview (English — client-friendly, ROI-focused)",
        multiline: true,
        value: `I help businesses automate repetitive operations and deploy private Document AI assistants that work reliably in production.

With a background in mission-critical Telecom NOC operations (24/7 SLAs and incident response) and Software Engineering, I build systems that don't break on Friday night.

What I build for clients:
• Private Document & Contract AI (RAG): search complex PDFs, policies, and tables in seconds with verifiable page citations and role-based access security.
• WhatsApp & Operations Automation (n8n + Python): end-to-end customer triage, CRM/ERP integrations, and human-in-the-loop escalation with measurable ROI.
• Custom Python APIs & Web Dashboards: clean, tested FastAPI/PostgreSQL backends ready for real daily team usage.

What you can expect: clear English communication, realistic timelines, clean tested code, and a working demo you can click and verify at every milestone. Tell me which workflow is slowing your team down and I will share a clear plan to automate it.`,
      },
    ],
    skills: [
      "Python",
      "FastAPI",
      "AI Integration",
      "Workflow Automation",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "REST API",
      "n8n",
      "RAG / LLMs",
    ],
  },
];

export const freelanceProposalTemplates: ProposalTemplate[] = [
  {
    id: "prop-automacao",
    title: "Modelo 1 · Automação de Planilhas, Dados ou Rotina Repetitiva",
    whenToUse: "Use quando o cliente reclama de trabalho manual em Excel, relatórios demorados ou dados espalhados.",
    body: `Olá [Nome do cliente], tudo bem?

Li com atenção o que você precisa em [resumo curto do problema dele em 1 frase]. Esse tipo de rotina manual consome muito tempo e costuma gerar retrabalho quando o volume cresce.

Consigo resolver isso estruturando uma automação limpa e fácil de operar no dia a dia:
1. Mapeio rapidamente o formato atual dos seus arquivos/processos para garantir que nada quebre.
2. Crio a rotina automatizada para fazer a limpeza, cruzamento e geração do resultado final em segundos.
3. Entrego testado com um passo a passo simples para você ou sua equipe rodarem com 1 clique.

Para eu te passar um prazo e orçamento 100% precisos: hoje esses dados vêm de planilhas (Excel/Google Sheets) ou de algum sistema específico? E com qual frequência você precisa rodar essa rotina?

Fico à disposição para começarmos assim que alinharmos esse detalhe.`,
  },
  {
    id: "prop-web",
    title: "Modelo 2 · Site Profissional, Landing Page ou Painel Web",
    whenToUse: "Use para criação de páginas comerciais, portais ou painéis administrativos sob medida.",
    body: `Olá [Nome do cliente], tudo bem?

Vi seu projeto para [tipo de site/painel que ele pediu] e gostei bastante da proposta. Já construí sistemas web completos em produção e páginas comerciais com foco em carregamento rápido, visual profissional no celular/computador e clareza para o cliente final.

Como eu conduziria a entrega para você não ter surpresas:
1. Alinhamos a estrutura da página/painel e os textos principais logo no primeiro dia.
2. Publico uma prévia navegável em link de teste para você clicar, revisar e pedir ajustes antes da entrega final.
3. Entrego publicado, rápido e pronto para uso.

Você já tem identidade visual/referências do estilo que gosta ou prefere que eu proponha um layout limpo do zero?

Será um prazer ajudar a tirar esse projeto do papel.`,
  },
  {
    id: "prop-ia",
    title: "Modelo 3 · Automação de Atendimento, Webhooks ou IA Aplicada",
    whenToUse: "Use quando o cliente busca automação de WhatsApp, triagem de clientes, integração entre sistemas ou assistente com IA.",
    body: `Olá [Nome do cliente], tudo bem?

Analisei o cenário que você descreveu sobre [dor de atendimento/integração dele]. Em projetos desse tipo, o segredo não é só "colocar uma IA" — é garantir que os casos simples sejam resolvidos rápido e que situações fora do padrão tenham controle claro para um humano assumir sem perder o histórico.

Posso estruturar essa solução em etapas claras:
1. Desenho rápido do fluxo (o que roda automático vs. o que precisa de validação humana).
2. Implementação da integração conectando as ferramentas que você já usa, com testes de ponta a ponta.
3. Entrega acompanhada com monitoramento inicial para garantir estabilidade.

Quais ferramentas você já usa hoje nesse fluxo (ex.: WhatsApp, CRM, planilhas ou ERP)? Com isso já consigo te confirmar o melhor formato e prazo.`,
  },
];
