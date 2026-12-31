# Briefing — Projeto 5 (Produto Real em Produção: Micro-SaaS Auditor de Segurança Cloud & Web)

## Missão do Produto
Construir do zero e publicar em **produção real** (com URL pública, HTTPS, rate-limit, logs e pipeline DevSecOps) uma ferramenta web gratuita de **Check-up de Segurança Cloud/Web/IaC** voltada para pequenas empresas, startups e times de engenharia.

## Regra Anti-Cognitive Surrender (Obrigatória!)
1. **Etapa 1 — Cérebro Primeiro (Dias 161–165 · SEM IA para arquitetura):** desenhe a arquitetura, o modelo de ameaças (STRIDE), o esquema de validação de entrada (anti-SSRF/anti-abuso) e o motor de regras principal na mão.
2. **Etapa 2 — Implementação Acelerada + Auditoria de IA (Dias 166–171):** use agentes de código (Claude Code/Cursor/Antigravity) para acelerar UI/testes e **audite cada PR gerado pela IA**, documentando no arquivo `AUDITORIA-IA.md` pelo menos 3 falhas reais que a IA introduziu e você corrigiu.
3. **Etapa 3 — Produção + Defesa Técnica (Dias 172–175):** coloque no ar em produção real, grave demo de 90s para LinkedIn/entrevistas e faça a **Defesa Oral/Escrita Sem Consulta** no chat respondendo 3 perguntas técnicas sobre seu próprio código/arquitetura.

## Módulos do MVP em Produção
- **Scanner Passivo de Headers & TLS/DNS (sem invasão!):** avalia HSTS, CSP, X-Frame-Options, SPF/DMARC, TLS e redirecionamento HTTPS em domínios autorizados.
- **Auditor Upload de Terraform/Dockerfile/IAM JSON:** roda regras determinísticas em Python/Node (sem salvar segredos do usuário!) e calcula Nota de Saúde (0–100).
- **Resumo Executivo com IA Segura (Guardrails):** traduz achados técnicos em 3 prioridades de negócio para gestores leigos, com redaction de PII/chaves antes de chamar qualquer LLM.
