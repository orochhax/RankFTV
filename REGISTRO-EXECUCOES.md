# Registro de Execuções — RankFTV

Registro permanente de ações técnicas realizadas, evidências e bloqueios. Antes
de iniciar qualquer tarefa, consultar este arquivo, `PENDENCIAS-V1.md`, o Git e
o serviço envolvido. Se houver evidência de conclusão, não repetir a tarefa;
registrar apenas uma revalidação quando ela for necessária.

## 2026-12-02 21:24 (America/Sao_Paulo) — 14 Arquivos Fictícios Baixáveis para os 8 Desafios do Bootcamp + Guia de Uso de IA com Auditoria

- **O que foi feito**:
  - Criados **14 arquivos fictícios realistas (com erros e cenários de borda intencionais)** em `public/evolution/bootcamp-challenges/<id>/` cobrindo **todos os 8 Desafios do Bootcamp** (3 CSVs bagunçados de clínica/PME para o Desafio 1, payloads FastAPI, simulador WhatsApp/FAQ n8n, 5 contratos paginados + perguntas-armadilha RAG, eventos RabbitMQ/DLQ, SQL de auditoria financeira + ataques SQL injection, mensagens PII LGPD + Golden Dataset 20 casos, e roteiro de regressão CI/CD).
  - Atualizados `lib/evolution/types.ts`, `scripts/generate-datascience-roadmap-v2.mjs`, `components/evolution/RoadmapFreelanceBlock.tsx` e `app/admin/evolucao/evolution.css` exibindo botões de download direto + bloco **"Uso de IA + Auditoria"** em cada card de desafio.
  - Adicionado teste automatizado em `lib/evolution/service-unlocks.test.ts` garantindo que 100% dos arquivos listados nos 8 desafios existem em `public/` e sincronizado o snapshot `roadmap` no Supabase Production.

## 2026-12-02 21:05 (America/Sao_Paulo) — Reordenação em 6 Sprints Orientados a Entrega (Fase 1 Bootcamp Freelance + Fase 2 Anti-Monotonia) e 8 Desafios Práticos

- **O que foi feito**:
  - Reordenado o roadmap Curva C (`177 dias úteis · 02/12/2026 a 18/08/2027 · 2.233 itens oficiais preservados`) em **6 Sprints Orientados a Entrega**, mantendo os Dias 01–10 100% intactos (sem interromper o estudo em andamento):
    - **Fase 1 · Bootcamp Freelance (`61 dias úteis · 02/12/2026 a 02/03/2027`):** Sprint 1 (Python de automação, Git, FastAPI, n8n → Projeto `orquestrador-n8n` até `28/01/2027`) + Sprint 2 (LangChain, LLMs/Ollama, PostgreSQL → Projeto `rag-multitenant` até `02/03/2027` + abertura da Upwork USD).
    - **Fase 2A (`56 dias úteis · 03/03 a 25/05/2027`):** Sprint 3 (Python POO/SQLite, Pytest, RabbitMQ, JS/Node Parte 1 → Projeto `gateway-webhooks`) + Sprint 4 (React/TS/Next.js Parte 2, Agentic AI, LangGraph/MCP → Projeto `enxame-agentes`), eliminando blocos longos e monótonos num único assunto.
    - **Fase 2B (`60 dias úteis · 26/05 a 18/08/2027`):** Sprint 5 (SQL analítico, Databricks, Discovery, NLP, MLOps → Projeto `evals-guardrails`) + Sprint 6 (Django/DRF, Docker/K8s, CI/CD, AWS → Projeto Capstone `enterprise-deploy-aws`).
  - Adicionados **8 Desafios Práticos de Bootcamp (`bootcampChallenges`)** com cenário real de cliente, timebox, critérios rígidos de aprovação e checkbox salvo no Supabase (`components/evolution/RoadmapFreelanceBlock.tsx` + `RoadmapBoard.tsx`).
  - Sincronizada a ordem cronológica dos 6 projetos em `app/admin/evolucao/datascience/page.tsx`, dos marcos de carreira/vagas/freelance, da Upwork (antecipada para o Dia 61 / `02/03/2027`) e das faixas dinâmicas em `lib/evolution/service-unlocks.ts`, com snapshot sincronizado no Supabase Production.

## 2026-12-02 18:30 (America/Sao_Paulo) — Ecossistema de Marca Pessoal, Central de Freelance (99Freelas, Workana e Upwork) & Projetos Dupla Camada

- **O que foi feito**:
  - Consolidada a estratégia de **Marca Pessoal (Carlos Rocha)** unificando estudos, LinkedIn, portfólio e freelance (congelando Silex como marca paralela de marketing e reaproveitando os ativos técnicos sob assinatura pessoal).
  - Atualizados os 6 projetos em `lib/evolution/study-projects.ts` e `app/admin/evolucao/datascience/projetos/[slug]/page.tsx` com a **Dupla Camada** (`clientShowcase`: título comercial claro, dor explicada para cliente leigo, impacto Antes × Depois, roteiro de demo visual + vídeo de 60s, e série evolutiva integrada 3A→6A na AWS).
  - Criada a **Central de Freelance & Serviços** em `/admin/evolucao/datascience/servicos` (`lib/evolution/freelance-profiles.ts`, `components/evolution/FreelanceProfilesPanel.tsx`, `components/evolution/ServiceUnlocksBoard.tsx` e sidebar em `EvolutionShell.tsx`):
    - Perfis completos prontos para copiar e colar em linguagem de cliente (sem contato/links proibidos) para **99Freelas** e **Workana** no Dia 01 + **Upwork (Global USD)** programada para o Dia 71 (Projeto 1A), com alerta explícito sobre troca do modo Cliente para Freelancer na Workana.
    - 3 Modelos de Proposta Rápida copiáveis e escada de evolução comercial sincronizada com os 7 marcos da Curva C.
    - Alinhado `lib/evolution/service-unlocks.ts` dinamicamente aos marcos da Curva C (`39 / 71 / 127 / 177`).
  - Adicionados gatilhos enxutos (`freelanceMilestones`) no gerador `scripts/generate-datascience-roadmap-v2.mjs` e no calendário diário (`components/evolution/RoadmapFreelanceBlock.tsx` + `RoadmapBoard.tsx`), exibindo a badge `Freelance` e checkboxes reais salvos no Supabase **somente nos 7 dias de marco** (sem poluir os demais 170 dias).
  - Adicionados testes unitários em `lib/evolution/service-unlocks.test.ts` (alinhamento Curva C, validação anti-contato/link nos perfis BR e completude da Dupla Camada nos 6 projetos) e sincronizado o snapshot `roadmap` no Supabase Production (`177 dias úteis, 2026-12-02 a 2027-08-18`).

## 2026-12-01 20:42 (America/Sao_Paulo) — Progressão Gradual de Carga (Curva C: 1h → 3h30/dia) e Reagendamento do Roadmap

- **O que foi feito**:
  - Reagendado o início do roadmap de Engenharia de IA & FDE para **`02/12/2026` (quarta-feira)** com progressão semanal de carga diária (**Curva C** aprovada por Carlos): Semanas 1–2 = `1h/dia`, Semana 3 = `1h30`, Semana 4 = `2h00`, Semana 5 = `2h30`, Semana 6 = `3h00`, Semana 7+ = teto de `3h30/dia` (incluindo os 6 projetos práticos a `3h30/dia`).
  - Preservados integralmente no topo do novo Dia 01 (`02/12/2026`) os 6 itens já concluídos em 30/11 (`Quiz 8–11`, `Aulas 112–113`) sem consumir a meta de 1h de aulas novas (`1h03` novas a partir da `Aula 114`), mantendo 100% dos IDs `udemy-*` e `projeto-*` intactos.
  - Mantidos todos os bloqueios de fins de semana, viagens pessoais, recessos de Natal/Ano Novo e feriados fora da escala de plantão 2027 (preservando `21/04/2027` Tiradentes e `02/11/2027` Finados como dias ativos).
  - Atualizados `scripts/generate-datascience-roadmap-v2.mjs`, `data/evolution/roadmap.json` e `app/admin/evolucao/datascience/page.tsx` para refletir dinamicamente os novos totais (**177 dias úteis · 571 horas · 02/12/2026 a 18/08/2027**).
  - Snapshot `roadmap` sincronizado em Produção no Supabase via `npx tsx scripts/evolution-import-sources.ts --only roadmap` (`177 dias úteis, 2026-12-02 a 2027-08-18`).

## 2026-12-01 16:05 (America/Sao_Paulo) — Painel Diário Integrado de Estudo + Carreira (LinkedIn, Postagens, Vagas & Currículo)

- **O que foi feito**:
  - Redesenhado o card de cada dia útil em `components/evolution/RoadmapBoard.tsx`, `components/evolution/RoadmapCareerBlocks.tsx` e `app/admin/evolucao/evolution.css`:
    - Removida a lista duplicada de aulas dentro do card do curso (substituída por barra compacta `Nome do Curso + Abrir curso ↗` e bloco único **Aulas de hoje** com checkboxes).
    - Adicionadas badges no cabeçalho fechado de cada dia (`Projeto`, `Bio/Sobre`, `+Competência`, `Post LinkedIn`, `Vagas & CV`, `Sexta de Vagas`).
    - Criado bloco **Atualização no LinkedIn Hoje** com checkboxes reais persistidos em `evo_roadmap_progress` no Supabase, botões de copiar (Bio, Sobre, Competências, Rascunho de Post) e links diretos para o LinkedIn.
    - Criado bloco **Vagas Destravadas & Passo a Passo do Currículo (CV)** nos 6 marcos de desbloqueio (Dias 22, 51, 82, 102, 118 e 150) com cargos-alvo, busca booleana em 1 clique no LinkedIn Jobs (Brasil e Europa/Global), título de CV, palavras-chave ATS, bullets prontos, checklist marcável e modelo de **Currículo em Inglês (EN)** a partir do Dia 82.
    - Adicionada rotina automática **Sexta de Vagas** em todas as sextas-feiras a partir do Dia 22 (`04/01/2027`).
  - Atualizados `lib/evolution/types.ts` e `scripts/generate-datascience-roadmap-v2.mjs` adicionando `careerPosts` (15 postagens estratégicas *Build in Public*) e `jobMilestones` (6 playbooks completos de vagas/currículo) mantendo 100% preservados todos os IDs `udemy-*` e `projeto-*` e o progresso salvo.

## 2026-11-28 23:04 (America/Sao_Paulo) — Atualização completa do radar editorial e concorrentes do Rocha Tech

- Coleta oficial via YouTube Data API v3 nos 24 canais concorrentes do Rocha Tech: 4.018 vídeos monitorados na janela de 365 dias (246 vídeos novos catalogados, 3.512 contadores de visualizações atualizados, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-28.json`.
- Radar ampliado com 3 novidades verificadas de fontes primárias: Google lança Gemini 4 Neon e libera MCP Apps interativos no Google Antigravity (96 pts), OpenAI unifica Chat e Work no ChatGPT e detalha arquitetura do Codex Sandbox (86 pts) e Anthropic conclui IPO histórico na Nasdaq (ANT) e revela migração da API do Claude para Rust (76 pts).
- Sincronização em produção no Supabase (Run ID: `ef336bd5-0857-45c4-b41a-2a68dc4b83d5`): 57 conteúdos (3 novos e 54 atualizados), 20 tendências e 18 ideias ativas (nota de corte >= 80) reavaliadas pela Fórmula de 5 Pilares com 72 abordagens e regra de ouro editorial (título, nota e tag alinhados à abordagem vencedora).
- Reconstrução do snapshot seguro (`lib/evolution/intelligence-snapshot.json`): 4.018 vídeos, 24 canais e Top 15 oportunidades lideradas por Sanji Nai-Chien (#1, 2,013M views, 90 pts), Money Talk With Leon (#2, 1,119M views, 90 pts) e Sanji Nai-Chien (#3, 1,734M views, 87 pts).
- Bateria de testes unitários (969 pass, 0 fail) e typecheck (exit 0) aprovados com 100% de sucesso.

## 2026-11-22 08:50 (America/Sao_Paulo) — Novo Roadmap FDE & Engenharia de IA Aplicada (150 Dias Úteis / 600 Horas)

- **O que foi feito**:
  - Recalibrado o roadmap da Central de Evolução (`/admin/evolucao/datascience`) para o perfil **Forward Deployed Engineer (FDE) & Engenharia de IA Aplicada (Júnior Avançado)**, baseado em 32 vagas reais do Brasil e da Europa.
  - Expandida a grade canônica `data/evolution/udemy-curricula.json` para **33 cursos oficiais** (5.359 itens canônicos), adicionando os 8 novos cursos confirmados na assinatura (Agentic AI 2026, LangChain/LlamaIndex/Groq, LLMs & Agentes para Empresas, Django REST Framework, PostgreSQL, RabbitMQ na Prática, GitHub Actions CI/CD e AWS na Prática).
  - Filtro cirúrgico **aula por aula** (`scripts/generate-datascience-roadmap-v2.mjs`): eliminadas todas as aulas básicas já dominadas em `Dias do Roadmap` e aulas redundantes, mantendo **2.233 itens ativos** distribuídos em **93 dias de aulas** + **57 dias de projetos práticos** = **150 dias úteis (600 horas planejadas, 4h/dia)**.
  - Calendário ajustado para **30/11/2026 a 08/07/2027**, respeitando finais de semana, viagens pessoais (23 a 27/11/2026, 08 a 10/03/2027 e 26/03/2027), recessos de Natal (24 e 25/12) e Ano Novo (31/12 e 01/01) e a escala oficial de plantão de feriados 2027 (mantendo 21/04 Tiradentes e 02/11 Finados como dias ativos de estudo por estarem na escala de Carlos, e bloqueando os feriados de folga).
  - Atualizados os 6 grandes projetos FDE em `lib/evolution/study-projects.ts` e seus datasets sintéticos em `public/evolution/datascience-projects/`, os 31 marcos de competências do LinkedIn e as 7 etapas de evolução de Título e Sobre (incluindo o Marco 0 para aplicação imediata).
  - Snapshot `roadmap` sincronizado em Produção no Supabase via `scripts/evolution-import-sources.ts --only roadmap`.

## 2026-11-13 21:20 (America/Sao_Paulo) — Transição Completa para Engenharia de IA Aplicada na Central de Evolução

- **O que foi feito**:
  - Reestruturado o roadmap da Central de Evolução (`/admin/evolucao/datascience`) para **Engenharia de IA Aplicada**, alinhado ao plano de 3 fontes de renda (Vagas CLT/Remoto, Agência B2B e YouTube).
  - Integrados 4 novos cursos à grade canônica `data/evolution/udemy-curricula.json` (totalizando 25 cursos oficiais):
    - `Curso de Python 3 do básico ao avançado` (Luiz Otávio)
    - `JavaScript e TypeScript do básico ao avançado` (Luiz Otávio)
    - `Docker para Desenvolvedores (com Swarm e Kubernetes)` (Matheus Battisti)
    - `n8n do Zero ao Profissional - Automações e Agentes de IA` (Ricardo Pacheco)
  - Curadoria gerada em `scripts/generate-datascience-roadmap-v2.mjs`:
    - 64 dias úteis (16/11/2026 a 24/02/2027), 259,5 horas planejadas (4h/dia).
    - 3 prioridades: Fundamentos & APIs, Automação Low-Code & LLMs, RAG & Agentes & Cloud.
    - 24 dias de projeto dedicados para as 6 provas de capacidade 3 em 1.
    - 19 marcos de competências para o LinkedIn com evidências de conclusão.
    - 6 evoluções graduais de título profissional (LinkedIn Sem Exagero).
  - Gerados datasets sintéticos e documentação em `public/evolution/datascience-projects/` para os 6 projetos: `gateway-webhooks`, `orquestrador-n8n`, `rag-multitenant`, `enxame-agentes`, `evals-guardrails`, `enterprise-deploy-aws`.
  - Atualizadas as interfaces em `app/admin/evolucao/datascience/page.tsx` e `lib/evolution/study-projects.ts`.
  - Snapshot `roadmap` importado e validado em Produção no Supabase via `scripts/evolution-import-sources.ts --only roadmap`.
- **Evidências**:
  - `npx tsc --noEmit`: 0 erros.
  - `npm test`: 970 testes (969 pass, 1 skipped, 0 fail).
  - `npm run lint`: 0 erros.
  - `npx tsx scripts/evolution-import-sources.ts --only roadmap`: `Snapshots importados para a Central de Evolução: roadmap. Roadmap verificado: 64 dias úteis, 2026-11-16 a 2027-02-24`.

## 2026-11-12 18:25 (America/Sao_Paulo) — Implementação de Nota de Corte de 80 para Ideias de Vídeo

## 2026-11-12 16:02 (America/Sao_Paulo) — Recalibração do Cronograma de Data Science na Central de Evolução

- **O que foi feito**:
  - Atualizada a data de início do roadmap de Data Science para **16/11/2026** (segunda-feira).
  - Adicionadas regras de bloqueio no gerador (`scripts/generate-datascience-roadmap-v2.mjs`) para:
    - Pular fins de semana (sábados e domingos);
    - Pular 20/11/2026 (feriado Consciência Negra);
    - Pular 23/11 a 27/11/2026 (viagem pessoal), retomando em 30/11/2026;
    - Pular 25/12/2026 (feriado Natal);
    - Pular 31/12/2026 e 01/01/2027 (recesso e Confraternização Universal), retomando em 04/01/2027.
  - O período total calculado foi recalibrado para **16/11/2026 a 30/03/2027** (88 dias úteis mantidos).
  - Executada a importação do snapshot `roadmap` para a tabela `evo_source_snapshots` no Supabase Production (`evolution-import-sources.ts --only roadmap`).
  - Preservado integralmente o progresso preexistente de 18 tarefas já concluídas pelo usuário.
  - Atualizadas as documentações em `docs/DATASCIENCE-ROADMAP-VAGAS-2026.md`, `PERFIL-CARLOS.md` e `DataScience/_IA/ESTADO-ATUAL.md`.
- **Evidências**:
  - `node scripts/generate-datascience-roadmap-v2.mjs`: `88 dias úteis, 356.8h, start: 2026-11-16, end: 2027-03-30`.
  - `node scripts/validate-udemy-roadmap.mjs`: 21 cursos, 2645 itens canônicos, 1885 itens ativos, 760 preservados, 88 dias.
  - `npx tsx scripts/evolution-import-sources.ts --only roadmap`: `Snapshots importados para a Central de Evolução: roadmap. Roadmap verificado: 88 dias úteis, 2026-11-16 a 2027-03-30`.

## 2026-11-12 12:45 (America/Sao_Paulo) — Hotfix Mobile: Inputs de Data/Horário, Degradê do Regulamento e Ícones RSC

- **O que foi feito**:
  - Corrigido overflow horizontal de `<input type="date">` e `<input type="time">` no Safari iOS em `app/arenas/[handle]/alugar/RentalPaymentUI.tsx` e `app/arenas/[handle]/diaria/DiariaPaymentUI.tsx` (`min-w-0`, `max-w-full`, `appearance-none`, `grid-cols-1 sm:grid-cols-2` e padding inferior `pb-36`).
  - Corrigido degradê inferior em `components/campeonatos/ExpandableTextBlock.tsx` de `from-app-bg` para `from-white via-white/85 to-transparent` sobre cards com fundo branco.
  - Corrigido erro de serialização RSC em `components/arena/ArenaProFeatureGate.tsx` usando `iconName: "target" | "trophy"`.
- **Evidências**:
  - `npm run typecheck`: exit 0.
  - `npm test`: 970 testes, 969 pass, 1 skipped, 0 fail.
  - PRs #190 e #191 aprovadas no CI (`verify`) e squash-merged em `master` (`dd5a686` e `11f53a6`).
  - Deploy `Vercel – rank-ftv` com status `success`.
>>>>>>> 9955674 (feat(evolucao): migra formacao para Engenharia de IA Aplicada e novos 6 projetos)

## 2026-11-12 10:47 (America/Sao_Paulo) — Horários Opcionais em Campeonatos, Artes Rank Football, Correção Plano Pro e Rotas da Arena

- **O que foi feito**:
  - Criada e aplicada em produção (`aws-1-us-east-1.pooler.supabase.com:5432`) a migration `supabase/add-championship-optional-times.sql` adicionando `prevenda_hora_inicio`, `inscricoes_hora_inicio`, `hora_inicio` e `hora_fim` (`HH:MM` opcionais) em `championships`, com atualização de `lib/supabase/database.types.ts`, `lib/championship-update-schema.ts`, fluxos de criação/edição (`/painel/novo-campeonato` e `/painel/campeonatos/[id]/editar`), `Cronograma` público (`app/campeonatos/[id]/page.tsx`) e seed/registro demo `c1000000-0000-4000-8000-000000000001`.
  - Geradas e integradas as artes `public/arenas/rank-football-destaque.webp` (`1600×520`) e `public/arenas/rank-football-card.webp` (`1000×800`) para `Rank Football` (`ArenaCard.card_banner_url`, `app/arenas/page.tsx`, `scripts/seed-rank-football-arena-demo.mjs` e registro demo `a1000000-0000-4000-8000-000000000001`).
  - Corrigido `components/arena/ArenaShell.tsx` passando `tierId={tierId}` para `ArenaPlanLimitBanner`, evitando exibição do alerta de 30 alunos do Plano Start quando o Plano Pro está ativo.
  - Corrigidos links de criação em `app/arena/[handle]/torneios/page.tsx` para `/painel/novo-campeonato` e criadas rotas alias `app/arena/[handle]/radar-ante-evasao/page.tsx` e `app/arena/[handle]/torneios-internos/page.tsx`.
- **Evidências locais**:
  - `node --import tsx --test lib/championship-optional-times.test.ts`: 3/3 pass, 0 fail.
  - `npm test`: 970 testes, 969 pass, 1 skipped, 0 fail.
  - `npm run typecheck`: exit 0.
  - `npm run lint`: exit 0 (0 errors, 1407 warnings pré-existentes; 0 errors nos arquivos alterados).
  - `npm run audit:prod`: exit 0 (1 low, 0 high/critical).
  - `npm run build`: exit 0 (Next.js 16.4.2 Turbopack).

## 2026-11-12 09:50 (America/Sao_Paulo) — Recalibração Editorial do Canal Carlos Rocha e Coleta Completa com Likes/Views

- Coleta completa via YouTube Data API v3 (`Carlos Rocha - YT/scripts/collect-competitors.mjs`) nos 17 canais concorrentes atualizando visualizações, **curtidas públicas (likes)** e comentários: **1.653 vídeos** coletados diretamente (**7 novos lançamentos** recentes) e 1.653 thumbnails JPEG válidas.
- Atualização de `lib/evolution/carlos-rocha-rank.ts`, `components/evolution/CarlosRochaOutlierRank.tsx` e reconstrução de `lib/evolution/carlos-rocha-rank-snapshot.json` (**17 canais, 1.677 vídeos indexados**, incluindo campo `likes`).
- Recalibração completa da Biblioteca Editorial (`lib/evolution/carlos-rocha-library.ts`, `lib/evolution/carlos-rocha-library.json` e `components/evolution/CarlosRochaCenter.tsx`):
  - Adição do campo `stage: "ready_now" | "post_launch"` com badges visuais separando **13 ideias prontas agora (pré-lançamento)** de **11 ideias pós-lançamento** (que dependem do RankFTV em uso por arenas ou meses contínuos de estudo).
  - Remoção definitiva de temas de rotina CLT, confissões íntimas de angústia/culpa, remoção do rótulo `(CLT)` e substituição das Oportunidades com foco em construção/lançamento do RankFTV, automações com IA, movimento proativo, silêncio reflexivo e carreira Brasil vs exterior.
- Validações: typecheck (`tsc --noEmit`), suíte completa de testes unitários (`npm test`) e ESLint (`npm run lint`).

## 2026-11-11 22:42 (America/Sao_Paulo) — Refinamento do Campeonato Demo, Nova Arena Pro "Rank Football" Exclusiva do CEO e Rollout

- **Campeonato demonstrativo (`scripts/seed-circuito-rankftv-demo.mjs`):**
  - Executado no banco de produção preservando integralmente os 4 campeonatos reais existentes (`BRASIL OPEN DE FUTEVÔLEI`, `Copa Bahia`, `Estação Open - Etapa Itacaré` e `TAFC Goiânia`).
  - Reduzida a plateia de `685` para `260` ingressos (`R$ 16.450,00` de plateia + `R$ 11.520,00` de `64` duplas = `R$ 27.970,00` brutos).
  - Inseridas `10` despesas operacionais realistas no DRE (`championship_expenses`: arbitragem, transmissão YouTube, tendas/som/iluminação, equipamentos de quadra, água/isotônicos/gelo/frutas, uniformes, premiação/troféus, fotógrafo/social media, staff/segurança/limpeza e posto médico — total `R$ 22.250,00`, `7` pagas e `3` a vencer), além de `4` lotes (`pricing_tiers`), `3` cupons (`coupons`), `2` comunicados (`championship_notices` com `kind` `schedule` e `important`) e `60` partidas no chaveamento.
- **Nova Arena Pro demonstrativa "Rank Football" (`scripts/seed-rank-football-arena-demo.mjs`):**
  - Removidas as 2 arenas antigas do CEO (`Teste` `15ea5f0e-ce97-4654-a919-694575b275c1` e `PRF & PF` `35713cf2-a61a-4089-910e-97288dcb30fe`).
  - Criada exclusivamente para o CEO a arena `Rank Football` (`@rank-football`, `a1000000-0000-4000-8000-000000000001`) em Salvador/BA com assinatura `arena_subscriptions` (`plano: "pro"`, `status: "ativo"`), `5` planos, `6` turmas, `34` alunos ativos recorrentes (`@demo.rankftv.internal`), `311` mensalidades em `12` meses (`R$ 80.409,50` pagos + `6` cobranças pendentes), `2.960` presenças em `12` meses, `8` diárias avulsas e `8` locações de quadra.
- **Funcionalidades Arena Pro, Financeiro 12m e Gating CEO:**
  - Adicionados [`lib/arena-subscription.ts`](lib/arena-subscription.ts), [`lib/arena-radar-evasao-core.ts`](lib/arena-radar-evasao-core.ts), [`lib/arena-radar-evasao.ts`](lib/arena-radar-evasao.ts), [`components/arena/RadarEvasaoClient.tsx`](components/arena/RadarEvasaoClient.tsx), [`lib/arena-demo.ts`](lib/arena-demo.ts) e [`lib/arena-demo-access.ts`](lib/arena-demo-access.ts).
  - Conectado `getArenaTierId` em `app/arena/[handle]/layout.tsx`, `assinatura/page.tsx`, `relatorios/page.tsx`, `radar-evasao/page.tsx`, `torneios/page.tsx` e `app/arenas/[handle]/assinar/[planId]/actions.ts`; ampliado [`lib/arena-financeiro.ts`](lib/arena-financeiro.ts) e [`components/arena/FinanceiroDashboard.tsx`](components/arena/FinanceiroDashboard.tsx) para série histórica de `12` meses; protegidas `/arenas` e todas as subrotas/actions públicas de `/arenas/[handle]/*` contra acesso não-CEO à arena demo.
  - Verificação direta nos dados reais do Radar Anti-Evasão: `34` ativos, `12` em alerta (`7` críticos, `5` atenção), `22` saudáveis, `R$ 3.028,80` mensais em risco (`65%` de engajamento).
- **Validação pré-merge (`feat/demo-championship-and-rank-football-arena`):**
  - `npm test`: `967` testes em `115` suítes (`966` pass, `0` falhas, `1` skipped pré-existente, incluindo 4 novos casos em `lib/arena-pro-and-demo.test.ts`).
  - `npm run typecheck`: `0` erros.
  - `npm run lint`: `0` erros (`1406` warnings pré-existentes; `npx eslint` nos novos arquivos da Arena também com `0` erros).
  - `npm run audit:prod`: exited `0`.
  - `npm run build`: `79/79` rotas compiladas com sucesso (`exit 0`).
  - Verificação HTTP local pós-build em modo anônimo (`next start`): `GET /arenas` sem exibir `Rank Football` (`contains_rank_football=False`) e `GET /arenas/rank-football` renderizando `Erro 404` / `Página não encontrada` (`contains_rank_football=False`), além de `/sitemap.xml` sem o campeonato ou arena demo.

## 2026-11-11 20:20 (America/Sao_Paulo) — Aplicação completa da Nova Identidade Visual Oficial (Forest Teal + Light Beige + Lime Green + Vivid Orange)

- **Tokens, CSS global e preservação do Life OS (`app/globals.css`):** atualizados `--color-app-bg` (`#FBE9D1`), `--color-surface` (`#FFFFFF`), `--color-surface-2` (`#FFF8EE`), `--color-border` (`#E5CFAF`), `--color-ink` (`#0E4937`), `--color-ink-muted` (`#3E685A`), `--color-brand-dark` (`#0E4937`), `--color-brand-dark-2` (`#155C46`), sombras (`rgba(14, 73, 55, ...)`), tokens semânticos de marca/acento (`--color-brand` `#FF5D00`, `--color-brand-hover` `#E05100`, `--color-brand-ink` `#B84300`, `--color-brand-soft` `#FFF0E6`, `--color-brand-border` `#FFB385`, `--color-accent` `#72BF00`, `--color-accent-ink` `#092B20`, `--color-accent-soft` `#EAF8D2`, `--color-accent-border` `#97D439`) e feixes animados (`#72BF00 -> #FF5D00`) na sidebar desktop e contorno das sheets. Seção `.life-os-theme` e rotas pessoais (`/admin/{evolucao,gasto-mensal,youtube,performance}`) preservadas integralmente.
- **Logotipo, navegação e páginas comerciais (`app/`, `components/`, `lib/`):**
  - Ícones `app/icon.png` e `public/brand-icon.png` recoloridos de `#0000FF` para `#FF5D00` com estrela branca; wordmarks atualizados (`Rank` branco + `FTV` `#72BF00` sobre `#0E4937`; `Rank` `#0E4937` + `FTV` `#FF5D00` sobre fundo claro); pill `Rank FTV` e aba ativa da `BottomNav` em `#FF5D00`.
  - Migração sistemática de classes `blue-*`, `indigo-*`, `bg-gray-900` estrutural, `bg-slate-9*` e hexes legados em shell, Home, listagem e detalhe de campeonatos, chaveamento (UI em `BracketView.tsx` + exportador SVG `lib/bracket-export.ts`), `/para-voce`, autenticação/FocusedLayout, perfil visitante/autenticado, Painel do Organizador (preservando cards DRE/financeiros em fundo branco limpo), módulo Arena/Arenas, Admin comercial e e-mails transacionais (`lib/email/templates.ts`).
  - Detalhe do campeonato (`app/campeonatos/[id]/page.tsx`): CTA `Sou atleta` atualizado para gradiente suave `#FFF3EB -> #FFFFFF` com borda `2px` `#FF5D00` e selo `INSCRIÇÃO` `#72BF00`/`#092B20`; `Vou assistir o evento` em `bg-brand-dark` (`#0E4937`) + detalhe `#72BF00`; `Ver ao vivo` preservado em branco com borda/pulso `#DC2626`.
  - Regra estrita de contraste verificada: `#72BF00` como cor de texto restrito a superfícies escuras `#0E4937` e sempre pareado com `#092B20` quando usado como fundo (`bg-accent`).
  - Atualização de asserções nos testes `lib/checkin-flow.test.ts` (`text-brand-ink`) e `lib/guest-profile-and-promo.test.ts` (`md:max-w-[780px]`).
- **Artes oficiais da Home e ícone `R` integrados (20:30, `America/Sao_Paulo`):**
  - Substituídos `public/banners/para-organizadores-arenas-desktop.webp` (`1600x460`, 72 KB) e `public/banners/para-organizadores-arenas-mobile.webp` (`1200x800`, 76 KB) com composição nas novas cores Forest Teal + Lime Green + Vivid Orange.
  - Atualizados `PromoOrganizadoresBanner.tsx` (`width/height` `1600x460` desktop e `1200x800` mobile, `alt` sincronizado), `app/page.tsx` (`md:max-w-[840px]`, resultando em `840x243` no desktop `1440px` — horizontal amplo e altura enxuta) e `lib/guest-profile-and-promo.test.ts` (`md:max-w-[840px]`).
  - Integrado o `R` original recolorido em `#FF5D00` com estrela vazada em `app/icon.png` (`512x512`) e recortado exatamente pelo bounding box (`448x424`) em `public/brand-icon.png` para preencher os selos circulares sem encolhimento por margem transparente.
- **Validação local (worktree `v1-wallet-release-clean`, branch `feat/paleta-forest-teal-vivid-orange`):**
  - Varredura `git grep` nas áreas comerciais sem ocorrências residuais de `blue-*`, `indigo-*`, `#0000ff`, `#202020`, `#17191f`, `#f3f5fa` ou `bg-gray-900`.
  - `npm test`: `963` testes em `112` suítes (`962` pass, `0` fail, `1` skipped pré-existente).
  - `npm run typecheck`: `0` erros.
  - `npm run lint`: `0` erros (`1378` warnings pré-existentes).
  - `npm run build`: concluído com sucesso (`79/79` rotas).
  - Auditoria visual Playwright headless contra `http://localhost:3000` (`next start` pós-build com `.next/cache/images` limpo): desktop (`1440x900`, banner `840x243`) e mobile (`440x956`, banner `408x273`) confirmaram sidebar `#0E4937`, fundo `#FBE9D1`, nova arte dos banners, ícone `R` `#FF5D00` com estrela vazada, `0` elementos `rgb(0, 0, 255)`, `0` violações de contraste e `0` erros de página/JS.

## 2026-11-11 18:32 (America/Sao_Paulo) — Banner 3D responsivo na Home (artes Desktop + Mobile e destaque seletivo)

- **Duas artes dedicadas full-bleed:** criadas e otimizadas em `.webp` sem moldura externa desperdiçada: `public/banners/para-organizadores-arenas-desktop.webp` (`1376x628`, `2.19:1` widescreen) e `public/banners/para-organizadores-arenas-mobile.webp` (`1264x848`, `1.49:1` compacta), destacando em azul apenas as palavras `"Campeonato"` e `"Arena"`.
- **Dimensionamento e remoção do padding duplicado (`app/page.tsx` e `components/home/PromoOrganizadoresBanner.tsx`):** removido o `px-6` extra do wrapper `bg-brand-dark` (que somava `48px` por lateral com o `PageContainer`), aplicado `-mx-2 md:mx-0` para margem lateral enxuta (`16px`) no mobile e ajustada a grade desktop para `md:col-span-5 lg:col-span-5 xl:col-span-4` (título) e `md:col-span-7 lg:col-span-7 xl:col-span-8` com `md:max-w-[840px]` para o banner crescer à esquerda sem deixar vão vazio.
- **Validação local:** `npx eslint`, `tsc --noEmit`, `npm test` (`963` testes em `112` suítes: `962` pass, `0` falhas, `1` skipped pré-existente) e inspeção visual via Playwright em `http://localhost:3000` (`440x956` -> banner `408x274` e `1440x900` -> banner `840x384`, `0` erros JS).

## 2026-11-11 18:08 (America/Sao_Paulo) — Visão deslogada em /perfil, banner 3D na Home e landing /para-voce

- **`/perfil` para visitantes deslogados:** removemos o `redirect("/login")` direto quando `!user` em `app/perfil/page.tsx` e criamos `components/perfil/PerfilVisitanteView.tsx` exibindo estado explícito de deslogado, avatar neutro, botões para `Fazer login` (`/login?next=/perfil`) e `Criar conta grátis` (`/cadastro`), atalhos públicos (`/meus-ingressos`, `/agenda`, `/campeonatos`) e convites para organizadores e arenas.
- **Banner 3D na Home (`app/page.tsx`):** geração e recorte da arte `public/banners/para-organizadores-arenas.webp` em `components/home/PromoOrganizadoresBanner.tsx`, inserida na faixa `bg-brand-dark` logo abaixo de "Encontre e participe dos melhores campeonatos do Brasil." no mobile (e coluna direita no desktop), com cantos arredondados e link direto para `/para-voce`.
- **Landing `/para-voce` (`app/para-voce/page.tsx`, `components/landing/ParaVoceClient.tsx`, `ParaVoceDetails.tsx`, `para-voce-data.ts`, `lib/para-voce-viewer.ts`):** dois submenus interativos (`Campeonato` | `Arena`, sincronizados via `?aba=`) alternando benefícios, regras reais de repasse/taxas ou planos Start/Pro e CTAs diretos conforme sessão, além da inclusão de `/para-voce` em `lib/dark-header.ts` e `app/sitemap.ts`.
- **Validação local:** testes unitários (`npm test`: 962 aprovados, 0 falhas, 1 skipped pré-existente, incluindo `lib/guest-profile-and-promo.test.ts`), `tsc --noEmit`, `next build`, `npm audit --omit=dev --audit-level=high` e inspeção visual via Playwright headless em `http://localhost:3000` (mobile 430x932 e desktop 1280x800, 0 erros de console).

## 2026-11-11 10:25 (America/Sao_Paulo) — Atualização completa do radar editorial e concorrentes do Rocha Tech

- Coleta oficial via YouTube Data API v3 nos 24 canais concorrentes do Rocha Tech: 3.903 vídeos monitorados na janela de 365 dias (19 vídeos novos catalogados, 2.205 contadores de visualizações atualizados, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-11.json`.
- Radar ampliado com 3 novidades verificadas de fontes primárias: Anthropic lança Claude Sheets e Whiteboards em beta para ideação visual e dados nativos (92 pts), OpenAI introduz Businesses in ChatGPT com perfis comerciais verificados no chat (85 pts) e Google expande Gemini no Workspace com AI Overview no Gmail e ações no Chat (78 pts).
- Sincronização em produção no Supabase (Run ID: `485b3ec9-129c-4d74-9490-6f259e7cbfa0`): 51 conteúdos (3 novos e 48 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag alinhados à abordagem vencedora).
- Reconstrução do snapshot seguro (`lib/evolution/intelligence-snapshot.json`): 3.903 vídeos, 24 canais e Top 15 oportunidades lideradas por Sanji Nai-Chien (#1, 1,308M views, 90 pts), Money Talk With Leon (#2, 1,040M views, 90 pts) e Iman Gadzhi (#3, 1,892M views, 88 pts).
- Bateria de testes unitários e typecheck aprovados com 100% de sucesso.

## 2026-11-11 10:15 (America/Sao_Paulo) — Adição do Concorrente Marcos Paulo e Atualização Completa do Canal Carlos Rocha

- Canal Marcos Paulo (`@marcospauloo`, 195 mil inscritos) adicionado oficialmente à base de concorrentes do canal Carlos Rocha via YouTube Data API v3 (`scripts/collect-competitors.mjs`).
- Base total consolidada em 17 canais, 1.646 vídeos coletados diretamente e 1.668 vídeos indexados com 100% de thumbnails JPEG válidas na janela anual (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-11.json`).
- Recálculo das medianas por canal e geração do ranking de outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (17 canais, 1.668 vídeos, 15 maiores outliers liderados por Bennett Luke a 366,6x e Bruno Nardon a 218,0x).
- Biblioteca Editorial preservada e calibrada de forma cumulativa com 20 pautas ativas (score >= 50).
- Suíte completa de testes unitários aprovada, typecheck limpo e lint aprovado.

## 2026-11-10 11:35 (America/Sao_Paulo) — Expansão ativa da Biblioteca de Ideias com sinais da concorrência no canal Carlos Rocha

- Incorporação de 4 novas pautas aprovadas por Carlos, formuladas a partir dos maiores outliers da concorrência (Bennett Luke 360,5x, Kamily Rebelatto 192x/73x/69x, Vinicius Figueiredo 88x, Daniel Lima 14,5x e João Curry):
  - `tec-05`: "A angústia de estudar todos os dias sem nenhuma garantia de que vai dar certo" (Score: 95)
  - `neg-06`: "Por que escolhi resolver um problema 'chato' no interior em vez de tentar inventar o próximo unicórnio" (Score: 94)
  - `cria-05`: "Trabalhar CLT e construir um negócio à noite: o cansaço real que ninguém posta" (Score: 93)
  - `vlog-04`: "Por que decidi que não preciso me mudar para São Paulo para fazer a vida acontecer" (Score: 92)
- Biblioteca de Ideias (`lib/evolution/carlos-rocha-library.json`) atualizada para 20 pautas cumulativas com versão `2026-11-10T11:30:00-03:00`.
- Interface `components/evolution/CarlosRochaCenter.tsx` atualizada com o bloco expandido de oportunidades prontas para gravação.
- Validação técnica completa: typecheck, lint, suíte de testes unitários e build de produção Next.js.

## 2026-11-10 10:28 (America/Sao_Paulo) — Atualização completa do radar editorial e concorrentes do Rocha Tech

- Coleta oficial via YouTube Data API v3 nos 24 canais concorrentes do Rocha Tech: 3.892 vídeos monitorados na janela de 365 dias (14 vídeos novos catalogados, 2.194 contadores de visualizações atualizados, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-10.json`.
- Radar ampliado com 3 novidades verificadas de fontes primárias: Claude Fable 5.2 e Mythos 5.2 lançados pela Anthropic (88 pts), OpenAI Control Room para auditoria e pausa de agentes autônomos em tempo real (80 pts) e novos processadores TPU 8tx / TPU 8i Max do Google para longos contextos e inferência confidencial (62 pts).
- Sincronização em produção no Supabase (Run ID: `d532dd8d-3a1a-4ef9-89f6-a3c02a485d25`): 48 conteúdos (3 novos e 45 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag alinhados à abordagem vencedora).
- Reconstrução do snapshot seguro (`lib/evolution/intelligence-snapshot.json`): 3.892 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,033M views, 90 pts) e Sanji Nai-Chien (#2, 1,260M views, 88 pts).
- Bateria de testes unitários e typecheck aprovados com 100% de sucesso.

## 2026-11-10 10:25 (America/Sao_Paulo) — Atualização completa do canal Carlos Rocha e ranking de 16 concorrentes

- Coleta oficial concluída para os 16 canais concorrentes do canal Carlos Rocha via YouTube Data API v3 (`scripts/collect-competitors.mjs`).
- Base total consolidada em 1.636 vídeos e 1.636 thumbnails JPEG válidas na janela de 365 dias (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-10.json`).
- Recálculo das medianas por canal e geração do ranking de 15 outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (1.657 vídeos indexados, 16 canais, teto de 3 vídeos por canal, Bennett Luke #1 com 360,5x da mediana e Bruno Nardon #2 com 218,1x).
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), mantendo as 16 ideias aprovadas com score >= 50 e alinhadas aos pilares reais ("Uma vida em construção, com algo real para mostrar").
- Validação técnica completa: typecheck, lint, suíte de testes unitários e deploy de produção.

## 2026-11-09 19:10 (America/Sao_Paulo) — Adição do concorrente João Curry ao canal Carlos Rocha

- Canal João Curry (`@curryjoao`, 1,05M inscritos) adicionado oficialmente à base de concorrentes do canal Carlos Rocha, totalizando 16 canais monitorados.
- Coleta oficial via YouTube Data API v3 (`scripts/collect-competitors.mjs`): 41 novos vídeos catalogados de João Curry com 100% de thumbnails válidas salvas em `Carlos Rocha - YT/Concorrentes/Joao Curry`. Base total consolidada em 1.657 vídeos indexados.
- Snapshot do ranking (`lib/evolution/carlos-rocha-rank-snapshot.json`) reconstruído para 16 canais e 1.657 vídeos, recalculando medianas e o Top 15 outliers (Bennett Luke #1 com 355.8x e Bruno Nardon #2 com 218.5x).
- Interface `components/evolution/CarlosRochaCenter.tsx` atualizada para renderizar contadores de canais e vídeos de forma dinâmica via snapshot.
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), integrando referências regionais de bastidores aos tópicos de negócios.

## 2026-11-09 12:26 (America/Sao_Paulo) — Atualização completa do radar editorial e concorrentes do Rocha Tech

- Coleta oficial via YouTube Data API v3 nos 24 canais concorrentes do Rocha Tech: 3.881 vídeos monitorados na janela de 365 dias (33 vídeos novos catalogados, 2.400 contadores de visualizações atualizados, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-09.json`.
- Radar ampliado com 3 novidades verificadas de fontes primárias: Google Gemini 4 Carbon e transição das APIs Gemini 2.5 (82 pts), Avaliação da METR sobre desenvolvimento de software com Claude acelerando a engenharia interna em mais de 2x (86 pts) e protocolo unificado de opt-out via robots.txt entre OpenAI, Anthropic, Google e Microsoft (64 pts).
- Sincronização em produção no Supabase (Run ID: `23da486f-0599-4787-bf2f-9d84276402ce`): 45 conteúdos (3 novos e 42 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag alinhados à abordagem vencedora).
- Reconstrução do snapshot seguro (`lib/evolution/intelligence-snapshot.json`): 3.881 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,028M views, 90 pts) e Iman Gadzhi (#2, 1,876M views, 87 pts; #3, 1,276M views, 86 pts; #5, 1,670M views, 85 pts).
- Bateria de testes unitários e typecheck aprovados com 100% de sucesso.

## 2026-11-09 12:18 (America/Sao_Paulo) — Atualização completa do canal Carlos Rocha e ranking de 15 concorrentes

- Coleta oficial concluída para os 15 canais concorrentes do canal Carlos Rocha via YouTube Data API v3 (`scripts/collect-competitors.mjs`).
- Base total consolidada em 1.615 vídeos indexados e 100% de thumbnails válidas na janela de 365 dias (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-09.json`).
- Recálculo das medianas por canal e dos 15 vídeos fora da curva no RankFTV (`lib/evolution/carlos-rocha-rank-snapshot.json`).
- Atualização e versionamento cumulativo contínuo da Biblioteca de Ideias (`lib/evolution/carlos-rocha-library.json`), com recalibração das pontuações (0 a 100) baseada nos sinais dos concorrentes e retenção de todas as 16 ideias aprovadas com score >= 50.
- Validação técnica completa: typecheck, lint, testes unitários e build de produção aprovados.

## 2026-11-07 18:10 (America/Sao_Paulo) — Atualização completa do canal Carlos Rocha e ranking de 15 concorrentes

- Coleta oficial concluída para os 15 canais concorrentes do canal Carlos Rocha via YouTube Data API v3 (`scripts/collect-competitors.mjs`).
- Base total consolidada em 1.604 vídeos indexados e 100% de thumbnails válidas na janela de 365 dias (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-07.json`).
- Recálculo das medianas por canal e dos 15 vídeos fora da curva no RankFTV (`lib/evolution/carlos-rocha-rank-snapshot.json`).
- Atualização e versionamento cumulativo contínuo da Biblioteca de Ideias (`lib/evolution/carlos-rocha-library.json`), com recalibração das pontuações (0 a 100) baseada nos sinais dos concorrentes e retenção de todas as 16 ideias aprovadas com score >= 50.
- Validação técnica completa: typecheck, lint, testes unitários e build de produção aprovados.

## 2026-11-06 16:20 (America/Sao_Paulo) — Atualização completa do radar editorial e concorrentes via YouTube API v3

- Base de concorrentes ampliada para 24 canais (adição de Felipe Borges - Fala IA! e Bianca Vilaplana).
- Coleta oficial pela YouTube Data API v3 com chave exclusiva do Rocha Tech: 3.853 vídeos analisados na janela de 365 dias (33 novos vídeos catalogados e 2.199 visualizações atualizadas), com zero falhas e zero fallbacks.
- Implementado fallback ordenado por resolução em `lib/youtube/competitors/storage.ts` para garantir integridade do download de thumbnails mesmo quando links QHD forem inexistentes no CDN.
- Sincronização em produção no Supabase via `scripts/youtube-import-research.ts`: Run ID `7ebdcb9c-3217-4734-94a8-6be1285ded41`, com 39 conteúdos verificados em 17 fontes ativas, 20 tendências e 24 ideias reavaliadas com 96 abordagens e cumprimento estrito da regra de ouro editorial.
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 15 oportunidades rankeadas pela ponderação editorial (65% IA aplicada / 25% sistemas e produtividade / 10% atualidades).
- Pull Request #138 aberta e mesclada em `master` (`f66a6f1`). Suíte de 893 testes unitários aprovada, typecheck sem erros e deploy em produção Vercel ativo com HTTP 200 em `https://www.rankftv.com/api/health`.

## 2026-11-05 13:50 (America/Sao_Paulo) — Homologação ponta a ponta do checkout parcelado Asaas Sandbox e reconciliação financeira (P0)

- Concluída a homologação transacional supervisionada do fluxo completo de compra parcelada com cartão de crédito no Asaas Sandbox:
  - Link de pagamento gerado: `sandbox.asaas.com/000/c/frqbly7pk4bo2nsj` para o `Campeonato Sandbox Financeiro 2026`.
  - Compra parcelada executada e aprovada pelo titular com sucesso em 3x de R$ 8,00 (total R$ 23,99): fatura gerada `20373087`, cobrança Asaas `pay_tozvaqe4kk7im0t1`.
  - Reconciliação no webhook do Asaas (`app/api/webhooks/asaas/route.ts`):
    - Revinculação automática e atômica de `athlete_tickets.asaas_payment_id` do link (`frqbly7pk4bo2nsj`) para o pagamento definitivo (`pay_tozvaqe4kk7im0t1`).
    - Revinculação de `financial_operations.provider_id` do link de pagamento para o ID da cobrança definitiva, prevenindo `FINANCIAL_PROVIDER_ID_CONFLICT`.
    - Ingresso confirmado com status `pago` e repasse retido em `aguardando_liquidacao` com data prevista de liquidação D+32 (`2026-12-07`).
    - Recebível do organizador (`organizer_receivables`) gerado com valor líquido de R$ 20,00 e liberação em D+32 (`2026-12-07`).
    - Operação contábil (`financial_operations`) concluída com status `confirmed` e amount R$ 23,99.
  - Testes automatizados: 904 testes aprovados (903 passaram, 1 ignorado, 0 falhas). TypeScript e audit prod com zero erros.
  - Marco P0 de parcelamento homologado em 100% com evidência real e visual.

## 2026-11-05 13:00 (America/Sao_Paulo) — Ativação dos e-mails oficiais de suporte e contato (P0)

- Concluída a ativação e homologação do canal oficial de e-mail no domínio `rankftv.com`:
  - Provedor: Cloudflare Email Routing para a zona `rankftv.com`.
  - Destino verificado: `carlosrocha0923@gmail.com` (status `Verified`).
  - Regras ativas:
    - `suporte@rankftv.com` -> `carlosrocha0923@gmail.com` (status `Active`).
    - `contato@rankftv.com` -> `carlosrocha0923@gmail.com` (status `Active`).
  - Segurança e integridade de DNS: registros MX da Cloudflare e SPF travados sem afetar o subdomínio transacional `send.rankftv.com` do Resend.
  - Marco P0 formalmente concluído. Progresso global da V1 elevado para **98% concluído** (141 de 144 marcos P0 concluídos; restam apenas 3 marcos).

## 2026-11-05 12:25 (America/Sao_Paulo) — Merge da PR #119 e Refinamento do Parcelamento via /v3/paymentLinks

- PR #119 mesclada com sucesso na `master` (commit `bb45952`), consolidando D+32, antecipação, repasses e Dossiê PCI SAQ A (`docs/PCI-SAQ-A-DOSSIE-CONFORMIDADE-V1.md`).
- Refinamento arquitetural para exibição nativa do seletor de parcelas no checkout hospedado do Asaas:
  - `lib/asaas.ts`: quando `metodo === 'credito'` e `maxInstallmentCount > 1`, a cobrança é criada via `POST /paymentLinks` com `chargeType: "INSTALLMENT"`, exibindo o dropdown completo de 1x a 21x/12x no checkout Asaas.
  - `lib/asaas-webhook-core.ts`: adicionado campo opcional `paymentLink?: string` no payload tipado `AsaasPaymentPayload`.
  - `app/api/webhooks/asaas/route.ts`: na validação de titularidade do pagamento (`paymentBelongsToRecord`), permitida correspondência pelo `payment.paymentLink`. Quando identificado vínculo por link, o webhook revincula atômica e seguramente o registro para o `payment.id` definitivo da transação.
  - `lib/installment-checkout.test.ts`: testes dedicados cobrindo a geração de link de pagamento parcelado e o tratamento de revinculação no webhook.
  - Suíte de testes: 904 testes totais (903 aprovados, 1 ignorado, 0 falhas). Typecheck e audit prod com zero erros/vulnerabilidades.
  - Progresso global P0 da V1 elevado para 97% (140 de 144 marcos concluídos; restam 4 marcos).

## 2026-11-05 11:00 (America/Sao_Paulo) — Auditoria geral completa de código, testes, segurança e pendências da V1

- Auditoria técnica profunda e revalidação de integridade global de todo o RankFTV solicitada por Carlos Rocha para alinhamento e orquestração de sub-agentes no Maestri:
  - Testes unitários (`npm test`): 903 testes totais em 107 suítes (902 aprovados, 1 ignorado, 0 falhas).
  - Verificação de tipos (`npm run typecheck`): `tsc --noEmit` concluído com zero erros.
  - Análise estática (`npm run lint`): `eslint .` concluído com zero erros (1.338 avisos de qualidade, imports diretos e complexidade arquitetural, catalogados sob P2 para refatoração pós-lançamento).
  - Auditoria de segurança de dependências (`npm audit --omit=dev`): zero vulnerabilidades em produção (`dompurify` 3.4.17 e `zod` 4.6.7).
  - Reconciliação dos marcos P0: confirmados 138 de 144 marcos concluídos (96% de conclusão).
    - PRs consolidadas na `master` (`11727d9`): PR #71 (carteira e saques com reserva atômica), PR #88 e PR #116 (dependências limpas), PR #117 (jurídico, termos, CDC e LGPD) e PR #118 (matriz de notificações N01–N15).
    - PR #119 (`feat/v1-installment-checkout`): parcelamento no checkout hospedado do Asaas pronto no Preview com CI verde, aguardando apenas conferência visual e merge.
  - Auditoria de segurança e integridade transacional de participantes:
    - O teste em Sandbox no formulário `/comprar` confirmou a atuação correta do trigger SQL `enforce_ticket_participant_category_uniqueness`, barrando atômica e confiavelmente tentativas de inscrição duplicada de atleta com CPF já registrado na categoria.
    - Mapeada melhoria de UX para P1: tornar a mensagem de erro mais específica indicando o atleta exato causador do conflito para reduzir atrito na ponta.
  - Documentação atualizada: `PENDENCIAS-V1.md` alinhado em 96%, `docs/IA/ESTADO-ATUAL.md` consolidado e cofre `Carlos Rocha` atualizado para orquestração fluida no Maestri.

## 2026-11-05 01:00 (America/Sao_Paulo) — Implementação do parcelamento hospedado no Checkout Asaas (PR #32)

- Implementação técnica dos 90% automatizados do parcelamento de inscrições:
  - Integração Asaas (`lib/asaas.ts`): suporte a `maxInstallmentCount` na criação de cobranças no checkout hospedado, com validação e clamp de 1 a 21 parcelas para pagamentos com cartão de crédito.
  - Orquestração de pagamentos (`lib/payment-flows.ts`): propagação de `maxInstallmentCount` pela action idempotente `createIdempotentCharge`.
  - Inscrições de atletas (`app/campeonatos/[id]/inscrever/actions.ts`): leitura de `max_parcelas_inscricao` da tabela `championships` e envio automático ao checkout do Asaas.
  - Compra de ingressos (`app/campeonatos/[id]/comprar/actions.ts`): leitura de `max_parcelas_ingresso` da tabela `championships` e envio automático ao checkout do Asaas.
  - Isolamento de segurança PCI: formulário de cartão continua hospedado externamente na URL da fatura do Asaas (`invoiceUrl`), sem trafegar nem armazenar PAN/CVV no banco do RankFTV.
  - Testes unitários dedicados em `lib/installment-checkout.test.ts` (3 novos testes aprovados; suíte global expandida para 903 testes totais, com 902 aprovados e 1 ignorado). Typecheck concluído com zero erros.
- A PR #32 legada com conflitos foi substituída pelo branch `feat/v1-installment-checkout` pronto para revisão visual final por Carlos Rocha.

## 2026-11-05 00:40 (America/Sao_Paulo) — Homologação da Matriz de Notificações de Campeonato N01–N15 (P0)

- Homologação da matriz N01–N15 de avisos de alteração de campeonatos:
  - Casos N01 a N03: validação de detecção determinística de alterações de data e local (gerando aviso durável com mensagem informativa para participantes) e supressão quando não há alterações relevantes.
  - Casos N04 e N05: deduplicação por e-mail normalizado e hash HMAC-SHA256 (`emailRecipientDigest`), impedindo múltiplos envios para a mesma pessoa física mesmo com caixa alta ou espaços diferentes.
  - Caso N06: elegibilidade estrita confirmando que apenas inscrições com `status_pagamento = "pago"` recebem comunicação, bloqueando estados pendente, estornado, cancelado ou expirado.
  - Casos N07 e N08: idempotência de reenvio com preservação de histórico por `dedupeKey` único por transição operacional.
  - Casos N09 e N10: backoff exponencial de tentativas (5, 10, 20, 40 min) com teto em 5 tentativas e transição terminal segura para o estado `suppressed`.
  - Casos N11 a N15: claim atômico via RPC com `FOR UPDATE SKIP LOCKED`, recuperação de claims presos após 15 min, autorização via `CRON_SECRET`, proteção de allowlist de destinatários e suporte a lotes de até 250 entregas.
- Testes unitários dedicados em `lib/championship-notices-matrix.test.ts` (10/10 testes aprovados; suíte global expandida para 900 testes totais, com 899 aprovados e 1 ignorado).
- Documento oficial da matriz restaurado e consolidado em `docs/MATRIZ-HOMOLOGACAO-NOTIFICACOES-V1.md`.
- Marco P0 formalmente concluído (progresso global da V1 em 91%).

## 2026-11-05 00:25 (America/Sao_Paulo) — Publicação dos Termos de Uso, Privacidade, Suporte Oficial e Políticas CDC/LGPD (P0)

- Atualização legal e regulatória das páginas públicas `/termos` e `/privacidade`:
  - Identificação: formalizada a operação pela pessoa física Carlos Gregório Rocha Batista como desenvolvedor e responsável pela plataforma RankFTV e controlador de dados pessoais.
  - Suporte oficial e SLA: publicados os canais de suporte (`suporte@rankftv.com`, `contato@rankftv.com` e canal de contingência), com atendimento de segunda a sexta das 09h00 às 18h00 (horário de Brasília), prazo de resposta de até 24 horas úteis para solicitações gerais e até 1 hora para suporte a ingressos no dia do evento.
  - Política de Cancelamento e Reembolso (CDC): direito de arrependimento de 7 dias com devolução integral de valores (incluindo taxa de serviço); cancelamento voluntário até 72h do evento; garantia de 100% de reembolso aos participantes em cancelamento do campeonato pelo organizador.
  - Privacidade e Encarregado LGPD: canal dedicado para exercício dos direitos de titular com prazo de atendimento de até 15 dias corridos (art. 19 da Lei 13.709/2018).
- Conclusão de 3 marcos P0 na linha de base da V1 (atingindo 90% de conclusão global).

## 2026-11-04 23:55 (America/Sao_Paulo) — Homologação transacional ponta a ponta do saque do organizador em Sandbox (PR #71)

- Homologação E2E supervisionada por Carlos Rocha no deployment de Preview da Vercel da PR #71:
  - Troca da chave Pix: a chave foi alterada no painel financeiro para a chave oficial de testes do Asaas Sandbox (`cliente-a00001@pix.bcb.gov.br`, mascarada como `cl***@pix.bcb.gov.br`). A validação do bypass de 48h de cooldown em Sandbox (commit `49bf6f7`) permitiu a substituição imediata sem retenção temporal indevida em ambiente de teste.
  - Solicitação de saque parcial: selecionado um lote de recebíveis totalizando R$ 365,00.
  - Reserva atômica: os recebíveis selecionados foram bloqueados no banco de dados via RPC idempotente (`reserve_organizer_withdrawal_receivables`), impedindo concorrência ou saque duplicado.
  - Integração com Asaas Sandbox: ordem de transferência Pix enviada com sucesso à API `/transfers` do Asaas e registrada no estado `provider_pending`.
  - Recálculo dinâmico de saldo: o Saldo Disponível foi reduzido de imediato de R$ 3.265,00 para R$ 2.900,00.
  - Feedback de usuário: o card financeiro atualizou em tempo real exibindo "R$ 365,00 reservado em solicitações em processamento" e o modal de saque apresentou o banner de confirmação: "Solicitação recebida. O valor permanece reservado até a confirmação do processador."
- Evidências registradas em captura de tela (`media_1793847285484_b90bc07e.jpg` e `media_1793847287831_da06e9af.jpg`).
- Marco P0 de Carteira e Saque do Organizador formalmente concluído. PR #71 apta e aprovada para merge em `master`.

## 2026-11-04 23:20 (America/Sao_Paulo) — Mensagem amigável de recusa de saque Pix e clareza na antecipação de cartão

- Ajuste solicitado por Carlos: melhoria na experiência do usuário ao solicitar saque e antecipação de cartão.
- Mensagens de erro de saque:
  - O fluxo de saque (transferência Pix / `payout`) não devolve mais a mensagem genérica de cartão ("O pagamento foi recusado").
  - Identificação de recusa do provedor bancário (Asaas) tratando especificamente: saldo insuficiente na conta do processador, recusa de chave Pix ou falha temporária.
  - Mensagem pública ajustada: "Saldo insuficiente na conta de pagamentos para concluir a transferência Pix." ou "Não foi possível concluir o saque via Pix. Revise seus dados ou tente novamente em instantes."
- Antecipação de vendas no cartão:
  - O botão "Antecipar cartão" deixa de ficar cinza/morto sem explicação quando o saldo pendente for zero.
  - Ao ser clicado com saldo pendente zerado, o modal abre e exibe mensagem transparente: "Nenhuma venda pendente no cartão de crédito para antecipar. Todo o saldo arrecadado já está liberado no Saldo Disponível para saque imediato via Pix."
  - Indicador numérico visual incorporado ao botão quando houver recebíveis antecipáveis.
- Validação: suíte de 890 testes passou (889 pass, 1 skipped), typecheck e lint com zero erros.

## 2026-11-04 20:20 (America/Sao_Paulo) — Seleção múltipla combinada de formas de pagamento

- Ajuste solicitado por Carlos: suporte a multi-seleção simultânea nos botões de pagamento (ex.: selecionar Cartão de Crédito e Cartão de Débito juntos).
- Funcionamento:
  - Os botões de forma de pagamento agora funcionam no modo toggle combinável (multi-select).
  - Clicar em "Cartão de Crédito" e depois em "Cartão de Débito" mantém ambos selecionados com seus respectivos destaques visuais (Azul para Crédito e Roxo para Débito).
  - A listagem exibe a união dos segmentos selecionados e o card de resumo calcula a soma consolidada das duplas e dos valores.
  - Clicar em "Todos" desmarca os filtros individuais e retorna à visão global.
  - A URL sincroniza as formas selecionadas separadas por vírgula (ex.: ?metodo=credit_card,debit_card).
- Validação: teste unitário em lib/financeiro-status-filtros.test.ts atualizado para testar combinações múltiplas; suíte completa de 890 testes passou (889 pass, 1 skipped), typecheck e lint passaram com 0 erros, build Turbopack de 78 rotas aprovado.
- Deploy: commit 890e67a enviado para chore/v1-wallet-release-clean (PR #71); CI (verify) e Vercel Preview aprovados e ativos.

## 2026-11-04 20:00 (America/Sao_Paulo) — Filtros avançados na listagem de pagamentos do campeonato

- Implementação solicitada por Carlos: filtros e controles interativos na listagem de pagamentos (/painel/campeonatos/[id]/financeiro/[status]).
- Métodos de pagamento: suporte a filtro com botões e contadores em tempo real para Todos, Pix (⚡), Cartão de Crédito (💳) e Cartão de Débito (🏦).
- Exibição visual: cada dupla na listagem agora exibe a identificação estilizada da forma de pagamento utilizada (Pix, Crédito, Débito).
- Período de pagamento: filtro por intervalo de datas (De e Até) calculado de forma precisa no fuso horário America/Sao_Paulo.
- Ordenação: opções para organizar por Data (Mais recentes / Mais antigas) ou por Valor (Maior valor / Menor valor).
- Busca rápida: campo integrado para busca instantânea por nome do atleta, dupla ou categoria.
- Sincronização: a URL é atualizada automaticamente (window.history.replaceState), preservando filtros em caso de recarregamento ou compartilhamento.
- Validação: adicionado teste unitário lib/financeiro-status-filtros.test.ts. A suíte completa passou com 890 testes (889 passados, 1 ignorado), typecheck aprovou com 0 erros, lint aprovou e o build Turbopack concluiu 78 rotas.
- Deploy: commits 992c29f e bc16e77 enviados à branch chore/v1-wallet-release-clean (PR #71); GitHub Actions CI (verify) e deploy Vercel Preview concluídos com sucesso.

## 2026-11-04 18:55 (America/Sao_Paulo) — Resolução de dependências P0, sincronização da Carteira e PR #71

- Correção de vulnerabilidades de produção: `dompurify` atualizado para `3.4.17` e `zod` para `4.6.7`. `npm audit --omit=dev` retornou zero vulnerabilidades; typecheck e 819 testes unitários passaram com 100% de sucesso.
- Sincronização da Carteira do Organizador: a branch `chore/v1-wallet-release-clean` (worktree isolado) foi mesclada com a master atual (`8ddb195`), resolvendo o atraso (`BEHIND`) de 39 commits. Passou em 885 testes unitários (1 ignorado), typecheck e build de 78 rotas.
- PRs no GitHub: PR #71 atualizada e enviada ao origin; CI (`verify`) e Vercel Preview concluídos com sucesso. A PR #33 legada foi encerrada.
- O endpoint de saúde do Preview (`/api/health`) respondeu HTTP 200 com `{"status":"ok"}`.
- Bloqueio observado para testes E2E/Sandbox: o projeto Supabase Sandbox (`obfqzifcvsqnygwmtpnx`) encontrava-se pausado por inatividade no painel do Supabase. A instância foi reativada por Carlos para a fase de homologação transacional.
- Documentação: `PENDENCIAS-V1.md` foi atualizado para 88% de conclusão (126/144 marcos P0).

## 2026-11-04 (America/Sao_Paulo) � Calibra��o Editorial da Biblioteca do Canal Carlos Rocha

- Calibra��o fina das pautas e formato da Biblioteca com Carlos: remo��o de corrida/treino caseiro, elimina��o da obriga��o de mostrar telas de computador e foco em di�logo franco olho no olho.
- Categorias consolidadas: Tecnologia, Dados & Carreira; Viagens & Vlogs com Hist�ria; Cria��o, YouTube & Resultados Reais; Neg�cios, Software & Viv�ncia Real.
- Pautas de finan�as restritas a resultados reais concretos (ganhos de 30 dias no YouTube, receita real do RankFTV); futev�lei restrito exclusivamente a dias de torneio/evento competitivo real; viagem a Itacar� planejada como vlog vivenciado no momento real (mar�o/2027).
- Valida��o: typecheck, eslint e 878 testes unit�rios aprovados com 100% de sucesso.

## 2026-11-04 (America/Sao_Paulo) � Hub de Ideias Acion�veis da Biblioteca do Canal Carlos Rocha

- Transforma��o da p�gina /admin/evolucao/carlos-rocha/biblioteca em um Hub de Recomenda��o Acion�vel de V�deos, estruturado por 4 categorias estrat�gicas (Tecnologia & Dados; Viagens & Vlogs com Hist�ria; Rotina, Estilo de Vida & Corrida; Carreira, Neg�cios & Decis�es).
- Aplica��o da Regra de Ouro: Versionamento Cumulativo (atualiza��o e evolu��o din�mica de notas de 0 a 100, sem substitui��o do zero, com crit�rio �nico de descarte para scores < 50).
- 20 ideias de alta convers�o estruturadas com cen�rio e log�stica na Bahia (Eun�polis, Porto Seguro, Arraial d'Ajuda, Ecoparque e Itacar�), premissa, tens�o, visual em tela e engenharia reversa dos concorrentes.
- Valida��o: typecheck, 878 testes unit�rios aprovados e build Next.js com sucesso.

## 2026-11-04 (America/Sao_Paulo) � Atualiza��o de Concorrentes e Oportunidades do Canal Carlos Rocha

- Coleta oficial da YouTube Data API executada para os 14 canais concorrentes do canal Carlos Rocha: 1.518 v�deos p�blicos e 1.518 thumbnails JPEG v�lidas na janela anual.
- Ranking de outliers atualizado no snapshot (lib/evolution/carlos-rocha-rank-snapshot.json) com os 15 maiores v�deos fora da curva contra a mediana de seus respectivos canais (m�ximo 3 por canal).
- Publica��o das 3 primeiras oportunidades de pauta formuladas no painel da Central (/admin/evolucao/carlos-rocha/oportunidades).
- Valida��o: typecheck, 878 testes unit�rios aprovados e build Next.js com sucesso.

## 2026-11-04 (America/Sao_Paulo) — Biblioteca e ranking do Canal Carlos Rocha

- Após aprovação de Carlos, a coleta oficial da YouTube Data API revisou os
  14 concorrentes. O resultado local contém 1.516 vídeos públicos e 1.514
  thumbnails válidas na janela anual; houve um vídeo novo desde a fotografia
  anterior de 1.515 vídeos.
- A Biblioteca foi atualizada para a direção editorial aprovada. O ranking
  independente de Concorrentes seleciona 15 outliers por visualizações em
  relação à mediana de cada canal, com teto de três por criador.
- Não houve migration, escrita no Supabase, segredo no código ou mudança nas
  rotas/subpáginas do Rocha Tech. O snapshot publicado contém apenas dados
  públicos necessários ao ranking.
- Validação local: typecheck, lint e build Next.js concluídos. Situação
  externa: aguardando PR, CI e deploy.

## 2026-11-06 (America/Sao_Paulo) — Atualização Diária do Canal Carlos Rocha

- Coleta oficial completa via YouTube Data API v3 dos 15 canais concorrentes cadastrados (1.600 vídeos indexados e 1.600 thumbnails válidas na janela de 365 dias).
- Recálculo das medianas por canal e atualização do ranking de outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` respeitando o teto de 3 vídeos por canal.
- Biblioteca de Ideias atualizada em `lib/evolution/carlos-rocha-library.json` com versão cumulativa contínua e 16 pautas ranqueadas.
- Verificação técnica completa: typecheck, lint, 904 testes automatizados e build de produção.

## 2026-11-05 (America/Sao_Paulo) — Atualização de Concorrentes e Biblioteca do Canal Carlos Rocha

- Adicionado o canal `@daniellimae` (Daniel Lima) à lista oficial de concorrentes, totalizando 15 canais e 1.595 vídeos monitorados na janela de 365 dias.
- Recalculado o snapshot estatístico de outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` mantendo o teto de 3 vídeos por canal.
- Atualizada a Biblioteca de Ideias em `lib/evolution/carlos-rocha-library.json` com base no versionamento cumulativo contínuo (score >= 50 mantido e evoluído) e validações práticas de SaaS/negócios.
- Verificação automatizada completa (typecheck, lint e 878 unit tests).

## 2026-11-04 (America/Sao_Paulo) — Central privada do Canal Carlos Rocha

- Escopo aprovado por Carlos: criar e publicar uma área independente em
  `/admin/evolucao/carlos-rocha`; preservar integralmente as subpáginas do
  Rocha Tech e não criar vínculo editorial ou de dados entre os canais.
- Implementação local: páginas de Visão, Concorrentes, Biblioteca e
  Oportunidades, protegidas pelo mesmo layout administrativo já autenticado.
  Não houve migration, escrita no Supabase ou dados pessoais no site.
- Coleta local: YouTube Data API v3, 14 canais, 1.515 vídeos e 1.514 thumbnails
  válidas, de 03/11/2025 a 04/11/2026. O cofre guarda os dados brutos; o código
  publicado não recebe chave, `.env.local`, thumbnail baixada ou arquivo local.
- Situação externa: Preview da PR #109 aprovado; merge e Production dependem da
  reconciliação com o `master`.

## 2026-11-03 20:00 -03:00 — Roadmap orientado pelas vagas em Production

- A PR `#107` foi mesclada no `master` pelo commit
  `bd9af6dfb469bfcfcfeed8209e923d80ab7ebb5c`. Os checks da PR passaram,
  incluindo lint, TypeScript, testes, build e testes de navegador.
- A Vercel concluiu o deployment de Production associado ao commit de merge.
- O importador atualizou exclusivamente o snapshot `roadmap` no Supabase. O
  snapshot `rankftv`, outras tabelas e o progresso existente não foram
  alterados.
- A leitura após o upsert confirmou 88 dias úteis, de 03/11/2026 a 09/03/2027,
  preservando a grade canônica com 2.645 itens e a rota ativa com 1.885 itens.

## 2026-11-03 -03:00 — Curadoria do roadmap de Data Science pelas vagas reais

- A grade autenticada integral de 21 cursos e 2.645 itens foi preservada como
  fonte canônica. O gerador passou a selecionar a rota ativa sem apagar ou
  renumerar itens oficiais.
- Com base nas vagas fornecidas por Carlos e nas práticas comprovadas, a rota
  ativa ficou com 1.885 itens oficiais, 88 dias úteis e 356,8 horas, de
  03/11/2026 a 09/03/2027. Outros 760 itens permanecem no snapshot canônico.
- A dificuldade foi calibrada como júnior forte, exposto a exigências
  recorrentes de pleno. Foram removidas repetições básicas demonstradas, mas
  mantidos os assuntos que ainda não possuem evidência de domínio.
- Os seis projetos aprovados passaram a encerrar com documentação e publicação
  no LinkedIn. Foram configurados seis marcos de título e 29 alertas de
  competências ligados à conclusão do conteúdo correspondente.
- O validador passou a conferir que todos os itens ativos existem na grade
  canônica, mantêm IDs e metadados oficiais, não se repetem e declaram a
  quantidade excluída sem exigir que toda a grade apareça na agenda ativa.
- Validações locais: gerador e validador aprovados; ESLint sem erros e build
  webpack concluído com TypeScript, 78 páginas e geração estática aprovados.
  A suíte Node não chegou a executar as asserções: o carregador `tsx` falhou
  antes dos testes com `uv_os_get_passwd ENOMEM`, inclusive com concorrência 1
  e com um único arquivo. O bloqueio é do ambiente e permanece registrado.
- Nenhum deploy, migration ou escrita em Production foi realizado.

## 2026-11-03 16:01 -03:00 — Roadmap Udemy aplicado em Production

- O importador atualizou somente o snapshot `roadmap` da Central de Evolução;
  o snapshot das pendências RankFTV não foi alterado. A verificação remota
  confirmou 112 dias úteis, de 03/11/2026 a 12/04/2027, e 2.645 itens oficiais.
- A migração de progresso inseriu e verificou 26 conclusões canônicas antes de
  remover 21 IDs legados convertidos. O registro de Excel sem destino no plano
  atual permaneceu intacto como histórico.
- A consulta final de Production confirmou 26 conclusões ligadas ao novo
  roadmap, zero IDs convertidos remanescentes e exatamente um registro
  histórico fora do plano.
- O commit local `291873a` não foi enviado ao GitHub: a política de saída
  bloqueou o upload da grade e do roadmap enquanto a privacidade do remoto não
  estiver explicitamente confirmada. O dado de Production já está corrigido;
  publicar o código reprodutível continua pendente dessa autorização.

## 2026-11-03 15:59 -03:00 — Grade oficial completa e progresso do roadmap Udemy

- Foram consultados os 21 links cadastrados no roadmap pela API oficial de
  currículo da Udemy. O snapshot versionado contém 318 seções, 2.500 aulas e
  145 quizzes, simulações ou outras atividades, com IDs, números, nomes e
  durações oficiais disponíveis.
- O gerador deixou de depender da grade histórica do cofre e de quatro cursos
  resumidos por módulos estimados. O roadmap passou a ter 112 dias úteis,
  2.645 itens oficiais, 22 dias de projeto e 471,6 horas planejadas, de
  03/11/2026 a 12/04/2027.
- Os itens agora usam IDs estáveis derivados da Udemy. A consulta somente
  leitura de Production encontrou 22 conclusões legadas: 21 podem ser
  convertidas em 26 itens canônicos; a conclusão de Excel, curso ausente do
  plano atual, fica preservada sem exclusão. Nenhuma escrita em Production foi
  feita neste ponto do registro.
- Validação: conferência integral de 2.645 itens sem falta, extra, divergência
  ou duplicidade; lint e typecheck aprovados; 872 testes aprovados e 1
  ignorado; build webpack concluído com 78 páginas; `npm audit --omit=dev`
  reportou zero vulnerabilidades. O build Turbopack local falhou internamente
  ao iniciar o processo de PostCSS e foi revalidado com webpack.

## 2026-10-28 12:51 (America/Sao_Paulo) — Simplificação do plano de Data Science

- Por decisão de Carlos, a seção diária `Prática e entrega` foi removida do
  roadmap ativo. O plano passa a mostrar somente o curso, o link e as aulas
  numeradas, mantendo até quatro horas reservadas por sessão.
- Os três projetos de portfólio permanecem como as entregas práticas do ciclo.
  Os desbloqueios de serviço agora usam aulas concluídas e confirmações, sem
  depender de atividades ocultas.
- Snapshot local regenerado: 60 dias, 60 aulas, zero seção de prática. Nenhuma
  escrita no Supabase ou deploy havia ocorrido no momento deste registro.

## 2026-10-20 14:51 (America/Sao_Paulo) — Mix de efeitos sonoros no MP4

- Status: concluído localmente. A versão do vídeo foi re-renderizada com
  efeitos sonoros sincronizados, sem publicação, envio, impulsionamento,
  deploy, migration ou uso de serviço externo.
- Foram sintetizados localmente whooshes de transição, pops dos cards,
  clicks da grade de recursos e um brilho de dois tons no CTA. A faixa foi
  mixada em volume baixo abaixo da locução e possui 32 segundos.
- Export final revalidado: `videos/exports/rankftv-organizadores-v1.mp4`, com
  32 segundos, 1080 x 1920 px, 25 fps, H.264 e AAC mono. O stream de áudio
  apresenta volume nos cinco pontos de transição verificados.
- TypeScript, ESLint focado e `git diff --check` passaram sem erros.

## 2026-10-20 14:45 (America/Sao_Paulo) — Vídeo Motion para organizadores

- Status: primeira versão concluída localmente e aguardando aprovação de
  Carlos. Nenhuma publicação, impulsionamento, envio, deploy, migration ou
  alteração em serviço externo foi executada.
- Briefing: anúncio vertical 9:16 para Instagram Reels/anúncios, voltado a
  organizadores de campeonatos pequenos e médios. A mensagem é centralizar a
  operação do campeonato, com CTA para conhecer o RankFTV.
- Conteúdo: roteiro e cenas apresentam somente funções comprovadas no
  produto — inscrições, duplas, chaveamento, resultados, ingressos, check-in,
  financeiro e suporte próximo — sem números, depoimentos, parceiros ou
  garantias inventadas.
- Produção: criada rota isolada
  `/video-preview/rankftv-organizadores`, animação React com `motion/react`,
  locução local em português do Brasil com a voz Microsoft Maria, efeitos
  sonoros sintetizados para transições/cards/CTA e pipeline Playwright +
  `ffmpeg-static`. A credencial visível no editor não foi lida, usada, copiada
  ou registrada.
- Export: `videos/exports/rankftv-organizadores-v1.mp4`, 32 segundos, 1080 x
  1920 px, 25 fps, H.264 e áudio AAC mono. O arquivo final tem cerca de 4 MB.
- Qualidade: a primeira renderização foi descartada após identificar o
  indicador de desenvolvimento do Next.js. A segunda renderização ocultou o
  indicador; quadros das seis cenas e do encerramento foram inspecionados.

## 2026-10-20 14:11 (America/Sao_Paulo) — Home visual v2 e campeonatos demonstrativos

- Status: concluído no checkout local. O servidor de desenvolvimento ficou
  disponível em `http://localhost:3000`; nenhum deploy, migration, escrita no
  Supabase ou alteração em Production foi executado.
- A modernização visual v2 aprovada foi aplicada sem mudar o conteúdo ou as
  funcionalidades da home. O grid desktop foi corrigido para posicionar os
  destaques e a listagem na coluna esquerda, ao lado do card de acesso rápido,
  removendo o espaço vazio observado.
- Foram adicionados dois fixtures exclusivamente locais, protegidos por
  `NODE_ENV === "development"`: “Circuito Praia Azul — Etapa Rio” e “Copa
  Sunset de Futevôlei”. Os dois aparecem na listagem e somente o primeiro é
  inserido entre os três destaques; os campeonatos reais continuam vindo do
  Supabase.
- Duas imagens esportivas originais foram geradas com o ImageGen integrado,
  sem texto nem logotipos, e otimizadas para WebP em
  `public/banners/demo-circuito-praia-azul.webp` e
  `public/banners/demo-copa-sunset.webp`. Os dados e as imagens são apenas para
  demonstração visual e não representam eventos, clientes ou métricas reais.
- Validação observada: `npm run typecheck` aprovado; ESLint focado aprovado
  sem erros e com quatro avisos estruturais preexistentes em `app/page.tsx`;
  `git diff --check` aprovado. A home e os dois assets retornaram HTTP 200.
  Capturas Playwright finais em desktop e mobile confirmaram as três imagens,
  os dois cards e o alinhamento do grid. A primeira imagem do destaque passou
  a carregar de forma antecipada e a verificação final do navegador terminou
  sem avisos nem erros de console.

## 2026-10-20 10:56 (America/Sao_Paulo) — Limite visual da home definido

- Status: Carlos rejeitou a prévia v1 que transformava a home em uma página de
  aquisição; nenhum conceito foi implementado.
- Decisão aprovada: a home é uma superfície operacional da plataforma. Seu
  conteúdo, opções, seções e arquitetura devem permanecer como estão, sem hero
  comercial ou merchandising para captar organizadores.
- O símbolo e o logotipo atuais permanecem enquanto uma mudança específica não
  for aprovada separadamente.
- Próxima hipótese: modernizar somente o tratamento visual — grafite, azul de
  ação, contraste, superfícies, bordas, raios, sombras, tipografia, ícones e
  estados — sem criar, remover ou reorganizar funcionalidades.
- As imagens em `docs/brand/previews/` foram marcadas como histórico rejeitado
  e não devem orientar implementação.
- Nenhum código de runtime, asset de produção, deploy, serviço externo, banco
  ou dependência foi alterado.

## 2026-10-20 10:50 (America/Sao_Paulo) — Prévia visual v1 da marca e da home

- Status: prévia criada e aguardando aprovação explícita de Carlos; nenhuma
  mudança de UI foi implementada.
- A home local foi capturada em desktop e mobile. Como não havia navegador
  disponível na automação visual conectada, as capturas foram feitas com o
  Playwright já presente no projeto, sem interação com ambiente remoto.
- Foram gerados com ImageGen integrado três conceitos em
  `docs/brand/previews/`: evolução do símbolo “R”, home desktop e home mobile.
- A proposta prioriza o organizador no primeiro fold, apresenta inscrições,
  duplas, chaveamento, check-in e financeiro sem métricas inventadas e mantém a
  busca de campeonatos como jornada secundária do atleta.
- Referências usadas: capturas reais locais e `path1.png`. Os arquivos atuais
  foram preservados; nenhum asset de produção foi substituído.
- Nenhum deploy, serviço externo, banco, dependência ou código de runtime foi
  alterado.

## 2026-10-20 10:37 (America/Sao_Paulo) — Tom aprovado e auditoria visual

- Status: Carlos aprovou as regras práticas de tom; a etapa de identidade
  visual foi iniciada e nenhuma peça nova foi criada ou publicada.
- Tom aprovado: conversa com “você”, linguagem brasileira simples e direta,
  frases curtas, vocabulário do organizador, humor leve, poucos emojis e
  persuasão baseada em problema, benefício, prova e chamada para ação.
- Limites: sem jargão corporativo, pressão artificial, ataques a concorrentes
  ou garantias sem evidência.
- Materiais inspecionados: `app/icon.png`, `path1.png`, `ank FTV.png`,
  `public/rankftv-mockup.png`, os dois banners RankFTV existentes,
  `app/layout.tsx` e `app/globals.css`.
- Base observada: símbolo “R” com estrela, azul `#0000FF`, preto/grafite,
  branco, cinzas claros, tipografia Inter, alto contraste, linhas de movimento,
  fotografia esportiva e apresentações de tela.
- Foi proposta para aprovação uma evolução sport-tech da identidade existente,
  preservando símbolo e azul, com dourado/âmbar reservado ao Elite.
- Próxima etapa: aprovar ou ajustar a direção visual geral antes de fechar
  paleta, tipografia, fotografia, grafismos e templates.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:35 (America/Sao_Paulo) — Limites da marca aprovados

- Status: Carlos aprovou todas as percepções proibidas propostas; a entrevista
  continua aberta e nenhuma peça foi criada ou publicada.
- A marca não deve parecer amadora ou improvisada, fria ou distante,
  complicada ou burocrática, instável ou insegura, exagerada ou agressiva na
  venda.
- Foram propostas para a próxima aprovação regras práticas de linguagem direta
  e simples, conversa com “você”, humor leve, emojis moderados e persuasão
  baseada em benefício e prova.
- Próxima etapa: fechar as regras operacionais do tom de voz.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:30 (America/Sao_Paulo) — Percepção da marca aprovada

- Status: Carlos aprovou as quatro percepções propostas; a entrevista continua
  aberta e nenhuma peça foi criada ou publicada.
- Percepções prioritárias: confiável; organizada e simples; próxima; moderna e
  profissional.
- Valores derivados para orientar decisões: confiabilidade, organização,
  simplicidade, proximidade, modernidade e profissionalismo.
- Próxima etapa: aprovar os traços que a marca nunca deve transmitir antes de
  detalhar a linguagem verbal e visual.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:25 (America/Sao_Paulo) — Promessa central da marca aprovada

- Status: Carlos aprovou a proposta apresentada na rodada anterior.
- Promessa central aprovada: “Organize seu campeonato inteiro em um só lugar,
  com suporte de verdade e uma experiência profissional.”
- Hierarquia aprovada: organização completa do campeonato lidera a mensagem;
  suporte próximo e taxa competitiva funcionam como diferenciais.
- Próxima etapa da entrevista: definir valores e percepções prioritárias da
  marca antes de fechar tom de voz e identidade visual.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:23 (America/Sao_Paulo) — Entrevista de marca, rodada 6

- Status: formato da call Elite e limite da promessa de suporte registrados; a
  entrevista continua aberta e nenhuma página, campanha ou publicação foi
  criada.
- A call do Evento de Elite será agendada e personalizada, sem limite de tempo
  anunciado; terá o tempo necessário para explicar funcionalidades, revisar a
  configuração e tirar dúvidas.
- O WhatsApp será um canal de suporte normal e ativo durante o período de
  inscrições. Não será comunicado como plantão, atendimento 24 horas,
  disponibilidade ininterrupta ou resposta imediata.
- Horários, prazo esperado de resposta, detalhes de agendamento e eventual
  suporte especial no dia do campeonato permanecem sem promessa definida.
- Foi proposta para aprovação a promessa central “Organize seu campeonato
  inteiro em um só lugar, com suporte de verdade e uma experiência
  profissional”, mantendo taxa competitiva e proximidade como diferenciais.
- Próxima etapa: aprovar ou ajustar a hierarquia da proposta de valor.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:18 (America/Sao_Paulo) — Entrevista de marca, rodada 5

- Status: modelo inicial de acompanhamento registrado na memória de marca; a
  entrevista continua aberta e nenhuma página, campanha ou publicação foi
  criada.
- Carlos definiu orientação autoguiada, com página ou documentação visual,
  para organizadores do plano sem ativação paga e uma call ao vivo
  personalizada com ele para clientes Elite.
- Verificação no código: os nomes atuais são `Evento Padrão`, `Evento de Elite`
  na contratação e `Plano Elite` no financeiro. A call ao vivo com o CEO já é
  apresentada como benefício do Elite.
- A interface mostra `R$ 0 / evento` para criar no Padrão, mas conserva taxas
  normais por transação; por isso, a comunicação não deve chamá-lo de “sem
  taxas”. O código também lista suporte pelo WhatsApp no Padrão e suporte
  priorizado direto pelo WhatsApp no Elite.
- Não foi localizada uma página ou central visual de orientação nos caminhos
  pesquisados em `app/`, `docs/` e `public/`; ela permanece planejada, não
  disponível.
- Próxima etapa: definir duração, quantidade, agendamento e limites da call e
  do suporte Elite.
- Nenhum código de runtime, dependência, deploy, serviço externo ou banco foi
  alterado.

## 2026-10-20 10:14 (America/Sao_Paulo) — Entrevista de marca, rodada 4

- Status: objeção principal indicada por Carlos registrada na memória de
  marca; a entrevista continua aberta e nenhuma peça publicitária foi criada
  ou publicada.
- Objeção aprovada: por ser nova e desconhecida, a plataforma pode gerar medo
  de confiar a operação do campeonato e receio de falha antes ou durante o
  evento.
- A convicção de Carlos de que o valor ficará claro foi preservada, mas dúvidas
  de preço, vantagem ou troca continuam como possibilidades a validar com o
  mercado, não como objeções já descartadas por evidência.
- Foram propostas, ainda como hipóteses, demonstração guiada, acompanhamento
  do primeiro evento, suporte com compromisso definido, evidências reais,
  futuros depoimentos e uma possível condição comercial inicial.
- Próxima etapa: decidir quais mecanismos de confiança o RankFTV realmente
  poderá cumprir para os primeiros organizadores.
- Nenhum código de runtime, dependência, deploy, campanha, anúncio, e-mail ou
  serviço externo foi alterado.

## 2026-10-20 10:12 (America/Sao_Paulo) — Entrevista de marca, rodada 3

- Status: dores indicadas por Carlos organizadas na memória de marca; a
  entrevista continua aberta e nenhuma peça publicitária foi criada ou
  publicada.
- Dores aprovadas: inscrições desorganizadas, dificuldade para controlar
  duplas, dificuldade no chaveamento e no registro dos resultados, taxas
  consideradas altas, plataformas visualmente ruins e sistemas lentos ou com
  travamentos.
- Regra de segmentação: não presumir que todos os organizadores enfrentam todos
  os problemas. Cada anúncio ou abordagem deve trabalhar a dor correspondente
  ao perfil e ao contexto daquele público.
- Consequências como retrabalho, erros, confusão e perda de confiança foram
  registradas como hipóteses, ainda dependentes de validação com organizadores
  reais.
- Próxima etapa: mapear objeções, fatores de confiança e critérios usados para
  escolher ou trocar de plataforma.
- Nenhum código de runtime, dependência, deploy, campanha, anúncio, e-mail ou
  serviço externo foi alterado.

## 2026-10-20 10:09 (America/Sao_Paulo) — Entrevista de marca, rodada 2

- Status: novo bloco de respostas de Carlos registrado na memória de marca; a
  entrevista continua aberta e nenhuma peça publicitária foi criada ou
  publicada.
- Público inicial definido: organizadores de campeonatos pequenos e médios de
  futevôlei. Grandes eventos não são prioridade inicial por normalmente já
  possuírem contratos ou relações com outras plataformas.
- Alcance aprovado: todo o Brasil, pois a prestação do serviço e a aquisição
  podem ocorrer online; cidade e região dos fundadores não limitam o mercado.
- A quantidade de duplas não foi definida como critério de segmentação e não
  deve ser inventada; ela varia conforme cada campeonato.
- Alternativas atuais registradas: WhatsApp, planilhas, processos manuais e
  outras plataformas.
- A intenção é mostrar vantagens para quem já usa outra solução, mas “melhor”
  foi preservado como objetivo competitivo. Comparação pública dependerá de
  critérios e provas verificáveis.
- Próxima etapa: identificar dores, consequências, objeções e critérios de
  escolha desses organizadores.
- Nenhum código de runtime, dependência, deploy, campanha, anúncio, e-mail ou
  serviço externo foi alterado.

## 2026-10-20 10:04 (America/Sao_Paulo) — Entrevista de marca, rodada 1

- Status: respostas de Carlos sintetizadas na memória de marca; a entrevista
  continua aberta e nenhuma peça publicitária foi criada ou publicada.
- Definido: o organizador de campeonato é o cliente comercial prioritário;
  atletas e plateia são compradores/usuários essenciais, mas uma aquisição
  dedicada a atletas fica para o futuro.
- Registrado: o organizador hospeda o evento, divulga o link do RankFTV e as
  compras geram comissão para a plataforma, com o restante destinado ao
  organizador conforme as regras financeiras aplicáveis.
- Direção de valor: site melhor, taxa competitiva e suporte/acompanhamento
  próximo. “Taxa baixa” e “suporte personalizado” só podem virar claims finais
  depois de preço comparável e capacidade operacional definidos.
- Tom aprovado em nível inicial: amigável, sério, profissional, próximo e
  persuasivo, sem aparência corporativa distante.
- Próxima etapa: identificar o organizador ideal, suas dores atuais, a
  alternativa usada hoje e seus critérios de escolha.
- Nenhum código de runtime, dependência, deploy, campanha, anúncio, e-mail ou
  serviço externo foi alterado.

## 2026-10-20 09:54 (America/Sao_Paulo) — Início da memória própria de marca

- Status: estrutura criada e entrevista de descoberta iniciada; posicionamento,
  público prioritário, tom de voz e identidade final ainda dependem das
  respostas e aprovações de Carlos.
- Criado `docs/IA/MARCA-E-COMUNICACAO.md` com separação explícita entre fatos
  observados, decisões aprovadas, hipóteses e itens em aberto. O baseline atual
  registra produto, públicos possíveis, logo, cores e materiais reais sem
  convertê-los automaticamente em decisão final de marca.
- Criado `videos/AGENTS.md` e atualizado `videos/README.md`: qualquer vídeo,
  carrossel ou anúncio deve carregar a memória de marca, declarar objetivo,
  público, canal, funil, mensagem, prova e CTA, sem inventar claims ou tratar
  geração como autorização de publicação.
- O gerador `scripts/build-ai-context.mjs` recebeu os escopos `brand` e
  `video`; o segundo inclui também as regras locais de `videos/`, permitindo
  que clientes de API carreguem a memória explicitamente em cada requisição.
- Validação: `node --check` aprovou; os escopos `brand`, `video` e `all`
  carregaram as seções esperadas, enquanto `core` e `v1` permaneceram sem o
  conteúdo especializado; `git diff --check` não encontrou erro de whitespace.
- Atualizados `AGENTS.md` e `docs/IA/README.md` para rotear tarefas de marca e
  conteúdo à nova fonte canônica.
- Removidos o clone isolado `tmp/mazyos` e
  `docs/AVALIACAO-MAZYOS.md`. A pasta foi enviada à Lixeira do Windows e pode
  ser recuperada enquanto não houver esvaziamento. Nenhum arquivo, skill ou
  texto do MazyOS foi incorporado ao RankFTV.
- Nenhum código de runtime, dependência, deploy, migration, banco, pagamento,
  anúncio ou canal externo foi alterado.

## 2026-10-20 09:44 (America/Sao_Paulo) — Instalação isolada e avaliação do MazyOS

- Status: repositório público clonado em `tmp/mazyos` como referência local,
  no commit `83ed079d1fde51b334e9ecbee5a154f4821d59fb`. Como `tmp/` já é ignorada,
  a cópia não entrou no Git nem no runtime do RankFTV.
- Evidência: o checkout contém 15 skills Markdown para Claude Code, sem
  `package.json`, binário ou instalador executável. Nenhuma dependência foi
  adicionada e nenhuma skill foi ativada.
- Decisão: não executar `/instalar` na raiz. O fluxo upstream sobrescreveria
  `CLAUDE.md`, recomenda renomear a pasta e inclui automações de `git add .`,
  push, deploy e publicação social incompatíveis com este worktree sujo e com
  o contrato operacional do RankFTV.
- Potencial: adaptar futuramente os conceitos de SEO, calendário/conteúdo,
  carrossel, anúncios, relatórios e respostas a avaliações em uma skill própria
  do RankFTV, com revisão humana, autorização externa e política de segredos.
- Limite jurídico/técnico: o commit avaliado não contém licença e várias
  automações citam scripts, APIs e credenciais que não vêm no repositório.
  Avaliação completa em `docs/AVALIACAO-MAZYOS.md`.
- Nenhum deploy, migration, banco, pagamento, e-mail, anúncio ou rede social
  foi alterado.

## 2026-10-20 — Instalação do Motion e área de vídeos

- Status: concluído localmente; nenhuma alteração externa, deploy, migration,
  pagamento ou serviço de produção foi executado.
- Feito: instalada a dependência `motion@14.4.0` no checkout principal e criada
  a pasta `videos/` com README para organizar cenas, exports e thumbnails.
- Evidência: `npm install motion@14.4.0` concluiu com 4 pacotes adicionados;
  `package.json` e `package-lock.json` registram a dependência.
- Escopo funcional observado no repositório upstream: animações para React,
  JavaScript e Vue, incluindo gestos, springs, transições de layout, efeitos de
  scroll e timelines. O pacote não codifica MP4/WebM por conta própria.
- Observação: a instalação reportou as 8 vulnerabilidades altas já existentes
  no conjunto de dependências; a atualização dessas vulnerabilidades continua
  sendo a pendência P0 documentada e não foi feita como parte desta tarefa.

## 2026-10-20 08:54 (America/Sao_Paulo) — Auditoria completa da documentação e da V1

- Status: documentação canônica reconciliada com o checkout, `origin/master`,
  PRs abertas e o worktree da carteira. Nenhum merge, deploy, migration,
  cobrança, saque, e-mail ou configuração externa foi alterado.
- A linha de base P0 passou para 144 marcos: 126 concluídos (88%) e 18
  pendentes em 14 entradas. Foram adicionados explicitamente parcelamento,
  carteira, correção das vulnerabilidades atuais e promoção dos hardenings P0
  ainda locais.
- `PENDENCIAS-V1.md`, `DOCUMENTACAO.md`, `AUDITORIA-PRODUCAO.md`,
  `RUNBOOK-PRODUCAO.md`, README, smoke transacional, referência da carteira,
  política de segredos e memória de IA foram atualizados. O catálogo agora
  cobre rotas/APIs atuais, Node 24, Next.js 16.3.7 e a separação entre
  implementado localmente, PR e Production.
- Estado remoto observado: `origin/master` em `5c75756`; checkout local em
  `50f4557`, 15 commits atrás e com histórico divergente/alterações abertas. PR
  #33 e #32 estavam abertas com CI/Preview aprovados; PR #30 tinha `verify`
  reprovado; a matriz N01–N15 continuava pendente.
- Carteira: preservada a evidência de 20/20 checks estruturais verdadeiros no
  Sandbox e em Production, sem confundir isso com código implantado ou teste
  transacional do Asaas. O próximo passo ficou definido como homologação da PR
  #33 em Preview ligado exclusivamente ao Sandbox.
- Validação local: `npm run ai:context -- --scope all`, typecheck e build
  aprovados; build gerou 71 páginas. A suíte registrou 813 testes, 812
  aprovados e 1 ignorado. O lint crítico tipado passou com 78 avisos. Links
  Markdown relativos e `git diff --check` passaram.
- Gates bloqueados: lint global possui dois erros `react-hooks/set-state-in-effect`
  em `PortugalMovePlanner.tsx`. `npm run audit:prod` encontrou três
  vulnerabilidades altas em Next.js/Sharp/source-map-js. Nenhuma correção
  automática foi aplicada.
- Smoke somente leitura de Production: interrompido no primeiro contrato,
  porque `/api/health` ainda retorna o payload detalhado antigo e o código local
  espera somente `{ "status": "ok" }`. Nenhuma mutação ocorreu e as etapas
  seguintes não foram usadas como evidência.

## 2026-10-20 08:36 (America/Sao_Paulo) — Memória operacional obrigatória para agentes de IA

- Status: infraestrutura criada também no worktree principal
  `Projeto-RankFTV`, na branch `feat/english-roadmap-personal`, preservando as
  alterações locais preexistentes. Nenhum deploy, migration ou serviço externo
  foi alterado.
- `AGENTS.md` exige em toda mensagem a leitura do núcleo em `docs/IA/`, do
  registro de execuções, do estado Git e dos arquivos reais da tarefa.
- `CLAUDE.md` importa o mesmo núcleo para ferramentas compatíveis. Clientes de
  API stateless recebem o comando `npm run ai:context` para anexar essa memória
  a cada chamada.
- Foram criados contexto do produto, mapa de módulos, estado atual, contrato de
  resposta, política de segredos, guia de integração da API e registro da
  decisão arquitetural.
- Segurança: Carlos pode fornecer ou autorizar a leitura local de credenciais
  para tarefa específica, mas valores continuam proibidos em Git,
  documentação, logs, prints e respostas. Nenhum segredo foi lido ou alterado
  nesta execução.
- Validação concluída: gerador aprovado nos escopos `core`, `v1` e `all`, os
  oito arquivos obrigatórios encontrados no contexto, ESLint focado sem erro,
  script confirmado no `package.json` e `git diff --check` sem erro.

## 2026-10-02 — Preparação de homologação de notificações e smoke transacional

- Escopo: auditoria estática de código/documentação e preparação local. Nenhuma
  chamada a Asaas, Resend, Supabase remoto ou Production; sem cobrança, estorno,
  e-mail enviado ou mutação de dados.
- Feito: matriz N01–N15 em
  `docs/MATRIZ-HOMOLOGACAO-NOTIFICACOES-V1.md`, cobrindo destinatários,
  elegibilidade, duplicação, falhas/backoff, limite de tentativas, claim
  concorrente, cron, auditoria, minimização e ativação controlada. Incluídos
  limites conhecidos da revisão estática e critérios de aprovação.
- Feito: atualizado `docs/SMOKE-TRANSACIONAL-V1.md` para indicar checkout
  hospedado via `invoiceUrl`, não tokenização, e para definir modelo seguro de
  evidências sem PAN/CVV, PII, URLs de checkout, QR ou secrets.
- Escopo PCI documentado em `PENDENCIAS-V1.md`: checkout hospedado para
  campeonatos, ingresso-atleta, aluguel e diária; assinatura recorrente de arena
  continua bloqueada; tokenização/cartão salvo do financeiro de aluno da arena
  exige avaliação PCI/SAQ e validação separadas.
- A matriz registra como pendência de homologação confirmar, em Sandbox, a
  elegibilidade de inscrições pendentes/expiradas/estornadas em cada modelo. A
  inspeção encontrou revalidação explícita `pago` para ingresso atleta, mas não
  considerou isso prova ponta a ponta para inscrições autenticadas.
- Validação local: 35 testes focados aprovados; `npm test` aprovou 806/806;
  `npm run typecheck` concluiu sem erros; `git diff --check` sem problemas. ESLint
  não tem configuração para Markdown (quatro arquivos ignorados, zero erros);
  build não foi executada por não envolver código de runtime. Homologação
  supervisionada em Sandbox,
  confirmação PCI/SAQ e ativação de Production continuam bloqueios externos.

## 2026-10-01 — Resolução de conflitos da PR #25 com `master`

- Status: concluído localmente e pendente de validação remota após o envio da
  resolução para a própria PR; nenhum merge para `master` foi feito.
- Escopo: a resolução ocorreu no worktree isolado
  `C:\Users\SnyX\Documents\Projeto-RankFTV-pr25-merge`. As alterações não
  relacionadas que estavam abertas no worktree principal foram preservadas e
  não foram modificadas.
- Feito: todos os conflitos de integração foram resolvidos. Foi incorporada a
  versão atual de `master` para os alertas operacionais, workflows, smoke de
  produção somente leitura, documentação operacional e executor k6 com sessão
  efêmera. Os fluxos de checkout de cartão, schemas e testes de pagamento da
  PR foram preservados para impedir qualquer reintrodução de PAN ou CVV no
  RankFTV; o cartão continua exclusivamente no checkout hospedado do Asaas.
- Correção adicional: removido um import sem uso em
  `SubscriptionPaymentUI.tsx`. O guard de reserva do Sandbox foi corrigido
  para não depender de `.env.sandbox.local`, um arquivo local ignorado pelo
  Git e ausente no CI; quando o arquivo existir, ele continua sendo validado.
- Validação local: `npm audit --omit=dev --audit-level=high` aprovou sem
  vulnerabilidades; lint e typecheck aprovaram (permanecem avisos legados);
  `npm test` aprovou 806/806 testes. `next build` ficou impedido nesta máquina
  por falha de rede ao obter a fonte Inter do Google Fonts, após chegar ao
  bundler. Os E2E locais foram interrompidos porque o worktree isolado não
  recebeu configuração pública do Supabase; segredos não foram copiados. A
  Preview da Vercel da PR já havia concluído com sucesso antes desta resolução.
- Próxima evidência obrigatória: enviar a resolução, aguardar os checks remotos
  `verify` e Vercel e só então decidir sobre o merge, respeitando a proteção
  da branch `master`.

## 2026-10-01 — Validação remota da resolução da PR #25

- Status: concluído. O commit de resolução `482f179` foi enviado para
  `feat/refund-policy-homologation`; o GitHub passou a classificar a PR #25
  como `MERGEABLE`, sem conflitos.
- Evidência: workflow CI `36860832203` aprovado em 3 min 58 s, com auditoria
  de dependências, lint, typecheck, 806 testes unitários/contrato, build e
  testes Playwright aprovados. Os testes de navegador reportaram 30 aprovados
  e 55 cenários financeiros ignorados por configuração segura.
- Observações não bloqueantes: permanecem avisos legados de lint e um aviso de
  depreciação do Node 20 em actions do GitHub; não houve falha de qualidade,
  segurança ou teste. A PR permanece aberta e nenhum merge foi executado.
## 2026-10-02 — Revalidação técnica local e divergência de branches

- Escopo: validação local do checkout `feat/refund-policy-homologation`, sem
  pagamentos, reembolsos, mutações financeiras no Sandbox ou alterações em
  Production. Os segredos locais não foram exibidos nem usados nos testes.
- Segurança do estado local: antes da integração foi criado um patch binário e
  cópias dos arquivos locais não rastreados em
  `C:\Users\SnyX\AppData\Local\Temp\rankftv-preserve-20261002-104358`.
  As alterações rastreadas foram guardadas temporariamente em stash, a branch
  foi avançada por fast-forward até `7538a1a` e o stash foi reaplicado. Os
  arquivos de Estudos/Performance permaneceram na worktree e foram conferidos
  por SHA-256 contra o backup.
- Branches: `feat/v1-technical-completion` aponta para `0fc2702` e contém cinco
  commits exclusivos em relação à branch local. A atualização de refs confirmou
  que essa antiga branch candidata foi removida do remoto; os commits-base da
  V1 aparecem no histórico da linha `feat/refund-policy-homologation`. A PR #25
  foi mesclada em `master` no commit `255a85e` em 01/10/2026.
- Estado GitHub consultado: a branch local estava 13 commits atrás de
  `origin/feat/refund-policy-homologation`; a integração foi concluída sem
  conflitos de código e agora o checkout aponta para `7538a1a`.
- Validação do checkout local: `npm run audit:prod` encontrou zero
  vulnerabilidades; `npm run typecheck` concluiu sem diagnósticos; `npm test`
  aprovou 806/806 testes; `npm run build` concluiu e gerou 67 páginas estáticas,
  incluindo `/admin/estudos`.
- E2E local: `npm run test:e2e` aprovou 25 testes e ignorou 60 em Chromium,
  Firefox, WebKit e mobile. Os ignorados dependem de contas, dados ou flags
  mutáveis; nenhum pagamento ou reembolso foi disparado. O servidor local
  registrou erro externo do Turnstile, sem falha nos testes aprovados.
- Lint: foram identificados e corrigidos o import React `useTransition` não
  usado em `app/arenas/[handle]/assinar/[planId]/SubscriptionPaymentUI.tsx` e a
  inclusão explícita de `.codex-artifacts/` e `.codex-worktrees/` nos ignores do
  ESLint, para não analisar worktrees locais aninhadas. O resultado final é
  zero erros e 1.240 avisos; `npm run lint` terminou com código zero nesta
  execução. `npx eslint` nos dois arquivos modificados passou
  sem erros (avisos de tamanho/complexidade permanecem no componente).
- Limite de validação da candidata remota: typecheck, lint sem warnings (`--quiet`),
  audit e 806/806 testes passaram em worktree isolada no commit `7538a1a`. Build
  e E2E não puderam executar nessa worktree porque o Turbopack recusa o junction
  temporário de `node_modules` apontando para fora da raiz da worktree. A
  validação completa de build/E2E do commit remoto exige dependências instaladas
  dentro da worktree ou runner CI.
- Migrations: a ordem de 26 itens e dependências descritas em
  `RUNBOOK-PRODUCAO.md` foram revisadas. Não houve replay nem consulta a banco;
  Supabase CLI, `psql` e base descartável não estão disponíveis localmente.
- Bloqueios humanos/externos continuam: homologação real ou mutante com Asaas,
  decisão jurídica/comercial, aprovações/credenciais externas, restauração de
  backup em ambiente isolado e autorização final de produção. Nada disso foi
  marcado como concluído.

## 2026-10-01 — Ampliação do teste de capacidade V1

- Status: concluído no Sandbox/Preview; a correlação de infraestrutura continua
  pendente como item próprio no checklist.
- Escopo: somente Sandbox/Preview, exclusivamente GETs; sem pagamentos,
  inscrições, contas reais ou dados financeiros.
- Feito: o k6 passou a cobrir home, listagem de campeonatos, arenas, notícias,
  login, cadastro, detalhes do campeonato, categorias, chaveamento e placar.
  O executor autenticado cria sessões efêmeras, sem imprimir ou persistir
  cookies.
- Evidência: a primeira amostra pública de 14 requisições teve p95 de 1,76 s
  por uma resposta isolada de 2,22 s. A repetição autenticada, em 01/10/2026,
  aprovou 32/32 checks, 0% de erros e p95 geral de 773,76 ms.
- Evidência principal: perfil autenticado de 17 minutos em
  `rank-ftv-git-sandbox-homologacao-devcarlosrochas-projects.vercel.app`, com
  rampa até 25 VUs e cinco minutos sustentados, concluiu 6.497 requisições
  (6,37 RPS), 12.994/12.994 checks, 0% de falhas e 0 interrupções. Média
  420,71 ms; p95 geral 669,19 ms; p95 público 448,08 ms; p95 de campeonato
  411,58 ms; p95 autenticado 756,81 ms; máximo 2,27 s.
- Artefatos locais ignorados pelo Git: `.codex-artifacts/k6-authenticated-smoke-2026-10-01.json`
  e `.codex-artifacts/k6-authenticated-capacity-2026-10-01.json`.
- Revalidação do executor após refatoração: smoke autenticado aprovou 28/28
  checks, 0% de falhas e p95 geral de 716,32 ms; a checagem sintática e o lint
  dos scripts não apresentaram erros nem avisos.
- Limite: não foram feitas mutações, pagamentos ou inscrições. A análise de
  banco, queries lentas, bloqueios, Vercel e serviços externos exige acesso às
  métricas correspondentes e permanece explicitamente pendente.

## 2026-10-01 — Verificação de secrets dos workers P0

- Status: concluído, sem alteração de segredo.
- Evidência: a listagem segura do GitHub Environment `Production` confirmou a
  existência de `FINANCIAL_RECONCILIATION_URL` e `CRON_SECRET` em 01/10/2026.
  Nenhum valor foi exibido, copiado ou registrado.
- Resultado: o bloqueio remanescente é promover os workflows para a branch
  padrão e comprovar sua execução periódica; não é mais o cadastro dos secrets.

## 2026-10-01 — Smoke E2E não financeiro no Sandbox

- Status: concluído parcialmente, dentro do escopo não financeiro.
- Evidência: `scripts/test-e2e-sandbox.ps1` preparou a conta descartável de
  atleta e executou Playwright contra o Preview/Sandbox. Resultado: 40 testes
  aprovados em Chromium, Firefox, WebKit e versões mobile, em 59 segundos.
- Cobertura aprovada: CSP, robots/sitemap, bloqueio de admin anônimo, layout
  de login em viewport estreito, compras do atleta e painel do organizador;
  também rejeitou token e schema inválidos de webhook antes de tocar estado
  financeiro.
- Limite: 45 cenários mutantes foram deliberadamente ignorados porque a
  execução manteve `E2E_ASAAS_MUTATION_TESTS=0`,
  `E2E_CARD_GUARD_MUTATION_TESTS=0` e
  `E2E_CHECKOUT_MUTATION_TESTS=0`. A homologação completa de compra,
  pagamento, cancelamento e estorno continua pendente e não foi repetida.

## 2026-10-01 — Versionamento da entrega de capacidade

- Status: concluído. O commit `544736d` (`test: ampliar carga autenticada no
  sandbox`) foi enviado para `feat/refund-policy-homologation`, na PR #25.
- Evidência remota no momento da consulta: Preview da Vercel aprovado; a PR
  permaneceu aberta com um check ainda pendente e estado de merge `DIRTY`.
  Nenhum merge ou promoção foi executado.

## 2026-09-30 — Checkout hospedado e hardening de V1

- Status: concluído e versionado na PR #25.
- Evidências principais: checkout hospedado do Asaas para cartão, sem PAN/CVV
  no RankFTV; migration `supabase/hosted-arena-card-checkout.sql` aplicada em
  Production; observabilidade Better Stack/Slack e backup verificados.
- Verificação de código: typecheck, build e testes automatizados passaram no
  ciclo de 30/09. Para detalhes, consultar commits `7c26636`, `2db8e5a`,
  `0949d3f`, `cc19773`, `f3417c3` e `b4aea09`.

## 2026-10-20 — Reconciliação documental do P0

- O estado da documentação foi reconciliado com a execução Production dos
  workflows `39477700522` e `39477800357`: hardening RPC, health mínimo e
  deduplicação do funil deixam de ser classificados como somente locais.
- A P0 geral permanece incompleta; as pendências financeiras, parcelamento,
  PCI/SAQ e homologações de reembolso continuam abertas. Nenhum segredo foi
  registrado.

## 2026-10-20 — Revalidação técnica da V1

- `npm audit --omit=dev` retornou zero vulnerabilidades no `master` atual;
  Next.js/`eslint-config-next` estão em 16.4.2, Sharp em 0.35.5 e
  source-map-js em 1.2.2.
- O worktree da carteira executou 813 testes unitários sem falhas.
- A suíte financeira mutável no Preview antigo registrou 50 aprovados, 10
  falhas de contrato e 25 ignorados; as falhas ocorreram antes de mutações
  financeiras úteis (token de webhook divergente e foco de consentimento).
  O guard bloqueou corretamente a tentativa de executar a mesma suíte no
  Preview da PR #33 e em localhost, pois exige o alias protegido
  `sandbox-homologacao`. Nenhum teste mutável foi executado em Production.

## 2026-10-20 20:12 -03:00 — Pulso.AI no painel RankFTV

- Status: publicado em Production. O card **Inteligência para YouTube** foi
  incluído no topo de `/admin`, antes de Roadmap de inglês, e abre o módulo
  privado em `/admin/youtube`.
- Escopo entregue: dashboard, tendências, oportunidades, ideias, fontes e
  configurações; coleta RSS, pesquisa manual/cron protegidas, agenda em três
  horários de America/Bahia e referências aos canais Maestros da IA e O Custa
  João.
- Banco: migration incremental aplicada ao projeto Production; nove tabelas
  `yt_*` com RLS, sem grants de cliente e com acesso de serviço. A verificação
  após a aplicação registrou 9 tabelas protegidas, 9 fontes (8 ativas) e zero
  grants indevidos. A primeira coleta persistiu 138 itens sem falhas de fonte.
- IA: a chamada ao provedor retornou ausência de créditos na conta da API. Para
  evitar retentativas e custo, `ai_provider` foi colocado em `none`; a coleta
  permanece ativa. Reativação depende de crédito na conta da API e da seleção
  de OpenAI pelo CEO em `/admin/youtube/configuracoes`.
- Verificação: typecheck, build, 814 testes aprovados e audit de produção sem
  vulnerabilidades altas. O deploy `dpl_BygE6yY4e6eWyaCu364SJzF842KV` ficou
  READY e associado a `www.rankftv.com`; health respondeu 200, admin anônimo
  redirecionou para login e endpoints protegidos recusaram chamadas sem sessão
  ou segredo com 401.

## 2026-10-20 20:45 -03:00 — Pulso.AI: pesquisa manual pelo Codex

- Estratégia alterada por solicitação do proprietário: os crons Vercel e
  GitHub foram desligados, as rotas automáticas retornam 410 para o CEO e a
  OpenAI permanece desativada. O fluxo ativo é pesquisa web manual pelo Codex
  seguida de importação validada pelo script local.
- Banco Production: migration aditiva criou `yt_content_observations`,
  `yt_trends`, `yt_trend_evaluations`, `yt_idea_evaluations` e
  `yt_research_run_changes`, além dos campos de ranking/histórico. A validação
  observada confirmou 14 tabelas `yt_*` com RLS, zero grants para cliente e a
  função transacional `yt_apply_codex_research` disponível para `service_role`.
- Primeira carga real: 8 itens de fontes oficiais verificáveis, 5 tendências e
  6 ideias de vídeo foram gravados. A repetição do mesmo arquivo retornou
  `idempotent: true`, sem nova notícia, ideia, tendência ou evento histórico.
- Interface/documentação: dashboard mostra melhor vídeo atual, tendências e
  ideias possuem detalhes/histórico, e `docs/YOUTUBE-RADAR-CODEX.md` descreve
  o procedimento obrigatório para futuras sessões. Nenhum segredo foi exibido.
- Validação: `npm test` terminou com 814 aprovados e 1 ignorado. O typecheck
  global continua bloqueado por erro pré-existente em
  `app/api/webhooks/resend/route.ts` (campo `to` de variante de evento), fora
  do módulo YouTube; não foi alterado nesta execução.

## 2026-10-20 21:20 -03:00 — Pulso.AI: comparação de vídeos do YouTube

- Banco Production: migration incremental criou `yt_idea_youtube_references`
  e a RPC restrita `yt_apply_codex_youtube_references`. A verificação observada
  confirmou tabela existente, RLS ativo, zero grants para cliente e execução
  pela `service_role`.
- Dados: foram gravadas quatro referências verificadas para a ideia de ChatGPT
  Slides, equilibrando atualidade e alcance. Cada referência preserva URL,
  canal, data publicada, visualizações observadas e justificativa editorial.
- Fluxo futuro: `scripts/youtube-import-research.ts` agora rejeita uma ideia
  nova sem três a cinco referências do YouTube. A página de detalhe local passa
  a exibir os comparativos.
- Validação local: `npm test` passou com 814 aprovados e 1 ignorado; lint
  dirigido aos arquivos alterados e `git diff --check` não encontraram erros.
- Publicação: o deploy Production `dpl_F6kRBugz8M9xmUPPkhokEpcSkfPz` ficou
  READY e foi associado a `www.rankftv.com`. O health público retornou 200 e
  `/admin/youtube/ideias` permaneceu protegido, redirecionando usuário anônimo
  com HTTP 307.

## 2026-10-21 08:49 -03:00 — Pulso.AI: briefing curado e reavaliação completa

- Pesquisa: foram conferidas fontes oficiais de OpenAI, Anthropic/Claude e
  Google, a conversa comunitária recente e os vídeos de referência enviados
  pelo proprietário. Não foi encontrado grande anúncio oficial dessas empresas
  datado de 21/10 até o horário da execução; a aquisição da Orchestra Bio pela
  OpenAI, de 20/10, foi registrada com prioridade editorial 70.
- Dados Production: a execução `57fdf516-f9c0-4d74-b1ab-51a2f9e6f35e`
  terminou `completed`, com 4 itens inseridos, 6 tendências avaliadas, 8 ideias
  reavaliadas, 2 ideias novas e 10 referências de YouTube gravadas. O perfil
  editorial do canal foi atualizado sem ativar provedor pago.
- Ranking: Claude Motion entrou em #1 com 96 e Dots em #2 com 93. ChatGPT
  Slides foi de 91 para 90 (#3); “O que acontece quando um agente de IA passa
  dos limites?” foi de 89 para 82 (#4); voz foi de 86 para 80 (#5); algoritmo
  conversável foi de 81 para 76 (#6); golpes foi de 78 para 73 (#7); e
  pós-treinamento de agentes foi de 88 para 65 (#8). O histórico anterior foi
  preservado.
- Banco: a migration incremental
  `supabase/youtube-full-refresh-rank-fix.sql` criou a RPC de recálculo com
  execução exclusiva de `service_role`. A validação confirmou posições 1–8,
  notas anteriores corretas, zero acesso de `anon`/`authenticated` e dez
  referências ligadas à execução.
- Interface: o Briefing Editorial ficou limitado a seis notícias em português
  segundo recência, oportunidade, confiança e confiabilidade. O Radar de
  Oportunidades ganhou filtros funcionais e contagens; as páginas explicam a
  separação entre notícia, oportunidade, tendência e ideia.
- Integridade do fluxo: `scope: "full"` exige reavaliar todas as ideias ativas;
  títulos de notícias passam por validação de português; toda ideia nova segue
  exigindo de três a cinco vídeos comparáveis. O guard do webhook Resend passou
  a verificar também a presença de destinatário para compatibilidade com o
  tipo atual do SDK e liberar o typecheck do build.
- Verificação/publicação: lint dirigido sem erros, build Next.js completo com
  73 páginas aprovado e deploy Production
  `dpl_GSsFXdjwXyT6LDG4ppq8FzL1Fefd` READY em `www.rankftv.com`. Dashboard,
  oportunidades, tendências e ideias retornaram 307 para `/login` em acesso
  anônimo, como esperado. Nenhum segredo foi exibido.

## 2026-10-21 08:55 -03:00 — Pulso.AI: arraste horizontal do quadro

- A Biblioteca de ideias agora permite segurar o botão esquerdo no cabeçalho
  ou no espaço vazio das colunas e arrastar para navegar horizontalmente.
- O arraste iniciado sobre um cartão continua alterando a etapa editorial;
  elementos interativos e cartões foram excluídos do gesto de navegação, e a
  ordem das colunas permanece fixa.
- A instrução visível no topo do quadro foi atualizada para explicar os dois
  gestos. Lint dirigido, build Next.js completo e `git diff --check` passaram.
- Publicação: deploy Production `dpl_CFbc6wM1s74oKAiME8utvR1rYETa` READY e
  associado a `www.rankftv.com`.

## 2026-10-21 09:08 -03:00 — Pulso.AI: fontes administráveis

- Interface: a página Fontes recebeu cadastro por nome/link/tipo, edição,
  ativação, desativação e remoção segura. A navegação lateral agora usa o nome
  curto **Fontes**, e o texto explica que somente registros ativos orientam a
  próxima atualização manual.
- Banco Production: `supabase/youtube-source-management.sql` adicionou
  `archived_at`, ampliou o tipo de fonte e manteve RLS/grants privados. A
  verificação observada confirmou coluna e constraint novas, RLS ativo, zero
  acesso de `anon`/`authenticated`, acesso de `service_role`, 12 fontes totais,
  10 ativas e nenhuma arquivada. Os canais Maestros da IA e O Custa João foram
  migrados para o controle de fontes.
- Integridade: `npm run youtube:sources` lista o conjunto ativo de Production;
  pesquisas completas agora precisam declarar exatamente esse conjunto e o
  importador rejeita fonte inativa. Desligar OpenAI News impede que o próximo
  levantamento completo inclua OpenAI.
- Validação: lint dirigido sem erros, typecheck aprovado, 817 testes aprovados
  e 1 ignorado, build Next.js completo com 74 páginas e `git diff --check`
  aprovado. O deploy `dpl_8vMXtKjZEy5njdYRGwGHAKQeqTQi` ficou READY em
  `www.rankftv.com`; a página anônima redirecionou a `/login` (307) e o POST
  anônimo da API foi recusado com 401.

## 2026-10-21 09:16 -03:00 — Pulso.AI: inspeção profunda e corte de IA

- Procedimento: cada atualização manual deve abrir a listagem/feed de cada
  fonte ativa e a página individual dos itens candidatos, conferindo data,
  título, conteúdo e URL. A home sozinha não serve como evidência.
- Importador: `scripts/youtube-import-research.ts` agora exige `aiRelevance`
  com nota mínima 70 e justificativa em notícias, tendências e ideias. Itens
  de Tesla, SpaceX ou outras empresas só passam quando IA for o tema central;
  tecnologia genérica fica de fora.
- Limitações: login, paywall, robots, JavaScript dinâmico e ausência de
  transcrição podem impedir leitura completa em X/Twitter, YouTube ou sites.
  O procedimento manda registrar essa limitação em vez de inferir conteúdo.

## 2026-10-21 09:29 -03:00 — Pulso.AI: rodada completa com procedência

- Pesquisa: as 10 fontes ativas foram declaradas no payload e usadas como
  conjunto primário. Foram abertos itens oficiais recentes de Anthropic,
  Google, NVIDIA e Higgsfield; Tesla/SpaceX e os perfis do X foram mantidos sob
  o filtro de IA central, sem importar publicações genéricas ou não verificáveis.
  A pesquisa de mercado separada acompanhou a recorrência de agentes e sinais
  de busca com fontes mais visíveis.
- Banco Production: a migration `supabase/youtube-research-provenance.sql`
  adicionou `source_origin` a conteúdo, tendências e ideias, com constraints
  `primary`/`market`/`mixed`, RLS preservado e acesso de cliente bloqueado. A
  RPC `yt_apply_codex_research` foi atualizada para persistir a procedência.
- Execução: a rodada `1f779786-f70c-4be1-8d7c-8772ea9b614e` terminou
  `completed`, com 10 itens analisados, zero fontes falhas, 8 avaliações nas
  posições 1–8 e 10 referências do YouTube. As notas ficaram 95, 94, 88, 84,
  80, 76, 73 e 62, preservando o histórico e a ordem do quadro.
- Procedência observada: entre os itens de conteúdo atuais, 5 são primários,
  4 combinados e 9 de mercado; entre as ideias ativas, 2 são primárias, 3
  combinadas e 3 de mercado. A UI agora mostra a etiqueta correspondente em
  notícias, cartões e detalhe de ideias.
- Validação: `npm run typecheck`, lint dirigido e `git diff --check` passaram.
  O provider de IA permaneceu `none`; não houve tentativa de cobrança por API.

## 2026-10-21 — Central de Evolução: implementação local isolada

- Foi criado o worktree `Projeto-RankFTV-evolucao`, branch
  `feat/central-evolucao`, a partir do estado observado do projeto. O Pulso.AI
  atual foi preservado em commit local antes das mudanças.
- Foi implementada `/admin/evolucao` com menu único, home de métricas,
  DataScience, Rocha Tech/Pulso.AI, Insta/Shape e RankFTV. A interface é clara,
  responsiva, minimalista e usa o azul da RankFTV.
- O cálculo registra 2h mínimas por dia útil, 10h semanais, dívida pagável por
  horas extras/fim de semana e falha diária permanente. O score é 50/30/20;
  RankFTV não entra no cálculo.
- O roadmap de 81 dias e o estado 88% do RankFTV foram sincronizados dos
  arquivos reais. Foram criados scripts separados para gerar snapshots locais
  e, futuramente, importá-los manualmente no Supabase.
- A migration `supabase/evolution-center.sql` cria tabelas `evo_*`, constraints,
  índices, grants mínimos e RLS por proprietário. Ela permanece não aplicada.
- Validação local: typecheck aprovado, 818 testes aprovados, lint dirigido sem
  erros, `npm audit --omit=dev` sem vulnerabilidades e build Next.js 16.4.2
  aprovado. Nenhum serviço externo, Preview ou Production foi alterado.

## 2026-10-21 — Central de Evolução: correção visual da navegação

- O conteúdo de todas as páginas passou a ocupar a largura disponível logo
  depois do menu lateral, removendo a margem vazia criada pelo `max-width`
  centralizado.
- Quando Rocha Tech está ativo, o menu exibe Visão do canal, Biblioteca de
  ideias, Radar de tendências, Oportunidades, Fontes e Configurações. Os mesmos
  destinos também aparecem no menu móvel.
- Os círculos de score herdados do tema escuro do Pulso.AI agora usam centro
  branco e trilha clara dentro da Central.
- Alteração somente local; Supabase, Preview e Production não foram alterados.
- Correção complementar: a faixa persistia porque o `AppShell` global ainda
  reservava a largura de sua `DesktopSidebar` atrás do menu próprio da Central.
  `/admin/evolucao` e suas subrotas agora ignoram somente esse shell global,
  eliminando a largura invisível sem alterar as demais páginas do Admin.

## 2026-10-21 15:07 -03:00 — Central de Evolução: padronização visual e escala de leitura

- A paleta clara da Central foi aplicada de forma completa aos componentes
  herdados do Pulso.AI. Foram corrigidos fundos escuros residuais, textos com
  contraste insuficiente, divisórias pretas e estados inconsistentes em
  cards, filtros, oportunidades, tendências, Kanban, fontes, configurações e
  páginas de detalhe.
- O azul RankFTV ficou reservado a ações, seleção, links e progresso. Verde,
  âmbar e vermelho permanecem somente em estados semânticos. O menu lateral
  grafite foi mantido como contraste intencional e recebeu texto mais legível.
- A escala de leitura da Central foi ampliada em aproximadamente 10% por meio
  de tipografia, controles e espaçamentos próprios, sem depender do zoom do
  navegador e sem alterar regras, dados, rotas ou Supabase.
- Validação local: CSS analisado com PostCSS, `npm run typecheck`, ESLint
  dirigido e `git diff --check` concluíram sem erros. O servidor local
  permaneceu ativo na porta 3000. Nenhum push, Preview, deploy, migration ou
  alteração externa foi executado.
## 2026-10-21 15:34 -03:00 — Central de Evolução: candidato de Production e backup

- Carlos aprovou publicar toda a Central e operar a atualização assistida pelo
  PC enquanto ele estiver ligado.
- A branch `feat/central-evolucao` foi reconciliada com `origin/master` para
  preservar os hardenings que já estavam em Production.
- Foi implementada uma fila privada com aprovação em duas fases: o site cria o
  pedido, o Codex local produz e valida a prévia, e a importação só ocorre após
  aprovação explícita de Carlos.
- O agente local usa a sessão ChatGPT/Codex já autenticada, não depende de API
  paga, recusa outro projeto Supabase e mantém logs locais ignorados pelo Git.
- O workflow protegido da Central aplica 13 tabelas `evo_*`, repete o hardening
  público e verifica RLS, grants e a RPC de claim exclusiva do serviço.
- Evidência local: audit sem vulnerabilidades altas, lint sem erros, typecheck,
  847 testes (846 aprovados e 1 ignorado) e build Next.js com 72 páginas.
- Proteção anterior à migration: backup criptografado de Production no run
  `39653560790`, concluído e com artefato verificado.
- Estado ao registrar: candidato ainda não promovido; merge, migration, deploy,
  importação inicial, tarefa local e smoke devem ser registrados em uma
  entrada posterior.

## 2026-10-21 15:47 -03:00 — Central de Evolução: publicação e operação inicial

- PR #54 foi aprovada por CI e Preview, mesclada em Production; a PR #55 tornou
  diagnósticos da verificação SQL mais específicos e também foi mesclada.
- Backup criptografado prévio: workflow `39653560790`, sucesso.
- A primeira execução da migration aplicou as estruturas; o check agregado
  final não diagnosticava a condição divergente. Nenhuma estrutura foi
  revertida ou apagada. Após a melhoria do workflow, a execução `39655806592`
  confirmou com sucesso as 13 tabelas, RLS/force RLS, ausência de grants
  anônimos e RPC de claim restrita ao serviço.
- `evolution:sync` encontrou 81 dias no roadmap e 36 pendências RankFTV (88%);
  `evolution:import` registrou esses snapshots em Production.
- A tarefa agendada `RankFTV Central Agent` foi instalada no Windows e está
  ativa. O primeiro ciclo confirmou heartbeat `online`, versão `1.0.0`, sem
  executar pesquisa ou importar radar, pois não havia job solicitado.
- Smoke pós-deploy: `https://www.rankftv.com/api/health` retornou 200 com
  `{"status":"ok"}`; `/admin/evolucao` anônimo retornou 307 para `/login`.

## 2026-10-21 16:48 -03:00 — Central de Evolução: compatibilidade do agente Codex

- Diagnóstico: duas solicitações de atualização falharam antes de pesquisar ou
  escrever dados. O Codex local rejeitou opções removidas e o wrapper do
  PowerShell interpretou argumentos destinados ao CLI quando o agente o
  iniciou por `spawn`.
- Correção local: o agente Windows passou a executar diretamente o entrypoint
  JavaScript do Codex com o Node do processo. A flag de busca obsoleta foi
  removida porque a versão instalada já oferece busca web por padrão; a análise
  continua em sandbox `read-only` e a aplicação continua dependente da
  aprovação explícita de Carlos.
- Evidência local: verificação de sintaxe, três testes específicos do agente,
  `git diff --check`, um smoke do entrypoint e `npm run evolution:agent:once`
  foram aprovados. Os smokes não pesquisaram nem importaram conteúdo.
- Estado ao registrar: correção ainda aguardando CI, merge em `master`, deploy
  e reinício da tarefa agendada. Nenhum segredo foi exibido.

## 2026-10-21 17:13 -03:00 — Central de Evolução: schema de ideias do agente

- Diagnóstico: depois de superar a inicialização do Codex, uma solicitação
  falhou na leitura de métricas porque o agente consultava `locked_title` e
  `user_notes`, nomes ausentes em `yt_ideas` de Production. A falha aconteceu
  antes de qualquer pesquisa ou escrita.
- Correção local: a consulta passou a usar `title_locked_by_user` e `notes`,
  os nomes definidos pelo schema editorial real. Um teste de regressão protege
  essa seleção contra retorno aos nomes inexistentes.
- Evidência local: a leitura somente consulta em Production foi aprovada; a
  suíte específica do agente passou com quatro testes e
  `npm run evolution:agent:once` iniciou sem job. Nenhuma pesquisa, importação
  ou alteração de métricas ocorreu.
- Estado ao registrar: correção aguardando CI, merge em `master`, deploy e
  reinício da tarefa. Nenhum segredo foi exibido.

## 2026-10-21 17:46 -03:00 — Central de Evolução: schema estruturado compatível

- Diagnóstico: a execução posterior falhou antes de gerar resposta. A
  documentação oficial de Structured Outputs confirma que toda propriedade
  declarada no schema precisa constar em `required`; campos opcionais devem ser
  representados como união com `null`.
- Correção local: `editorialProfile`, `entity` e `youtubeReferences` passaram
  a ser obrigatórios no schema e aceitam `null`. O agente remove apenas os
  valores nulos antes de encaminhar o resultado ao pré-validador já existente.
  As restrições de schema foram mantidas, usando `enum` em vez de `const`.
  O prompt instrui explicitamente quando usar `null`.
- Observabilidade: falhas longas preservam começo e fim no log sanitizado,
  continuando a remover URLs e valores que pareçam sensíveis.
- Evidência local: `node --check`, parse do schema JSON, nove testes específicos
  e `git diff --check` passaram. Não houve importação, alteração de métricas ou
  conteúdo. A correção aguarda CI, merge, deploy e reinício da tarefa local.

## 2026-10-21 18:09 -03:00 — Central de Evolução: URLs no schema do Codex

- Diagnóstico: após o schema aceitar os campos opcionais, o Codex recusou a
  próxima solicitação antes da pesquisa porque `format: uri` não é suportado
  pelo modo de saída estruturada usado pelo agente. Não houve importação,
  alteração de métricas ou conteúdo.
- Correção local: URLs do schema passaram a usar a referência `url`, com padrão
  `^https?://`. A validação completa de URLs continua sendo feita pelo
  pré-validador do importador depois da resposta estruturada.
- Evidência local: parse do schema, dez testes específicos e `git diff --check`
  passaram. A correção aguarda CI, merge e reinício da tarefa antes de uma nova
  solicitação de análise.

## 2026-10-21 18:18 -03:00 — Central de Evolução: pré-validação local da resposta

- Diagnóstico: o smoke direto mostrou que o Codex aceitou o schema corrigido,
  mas uma prévia completa do radar foi interrompida por limite de saída antes
  de concluir. A tentativa não pesquisou, não importou e não alterou métricas.
- Correção local: a opção `--output-schema` e seu arquivo auxiliar foram
  removidos do agente. O prompt mantém a forma JSON e as regras editoriais; a
  resposta continua passando pela pré-validação local do importador antes de
  poder virar uma prévia. A fase de aplicação segue exigindo aprovação de
  Carlos.
- Evidência local: `node --check`, sete testes específicos e `git diff --check`
  passaram. A correção aguarda CI, merge, reinício da tarefa e nova análise.

## 2026-10-21 18:26 -03:00 — Central de Evolução: completude editorial do agente

- Diagnóstico: a primeira análise sem schema remoto chegou à pré-validação
  local, que bloqueou duas entradas por ausência de `aiRelevance` e
  `sourceOrigin`. Não houve importação ou alteração de métricas.
- Correção local: o prompt agora exige explicitamente, em toda notícia,
  tendência e ideia, `aiRelevance` com nota e justificativa e `sourceOrigin`
  igual a `primary`, `market` ou `mixed`, sem tradução ou omissão.
- Evidência local: `node --check`, sete testes específicos e `git diff --check`
  passaram. A alteração aguarda CI, merge, reinício da tarefa e nova análise.

## 2026-10-21 18:34 -03:00 — Central de Evolução: contrato editorial no prompt

- Diagnóstico: a análise retornou um objeto de erro porque a política do
  sandbox recusou a leitura de `scripts/youtube-import-research.ts`. A
  pré-validação local bloqueou o objeto sem `items`, `trends` e `ideas`; nada
  foi importado ou alterado.
- Correção local: o prompt passa a conter o contrato literal das três coleções,
  proíbe comandos de shell para ler arquivos e exige payload completo, sem
  propriedade `error`. As regras de fontes autorizadas, pesquisa verificável,
  sandbox somente leitura e aprovação antes da aplicação permanecem.
- Evidência local: `node --check`, sete testes específicos e `git diff --check`
  passaram. A alteração aguarda CI, merge, reinício da tarefa e nova análise.

## 2026-10-21 17:39 -03:00 — Central de Evolução: títulos do radar em português

- Diagnóstico: a pré-validação do payload completo bloqueou uma única notícia
  cujo título exibido não possuía construção em português. O bloqueio ocorreu
  antes de importação ou alteração de métricas.
- Correção local: o JSON Schema de saída e o prompt agora exigem em
  `item.title` um conector português, espelhando a regra do importador. Isso
  impede que títulos em inglês sejam apresentados diretamente na Central.
- Evidência local: parse do schema, sintaxe do agente, sete testes específicos
  e `git diff --check` passaram. A pesquisa anterior continua não aplicada.
- Estado ao registrar: correção aguardando CI, merge em `master`, deploy e
  reinício da tarefa. Nenhum segredo foi exibido.

## 2026-10-21 17:28 -03:00 — Central de Evolução: schema estrito e runner do Windows

- Diagnóstico: a pesquisa retornou uma prévia com conteúdo, porém os campos do
  payload do YouTube seguiam um formato antigo e a pré-validação a bloqueou
  antes de importar. A tentativa também revelou que `npm.cmd` não é um alvo
  executável diretamente pelo `spawn` seguro do Node no Windows.
- Correção local: `scripts/evolution-agent-output.schema.json` tornou o
  contrato de resposta do Codex explícito e estrito. As chamadas a importador,
  sincronização e importação passaram a executar Node/TSX diretamente, sem
  wrappers `.cmd`. O sandbox do Codex e a aprovação antes da aplicação foram
  preservados.
- Evidência local: sintaxe do agente, parse do schema JSON, seis testes
  específicos e `git diff --check` foram aprovados. A prévia pesquisada não
  foi importada nem aplicou métricas.
- Estado ao registrar: correção aguardando CI, merge em `master`, deploy e
  reinício da tarefa. Nenhum segredo foi exibido.

## 2026-10-21 17:20 -03:00 — Central de Evolução: contrato da prévia de pesquisa

- Diagnóstico: a primeira análise que chegou ao Codex produziu a cobrança
  pessoal, mas declarou `youtube: null`. Ela interpretou a exigência de
  executar `youtube:sources` como incompatível com o sandbox de somente leitura
  e, corretamente, não inventou uma pesquisa incompleta. Nada foi importado.
- Correção local: o agente agora consulta `yt_sources` em modo leitura junto
  das métricas e fornece os IDs/URLs ativos no campo `activeSources`. O prompt
  esclarece que leituras e pesquisa web são permitidas, proíbe escrita e deixa
  de exigir esse comando dentro do Codex. O objeto `youtube` não pode ser nulo.
- Evidência local: consultas somente leitura de ideias e fontes em Production
  concluíram, com 16 fontes ativas retornadas; cinco testes específicos e
  `git diff --check` passaram. Nenhuma pesquisa, importação ou escrita de
  métricas foi executada nesta correção.
- Estado ao registrar: correção aguardando CI, merge em `master`, deploy e
  reinício da tarefa. Nenhum segredo foi exibido.
## 2026-10-21 20:32 -03:00 — Central: atualização manual e retirada do agente local

- Decisão de Carlos: retirar o botão “Atualizar tudo com IA” e fazer futuras
  atualizações diretamente pelo chat. A home deixou de consultar e exibir jobs
  ou heartbeat; a tarefa do Windows `RankFTV Central Agent` foi parada e
  desativada, sem excluir históricos nem tabelas.
- Sincronização autorizada: `evolution:sync` encontrou 81 dias no roadmap e 36
  pendências RankFTV (88%); `evolution:import` atualizou os dois snapshots em
  Production.
- Radar Rocha Tech: `youtube:sources` retornou 16 fontes ativas. A pesquisa
  registrou limitações explícitas de X/Twitter e SpaceX. O preflight passou com
  4 itens, 4 tendências, 8 ideias e cobertura das 16 fontes; a importação
  `93a11bf9-f76f-4a12-9a06-06c3b7b268da` atualizou 3 conteúdos, incluiu 1,
  criou 1 tendência e reordenou as 8 ideias. Nenhuma ideia nova foi criada.
- Evidência local: `npm run typecheck` e `git diff --check` passaram. Nenhum
  segredo foi registrado.
## 2026-10-21 20:49 -03:00 — Central: início da cobrança em 22/10

- Carlos autorizou começar a usar a Central somente em 22/10/2026.
- Foi encontrado exatamente um lançamento de estudo em 21/10/2026, com 1
  minuto e origem `timer`; ele foi removido. A consulta posterior confirmou
  zero lançamentos nessa data para o proprietário da Central.
- A métrica agora usa o início do roadmap (`2026-10-22`) como marco: dias
  anteriores ficam fora do cálculo de dívida, falha diária e pendências do
  cartão "Hoje". O histórico do roadmap e as metas não foram alterados.
- Evidência local: 853 testes aprovados, 1 ignorado, typecheck, build Next.js
  e `git diff --check` concluídos.
## 2026-10-22 — Central: cursos por dia e foco com confirmação

- A página DataScience passou a mostrar, para cada dia, os cursos de Ciência de
  Dados e Inglês, seus links oficiais da Udemy e as aulas planejadas.
- O cronômetro agora permite iniciar, pausar, retomar e abrir uma confirmação
  editável antes de salvar; iniciar ou pausar nunca grava automaticamente.
- Evidência local: sincronização do roadmap com 81 dias, lint, typecheck e
  build concluídos. Nenhum segredo foi registrado.
## 2026-10-22 — Central: primeira camada de inteligência editorial

- Carlos corrigiu o alvo: a cópia atual é `Projeto-RankFTV-evolucao`, que
  corresponde à Central de Evolução publicada; `Projeto-RankFTV` é a cópia
  antiga e não é o alvo desta entrega.
- Foi criada a visão `rocha-tech?view=inteligencia`, com leitura local somente
  dos dados públicos de `Rocha Tech - YT/Concorrentes`, sinais de temas,
  métricas da amostra e limites de inferência. A navegação ganhou o item
  "Inteligência do canal".
- A pesquisa oficial foi registrada no cofre sem importação para Supabase e
  sem novos registros no radar.
- Evidência local: servidor Next.js iniciado no repositório correto e
  `npx tsc --noEmit --incremental false` concluído com sucesso. Nenhum segredo
  foi exibido ou registrado.

## 2026-10-22 — Central: categorias editoriais na Biblioteca de ideias

- Cada ideia da Biblioteca agora recebe uma etiqueta calculada a partir do
  título, resumo e ângulo, usando as cinco categorias da inteligência editorial:
  Negócios e dinheiro, Ferramentas práticas, Modelos e lançamentos, Agentes e
  automação ou Notícias e opinião.
- A classificação é determinística e somente visual; não altera o Supabase nem
  cria novos registros.
- Evidência local: `npx.cmd tsc --noEmit --incremental false` e
  `git diff --check` concluídos com sucesso.

## 2026-10-22 — Central: thumbnails e critério da amostra editorial

- A leitura dos concorrentes agora aceita os dois formatos de snapshot usados
  no cofre, inclusive thumbnails em `thumbnail.source_url` e observações em
  `observations[0]`.
- A seção de vídeos mais vistos exibe a thumbnail de cada vídeo e explica que
  o ranking é ordenado por views públicas observadas na coleta, sem prometer
  qualidade ou desempenho futuro.
- Evidência local: typecheck e servidor Next.js concluídos sem erro.

## 2026-10-22 — Central: visualização explícita de views e thumbnails locais

- A apresentação deixou de usar a abreviação ambígua `mi`: agora mostra
  `milhões`, `mil` ou o número inteiro em português.
- As thumbnails passam a ser servidas pelo endpoint autenticado a partir dos
  arquivos locais do cofre, evitando falhas dos links remotos do YouTube.

## 2026-10-22 — Central: correção de unidade nas views dos concorrentes

- A auditoria encontrou seis valores redondos que estavam 1.000 vezes maiores
  que a listagem pública: Lucas Montano `11.000.000 → 11.000`; Vagner Mazzeo
  quatro vídeos `7.000.000 → 7.000` e um vídeo `2.000.000 → 2.000`.
- O parser da coleta foi ajustado para tratar a abreviação `mi` retornada pela
  listagem pt-BR como `mil` neste contexto; `m` continua representando milhão.
- Médias recalculadas na base corrigida: Lucas Montano ≈ 49,6 mil (73 vídeos)
  e Vagner Mazzeo ≈ 35,9 mil (29 vídeos). A coleta online posterior falhou por
  indisponibilidade de rede e não substituiu os snapshots existentes.

## 2026-10-22 — Central: 15 títulos editoriais em pt-BR

- A seção “Vídeos para estudar, não copiar” foi ampliada de 12 para 15 cards.
- Os títulos em inglês dos vídeos exibidos receberam versões editoriais em
  português do Brasil, sem sobrescrever os títulos originais dos snapshots.
- As datas relativas em inglês passaram a ser apresentadas em pt-BR para
  minutos, horas, dias, semanas, meses e anos.
- Evidência local: os 15 títulos foram conferidos e o typecheck foi concluído
  sem erros. Nenhum dado externo, Supabase ou Production foi alterado.

## 2026-10-22 — Central: candidato de Production da inteligência editorial

- O candidato passou a incluir um snapshot público e seguro dos agregados e
  dos 15 vídeos apresentados, evitando dependência do caminho local do cofre
  quando executado na Vercel.
- A rota autenticada de thumbnails preserva os arquivos locais como primeira
  opção e usa `i.ytimg.com` como fallback em Production.
- Evidência local: lint sem erros, typecheck sem erros, auditoria com zero
  vulnerabilidades e build completo com 72 páginas. A suíte de testes não
  iniciou no computador por `uv_os_get_passwd ENOMEM`; o CI remoto permanece
  como gate obrigatório antes do merge. Nenhum banco ou migration foi alterado.

## 2026-10-23 — Pulso.AI: atualização completa de notícias, ideias e concorrentes

- `youtube:sources` confirmou 16 fontes ativas em Production. A pesquisa manual
  verificou páginas individuais e descartou fontes sem item novo de IA central
  ou inacessíveis sem inferir conteúdo.
- O preflight passou com 8 notícias, 12 tendências, 12 ideias e cobertura das
  16 fontes. A importação gerou a rodada
  `64dfd16c-2e98-4ec6-8523-90b69c021c4c`, incluiu 8 conteúdos, criou 3
  tendências e 3 ideias, ranqueou 12 ideias e vinculou 9 referências públicas
  do YouTube.
- O snapshot público foi renovado para 997 vídeos em 18 canais. Dezesseis
  valores arredondados de Pedro Cooke foram corrigidos de milhões para
  milhares; a média agregada corrigida ficou em aproximadamente 113,2 mil.
- A tendência antiga `agentes-sempre-ativos-para-pessoas-comuns` foi arquivada
  depois de confirmar o ID e a chave, eliminando a duplicidade com a nova
  leitura de agentes proativos sem apagar seu histórico.
- Nenhum segredo foi exibido ou registrado. `lint -- --quiet`, `typecheck` e o
  build completo com 72 páginas passaram localmente; o CI remoto permanece
  como gate obrigatório antes do merge e da publicação em Production.
- O primeiro CI do PR #74 detectou advisories novos em `dompurify` e `zod`.
  As versões foram elevadas para 3.4.17 e 4.6.7, respectivamente; `npm install`
  passou a reportar zero vulnerabilidades antes da nova rodada do CI.

## 2026-10-24 — Pulso.AI: ranking relativo, A Vizinhança e rodada completa

- A base local foi consolidada em 849 vídeos de 16 canais; Ernesto Reis e
  Pedro Cooke permanecem fora do conjunto ativo.
- A Vizinhança recebeu coleta completa de 13 vídeos publicados no último ano,
  com JSON individual, nota, thumbnail e metadados públicos preservados.
- O ranking de concorrentes passou a usar nota de oportunidade de 0 a 100:
  35% desempenho relativo à mediana do canal, 20% aderência ao canal Carlos
  Rocha, 15% facilidade de adaptação, 15% atualidade, 10% validação cruzada e
  5% embalagem. O painel limita três vídeos por canal e exclui podcasts,
  entrevistas e lives da lista principal.
- O payload completo passou no preflight com 16 fontes, 10 notícias, 12
  tendências e 13 ideias. A importação criou a rodada
  `6f8d13f1-8f60-45d1-bf2f-ef1d6f9c3ea5`, inseriu 2 conteúdos novos,
  atualizou 8, ranqueou 13 ideias e vinculou 12 referências do YouTube.
- Quatro referências antigas dos canais excluídos foram removidas do banco e
  a consulta posterior confirmou zero remanescentes.
- A suíte terminou com 858 testes aprovados e 1 ignorado, sem falhas. Lint,
  typecheck, `git diff --check` e o build de 72 páginas também passaram.

## 2026-10-24 — Correção do overlay das thumbnails

- Um seletor CSS legado tratava o último `span` da thumbnail como etiqueta de
  posição. Depois da inclusão da nota, o último elemento passou a ser a nota e
  recebeu simultaneamente `top`, `right`, `bottom` e `left`, cobrindo a foto.
- O seletor genérico foi removido. As classes `evo-intel-position` e
  `evo-intel-score` controlam separadamente as duas etiquetas.
- Lint, typecheck, `git diff --check` e build completo com 72 páginas passaram.

## 2026-10-25 18:20 -03:00 — Pulso.AI: rodada completa e base de 20 canais

- `youtube:sources` confirmou 16 fontes ativas. A pesquisa manual conferiu
  listagens e páginas individuais das fontes acessíveis; X/Twitter e páginas
  sem item verificável foram tratados como limitação, sem inferência.
- O payload completo passou no preflight com 11 itens, 13 tendências, 14
  ideias e cobertura das 16 fontes. A importação de Production gerou a rodada
  `13dd75eb-4059-429d-b742-98ba018bec2a`, inseriu 1 conteúdo, atualizou 10,
  criou 1 tendência e 1 ideia, ranqueou 14 ideias e vinculou 5 referências do
  YouTube. Nenhuma fonte falhou.
- Agent Skills entrou como nova oportunidade editorial na posição 2, nota 95.
  A pauta cruza a fonte primária da Anthropic com vídeos observados de Ben AI
  e AI with Remy, preservando datas e views públicas da coleta.
- O snapshot seguro foi regenerado com 1.021 vídeos em 20 canais, 1.018 com
  views válidas e 15 oportunidades; o ranking continua limitado a três vídeos
  por canal e exclui podcasts, entrevistas e lives.
- Nenhum segredo foi exibido ou registrado. A publicação permanece condicionada
  aos gates locais, CI do pull request e deployment Vercel.
## 2026-10-25 — Central: requisitos para gravar em cada ideia

- A página `/admin/evolucao/rocha-tech/ideias/[id]` agora calcula e mostra
  ferramentas, modalidade de acesso, itens obrigatórios/opcionais, custo
  mensal estimado e total para gravar a pauta.
- O cálculo é heurístico e determinístico, usando os campos persistidos da
  ideia; não houve migration nem escrita no Supabase.
- Evidência local pendente: lint, typecheck, testes isolados e build. A
  publicação depende dos gates do pull request e do deployment Vercel.
## 2026-10-25 — Central: data da novidade em cada ideia

- A página de detalhe agora identifica se a pauta se refere a lançamento ou
  atualização específica e exibe a data publicada mais recente das fontes
  relacionadas. Pautas evergreen recebem mensagem explícita de que não há
  lançamento específico.
- Datas ausentes permanecem sinalizadas como não verificáveis; nenhuma data é
  inferida ou inventada. Não houve migration nem escrita no Supabase.
## 2026-10-26 13:14 -03:00 — Pulso.AI: resumo clicável na Central de Evolução

- Correção aplicada no repositório correto: os cartões do briefing agora abrem
  o detalhe da notícia e exibem `Ver resumo completo`, sem remover a fonte
  original.
- O detalhe usa a autenticação existente, lê a fonte sob demanda, limita o
  conteúdo recebido e bloqueia URLs internas. O resumo preserva fatos,
  números, datas, condições, limitações e riscos.
- Migration incremental preparada em
  `supabase/20261026000100_youtube_article_summaries.sql`; ainda não aplicada.
  Não houve ativação de pesquisa automática.
- Validação observada: typecheck e build aprovados, lint direcionado sem erros
  e 2 testes unitários aprovados. Ainda sem deploy.
## 2026-10-27 — Central: serviços desbloqueados no DataScience

- Corrigida a interpretação anterior: a solicitação era adicionar à Central a
  nova página do roadmap para prestação de serviços, não apenas confirmar a
  página já existente de Fontes.
- Criada a rota `/admin/evolucao/datascience/servicos` e adicionada a
  navegação filha de DataScience no menu lateral e no menu móvel.
- O snapshot passou a usar `roadmap-servicos-diario.md`: 30 dias úteis, 150
  atividades e 240 minutos planejados por dia, com o curso de Power BI do
  André Rosa nos recortes definidos.
- A liberação dos quatro serviços depende das práticas de 105 e 30 minutos,
  das três evidências do marco e dos pré-requisitos. A lógica recebeu testes
  unitários próprios.
- Evidência local: typecheck, lint, build de 72 páginas e dois testes da regra
  de desbloqueio aprovados. O primeiro build foi bloqueado apenas pelo acesso à
  fonte Inter; repetido com rede disponível, concluiu normalmente.
# 28/10/2026 — DataScience: aulas numeradas e projetos de portfólio

- Atualizado o roadmap de 60 dias para exibir curso, link e aulas numeradas.
- Confirmada ausência de atividades de inglês no plano ativo.
- Criadas páginas para painel de vendas, pipeline SQL/Python e consultoria
  fictícia, cada uma com base XLSX sintética e instruções completas.
- Validação local: typecheck, lint, build de 75 páginas, snapshot com 60 dias,
  240 atividades e zero atividade de inglês. A suíte completa local não iniciou
  por falta de memória do Windows (`uv_os_get_passwd/ENOMEM`); o CI remoto fará
  a execução em ambiente limpo.
- Publicação será registrada ao concluir CI e deploy.

## 2026-10-28 — DataScience: carga intensiva e sequência pedagógica

- Os Dias 1 e 2 foram mantidos sem alteração para preservar o progresso já
  registrado por Carlos. O primeiro bloco do Dia 3 também conserva o mesmo ID.
- O Dia 3 passou a reunir três blocos (210 minutos), e os dias seguintes foram
  redistribuídos em faixas contínuas de aproximadamente 150 a 210 minutos.
- A ordem deixou de saltar entre partes distantes do mesmo curso sem contexto.
  A trilha agora avança por Excel aplicado, estatística, Power BI, SQL,
  Python/Pandas, automação e projetos finais.
- Validação local: snapshot com 60 dias e 62 tarefas; IDs concluídos preservados;
  typecheck, lint sem erros e build de produção aprovados. A suíte completa não
  iniciou por limitação de memória do Windows (`uv_os_get_passwd/ENOMEM`).

## 2026-10-29 09:52 -03:00 — DataScience: roadmap completo e seis projetos aprovados

- Implementada em `feat/datascience-roadmap-v2` a prévia local do novo roadmap
  de Ciência de Dados + IA: 83 dias úteis, cerca de 345,6 horas, três prioridades e seis
  marcos de portfólio escolhidos por Carlos (1C, 2B, 3B, 4C, 5A e 6B).
- O plano anterior de 60 dias foi retirado da página nova, assim como o registro
  visual de foco. O calendário não contém finais de semana, dias abaixo de
  quatro horas ou atividades de inglês.
- Por decisão de Carlos, o Dia 01 foi deslocado para terça-feira, 03/11/2026;
  todas as datas seguintes foram recalculadas.
- Após Carlos confirmar acesso, foram adicionadas as 23 aulas exatas dos seis
  módulos selecionados de `Análise e Levantamento de Requisitos de Software —
  Wesley Ávila`. O curso ficou nos dias 14 e 15, antes do primeiro projeto de
  atendimento; o plano passou a 84 dias, cerca de 350,7 horas e término em
  03/03/2027.
- Adicionados 29 marcos de competências para atualização progressiva do
  LinkedIn. O aviso é exibido no dia em que a evidência curricular é concluída
  e também em um painel consolidado; títulos profissionais e competências
  permanecem fluxos separados.
- A grade deixou de usar temas inventados e blocos genéricos: aulas individuais
  exibem os títulos literais cadastrados e seções completas exibem `Módulo inteiro`
  seguido do nome oficial do módulo da Udemy.
- Foram geradas páginas completas para diagnóstico de atendimento, painel de
  estoque, risco de crédito, previsão de atendimento, API de churn e
  inteligência de avaliações. Os 29 arquivos sintéticos somam 22.148 linhas
  CSV, passaram no validador e todos os downloads responderam HTTP 200.
- Acesso sem Turnstile foi habilitado apenas no localhost e depende de
  `EVOLUTION_LOCAL_PREVIEW=true`; Production continua usando o login normal.
- Evidência observada: typecheck, lint, `git diff --check`, validação dos dados,
  sete rotas locais HTTP 200 e build Next.js completo com 78 páginas passaram.
  A suíte Node permanece impedida pelo erro ambiental
  `uv_os_get_passwd/ENOMEM`, inclusive com concorrência 1, antes de carregar os
  arquivos de teste. Nenhum deploy, migration ou escrita remota foi executado.

## 2026-10-29 — Pulso.AI: contrato editorial de quatro abordagens

- Escopo aprovado por Carlos: atualizar estratégia, Prompt Mestre, interface,
  importador e persistência; publicar em Production e executar uma atualização
  geral do radar no novo formato.
- Definido o mix editorial de 65% IA aplicada, 25% produtividade/carreira/
  aprendizado/sistemas pessoais e 10% notícias puras relevantes.
- Preparada persistência privada para quatro abordagens por ideia, com RLS
  forçada, grants exclusivos ao `service_role`, constraints, índice da chave
  estrangeira e RPC de importação validada.
- O importador passa a exigir os quatro enquadramentos e a ficha da pauta passa
  a comparar título, promessa, demonstração, justificativa, momento,
  longevidade, requisitos e nota de cada opção.
- Validação concluída: nove testes específicos, typecheck, lint e build local
  passaram. O CI de `master` também passou, incluindo 30 testes de navegador.
- Publicação concluída pela PR `#98`, merge commit
  `5b096a7ac165d173bd3a018e40810f08eb0d8004`, com deploy de Production da
  Vercel em estado `Ready`.
- A migration protegida foi aplicada pelo workflow `40983208779`, com validação
  do alvo, aplicação atômica, endurecimento de segurança e verificação final.
- A primeira rodada no novo contrato foi concluída no run
  `19e2a863-386e-4871-8078-181f2b1590ba`: 19 ideias ranqueadas, 76 abordagens
  persistidas, 51 referências do YouTube atualizadas e perfil editorial
  confirmado em 65% / 25% / 10%.

## 2026-10-29 — Biblioteca: nota da melhor abordagem no cartão

- Carlos definiu que a nota exibida no cartão do quadro deve ser a maior nota
  entre as quatro abordagens, e não a nota editorial geral da ideia.
- O cartão passa a identificar a abordagem vencedora e deixa de mostrar as
  etiquetas redundantes `4 abordagens`, ângulo, prioridade e estado editorial.
  Fonte, categoria e `NEW` continuam visíveis quando aplicáveis.
- Em empate de nota, vence a abordagem de menor posição na ficha, preservando
  uma escolha estável e reproduzível.
- Evidência local: três testes da seleção passaram, assim como typecheck, lint
  sem erros e build Next.js completo com 78 páginas.
- Correção de coerência aprovada em seguida: título e resumo do cartão também
  vêm da abordagem vencedora. Nota, identificação, título e descrição não podem
  representar execuções diferentes da mesma pauta.

## 2026-10-30 — Ranking editorial com ponderação real 65/25/10

- Carlos identificou que o ranking de referências ainda tratava 65/25/10 como
  cotas de 10 vídeos de IA, 4 de produtividade e 1 notícia. A regra correta é
  uma ponderação aplicada à nota individual de todos os vídeos.
- A nota agora combina 65% de IA aplicada/transformação/benefício, 25% de
  produtividade/carreira/aprendizado/sistemas e 10% de notícia/atualidade.
  Não há cotas por categoria: os 15 maiores resultados entram, respeitando o
  limite de três vídeos por canal e a exclusão de podcasts, entrevistas e lives.
- Desempenho relativo à mediana do canal, adaptação, embalagem, validação
  cruzada, atualidade e longevidade alimentam os três pilares da nota.
- O snapshot editorial foi regenerado e a interface passou a explicar e abrir
  a composição real dos três pilares.
- Validação local: 873 testes executados, 872 aprovados e 1 ignorado; typecheck,
  lint sem erros, build de produção e `git diff --check` aprovados.

## 2026-10-31 — Atualização completa do radar e concorrentes

- Escopo aprovado por Carlos: revisar todos os concorrentes, consultar todas as
  fontes ativas, reavaliar o radar completo, importar em Production, regenerar
  o snapshot e publicar a atualização.
- Coleta concluída em 21 canais: 1.022 vídeos na janela anual, 9 novos, 952
  alterações de visualizações públicas e zero falhas de canal.
- Pesquisa manual cobriu as 17 fontes ativas. Perfis dinâmicos do X e fontes
  sem novo item individual verificável foram registrados como limitação; fatos
  não foram inferidos apenas a partir de títulos ou páginas iniciais.
- Preflight Production validou 17 conteúdos, 19 tendências, 21 ideias e 84
  abordagens. A importação gerou o run
  `55f3252c-a05d-405c-b9d3-56207f5d546f`: 3 conteúdos novos, 14 atualizados,
  21 ideias ranqueadas, 84 abordagens e 62 referências do YouTube.
- O snapshot passou a conter 1.191 registros observados em 21 canais e 15
  oportunidades. A diferença para os 1.022 vídeos da coleta anual decorre do
  histórico preservado no conjunto analítico; o ranking continua limitado à
  janela e aos critérios editoriais vigentes.

## 2026-11-02 — Atualização completa do radar e concorrentes

- Execução iniciada a partir de uma auditoria da tentativa anterior. O aviso
  de incompatibilidade era consequência de uma cópia antiga do projeto: o
  importador atual já aceita `approaches`, `--validate-only` e `--preflight`.
- A parte válida da tentativa anterior foi preservada: oito vídeos novos com
  metadados e thumbnails. Em seguida, a coleta oficial refez os 21 canais,
  atualizou todas as observações disponíveis e fechou com 1.024 vídeos na
  janela anual e zero falhas.
- Pesquisa manual realizada nas 17 fontes ativas, com leitura das páginas
  individuais quando disponíveis. Limitações de páginas dinâmicas ou sem
  conteúdo verificável foram explicitadas em vez de inferidas.
- Validação local e preflight de Production aprovados para 19 conteúdos, 19
  tendências, 22 ideias e 88 abordagens.
- Importação de Production concluída às 22h no run
  `483393cd-eb2a-47d1-af7d-ef66cd772698`: 2 conteúdos novos, 17 atualizados,
  1 ideia nova, 22 ideias ranqueadas, 88 abordagens e 66 referências do
  YouTube persistidas; perfil editorial 65/25/10 confirmado.
- Snapshot editorial regenerado com 1.199 registros históricos, 21 canais e
  15 oportunidades. A publicação do snapshot segue pelo fluxo protegido de
  PR, CI e deploy da Vercel.

## 2026-11-03 — Atualização completa do radar e concorrentes

- Os 21 concorrentes foram recolhidos sem falha. A janela anual passou a 1.027
  vídeos; quatro publicações novas de Harry Long, Lucas Montano, Sanji
  Nai-Chien e Vagner Mazzeo foram registradas com data, duração, visualizações
  públicas e thumbnail.
- As 17 fontes ativas foram verificadas. A novidade editorial confirmada do dia
  foi a expansão do aprendizado guiado do Google para Classroom e Busca, com
  exemplos de avaliações interativas, atividades baseadas em jogos e feedback.
  Páginas dinâmicas sem conteúdo individual verificável não foram usadas para
  inferir fatos.
- Validação local e preflight de Production aprovaram 20 conteúdos, 20
  tendências, 24 ideias e 96 abordagens. A importação Production gerou o run
  `7ea6cc64-4371-4061-ba9f-c1666cd51f52`: 1 conteúdo novo, 19 atualizados, 1
  tendência nova, 2 ideias novas, 24 ideias ranqueadas, 96 abordagens e 73
  referências do YouTube.
- As novas pautas ensinam a usar IA como tutora ativa e a organizar uma equipe
  de IAs especialistas. Ambas possuem quatro abordagens e mantêm a regra de
  coerência entre nota, título, descrição e abordagem vencedora.
- O snapshot editorial foi regenerado com 1.203 registros observados, 21 canais
  e 15 oportunidades. A ponderação individual 65/25/10, o limite de três
  vídeos por canal e a exclusão de podcasts, entrevistas e lives permanecem.

## 2026-11-04 — Preparação do coletor oficial de concorrentes

- Escopo aprovado por Carlos: preparar a migração segura da coleta de
  concorrentes do Rocha Tech para a YouTube Data API v3 e publicar o suporte
  de código, mantendo o canal pessoal e sua credencial completamente separados.
- Implementados os modos `api-preferred`, `api-only` e `fallback-only`, com
  dry-run padrão, `--apply` explícito, janela configurável e filtro por canal.
- O coletor preserva a estrutura e o histórico atuais, baixa thumbnails apenas
  durante aplicação aprovada e nunca envia a chave em URL ou relatório.
- Proteção adicional: a escrita só começa após todos os canais serem coletados
  sem erro e sem fallback. Falha ou ausência da chave mantém a base intacta.
- Evidência sem credencial: 22 canais descobertos, 1.259 vídeos existentes,
  zero falhas de leitura e 22 encaminhamentos ao fallback manual; nenhum dado
  da base foi modificado.
- Verificações aprovadas: typecheck, 878 testes aprovados e 1 ignorado, lint
  sem erros (avisos legados), auditoria de dependências de produção sem
  vulnerabilidades e build completo do Next.js.
- Não foram alterados Supabase, dados editoriais, Prompt Mestre, Vercel env ou
  `.env.local`. O dry-run real da API depende da nova chave exclusiva do Rocha
  Tech ser criada e configurada localmente por Carlos.

## 2026-11-06 — Rocha Tech: adição de 2 canais, atualização completa e Ranking em 5 Camadas

- Escopo aprovado por Carlos: adicionar os canais `Felipe Borges - Fala IA!` e
  `Bianca Vilaplana` (totalizando 24 canais), executar a atualização completa
  de concorrentes e radar em Production, e evoluir o Ranking de Oportunidades
  para um modelo de 5 camadas calibrado para a stack de Carlos (até R$ 200/mês).
- Coleta oficial via YouTube Data API v3 concluída nos 24 canais: 3.853 vídeos
  na janela anual, 33 novos vídeos catalogados, 2.199 visualizações atualizadas
  e zero falhas. Importação em Production concluída no run
  `7ebdcb9c-3217-4734-94a8-6be1285ded41` (PR `#138`, commit `f66a6f1`).
- Implementado o novo motor de **Ranking de Oportunidades em 5 Camadas**
  (`lib/evolution/opportunity-ranking.ts`, `lib/evolution/intelligence.ts`,
  `components/evolution/EditorialIntelligence.tsx`):
  1. Explosão no Canal (`0–32 pts`, mediana apenas de vídeos longos > 180s,
     bônus de maturação e escala);
  2. Escala de Audiência (`0–26 pts`, log10 das views totais);
  3. Tração Viva Hoje (`0–22 pts`, velocidade diária recente via
     `previousObservations` + velocidade vitalícia);
  4. Engajamento Relativo (`0–10 pts`, comentários/views e likes/views vs.
     mediana do próprio canal);
  5. Replicabilidade na Stack & Validade (`0–10 pts`, premiando Claude,
     ChatGPT, Google IA Pro/Gemini/Flow e ferramentas até R$ 200/mês, e
     penalizando ferramentas caras de crédito > R$ 200/mês).
- Filtro temático expandido para incluir Negócios, Dinheiro e Vendas junto com
  IA, Tecnologia, Automação, Sistemas e Carreira, barrando vlogs pessoais sem
  método replicável, podcasts, entrevistas, lives e Shorts (PR `#140`, commit
  `b232de2`).
- Em seguida, sob aprovação de Carlos, foram evoluídas as camadas de
  **Recomendações de Ideias e Notícias**:
  - Implementado `computeLiveNewsOpportunityScore` (`lib/youtube/domain.ts` e
    `lib/youtube/queries.ts`) com filtro "Vira Vídeo?" (teto 64 para notícias
    corporativas/industriais sem demonstração prática) e decaimento por idade;
  - Atualizado `getRecordingRequirements` (`lib/youtube/recording-requirements.ts`)
    com a stack real de Carlos (Google IA Pro + ChatGPT + Claude até R$ 200/mês);
  - Importada em Production a rodada `328b3e52-9fee-4e07-8e1f-0e6f71a8d8a2` com
    27 ideias ranqueadas pela Fórmula de 5 Pilares (teto 98, sem empates em 100,
    incluindo 3 novas pautas Ponte Gringa → Brasil), 108 abordagens e 39
    notícias recalibradas (PR `#141`, commit `ba0d91b`).

## 2026-11-07 — Rocha Tech: atualização completa de concorrentes e radar

- Execução da atualização completa aprovada por Carlos: checagem dos 24 canais
  concorrentes via YouTube Data API v3 (`npm run youtube:competitors -- --apply`)
  e renovação do radar de inteligência editorial.
- Base consolidada em 3.855 vídeos monitorados na janela de 365 dias (15 vídeos
  novos catalogados, 2.240 contadores de visualizações atualizados e zero falhas).
  Resumo salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-07.json`.
- Pesquisa de mercado e fontes ativas de Production (17 fontes): integradas 3
  novidades confirmadas de OpenAI (ChatGPT Images 2.6 com motion e GIFs), Google
  (Gemini Skills com comandos barra `/` e rotinas em segundo plano) e Anthropic
  (Claude + Plaid para inteligência financeira e pequenos negócios).
- Importação oficial em Production no Supabase (Run ID:
  `58737d51-72ad-4f32-9c6b-25b73986786f`): 42 conteúdos, 20 tendências e 27
  ideias reavaliadas em 108 abordagens obrigatórias, preservando a regra de ouro
  (título, nota e tag vinculados à melhor abordagem).
- Snapshot seguro regenerado (`lib/evolution/intelligence-snapshot.json` com
  3.855 vídeos, 24 canais e Top 15 oportunidades).





## 2026-11-11 — RankFTV: Redesenho completo do painel do campeonato (Fases 1, 2 e 3)

- **Branch de trabalho:** `feat/painel-campeonato-unificado` (worktree `.codex-worktrees/v1-wallet-release-clean`), destino `master`.
- **Objetivo:** Substituir telas verticais genéricas do organizador por cockpits amplos e modulares com tema claro consistente (`bg-surface`), preservando regras de domínio financeiro, autenticação server-side e datas em `America/Sao_Paulo`, sem migrações SQL.
- **Arquivos principais entregues:**
  - **Fase 1A:** `lib/financial-data-loader.tsx`, `lib/financial-cockpit.ts`, `lib/financial-pdf-export.ts`, `app/api/campeonatos/[id]/relatorios/export/route.ts`, `components/painel/CentralFinanceiraClient.tsx`, `components/painel/FinancialCharts.tsx`, `components/painel/FinancialHealthCard.tsx`, `components/painel/RelatoriosCustomPanel.tsx`, `app/painel/campeonatos/[id]/{financeiro,despesas,relatorios}/page.tsx`.
  - **Fase 1B:** `components/painel/championship-nav-items.ts`, `components/painel/ChampionshipActions.tsx`, `components/painel/ChampionshipShell.tsx`, `app/painel/campeonatos/[id]/page.tsx`.
  - **Fase 2:** `components/painel/CompeticaoTabsHeader.tsx`, `components/painel/QuadrasBoardClient.tsx`, `app/painel/campeonatos/[id]/{quadras,chaveamento,editar,lista-espera}/page.tsx`, `components/painel/EditarCampeonatoForm.tsx`, `components/painel/ListaEsperaClient.tsx`, `components/camisas/CamisasClient.tsx`.
  - **Fase 3:** `components/painel/ComercialTabsHeader.tsx`, `components/plateia/PlateiaTabsHeader.tsx`, `components/painel/EquipeClient.tsx`, `components/painel/ComunicacaoClient.tsx`, `app/painel/campeonatos/[id]/{lotes,cupons,checkin,comunicacao,plateia,plateia/lista,plateia/financeiro}/page.tsx`.
  - **Testes:** `lib/championship-cockpit-ui.test.ts` + atualização dos contratos de rota em `lib/v1-release-guards.test.ts` e `lib/championship-panel-enhancements.test.ts`.
