import type { FreelancePlatformSetup, ProposalTemplate } from "./freelance-profiles";
import type { ServiceUnlockStage } from "./service-unlocks";

export const cyberFreelancePlatformSetups: FreelancePlatformSetup[] = [
  {
    id: "99freelas",
    name: "99Freelas",
    statusLabel: "Ativo · Dia 01 (Brasil)",
    unlockNote: "Comece oferecendo segurança básica de servidores Linux, redes e monitoramento 24/7 — evoluindo para AWS após CLF-C02.",
    profileUrl: "https://www.99freelas.com.br/profile/edit",
    warning: "Regra da 99Freelas: NUNCA coloque WhatsApp, e-mail, Instagram ou links externos nos textos (risco de bloqueio). Suba prints das suas vitrines visuais diretamente na aba Portfólio.",
    suggestedRate: "R$ 85/h (evoluindo para R$ 140–220/h após AWS SAA-C03)",
    projectTicket: "R$ 600 a R$ 4.500 por projeto fechado",
    checklist: [
      { id: "cyber-freelance-setup-99-foto", label: "Subir foto profissional nítida com boa iluminação (210x210)" },
      { id: "cyber-freelance-setup-99-textos", label: "Preencher Título, Sobre você e Experiência em linguagem clara sem links externos" },
      { id: "cyber-freelance-setup-99-areas", label: "Selecionar Redes, Infraestrutura, Segurança da Informação e Cloud nas áreas de interesse" },
      { id: "cyber-freelance-setup-99-portfolio", label: "Anexar prints do Projeto 1 (Antes x Depois Zero-Trust) assim que concluir a Fase 1" },
    ],
    fields: [
      {
        id: "cyber-99-nome",
        label: "Nome completo",
        value: "Carlos Rocha",
      },
      {
        id: "cyber-99-titulo",
        label: "Título profissional (linguagem de cliente — sem tecniquês)",
        value: "Segurança em Nuvem AWS, Blindagem de Servidores Linux, Redes Corporativas e Monitoramento",
      },
      {
        id: "cyber-99-sobre",
        label: "Conte-nos sobre você (foco em dor real e segurança para empresas)",
        multiline: true,
        value: `Ajudo empresas, startups e projetos digitais a protegerem seus servidores, organizarem sua nuvem e evitarem paradas inesperadas ou vazamentos de dados — explicando cada decisão em português claro, sem jargão técnico desnecessário.

Trabalho diariamente em operações críticas de redes e infraestrutura 24/7 (ambiente NOC), onde estabilidade e prevenção de falhas são prioridade absoluta. Trago essa mesma disciplina para empresas que precisam dormir tranquilas sabendo que seu sistema está protegido e monitorado.

Como posso ajudar seu negócio:
• Blindagem de servidores Linux e VPS: fechamento de portas expostas, configuração segura de acesso remoto (SSH), firewall organizado e proteção contra ataques automatizados.
• Monitoramento e alertas em tempo real: implantação de painéis de saúde e disponibilidade (Zabbix e Grafana) para detectar problemas antes que seus clientes percebam.
• Diagnóstico de redes e nuvem AWS: mapeamento de brechas de acesso, revisão de permissões de equipe, organização de backups e eliminação de gastos desnecessários na fatura mensal.
• Relatório executivo visual (Antes e Depois): você recebe um resumo claro do que estava exposto, o que foi corrigido e como manter tudo seguro no dia a dia.

Por que trabalhar comigo:
• Comunicação transparente do início ao fim, com escopo fechado e prazo realista.
• Experiência real em ambientes críticos que não podem cair.
• Entregas documentadas para que sua equipe não fique refém de soluções improvisadas.

Me mande uma mensagem contando como está seu servidor, rede ou ambiente na nuvem hoje — vou te responder com um diagnóstico inicial claro do melhor caminho.`,
      },
      {
        id: "cyber-99-experiencia",
        label: "Resuma a sua experiência profissional",
        multiline: true,
        value: `Atuo profissionalmente como Analista de Redes e Comunicação de Dados em ambiente NOC 24/7, monitorando infraestrutura crítica, diagnosticando incidentes de rede, acompanhando indicadores de disponibilidade (SLAs) e criando automações para prevenir quedas recorrentes.

Sou graduando em Engenharia de Software com especialização prática em Cloud Computing (AWS), Segurança em Nuvem, Infraestrutura como Código e DevSecOps.

Entregas e vivências práticas:
• Operação diária de redes corporativas e provedores com Zabbix, Grafana e análise de tráfego TCP/IP.
• Hardening de servidores Linux (SSH seguro, firewall restritivo, controle de usuários e auditoria de logs).
• Desenvolvimento de plataforma web completa em produção, unindo visão de desenvolvimento com mentalidade de segurança e operação contínua.
• Criação de rotinas automatizadas em Python para auditoria de configurações e geração de relatórios executivos claros para gestores.`,
      },
      {
        id: "cyber-99-areas",
        label: "Áreas de interesse recomendadas",
        multiline: true,
        value: `Principal -> TI, Redes & Infraestrutura:
• Administração de Redes & Servidores Linux
• Segurança da Informação & Cibersegurança
• Computação em Nuvem (AWS) & DevOps
• Automação & Scripts Python`,
      },
    ],
    skills: [
      "Segurança da Informação",
      "Linux",
      "Redes de Computadores",
      "Amazon Web Services",
      "Firewall",
      "Zabbix",
      "Grafana",
      "Docker",
      "Terraform",
      "Python",
      "DevSecOps",
      "LGPD",
    ],
  },
  {
    id: "workana",
    name: "Workana",
    statusLabel: "Ativo · Dia 01 (Brasil & LatAm)",
    unlockNote: "Ideal para pacotes fechados de Check-up Linux/AWS, configuração de firewall/monitoramento e revisões de segurança.",
    profileUrl: "https://www.workana.com/freelancers",
    warning: "Lembrete Workana: confirme que está no modo Perfil de Freelancer e nunca coloque telefone, e-mail ou URLs externas na descrição.",
    suggestedRate: "R$ 85/h (ou US$ 18/h inicial)",
    projectTicket: "R$ 900 a R$ 5.000 por projeto fechado",
    checklist: [
      { id: "cyber-freelance-setup-wk-modo", label: "Confirmar perfil ativo como Freelancer na categoria TI & Infraestrutura" },
      { id: "cyber-freelance-setup-wk-textos", label: "Publicar Tagline e Sobre mim focados em proteção, estabilidade e redução de risco" },
      { id: "cyber-freelance-setup-wk-skills", label: "Adicionar habilidades de Redes, Linux, AWS, Segurança e Automação" },
      { id: "cyber-freelance-setup-wk-cert", label: "Atualizar credencial AWS CLF-C02 e depois SAA-C03 assim que aprovado nas provas" },
    ],
    fields: [
      {
        id: "cyber-wk-nome",
        label: "Nome público",
        value: "Carlos Rocha",
      },
      {
        id: "cyber-wk-tagline",
        label: "Tagline / Título profissional",
        value: "Segurança em Nuvem AWS, Servidores Linux, Redes e Monitoramento 24/7 para Empresas",
      },
      {
        id: "cyber-wk-sobre",
        label: "Sobre mim (linguagem clara orientada a resultado)",
        multiline: true,
        value: `Protejo servidores, redes e ambientes em nuvem AWS para que sua empresa opere com estabilidade, segurança e custos sob controle — sem complicar a vida da sua equipe.

Tenho experiência prática diária em operações críticas de telecomunicações (NOC 24/7) e graduação em andamento em Engenharia de Software, com foco em Cloud Security, Linux, Redes e automação.

O que entrego com escopo fechado e clareza:
• Blindagem de servidores Linux e redes: revisão de portas abertas, acesso SSH seguro, firewall e monitoramento com alertas em tempo real (Zabbix/Grafana).
• Check-up de segurança e custos na AWS: revisão de permissões de usuários, proteção de bancos de dados e arquivos privados, além de corte de recursos esquecidos na fatura.
• Esteiras seguras de publicação (DevSecOps): automações que checam infraestrutura e containers antes do deploy para evitar erros humanos em produção.
• Relatório executivo visual: diagnóstico Antes e Depois em linguagem simples para sócios e gestores.

Se você quer proteger seu ambiente hoje com comunicação direta e compromisso real com prazo, vamos conversar sobre o seu cenário.`,
      },
      {
        id: "cyber-wk-categoria",
        label: "Categoria e Subcategorias recomendadas",
        value: "TI e Programação -> Infraestrutura, Redes & Cloud · Segurança da Informação · DevOps",
      },
      {
        id: "cyber-wk-valor",
        label: "Valor por hora sugerido (início)",
        hint: "Suba para R$ 130–180/h assim que concluir a AWS CLF-C02 + Projetos Terraform/DevSecOps.",
        value: "R$ 85/hora (ou US$ 18/hora)",
      },
    ],
    skills: [
      "Linux",
      "Segurança da Informação",
      "AWS",
      "Redes",
      "Firewall",
      "Zabbix",
      "Grafana",
      "Docker",
      "Terraform",
      "Python",
    ],
  },
  {
    id: "upwork",
    name: "Upwork (Global · USD)",
    statusLabel: "Desbloqueia após Projeto 3 · Fase 2",
    unlockNote: "Abrir na Fase 2 já levando AWS CLF-C02 + 3 projetos visuais (Zero-Trust, DevSecOps e Mini-CSPM Python) com vídeos de 60s.",
    profileUrl: "https://www.upwork.com/",
    warning: "Estratégia combinada: entrar na Upwork já com certificação AWS + 3 projetos visuais de Cloud Security para competir em projetos de US$ 1.000+ em vez de disputar preço baixo.",
    suggestedRate: "US$ 35–55/h (evoluindo para US$ 60–85/h pós AWS SAA-C03)",
    projectTicket: "US$ 1.000 a US$ 5.000+ por projeto",
    checklist: [
      { id: "cyber-freelance-setup-up-conta", label: "Publicar perfil na Upwork após o Projeto 3 já anexando os 3 estudos de caso visuais" },
      { id: "cyber-freelance-setup-up-video", label: "Gravar vídeo de apresentação / demo de 60s em inglês claro mostrando o Mini-CSPM e a esteira DevSecOps" },
      { id: "cyber-freelance-setup-up-badge", label: "Adicionar certificações oficiais AWS CLF-C02 e AWS SAA-C03 verificadas no perfil" },
    ],
    fields: [
      {
        id: "cyber-up-title",
        label: "Profile Title (English)",
        value: "AWS Cloud Security & DevSecOps Engineer | Terraform, Docker, GitHub Actions & Python Auditing",
      },
      {
        id: "cyber-up-overview",
        label: "Overview (English — client-friendly & ROI-focused)",
        multiline: true,
        value: `I help startups and growing tech teams lock down their AWS cloud environments, prevent costly misconfigurations before deployment, and get executive-ready visibility into cloud risk.

Combining 24/7 Telecom NOC operations discipline with Software Engineering and official AWS Certifications, I build clean, auditable security architectures that keep your engineering team moving fast.

Core services I deliver:
• AWS Security Audit & Zero-Trust VPC Hardening: private databases, least-privilege IAM, MFA enforcement, S3 lockdown, and cost cleanup.
• Terraform (IaC) & Hardened Docker Containers: clean, modular infrastructure and non-root production containers.
• GitHub Actions DevSecOps Security Gates: automated Checkov, Trivy, and Bandit checks blocking vulnerable PRs before merge.
• Python Cloud Security Posture Audits (Mini-CSPM): automated IAM/S3/CloudTrail health checks with a clear 0–100 executive report.

You get clear milestones, tested deliverables, and Before/After visual documentation that both engineers and non-technical founders can verify immediately.`,
      },
    ],
    skills: [
      "Amazon Web Services",
      "Cloud Security",
      "Terraform",
      "DevSecOps",
      "Docker",
      "GitHub Actions",
      "Python",
      "Linux Administration",
      "Network Security",
      "IAM",
    ],
  },
];

export const cyberFreelanceProposalTemplates: ProposalTemplate[] = [
  {
    id: "cyber-prop-hardening",
    title: "1. Blindagem de Servidor Linux / VPS & Firewall",
    whenToUse: "Quando o cliente reclama de servidor lento, suspeita de invasão, porta exposta ou precisa colocar um sistema no ar com segurança.",
    body: `Olá! Li seu projeto com atenção e esse é exatamente o tipo de cenário em que trabalho diariamente em operações críticas 24/7.

Para resolver com segurança e sem derrubar o que já funciona hoje, eu dividiria em 3 etapas rápidas:
1. Diagnóstico inicial das portas abertas, usuários ativos, logs de acesso e regras atuais do firewall.
2. Blindagem prática: configuração segura de acesso remoto (SSH sem root/senha), fechamento de portas desnecessárias e alertas básicos de monitoramento.
3. Entrega de um relatório simples "Antes e Depois" mostrando cada ajuste feito e como manter o ambiente seguro.

Se puder me contar qual sistema roda nesse servidor (e se ele já está com usuários ativos), já te passo o prazo exato e o valor fechado para começarmos.`,
  },
  {
    id: "cyber-prop-aws-checkup",
    title: "2. Check-up de Segurança & Redução de Custos na AWS",
    whenToUse: "Quando uma PME/startup já usa AWS, tem medo de vazamento LGPD ou acha que está pagando caro demais na fatura mensal.",
    body: `Olá! Entendi perfeitamente a necessidade — é muito comum a conta AWS crescer rápido e acumular acessos abertos, banco exposto ou recursos esquecidos gerando custo extra.

Minha proposta para te dar clareza e resolver rápido:
1. Auditoria completa (em modo somente-leitura primeiro, zero risco de derrubar produção) checando acessos IAM, buckets S3, rede VPC, backups e itens desperdiçados na fatura.
2. Relatório executivo com Nota de Saúde (0 a 100) e lista priorizada do que traz mais segurança e economia imediata.
3. Aplicação guiada das correções críticas com validação junto à sua equipe.

Qual é o principal foco hoje: corrigir riscos de segurança/LGPD, reduzir a conta mensal ou os dois? Posso te enviar um plano fechado de entrega.`,
  },
  {
    id: "cyber-prop-devsecops",
    title: "3. Infraestrutura em Terraform + Esteira Segura (DevSecOps)",
    whenToUse: "Quando uma empresa quer padronizar a nuvem AWS, organizar containers Docker e impedir que código inseguro vá para produção.",
    body: `Olá! Gostei bastante do escopo — padronizar a infraestrutura em código (Terraform) e travar erros antes do deploy economiza muito retrabalho e evita incidentes caros em produção.

Como eu conduziria essa entrega:
1. Revisão da arquitetura atual (ou desenho enxuto em VPC isolada) separando ambiente de testes e produção.
2. Infraestrutura limpa em Terraform + ajustes de segurança nos containers Docker (usuário não-root e sem segredos fixos no código).
3. Esteira automática no GitHub Actions validando segurança antes de cada publicação, com documentação clara para seus desenvolvedores.

Se puder me dizer quais serviços AWS vocês usam hoje (ex.: EC2, ECS, RDS, S3), já estimo as etapas e o prazo certinho.`,
  },
];

export const cyberServiceUnlockStages: ServiceUnlockStage[] = [
  {
    id: "m1",
    title: "M1 · Fundação Redes, Linux & AWS CLF-C02",
    service: "Hardening Linux, Redes Zero-Trust & Check-up AWS",
    unlockDay: 44,
    dayRanges: [[1, 44]],
    prerequisites: [],
    description: "Auditar servidores Linux, redes e contas AWS iniciantes corrigindo portas expostas, acessos sem MFA, buckets públicos e desperdícios de fatura.",
    deliverables: [
      "Diagnóstico de exposição de rede & firewall (Antes x Depois)",
      "Hardening SSH/UFW em servidores Linux + monitoramento",
      "Check-up inicial de segurança e custos na AWS (VPC, IAM, S3, Budgets)",
    ],
    confirmations: [
      "Aprovação na AWS CLF-C02 (ou 80%+ consistente nos simulados oficiais).",
      "Projeto 1 (NovaPay Zero-Trust) publicado no GitHub com página visual Antes x Depois.",
      "Vídeo demo de 60s explicando a redução de risco em linguagem clara para gestores.",
    ],
  },
  {
    id: "m2",
    title: "M2 · Terraform, Docker/K8s & DevSecOps",
    service: "Infraestrutura AWS como Código & Esteira 'Porteira Fechada'",
    unlockDay: 62,
    dayRanges: [[45, 62]],
    prerequisites: ["m1"],
    description: "Padronizar infraestrutura segura na AWS com Terraform, endurecer containers Docker/Kubernetes e implantar gates automáticos de segurança no GitHub Actions.",
    deliverables: [
      "Módulos Terraform AWS seguros (VPC privada, RDS criptografado, S3 privado)",
      "Dockerfile Multi-Stage non-root + manifesto Kubernetes básico",
      "Pipeline GitHub Actions com Checkov, Trivy e Bandit travando PR vulnerável",
    ],
    confirmations: [
      "Checkov e Trivy rodando automaticamente no GitHub Actions sem erros críticos.",
      "Evidência real de um Pull Request inseguro bloqueado e outro corrigido aprovado.",
      "Projeto 2 publicado com documentação técnica e vitrine visual executiva.",
    ],
  },
  {
    id: "m3",
    title: "M3 · Automação Python & Auditoria Cloud (CSPM)",
    service: "Auditoria Automatizada IAM/S3/CloudTrail com Nota de Saúde",
    unlockDay: 71,
    dayRanges: [[63, 71]],
    prerequisites: ["m1", "m2"],
    description: "Entregar auditorias rápidas e recorrentes de conformidade CIS Benchmark e LGPD via scripts Python com relatório executivo visual para diretoria.",
    deliverables: [
      "Script/CLI Python auditando IAM, S3 e CloudTrail sob regras CIS/LGPD",
      "Dashboard HTML gerado em 1 clique com Nota de Saúde (0 a 100)",
      "Plano de remediação priorizado para times técnicos e sócios",
    ],
    confirmations: [
      "Projeto 3 (Mini-CSPM em Python) publicado com suíte de testes automatizados passando.",
      "Demonstração visual Antes (42/100) x Depois (94/100) gravada em vídeo de 60s.",
      "Perfil na Upwork estruturado em inglês com os 3 estudos de caso visuais.",
    ],
  },
  {
    id: "m4",
    title: "M4 · AWS SAA-C03, Arquitetura Segura & IA Security",
    service: "Consultoria de Arquitetura AWS (Well-Architected, STRIDE & LGPD/IA)",
    unlockDay: 92,
    dayRanges: [[72, 92]],
    prerequisites: ["m1", "m2", "m3"],
    description: "Conduzir revisões formais de arquitetura em nuvem (ARB), modelagem de ameaças STRIDE e desenho de arquiteturas seguras para sistemas críticos e IA Corporativa.",
    deliverables: [
      "Revisão AWS Well-Architected Multi-AZ (Segurança, Resiliência e FinOps)",
      "Matriz de Modelagem de Ameaças STRIDE + Guardrails de IA/LGPD",
      "ADR Executivo (Segurança x Custo x Prazo) pronto para apresentação à diretoria",
    ],
    confirmations: [
      "Aprovação na AWS Solutions Architect Associate (SAA-C03) com badge verificado.",
      "Projeto 4 Capstone (Comitê ARB + STRIDE + IA Security) publicado em PT/EN.",
      "Apresentação executiva de 90s gravada e portfólio completo fixado no GitHub/LinkedIn.",
    ],
  },
];
