# ADR-001 · Arquitetura Segura Multi-AZ & Guardrails de IA (NovaPay Copilot)

## 1. Contexto & Veredito do Comitê ARB
- **Status:** Proposto -> Aprovado com Condições Bloqueantes
- **Objetivo de negócio:** ...

## 2. Matriz de Ameaças (STRIDE + OWASP LLM)
| Categoria | Ameaça Concreta na Proposta Atual | Risco | Controle na Arquitetura Alvo |
| :--- | :--- | :---: | :--- |
| **S**poofing | ... | Crítico | ... |
| **T**ampering | ... | Alto | ... |
| **R**epudiation | ... | Alto | ... |
| **I**nformation Disclosure | ... | Crítico | ... |
| **D**enial of Service / FinOps | ... | Alto | ... |
| **E**levation of Privilege | ... | Crítico | ... |
| **IA / Prompt Injection** | ... | Crítico | ... |

## 3. Opções Avaliadas (Trade-off: Segurança x Custo x Prazo)
- **Opção A (Proposta original):** Rejeitada — risco crítico LGPD e Single-AZ.
- **Opção B (Cluster enterprise ultra-caro):** Rejeitada — estoura orçamento e prazo de 30 dias.
- **Opção C (Recomendada — AWS Well-Architected Multi-AZ + PII Guardrail):** ...

## 4. Condições Bloqueantes antes do Go-Live (Fase 1) vs. Melhorias 30 dias (Fase 2)
1. ...
