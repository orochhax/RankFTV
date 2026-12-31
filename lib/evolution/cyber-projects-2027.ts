import type { StudyProject } from "./types";

const cyberDownload = (slug: string, label: string, description: string) => ({
  label,
  description,
  href: `/evolution/cyber-projects/${slug}/${label}`,
});

export const cyberStudyProjects2027: StudyProject[] = [
  {
    slug: "cyber-microsaas-auditor-producao",
    code: "C5",
    date: "Fase 4 · Produto Real em Produção (Micro-SaaS de Cyber)",
    title: "Produto Real em Produção: Micro-SaaS Auditor de Segurança Cloud, Headers & IaC",
    summary: "Construído 100% do zero em Cyber e publicado em produção real: ferramenta web gratuita que avalia headers/TLS/DNS e arquivos Terraform/Dockerfile/IAM com resumo executivo assistido por IA segura — sob a Regra Anti-Cognitive Surrender.",
    clientShowcase: {
      commercialTitle: "Check-up Web Instantâneo de Segurança — Produto Real em Produção",
      painSolved: "Pequenas empresas e startups não sabem se seu domínio, firewall ou infraestrutura na nuvem têm falhas básicas abertas — e consultorias tradicionais demoram semanas para dar um diagnóstico inicial.",
      businessImpact: "Entrega um diagnóstico instantâneo (Nota 0 a 100 + 3 prioridades em português simples) rodando em produção real, provando em entrevistas que você projeta, protege e opera sistemas reais sob tráfego real.",
      visualDemo: "Link público funcionando em produção com análise ao vivo, nota visual 0–100, relatório executivo com IA segura e arquivo AUDITORIA-IA.md comprovando falhas geradas por IA que você caçou e corrigiu.",
      seriesNote: "Projeto 5/6 · Pilar Produto Real em Produção — une AppSec/Anti-SSRF (IPv4/IPv6), DevSecOps (SBOM/Trivy), AI-Augmented Security e visão de negócio/FinOps.",
    },
    scenario: "Em 2027, candidatos que possuem um produto real operando em produção se destacam drasticamente em entrevistas Pleno. Você vai conceber, modelar ameaças (STRIDE), construir, auditar e publicar em produção real um Micro-SaaS de auditoria de segurança — sem delegar seu raciocínio para a IA.",
    objective: "Executar a Regra das 2 Etapas (5 dias de arquitetura/STRIDE/regras na mão sem IA -> 6 dias de implementação acelerada com auditoria crítica de saídas de IA -> 4 dias de deploy seguro em produção real + Defesa Oral/Escrita Sem Consulta no chat).",
    tools: ["Python / Next.js ou FastAPI", "Anti-SSRF (IPv4 & IPv6) + Rate Limit", "GitHub Actions (Gitleaks, Trivy, SBOM)", "LLM Guardrails + PII Redaction", "Deploy Público HTTPS (Headers A+)"],
    skills: ["Produto Real em Produção", "AppSec & Anti-SSRF (IPv4/IPv6)", "Auditoria de Código Gerado por IA", "DevSecOps & Supply Chain (SBOM)", "Product Security & FinOps"],
    downloads: [
      cyberDownload("cyber-microsaas-auditor-producao", "briefing_produto_producao.md", "Escopo enxuto do MVP, módulos de análise passiva e protocolo obrigatório Anti-Cognitive Surrender."),
      cyberDownload("cyber-microsaas-auditor-producao", "requisitos_seguranca_mvp.json", "Fronteiras de confiança obrigatórias (anti-SSRF IPv4/IPv6, rate limit, zero retenção de segredos e checklist de auditoria IA)."),
    ],
    steps: [
      {
        title: "1. Cérebro Primeiro (Sem IA): Arquitetura, STRIDE & Regras",
        items: [
          "Desenhar arquitetura, fluxos de dados e modelo STRIDE na mão bloqueando SSRF (RFC 1918, 169.254/16, fc00::/7, ::1) e Denial-of-Wallet.",
          "Definir o motor determinístico de pontuação (0–100) para Headers/TLS/SPF/DMARC e arquivos Terraform/Dockerfile/IAM.",
        ],
      },
      {
        title: "2. Implementação Acelerada + Auditoria Crítica de IA (AUDITORIA-IA.md)",
        items: [
          "Usar agente de código para acelerar UI/testes e auditar cada PR linha por linha, documentando 3+ falhas sutis que a IA introduziu.",
          "Garantir redaction determinístico de chaves AWS/JWT/CPF ANTES de qualquer chamada de LLM + pipeline DevSecOps com SBOM.",
        ],
      },
      {
        title: "3. Deploy em Produção Real & Defesa Técnica Sem Consulta",
        items: [
          "Publicar com HTTPS, headers nota A+, rate-limit ativo e logs estruturados sem segredos.",
          "Gravar demo de 90s para LinkedIn/entrevistas e concluir a Defesa Técnica Sem Consulta no chat (3 perguntas diretas sobre seu código).",
        ],
      },
    ],
    deliverables: [
      "Aplicação web real funcionando em produção (URL pública HTTPS + headers A+)",
      "Documento STRIDE + AUDITORIA-IA.md comprovando correção de falhas geradas por IA",
      "Pipeline CI/CD DevSecOps (Gitleaks, SAST, Trivy SCA + SBOM) e testes anti-SSRF IPv4/IPv6",
      "Vídeo demo de 90s em português claro + Defesa Sem Consulta aprovada no chat",
    ],
    acceptance: [
      "Bloqueia 100% dos payloads de teste SSRF (127.0.0.1, 169.254.169.254, ::1, ::ffff:169.254.169.254).",
      "Zero chaves/CPFs chegam ao provedor de LLM (validado por testes unitários de redaction).",
      "Documento AUDITORIA-IA.md registra evidências reais de revisão crítica sem rendição cognitiva.",
      "Defesa oral/escrita no chat respondida sem consulta explicando as decisões do próprio código.",
    ],
    linkedin: [
      "Coloquei um produto real de Cibersegurança em produção — desenhando a arquitetura na mão antes de acelerar com IA",
      "Como blindei um Micro-SaaS auditor contra SSRF IPv4/IPv6, abuso de API e vazamento de dados para LLMs",
      "Vídeo de 90s mostrando a nota de saúde em tempo real + link do repositório e app ao vivo",
    ],
  },
  {
    slug: "cyber-enterprise-landing-zone-en",
    code: "C6",
    date: "Fase 5 · Capstone Bilíngue Pós-AWS SCS-C02 (Europa/Global)",
    title: "Enterprise AWS Multi-Account Landing Zone + AI Security Agent (Bilíngue PT/EN)",
    summary: "Capstone de nível Pleno/Arquiteto após a 3ª certificação (AWS SCS-C02): Landing Zone Multi-Account em Terraform (Dual-Stack IPv4/IPv6, SCPs, GuardDuty/Security Hub, SBOM/Cosign) + Agente Python de Triagem com Guardrails + Portfólio e Vídeo Pitch em Inglês.",
    clientShowcase: {
      commercialTitle: "Arquitetura Multi-Conta Blindada + Triagem Inteligente (Portfólio Internacional PT/EN)",
      painSolved: "Empresas em escala sofrem com dezenas de contas AWS sem padrão, milhares de alertas repetitivos no GuardDuty/Security Hub e risco de um erro humano derrubar toda a operação.",
      businessImpact: "Separa ambientes com guardrails automáticos que ninguém consegue burlar (SCPs), reduz ruído de alertas com triagem inteligente auditada (HITL) e posiciona você diretamente para vagas Pleno Brasil e Remoto Europa/USD.",
      visualDemo: "Vitrine bilíngue (PT/EN) com mapa Multi-Account, demonstração do agente de triagem com aprovação humana, ADR-002 em inglês e vídeo pitch de 2 minutos em inglês.",
      seriesNote: "Projeto 6/6 (Capstone Internacional) — consolida 3x AWS (CLF + SAA + SCS-C02), Multi-Account Landing Zones, Detection/SIEM, Supply Chain (SBOM/Cosign) e Inglês B1+/B2.",
    },
    scenario: "Vagas de Cloud Security Engineer/Architect na Europa (PrimeIT, Expleo, SurePay, YGO, Tothemoon) exigem Multi-Account Landing Zones em Terraform, automação real com Python/IA, Supply Chain (SBOM/Cosign) e comunicação clara em inglês.",
    objective: "Projetar na mão e implementar em Terraform + Python uma Landing Zone Multi-Account completa com rede Dual-Stack (IPv4/IPv6), guardrails SCP/OPA, agente de triagem GuardDuty com HITL/MCP-38 e entregáveis bilíngues (ADR-002 EN + Vídeo Pitch 2 min em inglês).",
    tools: ["AWS Organizations & SCPs (SCS-C02)", "Terraform Multi-Account + OPA/Rego", "GuardDuty + Security Hub + S3 Object Lock", "Python AI Triage Agent + HITL + PII Redaction", "SBOM CycloneDX + Sigstore Cosign + Inglês EN"],
    skills: ["AWS Multi-Account Landing Zones", "AWS Security Specialty (SCS-C02)", "AI-Augmented SecOps & MCP-38", "Supply Chain (SBOM + Cosign)", "Technical Presentation in English"],
    downloads: [
      cyberDownload("cyber-enterprise-landing-zone-en", "landing_zone_blueprint.md", "Especificação da arquitetura Multi-Account (Management, Security, Log Archive, Network Hub, Workloads) e entregáveis bilíngues."),
      cyberDownload("cyber-enterprise-landing-zone-en", "aws_org_accounts_spec.json", "Inventário das 5 contas AWS, OUs e 4 SCPs obrigatórias de governança."),
    ],
    steps: [
      {
        title: "1. Cérebro Primeiro (Sem IA): Blueprint Multi-Account, Dual-Stack & STRIDE",
        items: [
          "Desenhar arquitetura de 5 contas AWS com OUs, Transit Gateway Dual-Stack (IPv4/IPv6), Egress Inspection e Log Archive imutável (Object Lock).",
          "Mapear ameaças STRIDE + Google SAIF/MCP-38 para o agente de triagem de alertas de segurança.",
        ],
      },
      {
        title: "2. Terraform Multi-Account + Agente Python Seguro + SBOM/Cosign",
        items: [
          "Implementar módulos Terraform (SCPs, Security Hub, GuardDuty, KMS) validados por Checkov + OPA/Rego (sem ::/0 nem curingas).",
          "Construir agente Python que resume findings críticos com redaction de PII + aprovação humana (HITL), auditando saídas IA em AUDITORIA-IA.md.",
          "Configurar esteira GitHub Actions gerando SBOM CycloneDX e assinatura Cosign keyless (OIDC).",
        ],
      },
      {
        title: "3. Portfólio Bilíngue (PT/EN), Vídeo Pitch em Inglês & Defesa Sem Consulta",
        items: [
          "Escrever README + ADR-002 em inglês explicando trade-offs de segurança, resiliência e FinOps.",
          "Gravar vídeo pitch de 2 minutos em inglês apresentando a arquitetura + concluir Defesa Técnica Bilíngue no chat.",
        ],
      },
    ],
    deliverables: [
      "Repositório Multi-Account Terraform + OPA/Rego + Pipeline SBOM/Cosign",
      "Agente Python de Triagem GuardDuty/Security Hub com Guardrails, PII Redaction e HITL",
      "ADR-002 em Inglês + AUDITORIA-IA.md + Vitrine Executiva Bilíngue (PT/EN)",
      "Vídeo Pitch de 2 minutos em Inglês + Defesa Técnica Sem Consulta aprovada",
    ],
    acceptance: [
      "4 SCPs obrigatórias validam bloqueio de root, desativação de logs, regiões não aprovadas e exigência de IMDSv2/KMS.",
      "Políticas OPA/Checkov barram 0.0.0.0/0 e ::/0 indevidos na camada de rede Dual-Stack.",
      "Agente de triagem nunca executa ação destrutiva sem aprovação humana explícita (HITL) nem envia PII ao LLM.",
      "README + ADR-002 + Vídeo Pitch em inglês comunicam claramente valor técnico e de negócio.",
    ],
    linkedin: [
      "3x AWS Certified + Projeto Capstone Bilíngue: desenhando uma Landing Zone Multi-Account com Agente de Triagem IA",
      "Guardrails over Gates em escala: Organizations, SCPs, Dual-Stack IPv4/IPv6 e Supply Chain (SBOM/Cosign)",
      "2-minute English Architecture Pitch: Enterprise AWS Multi-Account & AI Security Operations",
    ],
  },
];
