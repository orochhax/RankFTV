import type { StudyProject } from "./study-projects";

const cyberDownload = (slug: string, label: string, description: string) => ({
  label,
  description,
  href: `/evolution/cyber-projects/${slug}/${label}`,
});

export const cyberStudyProjects: StudyProject[] = [
  {
    slug: "cyber-novapay-zero-trust",
    code: "C1",
    date: "Fase 1 · Pós-Redes, Linux & AWS CLF-C02",
    title: "Blindagem de Rede & Diagnóstico Zero-Trust na Nuvem (NovaPay)",
    summary: "Diagnóstico completo de uma rede corporativa exposta, redesenho Zero-Trust em Amazon VPC (subnets públicas/privadas, Security Groups, NACLs), hardening de servidor Linux e página visual 'Antes x Depois' para gestores.",
    clientShowcase: {
      commercialTitle: "Blindagem de Rede na Nuvem — Fechando Portas Abertas e Protegendo o Banco de Dados",
      painSolved: "Muitas empresas colocam seus sistemas e bancos de dados na nuvem com portas administrativas abertas para a internet inteira, ficando a um clique de invasão ou sequestro de dados (ransomware).",
      businessImpact: "Antes: banco de dados e acesso administrativo expostos para qualquer IP do mundo (risco crítico de invasão e multa LGPD). Depois: acesso administrativo trancado, banco 100% invisível na internet e tráfego filtrado por camadas.",
      visualDemo: "Página interativa 'Antes x Depois' com semáforo de risco (vermelho -> verde), diagrama limpo de rede legível por leigos + vídeo de 60s explicando o risco eliminado sem tecniquês.",
      seriesNote: "Projeto 1/4 · Série NovaPay Cloud Security — estabelece a fundação de rede segura que receberá IaC, auditoria Python e IA nos próximos marcos.",
    },
    scenario: "Em 73% das vagas técnicas de Cloud e Segurança analisadas, o primeiro teste real é saber enxergar erros de rede e exposição (CIDR, VPC, firewall, SSH). A fintech fictícia NovaPay subiu seu MVP às pressas na AWS colocando aplicação, SSH root e banco de dados na mesma rede pública com regras 0.0.0.0/0.",
    objective: "Auditar a topologia atual e as regras de firewall fornecidas, projetar a arquitetura alvo Zero-Trust em Amazon VPC (subnets públicas e privadas, NAT Gateway, Security Groups granulares e NACLs), endurecer a configuração SSH/firewall do servidor Linux e entregar uma vitrine visual clara para recrutadores e gestores não-técnicos.",
    tools: ["Amazon VPC (Subnets, Route Tables, SG, NACL)", "Linux Hardening (SSH / UFW)", "Wireshark / TCP-IP", "Draw.io / Mermaid", "HTML / CSS (Vitrine Visual)"],
    skills: ["Arquitetura Zero-Trust & VPC", "Segurança de Redes TCP/IP", "Hardening Linux & SSH", "Security Groups & NACLs", "Comunicação Executiva de Risco"],
    downloads: [
      cyberDownload("cyber-novapay-zero-trust", "topologia_atual_novapay.json", "Inventário fictício da arquitetura atual da NovaPay (VPC, subnets, instâncias, banco exposto e portas abertas)."),
      cyberDownload("cyber-novapay-zero-trust", "regras_firewall_atuais.csv", "Tabela de regras atuais de entrada/saída com brechas críticas (0.0.0.0/0 nas portas 22, 3306 e 5432)."),
      cyberDownload("cyber-novapay-zero-trust", "sshd_config_producao.conf", "Arquivo de configuração SSH vulnerável extraído do servidor Linux de aplicação."),
      cyberDownload("cyber-novapay-zero-trust", "checklist_zero_trust.json", "Critérios de auditoria Zero-Trust e impacto de negócio (LGPD/disponibilidade) por achado."),
    ],
    steps: [
      {
        title: "1. Auditoria da Exposição Atual (Diagnóstico)",
        items: [
          "Ler os arquivos topologia_atual_novapay.json e regras_firewall_atuais.csv identificando todos os pontos abertos para 0.0.0.0/0.",
          "Classificar cada vulnerabilidade por gravidade (Crítico / Alto / Médio) e explicar em 1 frase o que um invasor conseguiria fazer.",
          "Inspecionar sshd_config_producao.conf anotando falhas de acesso remoto (login root, senha habilitada, ausência de chaves).",
        ],
      },
      {
        title: "2. Desenho da Arquitetura Alvo Zero-Trust (AWS VPC)",
        items: [
          "Separar a VPC em CIDR organizado com subnets públicas (apenas Load Balancer/NAT) e subnets privadas (aplicação e banco de dados).",
          "Definir Security Groups encadeados por origem (o banco aceita conexões SOMENTE do Security Group da aplicação, nunca da internet).",
          "Documentar Route Tables, NACLs de contorno e acesso administrativo seguro via AWS Systems Manager (Session Manager) sem expor porta 22.",
        ],
      },
      {
        title: "3. Hardening Linux & Runbook de Operação",
        items: [
          "Gerar o arquivo sshd_config_endurecido.conf (PermitRootLogin no, PasswordAuthentication no, chaves Ed25519, MaxAuthTries 3).",
          "Escrever script/regras de firewall UFW padrão 'default deny incoming' liberando apenas tráfego estritamente necessário.",
          "Documentar um runbook curto de verificação contínua aproveitando sua prática de NOC.",
        ],
      },
      {
        title: "4. Vitrine Visual 'Antes x Depois' & Vídeo de 60s",
        items: [
          "Construir uma página HTML limpa (ou dashboard estático publicado no GitHub Pages/Vercel) mostrando o Antes (vermelho) x Depois (verde) com diagrama legível por leigos.",
          "Traduzir cada melhoria técnica em impacto de negócio (risco de vazamento LGPD evitado e continuidade operacional).",
          "Gravar vídeo demo de 60 segundos narrando o caso e publicar no GitHub e LinkedIn.",
        ],
      },
    ],
    deliverables: [
      "Relatório de Diagnóstico Técnico & Mapa de Riscos (Markdown)",
      "Diagrama Comparativo Antes x Depois (VPC Zero-Trust)",
      "Arquivos corrigidos (regras de Security Groups, UFW e sshd_config)",
      "Página Visual Executiva (Camada Cliente para leigos/recrutadores)",
      "README completo no GitHub + vídeo demo de 60s",
    ],
    acceptance: [
      "Zero portas administrativas (22/3389) ou de banco de dados (3306/5432) abertas para 0.0.0.0/0 na arquitetura corrigida.",
      "Banco de dados isolado em subnet privada aceitando tráfego exclusivamente do Security Group da camada de aplicação.",
      "Arquivo sshd_config corrigido bloqueia login de root e autenticação por senha.",
      "Uma pessoa não-técnica entende em menos de 60 segundos na página visual qual era o perigo e como foi resolvido.",
    ],
    linkedin: [
      "Como identificar e corrigir os 5 erros de rede mais perigosos em contas AWS iniciantes",
      "Antes x Depois: tirando banco de dados e SSH da internet com arquitetura Zero-Trust em VPC",
      "Demonstração visual de 60s feita para gestores e recrutadores entenderem segurança sem tecniquês",
      "Repositório completo com diagramas e arquivos de hardening no GitHub",
    ],
  },
  {
    slug: "cyber-devsecops-porteira",
    code: "C2",
    date: "Fase 2 · Pós-Terraform, Docker/K8s & GitHub Actions",
    title: "Infraestrutura Blindada como Código (IaC) & Esteira DevSecOps 'Porteira Fechada'",
    summary: "Infraestrutura AWS modular em Terraform, container Docker multi-stage endurecido (non-root) e esteira automatizada no GitHub Actions com Checkov, Trivy e Bandit que bloqueia deploys inseguros antes de ir para produção.",
    clientShowcase: {
      commercialTitle: "Esteira 'Porteira Fechada' — Bloqueio Automático de Falhas Antes de Ir ao Ar",
      painSolved: "Mesmo times experientes acabam subindo por acidente uma senha no código, um servidor sem proteção ou um arquivo público na nuvem na correria de uma entrega.",
      businessImpact: "Antes: segurança dependia de revisão manual demorada (e falhava sob pressão). Depois: um 'guarda digital' automático testa infraestrutura, container e código em segundos e barra qualquer erro crítico antes da publicação.",
      visualDemo: "Página/README visual com comparativo real de 2 Pull Requests: (1) PR vulnerável barrado automaticamente em vermelho com motivo claro, e (2) PR corrigido aprovado em verde + vídeo de 60s da esteira travando o deploy ao vivo.",
      seriesNote: "Projeto 2/4 · Série NovaPay Cloud Security — transforma a arquitetura do Projeto 1 em código reproduzível (Terraform) protegido por DevSecOps.",
    },
    scenario: "CI/CD & DevSecOps (61%), Terraform/IaC (61%) e Docker/Kubernetes (61%) são o núcleo técnico dominante das vagas do Caminho 1. A NovaPay sofreu um incidente após um desenvolvedor subir um bucket S3 público e uma chave de API em texto aberto no repositório.",
    objective: "Refatorar a infraestrutura insegura em módulos limpos de Terraform para AWS, construir um Dockerfile multi-stage sem privilégio root (com manifesto Kubernetes básico) e configurar uma pipeline no GitHub Actions rodando Checkov (IaC), Trivy (containers) e Bandit (SAST) como gate obrigatório de merge.",
    tools: ["Terraform (AWS HCL)", "Docker Multi-Stage & Kubernetes", "GitHub Actions (CI/CD)", "Checkov (IaC Security)", "Trivy (Container Scan)", "Bandit (Python SAST)"],
    skills: ["Terraform & Infraestrutura como Código", "DevSecOps & Security Gates", "Docker Hardening & Kubernetes", "GitHub Actions CI/CD", "Prevenção de Vazamento de Segredos"],
    downloads: [
      cyberDownload("cyber-devsecops-porteira", "infra_insegura.tf", "Código Terraform propositalmente vulnerável (RDS público sem criptografia, S3 aberto, SG 0.0.0.0/0 e segredo hardcoded)."),
      cyberDownload("cyber-devsecops-porteira", "Dockerfile.raw", "Dockerfile inseguro rodando como root, usando imagem pesada :latest e expondo credencial em variável ENV."),
      cyberDownload("cyber-devsecops-porteira", "github_actions_raw.yml", "Workflow inicial de deploy direto sem nenhuma etapa de validação ou scanner de segurança."),
      cyberDownload("cyber-devsecops-porteira", "politicas_gate_devsecops.json", "Regras de bloqueio obrigatório (Severidade CRITICAL/HIGH) para aprovação de Pull Requests."),
    ],
    steps: [
      {
        title: "1. Infraestrutura Segura como Código (Terraform AWS)",
        items: [
          "Auditar infra_insegura.tf listando cada falha de segurança (publicly_accessible, ausência de KMS/encryption, ACL pública e credenciais fixas).",
          "Reescrever o Terraform de forma modular: VPC privada, RDS privado e criptografado, S3 com Public Access Block + SSE e IAM Role de menor privilégio.",
          "Validar sintaxe e formatação com terraform fmt e terraform validate (sem precisar gastar nada na AWS).",
        ],
      },
      {
        title: "2. Container Hardening (Docker + Kubernetes)",
        items: [
          "Substituir Dockerfile.raw por um Dockerfile multi-stage com imagem slim pinada por versão e usuário não-root dedicado.",
          "Remover quaisquer segredos de variáveis ENV/build args e configurar .dockerignore enxuto.",
          "Adicionar manifesto Kubernetes básico (Deployment + SecurityContext: runAsNonRoot, readOnlyRootFilesystem, drop ALL capabilities).",
        ],
      },
      {
        title: "3. Esteira DevSecOps no GitHub Actions ('Porteira Fechada')",
        items: [
          "Criar workflow acionado em Pull Request e push rodando 3 scanners gratuitos: Checkov (Terraform), Trivy (imagem Docker/config) e Bandit (código Python).",
          "Configurar o job para falhar (exit code != 0) sempre que encontrar vulnerabilidade HIGH ou CRITICAL.",
          "Abrir um PR de teste com falha proposital, capturar a evidência do bloqueio automático e depois corrigir até todos os checks ficarem verdes.",
        ],
      },
      {
        title: "4. Vitrine Executiva & Demonstração Visual",
        items: [
          "Criar painel/página visual no README/GitHub Pages mostrando o fluxo 'Código -> Guarda Digital (Checkov/Trivy/Bandit) -> Produção Segura'.",
          "Explicar em linguagem de negócio quanto custa corrigir uma falha antes do deploy versus após um vazamento.",
          "Gravar vídeo de 60s mostrando o PR sendo barrado e depois liberado, e publicar no LinkedIn.",
        ],
      },
    ],
    deliverables: [
      "Módulos Terraform AWS validados e livres de alertas críticos no Checkov",
      "Dockerfile Multi-Stage non-root + Manifesto Kubernetes com SecurityContext",
      "Workflow .github/workflows/devsecops-gate.yml funcional",
      "Evidências visuais (prints/página) de PR bloqueado x PR aprovado",
      "README executivo + vídeo demo de 60s",
    ],
    acceptance: [
      "Checkov aprova 100% dos recursos críticos do Terraform refatorado sem falhas HIGH/CRITICAL.",
      "Imagem Docker executa com usuário não-root e sem credenciais hardcoded.",
      "Pull Request com configuração vulnerável falha automaticamente no GitHub Actions.",
      "Pull Request corrigido passa em todos os gates (Terraform + Container + SAST) com status verde.",
    ],
    linkedin: [
      "Shift-Left na prática: como impedir falhas críticas de nuvem antes mesmo do merge no GitHub",
      "Terraform + Docker non-root + Checkov/Trivy/Bandit: construindo uma esteira DevSecOps gratuita",
      "Vídeo de 60s: testando um deploy vulnerável sendo barrado automaticamente",
      "Link do repositório e checklist de políticas DevSecOps",
    ],
  },
  {
    slug: "cyber-auditor-cspm-python",
    code: "C3",
    date: "Fase 2 · Pós-Python de Segurança & Automação",
    title: "Auditor Automático de Segurança Cloud & IAM (Mini-CSPM em Python)",
    summary: "Ferramenta CLI em Python que audita políticas IAM, buckets S3 e logs do CloudTrail com base em regras CIS Benchmark/LGPD, calcula uma Nota de Saúde da Nuvem (0 a 100) e gera dashboard HTML executivo em 1 clique.",
    clientShowcase: {
      commercialTitle: "Check-up Automático da Nuvem — Nota de Saúde (0 a 100) em 1 Clique para a Diretoria",
      painSolved: "Conforme a empresa cresce na AWS, acumulam-se ex-funcionários ainda com acesso, chaves de administrador esquecidas há meses e pastas de arquivos públicas que ninguém percebe até acontecer um vazamento.",
      businessImpact: "Antes: auditoria manual levava dias olhando telas técnicas e gerava relatórios incompreensíveis. Depois: em segundos o robô varre tudo, dá uma nota clara (ex.: 42/100 -> 94/100) e entrega o Top 5 de correções urgentes.",
      visualDemo: "Dashboard HTML estático gerado pelo próprio script em 1 clique mostrando velocímetro/nota de saúde 'Antes (42/100)' vs. 'Depois (94/100)', cards de risco traduzidos em português simples + vídeo de 60s rodando o comando no terminal e abrindo o painel.",
      seriesNote: "Projeto 3/4 · Série NovaPay Cloud Security — adiciona visibilidade contínua (CSPM) sobre identidade, dados e logs da operação.",
    },
    scenario: "Automação em Python (48% das vagas), IAM/Zero-Trust (65%) e CSPM/Observabilidade (35%) diferenciam analistas reativos de engenheiros de segurança. A diretoria da NovaPay precisa auditar sua conta AWS antes de assinar contrato com um banco parceiro exigindo conformidade CIS Benchmark e LGPD.",
    objective: "Desenvolver uma ferramenta CLI limpa e testável em Python (compatível com snapshots JSON locais e extensível para Boto3) que aplica 10 verificações CIS/LGPD em IAM, S3 e CloudTrail, pontua a postura de segurança de 0 a 100 e gera automaticamente um relatório visual HTML para gestores e JSON para times técnicos.",
    tools: ["Python 3 (json, argparse, datetime, pathlib)", "Testes Automatizados (unittest / pytest)", "CIS AWS Benchmark & LGPD", "HTML / CSS (Gerador de Dashboard)", "AWS IAM / S3 / CloudTrail (Schemas)"],
    skills: ["Python para Segurança & Automação", "Auditoria IAM & Least Privilege", "CSPM & CIS Benchmark", "Análise de Logs CloudTrail", "Reporting Executivo de Segurança"],
    downloads: [
      cyberDownload("cyber-auditor-cspm-python", "iam_usuarios_politicas.json", "Dump fictício de usuários, chaves de acesso, status de MFA e políticas IAM (com curingas '*:*' e chaves > 90 dias)."),
      cyberDownload("cyber-auditor-cspm-python", "s3_buckets_audit.json", "Configuração sintética de buckets S3 (acesso público, ausência de criptografia e versionamento desligado)."),
      cyberDownload("cyber-auditor-cspm-python", "cloudtrail_anomalias.json", "Recorte fictício de eventos CloudTrail (ConsoleLogin sem MFA, DeleteTrail e criação de AccessKey fora de padrão)."),
      cyberDownload("cyber-auditor-cspm-python", "cis_regras_score.json", "Catálogo das 10 regras CIS/LGPD com pesos de pontuação, severidade e tradução de impacto para leigos."),
    ],
    steps: [
      {
        title: "1. Motor de Regras CIS Benchmark / LGPD em Python",
        items: [
          "Carregar os 3 arquivos JSON com tratamento robusto de erros e estrutura modular de funções.",
          "Implementar as 10 verificações: Root sem MFA, políticas Action:'*' / Resource:'*', chaves antigas > 90 dias, usuários inativos, buckets S3 públicos/sem criptografia e eventos suspeitos no CloudTrail.",
          "Calcular o Score de Saúde de 0 a 100 descontando pesos conforme severidade (Crítico, Alto, Médio).",
        ],
      },
      {
        title: "2. Interface CLI Profissional & Testes Automatizados",
        items: [
          "Usar argparse para aceitar argumentos (--iam, --s3, --cloudtrail, --out-html, --out-json).",
          "Escrever testes automatizados validando que o auditor detecta cada risco crítico e sobe a nota para >= 90 com os dados corrigidos.",
          "Documentar como conectar facilmente o mesmo motor à conta real via AWS SDK (Boto3) em modo somente-leitura.",
        ],
      },
      {
        title: "3. Gerador de Dashboard HTML Executivo em 1 Clique",
        items: [
          "Fazer o script Python gerar um arquivo relatorio_saude_cloud.html autocontido e bonito (sem depender de servidor).",
          "Exibir Nota de Saúde (0 a 100), semáforo por categoria (Identidade, Dados S3, Auditoria) e Top 5 ações priorizadas em linguagem de negócio.",
          "Criar um segundo conjunto de JSONs corrigidos para demonstrar a evolução visual de ~42/100 para >= 94/100.",
        ],
      },
      {
        title: "4. Publicação & Demo para Recrutadores",
        items: [
          "Publicar o dashboard HTML de demonstração (GitHub Pages/Vercel) ou prints de alta nitidez no README.",
          "Gravar vídeo de 60s rodando o CLI no terminal e abrindo o relatório visual na tela.",
          "Publicar no LinkedIn destacando a ponte entre automação técnica e visão de negócio.",
        ],
      },
    ],
    deliverables: [
      "Pacote/CLI Python modular com argparse e zero dependências pesadas",
      "Suíte de testes automatizados passando 100%",
      "Gerador automático de relatório HTML executivo + saída JSON técnica",
      "Comparativo visual Antes (ambiente vulnerável) x Depois (ambiente corrigido)",
      "README claro com instruções de uso e vídeo de 60s",
    ],
    acceptance: [
      "Execução via linha de comando processa todos os arquivos sintéticos sem erros e gera os relatórios HTML e JSON.",
      "Detecta 100% dos achados críticos injetados (root sem MFA, '*:*', chave > 90d, S3 público e DeleteTrail).",
      "Testes automatizados validam cenários vulneráveis, corrigidos e tratamento de arquivo malformado.",
      "Relatório HTML gerado traduz cada falha técnica em impacto compreensível por um gestor leigo.",
    ],
    linkedin: [
      "Por que entregáveis técnicos precisam falar a língua da diretoria: criei um Mini-CSPM em Python com Nota de Saúde (0–100)",
      "Automatizando auditoria IAM, S3 e CloudTrail (CIS Benchmark + LGPD) com Python puro",
      "Demonstração em 60s: de um ambiente nota 42/100 para 94/100 com plano de ação claro",
      "Código aberto, testes e exemplo de dashboard HTML no GitHub",
    ],
  },
  {
    slug: "cyber-arquitetura-ia-arb",
    code: "C4",
    date: "Fase 3 · Capstone Pós-AWS SAA-C03 (Visão Arquiteto)",
    title: "Arquitetura Segura de Nuvem & IA Corporativa (Comitê ARB + STRIDE)",
    summary: "Projeto Capstone nível Arquiteto de Segurança: revisão formal de arquitetura (ARB), Modelagem de Ameaças STRIDE, desenho AWS Multi-AZ Well-Architected com guardrails de IA/LGPD, ADR executivo e apresentação interativa para CEO/CTO.",
    clientShowcase: {
      commercialTitle: "Aprovação Segura de Nuvem & IA — Equilibrando Inovação, LGPD e Custo Controlado",
      painSolved: "Diretores querem lançar recursos com IA e sistemas críticos rapidamente na AWS, mas projetos travam por medo de vazamento de dados pessoais (LGPD), ataques de Prompt Injection ou faturas imprevisíveis.",
      businessImpact: "Antes: impasse entre 'subir inseguro' ou 'cancelar o projeto'. Depois: arquitetura AWS Multi-AZ blindada com guardrails automáticos de privacidade, risco mapeado e orçamento previsível — liberando o lançamento com segurança.",
      visualDemo: "Página executiva interativa simulando uma apresentação real ao Comitê de Arquitetura (ARB): diagrama Multi-AZ limpo, matriz de trade-off (Segurança x Custo x Prazo), veredito visual e vídeo executivo de 90s apresentando como Arquiteto de Segurança.",
      seriesNote: "Projeto 4/4 (Capstone) · Série NovaPay Cloud Security — une AWS SAA-C03, Arquitetura de Segurança e AI Security (presente em 26% das 46 vagas reais).",
    },
    scenario: "Sua meta de longo prazo é Arquitetura de Segurança / Solutions Architect — exatamente onde segurança, nuvem AWS (SAA-C03) e comunicação com liderança se encontram. O CEO e o CTO da NovaPay querem lançar em 30 dias um módulo de atendimento e análise financeira com IA na AWS e pediram seu parecer oficial no Comitê de Arquitetura (ARB).",
    objective: "Conduzir uma revisão completa de arquitetura corporativa: auditar a proposta inicial, executar Modelagem de Ameaças (STRIDE) cobrindo infraestrutura AWS e riscos de IA Generativa (vazamento de PII/LGPD e Prompt Injection), desenhar a arquitetura alvo Multi-AZ alinhada ao AWS Well-Architected Framework, redigir o ADR executivo e criar uma apresentação visual de alto nível.",
    tools: ["AWS Well-Architected Framework", "Modelagem de Ameaças (STRIDE)", "ADR (Architecture Decision Record)", "OWASP LLM / LGPD Guardrails", "Draw.io / Mermaid + Página Executiva"],
    skills: ["Arquitetura de Segurança AWS (SAA-C03)", "Modelagem de Ameaças STRIDE", "AI / GenAI Security & LGPD", "Decisão Arquitetural (ADR) & FinOps", "Comunicação Executiva (Comitê ARB)"],
    downloads: [
      cyberDownload("cyber-arquitetura-ia-arb", "briefing_ceo_cto_novapay.md", "Briefing de negócio da diretoria com metas de prazo, orçamento mensal na AWS e restrições regulatórias LGPD."),
      cyberDownload("cyber-arquitetura-ia-arb", "arquitetura_proposta_raw.json", "Proposta técnica inicial da equipe dev contendo pontos únicos de falha, chaves expostas e envio de PII sem filtro para LLM."),
      cyberDownload("cyber-arquitetura-ia-arb", "inventario_dados_lgpd_ia.csv", "Classificação dos dados manipulados (CPF, renda, extrato, contratos) com nível de sensibilidade e impacto financeiro."),
      cyberDownload("cyber-arquitetura-ia-arb", "template_adr_stride.md", "Modelo estruturado de Registro de Decisão de Arquitetura (ADR) e tabela de ameaças STRIDE + IA."),
    ],
    steps: [
      {
        title: "1. Revisão Crítica & Modelagem de Ameaças (STRIDE + IA)",
        items: [
          "Ler o briefing do CEO/CTO e a arquitetura_proposta_raw.json mapeando falhas de resiliência (Single-AZ), segurança e custo.",
          "Construir matriz STRIDE completa (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege) incluindo riscos de IA (Prompt Injection e vazamento de dados pessoais).",
          "Vincular cada ameaça ao dado sensível afetado no inventario_dados_lgpd_ia.csv.",
        ],
      },
      {
        title: "2. Desenho da Arquitetura Alvo AWS Multi-AZ (Well-Architected)",
        items: [
          "Projetar a arquitetura resiliente: CloudFront + AWS WAF -> ALB Multi-AZ -> ECS/EC2 em subnets privadas -> RDS Multi-AZ criptografado (KMS) + Secrets Manager.",
          "Inserir camada de Guardrail de Privacidade antes da chamada à LLM (mascaramento automático de CPF/cartão/e-mail + trilha de auditoria no CloudWatch/CloudTrail).",
          "Incluir controles de FinOps (AWS Budgets, teto de chamadas de IA, S3 Lifecycle e dimensionamento realista dentro do orçamento do CFO).",
        ],
      },
      {
        title: "3. ADR Executivo & Parecer do Comitê ARB",
        items: [
          "Escrever o documento ADR-001 comparando 3 opções (Op. A: proposta original insegura; Op. B: arquitetura ultra-cara fora do prazo; Op. C: arquitetura recomendada equilibrada).",
          "Emitir parecer formal 'Aprovado com Condições Bloqueantes' dividido em Fase 1 (obrigatório antes do Go-Live) e Fase 2 (30 dias pós-lançamento).",
          "Revisar clareza de texto em português e incluir resumo executivo em inglês (Executive Summary).",
        ],
      },
      {
        title: "4. Apresentação Executiva Interativa & Vídeo Capstone (90s)",
        items: [
          "Montar página web/apresentação visual interativa simulando o material levado à reunião de diretoria.",
          "Gravar apresentação de 90 segundos explicando o trade-off Segurança x Custo x Velocidade com postura de Arquiteto de Segurança.",
          "Publicar o Capstone completo no GitHub e fixar os 4 projetos da Série NovaPay no topo do perfil.",
        ],
      },
    ],
    deliverables: [
      "Matriz STRIDE Completa (Cloud AWS + IA Generativa / LGPD)",
      "Diagrama de Arquitetura AWS Multi-AZ (Well-Architected)",
      "ADR-001 Executivo com Análise de Trade-offs (Segurança x Custo x Prazo)",
      "Página Executiva Interativa do Comitê ARB (PT-BR + Executive Summary EN)",
      "Vídeo de apresentação executiva de 90s + Portfólio Capstone no GitHub",
    ],
    acceptance: [
      "Todas as 6 categorias do STRIDE + pelo menos 2 riscos específicos de IA/LGPD possuem controles técnicos concretos na arquitetura alvo.",
      "Arquitetura AWS elimina pontos únicos de falha (Multi-AZ), protege borda (WAF), isola dados (subnets privadas + KMS) e controla custos (FinOps).",
      "ADR justifica tecnicamente e financeiramente a recomendação dentro do orçamento do briefing.",
      "Apresentação visual permite que um CEO/recrutador leigo compreenda o valor do trabalho em até 90 segundos.",
    ],
    linkedin: [
      "O papel do Arquiteto de Segurança não é dizer 'não' — é viabilizar projetos críticos na nuvem sem vazar dados",
      "Projeto Capstone pós-AWS SAA-C03: revisão de arquitetura (ARB) com STRIDE e guardrails LGPD para IA Corporativa",
      "Vídeo executivo de 90s apresentando a decisão Segurança x Custo x Velocidade",
      "Portfólio completo da série NovaPay Cloud Security (4 projetos) disponível no GitHub",
    ],
  },
];

export const getCyberStudyProject = (slug: string) => cyberStudyProjects.find((project) => project.slug === slug);
