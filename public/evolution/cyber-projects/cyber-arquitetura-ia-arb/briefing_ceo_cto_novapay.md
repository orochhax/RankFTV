# Briefing Executivo — Comitê de Arquitetura (ARB) NovaPay

**Solicitantes:** CEO e CTO (NovaPay — Caso Fictício)
**Objetivo:** Lançar em 30 dias o módulo **NovaPay Copilot**, um assistente de IA conectado aos contratos, faturas e histórico de clientes para reduzir em 40% o tempo de atendimento do suporte.

## Restrições de Negócio
1. **Orçamento mensal AWS alvo:** até US$ 1.800/mês na fase inicial (incluindo inferência de IA e banco de dados).
2. **Disponibilidade exigida:** operação 24/7 sem parada se uma Zona de Disponibilidade (AZ) da AWS falhar.
3. **Conformidade obrigatória:** LGPD rigorosa — CPFs, dados bancários e telefones de clientes NÃO podem ser enviados em texto aberto para provedores externos de LLM nem salvos em logs sem mascaramento.
4. **Decisão esperada de você (Arquiteto de Segurança):**
   - Não queremos apenas um "não pode subir".
   - Queremos o parecer formal de ARB (**Aprovado com Condições Bloqueantes**), a Matriz STRIDE (Cloud + IA), a arquitetura alvo AWS Multi-AZ e o ADR equilibrando Segurança x Custo x Prazo.
