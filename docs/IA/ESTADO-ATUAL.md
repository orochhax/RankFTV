# Estado atual resumido

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (28/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **4.018 vídeos** monitorados na janela de 365 dias (246 vídeos novos catalogados, 3.512 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-28.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **Google lança Gemini 4 Neon e libera MCP Apps interativos no Google Antigravity** (`https://blog.google`), **OpenAI unifica Chat e Work no ChatGPT e detalha arquitetura do Codex Sandbox** (`https://openai.com/pt-BR/news`), e **Anthropic conclui IPO histórico na Nasdaq (ANT) e revela migração da API do Claude para Rust** (`https://www.anthropic.com/news`).
- Sincronização em produção no Supabase (Run ID: `ef336bd5-0857-45c4-b41a-2a68dc4b83d5`): 57 conteúdos (3 novos e 54 atualizados), 20 tendências e 18 ideias ativas (nota de corte $\ge 80$) reavaliadas pela Fórmula de 5 Pilares com 72 abordagens e regra de ouro editorial.
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 4.018 vídeos, 24 canais e Top 15 oportunidades lideradas por Sanji Nai-Chien (#1, 2,013M views, 90 pts), Money Talk With Leon (#2, 1,119M views, 90 pts) e Sanji Nai-Chien (#3, 1,734M views, 87 pts).

## Central de Evolução - Transição para Engenharia de IA Aplicada, Silex Solutions e Purga Rigorosa de Shorts (13/11/2026)

- **Reposicionamento Estratégico Canônico**:
  - Transição de 100% de Ciência de Dados tradicional para **Engenharia de IA Aplicada e Automação Corporativa** (Python, FastAPI, APIs REST, Webhooks, n8n, Make, LLMs, RAG, Bancos Vetoriais e Agentes Autônomos).
  - Estruturação da **Silex Solutions** (braço B2B de consultoria de IA e automação; gancho inicial: reunião gratuita de diagnóstico -> venda de implementação + mensalidade de manutenção).
  - Ecossistema de 3 fontes de renda alimentadas por um único conhecimento técnico: (1) Vagas CLT/Remoto de Engenheiro de IA, (2) Contratos B2B na Silex Solutions, (3) Canal no YouTube com autoridade e monetização.
  - Abordagem de tecnologia em vídeo no estilo *builder* prático na tela resolvendo dores reais de negócio, sem virar professor ou dar aulas conceituais.
- **Purga Rigorosa e Filtro Definitivo de YouTube Shorts**:
  - Script `collect-competitors.mjs` atualizado com detecção via `HEAD https://www.youtube.com/shorts/{id}` (status 200 = Short, status 303 = vídeo normal longo).
  - Purgados **1.913 YouTube Shorts** acumulados em todas as pastas de `Carlos Rocha - YT/Concorrentes/` (Dados, Videos e Thumbnails).
  - Base de canais ampliada para **21 canais oficiais** (adicionados `@lucianafpapini` com 63 vídeos e `@thalena-lima` com 82 vídeos).
  - Total coletado rigorosamente sem Shorts: **21 canais, 1.341 vídeos longos válidos e 1.341 thumbnails JPEG íntegras**.
- **Atualização do Ranking e Biblioteca Editorial no RankFTV**:
  - Snapshot recalculado em `lib/evolution/carlos-rocha-rank-snapshot.json` (1.423 vídeos indexados, 23 canais, 15 maiores outliers com exibição de likes e visualizações), destacando os novos outliers de IA aplicada: Luciana Papini (#5, 441k views / 103,8x), Vinicius Figueiredo (#6, 225k views / 91,4x), Luciana Papini (#9, 191k views / 45,0x) e Victor Baggio (#11, 176k views / 35,7x).
  - Biblioteca Editorial (`lib/evolution/carlos-rocha-library.json` e `CarlosRochaCenter.tsx`): 4 categorias alinhadas com nota de corte $\ge 80$, separando em `ready_now` (pré-lançamento & construção da Silex Solutions/RankFTV) e `post_launch` (após primeiros contratos B2B e clientes no RankFTV).
- **Validação Local Completa**: `npm run typecheck` (exit 0), `npm test` (970 testes, 969 pass, 0 fail), `npm run lint` (0 errors).

## RankFTV — Horários opcionais em campeonatos, artes da Arena Rank Football, correção do banner Plano Pro e rotas de Radar Anti-Evasão / Torneios Internos (12/11/2026)

- **Banco de produção (`tkyopolcxfsdbhvrgadj`)**:
  - Migration `supabase/add-championship-optional-times.sql` aplicada em produção: colunas opcionais `prevenda_hora_inicio`, `inscricoes_hora_inicio`, `hora_inicio` e `hora_fim` (`HH:MM`) em `championships`.
  - Campeonato demo `c1000000-0000-4000-8000-000000000001` atualizado com `prevenda_hora_inicio = 10:00`, `inscricoes_hora_inicio = 12:00`, `hora_inicio = 08:00`, `hora_fim = 19:00`.
  - Arena demo `a1000000-0000-4000-8000-000000000001` (`Rank Football`) atualizada com `banner_url = /arenas/rank-football-destaque.webp`.
- **Aplicação**:
  - **Horários opcionais nos campeonatos**: validação `HH:MM` opcional em `lib/championship-update-schema.ts`, suporte na criação (`app/painel/novo-campeonato/actions.ts`, `components/painel/NovoCampeonatoForm.tsx`), edição (`app/painel/campeonatos/[id]/editar/page.tsx`, `actions.ts`, `components/painel/EditarCampeonatoForm.tsx`), tipos (`lib/supabase/database.types.ts`) e exibição no `Cronograma` público (`app/campeonatos/[id]/page.tsx`).
  - **Artes exclusivas da Arena `Rank Football`**: `public/arenas/rank-football-destaque.webp` (`1600×520`, destaque horizontal) e `public/arenas/rank-football-card.webp` (`1000×800`, card do grid) integradas via `ArenaCard.card_banner_url` e `app/arenas/page.tsx`.
  - **Banner falso de limite do Plano Start com Pro ativo**: corrigido `components/arena/ArenaShell.tsx` passando `tierId={tierId}` para `ArenaPlanLimitBanner`.
  - **Radar Anti-Evasão & Torneios Internos**: corrigidos links quebrados `/painel/campeonatos/novo` → `/painel/novo-campeonato` em `app/arena/[handle]/torneios/page.tsx` e adicionadas rotas alias `app/arena/[handle]/radar-ante-evasao/page.tsx` e `app/arena/[handle]/torneios-internos/page.tsx`.
- **Verificações locais (pós-edição)**: `npm test` (`970` testes, `969` pass, `1` skipped, `0` fail — incluindo 3 testes em `lib/championship-optional-times.test.ts`), `npm run typecheck` (exit 0), `npm run lint` (`0` errors, `1407` warnings pré-existentes), `npm run audit:prod` (exit 0), `npm run build` (exit 0).

## Central de Evolução - Implementação de Nota de Corte de 80 para Ideias de Vídeo (12/11/2026)

- Decisão editorial de Carlos: estabelecida nota de corte formal de **80 pontos** para ideias de vídeo, excluindo pautas com nota 79 ou menos para manter o banco enxuto e orientado a alto impacto.
- **Rocha Tech (`yt_ideas`):** 9 ideias com pontuação $\le 79$ atualizadas para `status = 'discarded'` em produção, mantendo em exibição ativa as 18 ideias com pontuação entre 80 e 98.
- **Filtro canônico na aplicação (`lib/youtube/queries.ts` e `app/admin/evolucao/rocha-tech/ideias/page.tsx`):** inserida restrição `.gte("score", 80)` na consulta oficial e atualizada a legenda do board de ideias para indicar a nota de corte.
- **Canal Carlos Rocha (`lib/evolution/carlos-rocha-library.json`):** parâmetro `minActiveScore` ajustado para 80 (as 24 pautas ativas já possuem notas entre 81 e 98).

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (12/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **3.919 vídeos** monitorados na janela de 365 dias (33 vídeos novos catalogados, 2.422 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-12.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **Google lança Gemini 4 Hydrogen** com raciocínio rápido para agentes e 1 milhão de tokens de contexto (`https://blog.google`), **Anthropic atualiza Claude Code com tarefas em segundo plano via MCP** (`https://www.anthropic.com/news`), e **OpenAI documenta salto de conversão com automação de software no Codex** (`https://openai.com/pt-BR/news`).
- Sincronização em produção no Supabase (Run ID: `b251b4df-b8a7-4260-8a5c-da6a67b51310`): 54 conteúdos (3 novos e 51 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag vinculados rigorosamente à abordagem vencedora).
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 3.918 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,047M views, 90 pts), Sanji Nai-Chien (#2, 1,377M views, 89 pts) e Sanji Nai-Chien (#3, 1,678M views, 88 pts).

## Central de Evolução - Recalibração Editorial do Canal Carlos Rocha e Atualização de Likes/Views (12/11/2026)

- Coleta oficial via YouTube Data API v3 nos **17 canais concorrentes** atualizada para `2026-11-12` (**1.653 vídeos** coletados diretamente com **7 novos lançamentos** desde a última rodada, incluindo atualização completa de visualizações, **curtidas públicas (likes)** e comentários em `Carlos Rocha - YT/scripts/collect-competitors.mjs`).
- Ranking de 15 vídeos fora da curva recalculado em `lib/evolution/carlos-rocha-rank-snapshot.json` (**17 canais, 1.677 vídeos indexados**), passando a incorporar e exibir `likes` públicos ao lado de visualizações e mediana em `CarlosRochaOutlierRank.tsx` (destaque para o novo lançamento de Alfredo Soares *"Descobri o Negócio Secreto do Marcos Paulo"* com 250 mil views e 9,7 mil likes em 2 dias, e liderança de Bennett Luke a 373,0x).
- **Recalibração profunda da Biblioteca Editorial (`lib/evolution/carlos-rocha-library.json` e `CarlosRochaCenter.tsx`):**
  - Criação dos estágios explícitos `stage: "ready_now" | "post_launch"` separando **13 ideias prontas para gravar agora (pré-lançamento)** de **11 ideias da próxima fase (pós-lançamento do RankFTV / após ritmo contínuo de estudos em Dados)**.
  - Remoção definitiva de pautas com vlogs/cansaço de CLT, confissões íntimas de angústia/culpa e remoção do rótulo `(CLT)` nos cards.
  - Adição das novas pautas aprovadas por Carlos: *7 dias em 'modo foco' para colocar o Rank Futevôlei no ar* (98), *Funcionalidade/automação com IA no fim de semana* (97), *Quem se movimenta sempre encontra sorte* (96), *Quando foi a última vez que você parou em silêncio para pensar no que está construindo?* (95), *Vagas no exterior vs base no Brasil primeiro* (96), *Plano para dobrar clientes no RankFTV e buscar vaga* (`post_launch`, 93) e *Bastidores de arena parceira* (`post_launch`, 88).

## RankFTV — Campeonato Demo Realista & Arena Pro "Rank Football" Exclusiva do CEO (11/11/2026)

- **Campeonato demonstrativo (`Circuito RankFTV Open Pro 2026`, ID `c1000000-0000-4000-8000-000000000001`):** atualizado via [`scripts/seed-circuito-rankftv-demo.mjs`](scripts/seed-circuito-rankftv-demo.mjs) mantendo os 4 campeonatos reais intactos, reduzindo ingressos de plateia de `685` para `260` (`R$ 16.450,00`, total bruto `R$ 27.970,00` somando as `64` duplas), adicionando `10` despesas operacionais realistas no DRE (`championship_expenses`: arbitragem, transmissão YouTube, tendas/som/iluminação, equipamentos, água/isotônicos/gelo/frutas, uniformes, premiação/troféus, fotografia/social media, staff/segurança/limpeza e posto médico — `R$ 22.250,00`, sendo `7` pagas e `3` a vencer), além de `4` lotes (`pricing_tiers`), `3` cupons (`coupons`), `2` comunicados (`championship_notices`) e `60` partidas no chaveamento.
- **Arena Pro demonstrativa `"Rank Football"` (`@rank-football`, ID `a1000000-0000-4000-8000-000000000001`):** criadas via [`scripts/seed-rank-football-arena-demo.mjs`](scripts/seed-rank-football-arena-demo.mjs) após remover as duas arenas anteriores do CEO (`Teste` e `PRF & PF`). Opera no **Plano Pro** (`arena_subscriptions`: `plano = "pro"`, `status = "ativo"`), com `5` planos, `6` turmas, `34` alunos ativos recorrentes (`@demo.rankftv.internal`), `311` mensalidades em `12` meses (`R$ 80.409,50` pagos + `6` pendentes), `2.960` registros de presença em `12` meses, `8` diárias e `8` locações de quadra.
- **Módulo Arena Pro & Inteligência Anti-Evasão real:** adicionados [`lib/arena-subscription.ts`](lib/arena-subscription.ts) (`getArenaTierId` conectado à assinatura real em `arena_subscriptions`), [`lib/arena-radar-evasao-core.ts`](lib/arena-radar-evasao-core.ts) + [`lib/arena-radar-evasao.ts`](lib/arena-radar-evasao.ts) (`buildRadarEvasaoReport` e `getArenaRadarEvasao`), [`RadarEvasaoClient`](components/arena/RadarEvasaoClient.tsx) em `/arena/[handle]/radar-evasao` e expansão do [`FinanceiroDashboard`](components/arena/FinanceiroDashboard.tsx) + [`lib/arena-financeiro.ts`](lib/arena-financeiro.ts) para `12` meses com alternância `6m`/`12m`.
- **Trava estrita de visibilidade para o CEO:** [`lib/arena-demo.ts`](lib/arena-demo.ts) + [`lib/arena-demo-access.ts`](lib/arena-demo-access.ts) bloqueiam `"Rank Football"` em `/arenas` e em todas as subrotas e Server Actions públicas de `/arenas/[handle]/*` para visitantes anônimos e usuários comuns (`notFound()` / mensagem de indisponibilidade).
- **Validação:** `npm test` (`967` testes em `115` suítes: `966` pass, `0` falhas, `1` skipped pré-existente, incluindo [`lib/arena-pro-and-demo.test.ts`](lib/arena-pro-and-demo.test.ts)), `npm run typecheck` (`0` erros), `npm run lint` (`0` erros, `1406` warnings pré-existentes), `npm run audit:prod` (`0` falhas high+), `npm run build` (`79/79` rotas) e checagem HTTP local anônima confirmando `0` arenas em `/arenas` e página `Erro 404` em `/arenas/rank-football`.

## RankFTV — Nova Identidade Visual Oficial v3 (Forest Teal + Light Beige + Lime Green + Vivid Orange) (11/11/2026)

- **Paleta oficial e tokens ([`app/globals.css`](app/globals.css)):** migração completa na branch local `feat/paleta-forest-teal-vivid-orange` substituindo a antiga base `#0000FF` + `#202020` + `#F3F5FA` pela paleta **Forest Teal (`#0E4937`) + Light Beige (`#FBE9D1`) + Lime Green (`#72BF00`) + Vivid Orange (`#FF5D00`)**, preservando integralmente `.life-os-theme` e as ferramentas pessoais em `/admin/{evolucao,gasto-mensal,youtube,performance}`.
- **Logotipo, wordmark e feixes:** símbolo `R` em [`app/icon.png`](app/icon.png) (`512x512`, estrela vazada) e [`public/brand-icon.png`](public/brand-icon.png) (`448x424` recortado para preencher os selos circulares) atualizado para o formato original recolorido em `#FF5D00`; wordmark `Rank` + `FTV` bicolor adaptativo (claro sobre `#0E4937` com `FTV` em `#72BF00`; `#0E4937` + `#FF5D00` no claro); feixes animados da sidebar e contorno da sheet atualizados para `#72BF00 -> #FF5D00`.
- **Superfícies comerciais e contraste:** aplicada a regra estrita de contraste (`#72BF00` apenas sobre `#0E4937`, ou usando texto `#092B20` sobre fundo `#72BF00`); CTAs de [`app/campeonatos/[id]/page.tsx`](app/campeonatos/[id]/page.tsx) atualizados (`Sou atleta` com gradiente `#FFF3EB -> #FFFFFF`, borda `2px #FF5D00` e selo `INSCRIÇÃO` `#72BF00`/`#092B20`; `Vou assistir o evento` em `bg-brand-dark`; `Ver ao vivo` em branco + borda `#DC2626`); chaveamentos UI/SVG, e-mails, Arena, Painel do Organizador (mantendo cards DRE brancos) e Admin comercial migrados.
- **Validação local:** varredura limpa de código comercial (`0` ocorrências residuais de `blue-*`/`indigo-*`/`#0000ff`/`#202020`), `npm test` (`963` testes: `962` pass, `0` falhas, `1` skipped pré-existente), `npm run typecheck` (`0` erros), `npm run lint` (`0` erros), `npm run build` aprovado e auditoria visual Playwright em desktop (`1440x900`) e mobile (`440x956`) com as novas artes integradas.

## RankFTV — Perfil Deslogado, Banner 3D na Home e Landing /para-voce (11/11/2026)

- **Perfil visitante ([`app/perfil/page.tsx`](app/perfil/page.tsx) e [`PerfilVisitanteView`](components/perfil/PerfilVisitanteView.tsx)):** clicar no ícone de Perfil na navbar mobile sem sessão ativa abre `/perfil` com aviso claro de usuário deslogado, botões de login (`/login?next=/perfil`) e cadastro (`/cadastro`), atalhos públicos (`/meus-ingressos`, `/agenda`, `/campeonatos`) e blocos de entrada para organizadores e arenas.
- **Banner 3D na Home ([`app/page.tsx`](app/page.tsx) e [`PromoOrganizadoresBanner`](components/home/PromoOrganizadoresBanner.tsx)):** novas artes oficiais na paleta Forest Teal convertidas em WebP para `public/banners/para-organizadores-arenas-mobile.webp` (`1200x800`, renderizada a `408x273` em viewport mobile `440px`) e `public/banners/para-organizadores-arenas-desktop.webp` (`1600x460`, renderizada com largura `md:max-w-[840px]` para `840x243` em desktop `1440px`, mantendo altura enxuta e ampla extensão horizontal), direcionando para `/para-voce`.
- **Landing [`/para-voce`](app/para-voce/page.tsx):** submenus `Campeonato` e `Arena` (`?aba=campeonato` | `?aba=arena`) em [`ParaVoceClient`](components/landing/ParaVoceClient.tsx) alternando benefícios, regras financeiras reais (`Pix 8%`/`Cartão 10%`, `70%`/`30%`), planos Start (`R$ 0 + R$ 4,90/aluno`) e Pro (`R$ 139,00/mês`) e CTAs inteligentes.

## RankFTV — Redesenho Completo do Painel do Campeonato (Fases 1, 2 e 3) (11/11/2026)

Reestruturação completa do painel do organizador em `/painel/campeonatos/[id]/*` (Fases 1, 2 e 3) com arquitetura cockpit, largura ampla (`PageContainer width="wide"`), tema claro puro (`bg-surface` / `text-ink` / `border-border`) sem classes `dark:` e zero alterações de schema SQL:

- **Fase 1A — Central Financeira Unificada (`/financeiro`, `/despesas`, `/relatorios`):**
  - Loader único em [`lib/financial-data-loader.tsx`](lib/financial-data-loader.tsx) + núcleo puro em [`lib/financial-cockpit.ts`](lib/financial-cockpit.ts) e [`lib/financial-pdf-export.ts`](lib/financial-pdf-export.ts).
  - [`CentralFinanceiraClient`](components/painel/CentralFinanceiraClient.tsx) em 5 abas (`Visão Geral`, `Carteira & Saques`, `Despesas & Vencimentos`, `Relatórios Customizados`, `Taxas & Regras`) com gráficos Recharts ([`FinancialCharts`](components/painel/FinancialCharts.tsx)), termômetro de saúde financeira ([`FinancialHealthCard`](components/painel/FinancialHealthCard.tsx)) e exportação CSV/PDF sob demanda via `/api/campeonatos/[id]/relatorios/export` e [`RelatoriosCustomPanel`](components/painel/RelatoriosCustomPanel.tsx).
- **Fase 1B — Visão Geral Cockpit & Hub Modular (`/painel/campeonatos/[id]`):**
  - [`ChampionshipShell`](components/painel/ChampionshipShell.tsx), [`ChampionshipActions`](components/painel/ChampionshipActions.tsx) e [`championship-nav-items.ts`](components/painel/championship-nav-items.ts) com badges operacionais ao vivo e hierarquia de navegação agrupada.
  - Overview em 2 colunas com `Pulso do torneio` (ocupação por categoria) e `Radar do organizador` (check-ins, despesas a vencer, waitlist via `championship_category_waitlist`, cobranças pendentes e saldo disponível).
- **Fase 2 — Operação de Competição, Edição, Espera e Camisas:**
  - [`CompeticaoTabsHeader`](components/painel/CompeticaoTabsHeader.tsx) unificando Chaveamento (corrigido link `/inscricoes` para `/checkin`) e Operação por Quadras ([`QuadrasBoardClient`](components/painel/QuadrasBoardClient.tsx) Kanban/Lista em tempo real).
  - [`EditarCampeonatoForm`](components/painel/EditarCampeonatoForm.tsx) em 5 abas sem `alert()` nativo (banners `role="alert"`).
  - [`ListaEsperaClient`](components/painel/ListaEsperaClient.tsx) com fila FIFO, filtros, busca e ações rápidas por categoria; [`CamisasClient`](components/camisas/CamisasClient.tsx) com grade 2 colunas e resumo por tamanho.
- **Fase 3 — Comercial, Check-in, Equipe, Comunicação e Plateia:**
  - [`ComercialTabsHeader`](components/painel/ComercialTabsHeader.tsx) entre Lotes e Cupons; mesa dividida em `checkin/page.tsx`; [`EquipeClient`](components/painel/EquipeClient.tsx) em 2 colunas com presets de função; [`ComunicacaoClient`](components/painel/ComunicacaoClient.tsx) em modo estúdio `wide` com templates; [`PlateiaTabsHeader`](components/plateia/PlateiaTabsHeader.tsx) nas rotas `/plateia`, `/plateia/lista` e `/plateia/financeiro`.

## Central de Evolução - Adição do Concorrente Marcos Paulo e Atualização Completa do Canal Carlos Rocha (11/11/2026)

- Canal Marcos Paulo (`@marcospauloo`, 195 mil inscritos) adicionado oficialmente à base de concorrentes do canal Carlos Rocha via YouTube Data API v3.
- Base total consolidada em **17 canais concorrentes**, **1.646 vídeos coletados diretamente** e **1.668 vídeos indexados** com 1.646 thumbnails JPEG válidas na janela anual (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-11.json`).
- Recálculo das medianas por canal e geração do ranking de outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (17 canais, 1.668 vídeos, 15 maiores outliers liderados por Bennett Luke a 366,6x, Bruno Nardon a 218,0x, Kamily Rebelatto a 181,6x e Alfredo Soares a 181,1x).
- Biblioteca Editorial preservada e calibrada de forma cumulativa com 20 pautas ativas (score >= 50).

## V1 Comercial do RankFTV — Auditoria Geral e Estado de Release (05/11/2026)

- Progresso consolidado da V1: **99% concluído** (142 de 144 marcos P0 concluídos).
- Estado da branch padrão (`master` em `03d69bb`):
  - PR #71 (commit `bb7d6d7`): Carteira do organizador, saques com reserva atômica via RPC (`reserve_organizer_withdrawal_receivables`), filtros de pagamentos com multi-seleção simultânea de métodos (Pix, Crédito, Débito) e bypass de cooldown em Sandbox.
  - PR #88 e #116 (commits `26fe04d` e `68d28d9`): Bump de dependências sem vulnerabilidade (`@supabase/supabase-js` 2.118.0, `@playwright/test` 1.64.1, `lucide-react` 1.66.0, `openai` 7.47.0, `dompurify` 3.4.17 e `zod` 4.6.7).
  - PR #117 (commit `e898938`): Regularização jurídica nas rotas `/termos` e `/privacidade`, identificação de pessoa física Carlos Gregório Rocha Batista, canais de suporte oficiais e SLA (geral até 24h, eventos até 1h), política de reembolso CDC Art. 49 (7 dias integral) e fluxo LGPD Art. 19.
  - PR #118 (commit `11727d9`): Matriz de avisos de campeonato N01–N15 homologada com suíte automatizada (`lib/championship-notices-matrix.test.ts`) e documentada em `docs/MATRIZ-HOMOLOGACAO-NOTIFICACOES-V1.md`.
  - PR #119 / #120 / #122 (commits `bb45952`, `a6b3a95`, `03d69bb`): Parcelamento no checkout hospedado do Asaas em até 21x/12x (`chargeType: "INSTALLMENT"`), repasse integral D+32, piso mínimo de R$ 5,00 por parcela e conciliação atômica de `paymentLink` no webhook para ingressos e operações financeiras. Homologado no Sandbox com fatura 20373087 e comprovante emitido.
  - E-mails comerciais no domínio: Cloudflare Email Routing ativo para `suporte@rankftv.com` e `contato@rankftv.com` redirecionando para `carlosrocha0923@gmail.com`.
  - Estorno de cartão no Sandbox: Estorno total do parcelamento homologado com status `DONE` na adquirente, com webhook processando status `estornado` no ingresso e revertendo recebíveis do organizador.
- Bateria técnica oficial de validação em 05/11/2026:
  - 904 testes unitários (903 aprovados, 1 ignorado, 0 falhas).
  - Typecheck com zero erros (`tsc --noEmit`).
  - ESLint com zero erros e 1.338 avisos de qualidade catalogados sob P2.
  - `npm audit --omit=dev` com zero vulnerabilidades.
  - Smoke de produção (`scripts/production-readonly-smoke.mjs`): 12 requisições em `https://www.rankftv.com` aprovadas com média de 441 ms.
- Pendências ativas antes da abertura oficial de pagamentos (arquivo canônico: `PENDENCIAS-V1.md`):
  1. Teste de pagamento Pix real simbólico (R$ 5,00) em produção com estorno supervisionado imediato (a ser executado por Carlos posteriormente).
  2. Definição da data de abertura oficial dos pagamentos reais da V1 por Carlos.

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (11/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **3.903 vídeos** monitorados na janela de 365 dias (19 vídeos novos catalogados, 2.205 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-11.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **Claude Sheets e Claude Whiteboards em beta** pela Anthropic com dados estruturados e ideação visual nativos no chat (`https://www.anthropic.com/news`), **OpenAI Businesses in ChatGPT** com perfis comerciais verificados para atendimento e transações diretas (`https://openai.com/pt-BR/news`), e **Google Gemini no Workspace** trazendo AI Overview para síntese de e-mails no Gmail e ações no Chat (`https://blog.google`).
- Sincronização em produção no Supabase (Run ID: `485b3ec9-129c-4d74-9490-6f259e7cbfa0`): 51 conteúdos (3 novos e 48 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag vinculados rigorosamente à abordagem vencedora).
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 3.903 vídeos, 24 canais e Top 15 oportunidades lideradas por Sanji Nai-Chien (#1, 1,308M views, 90 pts), Money Talk With Leon (#2, 1,040M views, 90 pts) e Iman Gadzhi (#3, 1,892M views, 88 pts).

## Central de Evolução - Expansão Ativa da Biblioteca com Novas Pautas dos Concorrentes (10/11/2026)

- Incorporação de 4 novas pautas de alto impacto formuladas a partir dos maiores picos de tração dos 16 concorrentes coletados hoje (Bennett Luke a 360,5x, Kamily Rebelatto a 192x/73x/69x, Vinicius Figueiredo a 88x, Daniel Lima a 14,5x e recortes regionais de João Curry):
  1. *A angústia de estudar todos os dias sem nenhuma garantia de que vai dar certo* (Score: 95 | Dados & Carreira)
  2. *Por que escolhi resolver um problema 'chato' no interior em vez de tentar inventar o próximo unicórnio* (Score: 94 | Negócios & Software)
  3. *Trabalhar CLT e construir um negócio à noite: o cansaço real que ninguém posta* (Score: 93 | Criação & Autenticidade)
  4. *Por que decidi que não preciso me mudar para São Paulo para fazer a vida acontecer* (Score: 92 | Estilo de Vida & Geografia)
- Biblioteca de Ideias (`lib/evolution/carlos-rocha-library.json`) expandida cumulativamente para **20 pautas ativas** estruturadas nos 4 pilares reais, todas com score >= 50.
- Hub de Oportunidades (`CarlosRochaCenter.tsx`) atualizado com as novas pautas prontas para gravação.

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (10/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **3.892 vídeos** monitorados na janela de 365 dias (14 vídeos novos catalogados, 2.194 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-10.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **Claude Fable 5.2 e Mythos 5.2** lançados pela Anthropic com foco em código/raciocínio avançado 30% mais rápido e 20% mais barato (`https://www.anthropic.com/news`), **OpenAI Control Room** para monitoramento, supervisão e pausa de agentes autônomos em tempo real (`https://openai.com/pt-BR/news`), e **Google TPU 8tx / TPU 8i Max** de 8ª geração para inferência confidencial e contexto massivo (`https://blog.google`).
- Sincronização em produção no Supabase (Run ID: `d532dd8d-3a1a-4ef9-89f6-a3c02a485d25`): 48 conteúdos (3 novos e 45 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag vinculados rigorosamente à abordagem vencedora).
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 3.892 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,033M views, 90 pts) e Sanji Nai-Chien (#2, 1,260M views, 88 pts).

## Central de Evolução - Atualização Completa do Canal Carlos Rocha (10/11/2026)

- Coleta oficial via YouTube Data API v3 nos **16 canais concorrentes** concluída: **1.636 vídeos** e 1.636 thumbnails válidas registradas na janela de 365 dias (resumo salvo em `Carlos Rocha - YT/Concorrentes/ultima-coleta-2026-11-10.json`).
- Recálculo das medianas por canal e geração do ranking de outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (1.657 vídeos indexados, 16 canais monitorados, 15 maiores outliers com teto de 3 por canal, liderados por Bennett Luke a 360,5x e Bruno Nardon a 218,1x).
- Biblioteca de Ideias atualizada cumulativamente (`lib/evolution/carlos-rocha-library.json`), com 16 pautas ranqueadas e validadas editorialmente pelo critério "Uma vida em construção, com algo real para mostrar" (todos os scores >= 50).

## Central de Evolução - Adição do Concorrente João Curry ao Canal Carlos Rocha (09/11/2026)

- Adição do canal João Curry (`@curryjoao`, 1,05M inscritos, 41 vídeos na janela) à base oficial do canal Carlos Rocha, elevando o monitoramento para 16 canais e 1.657 vídeos indexados.
- Snapshot estatístico (`lib/evolution/carlos-rocha-rank-snapshot.json`) e interface `CarlosRochaCenter.tsx` atualizados para refletir a nova base de 16 canais de forma dinâmica.
- Biblioteca de Ideias (`lib/evolution/carlos-rocha-library.json`) atualizada de forma cumulativa, mantendo as 16 ideias aprovadas (score >= 50).

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (09/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **3.881 vídeos** monitorados na janela de 365 dias (33 vídeos novos catalogados, 2.400 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-09.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **Google Gemini 4 Carbon** e cronograma de descontinuação do Gemini 2.5 (01/12/2026) na Gemini API (`https://blog.google`), **Avaliação da METR** comprovando que Claude acelera em mais de 2x a engenharia interna de software da Anthropic (`https://www.anthropic.com/news`), e **Acordo unificado de opt-out via robots.txt** entre OpenAI, Anthropic, Google e Microsoft (`https://openai.com/pt-BR/news`).
- Sincronização em produção no Supabase (Run ID: `23da486f-0599-4787-bf2f-9d84276402ce`): 45 conteúdos (3 novos e 42 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial (título, nota e tag vinculados rigorosamente à abordagem vencedora).
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 3.881 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,028 mi views) e Iman Gadzhi (#2, 1,876 mi views; #3, 1,276 mi views; #5, 1,670 mi views).

## Central de Evolução - Atualização Diária do Canal Carlos Rocha (09/11/2026)

- Atualização completa dos 15 canais concorrentes via YouTube Data API v3 (1.615 vídeos monitorados e 1.615 thumbnails válidas na janela de 365 dias).
- Recálculo das medianas e atualização do ranking estatístico de 15 outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (teto de 3 vídeos por canal).
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), com 16 pautas ranqueadas e sem remoções (score >= 50).

## Central de Evolução - Atualização Completa do Rocha Tech e Concorrentes (07/11/2026)

- Coleta oficial via YouTube Data API v3 nos **24 canais concorrentes** concluída: **3.855 vídeos** monitorados na janela de 365 dias (15 vídeos novos catalogados, 2.240 visualizações atualizadas, zero falhas e zero fallbacks manuais).
- Resumo oficial de coleta salvo em `Rocha Tech - YT/Concorrentes/ultima-coleta-2026-11-07.json`.
- Radar de notícias ampliado com 3 novidades verificadas de fontes primárias: **ChatGPT Images 2.6** (motion, GIFs e memória de estilo), **Google Gemini Skills** (migração de Gems para comandos barra `/` e rotinas de segundo plano) e **Claude + Plaid** (análise e auditoria financeira para pequenas empresas).
- Sincronização em produção no Supabase (Run ID: `58737d51-72ad-4f32-9c6b-25b73986786f`): 42 conteúdos (3 novos e 39 atualizados), 20 tendências e 27 ideias reavaliadas pela Fórmula de 5 Pilares com 108 abordagens e regra de ouro editorial.
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 3.855 vídeos, 24 canais e Top 15 oportunidades lideradas por Money Talk With Leon (#1, 1,01 mi views) e Iman Gadzhi (#2, 1,86 mi views).

## Central de Evolução - Atualização Diária do Canal Carlos Rocha (07/11/2026)

- Atualização completa dos 15 canais concorrentes via YouTube Data API v3 (1.604 vídeos monitorados e 1.604 thumbnails válidas na janela de 365 dias).
- Recálculo das medianas e atualização do ranking estatístico de 15 outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (teto de 3 vídeos por canal).
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), com 16 pautas ranqueadas e sem remoções (score >= 50).

## Central de Evolução - Atualização Diária do Canal Carlos Rocha (06/11/2026)

- Atualização completa dos 15 canais concorrentes via YouTube Data API v3 (1.600 vídeos monitorados e 1.600 thumbnails válidas na janela de 365 dias).
- Recálculo das medianas e atualização do ranking estatístico de 15 outliers em `lib/evolution/carlos-rocha-rank-snapshot.json` (teto de 3 vídeos por canal).
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), com 16 pautas ranqueadas e sem remoções (score >= 50).

## Central de Evolução - Calibração de Ideias em 5 Pilares e Filtro "Vira Vídeo?" em Notícias (06/11/2026)

- **Biblioteca de Ideias (`/admin/evolucao/rocha-tech/ideias`)**: eliminada a inflação de notas (6 ideias empatadas em 100) com a nova **Fórmula de 5 Pilares** (teto real de 98 pontos): `30 pts` Prova nos Concorrentes · `25 pts` Transformação/Negócios/Sistemas · `20 pts` Execução na Stack até R$ 200 · `15 pts` Timing e Durabilidade · `10 pts` Ponte Gringa → Brasil.
- **Validador de Ferramentas (`lib/youtube/recording-requirements.ts`)**: atualizado para reconhecer a stack real de Carlos (**Google IA Pro** com Gemini/Flow/NotebookLM/Antigravity, **ChatGPT** e **Claude** com teto de **R$ 200/mês**) e sinalizar ferramentas de créditos pesados acima do teto.
- **Radar de Notícias (`lib/youtube/domain.ts` e `lib/youtube/queries.ts`)**: implementada a função `computeLiveNewsOpportunityScore` com teto de `64` pontos para comunicados corporativos/industriais sem vídeo prático (ex.: simulação de chips, políticas internas) e decaimento automático por idade.
- **Sincronização em Produção no Supabase (Run ID: `328b3e52-9fee-4e07-8e1f-0e6f71a8d8a2`)**: 27 ideias ranqueadas (3 novas pautas de alta tração baseadas nos líderes dos 24 canais + 24 ideias recalibradas sem empates em 100), 108 abordagens e 39 notícias recalibradas.

## Central de Evolução - Ranking de Oportunidades em 5 Camadas e Stack até R$ 200 (06/11/2026)

- O Ranking de Oportunidades de Inteligência Editorial (`/admin/evolucao/rocha-tech`) foi evoluído para um motor em **5 camadas** (0 a 100 pontos):
  - **Explosão no Canal (`0–32 pts`)**: múltiplo sobre a mediana de vídeos longos (> 180s), com bônus de maturação para vídeos jovens e bônus de escala para canais gigantes (>= 200k mediana).
  - **Escala de Audiência (`0–26 pts`)**: curva logarítmica de views totais para valorizar mega-hits (1M–2,6M views).
  - **Tração Viva Hoje (`0–22 pts`)**: combinação de views/dia recentes entre observações (`previousObservations`, peso 60%) e views/dia desde a publicação (peso 40%).
  - **Engajamento Relativo (`0–10 pts`)**: razão de comentários/views (65%) e likes/views (35%) contra a mediana do próprio canal.
  - **Replicabilidade na Stack & Validade (`0–10 pts`)**: prioriza vídeos replicáveis na stack de Carlos (**Google IA Pro** com Gemini/Flow/NotebookLM, **ChatGPT**, **Claude** e ferramentas até **R$ 200/mês**), aplicando desconto para ferramentas caras de créditos (> R$ 200/mês como Higgsfield/Runway pagos) e decaimento para notícias puras antigas (> 25 dias).
- Filtro temático atualizado para incluir **Dinheiro, Negócios e Vendas** além de IA, Tecnologia, Automação, Sistemas e Carreira, excluindo Shorts, Lives, Podcasts/Entrevistas e vlogs pessoais sem método transferível.

## Central de Evolução - Atualização do Rocha Tech e Base de 24 Concorrentes (06/11/2026)

- A base de concorrentes do Rocha Tech foi ampliada para 24 canais com a adição de **Felipe Borges - Fala IA!** e **Bianca Vilaplana**.
- Coleta completa executada via YouTube Data API v3 com chave exclusiva: 3.853 vídeos analisados na janela móvel de 365 dias (33 novos vídeos catalogados, 2.199 visualizações atualizadas, zero falhas).
- Implementado fallback ordenado por resolução no download de thumbnails em `lib/youtube/competitors/storage.ts` (100% de integridade local).
- Sincronização em produção no Supabase (Run ID: `7ebdcb9c-3217-4734-94a8-6be1285ded41`): 39 conteúdos verificados em 17 fontes ativas, 20 tendências e 24 ideias reavaliadas com 96 abordagens e regra de ouro editorial.
- Snapshot seguro (`lib/evolution/intelligence-snapshot.json`) atualizado com 15 oportunidades rankeadas pela ponderação editorial (65/25/10).
- Publicação da PR RankFTV `#138` (commit `f66a6f1`), com 893 testes unitários passando, typecheck sem erros e deploy em produção na Vercel ativo com HTTP 200 em `/api/health`.

## Central de Evolução - Adição de Daniel Lima e Atualização de Concorrentes (05/11/2026)

- O canal `@daniellimae` (Daniel Lima) foi integrado à lista oficial de concorrentes monitorados (agora 15 canais no total, 1.595 vídeos coletados e 1.595 thumbnails válidas na janela de 365 dias).
- Recalculado o ranking de outliers do canal Carlos Rocha (`lib/evolution/carlos-rocha-rank-snapshot.json`), preservando o teto de 3 vídeos por canal.
- Biblioteca de Ideias atualizada com versionamento cumulativo contínuo (`lib/evolution/carlos-rocha-library.json`), incorporando validações práticas de SaaS e construção de produto próprio com 16 pautas ranqueadas.

## Central de Evolucao - Calibracao da Biblioteca do Canal Carlos Rocha (04/11/2026)

- A Biblioteca de Ideias foi calibrada com as preferencias reais de Carlos: foco no dialogo direto, eliminacao de encenacao/telas forcadas, remocao total de corrida e foco em 4 categorias acionaveis.
- As pautas de dados abordam a mudanca de regua do mercado de junior vs comparacao com o passado; financas aborda metricas reais de 30 dias de YouTube e receita do RankFTV; vlogs com historia (Arraial d'Ajuda e Itacare vivenciado no local); e futevolei apenas em dia de competicao.

## Central de Evolucao - Hub de Ideias da Biblioteca do Canal Carlos Rocha (04/11/2026)

- A pagina /admin/evolucao/carlos-rocha/biblioteca foi estruturada como hub de recomendacao de videos acionaveis organizado por 4 categorias: Tecnologia & Dados; Viagens & Vlogs com Historia; Rotina, Estilo de Vida & Corrida; e Carreira, Negocios & Decisoes.
- Implementada a Regra de Ouro: Versionamento Cumulativo (preservacao do historico, evolucao de pontuacao de 0 a 100 e remocao exclusiva para notas abaixo de 50).
- Cada uma das 20 recomendacoes inclui cenario logistico na Bahia (Eunapolis, Arraial d'Ajuda, Ecoparque, Porto Seguro, Itacare), premissa, tensao central, visual em tela e sinal do concorrente.

## Central de Evolucao - Atualizacao de Concorrentes e Oportunidades do Canal Carlos Rocha (04/11/2026)

- Nova coleta oficial de dados dos 14 canais concorrentes via YouTube Data API v3 (1.518 videos publicos e 1.518 thumbnails validas).
- Snapshot seguro (lib/evolution/carlos-rocha-rank-snapshot.json) atualizado com os 15 maiores outliers estatisticos ordenados pelo multiplicador da mediana de cada canal (teto de 3 videos por canal).
- Publicacao das 3 primeiras oportunidades de pauta na rota privada /admin/evolucao/carlos-rocha/oportunidades.

## Central de Evolução — Canal Carlos Rocha (04/11/2026)

- Foi criada, em branch isolada, a área privada `/admin/evolucao/carlos-rocha`,
  sem alteração de rotas, dados ou subpáginas do Rocha Tech.
- A área tem Visão, Concorrentes, Biblioteca de ideias e Oportunidades. As
  oportunidades continuam sendo aprovadas pelo Carlos no chat; sem formulário,
  migration ou armazenamento de dados pessoais nesta primeira versão.
- A base editorial local do canal pessoal foi atualizada por API oficial do
  YouTube: 14 canais, 1.515 vídeos públicos na janela de 03/11/2025 a
  04/11/2026 e 1.514 thumbnails válidas. Os arquivos e a chave de API não
  pertencem ao repositório ou ao deploy.
- A publicação depende de CI/Preview e da promoção da branch; esta nota não é
  evidência de deploy em Production.

## Central de Evolução — Biblioteca e ranking do Canal Carlos Rocha (04/11/2026)

- A Biblioteca privada passou a refletir o norte aprovado: vivência e opinião
  baseada em experiência, com objetivo concreto, tensão real, evidência visual
  e conclusão honesta. Tutoriais técnicos, rotina idealizada e desafios
  inventados não são a pauta-base.
- A área de Concorrentes ganhou ranking próprio de 15 vídeos fora da curva,
  calculado por visualizações divididas pela mediana pública de cada canal,
  com no máximo três referências por canal. A regra não reutiliza o score de
  IA do Rocha Tech.
- A atualização oficial prévia revisou os 14 concorrentes do Carlos Rocha:
  1.516 vídeos públicos na janela anual e 1.514 thumbnails válidas. O snapshot
  de produção contém somente metadados públicos do ranking; não contém chave,
  arquivos locais ou dados privados.
- Estado: alteração local validada; publicação depende de CI, PR e deploy.

## Rota ativa orientada pelas vagas (03/11/2026)

- A grade Udemy autenticada de 2.645 itens continua canônica e integral.
- O roadmap exibido foi curado para um perfil júnior forte: 1.885 itens ativos,
  88 dias úteis, 356,8 horas e período de 03/11/2026 a 09/03/2027.
- A curadoria usa as vagas reais de Carlos e suas evidências de prática. Os
  fundamentos básicos de Python comprovados foram removidos da agenda; NumPy,
  Pandas, CSV, erros, Git, SQL, BI e demais tópicos sem evidência permanecem.
- Os seis projetos aprovados geram seis marcos de título e publicações no
  LinkedIn. A interface também possui 29 alertas de competências.
- A PR `#107` foi mesclada e a Vercel publicou o commit
  `bd9af6dfb469bfcfcfeed8209e923d80ab7ebb5c`. O snapshot `roadmap` do
  Supabase foi atualizado isoladamente e verificado com 88 dias úteis, de
  03/11/2026 a 09/03/2027. O progresso existente foi preservado.

## Central de Evolução — grade completa da Udemy (03/11/2026)

- As 21 grades cadastradas no roadmap foram reconciliadas com a API oficial de
  currículo da Udemy: 318 seções, 2.500 aulas e 145 atividades adicionais.
- O roadmap passa a registrar números, nomes e durações exatas, sem os quatro
  cursos resumidos por módulos estimados. O plano resultante tem 112 dias úteis
  e 471,6 horas, entre 03/11/2026 e 12/04/2027.
- Os IDs das aulas agora derivam dos IDs oficiais da Udemy. A prévia contra
  Production encontrou 21 registros legados conversíveis em 26 conclusões
  canônicas; um registro de Excel removido do plano permanece preservado como
  histórico e não será apagado.
- Validação local observada: 2.645 itens conferidos sem ausências, extras ou
  duplicidades; lint e typecheck aprovados; 872 testes aprovados e 1 ignorado;
  build webpack concluído com 78 páginas; auditoria de produção sem
  vulnerabilidades. O Turbopack local apresentou uma falha interna ao criar o
  processo de PostCSS, sem erro de CSS ou TypeScript.
- Production foi atualizada diretamente pelo importador verificado: 112 dias,
  2.645 itens e 26 conclusões oficiais. Os 21 IDs legados convertidos não
  permaneceram; o único registro fora do plano é a conclusão histórica de
  Excel, mantida sem exclusão.

## DataScience — novo roadmap completo em prévia local (29/10/2026)

- A branch local `feat/datascience-roadmap-v2` substitui o plano anterior de
  60 dias por uma trilha de Ciência de Dados + IA dividida em três prioridades:
  fundamentos indispensáveis, competências próximas do nível pleno e
  especialização em IA.
- O calendário recalculado pela grade real possui 84 dias úteis e cerca de
  350,7 horas planejadas, de 03/11/2026 a 03/03/2027, sem sábados, domingos ou
  feriados oficiais cadastrados. Cada tarefa agora usa literalmente o nome da
  aula; quando o recorte é uma seção completa, exibe `Módulo inteiro` e o nome
  oficial. Apenas durações não publicadas aparecem como estimativas.
- A Prioridade 1 inclui também 23 aulas selecionadas de `Análise e Levantamento
  de Requisitos de Software`, distribuídas nos dias 14 e 15, cobrindo
  introdução, elicitação, documentação, comunicação e estudos de caso.
- O roadmap possui 29 marcos de competências para o LinkedIn. Cada aviso só
  aparece após o conjunto de aulas que sustenta a habilidade, tanto no próprio
  dia quanto em um painel consolidado com confirmação e cópia do nome.
- Foram selecionados e preparados seis projetos progressivos: diagnóstico de
  atendimento, painel de estoque, risco de crédito, previsão de atendimento,
  API de churn e inteligência de avaliações. As páginas locais referenciam 29
  arquivos sintéticos validados, com 22.148 linhas CSV no total.
- O registro de foco deixou de aparecer nessa nova página. Progresso e marcos
  de carreira usam armazenamento local somente na prévia de desenvolvimento;
  o acesso local é liberado exclusivamente quando
  `EVOLUTION_LOCAL_PREVIEW=true`, sem alterar a autenticação de Production.
- Estado: implementação e validação local concluídas; nenhuma publicação,
  migration ou escrita em Production foi realizada.

Última verificação: **20/10/2026 14:51, America/Sao_Paulo**.

Em 20/10/2026, foi iniciada a memória própria de marca e comunicação em
`docs/IA/MARCA-E-COMUNICACAO.md`, ainda com entrevista em andamento. Tarefas de
vídeo, carrossel e anúncio passaram a ser roteadas por essa memória e por
`videos/AGENTS.md`. O clone temporário do MazyOS e seu relatório de avaliação
foram removidos; nenhuma skill ou texto do projeto externo foi incorporado.
Os primeiros blocos da entrevista definiram o organizador como cliente
comercial prioritário, aquisição inicialmente B2B, receita por comissão e uma
voz amigável, profissional, próxima e persuasiva. O recorte inicial são
organizadores de campeonatos pequenos e médios, em todo o Brasil, que usam
processos manuais ou podem trocar de plataforma. A quantidade de duplas não é
um filtro definido. As dores iniciais cobrem inscrições desorganizadas,
controle de duplas, chaveamento e resultados, taxas altas, experiência visual
ruim e lentidão ou travamentos. Critérios de escolha, provas, linguagem visual
final e copies ainda estão em definição. A objeção principal
esperada é a falta de histórico de uma plataforma nova e o receio de falha
antes ou durante o evento. Foi definida uma orientação autoguiada e visual a
ser produzida para o Evento Padrão, enquanto o Evento de Elite terá uma call
personalizada e agendada com Carlos, sem duração pública fixa. Haverá suporte
normal pelo WhatsApp durante o período de inscrições, sem promessa de plantão,
disponibilidade 24 horas ou resposta imediata. Agendamento e prazo de resposta
ainda não possuem compromisso comercial definido. Carlos aprovou como promessa
central: “Organize seu campeonato inteiro em um só lugar, com suporte de
verdade e uma experiência profissional.” Organização centralizada lidera a
mensagem; suporte próximo e taxa competitiva entram como diferenciais. As
percepções prioritárias aprovadas são confiança, organização e simplicidade,
proximidade, modernidade e profissionalismo. A marca não deve parecer amadora,
improvisada, fria, distante, complicada, burocrática, instável, insegura ou
agressiva na venda. Carlos aprovou linguagem simples e direta, conversa com
“você”, humor leve, poucos emojis e persuasão baseada em benefício e prova. A
auditoria visual confirmou o símbolo “R” com estrela, azul elétrico, alto
contraste, Inter e peças com fotografia esportiva e telas; a proposta de
evolução sport-tech ainda aguarda aprovação. A prévia visual v1 em
`docs/brand/previews/` foi rejeitada por transformar a home da plataforma em
uma página de aquisição. Ficou aprovado preservar conteúdo, opções e
arquitetura atuais, sem merchandising interno. Carlos aprovou e foi
implementada localmente a modernização visual v2, limitada a grafite profundo,
azul de ação, contraste, superfícies, bordas, raios, sombras, tipografia,
ícones e estados de interação, sem trocar o conteúdo nem a arquitetura da
home. O grid desktop foi corrigido para manter destaques e campeonatos na
coluna esquerda, ao lado do acesso rápido.

Para revisão visual da home, existem dois campeonatos fictícios carregados
somente quando `NODE_ENV=development`: “Circuito Praia Azul — Etapa Rio” e
“Copa Sunset de Futevôlei”. Ambos aparecem na listagem, e apenas o Circuito
Praia Azul entra nos três destaques. As imagens originais foram geradas para
essa demonstração e versionadas como WebP em `public/banners/`. Esses dados
não existem no Supabase, não entram em Production e não constituem prova de
evento, cliente ou operação real.

Em 20/10/2026, o pacote `motion@14.4.0` foi instalado como dependência do
checkout principal e a pasta `videos/` foi criada para cenas e exports de
animações. O Motion é uma biblioteca de animação para React/JavaScript/Vue;
ela não é um renderizador de arquivos de vídeo.

Em 20/10/2026, foi criada a primeira peça Motion de divulgação para
organizadores, em formato vertical 9:16. O projeto em
`videos/rankftv-organizadores-vertical/` inclui briefing, roteiro, locução e
efeitos sonoros gerados localmente, cena React com `motion/react` e pipeline de
captura e codificação. O MP4 de 32 segundos está em
`videos/exports/rankftv-organizadores-v1.mp4`; é uma prévia local aguardando
aprovação e não foi publicada, enviada ou impulsionada.

Este é um atalho, não uma prova permanente. `PENDENCIAS-V1.md` define as
pendências do lançamento e qualquer estado remoto mutável deve ser reconsultado.

## Central de Evolução — atualização manual, sem agente local (21/10/2026)

- Decisão atual de Carlos: retirar o botão “Atualizar tudo com IA” e fazer as
  atualizações diretamente pelo chat. A tarefa do Windows `RankFTV Central
  Agent` foi parada e desativada; históricos e tabelas foram preservados.
- A home deixou de consultar e exibir fila, erro ou heartbeat do agente. Não há
  pesquisa automática, cron nem API paga: o Codex pesquisa, valida e importa
  somente quando Carlos pedir e autorizar no chat.
- A atualização manual `93a11bf9-f76f-4a12-9a06-06c3b7b268da` passou no
  preflight e importou 4 itens, 4 tendências e a reavaliação das 8 ideias
  ativas em Production. O roadmap (81 dias) e RankFTV (36 pendências, 88%)
  foram sincronizados e importados na Central.
- O acompanhamento de estudo começa em 22/10/2026, primeiro dia do roadmap.
  O lançamento de 21/10/2026 foi removido; dias anteriores ao marco não geram
  dívida nem cobrança.

## Histórico — reparo do agente local (21/10/2026)

- As duas primeiras solicitações de “Atualizar tudo com IA” falharam antes da
  pesquisa, sem alterar métricas, conteúdo ou snapshots. A investigação
  confirmou duas incompatibilidades com o Codex instalado localmente: opções
  de CLI removidas e o wrapper do PowerShell, que reinterpretava argumentos do
  Codex quando iniciado pelo agente.
- A PR #57 retirou a primeira opção incompatível. O reparo seguinte chama
  diretamente o entrypoint JavaScript do Codex pelo Node, remove a flag de
  busca obsoleta (a busca web já vem habilitada pelo Codex) e mantém o sandbox
  em somente leitura durante a análise. A execução única do agente e o smoke
  do CLI foram aprovados localmente, sem pesquisa ou escrita de dados.
- O registro falho permanece apenas como histórico. Uma nova solicitação pela
  interface cria uma execução independente; ela continua exigindo aprovação de
  Carlos antes de aplicar qualquer alteração.

## Central de Evolução — compatibilidade do schema editorial (21/10/2026)

- A execução seguinte chegou à leitura das métricas, mas encontrou dois nomes
  de colunas que não existem em Production (`locked_title` e `user_notes`). A
  consulta foi corrigida para o contrato real de `yt_ideas`:
  `title_locked_by_user` e `notes`.
- A consulta somente leitura foi confirmada diretamente contra Production, os
  quatro testes específicos do agente passaram e `evolution:agent:once`
  confirmou o boot sem fila. Nenhuma pesquisa, importação ou escrita de dados
  ocorreu nesta validação.
- A próxima etapa é publicar essa correção, reiniciar a tarefa local e criar
  uma nova solicitação no painel. A prévia ainda exigirá aprovação de Carlos
  antes de qualquer aplicação.

## Central de Evolução — prévia completa em sandbox somente leitura (21/10/2026)

- A primeira análise que chegou ao Codex retornou a revisão pessoal, mas deixou
  `youtube` nulo. A resposta registrou que não executou a pesquisa porque o
  prompt pedia um comando de fontes dentro do sandbox somente leitura.
- O agente passou a consultar as fontes ativas diretamente, junto com as
  métricas, e as entrega no prompt como `activeSources`. O Codex recebe
  autorização explícita para leituras e pesquisa web, mas continua proibido de
  escrever; o comando potencialmente mutável deixou de ser exigido nessa fase.
- As consultas somente leitura para ideias e fontes, e os cinco testes do
  agente, passaram. A alteração aguarda CI e publicação antes de uma nova
  análise; o fluxo de aprovação antes de importar continua inalterado.

## Central de Evolução — schema de saída e runner Windows (21/10/2026)

- A análise seguinte pesquisou e retornou uma prévia completa, mas usou nomes
  antigos no payload do importador. A pré-validação interrompeu o fluxo antes
  de importar qualquer item. A investigação também confirmou que `npm.cmd`
  não pode ser iniciado diretamente pelo `spawn` seguro do Node no Windows.
- O agente passa a fornecer ao Codex um JSON Schema estrito que espelha o
  contrato do importador e executa TypeScript pelo entrypoint local do TSX,
  sem invocar wrappers `.cmd`. A sincronização JavaScript também chama o Node
  diretamente.
- Sintaxe, parse do schema, seis testes específicos e verificação de diff
  passaram localmente. O candidato aguarda CI e publicação; uma nova análise
  continuará apenas em prévia até a aprovação de Carlos.

## Central de Evolução — título de notícias em português (21/10/2026)

- A pré-validação de uma pesquisa completa funcionou e bloqueou apenas um
  título exibido em inglês, antes de qualquer importação. Isso confirmou que
  o contrato estrito e o runner direto estão operando como esperado.
- O schema de saída e o prompt agora exigem que todos os títulos de notícias
  incluam construção em português, mesma regra já usada pelo importador. Sete
  testes específicos passaram localmente; a correção aguarda CI e publicação.

## Central de Evolução — campos opcionais no schema estruturado (21/10/2026)

- A execução posterior falhou antes de produzir a resposta porque o modo de
  saída estruturada do Codex exige que toda propriedade declarada seja
  obrigatória. O schema tinha três campos que o importador aceita omitir.
- Esses campos agora são obrigatórios no schema e aceitam `null` quando não se
  aplicam: perfil editorial, entidade da notícia e referências de YouTube. O
  agente remove somente esses `null`s antes da pré-validação, preservando o
  contrato original do importador.
- A mensagem sanitizada do agente passou a guardar o começo e o fim de falhas
  longas, sem registrar URLs ou valores sensíveis. Sintaxe, parse do schema,
  nove testes específicos e verificação de diff passaram localmente. A próxima
  execução continuará sendo apenas uma prévia até a aprovação de Carlos.

## Central de Evolução — compatibilidade de URLs no schema (21/10/2026)

- A nova execução confirmou que o Codex aceita o schema estrito, mas rejeita o
  formato `uri` antes de começar a pesquisa. Isso ocorreu no serviço de saída
  estruturada, não no importador e sem qualquer escrita em Production.
- O schema agora usa um padrão compatível para URLs `http`/`https`; a
  pré-validação do importador continua responsável pela validação completa de
  cada URL antes da prévia. Dez testes específicos, parse do JSON e verificação
  do diff passaram localmente. A correção será publicada antes da nova análise.

## Central de Evolução — pré-validação local sem limite de saída (21/10/2026)

- O teste direto confirmou que o Codex aceita o schema corrigido, porém uma
  resposta completa do radar excede o limite de saída estruturada antes de
  finalizar. Esse limite impede a pesquisa, mas não é uma validação de
  segurança do sistema.
- A restrição remota foi removida. O agente continua exigindo JSON, normaliza
  apenas os campos anuláveis e executa a pré-validação local do importador antes
  de liberar a prévia. Assim, o mesmo contrato editorial, de fontes e de URLs
  é verificado sem truncar a resposta; a aplicação ainda depende da aprovação
  explícita de Carlos.
- Sintaxe, sete testes específicos e `git diff --check` passaram localmente.
  A alteração aguarda CI, merge e uma nova análise assistida.

## Central de Evolução — completude do payload editorial (21/10/2026)

- A primeira análise sem schema remoto concluiu a pesquisa e foi bloqueada pela
  pré-validação local, antes de importar. Duas entradas omitiram `aiRelevance`
  e `sourceOrigin`, campos obrigatórios do contrato editorial.
- O prompt agora declara esses campos e sua enumeração literal para cada
  notícia, tendência e ideia. A pré-validação local continua sendo a barreira
  final antes de mostrar a prévia. Sintaxe, sete testes específicos e
  `git diff --check` passaram; a correção aguarda CI e publicação.

## Central de Evolução — contrato fornecido pelo agente (21/10/2026)

- A tentativa seguinte mostrou que o Codex não conseguiu abrir arquivos locais
  dentro de seu sandbox e devolveu um objeto de erro, que a pré-validação
  bloqueou por não conter os arrays editoriais obrigatórios. Nada foi importado.
- O agente não pede mais leitura de arquivos ao Codex. Ele fornece no prompt o
  contrato literal de notícias, tendências e ideias, exige os três arrays e
  proíbe respostas de erro. A pesquisa web, o sandbox somente leitura, a
  pré-validação local e a aprovação antes da aplicação foram mantidos.
- Sintaxe, sete testes específicos e `git diff --check` passaram localmente.
  A correção aguarda CI, merge e uma nova análise assistida.

## Checkout principal observado

- Worktree: `Projeto-RankFTV`.
- Branch: `feat/english-roadmap-personal`.
- Commit observado antes desta documentação: `50f4557`.
- `origin/master`: `5c75756`; o checkout estava 15 commits atrás e possuía
  histórico divergente. Não é candidato de release enquanto não for
  reconciliado em uma árvore limpa.
- Worktree já estava suja, com alterações rastreadas e arquivos novos do
  usuário; todos devem ser preservados.
- Não fazer merge, rebase, deploy, migration ou limpeza baseado neste resumo.

## V1

- A auditoria documental de 20/10 recalibrou a V1 para **126/144 marcos P0
  (88%)**, com 18 marcos pendentes em 14 entradas. Parcelamento, carteira,
  correção das vulnerabilidades e promoção dos novos hardenings P0 foram
  adicionados explicitamente à linha de base. O bloco de hardening/migrations
  P0 foi posteriormente promovido e verificado em Production nos workflows
  `39477700522` e `39477800357`; isso não encerra as demais pendências da linha
  de base.
- A V1 comercial é Campeonatos. Arena e ferramentas pessoais não entram na
  porcentagem.
- Pagamentos reais não devem ser abertos até os P0 e a matriz financeira
  obrigatória terem evidência.

## Carteira do organizador

O worktree separado `Projeto-RankFTV-organizer-wallet`, branch
`feat/organizer-wallet`, contém a evolução da carteira e a PR #33. Em
20/10/2026, naquele checkout:

- os vinte checks estruturais foram registrados como verdadeiros no Sandbox e
  em Production;
- CI e Preview da PR estavam aprovados;
- a matriz transacional real do Asaas ainda não estava substituída por esses
  checks.

Antes de mexer na carteira, abrir o worktree/branch correto e revalidar GitHub,
Vercel, Supabase e Asaas.

## Trabalho local ainda não promovido

O checkout contém alterações ainda sem evidência de release para limites de
corpo, validação de anexos de suporte e sanitização parcial de erros. O health
público mínimo, a deduplicação do funil e os RPCs sensíveis já foram promovidos
e verificados em Production pelos workflows P0 registrados no histórico.

A validação atualizada aprovou typecheck, 813/813 testes no worktree da
carteira e build com 72 páginas. O `npm audit --omit=dev` está zerado após a
atualização de Next.js, Sharp e source-map-js. O lint global ainda possui dois
erros no módulo pessoal de mudança, fora do escopo comercial da V1.

O smoke somente leitura de Production foi concluído após a promoção: os
endpoints públicos retornaram HTTP 200 com `{"status":"ok"}` e a auditoria
operacional somente leitura também terminou com sucesso.

## Próxima decisão operacional da carteira

Formar um candidato de release limpo a partir de `origin/master`, decidir o
destino das PRs #27–#33 (a #30 está com `verify` reprovado) e homologar a PR #33
no Preview Sandbox: Pix, D+3, D+32, saque/antecipação parciais, documento
exigido, falha, resposta ambígua, concorrência e estorno/chargeback. Só depois
decidir merge/deploy em Production com backup, janela sem checkout e smoke
pós-deploy.

Atualize este arquivo quando branch, evidência, bloqueio ou próximo passo mudar.
O histórico completo pertence a `REGISTRO-EXECUCOES.md`.

## Central de Evolução — publicada em Production (21/10/2026)

- Worktree isolado `Projeto-RankFTV-evolucao` foi usado sem tocar o checkout
  principal sujo. PRs #54 e #55 foram mescladas no `master`.
- A rota `/admin/evolucao` reúne DataScience, Rocha Tech/Pulso.AI,
  Insta/Shape e a leitura simplificada do RankFTV. O módulo antigo
  `/admin/youtube` redireciona para a nova área.
- O score usa 50% DataScience, 30% Rocha Tech e 20% Insta/Shape. RankFTV é
  informativo e não altera o score. O módulo não reutiliza Life OS.
- Carlos aprovou a publicação em Production e o uso do PC ligado como agente
  local. As migrations privadas estão escritas com RLS por `user_id`; a fila
  de IA só permite leitura autenticada do próprio usuário e reivindicação pelo
  `service_role`.
- O botão “Atualizar tudo com IA” cria uma solicitação no site, o Codex local
  prepara uma prévia e Carlos precisa aprovar antes da importação. Não há API
  paga de modelo nem pesquisa automática por cron.
- O backup de Production `39653560790` foi concluído antes da promoção. A
  migration verificada `39655806592` confirmou as 13 tabelas privadas, RLS,
  grants e RPC do worker. Snapshots iniciais foram importados e a tarefa
  `RankFTV Central Agent` está em execução com heartbeat online.
- `npm run evolution:sync` transforma o roadmap do cofre e
  `PENDENCIAS-V1.md` em snapshots; `npm run evolution:import` já importou a
  fotografia inicial e permanece como recuperação manual.
- Typecheck, 847 testes (846 aprovados e 1 ignorado), lint sem erros, auditoria
  de dependências de produção sem vulnerabilidades e build Next.js com 72
  páginas geradas passaram no worktree.
- Referência operacional completa: `docs/CENTRAL-DE-EVOLUCAO.md`.
- A revisão visual de 21/10/2026 eliminou as cores escuras residuais herdadas
  do Pulso.AI nas páginas internas do Rocha Tech. Cards, filtros, Kanban,
  tabelas, fontes, formulários e detalhes agora seguem a paleta clara da
  Central, com azul RankFTV e estados semânticos consistentes. A escala de
  leitura foi ampliada em aproximadamente 10% sem usar zoom do navegador.

## Pulso.AI — inteligência de conteúdo para YouTube (20/10/2026)

- O módulo privado foi publicado em `https://www.rankftv.com/admin/youtube`.
  O card **Inteligência para YouTube** passou a ser o primeiro do Painel Admin,
  acima de Roadmap de inglês. A rota e as APIs administrativas exigem sessão e
  o mesmo vínculo persistido de CEO usado por `isPerformanceOwner`.
- O módulo contém dashboard, tendências, oportunidades, ideias, fontes e
  configurações; a experiência imersiva não altera a navegação do restante do
  RankFTV. As referências de canal cadastradas são Maestros da IA e O Custa
  João.
- A migration incremental de Production criou as nove tabelas `yt_*`, com RLS
  em todas, grants de cliente revogados e acesso de serviço preservado. A
  validação observada confirmou 9/9 tabelas protegidas, nenhum grant indevido e
  nove fontes cadastradas (oito ativas).
- A primeira coleta real encontrou e gravou 138 itens, sem falhas de fonte. A
  análise automática está deliberadamente desativada nas configurações porque
  a conta da API de IA não tinha créditos; a coleta continua funcional e sem
  tentativas de cobrança. Depois de adicionar créditos à conta da API, o CEO
  pode reativar OpenAI em `/admin/youtube/configuracoes`.
- Evidência de release: deploy Production `dpl_BygE6yY4e6eWyaCu364SJzF842KV`
  ficou READY e foi associado a `www.rankftv.com`. Em 20/10/2026, o health
  respondeu 200, páginas admin anônimas redirecionaram a `/login` (307) e as
  duas APIs protegidas recusaram chamadas anônimas com 401.

## Pulso.AI — atualização manual incremental (20/10/2026)

- A pesquisa automática foi desativada em Vercel, GitHub Actions e nas rotas
  de execução. O radar passa a ser atualizado sob pedido pelo Codex, com
  pesquisa web verificável e `npm run youtube:import`.
- Production recebeu cinco tabelas históricas `yt_*`, RLS em todas, grants de
  cliente revogados e uma função transacional de importação idempotente. A
  importação preserva notícia, ideia, ranking e avaliação anteriores; não muda
  status editorial, notas ou título bloqueado pelo usuário.
- A primeira pesquisa manual real gravou 8 acontecimentos, 5 tendências e 6
  ideias. A recomendação inicial é o teste prático de ChatGPT Slides, seguido
  por segurança de agentes, pós-treinamento de agentes e IA de voz. Cada item
  possui fonte original e a importação repetida foi confirmada como idempotente.
- O procedimento reutilizável está em `docs/YOUTUBE-RADAR-CODEX.md` e foi
  acrescentado às regras do repositório. A UI agora exibe ranking, estado
  editorial e páginas de detalhe com evidências e evolução registrada.

## Pulso.AI — referências de vídeos semelhantes (20/10/2026)

- Production recebeu a tabela privada `yt_idea_youtube_references` e a RPC
  `yt_apply_codex_youtube_references`. As duas foram validadas com RLS ativo,
  zero grants para `anon`/`authenticated` e execução da RPC apenas por
  `service_role`.
- A ideia de ChatGPT Slides recebeu quatro comparativos reais do YouTube, com
  título, canal, data de publicação, visualizações observadas e motivo da
  seleção. A interface foi publicada no deploy Production
  `dpl_F6kRBugz8M9xmUPPkhokEpcSkfPz`; toda ideia nova deve trazer de três a
  cinco referências verificadas antes de ser aceita pelo fluxo manual do Codex.

## Pulso.AI — atualização editorial completa (21/10/2026)

- A Visão Geral agora limita o Briefing Editorial a seis itens analisados
  manualmente pelo Codex, com título em português, até 14 dias, oportunidade
  mínima 75, confiança mínima 70 e confiabilidade confirmada/interpretação.
  O Radar de Oportunidades continua sendo o acervo amplo e possui filtros
  funcionais para publicar agora, alta confiança e sinal qualitativo.
- A página de Tendências passou a explicar que cada linha sintetiza um assunto
  sustentado por notícias, vídeos e sinais sociais. Tendência não é notícia;
  ideia de vídeo é a proposta editorial produzida a partir desses sinais.
- A pesquisa de 21/10 não encontrou grande anúncio oficial novo de OpenAI,
  Anthropic ou Google datado do próprio dia. Foram registrados quatro achados:
  Claude Motion, um sinal comunitário publicado hoje, Dots e a aquisição da
  Orchestra Bio pela OpenAI em 20/10. Nenhum dado de alcance foi inventado.
- Todas as oito ideias ativas foram avaliadas. Entraram Claude Motion (96,
  posição 1) e OpenAI Dots (93, posição 2), cada uma com cinco vídeos
  comparáveis verificados. ChatGPT Slides passou de 91 para 90 e posição 3;
  segurança de agentes caiu de 89 para 82 e posição 4; pós-treinamento caiu de
  88 para 65 e posição 8 por baixa aderência ao formato prático e não técnico.
- O perfil editorial informado pelo proprietário foi persistido: explicação
  para pessoas normais, novidade com impacto prático, testes honestos e
  tutoriais com resultado concreto, sem profundidade técnica desnecessária.
  Importações completas agora são bloqueadas se omitirem qualquer ideia ativa.
- A função restrita `yt_recalculate_codex_idea_ranks` corrige o contador e o
  histórico de notas/posições após cada carga. Production confirmou execução
  completa, oito avaliações nas posições 1–8, dez referências novas, provider
  automático ainda em `none` e nenhum grant de execução para clientes.
- Evidência de release: build completo aprovado e deploy Production
  `dpl_GSsFXdjwXyT6LDG4ppq8FzL1Fefd` READY, associado a `www.rankftv.com`.
  As quatro rotas administrativas testadas responderam 307 para `/login` sem
  sessão, preservando a proteção esperada.

## Pulso.AI — navegação horizontal por arraste (21/10/2026)

- O quadro da Biblioteca de ideias pode ser deslocado horizontalmente ao
  segurar o botão esquerdo no cabeçalho ou em uma área vazia de qualquer
  coluna e arrastar. A barra de rolagem inferior continua disponível.
- O gesto iniciado em um cartão de ideia permanece reservado para mover a
  ideia entre etapas. A ordem fixa das colunas não pode ser alterada pelo
  usuário, evitando conflito entre navegação e edição do fluxo.
- Lint dirigido, build completo e verificação de whitespace foram aprovados.
  O deploy Production `dpl_CFbc6wM1s74oKAiME8utvR1rYETa` ficou READY e foi
  associado a `www.rankftv.com`.

## Pulso.AI — cadastro e controle de fontes (21/10/2026)

- A rota `/admin/youtube/fontes` agora permite adicionar uma fonte por nome,
  link e tipo, editar, ativar/desativar e remover. São aceitos site, blog,
  YouTube, X/Twitter, newsletter, Reddit, RSS, Atom, API e outro.
- A remoção é lógica: a fonte deixa de aparecer e de participar das próximas
  pesquisas, mas notícias, execuções e vínculos históricos permanecem. Reusar
  o mesmo link restaura o registro sem duplicar a fonte.
- O fluxo manual exige `npm run youtube:sources` antes da pesquisa. O importador
  bloqueia IDs de fontes desligadas e, em atualização completa, bloqueia a
  omissão de qualquer fonte ativa. Assim, desligar OpenAI News exclui a OpenAI
  da pesquisa seguinte sem apagar resultados antigos.
- Production possui 12 fontes cadastradas e 10 ativas; Maestros da IA e O
  Custa João foram incorporados ao mesmo controle. A migration preservou RLS,
  zero acesso direto de `anon`/`authenticated` e acesso de `service_role`.
- Evidência de release: 817 testes aprovados, 1 ignorado, build completo com 74
  páginas e deploy Production `dpl_8vMXtKjZEy5njdYRGwGHAKQeqTQi` READY em
  `www.rankftv.com`.

## Pulso.AI — inspeção por item e filtro de relevância de IA (21/10/2026)

- A rotina manual do Codex passa a exigir inspeção da listagem/feed e da página
  individual de cada item candidato. A home da fonte é apenas índice; data,
  título, conteúdo e URL do item precisam ser conferidos antes da importação.
- O importador exige `aiRelevance` com nota mínima 70 e justificativa para cada
  notícia, tendência e ideia. Empresa de tecnologia não é critério suficiente:
  Tesla, SpaceX ou outra fonte só entram quando IA for o assunto central.
- Limitação documentada: X/Twitter, YouTube e páginas com login, paywall,
  bloqueio de robôs ou conteúdo carregado apenas por JavaScript podem impedir a
  leitura integral. Nesses casos a fonte é marcada como limitada, não há
  inferência de conteúdo e a home não é usada como confirmação.

## Pulso.AI — procedência e rodada completa de 21/10/2026

- As tabelas de conteúdo, tendências e ideias agora registram `source_origin`:
  `primary` para fonte primária cadastrada, `market` para pesquisa de mercado e
  `mixed` quando a pauta combina as duas evidências. As notícias e ideias
  exibem essa etiqueta na interface.
- A rodada `1f779786-f70c-4be1-8d7c-8772ea9b614e` consultou as 10 fontes ativas
  declaradas por Production, gravou 10 itens analisados, reavaliou as 8 ideias
  ativas e confirmou zero fontes falhas. O filtro de IA excluiu conteúdo
  genérico de carros, foguetes ou perfis sociais sem evidência verificável.
- A procedência das ideias ficou distribuída em 2 primárias, 3 combinadas e 3
  de mercado. As notas finais foram: Claude Motion 95, Dots 94, ChatGPT Slides
  88, segurança de agentes 84, voz 80, algoritmo conversável 76, golpes 73 e
  pós-treinamento 62.
- Foram adicionados sinais de mercado para agentes e busca com fontes visíveis,
  além de achados oficiais recentes de Anthropic, Google, NVIDIA e Higgsfield.
  O provider automático continua em `none`; a atualização foi manual e sem
  cobrança de API.
## Central de Evolução — roadmap diário e foco pausável (22/10/2026)

- A página DataScience passa a exibir, em cada dia do roadmap, os cursos reais
  de Ciência de Dados e Inglês, com links oficiais da Udemy e a lista de aulas
  planejadas naquele dia. Os dados são regenerados por `evolution:sync` a partir
  de `roadmapudemy_diario.md`.
- O registro de foco não salva automaticamente: iniciar, pausar e retomar são
  ações locais. Ao salvar, a interface abre uma confirmação com minutos
  editáveis; somente a confirmação final grava a sessão.
- Validação local concluída com `npm run lint -- --quiet`, `npm run typecheck` e
  `npm run build`.
-
## Central de Evolução — inteligência editorial local (22/10/2026)

- A rota `/admin/evolucao/rocha-tech?view=inteligencia` apresenta uma primeira
  camada de inteligência editorial: tamanho da base, sinais por tema, amostra
  mais vista e limites dos dados públicos.
- Em desenvolvimento, a camada lê os JSONs de `Rocha Tech - YT/Concorrentes`
  do cofre por caminho local. Não há envio automático para API nem escrita no
  Supabase; sem o cofre, a interface mostra estado vazio.
- A pesquisa profunda de 22/10/2026 foi registrada em
  `Rocha Tech - YT/04 - Pesquisas/Inteligencia Editorial - 2026-10-22.md`.
- Esta rodada não importou novas notícias, ideias ou pontuações.

## Biblioteca de ideias — categorias editoriais (22/10/2026)

- A Biblioteca exibe uma etiqueta de categoria em cada ideia, calculada de
  forma determinística pelo título, resumo e ângulo.
- As categorias são as cinco já usadas nos sinais da inteligência editorial:
  Negócios e dinheiro, Ferramentas práticas, Modelos e lançamentos, Agentes e
  automação e Notícias e opinião.
- A alteração é apenas de apresentação e não grava classificação no Supabase.

## Inteligência editorial — thumbnails e critério da amostra (22/10/2026)

- O carregador passou a ler thumbnails e métricas tanto do formato direto dos
  snapshots quanto do formato baseado em `observations[0]`.
- Os cards de vídeos mais vistos exibem a thumbnail original e informam que a
  posição é ordenada por views públicas observadas na coleta.
- O ranking não é uma nota de qualidade ou previsão: não normaliza por idade do
  vídeo, tamanho do canal, CTR, retenção ou inscritos.

## Inteligência editorial — views e thumbnails (22/10/2026)

- A interface mostra unidades explícitas (`mil`, `milhões`) em vez de `mi`.
- As thumbnails dos concorrentes são lidas dos arquivos locais do cofre por
  uma rota autenticada, evitando a falha dos links remotos do YouTube.

## Inteligência editorial — correção de unidade nas views (22/10/2026)

- Seis snapshots tinham valores redondos inflados por 1.000: um de Lucas
  Montano (`11.000.000 → 11.000`) e cinco de Vagner Mazzeo (`7.000.000 →
  7.000` ou `2.000.000 → 2.000`).
- O parser foi corrigido para não interpretar `mi` como milhão na listagem
  pt-BR; `m` permanece a abreviação de milhão.
- A média corrigida ficou em aproximadamente 49,6 mil para Lucas Montano e
  35,9 mil para Vagner Mazzeo. A coleta online foi tentada, mas a rede não
  estava disponível; os snapshots já existentes foram preservados.

## Inteligência editorial — títulos em pt-BR e amostra ampliada (22/10/2026)

- A amostra visual passou de 12 para 15 vídeos.
- Todos os títulos apresentados nesses cards estão em português do Brasil. O
  título original coletado continua preservado na memória da aplicação e pode
  ser consultado ao posicionar o cursor sobre um título traduzido.
- Datas relativas coletadas em inglês também são normalizadas para pt-BR, como
  `3 months ago` para `há 3 meses` e `1 year ago` para `há 1 ano`.
- A ordem continua baseada exclusivamente nas visualizações públicas do
  snapshot; a tradução não altera dados, pontuação ou posição.
- Para Production, os indicadores agregados e os 15 cards possuem um snapshot
  público versionado no servidor. A rota autenticada usa thumbnails locais no
  desenvolvimento e recorre à imagem pública do YouTube quando o cofre não
  estiver disponível na Vercel.

## Pulso.AI — atualização completa de 23/10/2026

- A rodada `64dfd16c-2e98-4ec6-8523-90b69c021c4c` cobriu as 16 fontes ativas
  de Production, importou 8 notícias verificadas, reavaliou 12 tendências e
  12 ideias e criou 3 ideias novas com 9 referências do YouTube.
- O perfil editorial passa a usar o nome Carlos Rocha e a lente de IA aplicada,
  produtividade, carreira, negócios e execução sem autoengano.
- O snapshot público da inteligência editorial foi renovado de 680 vídeos em
  13 canais para 997 vídeos em 18 canais, com 994 registros contendo views e
  média corrigida de aproximadamente 113,2 mil.
- A amostra de 15 vídeos agora filtra aderência editorial antes de ordenar por
  views, evitando que assuntos alheios à linha do canal dominem o painel.
- O carregador corrige de forma defensiva 16 contagens arredondadas de Pedro
  Cooke que haviam sido interpretadas em milhões em vez de milhares.
- Uma tendência antiga equivalente a agentes proativos foi arquivada após a
  importação para evitar duplicidade; a listagem omite estados arquivados e
  desatualizados, preservando o histórico no banco.

## Pulso.AI — ranking de oportunidade e atualização completa de 24/10/2026

- A base de concorrentes foi consolidada em 849 vídeos de 16 canais, com 846
  registros contendo visualizações públicas. Ernesto Reis e Pedro Cooke foram
  retirados da base e não participam mais de métricas, referências ou ranking.
- A Vizinhança passou de uma observação isolada para 13 vídeos do último ano,
  todos com título, data exata, duração, views e thumbnail preservados no cofre.
- O ranking principal deixou de ordenar por views absolutas. A nota de
  oportunidade, de 0 a 100, combina desempenho contra a mediana do próprio
  canal (35%), aderência editorial (20%), facilidade de adaptação (15%),
  atualidade (15%), validação em outros canais (10%) e força de título e
  thumbnail (5%). Podcasts, entrevistas e lives ficam fora do ranking
  principal, com limite de três vídeos por canal.
- O snapshot seguro usado na Vercel foi renovado com os 15 vídeos mais úteis
  para estudo editorial, incluindo posição, nota, justificativa, múltiplo da
  mediana e composição detalhada da pontuação.
- A rodada de Production `6f8d13f1-8f60-45d1-bf2f-ef1d6f9c3ea5` verificou as
  16 fontes ativas, analisou 10 notícias, inseriu 2 conteúdos novos, reavaliou
  12 tendências e ranqueou 13 ideias. A pauta nova sobre o custo real de criar
  vídeo com IA entrou em quinto lugar com nota editorial 90.
- Quatro referências antigas ligadas aos dois canais removidos foram apagadas
  do Supabase; nenhuma permaneceu depois da verificação.
- Evidência local: 859 testes executados, 858 aprovados e 1 ignorado; lint,
  typecheck, `git diff --check` e build completo com 72 páginas concluídos sem
  erro. Nenhum segredo foi registrado.

### Correção visual das thumbnails

- O seletor antigo `span:last-child` fazia a etiqueta de nota ocupar toda a
  thumbnail e esconder a imagem. Ele foi removido; posição e nota agora usam
  exclusivamente suas classes específicas, preservando a foto visível.

## Pulso.AI — atualização completa de 25/10/2026

- A rodada `13dd75eb-4059-429d-b742-98ba018bec2a` cobriu as 16 fontes ativas
  de Production, analisou 11 fatos, inseriu 1 conteúdo novo, atualizou 10,
  reavaliou 13 tendências e ranqueou 14 ideias sem fontes falhas.
- A nova pauta **Ensine uma vez, use em qualquer IA: o que são Agent Skills?**
  entrou na posição 2, com nota 95 e cinco referências verificadas do YouTube.
  A evidência principal é a doação oficial do padrão Agent Skills para a
  Agentic AI Foundation, com integração declarada em mais de 70 plataformas.
- A nova tendência **Habilidades portáteis e reutilizáveis para agentes de IA**
  recebeu nota 95 e confiança 98. Claude Duet permaneceu como melhor pauta,
  com nota 97.
- O snapshot público seguro foi regenerado a partir da base local completa:
  **1.021 vídeos em 20 canais**, 1.018 com views válidas e 15 oportunidades
  ordenadas pela nota editorial relativa, com limite de três por canal.
- A pesquisa não encontrou lançamento posterior à rodada anterior com evidência
  suficiente para substituir artificialmente as pautas atuais. Perfis do X e
  fontes sem item individual acessível permaneceram como limitação, sem
  inferência de conteúdo. O provider automático continua desativado.
## 2026-10-25 — Central: requisitos e custo por ideia

- Cada página de detalhe de ideia passou a exibir “Requisitos para gravar”,
  com ferramentas, acesso gratuito ou pago, assinatura existente, itens
  opcionais e custo mensal estimado das novas assinaturas.
- A análise deriva automaticamente dos campos já persistidos da ideia, sem
  migration ou cadastro manual para ideias futuras.
- O cálculo exclui computador e celular. CapCut e Canva gratuitos e a
  assinatura atual do ChatGPT são considerados base; recursos pagos de Claude,
  CapCut ou Canva só entram no total quando necessários.
- Estado: alteração local pronta para validação, CI, merge e Production.
## 2026-10-25 — Central: data da novidade nas ideias

- Cada detalhe de ideia passa a mostrar a data observada da fonte relacionada
  quando o título/resumo indica lançamento, modelo, versão, agente ou novidade.
- Pautas sem lançamento específico exibem explicitamente essa condição. Quando
  a fonte não informa uma data verificável, isso também é indicado sem inventar
  uma data.
- A informação é derivada em tempo de renderização, sem migration ou alteração
  editorial no Supabase.
## Pulso.AI — detalhe e resumo sob demanda de notícias (26/10/2026)

- Os cartões do briefing na Central de Evolução agora são clicáveis e abrem
  `/admin/evolucao/rocha-tech/noticias/[id]`, com procedência, nota, resumo
  editorial e link para a fonte original.
- A página tenta ler a fonte pública e, quando o provedor OpenAI estiver
  configurado, gerar um resumo em português com fatos principais e detalhes
  que não devem ser omitidos. URLs internas, credenciais na URL, hosts locais e
  redes privadas são bloqueados; o HTML bruto não é persistido.
- A migration `supabase/20261026000100_youtube_article_summaries.sql` prepara
  o cache privado dos resumos para `service_role` e foi aplicada em produção
  pelo workflow protegido de migração, com verificação de tabela, RLS e grants.
- O hover dos cartões mantém fundo claro e contraste legível; a página de
  detalhe trata a ausência temporária da tabela/cache sem falhar.
- PR #81 foi mesclada em `master` e o deploy Vercel de produção do commit
  `347eb102e5bdf104f21623f559217e8f52fcb234` concluiu com sucesso.
- Validação: typecheck, testes direcionados, build e 30 testes de navegador
  passaram; a migração de produção também passou na verificação final.
## Central de Evolução — rota de serviços de Data Science (27/10/2026)

- O roadmap ativo de Data Science passa a ser o plano intensivo de 30 dias
  voltado a prestação de serviços, com 4h planejadas por dia útil e 150
  atividades entre formação, inglês e prática.
- A navegação de DataScience ganhou duas páginas: `Plano de estudos` e
  `Serviços desbloqueados`. A segunda acompanha quatro marcos (diagnóstico,
  painel, automação e pacote integrado) sem confundir aula assistida com
  capacidade demonstrada.
- Cada serviço exige as práticas principais do intervalo, três confirmações de
  evidência e os pré-requisitos definidos. As confirmações usam a tabela de
  progresso já existente; não há migration nova.
- O importador de snapshots aceita `--data-dir`, permitindo publicar dados de
  uma worktree limpa sem copiar `.env.local` ou qualquer segredo.

## Central de Evolução — aulas numeradas e projetos executáveis (28/10/2026)

- O snapshot local contém 60 dias e 60 aulas numeradas, de 28/10/2026 a 25/01/2027,
  sem atividades de inglês.
- Cada curso do dia mostra link e número exato das aulas; revisões indicam os
  intervalos já estudados e leituras externas indicam capítulos/assuntos.
- A seção diária `Prática e entrega` foi removida por decisão de Carlos. Os
  exemplos práticos ficam nos próprios cursos e as entregas nos três projetos
  finais; o plano preserva até quatro horas reservadas por sessão.
- Os três fechamentos do ciclo são clicáveis e abrem páginas próprias com base
  fictícia XLSX, cenário, objetivo, execução, entregáveis, aceite e LinkedIn.
- As bases foram produzidas com dados sintéticos e erros intencionais; nenhuma
  informação real de cliente foi usada.

## Central de Evolução — plano intensivo de 60 dias (28/10/2026)

- Os Dias 1 e 2 permanecem idênticos ao snapshot anterior para preservar o
  progresso já salvo; o primeiro bloco iniciado do Dia 3 também mantém seu ID.
- Do Dia 3 em diante, a carga foi elevada para aproximadamente 2h30 a 3h30 de
  conteúdo por sessão, priorizando blocos aplicados e reduzindo o peso de
  tópicos introdutórios já dominados.
- A sequência agora é explícita e majoritariamente crescente dentro de cada
  curso. O salto temático do antigo Dia 2 para aulas 65–73 não se repete nos
  próximos dias sem uma indicação clara de revisão ou recorte.
- O snapshot ativo contém 60 dias, 62 tarefas e continua sem inglês.

## Pulso.AI — quatro abordagens e novo mix editorial (29/10/2026)

- Carlos aprovou o mix do canal: 65% tutoriais, métodos e transformações com
  IA; 25% produtividade, carreira, aprendizado e sistemas pessoais; 10%
  notícias puras somente quando relevantes.
- Ciência de Dados e a agência deixam de ser pilares deste canal. A Central
  também deve propor pautas evergreen, experimentos, histórias e formatos
  demonstráveis sem depender de uma notícia recente.
- Cada ideia passa a comparar quatro execuções: notícia/explicação,
  tutorial/aplicação, transformação/benefício e experimento/história/vlog.
  Cada opção possui título, promessa, demonstração, justificativa, momento,
  longevidade, requisitos e nota própria.
- O ranking editorial reduz o peso da recência e prioriza utilidade,
  transformação, aderência ao canal, força de embalagem, evidência e
  aplicabilidade. O formato preserva ideias, histórico, títulos bloqueados e
  estados editoriais existentes.
- Publicação concluída pela PR `#98`, merge
  `5b096a7ac165d173bd3a018e40810f08eb0d8004`. O deploy de Production ficou
  `Ready` e o CI de `master` passou, incluindo 30 testes de navegador.
- A migration `supabase/20261029000100_youtube_idea_approaches.sql` foi aplicada
  pelo workflow protegido `40983208779` e verificada com RLS, grants e RPC
  restrita ao `service_role`.
- Primeira atualização geral concluída no run
  `19e2a863-386e-4871-8078-181f2b1590ba`: 19 ideias ranqueadas, 76 abordagens,
  51 referências do YouTube e perfil editorial 65% / 25% / 10% persistidos.
- No quadro da Biblioteca, cada cartão usa a maior nota entre as quatro
  abordagens e identifica qual execução recebeu essa nota. As etiquetas
  operacionais redundantes foram retiradas do cartão; fonte, categoria e `NEW`
  permanecem disponíveis.
- Título e resumo do cartão também pertencem à abordagem vencedora; a ideia
  geral continua sendo apenas o agrupador das quatro execuções na página de
  detalhe.

## Pulso.AI — histórico compacto e ranking por oportunidade (30/10/2026)

- O detalhe de cada ideia mostra somente as três atualizações mais recentes.
  O histórico completo abre em um diálogo rolável na própria página, sem criar
  outra rota.
- O ranking de 15 vídeos não usa cotas por categoria. Cada referência recebe
  três notas e a nota final pondera 65% de IA aplicada, transformação e
  benefício, 25% de produtividade/carreira/aprendizado/sistemas e 10% de
  notícia/atualidade. Os 15 maiores resultados entram no ranking, mantendo no
  máximo três vídeos por canal e excluindo podcasts, entrevistas e lives.
- Desempenho contra a mediana do próprio canal, facilidade de adaptação, força
  de título/thumbnail, validação cruzada, atualidade e longevidade alimentam os
  três pilares; views brutas não definem a ordem isoladamente.
- O snapshot local foi regenerado depois da coleta completa de 21 concorrentes.
  A coleta de 30/10/2026 reuniu 1.021 vídeos dentro da janela de um ano e
  atualizou visualizações, datas, thumbnails e histórico de observação.
- A rodada editorial preparada para produção cobre as 17 fontes ativas, 14
  conteúdos confirmados, 19 tendências e 20 ideias com quatro abordagens. A
  nova pauta da rodada ensina a escolher ferramentas de vídeo com IA pelo
  gargalo real, e não pelo volume de ferramentas disponíveis.

## Pulso.AI — atualização completa de 31/10/2026

- Os 21 canais ativos foram recolhidos novamente na janela anual: 1.022 vídeos,
  9 vídeos novos, 952 contagens públicas alteradas e zero canais com erro.
- A execução Production `55f3252c-a05d-405c-b9d3-56207f5d546f` cobriu as 17
  fontes ativas, importou 3 conteúdos novos, reavaliou 14, ranqueou 21 ideias,
  persistiu 84 abordagens e atualizou 62 referências do YouTube.
- A rodada reforçou criação de vídeo com IA e Agent Skills com referências
  publicadas em 30 e 31/10. A nova pauta evergreen diferencia velocidade de
  execução e direção: `A IA te deixa produzir 10x mais — o problema é produzir
  a coisa errada`.
- O snapshot editorial foi regenerado com 1.191 registros observados nos 21
  canais e 15 oportunidades calculadas pela ponderação individual 65/25/10,
  sem cotas por categoria e com máximo de três vídeos por canal.

## Pulso.AI — atualização completa de 02/11/2026

- A interrupção relatada pela execução anterior foi auditada: ela consultou
  uma cópia desatualizada do RankFTV. O importador vigente em `master` já
  suporta as quatro abordagens por ideia e os modos `--validate-only` e
  `--preflight`; portanto, não foi necessária migration nem alteração de
  contrato do banco.
- Os 21 canais concorrentes foram recolhidos integralmente. A janela anual
  contém 1.024 vídeos, os oito vídeos novos encontrados pela execução anterior
  foram preservados e a coleta terminou sem falha de canal. O snapshot mantém
  1.199 registros históricos observados.
- As 17 fontes ativas foram revisadas. Perfis dinâmicos do X, a página da
  SpaceX sem conteúdo individual legível e fontes sem publicação nova
  verificável foram registrados como limitações, sem transformar título ou
  ausência de evidência em fato.
- A rodada editorial validou 19 conteúdos, 19 tendências, 22 ideias e 88
  abordagens. A nova pauta de maior utilidade ensina a avaliar se uma IA paga
  vale o custo antes da assinatura, com quatro execuções editoriais completas.
- O preflight de Production passou e a importação foi concluída no run
  `483393cd-eb2a-47d1-af7d-ef66cd772698`: 2 conteúdos novos, 17 atualizados,
  22 ideias ranqueadas, 88 abordagens e 66 referências do YouTube atualizadas.
- O perfil editorial permanece em 65% IA aplicada e transformação, 25%
  produtividade/carreira/sistemas e 10% notícia relevante. O snapshot local
  foi regenerado com 21 canais e 15 oportunidades.

## Coleta de concorrentes pela YouTube Data API v3 (04/11/2026)

- Foi preparado um coletor local e manual, separado do canal pessoal, que lê
  a lista existente em `Rocha Tech - YT/Concorrentes` e preserva `Canal.md`,
  `Videos/`, `Dados/`, `Thumbnails/` e o histórico de observações.
- O modo padrão prefere a API oficial quando a chave exclusiva do Rocha Tech
  estiver configurada localmente. Sem chave, falha de API ou indisponibilidade
  de quota, o processo preserva a base e gera uma fila sanitizada para o
  procedimento público/manual atual.
- Nenhuma gravação ocorre por padrão. `--apply` só começa a escrever depois de
  todos os canais passarem sem falhas e sem fallback, evitando importação
  parcial decorrente de erro de coleta.
- A API cobre canal, playlist de uploads, título, publicação exata, duração,
  visualizações públicas, categoria, estado de live e thumbnails. Impressões,
  CTR, retenção e outras métricas privadas continuam indisponíveis.
- Validação sem segredo reconheceu 22 canais e 1.259 registros existentes sem
  alterar a base. A chave pessoal não foi lida, copiada nem reutilizada.
- Ainda falta criar e configurar localmente a segunda chave restrita antes do
  primeiro dry-run real da API. Não houve mudança em Supabase nem importação
  editorial nesta entrega.
