# Proposta Técnica Rápida — Assistente de IA no Portal de Clientes (Fictício)

- **Frontend:** Aplicação web chamando diretamente a API da LLM com a chave salva no arquivo `.env` público do build.
- **Banco de Dados:** RDS PostgreSQL em subnet pública para facilitar acesso do time de suporte de casa.
- **Integração IA:** A cada pergunta do cliente, o backend consulta o cadastro completo (Nome, CPF, Endereço, Renda e Faturas) e cola tudo no prompt da LLM externa sem mascaramento.
- **Logs:** Todos os prompts e respostas ficam gravados em texto aberto para análise futura.
- **Custo:** Sem limite de requisições por usuário (risco de bot disparar milhares de chamadas).
