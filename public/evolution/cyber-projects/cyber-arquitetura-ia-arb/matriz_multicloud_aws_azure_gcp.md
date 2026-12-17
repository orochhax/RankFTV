# Guia de Referência Multi-Cloud & OWASP LLM 2025 (Apoio ao ADR-001 do Projeto C4)

## 1. Equivalência Multi-Cloud (AWS ↔ Azure ↔ GCP) — 114 menções nas 46 vagas reais
Use esta tabela em 1 seção do seu ADR-001 e na sua apresentação visual de Diretoria para demonstrar domínio arquitetural independente de fornecedor (*vendor-agnostic*):

| Camada de Segurança | AWS (Arquitetura Alvo NovaPay) | Microsoft Azure | Google Cloud (GCP) |
| :--- | :--- | :--- | :--- |
| **Identidade & SSO** | AWS IAM + IAM Identity Center | Microsoft Entra ID (Azure AD) | Cloud IAM + Cloud Identity |
| **Rede & Isolamento** | Amazon VPC + Security Groups | Azure Virtual Network (VNet) + NSG | VPC Network + Firewall Rules |
| **Borda (CDN + WAF + DDoS)** | CloudFront + AWS WAF + Shield | Azure Front Door + WAF + DDoS Prot. | Cloud CDN + Cloud Armor |
| **Chaves & Segredos** | AWS KMS + Secrets Manager | Azure Key Vault | Cloud KMS + Secret Manager |
| **Logs & Auditoria** | AWS CloudTrail | Azure Activity Log / Monitor | Cloud Audit Logs |
| **Detecção & CSPM / SIEM** | GuardDuty + Security Hub | Defender for Cloud + Sentinel | Security Command Center (SCC) |
| **IA Generativa & Guardrails** | Amazon Bedrock + Bedrock Guardrails | Azure OpenAI + AI Content Safety | Vertex AI + Model Armor |

## 2. Checklist OWASP Top 10 for LLM Applications (2025) para o Capstone
- **LLM01 — Prompt Injection (Direto e Indireto):** ativar filtro `PROMPT_ATTACK` no Bedrock Guardrails + nunca misturar documentos públicos e privados sem isolamento.
- **LLM02 — Sensitive Information Disclosure (PII / LGPD):** mascarar/bloquear CPF, e-mail e cartão na entrada e saída + filtro determinístico por `tenant_id` antes da busca RAG.
- **LLM05 — Improper Output Handling:** tratar toda saída da IA como não confiável (sanitizar HTML/Markdown contra XSS, queries SQL parametrizadas).
- **LLM06 — Excessive Agency:** ferramentas da IA em modo `read-only` por padrão; qualquer ação financeira ou destrutiva exige validação no backend + aprovação humana (*Human-in-the-Loop*).
- **LLM10 — Unbounded Consumption (Denial of Wallet):** impor `max_tokens`, Rate Limit no WAF/API Gateway e alertas de custo no AWS Budgets.
