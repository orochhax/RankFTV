import fs from "node:fs";
import path from "node:path";

const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const root = process.env.DATASCIENCE_PROJECT_ROOT ?? path.resolve(scriptDir, "..");
const curriculumPath = process.env.DATASCIENCE_CURRICULUM_SOURCE
  ?? path.resolve(root, "data/evolution/udemy-curricula.json");
const startDate = new Date(2026, 11, 2, 12);
// Curva C aprovada: Sem 1-2 = 1h/dia, +30min/semana a partir da Sem 3 até teto de 3h30/dia (Sem 7+).
const targetMinutesForDay = (day) => (day <= 10 ? 60 : Math.min(210, 90 + Math.floor((day - 11) / 5) * 30));
// 6 itens já concluídos em 30/11 ficam preservados no Dia 01 sem descontar da meta de 1h de aulas novas.
const preCompletedTaskIds = new Set([
  "udemy-2411816-quiz-5699382",
  "udemy-2411816-quiz-5699386",
  "udemy-2411816-quiz-5699400",
  "udemy-2411816-quiz-5699404",
  "udemy-2411816-lecture-34656856",
  "udemy-2411816-lecture-34656876",
]);

if (!fs.existsSync(curriculumPath)) {
  throw new Error(`Grade dos cursos não encontrada em: ${curriculumPath}`);
}

const holidays = [
  ["2026-12-24", "Véspera de Natal (Recesso)", "nacional"],
  ["2026-12-25", "Natal", "nacional"],
  ["2026-12-31", "Véspera de Ano Novo (Recesso)", "nacional"],
  ["2027-01-01", "Confraternização Universal (Escala: Gilvan — Folga)", "nacional"],
  ["2027-03-26", "Sexta-feira Santa / Viagem (Escala: Naldo — Folga)", "nacional"],
  ["2027-04-21", "Tiradentes (Escala: Carlos — Dia Ativo de Estudo no Plantão)", "nacional"],
  ["2027-05-01", "Dia do Trabalho (Escala: Vitor — Folga)", "nacional"],
  ["2027-07-02", "Independência da Bahia (Escala: Pedro — Folga)", "estadual"],
  ["2027-09-07", "Independência do Brasil (Escala: Gilvan — Folga)", "nacional"],
  ["2027-10-12", "Nossa Senhora Aparecida (Escala: Naldo — Folga)", "nacional"],
  ["2027-11-02", "Finados (Escala: Carlos — Dia Ativo de Estudo no Plantão)", "nacional"],
  ["2027-11-15", "Proclamação da República (Escala: Vitor — Folga)", "nacional"],
  ["2027-11-20", "Dia da Consciência Negra (Escala: Pedro — Folga)", "nacional"],
  ["2027-12-25", "Natal 2027 (Escala: Gilvan — Folga)", "nacional"],
].map(([date, name, scope]) => ({ date, name, scope }));

// Somente entram em blockedDates as viagens pessoais, recessos e feriados em que Carlos NÃO está escalado no plantão.
// 2027-04-21 (Tiradentes) e 2027-11-02 (Finados) possuem Responsável = Carlos, logo SÃO dias normais de estudo.
const blockedDates = new Set([
  "2026-11-23", // Viagem pessoal
  "2026-11-24", // Viagem pessoal
  "2026-11-25", // Viagem pessoal
  "2026-11-26", // Viagem pessoal
  "2026-11-27", // Viagem pessoal
  "2026-12-24", // Véspera de Natal
  "2026-12-25", // Natal
  "2026-12-31", // Véspera de Ano Novo
  "2027-01-01", // Confraternização Universal (Gilvan)
  "2027-03-08", // Viagem pessoal
  "2027-03-09", // Viagem pessoal
  "2027-03-10", // Viagem pessoal
  "2027-03-26", // Sexta-feira Santa + Viagem (Naldo)
  "2027-05-01", // Dia do Trabalho (Vitor)
  "2027-07-02", // Independência da Bahia (Pedro)
  "2027-09-07", // Independência do Brasil (Gilvan)
  "2027-10-12", // Nossa Senhora Aparecida (Naldo)
  "2027-11-15", // Proclamação da República (Vitor)
  "2027-11-20", // Dia da Consciência Negra (Pedro)
  "2027-12-25", // Natal (Gilvan)
]);

const weekdays = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const slug = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const nextStudyDate = (date) => {
  const next = new Date(date);
  while (next.getDay() === 0 || next.getDay() === 6 || blockedDates.has(dateKey(next))) {
    next.setDate(next.getDate() + 1);
  }
  return next;
};

const formatDuration = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "duração não informada";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return `${hours ? `${hours}h` : ""}${minutes}min${String(remainingSeconds).padStart(2, "0")}s`;
};

const itemType = (item) => item.type === "lecture" ? "Aula"
  : item.type === "quiz" ? "Quiz"
    : item.type === "role-play" ? "Simulação"
      : "Atividade";

function buildCatalog(snapshot) {
  const courses = new Map();
  for (const course of snapshot.courses) {
    courses.set(course.slug, {
      slug: course.slug,
      title: course.title,
      url: course.url,
      units: course.sections.flatMap((section) => section.items.map((item) => ({
        courseId: course.id,
        courseSlug: course.slug,
        courseTitle: course.title,
        courseUrl: course.url,
        sectionId: section.id,
        sectionNumber: section.number,
        section: section.title,
        itemId: item.id,
        itemClass: item.type,
        itemSubtype: item.subtype,
        type: itemType(item),
        title: item.title,
        durationSeconds: item.durationSeconds,
        durationText: formatDuration(item.durationSeconds),
        durationMinutes: item.durationSeconds ? Math.ceil(item.durationSeconds / 60) : 10,
        estimated: !item.durationSeconds,
        wholeModule: false,
        sequence: item.number,
      }))),
    });
  }
  return courses;
}

const curriculumSnapshot = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
const catalog = buildCatalog(curriculumSnapshot);

const phaseInfo = {
  p1: {
    priority: "Prioridade 1",
    title: "Engenharia de Software, Backend, Filas & Dados Corporativos",
    description: "Python avançado, POO, Pytest, Git, FastAPI assíncrono, Django REST Framework, filas com RabbitMQ/Redis, TypeScript/React/Next.js, PostgreSQL, SQL avançado e Lakehouse com Databricks.",
  },
  p2: {
    priority: "Prioridade 2",
    title: "Discovery FDE, Automação Omnichannel, LLMs & RAG Híbrido (RBAC)",
    description: "Engenharia de requisitos e Discovery FDE, orquestração no n8n com WhatsApp e Redis, arquitetura Transformer, Prompt Engineering, LlamaIndex, LangChain, IDP e RAG Híbrido Multi-Tenant com RBAC.",
  },
  p3: {
    priority: "Prioridade 3",
    title: "Harness Engineering, Sistemas Agênticos (MCP), LLMOps & Cloud AWS",
    description: "Agent Harness com LangGraph, enxames multiagentes, servidores MCP, NL2SQL, agentes multimodais, Guardrails OWASP/LGPD, Evals no GitHub Actions (CI/CD), Docker, Kubernetes e deploy AWS ECS/Fargate.",
  },
};

// Filtro cirúrgico AULA POR AULA (seções ativas + exclusão de aulas específicas já dominadas em Dias do Roadmap ou redundantes)
const courseRules = {
  "python-3-do-zero-ao-avancado": {
    sections: [4, 5, 6, 8, 9, 10, 11, 15, 16],
    skipItems: new Set([
      // Aulas básicas de def, dict, lambda e list comprehension já concluídas em Dias do Roadmap (Dia 01 a Dia 09):
      105, 106, 107, 108, 109, 110, 111, 121, 122, 123, 125, 126, 127, 135, 138,
      // Aulas da Seção 6 já dominadas (csv no Dia 08) ou fora do foco FDE (calendar, random, smtp, zip, bs4, selenium, jupyter, openpyxl, pillow):
      281, 282, 283, 295, 296, 297, 298, 299, 305, 306, 307, 308, 315, 316, 317, 318, 319, 320, 321, 322, 325, 326, 336, 337, 338, 339, 340,
    ]),
  },
  "git-e-github": {
    sections: [1, 2, 3, 4, 5, 6],
    skipItems: new Set([]),
  },
  "domine-pytest": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    skipItems: new Set([]),
  },
  "fastapi-apis-modernas-e-assincronas-com-python": {
    sections: [2, 3, 4, 5, 6, 7],
    skipItems: new Set([]),
  },
  "criando-apis-rest-com-django-rest-framework-essencial": {
    sections: [2, 3, 4, 5, 6],
    skipItems: new Set([]),
  },
  "rabbitmq-na-pratica": {
    sections: [1, 2],
    skipItems: new Set([]),
  },
  "curso-de-javascript-moderno-do-basico-ao-avancado": {
    sections: [4, 5, 6, 7, 8, 9, 10, 12, 13, 15, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30],
    skipItems: new Set([]),
  },
  "banco-de-dados-sql-postgresql": {
    sections: [2, 3, 4, 5],
    skipItems: new Set([]),
  },
  "curso-completo-sql-para-analise-de-dados": {
    sections: [4, 5, 6, 7, 8, 9],
    skipItems: new Set([]),
  },
  "databricks-developer-sql-python-para-analise-de-dados": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 19, 20, 21, 22, 23],
    skipItems: new Set([]),
  },
  "analise-de-requisitos-de-software": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 21, 22, 24, 25],
    skipItems: new Set([]),
  },
  "n8n-do-zero-ao-profissional": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    skipItems: new Set([]),
  },
  "formacao-processamento-de-linguagem-natural-nlp": {
    sections: [2, 3, 5, 6, 7, 8, 9],
    skipItems: new Set([]),
  },
  "lanchain": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    skipItems: new Set([]),
  },
  "langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms": {
    sections: [3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
    skipItems: new Set([16, 47, 136, 139, 140, 141]),
  },
  "agentic-ai-formacao-completa": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9],
    skipItems: new Set([]),
  },
  "llms-e-agentes-de-ia-para-empresas-e-negocios": {
    sections: [3, 4, 5, 6, 7, 8, 9],
    skipItems: new Set([]),
  },
  "mlops-da-ciencia-de-dados-a-operacao": {
    sections: [2, 3, 5],
    skipItems: new Set([]),
  },
  "docker-para-desenvolvedores-com-docker-swarm-e-kubernetes": {
    sections: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    skipItems: new Set([]),
  },
  "github-actions-guia-completo-do-zero-ao-deploy": {
    sections: [2, 3, 4, 5, 6, 8],
    skipItems: new Set([]),
  },
  "aws-na-pratica": {
    sections: [2, 3, 4, 6, 7, 8, 10, 11],
    skipItems: new Set([
      22, 23, 24, 25, 26, 27, 28, 36, 37, 38, 39, 40, 41, 53, 60, 61,
      85, 86, 87, 89, 90, 91,
      116, 117, 123, 124,
      148, 149, 150, 197, 199, 200, 204, 211,
      221, 222, 223, 230, 231, 232, 233,
    ]),
  },
};

const selectedUnits = (course) => {
  const rule = courseRules[course.slug];
  if (!rule) throw new Error(`Curso sem regra de curadoria: ${course.slug}`);
  const allowedSections = new Set(rule.sections);
  return course.units.filter((unit) => (
    allowedSections.has(unit.sectionNumber)
    && !(unit.itemClass === "lecture" && rule.skipItems.has(unit.sequence))
    && unit.durationMinutes <= 240
  ));
};

// Plano progressivo (Curva C: 1h -> 3h30/dia): aulas cirúrgicas + 6 Grandes Projetos FDE
const plan = [
  ["p1", "course", "python-3-do-zero-ao-avancado"],
  ["p1", "course", "git-e-github"],
  ["p1", "course", "domine-pytest"],
  ["p1", "course", "fastapi-apis-modernas-e-assincronas-com-python"],
  ["p1", "course", "criando-apis-rest-com-django-rest-framework-essencial"],
  ["p1", "course", "rabbitmq-na-pratica"],
  ["p1", "course", "curso-de-javascript-moderno-do-basico-ao-avancado"],
  ["p1", "project", "gateway-webhooks", 10, "Projeto 1A · Enterprise AI Gateway, Filas Assíncronas (RabbitMQ/Redis) & Multi-LLM Fallback Router"],
  ["p1", "course", "banco-de-dados-sql-postgresql"],
  ["p1", "course", "curso-completo-sql-para-analise-de-dados"],
  ["p1", "course", "databricks-developer-sql-python-para-analise-de-dados"],
  ["p2", "course", "analise-de-requisitos-de-software"],
  ["p2", "course", "n8n-do-zero-ao-profissional"],
  ["p2", "project", "orquestrador-n8n", 9, "Projeto 2A · Motor FDE de Automação B2B, Triagem WhatsApp, Databricks/SQL & Escalonamento Humano"],
  ["p2", "course", "formacao-processamento-de-linguagem-natural-nlp"],
  ["p2", "course", "lanchain"],
  ["p2", "course", "langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms"],
  ["p2", "project", "rag-multitenant", 10, "Projeto 3A · Plataforma IDP (Intelligent Document Processing) & RAG Híbrido Multi-Tenant com RBAC"],
  ["p3", "course", "agentic-ai-formacao-completa"],
  ["p3", "course", "llms-e-agentes-de-ia-para-empresas-e-negocios"],
  ["p3", "project", "enxame-agentes", 10, "Projeto 4A · Agent Harness Corporativo: LangGraph, Servidores MCP, NL2SQL & Human-in-the-Loop"],
  ["p3", "course", "mlops-da-ciencia-de-dados-a-operacao"],
  ["p3", "project", "evals-guardrails", 9, "Projeto 5A · Suite LLMOps: Evals Automatizados, Guardrails OWASP/LGPD & Observabilidade (Langfuse)"],
  ["p3", "course", "docker-para-desenvolvedores-com-docker-swarm-e-kubernetes"],
  ["p3", "course", "github-actions-guia-completo-do-zero-ao-deploy"],
  ["p3", "course", "aws-na-pratica"],
  ["p3", "project", "enterprise-deploy-aws", 9, "Projeto 6A · Plataforma Cloud-Native FDE: CI/CD com Gate de Evals, Docker, K8s & Deploy AWS ECS"],
];

const projectSteps = [
  "Discovery FDE, especificação de contratos e ADR (Architecture Decision Record)",
  "Modelagem de banco de dados, schemas Pydantic/SQL e infraestrutura local",
  "Implementação do núcleo backend assíncrono e regras determinísticas",
  "Integração de LLMs, filas/mensageria, roteamento e ferramentas",
  "Construção da camada de segurança (RBAC / Guardrails / Idempotência)",
  "Desenvolvimento da interface operacional e streaming em tempo real",
  "Bateria de testes automatizados com Pytest, mocks e casos de borda",
  "Execução de benchmark quantitativo, métricas de qualidade e cálculo de ROI",
  "Refinamento de observabilidade, traces, logs e documentação de handoff",
  "Documentação final executiva (PT/EN) e publicação no GitHub e LinkedIn",
];

let cursor = nextStudyDate(startDate);
let dayNumber = 1;
const days = [];
let studyBuffer = [];
const pendingProjects = [];

function consumeDate() {
  cursor = nextStudyDate(cursor);
  const current = new Date(cursor);
  cursor.setDate(cursor.getDate() + 1);
  return current;
}

const taskIdForUnit = (unit) => `udemy-${unit.courseId}-${unit.itemClass}-${unit.itemId}`;
const effectiveMinutes = (unit) => (preCompletedTaskIds.has(taskIdForUnit(unit)) ? 0 : unit.durationMinutes);
const formatHourLabel = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
};

function taskForUnit(unit) {
  const prefix = `${unit.type} ${unit.sequence ?? "sem número"}`;
  return {
    id: taskIdForUnit(unit),
    label: `${prefix}: ${unit.title} — ${unit.durationText}`,
    kind: unit.type === "Quiz" ? "quiz" : unit.type === "Simulação" ? "simulacao" : "aula",
    durationMinutes: unit.durationMinutes,
    durationSeconds: unit.durationSeconds,
    udemyCourseId: unit.courseId,
    udemyItemId: unit.itemId,
    sectionNumber: unit.sectionNumber,
    itemNumber: unit.sequence,
  };
}

function addStudyDay(units) {
  const date = consumeDate();
  const phaseId = units[0].phaseId;
  const info = phaseInfo[phaseId];
  const taskRows = units.map((unit) => ({ unit, task: taskForUnit(unit) }));
  const sectionMap = new Map();
  const courseMap = new Map();
  for (const row of taskRows) {
    const sectionKey = `${row.unit.courseTitle} · Seção ${row.unit.sectionNumber}: ${row.unit.section}`;
    if (!sectionMap.has(sectionKey)) sectionMap.set(sectionKey, []);
    sectionMap.get(sectionKey).push(row.task);
    if (!courseMap.has(row.unit.courseTitle)) courseMap.set(row.unit.courseTitle, { unit: row.unit, tasks: [] });
    courseMap.get(row.unit.courseTitle).tasks.push(row.task);
  }
  days.push({
    id: `dia-${String(dayNumber).padStart(3, "0")}`,
    dayNumber,
    date: dateKey(date),
    weekday: weekdays[date.getDay()],
    plannedMinutes: units.reduce((sum, unit) => sum + effectiveMinutes(unit), 0),
    phaseId,
    phaseTitle: info.title,
    kind: "study",
    note: "Aulas filtradas individualmente (aula por aula) da grade oficial da Udemy. Assista apenas às aulas listadas neste dia.",
    sections: [...sectionMap].map(([title, tasks]) => ({ title, tasks })),
    courses: [...courseMap.values()].map(({ unit, tasks }) => ({
      id: slug(unit.courseTitle),
      title: unit.courseTitle,
      url: unit.courseUrl,
      lessons: tasks,
      durationSource: units.some((item) => item.courseTitle === unit.courseTitle && item.estimated) ? "estimativa" : "catalogo",
    })),
    _units: units,
  });
  dayNumber += 1;
}

function addProject(entry) {
  const [phaseId, , projectSlug, projectDays, title] = entry;
  for (let index = 0; index < projectDays; index += 1) {
    const date = consumeDate();
    const minutes = targetMinutesForDay(dayNumber);
    const isLastDay = index === projectDays - 1;
    const step = isLastDay ? "Documentação final executiva (PT/EN) e publicação no GitHub e LinkedIn" : projectSteps[index] ?? `Execução prática — Etapa ${index + 1}`;
    const task = {
      id: `projeto-${projectSlug}-${String(index + 1).padStart(2, "0")}`,
      label: `Etapa ${index + 1}/${projectDays}: ${step} — ${formatHourLabel(minutes)}`,
      kind: "entrega",
      durationMinutes: minutes,
    };
    days.push({
      id: `dia-${String(dayNumber).padStart(3, "0")}`,
      dayNumber,
      date: dateKey(date),
      weekday: weekdays[date.getDay()],
      plannedMinutes: minutes,
      phaseId,
      phaseTitle: phaseInfo[phaseId].title,
      kind: "project",
      projectSlug,
      note: title,
      sections: [{ title: "Projeto de portfólio", tasks: [task] }],
      courses: [],
    });
    dayNumber += 1;
  }
}

function releasePendingProjects() {
  while (pendingProjects.length) addProject(pendingProjects.shift());
}

for (const entry of plan) {
  const [phaseId, kind, key] = entry;
  if (kind === "project") {
    if (studyBuffer.length) pendingProjects.push(entry); else addProject(entry);
    continue;
  }
  const course = catalog.get(key);
  if (!course) throw new Error(`Curso sem grade cadastrada: ${key}`);
  for (const unit of selectedUnits(course)) {
    const target = targetMinutesForDay(dayNumber);
    const currentMinutes = studyBuffer.reduce((sum, item) => sum + effectiveMinutes(item), 0);
    const unitMinutes = effectiveMinutes(unit);
    if (currentMinutes + unitMinutes > target + 7 && currentMinutes >= target - 7) {
      addStudyDay(studyBuffer);
      studyBuffer = [{ ...unit, phaseId }];
      releasePendingProjects();
    } else {
      studyBuffer.push({ ...unit, phaseId });
      if (currentMinutes + unitMinutes >= target) {
        addStudyDay(studyBuffer);
        studyBuffer = [];
        releasePendingProjects();
      }
    }
  }
}

if (studyBuffer.length) {
  const remainingMinutes = studyBuffer.reduce((sum, unit) => sum + effectiveMinutes(unit), 0);
  const tailTarget = targetMinutesForDay(dayNumber);
  const previousDay = days.at(-1);
  if (
    remainingMinutes < tailTarget
    && previousDay?.kind === "study"
    && previousDay.phaseId === studyBuffer[0].phaseId
    && previousDay.plannedMinutes + remainingMinutes <= tailTarget + 60
  ) {
    days.pop();
    dayNumber -= 1;
    cursor = new Date(`${previousDay.date}T12:00:00`);
    addStudyDay([...previousDay._units, ...studyBuffer]);
  } else {
    addStudyDay(studyBuffer);
  }
}
releasePendingProjects();

for (const day of days) delete day._units;

const phaseStats = Object.entries(phaseInfo).map(([id, info]) => {
  const phaseDays = days.filter((day) => day.phaseId === id);
  return {
    id,
    title: info.title,
    priority: info.priority,
    description: info.description,
    start: phaseDays[0]?.date ?? "",
    end: phaseDays.at(-1)?.date ?? "",
    days: phaseDays.length,
  };
});

const totalPlannedMinutes = days.reduce((total, day) => total + day.plannedMinutes, 0);
const totalPlannedHours = Math.round(totalPlannedMinutes / 60);
const projectEndDay = (projectSlug) => days.filter((day) => day.projectSlug === projectSlug).at(-1)?.dayNumber ?? days.length;
const lastDayForCourse = (courseSlug, sectionTitle) => {
  const course = catalog.get(courseSlug);
  if (!course) return undefined;
  return days.filter((day) => {
    const hasCourse = day.courses.some((c) => c.title === course.title);
    if (!hasCourse || !sectionTitle) return hasCourse;
    return day.sections.some((section) => section.title.startsWith(`${course.title} · Seção `) && slug(section.title).endsWith(slug(sectionTitle)));
  }).at(-1)?.dayNumber;
};

const skillDefinitions = [
  ["Python Avançado, Closures & Generators", "python-3-do-zero-ao-avancado", "Python Intermediário - Funções, Dicionários, Módulos, Programação Funcional e +", "Closures, decorators, generators, iterators e tratamento avançado de exceções dominados."],
  ["Programação Orientada a Objetos (POO)", "python-3-do-zero-ao-avancado", "Introdução à Programação Orientada a Objetos em Python - POO (Classes)", "Encapsulamento, herança, polimorfismo, composição e dunder methods em Python concluídos."],
  ["Concorrência, Threads & Manipulação de PDFs/JSON", "python-3-do-zero-ao-avancado", "Módulos Python - os, datetime, sys, json, csv, selenium, pillow e mais", "Automação de sistema, variáveis de ambiente (.env), requisições HTTP, Threads e PyPDF2 concluídos."],
  ["Django & Deploy Linux", "python-3-do-zero-ao-avancado", "Django com Python - Primeiro Deploy (Linux)", "Construção de aplicações web em Django e deploy em servidor Linux concluídos."],
  ["Git, GitHub & Code Review", "git-e-github", null, "Versionamento profissional, branching, resolução de conflitos, rebase e pull requests concluídos."],
  ["Pytest & Testes Automatizados", "domine-pytest", null, "Fixtures, testes parametrizados, markers, mocks e testes de integração em Python dominados."],
  ["FastAPI, Pydantic v2 & APIs Assíncronas", "fastapi-apis-modernas-e-assincronas-com-python", null, "Desenvolvimento de microsserviços REST assíncronos com FastAPI, SQLModel, JWT e NGINX concluído."],
  ["Django REST Framework (DRF)", "criando-apis-rest-com-django-rest-framework-essencial", null, "Construção de APIs corporativas com serialização, permissões e autenticação no Django REST Framework concluída."],
  ["RabbitMQ & Mensageria Assíncrona (AMQP)", "rabbitmq-na-pratica", null, "Arquitetura orientada a eventos com RabbitMQ, Exchanges, Producers/Consumers e Docker concluída."],
  ["Node.js, Express & APIs REST", "curso-de-javascript-moderno-do-basico-ao-avancado", "API REST - JavaScript, Node, Express e SQL (MySQL ou MariaDB)", "Desenvolvimento backend em JavaScript/Node.js com Express, JWT e banco relacional concluído."],
  ["React.js & Hooks", "curso-de-javascript-moderno-do-basico-ao-avancado", "React - Redux - Redux Saga - React Hooks e componentes funcionais - Avançado", "Construção de interfaces reativas com componentes funcionais e React Hooks concluída."],
  ["TypeScript, Generics & SOLID", "curso-de-javascript-moderno-do-basico-ao-avancado", "TypeScript - Princípios SOLID (S.O.L.I.D.)", "Tipagem estática avançada, interfaces, generics e arquitetura limpa SOLID em TypeScript concluídos."],
  ["Next.js & Full-Stack Web", "curso-de-javascript-moderno-do-basico-ao-avancado", "Deploy NextJS + Strapi no Ubuntu Server 20.04", "Desenvolvimento e deploy de frontends modernos com Next.js e TypeScript concluídos."],
  ["PostgreSQL & Modelagem Relacional", "banco-de-dados-sql-postgresql", null, "Modelagem relacional, consultas avançadas, índices e administração em PostgreSQL concluídos."],
  ["SQL Analítico, Window Functions & BigQuery", "curso-completo-sql-para-analise-de-dados", null, "Subqueries, CTEs, Window Functions e consultas em Data Warehouse (Google BigQuery) dominadas."],
  ["Databricks, PySpark, Delta Lake & Unity Catalog", "databricks-developer-sql-python-para-analise-de-dados", null, "Engenharia de dados Lakehouse com PySpark, transações Delta Lake, arquitetura Medallion e Unity Catalog concluída."],
  ["Engenharia de Requisitos & Discovery Técnico (FDE)", "analise-de-requisitos-de-software", null, "Condução de discovery com clientes, elicitação de requisitos, escopo, validação e diagramas de arquitetura concluídos."],
  ["Orquestração n8n, Webhooks & WhatsApp API", "n8n-do-zero-ao-profissional", "Banco de dados Redis", "Automação de processos B2B com n8n self-hosted, webhooks, WhatsApp API e cache Redis concluída."],
  ["Model Context Protocol (MCP) & Multiagentes Low-Code", "n8n-do-zero-ao-profissional", "MCP no n8n", "Orquestração de agentes com base vetorial, múltiplos agentes e protocolo MCP no n8n concluída."],
  ["Processamento de Linguagem Natural (NLP) & Transformers", "formacao-processamento-de-linguagem-natural-nlp", null, "Fundamentos de NLP, spaCy, Deep Learning para texto e arquitetura Transformer (BERT/GPT) concluídos."],
  ["LangChain, Embeddings & Vector Databases (Pinecone)", "lanchain", "RAG: Aplicação de Busca Semântica em Documentos Jurídicos", "Construção de pipelines RAG, embeddings e busca semântica em bancos vetoriais concluída."],
  ["LangGraph & Grafos de Estado para Agentes", "lanchain", "Aplicações Práticas de LangGraph", "Modelagem de agentes cíclicos com controle de estado em LangGraph concluída."],
  ["Prompt Engineering Avançado, Structured Outputs & Function Calling", "langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms", "Aplicações IA com OpenAI", "Few-shot, Chain-of-Thought, saídas estruturadas JSON, Function Calling e assistentes de voz concluídos."],
  ["Roteamento Multi-LLM (OpenAI, Gemini, Mistral, Groq & Ollama)", "langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms", "LLMs Overview - Explorando Algumas LLMs", "Integração e seleção entre modelos proprietários e modelos open-weight locais (DeepSeek/Llama via Ollama) concluídas."],
  ["LlamaIndex & Integração de LLMs com Bancos de Dados", "langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms", "LlamaIndex - Integração de Banco de Dados", "Construção de Query Engines, agentes ReAct e RAG conectado a bancos de dados com LlamaIndex concluída."],
  ["Agent Harness, Guardrails, Observabilidade & Protocolo A2A", "agentic-ai-formacao-completa", null, "Context engineering, Agent Skills, Guardrails, supervisão humana (HITL), controle de custos, MCP e protocolo A2A concluídos."],
  ["IDP (Extração Documental), Qdrant, NL2SQL & Visão Multimodal", "llms-e-agentes-de-ia-para-empresas-e-negocios", null, "Parsing de documentos para JSON, busca vetorial no Qdrant, agentes Text-to-SQL (NL2SQL) em LangGraph e VLMs concluídos."],
  ["MLOps & Rastreamento com MLflow", "mlops-da-ciencia-de-dados-a-operacao", null, "Ciclo de vida de modelos, rastreamento de experimentos e registro com MLflow concluídos."],
  ["Docker, Docker Compose & Kubernetes", "docker-para-desenvolvedores-com-docker-swarm-e-kubernetes", null, "Containerização multi-stage, redes, volumes, Docker Compose e orquestração com Kubernetes concluídos."],
  ["CI/CD com GitHub Actions & DevSecOps para Python", "github-actions-guia-completo-do-zero-ao-deploy", null, "Pipelines automatizadas de CI/CD com GitHub Actions, Secrets, multi-ambiente, lint, Pytest e scan de segurança concluídas."],
  ["AWS Cloud Architecture, ECS Fargate, IAM, S3, WAF & CloudWatch", "aws-na-pratica", null, "Infraestrutura cloud-native na AWS: IAM, VPC, EC2, ALB, S3 Vectors, CloudWatch, WAF e deploy de containers no Amazon ECS Fargate concluídos."],
];

const linkedinSkillMilestones = skillDefinitions.map(([skill, courseSlug, section, evidence]) => ({
  id: `linkedin-skill-${slug(skill)}`,
  afterDay: lastDayForCourse(courseSlug, section),
  skill,
  evidence,
})).filter((milestone) => milestone.afterDay);

const careerMilestones = [
  {
    id: "m0",
    afterDay: 0,
    title: "Marco 0 · Reposicionamento Imediato (Aplicar Hoje)",
    rationale: "Conecta sua experiência real em operações críticas/NOC e Engenharia de Software ao foco em Engenharia de IA Aplicada, Automação e Sistemas em Produção, sem inventar senioridade.",
    linkedinTitle: "Analista de Redes & Operações Críticas (NOC) | Engenharia de Software | Python, SQL, Automação & IA Aplicada",
    linkedinAbout: "Atuo em operações de telecomunicações como Analista de Redes e Comunicação de Dados em ambiente NOC, monitorando infraestrutura crítica, indicadores de disponibilidade (SLAs), análise de causa raiz e resposta a incidentes em tempo real.\n\nCurso Engenharia de Software e direciono minha especialização prática para Engenharia de IA Aplicada e Forward Deployed Engineering (FDE) — unindo minha vivência real em operação de missão crítica com desenvolvimento de software (Python, SQL, APIs REST e automação de processos) para construir soluções que saem do protótipo e rodam com confiabilidade em produção.\n\nDesenvolvo sistemas integrando Python, FastAPI, bancos de dados relacionais (PostgreSQL/SQL), fluxos automatizados e modelos de linguagem (LLMs), sempre com foco em código testável, governança, observabilidade e impacto operacional mensurável.\n\nFoco de atuação: Engenharia de IA Aplicada (Applied AI), Forward Deployed Engineering (FDE), Automação de Processos B2B, Integração de Sistemas & APIs, Arquitetura RAG e Agentes Inteligentes.",
  },
  {
    id: "m1",
    afterDay: projectEndDay("gateway-webhooks"),
    title: "Marco 1 · Engenharia Backend, Filas Assíncronas & Multi-LLM Gateway",
    rationale: "Projeto 1A concluído: AI Gateway em FastAPI + Django DRF + RabbitMQ/Redis + React/Next.js + Pytest publicado no GitHub.",
    linkedinTitle: "Software & AI Integration Engineer em formação | Python, FastAPI, Django, TypeScript, RabbitMQ & Multi-LLM APIs",
    linkedinAbout: "Atuo em operações de infraestrutura crítica (NOC) e curso Engenharia de Software, com foco prático no desenvolvimento de backends resilientes, integrações corporativas e sistemas de Inteligência Artificial Aplicada em produção.\n\nExperiência prática na construção de microsserviços assíncronos e gateways de IA utilizando Python (FastAPI, Django REST Framework, Pydantic v2, Asyncio), filas de mensageria (RabbitMQ, Redis, Dead-Letter Queues), interfaces operacionais em TypeScript (React / Next.js) e testes automatizados com Pytest.\n\nProjetos recentes incluem roteamento multi-LLM com fallback automático entre provedores, controle de idempotência, streaming em tempo real via Server-Sent Events (SSE) e controle de custos por token.\n\nStack principal: Python, FastAPI, Django DRF, TypeScript, React/Next.js, RabbitMQ, Redis, Pytest, Git e Operações Críticas.",
  },
  {
    id: "m2",
    afterDay: projectEndDay("orquestrador-n8n"),
    title: "Marco 2 · Discovery FDE, Dados (PostgreSQL/Databricks) & Automação B2B",
    rationale: "Projeto 2A concluído: Pipeline Lakehouse (Databricks/PostgreSQL) + Orquestrador Omnichannel B2B (n8n + WhatsApp + DRF) com cálculo de ROI entregue.",
    linkedinTitle: "Forward Deployed & AI Automation Engineer em formação | Python, FastAPI, PostgreSQL, Databricks, n8n & Integrações B2B",
    linkedinAbout: "Engenheiro de Software em formação com experiência real em operações de missão crítica (NOC), focado em Forward Deployed Engineering (FDE), Engenharia de IA Aplicada e Automação de Processos Corporativos.\n\nAtuo na ponte entre operação de negócio e engenharia de produção: conduzo o mapeamento de processos (Discovery), modelo bancos de dados relacionais e analíticos (PostgreSQL, SQL avançado com Window Functions, Databricks / PySpark / Delta Lake) e implemento arquiteturas híbridas combinando código puro (Python, FastAPI, Django DRF) e orquestração low-code (n8n, Webhooks, Redis, WhatsApp API) com transbordo humano (Human-in-the-Loop) e medição de ROI.\n\nStack principal: Python, FastAPI, Django DRF, TypeScript/Next.js, PostgreSQL, Databricks (PySpark/Delta Lake), n8n, RabbitMQ, Redis e Pytest.",
  },
  {
    id: "m3",
    afterDay: projectEndDay("rag-multitenant"),
    title: "Marco 3 · IDP (Processamento Documental) & RAG Híbrido Multi-Tenant com RBAC",
    rationale: "Projeto 3A concluído: Motor IDP e RAG Híbrido (BM25 + pgvector/Qdrant + Reranking) com segurança RBAC e métricas Recall@k/MRR demonstradas.",
    linkedinTitle: "Applied AI & Forward Deployed Engineer (Jr) | Python, FastAPI, LLMs, RAG Híbrido, IDP, PostgreSQL (pgvector) & RBAC",
    linkedinAbout: "Atuo na interseção entre Engenharia de Software, Dados e Inteligência Artificial Aplicada (perfil Forward Deployed Engineer), apoiado por experiência sólida em operação de infraestrutura crítica e SLAs rigorosos.\n\nConstruo soluções de IA Generativa preparadas para produção corporativa, com domínio prático em Processamento Inteligente de Documentos (IDP), arquiteturas de Retrieval-Augmented Generation (RAG Híbrido combinando busca lexical BM25 + busca vetorial em PostgreSQL pgvector / Qdrant + Cross-Encoder Reranking), isolamento de dados Multi-Tenant com controle de acesso por cargo (RBAC) e avaliação quantitativa de recuperação (Recall@k, MRR, nDCG).\n\nStack principal: Python (FastAPI, Django DRF, Pydantic, Pytest), LangChain, LlamaIndex, PostgreSQL (pgvector), Databricks, TypeScript/Next.js, RabbitMQ, Redis e n8n.",
  },
  {
    id: "m4",
    afterDay: projectEndDay("enxame-agentes"),
    title: "Marco 4 · Harness Engineering, Sistemas Multiagentes (LangGraph) & Protocolo MCP",
    rationale: "Projeto 4A concluído: Agent Harness em LangGraph com servidores MCP próprios, NL2SQL seguro e checkpoint Human-in-the-Loop publicado.",
    linkedinTitle: "Applied AI & Forward Deployed Engineer | Python, FastAPI, LangGraph, MCP, Multi-Agent Systems, RAG Híbrido & NL2SQL",
    linkedinAbout: "Engenheiro de IA Aplicada e Forward Deployed Engineer com background em operações críticas de telecomunicações e Engenharia de Software. Especializado em tirar projetos de IA Generativa do estágio de protótipo e colocá-los para operar com segurança em fluxos reais de negócio.\n\nDesenvolvo arquiteturas de Agent Harness e sistemas multiagentes utilizando LangGraph, LangChain e LlamaIndex, integrando ferramentas corporativas e bancos de dados via Model Context Protocol (MCP) e Text-to-SQL (NL2SQL read-only). Implemento controles determinísticos de execução (limites de loop, orçamento de tokens, roteamento entre modelos proprietários e open-weight) e fluxos Human-in-the-Loop com trilha completa de auditoria.\n\nStack principal: Python, FastAPI, LangGraph, LangChain, LlamaIndex, MCP, PostgreSQL (pgvector), Qdrant, Databricks, TypeScript/React, RabbitMQ e Redis.",
  },
  {
    id: "m5",
    afterDay: projectEndDay("evals-guardrails"),
    title: "Marco 5 · LLMOps, Engenharia de Avaliação (Evals), Guardrails OWASP & Langfuse",
    rationale: "Projeto 5A concluído: Suite de Evals (Golden Datasets + LLM-as-a-Judge), Guardrails OWASP LLM / LGPD e observabilidade com Langfuse/OpenTelemetry.",
    linkedinTitle: "Applied AI & Forward Deployed Engineer | Python, FastAPI, LangGraph, MCP, RAG, LLMOps, Evals & AI Security (OWASP/LGPD)",
    linkedinAbout: "Applied AI & Forward Deployed Engineer focado em confiabilidade, segurança e operação contínua (Dia 2) de sistemas baseados em LLMs e Agentes Autônomos.\n\nCombino engenharia backend full-stack (Python, FastAPI, Django DRF, TypeScript/Next.js, PostgreSQL, RabbitMQ) com práticas avançadas de LLMOps: construção de Golden Datasets, pipelines de avaliação automatizada (LLM-as-a-Judge, Groundedness, Recall@k, MRR), instrumentação de observabilidade e tracing em produção (Langfuse / OpenTelemetry), otimização de latência/custo e implementação de Guardrails de segurança alinhados ao OWASP LLM Top 10 e à LGPD/GDPR (bloqueio de Prompt Injection e mascaramento automático de PII).\n\nStack principal: Python, FastAPI, LangGraph, LangChain, LlamaIndex, MCP, Langfuse, OpenTelemetry, Pytest, PostgreSQL (pgvector), Qdrant e Databricks.",
  },
  {
    id: "m6",
    afterDay: projectEndDay("enterprise-deploy-aws"),
    title: "Marco 6 · Formação Completa: FDE & Applied AI Engineer Cloud-Native (AWS & CI/CD)",
    rationale: `Projeto 6A (Capstone) e todos os ${days.length} dias úteis concluídos: Plataforma completa conteinerizada (Docker/K8s) com CI/CD e Eval Gate no GitHub Actions implantada na AWS (ECS Fargate).`,
    linkedinTitle: "Forward Deployed AI Engineer (FDE) | Applied AI Engineer | Python, FastAPI, LangGraph, MCP, RAG, LLMOps, Docker & AWS",
    linkedinAbout: "Forward Deployed AI Engineer (FDE) e Engenheiro de IA Aplicada com vivência real em operações de missão crítica (NOC) e formação em Engenharia de Software. Especialista em traduzir processos de negócio complexos em sistemas agênticos, pipelines de dados e arquiteturas RAG que operam em produção com segurança, observabilidade e ROI comprovado.\n\nO que entrego de ponta a ponta:\n• Discovery Técnico & Arquitetura FDE: mapeamento de processos, decisão entre automação determinística vs. IA probabilística, especificações técnicas (ADRs) e mensuração de impacto financeiro (ROI).\n• Engenharia de IA, RAG & IDP: ingestão documental complexa, busca híbrida (BM25 + pgvector/Qdrant), Cross-Encoder Reranking, isolamento Multi-Tenant com RBAC e consultas Text-to-SQL (NL2SQL).\n• Harness Engineering & Sistemas Multiagentes: orquestração com LangGraph, desenvolvimento de servidores Model Context Protocol (MCP), roteamento multi-LLM (OpenAI, Anthropic, Gemini, Groq, Ollama) e fluxos Human-in-the-Loop.\n• LLMOps, Segurança & Cloud AWS: suítes de testes e avaliação contínua (Pytest, Golden Datasets, LLM-as-a-Judge) integradas ao CI/CD (GitHub Actions), Guardrails OWASP LLM / LGPD, tracing com Langfuse/OpenTelemetry e deploy conteinerizado (Docker, Kubernetes, AWS ECS Fargate, ECR, S3, IAM, WAF e CloudWatch).",
  },
];

const careerPosts = [
  {
    id: "post-python-poo",
    afterDay: lastDayForCourse("python-3-do-zero-ao-avancado"),
    title: "De scripts soltos para Engenharia de Software em Python",
    hook: "Sair de 'escrever scripts em Python' para construir código pronto para produção muda tudo na forma como você resolve problemas.",
    visualTip: "Mostre um print comparando um código bagunçado vs. uma classe limpa com Type Hints, tratamento de exceções e variáveis no .env.",
    outline: [
      "O erro comum de quem começa em IA: focar em prompt e esquecer POO, tipagem e tratamento de erros.",
      "3 recursos de Python que mais fizeram diferença na minha transição do NOC para Engenharia de IA (Decorators, Generators e Type Hints).",
      "Link do repositório público de estudos e próximo passo: Pytest e FastAPI.",
    ],
    copyText: "Sair de 'escrever scripts em Python' para construir código pronto para produção muda tudo na forma como você resolve problemas.\n\nNos últimos dias fechei a base avançada de Python focada em Engenharia de Software (POO, Decorators, Generators, Type Hints, concorrência e deploy Linux).\n\nQuem trabalha em operação crítica (NOC) sabe: código sem tratamento de exceção e sem estrutura quebra na primeira sexta-feira à noite.\n\nPróximo passo da jornada: testes automatizados com Pytest e APIs assíncronas com FastAPI.\n\n#Python #EngenhariaDeSoftware #AIApplied #BuildInPublic",
  },
  {
    id: "post-fastapi-pytest",
    afterDay: lastDayForCourse("fastapi-apis-modernas-e-assincronas-com-python"),
    title: "Por que FastAPI + Pydantic v2 + Pytest são a base das APIs de IA",
    hook: "Testei construir uma API assíncrona em FastAPI com validação estrita no Pydantic e testes no Pytest — e entendi por que quase toda vaga de AI Engineer pede essa dupla.",
    visualTip: "Grave um vídeo curto de 20s mostrando a documentação Swagger/OpenAPI rodando + o terminal com todos os testes do Pytest passando em verde.",
    outline: [
      "Como contratos rígidos (Pydantic) evitam dados quebrados antes mesmo de chegar na lógica de negócio ou na LLM.",
      "Diferença prática entre chamadas síncronas bloqueantes e endpoints assíncronos em FastAPI.",
      "Por que testar APIs com Pytest desde o início reduz retrabalho.",
    ],
    copyText: "Construí minha primeira API assíncrona em FastAPI com validação estrita no Pydantic, autenticação JWT e suíte automatizada no Pytest.\n\nO que ficou claro na prática:\n1. Contratos de dados rigorosos evitam 80% dos bugs de integração antes de ir para produção.\n2. Testes automatizados no Pytest dão confiança para refatorar sem medo de quebrar rotas existentes.\n3. Documentação automática OpenAPI acelera muito a integração com outros times.\n\nSeguindo firme na trilha de Engenharia de IA Aplicada (FDE). Próximo passo: Django REST Framework e filas com RabbitMQ.\n\n#FastAPI #Python #Pytest #Backend #AIEngineering",
  },
  {
    id: "post-drf-rabbitmq",
    afterDay: lastDayForCourse("rabbitmq-na-pratica"),
    title: "1º Ciclo de Backend: APIs (FastAPI + DRF) e Filas Assíncronas com RabbitMQ",
    hook: "Concluí o primeiro grande ciclo de estudos na transição para Engenharia de IA e Backend — e entendi na prática o papel das filas assíncronas em sistemas reais.",
    visualTip: "Mostre um print da interface web do RabbitMQ (Exchanges e Queues) rodando no Docker com mensagens sendo produzidas e consumidas.",
    outline: [
      "O que muda quando você desacopla tarefas pesadas usando RabbitMQ (Exchanges Direct/Topic/Fanout) em vez de travar a requisição HTTP.",
      "Comparativo prático rápido entre FastAPI e Django REST Framework.",
      "Abertura oficial da busca por desafios e troca de ideias com recrutadores/devs Python.",
    ],
    copyText: "Concluí o primeiro grande ciclo da minha formação em Engenharia de Software para IA Aplicada.\n\nNessa etapa consolidei:\n• Python avançado, POO e Pytest\n• APIs modernas com FastAPI e Django REST Framework (DRF)\n• Mensageria assíncrona com RabbitMQ + Docker\n\nQuando uma aplicação precisa processar documentos ou chamar LLMs em escala, travar a requisição HTTP não escala — filas assíncronas com retries e controle de falhas são o que separa protótipo de produção.\n\nCódigo no GitHub e próximo passo: TypeScript, React/Next.js e meu primeiro grande sistema de portfólio.\n\n#Python #RabbitMQ #FastAPI #Django #EngenhariaDeSoftware",
  },
  {
    id: "post-fullstack-ts",
    afterDay: lastDayForCourse("curso-de-javascript-moderno-do-basico-ao-avancado"),
    title: "Por que um Engenheiro de IA / FDE também precisa dominar TypeScript e React/Next.js",
    hook: "Um modelo de IA sem uma interface operacional clara vira apenas um script no terminal que ninguém na empresa usa.",
    visualTip: "Print de uma tela limpa em React/Next.js + TypeScript consumindo uma API REST.",
    outline: [
      "O perfil Forward Deployed Engineer (FDE) exige autonomia para entregar do backend à interface do operador.",
      "Como TypeScript + SOLID + Jest trazem a mesma previsibilidade que o Pydantic/Pytest trazem no Python.",
      "Anúncio: nos próximos 10 dias vou construir e publicar meu Projeto 1A (Enterprise AI Gateway).",
    ],
    copyText: "Um sistema de IA sem uma interface clara para quem opera o negócio raramente sai da fase de teste.\n\nFechei o módulo de JavaScript/TypeScript, Node.js, React e Next.js (com princípios SOLID e testes no Jest) justamente para conseguir construir interfaces operacionais reais sobre backends em Python.\n\nNos próximos dias começo a construir meu primeiro sistema completo de portfólio: um Enterprise AI Gateway com FastAPI, RabbitMQ, fallback entre LLMs e dashboard em Next.js/TypeScript.\n\n#TypeScript #NextJS #React #FullStack #AIEngineer",
  },
  {
    id: "post-projeto-1a",
    afterDay: projectEndDay("gateway-webhooks"),
    title: "Entrega do Projeto 1A: Enterprise AI Gateway com Multi-LLM Fallback e Filas DLQ",
    hook: "O que acontece com o seu produto de IA quando a API da OpenAI cai ou dá timeout em horário de pico? Eu construí um Gateway para resolver exatamente isso.",
    visualTip: "Vídeo curto (30–45s) derrubando o provedor primário simulado e mostrando o failover automático para o provedor secundário + streaming SSE no painel Next.js.",
    outline: [
      "Arquitetura: FastAPI + Pydantic v2 + Redis (idempotência) + RabbitMQ (retries + Dead-Letter Queue) + Next.js/TS.",
      "Resultado prático: failover em < 400ms, zero webhooks duplicados e 100% testado com Pytest e mocks.",
      "Link do repositório no GitHub com ADR-001 (Architecture Decision Record) e aviso transparente de dados sintéticos.",
    ],
    copyText: "O que acontece com uma operação de IA quando o provedor primário de LLM dá timeout ou retorna 503?\n\nAcabei de publicar o Projeto 1A do meu portfólio: um Enterprise AI Gateway & Async Event Router pensado para produção real.\n\nO que ele resolve:\n• Validação estrita de contratos com FastAPI + Pydantic v2\n• Idempotência via Redis para nunca processar o mesmo webhook duas vezes\n• Filas no RabbitMQ com retries exponenciais e Dead-Letter Queue (DLQ)\n• Roteamento Multi-LLM com fallback automático e streaming SSE em tempo real\n• Painel operacional em Next.js + TypeScript e 100% coberto por Pytest (com mocks)\n\nDocumentei as decisões técnicas em um ADR-001 no repositório (usando base 100% sintética).\n\nLink do GitHub nos comentários!\n\n#FastAPI #Python #RabbitMQ #AIEngineering #ForwardDeployedEngineer",
  },
  {
    id: "post-dados-databricks",
    afterDay: lastDayForCourse("databricks-developer-sql-python-para-analise-de-dados"),
    title: "Sem dados confiáveis, IA só acelera erros: PostgreSQL, Window Functions e Databricks",
    hook: "Muita gente quer começar direto em agentes de IA, mas metade dos problemas em empresas reais se resolve com uma boa query SQL e um pipeline de dados limpo.",
    visualTip: "Diagrama simples da Arquitetura Medallion (Bronze -> Silver -> Gold) + um trecho de query com Window Function no PostgreSQL.",
    outline: [
      "A lição que aparece em quase toda vaga de FDE: saber quando a resposta é SQL/Databricks e não uma LLM.",
      "Como PostgreSQL, BigQuery, PySpark, Delta Lake e Unity Catalog estruturam a base de verdade antes da IA entrar.",
      "Próximo passo: Discovery técnico, requisitos de negócio e automação omnichannel.",
    ],
    copyText: "Um dos maiores aprendizados analisando vagas de Forward Deployed Engineer (FDE) é saber quando NÃO usar um banco vetorial — e sim SQL puro e dados bem governados.\n\nConcluí a trilha de dados corporativos:\n• Modelagem e consultas avançadas em PostgreSQL (CTEs e Window Functions)\n• Consultas analíticas em BigQuery\n• Engenharia Lakehouse com Databricks, PySpark, Delta Lake, Unity Catalog e camadas Bronze/Silver/Gold\n\nIA em produção só é confiável quando a camada de dados por baixo dela é auditável.\n\n#PostgreSQL #SQL #Databricks #PySpark #DataEngineering #FDE",
  },
  {
    id: "post-n8n-discovery",
    afterDay: lastDayForCourse("n8n-do-zero-ao-profissional"),
    title: "Discovery FDE + Low-Code (n8n) + Código: como escolher a ferramenta certa sem hype",
    hook: "Em campo com clientes reais, a pergunta nunca é 'qual ferramenta está na moda', mas 'o que entrega ROI seguro mais rápido sem criar dívida técnica'.",
    visualTip: "Print de um workflow limpo no n8n conectado a Redis, Webhook e API própria, com nó de tratamento de erro global.",
    outline: [
      "Como o levantamento de requisitos (AS-IS -> TO-BE) evita automatizar um processo quebrado.",
      "Quando usar n8n/WhatsApp/Redis para validar rápido e quando descer para APIs Python (Django/FastAPI).",
      "Conexão de agentes no n8n com MCP e preparação para o Projeto 2A.",
    ],
    copyText: "Automatizar um processo bagunçado só faz o erro acontecer mais rápido.\n\nFinalizei a trilha de Engenharia de Requisitos (Discovery) + Orquestração avançada no n8n self-hosted (Webhooks, WhatsApp API, Redis, RAG visual e MCP).\n\nO padrão que funciona de verdade no B2B é híbrido:\n• Regras de negócio, auditoria e permissões ficam em código testável (Python/PostgreSQL)\n• Orquestração de canais, prototipagem rápida e alertas usam low-code bem governado com fallback humano.\n\nPróximo passo: colocar tudo junto no Projeto 2A.\n\n#n8n #AutomacaoB2B #FDE #Discovery #AIEngineering",
  },
  {
    id: "post-projeto-2a",
    afterDay: projectEndDay("orquestrador-n8n"),
    title: "Entrega do Projeto 2A: Automação B2B Omnichannel, Databricks/SQL & Cálculo de ROI",
    hook: "Projetos de IA não são medidos pelo número de nós no workflow — são medidos por horas poupadas, redução de SLA e segurança operacional.",
    visualTip: "Fluxo completo (Diagrama + tela do painel/PostgreSQL mostrando a view de ROI e um caso sendo escalado para humano).",
    outline: [
      "Como combinei Django REST Framework + PostgreSQL (Window Functions) + camadas Bronze/Silver/Gold + n8n + WhatsApp + Redis.",
      "Regras determinísticas de corte: acima de determinado valor financeiro ou baixa confiança, o fluxo transfere automaticamente para revisão humana.",
      "Documento de Discovery + cálculo transparente de ROI no repositório GitHub.",
    ],
    copyText: "Acabei de entregar o Projeto 2A do meu portfólio de Forward Deployed Engineering (FDE): um Motor de Automação B2B Omnichannel com cálculo real de SLA e ROI.\n\nArquitetura entregue (dados 100% sintéticos):\n• Discovery documentado (AS-IS -> TO-BE) e critérios de homologação (UAT)\n• Backend corporativo em Django REST Framework + PostgreSQL (com views de ROI usando Window Functions)\n• Pipeline analítico no padrão Medallion (Bronze, Silver e Gold)\n• Orquestração via n8n + Redis + WhatsApp com fallback determinístico para atendente humano em casos críticos\n\nRepositório completo e estudo de caso nos comentários.\n\n#FDE #Django #PostgreSQL #n8n #ROI #AIAutomation",
  },
  {
    id: "post-llm-llamaindex",
    afterDay: lastDayForCourse("langchain-desenvolva-agentes-e-aplicacoes-ia-com-llms"),
    title: "Além do ChatGPT: Multi-LLM (GPT, Gemini, Groq), Ollama local, LangChain e LlamaIndex",
    hook: "Empresas sérias raramente ficam presas a um único modelo de IA — escolher entre custo, latência e privacidade é trabalho de engenharia.",
    visualTip: "Print comparando uma mesma tarefa rodando via API (OpenAI/Gemini/Groq) e localmente com DeepSeek no Ollama.",
    outline: [
      "Quando faz sentido usar modelos proprietários vs. modelos open-weight locais (Ollama/DeepSeek) por privacidade e custo.",
      "Diferenças práticas entre LangChain (LCEL/Tools) e LlamaIndex (Query Engines/RAG sobre dados).",
      "Preparação para o Projeto 3A: IDP + RAG Híbrido com RBAC.",
    ],
    copyText: "Um erro clássico em projetos de IA corporativa é usar o modelo mais caro para toda e qualquer tarefa.\n\nFechei a trilha profunda de NLP/Transformers, Engenharia de Prompt em produção, LangChain (LCEL), LlamaIndex, Groq, Hugging Face e modelos open-weight rodando localmente via Ollama.\n\nNa prática, cada camada pede uma estratégia: classificação rápida em modelos menores/locais, síntese complexa em modelos frontier e sempre saídas estruturadas (Structured Outputs) validadas em código.\n\nAgora entro na construção do Projeto 3A: IDP e RAG Híbrido Multi-Tenant com controle de acesso RBAC.\n\n#LLM #LangChain #LlamaIndex #Ollama #RAG #AppliedAI",
  },
  {
    id: "post-projeto-3a",
    afterDay: projectEndDay("rag-multitenant"),
    title: "Entrega do Projeto 3A: Por que RAG ingênuo falha em produção (e como fiz com Hybrid Search + RBAC)",
    hook: "Busca vetorial pura funciona bem em demos, mas erra feio quando o usuário busca um código exato de cláusula ou SKU — e vaza dados se não houver filtro RBAC no banco.",
    visualTip: "Tabela comparativa de métricas (Recall@5, MRR, nDCG) entre Busca Vetorial Pura vs. Busca Híbrida (BM25 + pgvector) + Cross-Encoder Reranking.",
    outline: [
      "Extração estruturada de tabelas e cláusulas de documentos complexos (IDP) com citações obrigatórias [doc_id, página].",
      "Chunking Parent-Child + Busca Híbrida (BM25 + pgvector/Qdrant) + Reranking.",
      "Segurança Multi-Tenant & RBAC: teste de bloqueio garantindo 0% de vazamento entre perfis de acesso.",
    ],
    copyText: "Por que tanto projeto de RAG morre antes de ir para produção?\n\nPor 3 motivos clássicos: busca vetorial pura erra códigos exatos (SKUs/cláusulas), chunks mal feitos quebram tabelas e falta controle de permissão por cargo (RBAC).\n\nNo Projeto 3A do meu portfólio construí uma Plataforma IDP & RAG Híbrido Multi-Tenant resolvendo os três:\n• Parsing documental preservando tabelas e citações literais (documento + página)\n• Chunking Parent-Child + Busca Híbrida (BM25 lexical + pgvector/Qdrant) + Cross-Encoder Reranking\n• Filtro obrigatório de tenant_id e cargo (RBAC) direto na consulta do banco\n• Benchmark reproduzível medindo Recall@5, MRR e nDCG (0% de vazamento nos testes de segurança)\n\nCódigo e estudo comparativo no GitHub!\n\n#RAG #HybridSearch #pgvector #IDP #AppliedAI #Security",
  },
  {
    id: "post-agentic-nl2sql",
    afterDay: lastDayForCourse("llms-e-agentes-de-ia-para-empresas-e-negocios"),
    title: "Harness Engineering, MCP e NL2SQL: dando ferramentas reais (e limites) aos agentes",
    hook: "Autonomia sem trilhos em um agente de IA não é inovação — é risco operacional. O segredo está no Agent Harness.",
    visualTip: "Diagrama do fluxo de decisão de um agente no LangGraph escolhendo entre SQL (NL2SQL) e RAG, com camada de Guardrails.",
    outline: [
      "O que aprendi sobre Context Engineering, Agent Skills, protocolo MCP e interoperabilidade A2A.",
      "Como o padrão NL2SQL no LangGraph responde perguntas quantitativas exatas sem deixar a LLM 'chutar' números.",
      "Próximo passo: Projeto 4A com servidor MCP próprio e aprovação Human-in-the-Loop.",
    ],
    copyText: "Dar acesso irrestrito a um agente de IA em uma empresa é receita para incidente.\n\nConcluí a formação em Agentic AI (Context Engineering, Guardrails, MCP, protocolo A2A e avaliação de trajetória) + 6 cases corporativos com Qdrant, agentes financeiros ReAct, NL2SQL em LangGraph e visão multimodal.\n\nO conceito mais valioso desse ciclo é Harness Engineering: cercar um modelo probabilístico com controles determinísticos (limites de passos, orçamento de tokens, SQL read-only e aprovação humana).\n\nAgora partindo para o código do Projeto 4A!\n\n#AgenticAI #LangGraph #MCP #NL2SQL #HarnessEngineering",
  },
  {
    id: "post-projeto-4a",
    afterDay: projectEndDay("enxame-agentes"),
    title: "Entrega do Projeto 4A: Agent Harness em LangGraph, Servidores MCP & Human-in-the-Loop",
    hook: "Construí um sistema multiagente que audita faturas via SQL e contratos, usa servidores MCP próprios e PAUSA sozinho pedindo aprovação humana antes de qualquer ação acima da alçada.",
    visualTip: "Vídeo curto de 40s mostrando o grafo LangGraph pausando no checkpoint Human-in-the-Loop, o supervisor aprovando na tela e a retomada com trilha de auditoria.",
    outline: [
      "Servidores MCP customizados expondo ferramenta NL2SQL read-only (bloqueando DROP/DELETE/UPDATE via validação) e ferramentas de ERP.",
      "Persistência de estado (PostgresSaver/SqliteSaver) + limite rígido de iterações e orçamento de tokens.",
      "Por que Human-in-the-Loop é o que destrava IA em setores regulados (bancos, seguradoras e saúde).",
    ],
    copyText: "Como colocar agentes autônomos em fluxos financeiros sem medo de decisões destrutivas?\n\nAcabei de publicar o Projeto 4A: um Agent Harness Corporativo com LangGraph, Model Context Protocol (MCP) e Human-in-the-Loop.\n\nDestaques técnicos:\n• Servidores MCP próprios expondo consultas SQL (NL2SQL read-only com bloqueio determinístico de comandos de escrita) e ferramentas de auditoria\n• Roteador de intenção decidindo entre consulta SQL exata e busca documental\n• Persistência de estado permitindo pausar execuções de alto valor e só retomar após aprovação humana registrada em trilha de auditoria\n• Controle rígido de recursion_limit e orçamento de tokens por execução\n\nCódigo e diagrama do grafo no GitHub!\n\n#LangGraph #MCP #MultiAgent #HumanInTheLoop #FDE #AIEngineering",
  },
  {
    id: "post-projeto-5a",
    afterDay: projectEndDay("evals-guardrails"),
    title: "Entrega do Projeto 5A: O 'Dia 2' da IA — Evals, Guardrails OWASP/LGPD e Langfuse",
    hook: "A maioria dos times testa IA no 'olhômetro'. Mas basta mudar uma frase do prompt para quebrar 15% das respostas em produção sem ninguém notar.",
    visualTip: "Print de um trace completo no Langfuse (custo, latência e passos) + relatório do Golden Dataset e testes bloqueando Prompt Injection.",
    outline: [
      "Golden Dataset com 100 casos reais + LLM-as-a-Judge medindo Groundedness, Relevance e Tool Accuracy.",
      "Guardrails alinhados ao OWASP LLM Top 10: bloqueio de Prompt Injection e mascaramento automático de CPF/cartão/e-mail (LGPD) antes de sair para a API.",
      "Benchmark objetivo comparando Qualidade x Latência x Custo entre 3 modelos.",
    ],
    copyText: "Testar sistemas de IA apenas no 'olhômetro' é o jeito mais rápido de perder a confiança dos usuários em produção.\n\nPubliquei o Projeto 5A do meu portfólio: uma Suite de LLMOps, Evals e Segurança para aplicações agênticas.\n\nO que foi construído:\n• Guardrails OWASP LLM Top 10: bloqueio de Prompt Injection/Jailbreak e mascaramento automático de PII (CPF, e-mail, cartão — LGPD) antes de chamar provedores externos\n• Observabilidade com tracing completo (latência P95, tokens, versão de prompt e custo por execução)\n• Harness de avaliação com Golden Dataset + LLM-as-a-Judge e benchmark comparativo de 3 modelos (Qualidade x Custo x Latência)\n\nConfira o código e os resultados no GitHub!\n\n#LLMOps #Evals #OWASP #LGPD #Langfuse #AIEngineering",
  },
  {
    id: "post-docker-cicd",
    afterDay: lastDayForCourse("github-actions-guia-completo-do-zero-ao-deploy"),
    title: "CI/CD & DevSecOps para IA: Docker, Kubernetes e GitHub Actions",
    hook: "Se o seu projeto de IA só roda no seu notebook, ele ainda não é um produto de engenharia.",
    visualTip: "Print da aba Actions do GitHub com todos os jobs verdes (Lint, Bandit Security Scan, Pytest e Docker Build).",
    outline: [
      "O que muda ao empacotar APIs de IA, PostgreSQL pgvector, Redis e RabbitMQ em Docker Multi-Stage e Kubernetes.",
      "Pipeline automatizada no GitHub Actions validando qualidade de código, vulnerabilidades e testes a cada Pull Request.",
      "Reta final: infraestrutura AWS na prática e Capstone FDE.",
    ],
    copyText: `Colocar um agente para rodar localmente é a parte fácil. Difícil é garantir builds reproduzíveis, segurança e deploy sem dor de cabeça.\n\nConcluí a trilha de Docker Multi-Stage, Docker Compose, Kubernetes e CI/CD com GitHub Actions (incluindo análise de vulnerabilidades de código com Bandit/Safety e gestão segura de Secrets).\n\nAgora entrando na reta final dos ${days.length} dias úteis: arquitetura de produção na AWS (ECS Fargate, IAM, VPC, WAF e CloudWatch) e o Projeto Capstone.\n\n#Docker #Kubernetes #GitHubActions #DevSecOps #CloudNative`,
  },
  {
    id: "post-projeto-6a-capstone",
    afterDay: projectEndDay("enterprise-deploy-aws"),
    title: `${days.length} Dias, ${totalPlannedHours} Horas e 6 Sistemas de Produção: Entrega do Capstone FDE na AWS`,
    hook: `Tracei um plano baseado em 32 vagas reais de Forward Deployed Engineer e Applied AI Engineer (Brasil e Europa). Hoje finalizo o Dia ${days.length} com o 6º sistema rodando na AWS.`,
    visualTip: "Carrossel ou vídeo de 60s mostrando a arquitetura completa na AWS (ECR -> ECS Fargate + ALB + WAF + CloudWatch) e o GitHub Actions bloqueando um PR quando a nota de Eval cai.",
    outline: [
      "O Capstone 6A: CI/CD com AI Eval Quality Gate no GitHub Actions + Docker/K8s + AWS ECS Fargate + IAM Least-Privilege + CloudWatch/FinOps.",
      "Retrospectiva dos 6 sistemas entregues no GitHub (AI Gateway, Automação B2B/Databricks, IDP/RAG Híbrido RBAC, Agent Harness MCP/NL2SQL, Suite LLMOps/OWASP e Deploy AWS).",
      "Aberto para oportunidades como Forward Deployed Engineer (FDE) / Applied AI Engineer e projetos B2B.",
    ],
    copyText: `Dia ${days.length}/${days.length} concluído (${totalPlannedHours} horas líquidas).\n\nQuando decidi migrar minha bagagem de operações críticas (NOC) e Engenharia de Software para Forward Deployed Engineering (FDE) e Engenharia de IA Aplicada, mapeei 32 vagas reais do Brasil e da Europa e construí 6 sistemas completos de produção:\n\n1. Enterprise AI Gateway (FastAPI, RabbitMQ DLQ, Redis, Multi-LLM Fallback, Next.js)\n2. Motor de Automação B2B & Dados (Django DRF, PostgreSQL, Databricks, n8n, WhatsApp, ROI)\n3. Plataforma IDP & RAG Híbrido Multi-Tenant com RBAC (BM25 + pgvector/Qdrant + Reranking)\n4. Agent Harness Corporativo (LangGraph, Servidores MCP, NL2SQL read-only, Human-in-the-Loop)\n5. Suite LLMOps & Segurança (Golden Datasets, LLM-as-a-Judge, OWASP/LGPD, Langfuse)\n6. Deploy Cloud-Native AWS (CI/CD GitHub Actions com AI Eval Gate, Docker, K8s, AWS ECS Fargate, WAF e CloudWatch)\n\nTodos os repositórios, ADRs e estudos de caso estão abertos no meu GitHub. Vamos conversar!\n\n#ForwardDeployedEngineer #AppliedAI #AWS #LangGraph #MCP #BuildInPublic`,
  },
];

const jobMilestones = [
  {
    id: "jobs-m1-backend-treino",
    afterDay: lastDayForCourse("rabbitmq-na-pratica"),
    stageLabel: "1º Desbloqueio · Base Backend & Filas (Modo Treino & Entrada)",
    mode: "Modo Treino + Vagas de Entrada Backend Python",
    roles: [
      "Desenvolvedor Backend Python Júnior",
      "Desenvolvedor de APIs / Integrações Júnior",
      "Analista de Automação de Redes / TI (Python + NOC)",
      "Estágio / Trainee em Engenharia de Software (Python)",
    ],
    booleanSearchBr: '("Desenvolvedor Python" OR "Python Developer" OR "Backend Python" OR "Integrações") AND ("FastAPI" OR "Django" OR "API" OR "REST") AND ("Júnior" OR "Junior" OR "Trainee" OR "Estágio")',
    booleanSearchGlobal: '("Junior Python Developer" OR "Backend Python" OR "Automation Engineer") AND ("FastAPI" OR "Django" OR "REST API") AND ("Remote" OR "LATAM")',
    cvHeadline: "Desenvolvedor Backend Python Júnior | FastAPI, Django REST Framework, Pytest, RabbitMQ & Operações Críticas (NOC)",
    atsKeywords: ["Python", "FastAPI", "Django REST Framework", "Pydantic", "Pytest", "RabbitMQ", "APIs REST", "Git", "GitHub", "Linux", "NOC / SLAs"],
    cvSteps: [
      "Criar versão do currículo (1 página em PDF limpo, sem foto e sem gráficos de barrinha) com o título focado em Backend Python Júnior.",
      "Na experiência atual (NOC), destacar monitoramento de SLAs, análise de incidentes críticos e scripts de automação — traduzindo operação para linguagem de engenharia.",
      "Adicionar seção 'Projetos Técnicos (GitHub)' com as APIs desenvolvidas em FastAPI, Django DRF, testes Pytest e filas RabbitMQ.",
      "Aplicar em 5 a 10 vagas reais esta semana no modo treino para testar taxa de resposta do currículo e mapear perguntas técnicas.",
    ],
    cvBullets: [
      "Desenvolvimento de APIs REST assíncronas em Python utilizando FastAPI, Pydantic e Django REST Framework com autenticação JWT e documentação OpenAPI.",
      "Implementação de mensageria assíncrona com RabbitMQ (protocolo AMQP) e cobertura de testes automatizados utilizando Pytest e Git/GitHub.",
      "Experiência em ambiente corporativo de missão crítica (NOC Telecom), atuando com análise de causa raiz, indicadores de disponibilidade (SLAs) e resposta a incidentes em produção.",
    ],
  },
  {
    id: "jobs-m2-fullstack-gateway",
    afterDay: projectEndDay("gateway-webhooks"),
    stageLabel: "2º Desbloqueio · Entrega do Projeto 1A",
    mode: "Modo Combate: Backend Python, Full-Stack & AI Integrations Jr",
    roles: [
      "Desenvolvedor Backend Python Júnior (Forte)",
      "Desenvolvedor Full-Stack Júnior (Python + TypeScript/React)",
      "Backend Engineer — AI Integrations Júnior",
      "Desenvolvedor Node.js / TypeScript Júnior",
    ],
    booleanSearchBr: '("Backend" OR "Full Stack" OR "Full-Stack" OR "AI Integrations") AND ("Python" OR "FastAPI" OR "Django") AND ("TypeScript" OR "React" OR "Next.js" OR "RabbitMQ" OR "LLM") NOT ("Sênior" OR "Senior")',
    booleanSearchGlobal: '("Junior Backend Engineer" OR "Full Stack Engineer" OR "AI Integration Engineer") AND ("Python" OR "FastAPI") AND ("TypeScript" OR "React" OR "Next.js")',
    cvHeadline: "Desenvolvedor Backend & Full-Stack Júnior | Python (FastAPI/Django), TypeScript, React/Next.js, RabbitMQ & Integrações de IA",
    atsKeywords: ["Python", "FastAPI", "Django DRF", "TypeScript", "React", "Next.js", "Node.js", "RabbitMQ", "Redis", "SSE Streaming", "Pytest", "Jest", "Multi-LLM APIs"],
    cvSteps: [
      "Atualizar o topo do currículo incluindo TypeScript, React/Next.js e o destaque do Projeto 1A com link direto para o GitHub.",
      "Inserir os 3 bullets quantificados do Projeto 1A (failover < 400ms, idempotência no Redis, filas DLQ no RabbitMQ e 100% Pytest).",
      "Validar que o README do Projeto 1A tem diagrama de arquitetura, ADR-001 e instruções claras de execução.",
      "Iniciar candidaturas ativas para vagas remotas no Brasil (Backend Python Jr, Full-Stack Jr e AI Integrations).",
    ],
    cvBullets: [
      "Enterprise AI Gateway (Projeto 1A): Arquitetura full-stack em FastAPI + Pydantic v2 + Next.js/TypeScript com roteamento Multi-LLM (fallback automático < 400ms) e streaming em tempo real via Server-Sent Events (SSE).",
      "Resiliência e Filas Assíncronas: Implementação de idempotência via Redis e processamento assíncrono no RabbitMQ com exponential backoff retry e Dead-Letter Queue (DLQ) para webhooks de alto volume.",
      "Qualidade de Software: Suíte completa de testes unitários e de integração com Pytest (mocks de APIs externas) e Jest, seguindo princípios SOLID e fluxo de Pull Requests no GitHub.",
    ],
  },
  {
    id: "jobs-m3-fde-dados-automacao",
    afterDay: projectEndDay("orquestrador-n8n"),
    stageLabel: "3º Desbloqueio · Entrega do Projeto 2A",
    mode: "Modo Combate: AI Automation, Dados Jr & Junior FDE (App/Automation)",
    roles: [
      "Engenheiro de Automação com IA / AI Automation Engineer",
      "Junior Forward Deployed Engineer (Application / Automation Track)",
      "Consultor Técnico de IA / AI Implementation Engineer",
      "Engenheiro de Dados Júnior (PostgreSQL / Databricks / PySpark)",
    ],
    booleanSearchBr: '("Forward Deployed" OR "AI Automation" OR "Automação com IA" OR "Consultor de IA" OR "Engenheiro de Dados") AND ("Python" OR "n8n" OR "PostgreSQL" OR "Databricks" OR "SQL")',
    booleanSearchGlobal: '("Junior Forward Deployed Engineer" OR "AI Automation Engineer" OR "AI Implementation Engineer") AND ("Python" OR "SQL" OR "n8n" OR "APIs" OR "Databricks")',
    cvHeadline: "Forward Deployed & AI Automation Engineer (Jr) | Python, FastAPI/Django, PostgreSQL, Databricks, n8n & Integrações B2B",
    atsKeywords: ["Forward Deployed Engineer", "AI Automation", "Python", "FastAPI", "Django DRF", "PostgreSQL", "Window Functions", "Databricks", "PySpark", "Delta Lake", "Unity Catalog", "n8n", "WhatsApp API", "Redis", "Discovery & ROI"],
    cvSteps: [
      "Criar duas versões do currículo: Versão A (FDE / Automação IA) e Versão B (Engenharia de Dados Júnior com foco em PostgreSQL/Databricks).",
      "Adicionar o Projeto 2A com foco em resultado de negócio (Discovery AS-IS/TO-BE, redução de SLA, transbordo humano e cálculo de ROI).",
      "Criar a primeira versão do seu Currículo em Inglês (1 página) usando o modelo abaixo para começar a testar vagas LatAm Remote / Europa.",
      "Aplicar para vagas de AI Automation, Junior FDE e Consultor Técnico de IA, além de usar o case 2A nas reuniões da Silex Solutions.",
    ],
    cvBullets: [
      "Motor FDE de Automação B2B & Dados (Projeto 2A): Condução de discovery técnico (AS-IS/TO-BE), API corporativa em Django REST Framework + PostgreSQL (Window Functions) e orquestração omnichannel via n8n, Redis e WhatsApp com fallback humano.",
      "Engenharia de Dados & Lakehouse: Construção de pipeline Medallion (Bronze, Silver e Gold) em Databricks/PySpark/Delta Lake com governança Unity Catalog para cálculo auditável de SLA e ROI operacional.",
      "Ponte entre Negócio e Produção: Definição de critérios determinísticos de risco, documentação de homologação (UAT) e tradução de requisitos operacionais em software confiável.",
    ],
    englishCv: {
      headline: "Junior Forward Deployed & AI Automation Engineer | Python (FastAPI/Django), TypeScript, PostgreSQL, Databricks & B2B Integrations",
      summary: "Software Engineering undergraduate with hands-on background in mission-critical Telecom NOC operations (SLAs, incident response, root-cause analysis). Focused on Forward Deployed Engineering and Applied AI — bridging messy operational workflows and production systems using Python, FastAPI/Django, PostgreSQL, Databricks, TypeScript/Next.js, RabbitMQ, and n8n with measurable ROI.",
      bullets: [
        "Built an end-to-end B2B Automation & Analytics engine (Django REST Framework, PostgreSQL Window Functions, Databricks Medallion pipeline, n8n + Redis + WhatsApp) featuring deterministic risk thresholds and human-in-the-loop escalation.",
        "Architected a resilient Multi-LLM AI Gateway (FastAPI, Pydantic v2, RabbitMQ DLQ, Redis idempotency, Next.js/TypeScript) delivering automatic provider failover (< 400ms), SSE streaming, and 100% Pytest mock coverage.",
        "Operated 24/7 critical network infrastructure in Telecom NOC, translating real-time telemetry and SLA bottlenecks into structured troubleshooting playbooks and operational automation.",
      ],
    },
  },
  {
    id: "jobs-m4-applied-ai-rag",
    afterDay: projectEndDay("rag-multitenant"),
    stageLabel: "4º Desbloqueio · Entrega do Projeto 3A",
    mode: "Modo Combate Total: Applied AI Engineer, GenAI/RAG & Jr FDE (Data Track)",
    roles: [
      "Engenheiro de IA Júnior / Applied AI Engineer",
      "Generative AI Engineer (RAG & LLMs)",
      "Junior Forward Deployed AI Engineer — Data & Retrieval Track",
      "Desenvolvedor de Inteligência Artificial (Python + RAG)",
    ],
    booleanSearchBr: '("Engenheiro de IA" OR "AI Engineer" OR "Applied AI" OR "Generative AI" OR "GenAI") AND ("RAG" OR "LangChain" OR "LlamaIndex" OR "pgvector" OR "Python")',
    booleanSearchGlobal: '("Junior AI Engineer" OR "Applied AI Engineer" OR "Junior Forward Deployed") AND ("RAG" OR "Embeddings" OR "Hybrid Search" OR "LangChain" OR "Python")',
    cvHeadline: "Applied AI & Forward Deployed Engineer (Jr) | Python, FastAPI, LLMs, RAG Híbrido (BM25 + pgvector), IDP & Segurança RBAC",
    atsKeywords: ["Applied AI Engineer", "Generative AI", "LLMs", "RAG Híbrido", "BM25", "pgvector", "Qdrant", "Pinecone", "Cross-Encoder Reranking", "IDP", "RBAC Multi-Tenant", "LangChain", "LlamaIndex", "Structured Outputs", "Recall@k / MRR"],
    cvSteps: [
      "Promover 'Applied AI / RAG Híbrido / IDP / RBAC' para o topo do currículo (agora esse é seu principal diferencial técnico).",
      "Destacar as métricas objetivas do Projeto 3A (Recall@5, MRR, nDCG e 0% de vazamento nos testes de permissão RBAC) — recrutadores de IA filtram por quem sabe medir RAG.",
      "Atualizar o currículo em inglês com o case de Hybrid RAG + RBAC + IDP e aplicar para vagas Júnior/Pleno-início no Brasil e LatAm Remote.",
      "Preparar pitch de 2 minutos explicando por que busca vetorial pura falha em códigos exatos/tabelas e como Hybrid Search + Reranking resolve.",
    ],
    cvBullets: [
      "Plataforma IDP & RAG Híbrido Multi-Tenant (Projeto 3A): Extração estruturada de contratos e tabelas em PDF com citações obrigatórias [doc_id, página], chunking Parent-Child, busca híbrida (BM25 + pgvector/Qdrant) e Cross-Encoder Reranking.",
      "Segurança de Dados em IA (RBAC/ABAC): Implementação de isolamento multi-tenant e filtragem obrigatória por cargo diretamente na consulta vetorial, atingindo 0% de vazamento em testes de acesso cruzado.",
      "Avaliação Quantitativa & Multi-LLM: Benchmark reproduzível de recuperação (Recall@5, MRR, nDCG) e integração multi-provedor com OpenAI, Gemini, Groq, LangChain, LlamaIndex e modelos open-weight locais via Ollama.",
    ],
    englishCv: {
      headline: "Applied AI & Forward Deployed Engineer (Jr) | Python, FastAPI, Hybrid RAG (BM25 + pgvector), IDP, RBAC & Multi-LLM Systems",
      summary: "Applied AI & Forward Deployed Engineer combining Software Engineering, mission-critical Telecom NOC operations, and production Generative AI. Experienced in Intelligent Document Processing (IDP), Hybrid RAG architectures (BM25 + pgvector/Qdrant + Cross-Encoder Reranking), strict Multi-Tenant RBAC data isolation, and quantitative retrieval benchmarking.",
      bullets: [
        "Engineered a Multi-Tenant IDP & Hybrid RAG platform (Python, FastAPI, LangChain, LlamaIndex, pgvector/Qdrant) combining Parent-Child chunking, BM25 + semantic search, and Cross-Encoder reranking with verifiable page citations.",
        "Enforced database-level RBAC/ABAC security filters prior to LLM context injection, achieving 0% cross-tenant or cross-role leakage while benchmarking Recall@5, MRR, and nDCG.",
        "Integrated proprietary and local open-weight models (OpenAI, Gemini, Groq, Ollama/DeepSeek) with strict Pydantic structured outputs and automatic provider failover.",
      ],
    },
  },
  {
    id: "jobs-m5-agentic-llmops",
    afterDay: projectEndDay("enxame-agentes"),
    stageLabel: "5º Desbloqueio · Entrega dos Projetos 4A & 5A",
    mode: "Júnior Avançado / Pleno-Ready: Agentic AI, FDE & LLMOps",
    roles: [
      "Forward Deployed AI Engineer (FDE)",
      "Agentic AI Engineer / Engenheiro de Agentes Autônomos",
      "Generative AI Engineer (Júnior Avançado / Pleno)",
      "AI Evaluation / LLMOps Engineer",
    ],
    booleanSearchBr: '("Forward Deployed" OR "Agentic AI" OR "Agentes" OR "Generative AI Engineer" OR "Applied AI") AND ("LangGraph" OR "MCP" OR "Evals" OR "Guardrails" OR "Langfuse")',
    booleanSearchGlobal: '("Forward Deployed Engineer" OR "Applied AI Engineer" OR "Agentic AI Engineer") AND ("LangGraph" OR "MCP" OR "Evals" OR "Langfuse" OR "Guardrails")',
    cvHeadline: "Applied AI & Forward Deployed Engineer | Python, FastAPI, LangGraph, MCP, Multi-Agent Harness, RAG, LLMOps & Evals",
    atsKeywords: ["Agent Harness", "LangGraph", "Model Context Protocol (MCP)", "NL2SQL", "Human-in-the-Loop", "Multi-Agent Systems", "LLMOps", "Evals", "Golden Datasets", "LLM-as-a-Judge", "Langfuse", "OpenTelemetry", "OWASP LLM", "LGPD / GDPR"],
    cvSteps: [
      "Incluir o Projeto 4A (Agent Harness em LangGraph + Servidores MCP + NL2SQL + HITL) no topo da seção de Projetos.",
      `Assim que concluir o Projeto 5A (Dia ${projectEndDay("evals-guardrails")}), adicionar imediatamente a camada de LLMOps: Golden Datasets, LLM-as-a-Judge, Guardrails OWASP/LGPD e Tracing Langfuse.`,
      "Subir um vídeo curto de demonstração (Loom/YouTube não-listado ou público) no README e no currículo mostrando o agente pausando para aprovação humana e os traces no Langfuse.",
      "Aplicar para vagas de nível Júnior Avançado e Pleno (empresas como EY, Itaú, Claro, Volkswagen, BIX, Extractta, Semantix, FullStack, TextYess, NXT).",
    ],
    cvBullets: [
      "Agent Harness Corporativo com LangGraph & MCP (Projeto 4A): Orquestração multiagente com servidores Model Context Protocol (MCP) próprios, ferramenta NL2SQL read-only (validação anti-escrita), controle de token budget/recursion_limit e checkpoint Human-in-the-Loop persistente.",
      "LLMOps, Evals & Segurança OWASP/LGPD (Projeto 5A): Construção de Golden Datasets (100+ casos), avaliação automatizada (LLM-as-a-Judge, Groundedness, Tool Accuracy), tracing com Langfuse/OpenTelemetry, defesa contra Prompt Injection e mascaramento automático de PII.",
      "Arquitetura RAG & Dados em Produção: Experiência combinada em Hybrid RAG (BM25 + pgvector/Qdrant + RBAC), FastAPI/Django DRF, PostgreSQL, Databricks, RabbitMQ e interfaces React/Next.js.",
    ],
    englishCv: {
      headline: "Applied AI & Forward Deployed Engineer | Python, FastAPI, LangGraph, MCP, Hybrid RAG, LLMOps, Evals & OWASP Guardrails",
      summary: "Forward Deployed & Applied AI Engineer specialized in taking agentic AI from prototype to reliable Day-2 production. Proven portfolio spanning Agent Harnesses (LangGraph + custom MCP servers + read-only NL2SQL + Human-in-the-Loop), Hybrid RAG with RBAC, automated Evaluation Pipelines (Golden Datasets, LLM-as-a-Judge, Langfuse), and OWASP/GDPR Guardrails.",
      bullets: [
        "Built a production-grade Agent Harness (LangGraph, custom MCP servers, PostgreSQL checkpointer) combining read-only NL2SQL and Hybrid RAG with strict token budgets, loop caps, and Human-in-the-Loop approval gates.",
        "Engineered an automated LLMOps & Security suite featuring 100+ Golden Dataset evals (LLM-as-a-Judge groundedness >= 90%), Langfuse/OpenTelemetry tracing, OWASP Prompt Injection defenses, and automated PII redaction (LGPD/GDPR).",
        "Delivered Hybrid RAG (BM25 + pgvector/Qdrant + Cross-Encoder Reranking) with database-level Multi-Tenant RBAC isolation and measurable retrieval metrics (Recall@5, MRR, nDCG).",
      ],
    },
  },
  {
    id: "jobs-m6-fde-cloud-completo",
    afterDay: projectEndDay("enterprise-deploy-aws"),
    stageLabel: `6º Desbloqueio · Formação Completa (Dia ${days.length} / Capstone AWS)`,
    mode: "Perfil Completo: FDE, Applied AI & Cloud/AI Solutions (Brasil, USD & Europa)",
    roles: [
      "Forward Deployed AI Engineer (Brasil, LatAm Remote USD & Europa)",
      "Applied AI Engineer / Generative AI Engineer (Júnior Avançado → Pleno)",
      "Cloud & AI Solutions Engineer / Junior Solutions Architect (AWS + IA)",
      "AI Platform / LLMOps & Cloud Engineer (Docker, K8s, AWS ECS)",
    ],
    booleanSearchBr: '("Forward Deployed" OR "Applied AI" OR "AI Engineer" OR "Solutions Engineer" OR "GenAI") AND ("AWS" OR "Docker" OR "Kubernetes" OR "CI/CD") AND ("LangGraph" OR "RAG" OR "MCP" OR "LLM")',
    booleanSearchGlobal: '("Forward Deployed Engineer" OR "Applied AI Engineer" OR "AI Solutions Engineer") AND ("Python" AND "AWS" AND "Docker") AND ("LangGraph" OR "RAG" OR "Evals" OR "MCP")',
    cvHeadline: "Forward Deployed AI Engineer (FDE) | Applied AI Engineer | Python, FastAPI, LangGraph, MCP, RAG, LLMOps, Docker, K8s & AWS",
    atsKeywords: ["Forward Deployed Engineer", "Applied AI Engineer", "Python", "FastAPI", "TypeScript", "Next.js", "PostgreSQL", "pgvector", "Databricks", "LangGraph", "MCP", "Hybrid RAG", "RBAC", "Evals", "Langfuse", "OWASP LLM", "GitHub Actions CI/CD", "Docker", "Kubernetes", "AWS ECS Fargate", "IAM", "WAF", "CloudWatch"],
    cvSteps: [
      "Consolidar a versão final Master do Currículo (PT-BR e Inglês) listando os 4 projetos mais fortes no topo (Projetos 6A, 5A, 4A e 3A) + link do portfólio completo.",
      "Destacar a esteira de CI/CD para IA (GitHub Actions + AI Eval Quality Gate bloqueando deploy com regressão) e o deploy na AWS ECS Fargate + WAF + CloudWatch.",
      "Unir explicitamente sua vivência em NOC/Telecom + AWS + Observabilidade + IA para mirar também vagas de Cloud & AI Solutions Engineer (Microsoft, AWS partners, Google, Vertis, ByteDance).",
      "Manter cadência semanal de candidaturas qualificadas (Brasil + Remoto USD + Europa) + abordagem direta a Hiring Managers com link de demo de 60 segundos.",
    ],
    cvBullets: [
      "Plataforma Cloud-Native FDE na AWS (Projeto 6A Capstone): Containerização multi-stage (Docker/Compose), manifestos Kubernetes, pipeline CI/CD no GitHub Actions com DevSecOps (Bandit/Pytest) e AI Eval Quality Gate automatizado, e deploy serverless no Amazon ECS Fargate com ECR, ALB (HTTPS), IAM Least-Privilege, WAF e CloudWatch/FinOps.",
      "Arquitetura Agêntica, RAG & LLMOps End-to-End: 6 sistemas completos em produção simulada cobrindo Agent Harness (LangGraph + MCP + NL2SQL + HITL), Hybrid RAG com RBAC (Recall@k/MRR), Guardrails OWASP/LGPD e observabilidade no Langfuse.",
      "Engenharia Full-Stack, Dados & Operações Críticas: Domínio de Python (FastAPI/Django DRF), TypeScript/Next.js, PostgreSQL, Databricks e RabbitMQ, aliado à experiência real em operações de missão crítica (NOC/Telecom).",
    ],
    englishCv: {
      headline: "Forward Deployed AI Engineer (FDE) | Applied AI Engineer | Python, FastAPI, LangGraph, MCP, Hybrid RAG, LLMOps, Docker, K8s & AWS",
      summary: "Forward Deployed & Applied AI Engineer with hands-on Telecom NOC mission-critical operations background and Software Engineering training. End-to-end builder across Python/FastAPI, TypeScript/Next.js, PostgreSQL/Databricks, Hybrid RAG with RBAC, LangGraph Agent Harnesses with custom MCP servers, automated CI/CD Eval Quality Gates, OWASP/GDPR Guardrails, and AWS ECS Fargate cloud deployments.",
      bullets: [
        "Architected a Cloud-Native AI Platform (Docker Multi-Stage, Kubernetes, GitHub Actions CI/CD with Bandit/Pytest & automated AI Eval Quality Gate) deployed on AWS ECS Fargate with ECR, ALB, IAM least-privilege roles, WAF rate-limiting, and CloudWatch/FinOps alarms.",
        "Built production Agent Harnesses (LangGraph, custom MCP servers, read-only NL2SQL, Human-in-the-Loop) and Hybrid RAG platforms (BM25 + pgvector/Qdrant + Cross-Encoder Reranking + strict Multi-Tenant RBAC).",
        "Implemented Day-2 LLMOps using 100+ Golden Datasets, LLM-as-a-Judge benchmarks, Langfuse/OpenTelemetry tracing, OWASP Prompt Injection mitigation, and automated PII redaction (LGPD/GDPR).",
      ],
    },
  },
];

const freelanceMilestones = [
  {
    id: "freelance-m0-inicio",
    afterDay: 1,
    stageLabel: "Marco 0 · Perfis Iniciais (Dia 01 — 99Freelas & Workana)",
    platforms: ["99freelas", "workana"],
    rateBr: "R$ 65–90/h (projetos R$ 600–2.800)",
    newServices: [
      "Automação de planilhas, relatórios e rotinas manuais em Python",
      "Sites profissionais, landing pages e painéis web sob medida",
      "Organização de dados bagunçados e relatórios práticos",
      "Integrações iniciais com webhooks e automações simples",
    ],
    taglineBr: "Automação de Processos, Sistemas Web Sob Medida e Inteligência Artificial para Empresas",
    bioBr: "Ajudo empresas, empreendedores e equipes a economizarem horas por semana eliminando tarefas manuais repetitivas, organizando dados espalhados em planilhas e colocando sites, painéis e automações confiáveis para rodar de verdade. Comunicação direta, sem termos técnicos desnecessários e foco total em resultado prático.",
    skillsToAdd: ["Automação de Processos", "Python", "Desenvolvimento Web", "Análise de Dados", "Planilhas / Excel", "Webhooks"],
    certificatesNote: "Conferir na Workana se a conta está no modo Freelancer (e não no modo Cliente). Nunca incluir telefone, e-mail ou links nas descrições.",
  },
  {
    id: "freelance-m1-apis-integracoes",
    afterDay: lastDayForCourse("rabbitmq-na-pratica"),
    stageLabel: "Marco 1 · Integrações Robustas entre Sistemas & APIs",
    platforms: ["99freelas", "workana"],
    rateBr: "R$ 90–120/h (projetos R$ 1.500–4.500)",
    newServices: [
      "Integração automática entre sistemas que não se conversam (ERP, CRM, pagamentos e planilhas)",
      "Processamento automático de grandes volumes de pedidos ou cadastros em segundo plano",
      "Sistemas sob medida em Python com estabilidade de produção e testes automatizados",
    ],
    taglineBr: "Integrações entre Sistemas, Automação de Rotinas e Soluções Web Sob Medida em Python",
    bioBr: "Ajudo empresas a conectarem seus sistemas (CRM, financeiro, planilhas e atendimento) para eliminar retrabalho manual e erros de digitação. Desenvolvo integrações estáveis, automações sob medida e painéis web focados em confiabilidade — pensados para continuar funcionando sem travar quando o volume da sua operação cresce.",
    skillsToAdd: ["Integração de APIs", "FastAPI", "Django", "Automação de Fluxos", "Mensageria / Filas", "Testes Automatizados"],
    certificatesNote: "Adicionar certificados de Python Avançado, Git/GitHub, FastAPI, Django e RabbitMQ na seção de formação.",
  },
  {
    id: "freelance-m2-upwork-p1a",
    afterDay: projectEndDay("gateway-webhooks"),
    stageLabel: "Marco 2 · Entrega Projeto 1A + Abertura da Upwork (Global USD)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 110–150/h (projetos R$ 2.500–7.000)",
    rateGlobal: "US$ 25–35/h (projetos US$ 500–2.000)",
    newServices: [
      "Painéis web modernos conectados a Inteligência Artificial (com economia de custos e estabilidade)",
      "Integrações de IA com troca automática de motor caso um serviço fique fora do ar",
      "Sistemas web completos (interface + backend + banco) prontos para uso da equipe",
    ],
    taglineBr: "Sistemas Web com Inteligência Artificial, Painéis Sob Medida e Integrações Estáveis",
    bioBr: "Construo sistemas web completos, painéis administrativos e integrações de Inteligência Artificial pensados para empresas que precisam de estabilidade real. Unindo interface clara para a equipe e automações confiáveis por trás, ajudo negócios a reduzirem custos operacionais e ganharem velocidade sem depender de soluções frágeis.",
    skillsToAdd: ["React / Next.js", "TypeScript", "Integração de IA", "Painéis Administrativos", "Sistemas Web Completos"],
    certificatesNote: "AGORA É HORA DE ABRIR A UPWORK: cadastre o Projeto 1A (Central Blindada de IA) com prints da tela + vídeo demo de 60s em inglês.",
    upworkTitle: "AI Automation & Python Systems Engineer | FastAPI, Web Dashboards & Resilient Integrations",
    upworkOverview: "I help businesses turn manual workflows and fragile AI prototypes into reliable, production-ready web tools and automations. With a background in mission-critical Telecom NOC operations and Software Engineering, I build clean web dashboards (Next.js/TypeScript), resilient Python APIs (FastAPI/Django), and cost-saving Multi-LLM integrations with automatic failover.",
  },
  {
    id: "freelance-m3-whatsapp-dados-p2a",
    afterDay: projectEndDay("orquestrador-n8n"),
    stageLabel: "Marco 3 · Entrega Projeto 2A (WhatsApp + Automação B2B + Dados)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 130–170/h (projetos R$ 3.500–9.500)",
    rateGlobal: "US$ 35–45/h (projetos US$ 1.000–3.500)",
    newServices: [
      "Atendimento automático no WhatsApp integrado ao CRM/sistema com passagem suave para humano",
      "Organização de bancos de dados e painéis executivos de acompanhamento de SLA e ROI",
      "Automação ponta a ponta entre atendimento, comercial e financeiro com n8n + código próprio",
    ],
    taglineBr: "Automação de Atendimento (WhatsApp/CRM), Painéis de Dados e Inteligência Artificial B2B",
    bioBr: "Ajudo empresas a responderem clientes em segundos no WhatsApp, organizarem seus dados operacionais e eliminarem horas de trabalho manual entre planilhas e sistemas. Construo automações híbridas seguras onde casos simples rodam sozinhos e casos delicados vão automaticamente para um atendente humano com o resumo pronto.",
    skillsToAdd: ["n8n", "Automação WhatsApp", "PostgreSQL", "Databricks / Dados", "Integração CRM", "Cálculo de ROI"],
    certificatesNote: "Subir o vídeo de 60s do Projeto 2A (Triagem WhatsApp + Painel de Economia) no portfólio da 99Freelas, Workana e Upwork.",
    upworkTitle: "AI Automation & Operations Engineer | WhatsApp/n8n Workflows, Python, PostgreSQL & Data Pipelines",
    upworkOverview: "I automate repetitive business operations end to end — connecting WhatsApp, CRMs, SQL databases, and custom dashboards so teams save hours every week. I combine fast low-code orchestration (n8n) with rock-solid Python/PostgreSQL backends, deterministic human-in-the-loop handoff, and clear ROI tracking.",
  },
  {
    id: "freelance-m4-documentos-rag-p3a",
    afterDay: projectEndDay("rag-multitenant"),
    stageLabel: "Marco 4 · Entrega Projeto 3A (IA Privada para Contratos & PDFs)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 150–200/h (projetos R$ 5.000–14.000)",
    rateGlobal: "US$ 45–60/h (projetos US$ 1.500–5.000)",
    newServices: [
      "Assistente privado de IA que lê centenas de contratos, PDFs, manuais e tabelas citando a página exata",
      "Extração automática de dados de PDFs e documentos complexos direto para o sistema da empresa",
      "Base de conhecimento corporativa com controle de permissão por cargo (cada área só vê o que pode)",
    ],
    taglineBr: "Inteligência Artificial Privada para Documentos, Contratos e Automação Corporativa",
    bioBr: "Crio assistentes privados de Inteligência Artificial para empresas que precisam consultar contratos, manuais, catálogos e PDFs em segundos — sempre citando a fonte exata e respeitando permissões por cargo para nenhum dado sigiloso vazar entre áreas. Soluções sob medida com foco em segurança, precisão e economia de tempo da equipe.",
    skillsToAdd: ["IA para Documentos (IDP)", "Base de Conhecimento IA (RAG)", "Extração de PDFs", "Segurança de Dados", "LLMs Corporativos"],
    certificatesNote: "Anexar a demonstração do Projeto 3A (perfil Analista vs Diretoria consultando contratos sem vazamento) nos 3 perfis.",
    upworkTitle: "Applied AI Engineer | Private Document AI (IDP), Hybrid RAG with Role-Based Security & Python",
    upworkOverview: "I build private, accurate Document AI and Knowledge Assistants that search complex PDFs, contracts, and tables with verifiable page citations and strict role-based access control (RBAC) — zero cross-department data leakage. Full-stack delivery from ingestion and retrieval benchmarks to a clean user interface.",
  },
  {
    id: "freelance-m5-agentes-lgpd-p5a",
    afterDay: projectEndDay("evals-guardrails"),
    stageLabel: "Marco 5 · Entregas Projetos 4A & 5A (Agentes + Aprovação Humana + LGPD)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 180–240/h (projetos R$ 7.000–20.000)",
    rateGlobal: "US$ 55–75/h (projetos US$ 2.500–8.000)",
    newServices: [
      "Agentes inteligentes que consultam dados reais da empresa e pedem aprovação humana antes de agir",
      "Auditoria de segurança, proteção de dados sensíveis (LGPD) e controle de custos em projetos de IA",
      "Testes automatizados de precisão para evitar que a IA invente respostas erradas para seus clientes",
    ],
    taglineBr: "Engenheiro de IA Aplicada | Agentes Sob Medida com Aprovação Humana e Segurança LGPD",
    bioBr: "Especialista em tirar projetos de Inteligência Artificial da fase de teste e colocá-los em operação real com segurança. Construo assistentes que consultam dados e documentos da empresa com precisão, pausam para aprovação humana em decisões críticas e contam com blindagem automática de dados sensíveis (LGPD) e controle rigoroso de custos.",
    skillsToAdd: ["Agentes de IA", "LangGraph", "MCP", "Segurança IA / LGPD", "Auditoria e Controle de Custos IA"],
    certificatesNote: "Anexar os vídeos de 60s dos Projetos 4A (aprovação humana ao vivo) e 5A (bloqueio LGPD e painel de custos) nos 3 perfis.",
    upworkTitle: "Applied AI & Agentic Systems Engineer | LangGraph, MCP, Human-in-the-Loop & AI Safety/Evals",
    upworkOverview: "I engineer reliable AI agents and evaluation suites for companies moving from prototype to production. I specialize in LangGraph multi-agent workflows, custom MCP tools, read-only database querying (NL2SQL), Human-in-the-Loop approval gates, automated quality evals, and PII/security guardrails (GDPR/LGPD).",
  },
  {
    id: "freelance-m6-cloud-capstone-p6a",
    afterDay: projectEndDay("enterprise-deploy-aws"),
    stageLabel: "Marco 6 · Formação Completa (Implantação Ponta a Ponta na Nuvem AWS)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 220–300/h (projetos R$ 10.000–30.000+)",
    rateGlobal: "US$ 65–90/h (projetos US$ 4.000–12.000+)",
    newServices: [
      "Consultoria completa e implantação ponta a ponta de plataformas de IA na nuvem (AWS)",
      "Arquitetura, segurança, monitoramento de custos e atualização automática para sistemas de IA",
      "Acompanhamento técnico recorrente (manutenção, melhorias e evolução de operações com IA)",
    ],
    taglineBr: "Engenheiro de IA Aplicada & Sistemas em Nuvem (AWS) | Da Ideia à Operação Segura",
    bioBr: "Entrego projetos completos de Inteligência Artificial e automação de ponta a ponta — do entendimento do processo até o sistema rodando em nuvem profissional (AWS) com segurança, proteção LGPD, controle de custos e atualizações blindadas. Ideal para empresas que buscam um parceiro técnico confiável para transformar operações reais em sistemas estáveis.",
    skillsToAdd: ["AWS Cloud", "Docker", "Kubernetes", "CI/CD", "Arquitetura de Soluções de IA", "Consultoria FDE"],
    certificatesNote: "Atualizar certificações finais (Docker/K8s, GitHub Actions, AWS) e destacar a Plataforma Corporativa Completa rodando na AWS no topo dos 3 perfis.",
    upworkTitle: "Forward Deployed AI Engineer | End-to-End Agentic AI, Hybrid RAG, LLMOps & AWS Cloud Deployment",
    upworkOverview: "End-to-end Applied AI & Forward Deployed Engineer bridging business bottlenecks and production cloud infrastructure. Proven systems spanning Hybrid RAG with RBAC, LangGraph/MCP agents with Human-in-the-Loop governance, automated AI Eval quality gates in CI/CD, OWASP/GDPR guardrails, and scalable AWS ECS Fargate deployments.",
  },
];

const roadmap = {
  generatedAt: new Date().toISOString(),
  sourcePath: "Grades oficiais completas da Udemy registradas em data/evolution/udemy-curricula.json",
  period: { start: days[0]?.date ?? "", end: days.at(-1)?.date ?? "" },
  totalBusinessDays: days.length,
  totalPlannedMinutes: days.reduce((total, day) => total + day.plannedMinutes, 0),
  phases: phaseStats,
  holidays,
  careerMilestones,
  careerPosts,
  jobMilestones,
  freelanceMilestones,
  curation: {
    basis: "32 vagas reais (Brasil & Europa) de Forward Deployed Engineer (FDE) e Applied AI Engineer + 6 Grandes Sistemas de Produção",
    level: "Júnior Avançado / Pleno-Ready em Engenharia de IA Aplicada & Forward Deployed Engineering",
    canonicalItems: curriculumSnapshot.courses.reduce((sum, course) => sum + course.sections.reduce((sectionSum, section) => sectionSum + section.items.length, 0), 0),
    activeUdemyItems: days.flatMap((day) => day.sections.flatMap((section) => section.tasks)).filter((task) => task.id.startsWith("udemy-")).length,
    excludedItemsRemainInCanonicalSource: true,
  },
  linkedinSkillMilestones,
  days,
};

fs.writeFileSync(path.join(root, "data/evolution/roadmap.json"), `${JSON.stringify(roadmap, null, 2)}\n`, "utf8");
console.log(JSON.stringify({
  courses: catalog.size,
  days: roadmap.totalBusinessDays,
  totalPlannedMinutes: roadmap.totalPlannedMinutes,
  roundedHours: Math.round(roadmap.totalPlannedMinutes / 60),
  exactHours: Math.round(roadmap.totalPlannedMinutes / 6) / 10,
  start: roadmap.period.start,
  end: roadmap.period.end,
  studyDays: days.filter((day) => day.kind === "study").length,
  projectDays: days.filter((day) => day.kind === "project").length,
  skillsCount: linkedinSkillMilestones.length,
  milestonesCount: careerMilestones.length,
  postsCount: careerPosts.length,
  jobMilestonesCount: jobMilestones.length,
}, null, 2));
