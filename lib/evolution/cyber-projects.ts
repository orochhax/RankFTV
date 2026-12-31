import type { StudyProject } from "./types";
import { cyberStudyProjects2027 } from "./cyber-projects-2027";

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
    summary: "Diagnóstico externo (Nmap + CVSS) de uma rede corporativa exposta, redesenho Zero-Trust em Amazon VPC, hardening Linux, plano de Resposta a Incidentes (NIST SP 800-61 / MITRE ATT&CK) e vitrine visual 'Antes x Depois' para gestores leigos.",
    clientShowcase: {
      commercialTitle: "Blindagem de Rede na Nuvem — Fechando Portas Abertas e Protegendo o Banco de Dados",
      painSolved: "Muitas empresas sobem sistemas e bancos na nuvem com portas administrativas abertas para a internet inteira, ficando a um clique de invasão ou sequestro de dados (ransomware).",
      businessImpact: "Antes: 5 portas críticas abertas ao mundo (risco CVSS 9.8, invasão e multa LGPD) e zero plano de reação. Depois: banco 100% invisível na internet, acesso administrativo sem porta 22 e plano visual de resposta a incidentes pronto em 4 etapas.",
      visualDemo: "Página interativa 'Antes x Depois' com semáforo de risco (vermelho -> verde), contador de portas críticas fechadas (5 -> 0), linha do tempo simples de reação a ataques legível por leigos + vídeo de 60s para LinkedIn explicando os ganhos sem tecniquês.",
      seriesNote: "Projeto 1/4 · Série NovaPay Cloud Security — cobre Redes, Nmap/CVSS (50x), Hardening Linux, Zero-Trust VPC e Resposta a Incidentes NIST/MITRE (52x).",
    },
    scenario: "Em 73% das vagas técnicas de Cloud e Segurança analisadas, o primeiro teste real é saber enxergar erros de rede/exposição (Nmap, CVSS, CIDR, VPC, SSH) e reagir a incidentes. A fintech fictícia NovaPay subiu seu MVP às pressas na AWS colocando aplicação, SSH root, Telnet, Redis e banco de dados na mesma rede pública com regras 0.0.0.0/0.",
    objective: "Auditar o scan Nmap e as regras de firewall fornecidas (priorizando por CVSS/MITRE ATT&CK), projetar a arquitetura alvo Zero-Trust em Amazon VPC, endurecer o servidor Linux, escrever o runbook de Resposta a Incidentes (NIST SP 800-61) e entregar uma vitrine visual clara mostrando os ganhos de negócio para recrutadores e gestores leigos.",
    tools: ["Amazon VPC (Subnets, SG, NACL)", "Nmap / CVSS & Wireshark", "Linux Hardening (SSH / UFW)", "NIST SP 800-61 & MITRE ATT&CK", "HTML / CSS (Vitrine Visual LinkedIn)"],
    skills: ["Arquitetura Zero-Trust & VPC", "Gestão de Vulns (Nmap/CVSS)", "Hardening Linux & SSH", "Resposta a Incidentes (NIST/MITRE)", "Comunicação Executiva de Risco"],
    downloads: [
      cyberDownload("cyber-novapay-zero-trust", "topologia_atual_novapay.json", "Inventário fictício da arquitetura atual da NovaPay (VPC, subnets, instâncias, banco exposto e portas abertas)."),
      cyberDownload("cyber-novapay-zero-trust", "regras_firewall_atuais.csv", "Tabela de regras atuais de entrada/saída com brechas críticas (0.0.0.0/0 nas portas 22, 3306 e 5432)."),
      cyberDownload("cyber-novapay-zero-trust", "nmap_scan_externo_novapay.txt", "Saída sintética de Nmap (-sS -sV) com portas 22/23/445/5432/6379 expostas, notas CVSS v3.1 e táticas MITRE ATT&CK."),
      cyberDownload("cyber-novapay-zero-trust", "sshd_config_producao.conf", "Arquivo de configuração SSH vulnerável extraído do servidor Linux de aplicação."),
      cyberDownload("cyber-novapay-zero-trust", "checklist_zero_trust.json", "Critérios de auditoria Zero-Trust e impacto de negócio (LGPD/disponibilidade) por achado."),
    ],
    steps: [
      {
        title: "1. Auditoria da Exposição Atual (Nmap + CVSS + Firewall)",
        items: [
          "Ler topologia_atual_novapay.json, regras_firewall_atuais.csv e nmap_scan_externo_novapay.txt identificando todas as portas abertas em 0.0.0.0/0.",
          "Priorizar cada achado por CVSS (Crítico 9.0+ / Alto 7.0+) + tática MITRE ATT&CK e explicar em 1 frase simples o estrago que um invasor faria.",
          "Inspecionar sshd_config_producao.conf anotando falhas de acesso remoto (login root, senha habilitada, ausência de chaves).",
        ],
      },
      {
        title: "2. Desenho da Arquitetura Alvo Zero-Trust (AWS VPC)",
        items: [
          "Separar a VPC em CIDR organizado com subnets públicas (apenas Load Balancer/NAT) e subnets privadas (aplicação, Redis e banco de dados).",
          "Definir Security Groups encadeados por origem (o banco aceita conexões SOMENTE do Security Group da aplicação, nunca da internet).",
          "Documentar Route Tables, NACLs de contorno e acesso administrativo seguro via AWS Systems Manager (Session Manager) sem expor porta 22.",
        ],
      },
      {
        title: "3. Hardening Linux & Playbook NIST SP 800-61",
        items: [
          "Gerar o arquivo sshd_config_endurecido.conf (PermitRootLogin no, PasswordAuthentication no, chaves Ed25519, MaxAuthTries 3) e regras UFW default-deny.",
          "Escrever um mini-playbook de Resposta a Incidentes nas 4 fases do NIST SP 800-61 (Preparação, Detecção, Contenção/Erradicação e Pós-Incidente).",
          "Traduzir cada ação do runbook em benefícios claros para continuidade do negócio aproveitando sua prática de NOC 24/7.",
        ],
      },
      {
        title: "4. Vitrine Visual 'Antes x Depois' para Leigos & Post LinkedIn",
        items: [
          "Construir página HTML limpa (GitHub Pages/Vercel) com cartões Antes (vermelho) x Depois (verde), placar de risco CVSS e diagrama fácil para leigos.",
          "Incluir bloco 'Por que isso importa para a empresa' (evita parada do site, ransomware e multa LGPD) sem jargão técnico.",
          "Gravar vídeo demo de 60s navegando pela página visual e publicar no GitHub e LinkedIn.",
        ],
      },
    ],
    deliverables: [
      "Relatório de Diagnóstico Nmap/CVSS + Mapeamento MITRE ATT&CK",
      "Diagrama Comparativo Antes x Depois (VPC Zero-Trust)",
      "Arquivos corrigidos (Security Groups, UFW, sshd_config) + Playbook NIST SP 800-61",
      "Página Visual Executiva (Camada Cliente explicando ganhos para leigos/recrutadores)",
      "README completo no GitHub + vídeo demo de 60s para LinkedIn",
    ],
    acceptance: [
      "Zero portas administrativas (22/3389) ou de banco de dados (3306/5432) abertas para 0.0.0.0/0 na arquitetura corrigida.",
      "Banco de dados isolado em subnet privada aceitando tráfego exclusivamente do Security Group da camada de aplicação.",
      "Arquivo sshd_config corrigido bloqueia login de root e autenticação por senha.",
      "Uma pessoa não-técnica entende em menos de 60 segundos na página visual qual era o perigo e como foi resolvido.",
      "Regra Anti-Cognitive Surrender: arquitetura desenhada na mão antes de usar IA + 1 auditoria de trecho gerado por IA + Defesa Sem Consulta no chat.",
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
    summary: "Infraestrutura AWS em Terraform, container Docker non-root, correção de falhas OWASP Top 10 e esteira DevSecOps no GitHub Actions (Gitleaks, Bandit SAST, Trivy SCA/Container, Checkov IaC, SHA pinning e OIDC sem chaves fixas).",
    clientShowcase: {
      commercialTitle: "Esteira 'Porteira Fechada' — Bloqueio Automático de Falhas de Código, Senhas e Nuvem",
      painSolved: "Na correria de entregas, times sobem por acidente uma senha no código, uma biblioteca antiga com falha grave ou uma brecha OWASP (como SQL Injection) direto para produção.",
      businessImpact: "Antes: segurança dependia de revisão manual demorada e chaves fixas da AWS vazavam fácil. Depois: um 'guarda digital' automático testa código, bibliotecas, container e nuvem em 45 segundos, barra falhas críticas e faz deploy sem nenhuma senha fixa (OIDC).",
      visualDemo: "Página visual interativa comparando 2 Pull Requests reais: PR Vermelho (barrado automaticamente com 6 alertas explicados em português simples) vs. PR Verde (aprovado após correção OWASP/IaC) + gráfico de economia + vídeo de 60s para LinkedIn.",
      seriesNote: "Projeto 2/4 · Série NovaPay Cloud Security — cobre DevSecOps (134x), OWASP Top 10 / SAST / SCA / Gitleaks (109x), Terraform, Docker/K8s e OIDC (63x).",
    },
    scenario: "CI/CD DevSecOps (134x), OWASP/AppSec (109x), Docker/K8s (71x) e Terraform (60x) formam o coração técnico das 46 vagas reais. A NovaPay sofreu um incidente após um dev subir uma mini-API com SQL Injection/SSRF, dependências vulneráveis, chave AWS hardcoded e bucket S3 público no mesmo Pull Request.",
    objective: "Refatorar o Terraform AWS, o Dockerfile non-root/K8s e a mini-API Python (eliminando SQLi, SSRF, IDOR, hash fraco e dependências vulneráveis) e montar uma pipeline GitHub Actions hardened (SHA pinning + OIDC keyless) rodando Gitleaks, Bandit (SAST), Trivy (SCA + Container) e Checkov (IaC) como gate obrigatório.",
    tools: ["Terraform & Checkov (IaC)", "Docker Non-Root & Kubernetes", "GitHub Actions (SHA Pinning + OIDC)", "Gitleaks (Secrets) & Bandit (SAST)", "Trivy (SCA + Container) & OWASP Top 10"],
    skills: ["DevSecOps & Security Gates", "OWASP Top 10 · SAST / SCA / Secrets", "Terraform & Docker/K8s Hardening", "GitHub Actions + AWS OIDC Keyless", "Comunicação Visual de Ganhos"],
    downloads: [
      cyberDownload("cyber-devsecops-porteira", "infra_insegura.tf", "Código Terraform vulnerável (RDS público sem criptografia, S3 aberto, SG 0.0.0.0/0 e segredo hardcoded)."),
      cyberDownload("cyber-devsecops-porteira", "app_vulneravel_novapay.py", "Mini-API Python com 6 falhas OWASP Top 10 (SQLi, SSRF IMDS, Command Injection, IDOR, SHA-256 sem salt e chave AWS)."),
      cyberDownload("cyber-devsecops-porteira", "requirements_vulneravel.txt", "Dependências Python antigas com CVEs conhecidas para validação de SCA (Trivy FS / Dependabot)."),
      cyberDownload("cyber-devsecops-porteira", "Dockerfile.raw", "Dockerfile inseguro rodando como root, usando imagem pesada :latest e expondo credencial em ENV."),
      cyberDownload("cyber-devsecops-porteira", "github_actions_raw.yml", "Workflow inicial sem permissões mínimas, sem SHA pinning e sem scanners de segurança."),
      cyberDownload("cyber-devsecops-porteira", "politicas_gate_devsecops.json", "Regras de bloqueio obrigatório (Severidade CRITICAL/HIGH) para aprovação de Pull Requests."),
    ],
    steps: [
      {
        title: "1. Correção de Infraestrutura (Terraform) & AppSec (OWASP Top 10)",
        items: [
          "Refatorar infra_insegura.tf (VPC/RDS privados com KMS, S3 Block Public Access + SSE) validando com terraform fmt/validate.",
          "Corrigir as 6 falhas de app_vulneravel_novapay.py (Prepared Statements contra SQLi, allowlist contra SSRF, subprocess shell=False, checagem de dono contra IDOR, remover chaves hardcoded) e atualizar requirements_vulneravel.txt (SCA).",
        ],
      },
      {
        title: "2. Container Hardening (Docker Non-Root + Kubernetes)",
        items: [
          "Substituir Dockerfile.raw por build multi-stage com imagem slim pinada, usuário não-root, .dockerignore e zero segredos em ENV.",
          "Adicionar manifesto Kubernetes com SecurityContext (runAsNonRoot, readOnlyRootFilesystem, drop ALL capabilities) e NetworkPolicy restritiva.",
        ],
      },
      {
        title: "3. Esteira DevSecOps Hardened (Gitleaks + Bandit + Trivy + Checkov + OIDC)",
        items: [
          "Criar workflow com permissions: contents: read, Actions fixadas por Full Commit SHA e bloco de autenticação AWS OIDC keyless (sem AWS_SECRET_ACCESS_KEY fixa!).",
          "Rodar os 4 gates obrigatórios (Gitleaks segredos, Bandit SAST, Trivy SCA/container e Checkov IaC) falhando o PR em achados HIGH/CRITICAL.",
          "Abrir PR de teste vulnerável para provar o bloqueio em vermelho e depois corrigir até todos os checks ficarem verdes.",
        ],
      },
      {
        title: "4. Vitrine Visual 'PR Vermelho x PR Verde' para Leigos & LinkedIn",
        items: [
          "Criar página visual no GitHub Pages/README mostrando o fluxo 'Código -> Guarda Digital (4 scanners) -> Nuvem Segura' com legendas que qualquer gestor entende.",
          "Traduzir cada falha bloqueada em impacto real de negócio (ex.: 'bloqueou vazamento de senhas e roubo de banco antes de ir ao ar').",
          "Gravar vídeo de 60s mostrando o bloqueio automático ao vivo e publicar no LinkedIn.",
        ],
      },
    ],
    deliverables: [
      "Módulos Terraform validados + API corrigida (OWASP Top 10) + dependências limpas (SCA)",
      "Dockerfile Multi-Stage non-root + Manifesto Kubernetes com SecurityContext e NetworkPolicy",
      "Workflow .github/workflows/devsecops-gate.yml hardened (SHA pinning + OIDC + 4 scanners)",
      "Página Visual Executiva (PR bloqueado x PR aprovado + ganhos explicados para leigos)",
      "README claro no GitHub + vídeo demo de 60s para LinkedIn",
    ],
    acceptance: [
      "Checkov aprova 100% dos recursos críticos do Terraform refatorado sem falhas HIGH/CRITICAL.",
      "Imagem Docker executa com usuário não-root e sem credenciais hardcoded.",
      "Pull Request com configuração vulnerável falha automaticamente no GitHub Actions.",
      "Pull Request corrigido passa em todos os gates (Terraform + Container + SAST) com status verde.",
      "Regra Anti-Cognitive Surrender: auditoria documentada de 1 trecho Terraform/Dockerfile gerado por IA + Mini-Business Case + Defesa Sem Consulta no chat.",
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
    summary: "Ferramenta CLI em Python que audita IAM, S3, CloudTrail e alertas GuardDuty/SIEM mapeados para CIS Benchmark, NIST CSF 2.0, ISO 27001 e LGPD, gerando Nota de Saúde (0–100) e dashboard HTML executivo em 1 clique.",
    clientShowcase: {
      commercialTitle: "Check-up Automático da Nuvem — Nota de Saúde (0 a 100) e Selos de Compliance em 1 Clique",
      painSolved: "Conforme a empresa cresce na AWS, acumulam-se chaves esquecidas, buckets públicos e alertas de invasão ignorados — até travar uma auditoria LGPD/ISO 27001 ou acontecer um vazamento.",
      businessImpact: "Antes: auditoria manual levava dias em telas técnicas incompreensíveis. Depois: em segundos o robô varre identidade, arquivos e alertas de ameaça, gera nota clara (42/100 -> 96/100) e mostra em português simples quais normas (LGPD, ISO 27001, NIST) estavam em risco.",
      visualDemo: "Dashboard HTML interativo gerado em 1 clique mostrando velocímetro 'Antes (42/100) x Depois (96/100)', selos visuais LGPD/ISO 27001/NIST/CIS e cards de alertas GuardDuty traduzidos para leigos + vídeo de 60s rodando no terminal.",
      seriesNote: "Projeto 3/4 · Série NovaPay Cloud Security — cobre GRC/LGPD/ISO 27001/NIST/CIS (162x TOP #1!), SIEM/GuardDuty/CloudTrail (94x) e Python (79x).",
    },
    scenario: "GRC/Compliance (162x), SIEM/Detecção (94x), Python (79x) e IAM (63x) separam analistas reativos de engenheiros de segurança. A diretoria da NovaPay precisa auditar sua conta AWS e responder a alertas GuardDuty antes de assinar contrato exigindo conformidade CIS, NIST CSF 2.0, ISO 27001 e LGPD.",
    objective: "Desenvolver um CLI modular em Python que aplica verificações em IAM, S3, CloudTrail e alertas GuardDuty/SIEM, mapeia cada achado para CIS + NIST CSF 2.0 + ISO 27001 + LGPD, calcula a Nota de Saúde (0–100) e gera um dashboard HTML executivo legível por qualquer gestor leigo.",
    tools: ["Python 3 (json, argparse, pathlib)", "Testes Automatizados (unittest/pytest)", "CIS · NIST CSF 2.0 · ISO 27001 · LGPD", "AWS IAM / S3 / CloudTrail / GuardDuty", "Dashboard HTML Executivo em 1 Clique"],
    skills: ["Python para Segurança & Automação", "GRC: LGPD · ISO 27001 · NIST · CIS", "SIEM / GuardDuty / CloudTrail", "Auditoria IAM & Least Privilege", "Reporting Visual para Diretoria"],
    downloads: [
      cyberDownload("cyber-auditor-cspm-python", "iam_usuarios_politicas.json", "Dump fictício de usuários, chaves de acesso, status de MFA e políticas IAM (com curingas '*:*' e chaves > 90 dias)."),
      cyberDownload("cyber-auditor-cspm-python", "s3_buckets_audit.json", "Configuração sintética de buckets S3 (acesso público, ausência de criptografia e versionamento desligado)."),
      cyberDownload("cyber-auditor-cspm-python", "cloudtrail_anomalias.json", "Recorte fictício de eventos CloudTrail (ConsoleLogin sem MFA, DeleteTrail e criação de AccessKey fora de padrão)."),
      cyberDownload("cyber-auditor-cspm-python", "guardduty_siem_alertas.json", "Alertas sintéticos estilo AWS GuardDuty/SIEM mapeados para MITRE ATT&CK, CIS, NIST CSF 2.0, ISO 27001 e LGPD."),
      cyberDownload("cyber-auditor-cspm-python", "cis_regras_score.json", "Catálogo das regras CIS/LGPD com pesos de pontuação, severidade e tradução de impacto para leigos."),
    ],
    steps: [
      {
        title: "1. Motor de Regras GRC (CIS + NIST + ISO + LGPD) & GuardDuty/SIEM",
        items: [
          "Carregar os 4 arquivos JSON (IAM, S3, CloudTrail e guardduty_siem_alertas.json) com tratamento robusto de erros.",
          "Implementar verificações críticas (Root sem MFA, '*:*', chaves > 90d, S3 público, DeleteTrail e alertas GuardDuty CRITICAL/HIGH) associando cada achado às normas CIS, NIST CSF 2.0, ISO 27001 e LGPD.",
          "Calcular o Score de Saúde (0 a 100) descontando pesos por severidade.",
        ],
      },
      {
        title: "2. Interface CLI Profissional & Testes Automatizados",
        items: [
          "Usar argparse para aceitar argumentos (--iam, --s3, --cloudtrail, --guardduty, --out-html, --out-json).",
          "Escrever testes automatizados validando detecção dos riscos críticos e subida da nota para >= 94 após remediação.",
          "Documentar como plugar o mesmo motor em uma conta AWS real via Boto3 somente-leitura.",
        ],
      },
      {
        title: "3. Dashboard HTML Executivo (Visual para Leigos & LinkedIn)",
        items: [
          "Gerar relatorio_saude_cloud.html autocontido e visual com Nota de Saúde (42/100 -> 96/100), selos de conformidade (LGPD/ISO/NIST/CIS) e Top 5 ações traduzidas em impacto de negócio.",
          "Incluir painel de alertas ativos estilo SIEM/GuardDuty explicando em 1 frase simples o que está acontecendo e como corrigir.",
        ],
      },
      {
        title: "4. Publicação & Vídeo Demo de 60s",
        items: [
          "Publicar o dashboard HTML de demonstração (GitHub Pages/Vercel) com comparativo Antes x Depois fácil de navegar.",
          "Gravar vídeo de 60s rodando o CLI no terminal, abrindo o dashboard visual e explicando o ganho para gestores no LinkedIn.",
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
      "Regra Anti-Cognitive Surrender: lógica central das regras escrita na mão + revisão crítica de saída IA + Defesa Sem Consulta no chat.",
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
    summary: "Projeto Capstone nível Arquiteto de Segurança: revisão ARB, STRIDE, arquitetura AWS Multi-AZ + Bedrock Guardrails (OWASP Top 10 for LLM 2025), tabela Multi-Cloud (AWS/Azure/GCP), ADR executivo e apresentação visual para CEO/CTO.",
    clientShowcase: {
      commercialTitle: "Aprovação Segura de Nuvem & IA — Equilibrando Inovação, LGPD e Custo Controlado",
      painSolved: "Diretores querem lançar IA na nuvem rápido, mas projetos travam por medo de vazamento de CPF/dados (LGPD), Prompt Injection ou faturas imprevisíveis.",
      businessImpact: "Antes: impasse entre 'subir inseguro' ou 'cancelar o projeto'. Depois: arquitetura blindada com escudo automático de privacidade na IA (Bedrock Guardrails), portabilidade Multi-Cloud mapeada e orçamento previsível — liberando o lançamento com segurança.",
      visualDemo: "Página executiva interativa tipo deck de Diretoria: comparativo visual das 3 opções (Insegura x Cara x Equilibrada), escudo visual de IA/LGPD ('CPF bloqueado antes de chegar na IA'), mapa Multi-Cloud (AWS/Azure/GCP) e vídeo de 90s para LinkedIn.",
      seriesNote: "Projeto 4/4 (Capstone) · Série NovaPay Cloud Security — une SAA-C03, STRIDE/ARB (29x), OWASP LLM 2025 (58x) e Multi-Cloud AWS/Azure/GCP (114x).",
    },
    scenario: "Sua meta final é Arquiteto de Segurança — onde nuvem AWS (SAA-C03), Multi-Cloud, IA Security e visão executiva se encontram. O CEO e o CTO da NovaPay querem lançar em 30 dias um assistente com IA na AWS e pediram seu parecer oficial no Comitê de Arquitetura (ARB).",
    objective: "Auditar a proposta inicial, executar STRIDE cobrindo AWS e OWASP Top 10 for LLM 2025 (LLM01 Prompt Injection, LLM02 PII, LLM05 Improper Output, LLM06 Excessive Agency), desenhar a arquitetura Multi-AZ com Bedrock Guardrails + tabela Multi-Cloud (AWS/Azure/GCP), redigir o ADR-001 e publicar uma apresentação visual executiva.",
    tools: ["AWS Well-Architected & Bedrock Guardrails", "STRIDE & OWASP Top 10 for LLM (2025)", "ADR + Equivalência Multi-Cloud (Azure/GCP)", "LGPD & FinOps (AWS Budgets)", "Apresentação Visual Executiva (Web/LinkedIn)"],
    skills: ["Arquitetura de Segurança AWS (SAA-C03)", "Threat Modeling STRIDE & ARB", "IA Security / OWASP LLM 2025", "Visão Multi-Cloud (AWS · Azure · GCP)", "Comunicação Executiva (CEO/CTO)"],
    downloads: [
      cyberDownload("cyber-arquitetura-ia-arb", "briefing_ceo_cto_novapay.md", "Briefing de negócio da diretoria com metas de prazo, orçamento mensal na AWS e restrições regulatórias LGPD."),
      cyberDownload("cyber-arquitetura-ia-arb", "arquitetura_proposta_raw.json", "Proposta técnica inicial da equipe dev contendo pontos únicos de falha, chaves expostas e envio de PII sem filtro para LLM."),
      cyberDownload("cyber-arquitetura-ia-arb", "inventario_dados_lgpd_ia.csv", "Classificação dos dados manipulados (CPF, renda, extrato, contratos) com nível de sensibilidade e impacto financeiro."),
      cyberDownload("cyber-arquitetura-ia-arb", "matriz_multicloud_aws_azure_gcp.md", "Tabela de equivalência AWS <-> Azure <-> GCP e checklist OWASP Top 10 for LLM 2025 + Bedrock Guardrails."),
      cyberDownload("cyber-arquitetura-ia-arb", "template_adr_stride.md", "Modelo estruturado de Registro de Decisão de Arquitetura (ADR) e tabela de ameaças STRIDE + IA."),
    ],
    steps: [
      {
        title: "1. Revisão Crítica & STRIDE + OWASP Top 10 for LLM (2025)",
        items: [
          "Ler briefing_ceo_cto_novapay.md e arquitetura_proposta_raw.json mapeando falhas de resiliência (Single-AZ), segurança e custo.",
          "Construir matriz STRIDE completa cobrindo infraestrutura AWS + riscos OWASP LLM 2025 (LLM01 Prompt Injection, LLM02 PII, LLM05 Saída Insegura, LLM06 Excesso de Agência).",
          "Vincular cada ameaça ao dado sensível afetado em inventario_dados_lgpd_ia.csv.",
        ],
      },
      {
        title: "2. Arquitetura Alvo Multi-AZ + Bedrock Guardrails + Multi-Cloud",
        items: [
          "Projetar CloudFront + WAF -> ALB Multi-AZ -> ECS/Lambda em subnets privadas -> RDS Multi-AZ (KMS) + Secrets Manager + Amazon Bedrock via PrivateLink.",
          "Inserir Bedrock Guardrails (bloqueio de CPF/cartão/Prompt Attack + RAG isolado por cliente) e limites FinOps (max_tokens + AWS Budgets).",
          "Incluir seção enxuta baseada em matriz_multicloud_aws_azure_gcp.md mostrando os equivalentes diretos em Azure e GCP.",
        ],
      },
      {
        title: "3. ADR-001 Executivo & Parecer do Comitê ARB",
        items: [
          "Escrever o ADR-001 comparando 3 opções (Insegura x Cara demais x Equilibrada) com justificativa clara de risco, prazo e custo.",
          "Emitir parecer formal 'Aprovado com Condições Bloqueantes' (Fase 1 obrigatória pré-Go-Live e Fase 2 em 30 dias) + Executive Summary em inglês.",
        ],
      },
      {
        title: "4. Apresentação Visual para Leigos & Vídeo Capstone (90s)",
        items: [
          "Montar página interativa limpa simulando reunião de Diretoria com placar visual de risco/custo, esquema 'Como a IA protege o CPF' e tabela Multi-Cloud.",
          "Gravar apresentação de 90s explicando os ganhos em português simples (sem tecniquês) e fixar os 4 projetos da Série NovaPay no LinkedIn.",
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
      "Regra Anti-Cognitive Surrender: STRIDE e ADR-001 estruturados na mão + auditoria crítica de IA + Defesa Oral/Escrita no chat.",
    ],
    linkedin: [
      "O papel do Arquiteto de Segurança não é dizer 'não' — é viabilizar projetos críticos na nuvem sem vazar dados",
      "Projeto Capstone pós-AWS SAA-C03: revisão de arquitetura (ARB) com STRIDE e guardrails LGPD para IA Corporativa",
      "Vídeo executivo de 90s apresentando a decisão Segurança x Custo x Velocidade",
      "Portfólio completo da série NovaPay Cloud Security (4 projetos) disponível no GitHub",
    ],
  },
  ...cyberStudyProjects2027,
];

export const getCyberStudyProject = (slug: string) => cyberStudyProjects.find((project) => project.slug === slug);
