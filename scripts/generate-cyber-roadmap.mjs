import fs from "node:fs";
import path from "node:path";

const scriptDir = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const root = path.resolve(scriptDir, "..");
const curriculumPath = path.resolve(root, "data/evolution/udemy-cyber-curricula.json");
const outputPath = path.resolve(root, "data/evolution/roadmap-cyber.json");

if (!fs.existsSync(curriculumPath)) {
  throw new Error(`Grade oficial da Udemy (Cyber) não encontrada em: ${curriculumPath}`);
}

const startDate = new Date(2026, 11, 9, 12); // 2026-12-09 (Quarta-feira)

const isDecember2026 = (date) => date.getFullYear() === 2026 && date.getMonth() === 11;

// Progressão aprovada por Carlos: sobe +30 min a cada 2 semanas, de 1h até 4h/dia (75% vídeo / 25% pausa e prática).
// Regra especial de Dezembro/2026: segundas e terças (dias de folga) têm teto máximo de 1h30 (90 min).
function dailyBudgetForDay(date) {
  const daysSinceStart = Math.max(0, Math.floor((date.getTime() - startDate.getTime()) / 86_400_000));
  const twoWeekBlock = Math.floor(daysSinceStart / 14);
  let totalMinutes = Math.min(240, 60 + twoWeekBlock * 30);
  if (isDecember2026(date) && (date.getDay() === 1 || date.getDay() === 2)) {
    totalMinutes = Math.min(totalMinutes, 90);
  }
  const videoMinutes = Math.round(totalMinutes * 0.75);
  return { totalMinutes, videoMinutes };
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

// Mesma regra do calendário pessoal do Carlos: recessos, viagem 08-10/03 e feriados sem plantão bloqueados; Tiradentes (21/04) ativo.
const blockedDates = new Set([
  "2026-12-24",
  "2026-12-25",
  "2026-12-31",
  "2027-01-01",
  "2027-03-08",
  "2027-03-09",
  "2027-03-10",
  "2027-03-26",
  "2027-05-01",
  "2027-07-02",
  "2027-09-07",
  "2027-10-12",
  "2027-11-15",
  "2027-11-20",
  "2027-12-25",
]);

const weekdays = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const slugify = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function weekdayLabel(date) {
  if (isDecember2026(date)) {
    if (date.getDay() === 6) return "sáb ou dom (plantão fds)";
    if (date.getDay() === 1 || date.getDay() === 2) return `${weekdays[date.getDay()]} (folga · máx 1h30)`;
  }
  return weekdays[date.getDay()];
}

function nextStudyDate(date) {
  const next = new Date(date);
  while (true) {
    const dow = next.getDay();
    const blocked = blockedDates.has(dateKey(next));
    // Dezembro/2026: 1 dia de estudo no fim de semana (representado no sábado para escolher sáb ou dom do plantão); domingo livre.
    // Janeiro/2027 em diante: escala normal Seg-Sex (sábado e domingo livres).
    const isOffWeekend = isDecember2026(next) ? dow === 0 : (dow === 0 || dow === 6);
    if (!blocked && !isOffWeekend) return next;
    next.setDate(next.getDate() + 1);
  }
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "atividade prática / quiz";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rem = seconds % 60;
  return `${hours ? `${hours}h` : ""}${minutes}min${String(rem).padStart(2, "0")}s`;
}

function formatHourLabel(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

const itemTypeLabel = (type) => (type === "lecture" ? "Aula" : type === "quiz" ? "Quiz" : type === "role-play" ? "Simulação" : "Atividade");

const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
const courses = curriculum.courses;

const phaseInfo = {
  "cyber-p1": {
    priority: "Fase 1 · Base + AWS CLF-C02",
    title: "Redes, Linux, AWS Cloud Practitioner (CLF-C02) & Zero-Trust",
    description: "Fundação sólida das 46 vagas reais (Redes 73% + Linux + AWS 76%): TCP/IP, Wireshark, hardening Linux, certificação oficial AWS CLF-C02 em português e Projeto 1 de rede Zero-Trust na nuvem.",
  },
  "cyber-p2": {
    priority: "Fase 2 · IaC, DevSecOps & Python",
    title: "Terraform AWS, Docker/Kubernetes, GitHub Actions DevSecOps & Python",
    description: "Stack prática que separa quem tem teoria de quem entra na vaga: Infraestrutura como Código (Terraform), containers endurecidos, esteira DevSecOps com Checkov/Trivy/Bandit e auditor Mini-CSPM em Python.",
  },
  "cyber-p3": {
    priority: "Fase 3 · Arquitetura & AWS SAA-C03",
    title: "AWS Solutions Architect (SAA-C03), IA Security (ARB/STRIDE) & Mercado",
    description: "Fechamento rumo à Arquitetura de Segurança: 2ª certificação oficial AWS SAA-C03 (usando o voucher de 50% OFF), Projeto Capstone de Arquitetura Segura + IA Corporativa (STRIDE/LGPD) e posicionamento no mercado remoto.",
  },
};

// Filtro cirúrgico idêntico ao validado em grade-cursos.json (corta 167h04m de repetições e fora de escopo)
function filterCourseUnits(courseIdx) {
  const course = courses[courseIdx];
  const kept = [];
  let canonicalItems = 0;

  for (const section of course.sections) {
    const sn = section.number;
    for (const item of section.items) {
      canonicalItems += 1;
      const num = item.number;
      const type = item.type;
      let keep = false;

      if (courseIdx === 0) {
        // Seções 1–3 e Aula 23 já assistidas; mantemos Aulas 18 e 19 (reforço cirúrgico do Teste 2) + Seções 4–7 (a partir da Aula 24).
        const isReforcoTeste2 = sn === 3 && type === "lecture" && (num === 18 || num === 19);
        const isConteudoNovo = [4, 5, 6, 7].includes(sn) && !(sn === 4 && type === "lecture" && num === 23);
        keep = isReforcoTeste2 || isConteudoNovo;
      } else if (courseIdx === 1) {
        keep = [2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 26, 27, 28].includes(sn);
      } else if (courseIdx === 2) {
        if ([1, 2, 3].includes(sn) || (sn >= 5 && sn <= 23)) keep = true;
        else if (sn === 26 && type === "lecture" && [171, 172, 173, 174].includes(num)) keep = true;
      } else if (courseIdx === 3) {
        if ([1, 2, 3, 4, 5, 7, 8, 9].includes(sn)) keep = true;
        else if (sn === 6 && [46, 47, 49].includes(num)) keep = true;
        else if (sn === 10 && [67, 68].includes(num)) keep = true;
        else if (sn === 11 && num === 77) keep = true;
      } else if (courseIdx === 4) {
        keep = [1, 2, 3, 4, 5, 6, 7, 10].includes(sn);
      } else if (courseIdx === 5) {
        keep = [1, 2, 3, 4, 5, 6, 8].includes(sn);
      } else if (courseIdx === 6) {
        if (sn === 3 && type === "lecture" && [16, 19, 20, 21, 22, 23, 24, 32, 35, 38, 41, 42, 43, 44, 46, 47, 50, 60, 73, 74, 81, 82, 86, 89, 90, 94].includes(num)) keep = true;
        else if (sn === 4 && type === "lecture" && [106, 107, 108, 111, 112, 121, 122, 123, 125, 128, 131, 137, 138, 140, 151, 153, 154, 155, 156, 159, 183, 184, 185, 186, 187, 188, 189, 190, 192].includes(num)) keep = true;
        else if (sn === 6 && type === "lecture" && [276, 284, 285, 286, 287, 291, 292, 293, 294, 295, 296, 297, 300, 302, 303, 309, 310, 314, 323, 324].includes(num)) keep = true;
      } else if (courseIdx === 7) {
        if (sn === 1 && num === 3) keep = true;
        else if (sn === 2 && num === 11) keep = true;
        else if (sn === 5) keep = true;
        else if (sn === 6 && num === 28) keep = true;
        else if (sn >= 8 && sn <= 20) keep = true;
      }

      if (keep) {
        kept.push({
          courseId: course.id,
          courseSlug: course.slug,
          courseTitle: course.title,
          courseUrl: course.url,
          sectionId: section.id,
          sectionNumber: sn,
          section: section.title,
          itemId: item.id,
          itemClass: type,
          type: itemTypeLabel(type),
          title: item.title,
          durationSeconds: item.durationSeconds ?? 0,
          durationText: formatDuration(item.durationSeconds),
          durationMinutes: item.durationSeconds ? Math.ceil(item.durationSeconds / 60) : 10,
          estimated: !item.durationSeconds,
          sequence: num,
        });
      }
    }
  }
  return { kept, canonicalItems };
}

function getSaaCareerUnits() {
  const course = courses[7];
  const kept = [];
  for (const section of course.sections) {
    if ([24, 25, 26, 27].includes(section.number)) {
      for (const item of section.items) {
        kept.push({
          courseId: course.id,
          courseSlug: course.slug,
          courseTitle: course.title,
          courseUrl: course.url,
          sectionId: section.id,
          sectionNumber: section.number,
          section: section.title,
          itemId: item.id,
          itemClass: item.type,
          type: itemTypeLabel(item.type),
          title: item.title,
          durationSeconds: item.durationSeconds ?? 0,
          durationText: formatDuration(item.durationSeconds),
          durationMinutes: item.durationSeconds ? Math.ceil(item.durationSeconds / 60) : 10,
          estimated: !item.durationSeconds,
          sequence: item.number,
        });
      }
    }
  }
  return kept;
}

const curatedByCourse = [];
let totalCanonicalItems = 0;
let totalActiveUdemyItems = 0;
for (let i = 0; i < 8; i += 1) {
  const res = filterCourseUnits(i);
  curatedByCourse.push(res.kept);
  totalCanonicalItems += res.canonicalItems;
  totalActiveUdemyItems += res.kept.length;
}
const saaCareerUnits = getSaaCareerUnits();
totalActiveUdemyItems += saaCareerUnits.length;

let cursor = nextStudyDate(startDate);
let dayNumber = 1;
const days = [];

function consumeDate() {
  cursor = nextStudyDate(cursor);
  const current = new Date(cursor);
  cursor.setDate(cursor.getDate() + 1);
  return current;
}

function taskForUnit(unit) {
  const prefix = `${unit.type} ${unit.sequence ?? "extra"}`;
  return {
    id: `cyber-udemy-${unit.courseId}-${unit.itemClass}-${unit.itemId}`,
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

function packCourseUnits(phaseId, units) {
  let pos = 0;
  while (pos < units.length) {
    const date = consumeDate();
    const { totalMinutes, videoMinutes } = dailyBudgetForDay(date);
    const capSec = videoMinutes * 60;
    const dayUnits = [];
    let usedSec = 0;

    while (pos < units.length) {
      const unit = units[pos];
      const sec = unit.durationSeconds || 300;
      if (dayUnits.length > 0 && usedSec + sec > capSec + 360) break;
      dayUnits.push(unit);
      usedSec += sec;
      pos += 1;
      if (usedSec >= capSec) break;
    }

    const sectionMap = new Map();
    const courseMap = new Map();
    for (const unit of dayUnits) {
      const task = taskForUnit(unit);
      const sectionKey = `${unit.courseTitle} · Seção ${unit.sectionNumber}: ${unit.section}`;
      if (!sectionMap.has(sectionKey)) sectionMap.set(sectionKey, []);
      sectionMap.get(sectionKey).push(task);
      if (!courseMap.has(unit.courseTitle)) courseMap.set(unit.courseTitle, { unit, tasks: [] });
      courseMap.get(unit.courseTitle).tasks.push(task);
    }

    const usedVideoMin = Math.round(usedSec / 60);
    const plannedMinutes = Math.min(totalMinutes, Math.max(usedVideoMin, Math.round(usedVideoMin / 0.75)));

    days.push({
      id: `cyber-dia-${String(dayNumber).padStart(3, "0")}`,
      dayNumber,
      date: dateKey(date),
      weekday: weekdayLabel(date),
      plannedMinutes: Math.max(plannedMinutes, 30),
      phaseId,
      phaseTitle: phaseInfo[phaseId].title,
      kind: "study",
      note: `Aulas filtradas cirurgicamente da grade oficial da Udemy (~${usedVideoMin}min de vídeo + margem de pausa e prática).`,
      sections: [...sectionMap].map(([title, tasks]) => ({ title, tasks })),
      courses: [...courseMap.values()].map(({ unit, tasks }) => ({
        id: `cyber-${slugify(unit.courseTitle)}`,
        title: unit.courseTitle,
        url: unit.courseUrl,
        lessons: tasks,
        durationSource: dayUnits.some((u) => u.courseTitle === unit.courseTitle && u.estimated) ? "estimativa" : "catalogo",
      })),
    });
    dayNumber += 1;
  }
  return dayNumber - 1;
}

function addMilestoneStudyDay(phaseId, idSuffix, sectionTitle, tasksList, courseLink = null, note = "") {
  const date = consumeDate();
  const { totalMinutes } = dailyBudgetForDay(date);
  const perTask = Math.max(10, Math.round(totalMinutes / tasksList.length));
  const tasks = tasksList.map((label, idx) => ({
    id: `cyber-${idSuffix}-${String(idx + 1).padStart(2, "0")}`,
    label: /\d+min/.test(label) ? label : `${label} — ${formatHourLabel(perTask)}`,
    kind: label.toLowerCase().includes("simulado") ? "simulacao" : label.toLowerCase().includes("prova") ? "entrega" : "aula",
    durationMinutes: perTask,
  }));
  days.push({
    id: `cyber-dia-${String(dayNumber).padStart(3, "0")}`,
    dayNumber,
    date: dateKey(date),
    weekday: weekdayLabel(date),
    plannedMinutes: totalMinutes,
    phaseId,
    phaseTitle: phaseInfo[phaseId].title,
    kind: "study",
    note,
    sections: [{ title: sectionTitle, tasks }],
    courses: courseLink ? [{ id: `cyber-${slugify(courseLink.title)}`, title: courseLink.title, url: courseLink.url, lessons: tasks, durationSource: "catalogo" }] : [],
  });
  const current = dayNumber;
  dayNumber += 1;
  return current;
}

function addProjectDays(phaseId, projectSlug, projectTitle, steps) {
  for (let i = 0; i < steps.length; i += 1) {
    const date = consumeDate();
    const { totalMinutes } = dailyBudgetForDay(date);
    const task = {
      id: `cyber-proj-${projectSlug}-${String(i + 1).padStart(2, "0")}`,
      label: `Etapa ${i + 1}/${steps.length}: ${steps[i]} — ${formatHourLabel(totalMinutes)}`,
      kind: "entrega",
      durationMinutes: totalMinutes,
    };
    days.push({
      id: `cyber-dia-${String(dayNumber).padStart(3, "0")}`,
      dayNumber,
      date: dateKey(date),
      weekday: weekdayLabel(date),
      plannedMinutes: totalMinutes,
      phaseId,
      phaseTitle: phaseInfo[phaseId].title,
      kind: "project",
      projectSlug,
      note: projectTitle,
      sections: [{ title: "Projeto de portfólio (Dupla Camada)", tasks: [task] }],
      courses: [],
    });
    dayNumber += 1;
  }
  return dayNumber - 1;
}

const marks = {};

// ============================================================================
// FASE 1: Revisão Expressa Redes (S1-S3) -> Redes (S4-S7) -> Linux -> AWS CLF-C02 -> Simulados & Prova 1 -> Projeto 1
// ============================================================================
const redesCourseRef = { title: courses[0].title, url: courses[0].url };
marks.redesRevisao = addMilestoneStudyDay(
  "cyber-p1",
  "rev-redes-s1-s3",
  "Revisão Expressa · Redes Seções 1 a 3 (já assistidas — sem repetir 3h de vídeo)",
  [
    "Aula 15 (Seção 2): Revisão e encerramento do módulo — Fundamentos de Redes (5min59s)",
    "Refazer Teste 1 (Seção 2): Quiz Fundamentos de Redes de Computadores para checar o que lembrou",
    "Aula 21 (Seção 3): Resumo com animação sobre Encapsulamento (2min23s) + Aula 22: Revisão do módulo (3min11s)",
    "Refazer Teste 2 (Seção 3): Quiz Modelo OSI e Conjunto de Protocolos TCP/IP",
    "Checagem prática rápida: abrir o Wireshark e revisar mentalmente OSI (7 camadas) x TCP/IP (4) e PDU (Dados → Segmento → Pacote → Quadro → Bits)",
  ],
  redesCourseRef,
  "Seções 1–3 e Aula 23 já concluídas no seu perfil da Udemy foram removidas para não repetir ~3h de conteúdo; hoje é revisão ativa de ~12 min de vídeo + 2 quizzes antes de seguir direto da Aula 24 amanhã.",
);
marks.redesEnd = packCourseUnits("cyber-p1", curatedByCourse[0]);
marks.linuxEnd = packCourseUnits("cyber-p1", curatedByCourse[1]);
marks.fase1Lab = addMilestoneStudyDay(
  "cyber-p1",
  "lab-redes-linux",
  "Consolidação Fase 1 · Redes & Linux",
  [
    "Revisar anotações de sub-redes/CIDR, portas críticas (22, 80, 443, 3306, 5432), firewall e comandos Linux",
    "Concluir 1ª missão gratuita no AWS Cloud Quest (AWS Skill Builder) para aquecer a conta de estudos",
  ],
  null,
  "Consolidação prática antes de mergulhar na AWS.",
);

marks.clfLessonsEnd = packCourseUnits("cyber-p1", curatedByCourse[2]);
const clfCourseRef = { title: courses[2].title, url: courses[2].url };

addMilestoneStudyDay(
  "cyber-p1",
  "clf-sim1",
  "Preparação AWS CLF-C02 · Simulado Oficial 01 (Seção 24)",
  [
    "Executar Simulado Oficial 01 (Seção 24 do curso CLF-C02) cronometrado em 90 min",
    "Revisar todas as questões erradas ou marcadas com dúvida, anotando os serviços AWS confundidos",
  ],
  clfCourseRef,
  "Simulado oficial incluído no curso CLF-C02.",
);
addMilestoneStudyDay(
  "cyber-p1",
  "clf-sim2",
  "Preparação AWS CLF-C02 · Simulado Oficial 02 (Seção 24)",
  [
    "Executar Simulado Oficial 02 (Seção 24 do curso CLF-C02) cronometrado em 90 min",
    "Mapear lacunas por domínio: Segurança (30%), Tecnologia (34%), Conceitos (24%) e Faturamento (12%)",
  ],
  clfCourseRef,
  "Segundo simulado oficial para confirmar consistência acima de 80%.",
);
addMilestoneStudyDay(
  "cyber-p1",
  "clf-revisao",
  "Revisão Direcionada · Domínio Segurança (30%) & Billing (12%)",
  [
    "Revisar Modelo de Responsabilidade Compartilhada, IAM, KMS, WAF, Shield, GuardDuty e CloudTrail",
    "Fazer simulado gratuito oficial do AWS Skill Builder (meta >= 80%) e agendar o exame em português",
  ],
  clfCourseRef,
  "Checagem final antes do exame CLF-C02.",
);
marks.clfExamDay = addMilestoneStudyDay(
  "cyber-p1",
  "clf-exam",
  "MARCO 1 · DIA DA PROVA AWS Certified Cloud Practitioner (CLF-C02)",
  [
    "Realizar a prova oficial AWS CLF-C02 em português (~R$ 570 / US$ 100)",
    "Conferir e anotar imediatamente a validade do Voucher de 50% OFF na aba Benefits da AWS Certification",
  ],
  null,
  "Primeira certificação oficial AWS concluída!",
);

marks.proj1End = addProjectDays(
  "cyber-p1",
  "cyber-novapay-zero-trust",
  "Projeto 1 · Blindagem de Rede & Diagnóstico Zero-Trust na Nuvem (NovaPay)",
  [
    "Baixar arquivos sintéticos da NovaPay, auditar a topologia exposta e mapear riscos críticos de rede/firewall",
    "Desenhar arquitetura alvo Zero-Trust na AWS (VPC, subnets públicas/privadas, NAT, Security Groups e NACLs)",
    "Endurecer o servidor Linux (sshd_config, UFW/firewall, desabilitar root/senha e checklist de acesso seguro)",
    "Construir vitrine visual interativa 'Antes x Depois' com semáforo de risco para leigos e gestores",
    "Gravar vídeo demo de 60s explicando o risco eliminado em português claro e publicar no GitHub + LinkedIn",
  ],
);

// ============================================================================
// FASE 2: Terraform -> Docker/K8s -> GitHub Actions -> Projeto 2 -> Python -> Projeto 3
// ============================================================================
marks.terraformEnd = packCourseUnits("cyber-p2", curatedByCourse[3]);
marks.dockerEnd = packCourseUnits("cyber-p2", curatedByCourse[4]);
marks.ghaEnd = packCourseUnits("cyber-p2", curatedByCourse[5]);

marks.proj2End = addProjectDays(
  "cyber-p2",
  "cyber-devsecops-porteira",
  "Projeto 2 · Infraestrutura Blindada como Código (IaC) & Esteira DevSecOps 'Porteira Fechada'",
  [
    "Auditar o infra_insegura.tf e Dockerfile.raw baixados e listar todas as violações de segurança e LGPD",
    "Refatorar a infraestrutura AWS em Terraform modular (VPC isolada, RDS privado criptografado, S3 privado, IAM mínimo)",
    "Reescrever Dockerfile multi-stage endurecido (usuário non-root, imagem slim, zero segredos hardcoded)",
    "Montar pipeline GitHub Actions DevSecOps com Checkov (IaC), Trivy (container) e Bandit (código) travando PR inseguro",
    "Testar na prática um Pull Request vulnerável sendo barrado automaticamente e um PR corrigido ficando verde",
    "Criar página visual/README executivo mostrando o 'guarda digital' bloqueando falhas + vídeo de 60s no GitHub/LinkedIn",
  ],
);

marks.pythonEnd = packCourseUnits("cyber-p2", curatedByCourse[6]);

marks.proj3End = addProjectDays(
  "cyber-p2",
  "cyber-auditor-cspm-python",
  "Projeto 3 · Auditor Automático de Segurança Cloud & IAM (Mini-CSPM em Python)",
  [
    "Analisar os dumps fictícios de IAM, S3 e CloudTrail e definir as 10 regras CIS Benchmark / LGPD no motor Python",
    "Implementar o parser Python (CLI limpa + tratamento de erros + cálculo de Nota de Saúde de 0 a 100)",
    "Adicionar testes automatizados validando detecção de privilégios '*:*', chaves antigas, S3 público e CloudTrail desligado",
    "Gerar relatório/dashboard HTML interativo em 1 clique traduzindo cada falha técnica em impacto de negócio para diretoria",
    "Simular rodada 'Antes (42/100) x Depois (94/100)', gravar vídeo de 60s e publicar repositório completo no GitHub/LinkedIn",
  ],
);

// ============================================================================
// FASE 3: AWS SAA-C03 -> Simulados & Prova 2 -> Projeto 4 Capstone -> Carreira
// ============================================================================
marks.saaLessonsEnd = packCourseUnits("cyber-p3", curatedByCourse[7]);
const saaCourseRef = { title: courses[7].title, url: courses[7].url };

addMilestoneStudyDay(
  "cyber-p3",
  "saa-lab",
  "Laboratório Consolidado · Arquitetura Segura SAA-C03",
  [
    "Consolidar arquitetura multi-camada AWS: VPC Multi-AZ, ALB + WAF, IAM Roles, KMS, Secrets Manager e RDS privado",
    "Revisar matriz de decisão arquitetural (EBS vs EFS vs S3, ALB vs NLB, SQS vs SNS, RDS vs DynamoDB)",
  ],
  saaCourseRef,
  "Consolidação arquitetural antes dos simulados SAA-C03.",
);
addMilestoneStudyDay(
  "cyber-p3",
  "saa-sim1",
  "Preparação AWS SAA-C03 · Simulado Oficial 01 (Seção 21)",
  [
    "Executar Simulado SAA-C03 #1 (Seção 21) cronometrado em 130 minutos sem pausas",
    "Dissecar cada cenário errado explicando por que a arquitetura gabarito é mais segura, resiliente ou econômica",
  ],
  saaCourseRef,
  "Primeiro simulado completo de Solutions Architect.",
);
addMilestoneStudyDay(
  "cyber-p3",
  "saa-rev1",
  "Revisão Cirúrgica Pós-Simulado #1",
  [
    "Rever aulas pontuais dos tópicos abaixo de 75% (foco recorrente: VPC Peering/Transit Gateway, IAM Federation, S3 Lifecycle e DR)",
    "Montar folha-resumo pessoal dos padrões de alta disponibilidade e segurança em nuvem",
  ],
  saaCourseRef,
  "Ataque direto às lacunas do Simulado #1.",
);
addMilestoneStudyDay(
  "cyber-p3",
  "saa-sim2",
  "Preparação AWS SAA-C03 · Simulado Oficial 02 (Seção 21)",
  [
    "Executar Simulado SAA-C03 #2 (Seção 21) cronometrado em 130 minutos",
    "Validar evolução acima de 80% e revisar questões de criptografia (KMS/SSE) e redes híbridas (VPN/Direct Connect)",
  ],
  saaCourseRef,
  "Segundo simulado completo de validação.",
);
addMilestoneStudyDay(
  "cyber-p3",
  "saa-final-prep",
  "Simulado Oficial AWS Skill Builder & Revisão Leve Pré-Prova",
  [
    "Resolver conjunto oficial SAA-C03 no AWS Skill Builder e confirmar agendamento aplicando o Voucher de 50% OFF",
    "Revisão leve dos resumos de arquitetura e descanso mental para o dia da prova",
  ],
  saaCourseRef,
  "Preparação final sem sobrecarga.",
);
marks.saaExamDay = addMilestoneStudyDay(
  "cyber-p3",
  "saa-exam",
  "MARCO 2 · DIA DA PROVA AWS Certified Solutions Architect – Associate (SAA-C03)",
  [
    "Realizar a prova oficial AWS SAA-C03 em português usando o Voucher de 50% OFF (~R$ 428 / US$ 75)",
    "Publicar o badge oficial no Credly / LinkedIn e atualizar imediatamente a seção de Licenças e Certificados",
  ],
  null,
  "Segunda certificação oficial AWS concluída — diferencial nº 1 das 46 vagas!",
);

marks.proj4End = addProjectDays(
  "cyber-p3",
  "cyber-arquitetura-ia-arb",
  "Projeto 4 (Capstone) · Arquitetura Segura de Nuvem & IA Corporativa (Comitê ARB + STRIDE)",
  [
    "Ler o briefing do CEO/CTO da NovaPay e auditar a arquitetura proposta com vazamento de dados LGPD e IA sem guardrails",
    "Executar Modelagem de Ameaças (STRIDE) mapeando riscos de rede, identidade, banco de dados e Prompt Injection / PII em IA",
    "Projetar a arquitetura AWS Multi-AZ Well-Architected (VPC isolada, WAF, KMS, Guardrails de IA/LGPD, CloudWatch e FinOps)",
    "Escrever o ADR Executivo (Architecture Decision Record) equilibrando Segurança x Custo x Velocidade para aprovação do comitê",
    "Montar página visual executiva interativa simulando a apresentação ao Comitê de Arquitetura (ARB) para leigos e diretoria",
    "Gravar apresentação executiva de 90s (estilo Arquiteto de Segurança) e publicar Capstone completo PT/EN no GitHub e LinkedIn",
  ],
);

marks.careerLessonsEnd = packCourseUnits("cyber-p3", saaCareerUnits);
marks.finalLaunchDay = addMilestoneStudyDay(
  "cyber-p3",
  "lancamento-mercado",
  "Lançamento Oficial · Portfólio Completo, LinkedIn, CV PT/EN & Candidaturas",
  [
    "Revisar os 4 repositórios no GitHub (READMEs com diagramas, vitrines visuais e vídeos de 60s) e fixar no topo do perfil",
    "Atualizar LinkedIn para o Marco Final (CLF-C02 + SAA-C03), atualizar CV PT/EN e disparar 1ª rodada de candidaturas remotas",
  ],
  null,
  "Trilha concluída — pronto para atuar em Cloud / Cloud Security / DevSecOps rumo a Arquiteto de Segurança!",
);

// Monta resumo das 3 fases dinamicamente
const phaseGroups = new Map();
for (const d of days) {
  if (!phaseGroups.has(d.phaseId)) phaseGroups.set(d.phaseId, []);
  phaseGroups.get(d.phaseId).push(d);
}
const phases = ["cyber-p1", "cyber-p2", "cyber-p3"].map((id) => {
  const list = phaseGroups.get(id) ?? [];
  return {
    id,
    title: phaseInfo[id].title,
    priority: phaseInfo[id].priority,
    description: phaseInfo[id].description,
    start: list[0]?.date ?? "",
    end: list.at(-1)?.date ?? "",
    days: list.length,
  };
});

// ============================================================================
// LINKEDIN SEM EXAGERO (Evolução honesta do Título e do Sobre)
// ============================================================================
const careerMilestones = [
  {
    id: "cyber-m0",
    afterDay: 0,
    title: "Marco 0 · Reposicionamento Imediato para Cloud & Segurança (Aplicar Hoje)",
    rationale: "Conecta sua bagagem real em Redes/NOC (Infortel, Zabbix/Grafana, operações 24/7) e Engenharia de Software à transição para Cloud Security & Infraestrutura AWS, sem inventar certificações nem senioridade.",
    linkedinTitle: "Analista de Redes & Operações Críticas (NOC) | Engenharia de Software | Em Especialização: Cloud AWS & Cibersegurança",
    linkedinAbout: "Atuo como Analista de Redes e Comunicação de Dados em ambiente NOC 24/7, responsável por monitoramento de infraestrutura crítica (Zabbix, Grafana), diagnóstico de incidentes de rede, cumprimento de SLAs e estabilidade operacional.\n\nCurso Engenharia de Software e direciono minha especialização prática para Cloud Computing e Cibersegurança (Cloud Security & Arquitetura Segura na AWS) — unindo minha vivência real de redes, protocolos e resposta a incidentes com engenharia moderna em nuvem.\n\nAtualmente aprofundo fundamentos práticos de redes TCP/IP, Linux, arquitetura AWS, Infraestrutura como Código (Terraform), DevSecOps e automação em Python, sempre com foco em segurança aplicada ao negócio e comunicação clara entre times técnicos e gestores.\n\nFoco de atuação: Cloud Engineering, Cloud Security, Infraestrutura AWS, Redes & Segurança e DevSecOps.",
  },
  {
    id: "cyber-m1",
    afterDay: marks.proj1End,
    title: "Marco 1 · AWS Cloud Practitioner (CLF-C02) & Arquitetura de Rede Zero-Trust",
    rationale: "1ª certificação oficial AWS aprovada + Projeto 1 (NovaPay Zero-Trust: VPC, Security Groups, NACLs, hardening Linux e vitrine visual Antes x Depois) publicado no GitHub.",
    linkedinTitle: "Cloud & Network Analyst | AWS Certified Cloud Practitioner (CLF-C02) | Redes, Linux, VPC & Segurança em Nuvem",
    linkedinAbout: "Analista de Redes e Operações Críticas (NOC) certificado AWS Certified Cloud Practitioner (CLF-C02) e graduando em Engenharia de Software, em transição estruturada para Cloud Engineering e Cloud Security.\n\nCombino experiência prática diária em redes, monitoramento (Zabbix/Grafana) e operação 24/7 com fundamentos sólidos de nuvem AWS: segmentação de redes em VPC (subnets públicas e privadas, NAT, Security Groups e NACLs), controle de identidade e acesso (IAM / privilégio mínimo), hardening de servidores Linux e boas práticas de segurança alinhadas à LGPD.\n\nProjeto recente publicado: diagnóstico e redesenho Zero-Trust de rede corporativa na AWS com demonstração visual de redução de superfície de ataque.\n\nPróxima meta em andamento: Terraform (IaC), Docker/Kubernetes, GitHub Actions (DevSecOps) e certificação AWS Solutions Architect Associate (SAA-C03).",
  },
  {
    id: "cyber-m2",
    afterDay: marks.proj2End,
    title: "Marco 2 · Infraestrutura como Código (Terraform), Containers & DevSecOps",
    rationale: "Projeto 2 concluído: Infraestrutura AWS em Terraform + Docker endurecido + esteira GitHub Actions bloqueando PRs inseguros com Checkov, Trivy e Bandit.",
    linkedinTitle: "Cloud & DevSecOps Analyst em formação | AWS CLF-C02 | Terraform (IaC), Docker, Kubernetes & GitHub Actions",
    linkedinAbout: "Profissional de Infraestrutura e Redes (NOC 24/7) certificado AWS Cloud Practitioner (CLF-C02) e graduando em Engenharia de Software, focado em Cloud Security, Infraestrutura como Código (IaC) e DevSecOps.\n\nDesenvolvo e audito ambientes em nuvem de forma reprodutível e segura: provisionamento AWS com Terraform (VPC isolada, RDS privado criptografado, S3 bloqueado, IAM de privilégio mínimo), empacotamento seguro em Docker/Kubernetes e pipelines automatizadas no GitHub Actions com análise estática de segurança (Checkov, Trivy e Bandit) para barrar configurações inseguras antes do deploy.\n\nMeu diferencial é unir a vivência real de quem mantém operações críticas de pé com práticas modernas de segurança preventiva e comunicação clara de risco para áreas de negócio.",
  },
  {
    id: "cyber-m3",
    afterDay: marks.proj3End,
    title: "Marco 3 · Automação de Cloud Security & Mini-CSPM em Python",
    rationale: "Projeto 3 concluído: Auditor automático em Python que avalia IAM, S3 e CloudTrail sob regras CIS/LGPD e gera dashboard visual com Nota de Saúde da Nuvem.",
    linkedinTitle: "Cloud Security & DevSecOps Analyst | AWS CLF-C02 | Terraform, Python Security Automation, IAM, Docker & CI/CD",
    linkedinAbout: "Profissional com experiência sólida em operações críticas de redes (NOC 24/7), certificado AWS Cloud Practitioner (CLF-C02) e graduando em Engenharia de Software, atuando com foco em Cloud Security, DevSecOps e Automação em Python.\n\nO que já construo e entrego na prática:\n• Redes & Segurança AWS: arquitetura Zero-Trust em VPC, Security Groups, NACLs, hardening Linux e políticas IAM de menor privilégio.\n• Infraestrutura como Código & DevSecOps: ambientes AWS em Terraform, containers Docker endurecidos (non-root) e pipelines GitHub Actions com bloqueio automático via Checkov, Trivy e Bandit.\n• Automação de Auditoria (Mini-CSPM em Python): scripts que auditam políticas IAM, buckets S3 e logs CloudTrail com base em boas práticas CIS/LGPD, gerando relatórios executivos visuais com pontuação de risco.\n\nEm reta final de preparação para a certificação AWS Solutions Architect – Associate (SAA-C03).",
  },
  {
    id: "cyber-m4",
    afterDay: marks.saaExamDay,
    title: "Marco 4 · Dupla Certificação AWS (SAA-C03 + CLF-C02)",
    rationale: "2ª certificação oficial aprovada (AWS Solutions Architect Associate — a certificação nº 1 mais pedida nas 46 vagas analisadas!).",
    linkedinTitle: "Cloud & Security Engineer | AWS Certified Solutions Architect (SAA-C03) & CLF-C02 | Terraform, DevSecOps & Python",
    linkedinAbout: "Profissional de Infraestrutura e Cloud Security duplamente certificado AWS — Solutions Architect Associate (SAA-C03) e Cloud Practitioner (CLF-C02) — com base prática em operações críticas de redes (NOC 24/7) e graduação em Engenharia de Software.\n\nProjeto e implemento arquiteturas seguras, resilientes e eficientes em custo na AWS seguindo o AWS Well-Architected Framework: redes Multi-AZ isoladas (VPC, ALB, WAF), criptografia de ponta a ponta (KMS, Secrets Manager), identidade de menor privilégio (IAM), Infraestrutura como Código (Terraform), containers (Docker/Kubernetes), esteiras DevSecOps (GitHub Actions + Checkov/Trivy/Bandit) e automação de auditoria Cloud Security em Python.\n\nFoco de atuação: Cloud Engineer, Cloud Security Engineer, DevSecOps e evolução rumo à Arquitetura de Segurança em Nuvem.",
  },
  {
    id: "cyber-m5",
    afterDay: marks.finalLaunchDay,
    title: "Marco 5 · Formação Completa: Cloud Security & Arquitetura Segura + IA Security",
    rationale: "Todos os 4 projetos de Dupla Camada (incluindo Capstone ARB + STRIDE + IA Security/LGPD) + 2 certificações oficiais AWS concluídos e publicados.",
    linkedinTitle: "Cloud & Security Engineer | AWS SAA-C03 & CLF-C02 | Terraform, DevSecOps, Python, STRIDE & AI Security",
    linkedinAbout: "Cloud & Security Engineer duplamente certificado AWS (Solutions Architect Associate SAA-C03 + Cloud Practitioner CLF-C02), com vivência real em operações críticas de redes (NOC 24/7) e formação em Engenharia de Software.\n\nAjudo equipes de engenharia e negócio a construir e operar ambientes em nuvem seguros, auditáveis e sem gargalos — traduzindo riscos técnicos em decisões claras de arquitetura e retorno financeiro.\n\nO que entrego de ponta a ponta:\n• Arquitetura Cloud & Segurança AWS: desenho Multi-AZ sob o AWS Well-Architected Framework, segmentação Zero-Trust (VPC/WAF/NACLs), IAM de privilégio mínimo, KMS e observabilidade (CloudTrail/CloudWatch).\n• IaC & DevSecOps Preventivo: infraestrutura AWS em Terraform, containers Docker/Kubernetes endurecidos e gates automáticos no GitHub Actions (Checkov, Trivy, Bandit).\n• Automação & Governança (CSPM / LGPD / IA Security): auditores em Python para compliance CIS/LGPD, Modelagem de Ameaças (STRIDE), registros de decisão arquitetural (ADRs) e guardrails de proteção de dados para soluções com IA Corporativa.",
  },
];

// ============================================================================
// COMPETÊNCIAS NO LINKEDIN (desbloqueadas no dia exato de cada conquista)
// ============================================================================
const linkedinSkillMilestones = [
  { id: "cyber-sk-1", afterDay: marks.redesEnd, skill: "TCP/IP & Análise de Tráfego (Wireshark)", evidence: "Conclusão do curso curado de Redes TCP/IP, CIDR, DNS, HTTP/TLS, roteamento e Wireshark." },
  { id: "cyber-sk-2", afterDay: marks.linuxEnd, skill: "Administração Linux & Hardening SSH", evidence: "Conclusão de Linux focado em terminal, permissões, usuários, systemd, logs e acesso seguro." },
  { id: "cyber-sk-3", afterDay: marks.clfExamDay, skill: "Amazon Web Services (AWS)", evidence: "Aprovação no exame oficial AWS Certified Cloud Practitioner (CLF-C02)." },
  { id: "cyber-sk-4", afterDay: marks.clfExamDay, skill: "AWS IAM & Segurança em Nuvem", evidence: "Domínio de Responsabilidade Compartilhada, IAM, KMS, WAF, Shield e conformidade (30% do CLF-C02)." },
  { id: "cyber-sk-5", afterDay: marks.proj1End, skill: "Arquitetura Zero-Trust & Amazon VPC", evidence: "Projeto 1 publicado: blindagem de rede NovaPay com VPC pública/privada, Security Groups e NACLs." },
  { id: "cyber-sk-6", afterDay: marks.terraformEnd, skill: "Terraform (Infraestrutura como Código)", evidence: "Conclusão da trilha AWS + GitHub Actions do curso de Terraform." },
  { id: "cyber-sk-7", afterDay: marks.dockerEnd, skill: "Docker & Containers Seguros", evidence: "Conclusão de Docker com imagens, redes isoladas, Compose e boas práticas de segurança." },
  { id: "cyber-sk-8", afterDay: marks.dockerEnd, skill: "Kubernetes (Fundamentos de Orquestração)", evidence: "Conclusão da Seção 10 (Kubernetes) integrada ao fluxo de containers." },
  { id: "cyber-sk-9", afterDay: marks.ghaEnd, skill: "GitHub Actions & CI/CD", evidence: "Conclusão de GitHub Actions com pipelines automatizadas e gates de segurança." },
  { id: "cyber-sk-10", afterDay: marks.proj2End, skill: "DevSecOps (Checkov, Trivy & Bandit)", evidence: "Projeto 2 publicado: esteira 'Porteira Fechada' travando deploys vulneráveis automaticamente." },
  { id: "cyber-sk-11", afterDay: marks.pythonEnd, skill: "Python para Automação & Segurança", evidence: "Conclusão da trilha cirúrgica de Python (os, json, csv, secrets, argparse, requests, subprocess)." },
  { id: "cyber-sk-12", afterDay: marks.proj3End, skill: "CSPM & Auditoria de Cloud Security", evidence: "Projeto 3 publicado: auditor Mini-CSPM em Python gerando Nota de Saúde CIS/LGPD." },
  { id: "cyber-sk-13", afterDay: marks.saaExamDay, skill: "AWS Solutions Architecture (SAA-C03)", evidence: "Aprovação no exame oficial AWS Solutions Architect Associate (SAA-C03)." },
  { id: "cyber-sk-14", afterDay: marks.proj4End, skill: "Modelagem de Ameaças (STRIDE) & AI Security", evidence: "Projeto 4 Capstone publicado: revisão de arquitetura ARB com STRIDE e guardrails de dados para IA." },
];

// ============================================================================
// POSTS NO LINKEDIN (Linguagem clara para recrutadores técnicos e leigos!)
// ============================================================================
const careerPosts = [
  {
    id: "cyber-post-1",
    afterDay: marks.fase1Lab,
    title: "Por que quem sai do NOC / Redes tem vantagem real em Cloud Security",
    hook: "Muita gente tenta aprender segurança na nuvem sem entender sub-redes, DNS, portas e Linux — e trava no primeiro incidente real.",
    visualTip: "Mostre um print limpo de uma captura no Wireshark ou um diagrama simples explicando por que deixar a porta 22/3306 aberta para 0.0.0.0/0 é um convite para invasão.",
    outline: [
      "Como 3+ anos olhando incidentes reais em NOC ajudam a enxergar falhas antes de virar crise.",
      "Os 3 fundamentos de Redes e Linux que resolvem metade dos chamados de Cloud Security.",
      "Próximo passo da jornada: preparação oficial para a AWS Cloud Practitioner (CLF-C02).",
    ],
    copyText: "Muita gente tenta começar em Cloud Security pulando Redes e Linux — e trava na primeira análise de firewall ou VPC.\n\nTrabalhando no dia a dia em operações críticas (NOC), aprendi na prática que a nuvem continua obedecendo aos mesmos fundamentos: IP/CIDR, roteamento, DNS, portas TCP/UDP, SSH e permissões no Linux.\n\nFechei a Fase 1 da minha especialização em Cloud & Segurança consolidando TCP/IP com Wireshark e administração Linux.\n\nPróxima parada: AWS Certified Cloud Practitioner (CLF-C02) e meu primeiro projeto prático de rede Zero-Trust na AWS. Seguimos construindo com base sólida!",
  },
  {
    id: "cyber-post-2",
    afterDay: marks.clfExamDay,
    title: "Aprovado na AWS Certified Cloud Practitioner (CLF-C02)!",
    hook: "Primeira certificação oficial AWS conquistada! Mais importante que o selo foi consolidar a base de Segurança e Responsabilidade Compartilhada.",
    visualTip: "Anexe a imagem oficial do badge AWS CLF-C02 do Credly + um resumo visual de 3 aprendizados práticos sobre o domínio de Segurança (30% da prova).",
    outline: [
      "Como conciliei rotina de plantão no NOC + rampa progressiva de estudos até a aprovação.",
      "O que mais me marcou no domínio de Segurança (IAM, KMS, WAF, CloudTrail e Responsabilidade Compartilhada).",
      "Próximo passo imediato: aplicar tudo no Projeto 1 de rede Zero-Trust e mirar na AWS SAA-C03.",
    ],
    copyText: "Conquista desbloqueada: aprovado na certificação oficial AWS Certified Cloud Practitioner (CLF-C02)!\n\nConciliar rotina de NOC 24/7 com estudo consistente exige método — comecei com 1h por dia e fui subindo o ritmo a cada duas semanas até chegar pronto na prova.\n\nO ponto alto para mim foi o domínio de Segurança e Conformidade (30% do exame): Modelo de Responsabilidade Compartilhada, IAM com privilégio mínimo, KMS, WAF e observabilidade com CloudTrail.\n\nAgora vou transformar a teoria em código: já começo o projeto de blindagem de rede Zero-Trust na AWS e sigo rumo à certificação AWS Solutions Architect Associate (SAA-C03).",
  },
  {
    id: "cyber-post-3",
    afterDay: marks.proj1End,
    title: "Projeto 1: Como transformar uma rede exposta na nuvem em arquitetura Zero-Trust",
    hook: "Em vez de só mostrar código no GitHub, montei uma vitrine visual 'Antes x Depois' para qualquer gestor entender em 60 segundos o risco que foi eliminado.",
    visualTip: "Grave um vídeo de 60 segundos navegando pela página visual 'Antes x Depois' (semáforo vermelho -> verde) e pelo diagrama da VPC isolada.",
    outline: [
      "O erro clássico de empresas em crescimento: banco de dados e SSH expostos para a internet inteira.",
      "A correção técnica: VPC com subnets públicas/privadas, Security Groups restritos, NACLs e hardening Linux.",
      "O impacto para o negócio explicado sem jargão técnico + link do repositório.",
    ],
    copyText: "Um erro muito comum em empresas que migram rápido para a nuvem: colocar servidores e banco de dados na mesma rede pública com portas administrativas abertas para 0.0.0.0/0.\n\nNo meu Projeto 1 de portfólio (case fictício NovaPay), fiz o diagnóstico completo e redesenhei a arquitetura no padrão Zero-Trust:\n• Isolamento total do banco em subnet privada (zero acesso direto da internet)\n• Security Groups e NACLs seguindo privilégio mínimo\n• Hardening de servidor Linux (SSH sem root e sem senha)\n\nAlém da documentação técnica no GitHub, criei uma vitrine visual 'Antes x Depois' para que recrutadores e gestores não-técnicos enxerguem o risco eliminado em menos de 1 minuto.\n\nConfira o vídeo de 60s e o link do projeto nos comentários!",
  },
  {
    id: "cyber-post-4",
    afterDay: marks.proj2End,
    title: "Projeto 2: Esteira DevSecOps 'Porteira Fechada' — barrando erro humano antes de ir pro ar",
    hook: "Confiar que ninguém vai esquecer uma senha no código ou um bucket S3 aberto é receita para incidente. Eu automatizei o bloqueio no GitHub Actions.",
    visualTip: "Mostre um vídeo curto ou carrossel com 2 telas: (1) Pull Request barrado em vermelho pelo Checkov/Trivy/Bandit, e (2) Pull Request corrigido ficando verde.",
    outline: [
      "Por que segurança manual na sexta-feira à tarde sempre falha sob pressão de entrega.",
      "Como Terraform + Docker non-root + Checkov/Trivy/Bandit no GitHub Actions funcionam como um 'guarda digital'.",
      "Quanto retrabalho e exposição LGPD uma esteira preventiva evita.",
    ],
    copyText: "Segurança não pode depender de alguém lembrar de conferir cada linha antes do deploy.\n\nFechei meu Projeto 2 de Cloud Security & DevSecOps construindo uma esteira 'Porteira Fechada':\n1. Infraestrutura AWS 100% em Terraform (VPC isolada, RDS criptografado, S3 privado)\n2. Container Docker multi-stage endurecido (rodando sem privilégio root)\n3. Pipeline no GitHub Actions com Checkov (IaC), Trivy (containers) e Bandit (código)\n\nNo vídeo de 60s abaixo eu simulo um desenvolvedor tentando subir um banco público e uma senha no código — a esteira trava o deploy automaticamente em segundos antes de chegar em produção.\n\nCódigo, pipeline e estudo de caso completo no GitHub!",
  },
  {
    id: "cyber-post-5",
    afterDay: marks.proj3End,
    title: "Projeto 3: Mini-CSPM em Python que dá uma Nota de Saúde (0 a 100) para a nuvem",
    hook: "Como explicar para um diretor que uma permissão '*:*' no IAM ou um bucket S3 aberto pode custar milhões? Com uma nota de 0 a 100 em 1 clique.",
    visualTip: "Print ou vídeo curto mostrando o script Python rodando e gerando o dashboard HTML passando a Nota de Saúde de 42/100 (vermelho) para 94/100 (verde).",
    outline: [
      "O problema real de contas AWS que crescem rápido: chaves antigas, admins esquecidos e CloudTrail desligado.",
      "Como construí o auditor em Python aplicando 10 verificações inspiradas no CIS Benchmark e LGPD.",
      "Por que gerar um relatório visual executivo aproxima Segurança da diretoria.",
    ],
    copyText: "Quando a área de Segurança entrega um JSON de 500 linhas para a diretoria, nada acontece. Quando entrega uma Nota de Saúde de 0 a 100 mostrando os 5 riscos financeiros mais urgentes, a correção é aprovada na hora.\n\nNo meu Projeto 3, desenvolvi um auditor automático de Cloud Security (Mini-CSPM) em Python que analisa políticas IAM, buckets S3 e eventos do CloudTrail com base em boas práticas CIS Benchmark e LGPD:\n• Identifica permissões curinga ('*:*'), chaves sem rotação e buckets públicos\n• Gera um relatório HTML visual em 1 clique ('Antes 42/100 -> Depois 94/100')\n• Traduz cada falha técnica em plano de ação claro para gestores\n\nLink do código e demonstração nos comentários!",
  },
  {
    id: "cyber-post-6",
    afterDay: marks.saaExamDay,
    title: "Dupla Certificação AWS: aprovado na Solutions Architect Associate (SAA-C03)!",
    hook: "Usei o voucher de 50% OFF da minha primeira prova, mergulhei em arquitetura Multi-AZ, redes e criptografia — e conquistei a AWS SAA-C03!",
    visualTip: "Anexe o badge oficial AWS Solutions Architect Associate (SAA-C03) ao lado do CLF-C02 e destaque os 3 pilares que mais mudaram sua forma de desenhar sistemas.",
    outline: [
      "A diferença entre conhecer serviços (CLF-C02) e desenhar arquiteturas resilientes e seguras (SAA-C03).",
      "Os temas que mais exigiram raciocínio arquitetural: VPC, IAM avançado, KMS, alta disponibilidade e custo.",
      "Próximo passo final: Projeto Capstone de Arquitetura Segura + IA Corporativa (ARB/STRIDE).",
    ],
    copyText: "Mais um marco gigante alcançado: aprovado na AWS Certified Solutions Architect – Associate (SAA-C03)!\n\nAo analisar dezenas de vagas reais de Cloud e Cloud Security, vi que a SAA-C03 era a certificação nº 1 mais pedida pelo mercado — e agora entendo exatamente o porquê. Ela obriga você a pensar como Arquiteto: equilibrando segurança, alta disponibilidade, performance e custo em cada decisão.\n\nCom a dupla CLF-C02 + SAA-C03 e 3 projetos práticos publicados, entro agora no meu Projeto Capstone final: revisão completa de arquitetura segura para nuvem + IA Corporativa com modelagem de ameaças STRIDE.",
  },
  {
    id: "cyber-post-7",
    afterDay: marks.proj4End,
    title: "Projeto Capstone: Como aprovar IA Corporativa na AWS sem violar a LGPD (Comitê ARB + STRIDE)",
    hook: "26% das vagas de segurança que analisei já cobram AI Security. Simulei uma revisão real de arquitetura (ARB) barrando vazamento de dados para LLMs.",
    visualTip: "Vídeo de 90s apresentando a página executiva do Comitê ARB: diagrama Multi-AZ, matriz STRIDE e tabela de trade-off Segurança x Custo x Velocidade.",
    outline: [
      "O dilema real das empresas hoje: querer velocidade com IA Generativa sem vazar CPFs e segredos na nuvem.",
      "Como apliquei Modelagem de Ameaças (STRIDE) + AWS Well-Architected + Guardrails de dados.",
      "O papel do Arquiteto de Segurança: não dizer 'não', mas mostrar o caminho seguro viável.",
    ],
    copyText: "O papel de quem trabalha com Arquitetura de Segurança não é ser o 'departamento do não' — é viabilizar projetos críticos de negócio sem expor a empresa a vazamentos ou multas da LGPD.\n\nNo meu Projeto Capstone, simulei uma reunião real de Comitê de Arquitetura (ARB) para uma fintech que queria lançar um módulo com IA na AWS:\n• Auditei a proposta original (banco exposto, chaves no frontend e envio de PII sem mascaramento)\n• Apliquei Modelagem de Ameaças STRIDE e escrevi o ADR executivo\n• Desenhei a arquitetura AWS Multi-AZ com WAF, KMS, isolamento de rede e guardrails LGPD para IA\n\nVeja a apresentação executiva e a documentação completa no meu GitHub!",
  },
  {
    id: "cyber-post-8",
    afterDay: marks.finalLaunchDay,
    title: "Jornada completa em números: do NOC à dupla certificação AWS + 4 projetos de Cloud Security",
    hook: `Sem atalhos e sem inventar senioridade: tudo que construí na prática em ${days.length} dias de estudo em cima de 46 vagas reais do mercado.`,
    visualTip: "Carrossel de 5 slides: (1) Ponto de partida no NOC, (2) 2 Certificações AWS, (3) Os 4 Projetos com QR/link, (4) Stack real, (5) Aberto a oportunidades remotas.",
    outline: [
      "A decisão de guiar 100% dos estudos por vagas reais em vez de acumular certificados aleatórios.",
      "Resumo dos 4 projetos publicados (Zero-Trust, DevSecOps, Mini-CSPM Python e Arquitetura ARB + IA Security).",
      "Aberto a oportunidades 100% remotas em Cloud Engineering, Cloud Security e DevSecOps.",
    ],
    copyText: `Encerrando um ciclo de ${days.length} dias de execução consistente — saindo da operação 24/7 de redes (NOC) com um portfólio sólido em Cloud & Cibersegurança:\n\n• 2 Certificações oficiais AWS: Cloud Practitioner (CLF-C02) e Solutions Architect Associate (SAA-C03)\n• 4 projetos reais com camada técnica no GitHub + vitrine visual para gestores:\n  1. Rede Zero-Trust & Hardening Linux na AWS\n  2. Infraestrutura Terraform + Esteira DevSecOps (Checkov/Trivy/Bandit)\n  3. Mini-CSPM em Python com Nota de Saúde CIS/LGPD\n  4. Revisão de Arquitetura Segura (ARB/STRIDE) para Nuvem + IA Corporativa\n\nEstou aberto a conversas para posições remotas de Cloud Engineer, Analista de Cloud Security e DevSecOps. Ficarei feliz em trocar uma ideia!`,
  },
];

// ============================================================================
// VAGAS & CURRÍCULO (Baseado nas 46 vagas reais de vagascyber.md)
// ============================================================================
const jobMilestones = [
  {
    id: "cyber-job-0",
    afterDay: 10,
    stageLabel: "Estágio 1 · Aquecimento de Mercado (Redes TCP/IP + NOC 24/7)",
    mode: "Treino de Aplicações (5 vagas · Redes / NOC Remoto / Infra Jr)",
    roles: ["Analista de Redes Júnior", "Analista de NOC (Remoto)", "Analista de Infraestrutura Jr", "Suporte de Redes N2/N3"],
    booleanSearchBr: '("Analista de Redes" OR "NOC" OR "Infraestrutura de Redes" OR "Redes e Segurança") AND ("TCP/IP" OR "Zabbix" OR "Grafana" OR "Firewall" OR "Linux") NOT "Sênior" NOT "Estágio"',
    booleanSearchGlobal: '("Network Analyst" OR "NOC Engineer" OR "Network Support") AND ("TCP/IP" OR "Linux" OR "Zabbix" OR "Firewall") AND "Remote"',
    cvHeadline: "Analista de Redes & Operações Críticas (NOC 24/7) | TCP/IP, Wireshark, Zabbix, Grafana & Engenharia de Software",
    atsKeywords: ["NOC", "Redes", "TCP/IP", "Wireshark", "Zabbix", "Grafana", "DNS", "DHCP", "SSH", "Firewall", "SLA", "Infraestrutura"],
    cvSteps: [
      "Revisar se o CV destaca sua experiência real de 2+ anos no NOC (Zabbix, Grafana, diagnóstico TCP/IP e SLAs 24/7)",
      "Copiar a pesquisa booleana BR acima, selecionar 5 vagas reais e mandar no chat da IA (dizendo 'estou no Dia 10') para validar antes de aplicar",
      "Aplicar nas 5 vagas validadas (objetivo: movimentar o LinkedIn, testar resposta do mercado e mapear requisitos reais)",
    ],
    cvBullets: [
      "Analista de Redes e Comunicação de Dados em ambiente NOC 24/7, atuando no monitoramento de infraestrutura crítica (Zabbix, Grafana) e análise de causa raiz.",
      "Domínio prático de fundamentos TCP/IP, DNS, HTTP/HTTPS, SSH, portas de rede e diagnóstico de tráfego com Wireshark.",
      "Graduando em Engenharia de Software com foco estruturado em transição para Cloud Security e Infraestrutura AWS.",
    ],
  },
  {
    id: "cyber-job-linux",
    afterDay: marks.fase1Lab,
    stageLabel: "Estágio 2 · Redes TCP/IP + Linux & Hardening",
    mode: "Aplicações Práticas (5 vagas · Infra Linux / Redes & Segurança Jr / SOC N1)",
    roles: ["Analista de Infraestrutura Linux Jr", "Analista de Redes & Segurança Jr", "Analista de Segurança N1 / SOC N1", "Suporte Cloud & Linux N2"],
    booleanSearchBr: '("Linux" AND ("Redes" OR "Infraestrutura" OR "NOC" OR "SOC" OR "Segurança")) AND ("SSH" OR "Firewall" OR "TCP/IP" OR "Zabbix" OR "Cloud") NOT "Sênior" NOT "Especialista"',
    booleanSearchGlobal: '("Linux Administrator" OR "Junior Infrastructure" OR "NOC" OR "SOC L1") AND ("Linux" AND ("Networking" OR "Firewall" OR "Cloud")) AND "Remote"',
    cvHeadline: "Analista de Redes & Infraestrutura Linux | NOC 24/7, TCP/IP, Hardening SSH/Firewall & Cloud AWS em Formação",
    atsKeywords: ["Linux", "SSH", "Firewall", "UFW", "systemd", "TCP/IP", "CIDR", "Wireshark", "NOC", "Zabbix", "Grafana", "Segurança da Informação"],
    cvSteps: [
      "Adicionar Linux (permissões, systemd, SSH hardening e firewall) + Desafio Escudo Linux no currículo e no LinkedIn",
      "Copiar a pesquisa booleana BR, escolher 5 vagas de Infra Linux / Redes & Segurança Jr e validar com a IA no chat antes de aplicar",
      "Anotar os 3 requisitos mais repetidos nas vagas desta semana para reforçar durante os estudos da AWS",
    ],
    cvBullets: [
      "Administração e hardening de servidores Linux (controle de usuários/permissões, systemd, firewall restritivo e acesso SSH seguro sem root/senha).",
      "Diagnóstico de redes corporativas em operação 24/7 (CIDR/sub-redes, roteamento, DNS, Wireshark, Zabbix e Grafana).",
      "Experiência prática em análise de logs de autenticação SSH e contenção de exposição indevida de portas críticas.",
    ],
  },
  {
    id: "cyber-job-aws-base",
    afterDay: Math.max(marks.fase1Lab + 5, marks.clfLessonsEnd - 3),
    stageLabel: "Estágio 3 · Base AWS em Formação (IAM, VPC, EC2 & Segurança)",
    mode: "Primeiras Aplicações em Cloud AWS (5 vagas · Cloud Support / Cloud Jr)",
    roles: ["Cloud Support Engineer Jr", "Analista Cloud AWS Júnior", "Analista de Infraestrutura Cloud", "Analista de Segurança Cloud Jr"],
    booleanSearchBr: '("Cloud" OR "AWS") AND ("Linux" OR "Redes" OR "VPC" OR "IAM") AND ("Júnior" OR "Jr" OR "Support" OR "Analista") NOT "Sênior" NOT "Principal"',
    booleanSearchGlobal: '("Cloud Support" OR "Junior Cloud Engineer" OR "AWS Support") AND ("Linux" OR "IAM" OR "VPC") AND "Remote"',
    cvHeadline: "Analista de Redes, Linux & Cloud AWS (em preparação CLF-C02) | IAM, VPC, EC2, S3 & Operações Críticas",
    atsKeywords: ["AWS", "IAM", "VPC", "EC2", "S3", "CloudTrail", "Linux", "TCP/IP", "NOC", "Segurança em Nuvem", "Cloud Support"],
    cvSteps: [
      "Incluir seção 'Em preparação para AWS Certified Cloud Practitioner (CLF-C02 — exame agendado)' com os serviços já dominados",
      "Copiar a pesquisa booleana BR, separar 5 vagas reais de Cloud Support / Cloud Jr e validar no chat da IA antes de enviar",
      "Testar aderência do currículo nas primeiras vagas Cloud enquanto entra na reta final de simulados da CLF-C02",
    ],
    cvBullets: [
      "Base prática em serviços essenciais AWS (IAM com menor privilégio, VPC, EC2, S3, KMS, WAF e CloudTrail) combinada com vivência diária em NOC 24/7.",
      "Sólida base em Redes TCP/IP e administração Linux aplicada à resolução de incidentes e segurança de ambientes em nuvem.",
      "Em reta final de certificação oficial AWS Certified Cloud Practitioner (CLF-C02).",
    ],
  },
  {
    id: "cyber-job-1",
    afterDay: marks.proj1End,
    stageLabel: "Estágio 4 · Pós AWS CLF-C02 + Projeto Zero-Trust",
    mode: "Entrada Remota Brasil (Cloud Support / Infra AWS / Cloud Security Jr)",
    roles: ["Analista de Cloud Júnior", "Cloud Support Engineer", "Analista de Infraestrutura AWS", "Analista de Redes & Segurança Júnior"],
    booleanSearchBr: '("Cloud" OR "AWS" OR "Cloud Support") AND ("Redes" OR "Linux" OR "VPC" OR "IAM") AND ("Júnior" OR "Jr" OR "Analista") NOT "Sênior"',
    booleanSearchGlobal: '("Cloud Support" OR "Junior Cloud" OR "AWS") AND ("Linux" OR "Networking" OR "IAM") AND "Remote"',
    cvHeadline: "Analista de Redes & Cloud (AWS CLF-C02) | Linux, TCP/IP, VPC, IAM & Segurança em Nuvem",
    atsKeywords: ["AWS", "CLF-C02", "VPC", "IAM", "Linux", "TCP/IP", "Wireshark", "Zero-Trust", "NOC", "Zabbix", "Grafana", "Segurança em Nuvem"],
    cvSteps: [
      "Adicionar o selo oficial AWS Certified Cloud Practitioner (CLF-C02) com link de verificação do Credly no topo do CV",
      "Incluir o Projeto 1 (NovaPay Zero-Trust) na seção Projetos com link do GitHub e resumo de impacto em 2 linhas",
      "Escolher 5 vagas reais desta busca, validar com a IA no chat e aplicar já levando a certificação AWS + Projeto 1",
    ],
    cvBullets: [
      "Certificado AWS Certified Cloud Practitioner (CLF-C02) com domínio prático de VPC, IAM, Security Groups, NACLs e modelo de responsabilidade compartilhada.",
      "Experiência em operação crítica de redes (NOC 24/7) conduzindo diagnóstico de incidentes TCP/IP, monitoramento contínuo (Zabbix/Grafana) e manutenção de SLAs.",
      "Projetei arquitetura de rede Zero-Trust na AWS com isolamento de banco de dados em subnet privada e hardening SSH/firewall em Linux, eliminando exposição direta à internet.",
    ],
  },
  {
    id: "cyber-job-2",
    afterDay: marks.proj2End,
    stageLabel: "Estágio 5 · Pós Terraform, Docker/K8s & DevSecOps",
    mode: "Vagas Remotas Brasil (Cloud / DevSecOps Jr)",
    roles: ["Analista de DevSecOps Júnior", "Cloud Security Analyst Jr", "Engenheiro Cloud Júnior", "DevOps / Infraestrutura AWS"],
    booleanSearchBr: '("Cloud Security" OR "DevSecOps" OR "Cloud Engineer" OR "DevOps") AND ("AWS" OR "Terraform") AND ("Docker" OR "GitHub Actions" OR "CI/CD") NOT "Principal"',
    booleanSearchGlobal: '("DevSecOps" OR "Cloud Security" OR "Cloud Engineer") AND "AWS" AND "Terraform" AND ("Docker" OR "CI/CD") AND "Remote"',
    cvHeadline: "Cloud & DevSecOps Analyst | AWS CLF-C02 | Terraform (IaC), Docker, Kubernetes & GitHub Actions",
    atsKeywords: ["AWS", "Terraform", "IaC", "DevSecOps", "Docker", "Kubernetes", "GitHub Actions", "CI/CD", "Checkov", "Trivy", "Bandit", "VPC", "IAM"],
    cvSteps: [
      "Adicionar seção de Stack Técnica agrupada por Cloud/IaC, Containers, DevSecOps/CI-CD e Redes/Linux",
      "Inserir o Projeto 2 (Esteira DevSecOps 'Porteira Fechada') destacando bloqueio automático de PRs vulneráveis",
      "Selecionar 5 vagas remotas de DevSecOps / Cloud Jr desta busca, validar com a IA no chat e aplicar hoje",
    ],
    cvBullets: [
      "Implementei infraestrutura AWS modular em Terraform (VPC isolada, RDS privado criptografado, S3 bloqueado e IAM de menor privilégio).",
      "Construí esteira DevSecOps no GitHub Actions integrando Checkov (IaC), Trivy (containers) e Bandit (SAST), bloqueando automaticamente merges com falhas críticas ou segredos expostos.",
      "Endureci imagens Docker multi-stage (usuário non-root e redução de superfície de ataque) com orquestração básica em Kubernetes.",
    ],
    englishCv: {
      headline: "Cloud & DevSecOps Analyst | AWS Certified (CLF-C02) | Terraform, Docker, Kubernetes & GitHub Actions",
      summary: "Software Engineering student and Telecom NOC Network Analyst with 24/7 mission-critical operations background, transitioning into Cloud Security and DevSecOps. Hands-on experience with AWS, Terraform (IaC), hardened Docker containers, and automated CI/CD security gates.",
      bullets: [
        "Built modular AWS infrastructure in Terraform enforcing Zero-Trust networking (private subnets, strict Security Groups, encrypted RDS, private S3).",
        "Implemented automated GitHub Actions DevSecOps pipeline with Checkov, Trivy, and Bandit blocking misconfigurations and leaked secrets before deployment.",
        "Leveraged 24/7 NOC network troubleshooting experience (TCP/IP, Linux, Zabbix, Grafana) to design observable and resilient cloud environments.",
      ],
    },
  },
  {
    id: "cyber-job-3",
    afterDay: marks.proj3End,
    stageLabel: "Estágio 6 · Pós Python & Mini-CSPM",
    mode: "Vagas Remotas Brasil + Primeiras Aplicações LatAm/Global",
    roles: ["Analista de Cloud Security", "Engenheiro de Segurança em Nuvem Jr/Pl", "DevSecOps Engineer", "Cloud Engineer (AWS + Python)"],
    booleanSearchBr: '("Cloud Security" OR "Segurança em Nuvem" OR "DevSecOps") AND "AWS" AND ("Terraform" OR "Python") AND ("IAM" OR "CSPM" OR "CIS" OR "LGPD")',
    booleanSearchGlobal: '("Cloud Security Engineer" OR "DevSecOps Engineer") AND "AWS" AND "Terraform" AND "Python" AND "Remote"',
    cvHeadline: "Cloud Security & DevSecOps Analyst | AWS CLF-C02 | Terraform, Python Security Automation, Docker & CI/CD",
    atsKeywords: ["Cloud Security", "AWS", "Python", "CSPM", "IAM", "CIS Benchmark", "LGPD", "CloudTrail", "Terraform", "DevSecOps", "Docker", "GitHub Actions"],
    cvSteps: [
      "Adicionar o Projeto 3 (Mini-CSPM em Python) destacando automação de auditoria CIS/LGPD e relatório executivo visual",
      "Revisar versão em inglês do CV (1 página, formato ATS limpo sem colunas complexas)",
      "Escolher 5 vagas de Cloud Security / DevSecOps (BR ou LatAm), validar no chat da IA e aplicar hoje",
    ],
    cvBullets: [
      "Desenvolvi auditor automático de segurança em nuvem (Mini-CSPM) em Python para análise de políticas IAM, buckets S3 e eventos CloudTrail sob regras CIS Benchmark e LGPD.",
      "Criei gerador de scorecard executivo (0 a 100) traduzindo falhas técnicas de nuvem em prioridades de risco e plano de remediação para gestores.",
      "Combinei Terraform, GitHub Actions e Python para criar controles preventivos e detectivos de ponta a ponta em ambientes AWS.",
    ],
    englishCv: {
      headline: "Cloud Security & DevSecOps Analyst | AWS CLF-C02 | Terraform, Python Automation, IAM & CI/CD",
      summary: "Cloud Security focused engineer with mission-critical Telecom NOC background and Software Engineering studies. Specialized in AWS Zero-Trust networking, Terraform IaC, automated DevSecOps pipelines, and Python security auditing.",
      bullets: [
        "Developed a Python Cloud Security auditing tool (Mini-CSPM) scanning IAM policies, S3 buckets, and CloudTrail logs against CIS Benchmark controls.",
        "Automated security compliance gates in GitHub Actions (Checkov, Trivy, Bandit) preventing misconfigured Terraform and container deployments.",
        "Produced executive visual health reports (0–100 risk scoring) translating technical cloud findings into clear business remediation plans.",
      ],
    },
  },
  {
    id: "cyber-job-saa",
    afterDay: marks.saaExamDay,
    stageLabel: "Estágio 7 · Dupla Certificação AWS (SAA-C03 + CLF-C02)",
    mode: "Vagas Remotas Brasil (Cloud / Cloud Security Jr Avançado & Pleno)",
    roles: ["Cloud Engineer AWS (SAA-C03)", "Cloud Security Engineer", "DevSecOps Engineer", "Solutions Architect Jr"],
    booleanSearchBr: '("AWS" AND ("Solutions Architect" OR "SAA" OR "Cloud Security" OR "Cloud Engineer")) AND ("Terraform" OR "Python" OR "IAM" OR "VPC")',
    booleanSearchGlobal: '("AWS Solutions Architect" OR "Cloud Security Engineer" OR "AWS Cloud Engineer") AND ("SAA" OR "Terraform") AND "Remote"',
    cvHeadline: "Cloud & Security Engineer | AWS Certified Solutions Architect (SAA-C03) & CLF-C02 | Terraform, DevSecOps & Python",
    atsKeywords: ["AWS Solutions Architect", "SAA-C03", "CLF-C02", "Well-Architected", "Cloud Security", "VPC", "KMS", "WAF", "Terraform", "DevSecOps", "Python"],
    cvSteps: [
      "Atualizar imediatamente o selo oficial AWS Solutions Architect Associate (SAA-C03) no topo do CV e no LinkedIn",
      "Copiar a nova pesquisa booleana focada em SAA-C03 / Cloud Security, selecionar 5 vagas e validar no chat da IA",
      "Aplicar nas 5 vagas validadas já destacando a dupla certificação AWS + 3 projetos publicados",
    ],
    cvBullets: [
      "Duplamente certificado AWS (Solutions Architect Associate SAA-C03 e Cloud Practitioner CLF-C02), projetando arquiteturas Multi-AZ seguras e eficientes em custo.",
      "Domínio prático de Terraform, Docker/Kubernetes, GitHub Actions DevSecOps e automação de auditoria Cloud Security em Python.",
      "Vivência real em operações críticas 24/7 (NOC) aplicada à resiliência, observabilidade e resposta a incidentes em nuvem.",
    ],
    englishCv: {
      headline: "Cloud & Security Engineer | AWS Solutions Architect (SAA-C03) & CLF-C02 | Terraform, DevSecOps & Python",
      summary: "Dual AWS-certified Cloud & Security Engineer (SAA-C03, CLF-C02) combining 24/7 Telecom NOC operations experience with Software Engineering. Hands-on portfolio covering AWS Zero-Trust networking, Terraform IaC, automated DevSecOps gates, and Python CSPM auditing.",
      bullets: [
        "Earned both AWS Certified Solutions Architect – Associate (SAA-C03) and AWS Cloud Practitioner (CLF-C02).",
        "Architected secure Multi-AZ AWS workloads applying Well-Architected best practices (VPC isolation, KMS, WAF, least-privilege IAM).",
        "Delivered production-style Terraform IaC, GitHub Actions security gates (Checkov/Trivy/Bandit), and Python CIS security audits.",
      ],
    },
  },
  {
    id: "cyber-job-4",
    afterDay: marks.finalLaunchDay,
    stageLabel: "Estágio 8 · Formação Completa (AWS SAA-C03 + Capstone ARB/IA Security)",
    mode: "Alta Competitividade Remota Brasil (Jr Avançado / Pleno) & Global",
    roles: ["Cloud Security Engineer", "Cloud Engineer AWS (SAA-C03)", "DevSecOps Engineer", "Analista de Arquitetura de Segurança", "Solutions Architect Jr (Cloud/Security)"],
    booleanSearchBr: '("Cloud Security" OR "Arquiteto de Segurança" OR "Cloud Engineer" OR "DevSecOps" OR "Solutions Architect") AND ("AWS" OR "SAA-C03") AND ("Terraform" OR "STRIDE" OR "IAM")',
    booleanSearchGlobal: '("Cloud Security Engineer" OR "Security Architect" OR "AWS Cloud Engineer") AND ("SAA" OR "Terraform") AND ("Python" OR "DevSecOps") AND "Remote"',
    cvHeadline: "Cloud & Security Engineer | AWS Solutions Architect (SAA-C03) & CLF-C02 | Terraform, DevSecOps, Python & AI Security",
    atsKeywords: ["AWS Solutions Architect", "SAA-C03", "CLF-C02", "Cloud Security", "Well-Architected", "Zero-Trust", "Terraform", "DevSecOps", "Docker", "Kubernetes", "Python", "CSPM", "STRIDE", "ADR", "AI Security", "LGPD"],
    cvSteps: [
      "Destacar no topo a dupla certificação oficial AWS (SAA-C03 + CLF-C02) e o portfólio com 4 projetos de Dupla Camada",
      "Adicionar o Projeto Capstone (ARB + STRIDE + Guardrails de IA/LGPD) com foco em visão de arquitetura e negócio",
      "Preparar pitch de 90 segundos em PT/EN e disparar 5 aplicações estratégicas validadas no chat da IA",
    ],
    cvBullets: [
      "Duplamente certificado AWS (Solutions Architect Associate SAA-C03 e Cloud Practitioner CLF-C02), aplicando o AWS Well-Architected Framework em arquiteturas Multi-AZ seguras e eficientes em custo.",
      "Conduzi revisão completa de arquitetura (ARB) com Modelagem de Ameaças STRIDE, ADR executivo e guardrails LGPD para implantação segura de cargas de IA corporativa na AWS.",
      "Entreguei ecossistema completo de segurança em nuvem: Zero-Trust VPC, Terraform modular, esteira DevSecOps (Checkov/Trivy/Bandit) e auditor Mini-CSPM em Python.",
    ],
    englishCv: {
      headline: "Cloud & Security Engineer | AWS Solutions Architect (SAA-C03) & CLF-C02 | Terraform, DevSecOps, Python & AI Security",
      summary: "Dual AWS-certified Cloud & Security Engineer (SAA-C03, CLF-C02) combining 24/7 Telecom NOC operations experience with Software Engineering. Proven hands-on portfolio across AWS Zero-Trust architecture, Terraform IaC, DevSecOps pipelines, Python CSPM auditing, and STRIDE threat modeling for enterprise Cloud & AI workloads.",
      bullets: [
        "Designed Multi-AZ AWS architectures aligned with the Well-Architected Framework, balancing security, high availability, and FinOps cost efficiency.",
        "Led a simulated Architecture Review Board (ARB) applying STRIDE threat modeling, ADRs, and LGPD/PII guardrails to secure enterprise AI workloads on AWS.",
        "Delivered end-to-end cloud security automation using Terraform, hardened Docker/Kubernetes, GitHub Actions (Checkov/Trivy/Bandit), and Python CIS auditing.",
      ],
    },
  },
];

// ============================================================================
// FREELANCE & SERVIÇOS (0 links/contatos proibidos nas plataformas BR!)
// ============================================================================
const freelanceMilestones = [
  {
    id: "cyber-fl-1",
    afterDay: 1,
    stageLabel: "Marco 1 · Base NOC, Redes & Servidores Linux (Início Honesto)",
    platforms: ["99freelas", "workana"],
    rateBr: "R$ 75–95/h (projetos R$ 500 a R$ 2.000)",
    newServices: ["Diagnóstico de Redes & Conectividade", "Configuração de Monitoramento (Zabbix/Grafana)", "Hardening Básico de VPS Linux & Firewall"],
    taglineBr: "Segurança de Servidores Linux, Redes Corporativas e Monitoramento 24/7 (Zabbix/Grafana)",
    bioBr: "Ajudo empresas e projetos digitais a protegerem seus servidores Linux, organizarem sua rede e saírem do escuro com monitoramento em tempo real.\n\nAtuo diariamente em ambiente NOC de missão crítica (24/7), diagnosticando falhas de rede e mantendo operações estáveis. Entrego configuração segura de acesso SSH, regras de firewall bem fechadas, alertas no Zabbix/Grafana e relatórios claros em português simples — sem termos complicados e com escopo fechado antes de começar.",
    skillsToAdd: ["Linux", "Redes de Computadores", "Segurança da Informação", "Firewall", "Zabbix", "Grafana", "Infraestrutura de TI"],
    certificatesNote: "Comece oferecendo apenas o que você já domina no NOC e no Linux. Assim que concluir a AWS CLF-C02, você libera o pacote de Auditoria AWS.",
  },
  {
    id: "cyber-fl-2",
    afterDay: marks.proj1End,
    stageLabel: "Marco 2 · AWS CLF-C02 + Check-up de Segurança & Custos AWS",
    platforms: ["99freelas", "workana"],
    rateBr: "R$ 100–130/h (projetos R$ 1.200 a R$ 3.500)",
    newServices: ["Check-up de Segurança & Conta AWS", "Isolamento de Rede VPC Zero-Trust", "Revisão de Permissões IAM & Redução de Custos AWS"],
    taglineBr: "Especialista em Nuvem AWS (Certificado CLF-C02) | Blindagem de Redes, Segurança e Redução de Custos",
    bioBr: "Certificado oficial AWS (Cloud Practitioner) com vivência real em operações críticas 24/7. Ajudo PMEs e startups que já usam AWS a fecharem brechas de segurança (banco de dados exposto, acessos sem MFA, arquivos públicos) e eliminarem desperdícios na fatura mensal.\n\nEntrego diagnóstico visual 'Antes x Depois' fácil de entender pela diretoria, correção de rede VPC/firewall e documentação organizada para sua equipe operar com tranquilidade.",
    skillsToAdd: ["Amazon Web Services", "AWS VPC", "AWS IAM", "Segurança em Nuvem", "LGPD", "Zero-Trust"],
    certificatesNote: "Anexe prints da sua vitrine visual do Projeto 1 (NovaPay Zero-Trust) no portfólio da plataforma (sem colocar links externos no texto da bio!).",
  },
  {
    id: "cyber-fl-3",
    afterDay: marks.proj3End,
    stageLabel: "Marco 3 · Infraestrutura Terraform, DevSecOps & Auditoria Python (+ Abertura Upwork USD)",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 140–180/h (projetos R$ 2.500 a R$ 6.500)",
    rateGlobal: "US$ 35–55/h (Upwork)",
    newServices: ["Infraestrutura AWS em Terraform (IaC)", "Esteira DevSecOps no GitHub Actions", "Auditoria Automatizada IAM/S3 (Relatório CIS/LGPD)"],
    taglineBr: "Cloud Security & DevSecOps AWS | Terraform, Docker, Esteiras Seguras e Auditoria de Nuvem",
    bioBr: "Protejo e automatizo operações em nuvem AWS para empresas que precisam crescer sem risco de vazamento ou deploy quebrado.\n\nEntregas sob medida: infraestrutura padronizada em Terraform, containers Docker endurecidos, esteira automática no GitHub Actions que barra código e configurações inseguras antes de ir ao ar, e auditoria automatizada em Python com Nota de Saúde da Nuvem (0 a 100) em linguagem clara para gestores.",
    skillsToAdd: ["Terraform", "DevSecOps", "Docker", "GitHub Actions", "Python", "Auditoria de Segurança", "CI/CD"],
    certificatesNote: "Hora de abrir a Upwork cobrando em dólar já levando 3 projetos visuais completos + vídeos de 60s.",
    upworkTitle: "AWS Cloud Security & DevSecOps Engineer | Terraform, Docker, GitHub Actions & Python Auditing",
    upworkOverview: "I help startups and growing businesses secure their AWS cloud environments, automate safe deployments, and eliminate misconfigurations before they become costly breaches.\n\nWith a background in 24/7 Telecom NOC operations, Software Engineering, and official AWS Certification, I deliver clean, auditable cloud security solutions:\n• AWS Security Hardening & Zero-Trust VPC setup (private databases, least-privilege IAM, MFA, CloudTrail)\n• Terraform Infrastructure as Code & hardened Docker containers\n• Automated GitHub Actions DevSecOps gates (Checkov, Trivy, Bandit) blocking insecure deployments\n• Automated Python Cloud Security health audits with clear 0–100 executive scorecards\n\nClear communication, fixed milestones, and visual Before/After demos so both technical leads and founders can verify every result.",
  },
  {
    id: "cyber-fl-4",
    afterDay: marks.finalLaunchDay,
    stageLabel: "Marco 4 · Consultoria de Arquitetura Segura AWS (SAA-C03) & IA Security",
    platforms: ["99freelas", "workana", "upwork"],
    rateBr: "R$ 180–250/h (projetos R$ 4.000 a R$ 12.000+)",
    rateGlobal: "US$ 55–85/h (Upwork)",
    newServices: ["Revisão de Arquitetura AWS (Well-Architected)", "Modelagem de Ameaças (STRIDE) & Adequação LGPD", "Arquitetura Segura para IA Corporativa na Nuvem"],
    taglineBr: "Arquiteto Cloud & Segurança AWS (SAA-C03 & CLF-C02) | Revisão de Arquitetura, DevSecOps e LGPD",
    bioBr: "Duplamente certificado AWS (Solutions Architect Associate e Cloud Practitioner), ajudo empresas de tecnologia e negócios digitais a projetarem e blindarem sua nuvem para escalar com segurança, alta disponibilidade e custo controlado.\n\nAtuo desde a revisão executiva de arquitetura (identificando riscos de vazamento, pontos únicos de falha e desperdícios) até a implementação prática em Terraform, DevSecOps e governança de dados para projetos com Inteligência Artificial sob a LGPD.",
    skillsToAdd: ["AWS Solutions Architect", "Arquitetura em Nuvem", "STRIDE", "AI Security", "Well-Architected", "FinOps AWS"],
    certificatesNote: "Posicione-se em projetos consultivos de maior valor (Revisão de Arquitetura + Relatório Executivo + Plano de Correção).",
    upworkTitle: "AWS Solutions Architect (SAA-C03) & Cloud Security Consultant | Terraform, DevSecOps & AI Security",
    upworkOverview: "Dual AWS-certified Cloud & Security Consultant (AWS Solutions Architect Associate SAA-C03 & CLF-C02) helping companies design resilient, cost-efficient, and audit-ready AWS architectures.\n\nCore advisory & implementation services:\n• AWS Well-Architected & Security Reviews (executive scorecard + prioritized remediation roadmap)\n• STRIDE Threat Modeling & LGPD/GDPR security architecture for Cloud and Enterprise AI workloads\n• Production Terraform (IaC), hardened Docker/Kubernetes, and GitHub Actions DevSecOps pipelines\n• Automated Python Cloud Security posture auditing (IAM, S3, CloudTrail)\n\nI bridge engineering execution and executive clarity — delivering diagrams, ADRs, tested code, and measurable risk reduction.",
  },
];

// ============================================================================
// 5 DESAFIOS PRÁTICOS DE BOOTCAMP (COM ARQUIVOS FICTÍCIOS REAIS EM public/)
// ============================================================================
const bootcampChallenges = [
  {
    id: "cyber-bc-1",
    afterDay: marks.fase1Lab,
    sprint: "Fase 1 · Desafio 1/5",
    timebox: "Tempo alvo: 60–90 min (use só Redes + Linux da Fase 1)",
    title: "Operação Escudo Linux: Diagnóstico de Firewall & Ataque SSH",
    clientBrief: "Uma clínica digital contratou você de emergência porque o servidor Linux na nuvem ficou lento e suspeitam de invasão. Eles te enviaram as regras atuais do firewall, o arquivo sshd_config e o recorte dos logs de autenticação SSH.",
    aiWorkflowNote: "Modo Híbrido (Base + IA): primeiro identifique na mão as portas críticas abertas, os IPs atacantes e as falhas no sshd_config; depois use IA só para revisar seu relatório executivo de 1 página para o dono da clínica.",
    downloads: [
      { label: "firewall_regras_atuais.txt", description: "Regras UFW/iptables atuais com portas 22, 23, 3306 e 8080 expostas para 0.0.0.0/0.", href: "/evolution/cyber-challenges/bc1-redes-linux/firewall_regras_atuais.txt" },
      { label: "auth_ssh_logs.log", description: "Recorte sintético de logs SSH mostrando ataque de força bruta no usuário root e login suspeito.", href: "/evolution/cyber-challenges/bc1-redes-linux/auth_ssh_logs.log" },
      { label: "sshd_config_inseguro.conf", description: "Arquivo de configuração SSH com PermitRootLogin yes, PasswordAuthentication yes e porta padrão.", href: "/evolution/cyber-challenges/bc1-redes-linux/sshd_config_inseguro.conf" },
    ],
    criteria: [
      "Listar todas as portas expostas indevidamente e justificar por que cada uma é risco (ex.: banco MySQL 3306 aberto ao mundo).",
      "Extrair dos logs os IPs de ataque de força bruta e propor as regras exatas de bloqueio + novo sshd_config endurecido.",
      "Escrever resumo executivo de 6 linhas em linguagem simples explicando o incidente para o gestor leigo.",
    ],
  },
  {
    id: "cyber-bc-2",
    afterDay: marks.clfLessonsEnd,
    sprint: "Fase 1 · Desafio 2/5",
    timebox: "Tempo alvo: 60–90 min (Pré-Prova CLF-C02)",
    title: "Check-up Relâmpago de Conta AWS & Corte de Vazamentos",
    clientBrief: "Uma pequena fintech recebeu uma fatura AWS 3x maior que o normal e descobriu que um cliente abriu uma nota fiscal de outra pessoa por URL pública. Eles te mandaram o snapshot da conta e o CSV da fatura.",
    aiWorkflowNote: "Modo Prova + Consultor: resolva sem consultar cola quais serviços AWS corrigem cada achado (MFA, IAM, S3 Block Public Access, CloudTrail, KMS, Budgets) — isso fixa diretamente os 30% de Segurança + 12% de Billing da CLF-C02!",
    downloads: [
      { label: "aws_account_snapshot.json", description: "Snapshot sintético da conta: root sem MFA, bucket S3 público, CloudTrail desligado e EBS sem criptografia.", href: "/evolution/cyber-challenges/bc2-aws-checkup/aws_account_snapshot.json" },
      { label: "fatura_aws_mensal.csv", description: "Detalhamento fictício de custos mostrando instâncias órfãs, NAT mal roteado e pico suspeito de EC2.", href: "/evolution/cyber-challenges/bc2-aws-checkup/fatura_aws_mensal.csv" },
    ],
    criteria: [
      "Classificar os 5 achados de segurança por gravidade (Crítico / Alto / Médio) indicando o serviço AWS exato da correção.",
      "Apontar no CSV onde está o desperdício financeiro e estimar a economia mensal após limpeza e AWS Budgets.",
      "Explicar o Modelo de Responsabilidade Compartilhada mostrando o que é culpa do cliente e o que é responsabilidade da AWS.",
    ],
  },
  {
    id: "cyber-bc-3",
    afterDay: marks.ghaEnd,
    sprint: "Fase 2 · Desafio 3/5",
    timebox: "Tempo alvo: 75–90 min (Terraform + Docker + GitHub Actions)",
    title: "Auditoria Expressa de Infraestrutura como Código & Container",
    clientBrief: "Antes de liberar o deploy de sexta-feira, a equipe de desenvolvimento te mandou o arquivo Terraform, o Dockerfile e o workflow do GitHub Actions pedindo 'só um ok rápido de segurança'. Você precisa achar as bombas escondidas.",
    aiWorkflowNote: "Modo Auditor: encontre pelo menos 6 falhas críticas lendo os 3 arquivos na mão antes de pedir ajuda à IA para gerar os comandos exatos de Checkov/Trivy/Bandit.",
    downloads: [
      { label: "main_inseguro.tf", description: "Terraform fictício com RDS público, SG 0.0.0.0/0, bucket público e credencial hardcoded.", href: "/evolution/cyber-challenges/bc3-iac-devsecops/main_inseguro.tf" },
      { label: "Dockerfile_vulneravel", description: "Dockerfile rodando como root, expondo segredo em ENV e usando tag latest sem fixação.", href: "/evolution/cyber-challenges/bc3-iac-devsecops/Dockerfile_vulneravel" },
      { label: "workflow_sem_seguranca.yml", description: "Pipeline GitHub Actions fazendo deploy direto na main sem lint, testes ou scanners.", href: "/evolution/cyber-challenges/bc3-iac-devsecops/workflow_sem_seguranca.yml" },
    ],
    criteria: [
      "Corrigir os 4 erros críticos do Terraform (RDS privado/criptografado, S3 privado, SG restrito e uso de variáveis/Secrets).",
      "Refatorar o Dockerfile para multi-stage com usuário non-root e sem segredos embutidos na imagem.",
      "Adicionar jobs de bloqueio no workflow GitHub Actions rodando Checkov e Trivy antes do deploy.",
    ],
  },
  {
    id: "cyber-bc-4",
    afterDay: marks.pythonEnd,
    sprint: "Fase 2 · Desafio 4/5",
    timebox: "Tempo alvo: 75–90 min (Python de Segurança)",
    title: "Robô Caçador de Permissões Perigosas & Anomalias IAM",
    clientBrief: "Uma empresa passou por auditoria LGPD e precisa descobrir hoje quais usuários da nuvem têm acesso total ('*:*'), chaves antigas esquecidas há mais de 90 dias ou logins suspeitos sem MFA.",
    aiWorkflowNote: "Modo Híbrido: escreva o esqueleto do loop e das condições em Python na mão para dominar a lógica de entrevista técnica; use IA para refinar o relatório formatado e casos de borda.",
    downloads: [
      { label: "iam_policies_dump.json", description: "Dump sintético de 8 usuários/roles IAM com políticas curinga, chaves antigas e PassRole aberto.", href: "/evolution/cyber-challenges/bc4-python-iam/iam_policies_dump.json" },
      { label: "cloudtrail_eventos.json", description: "Eventos fictícios do CloudTrail incluindo ConsoleLogin sem MFA, DeleteTrail e CreateAccessKey suspeito.", href: "/evolution/cyber-challenges/bc4-python-iam/cloudtrail_eventos.json" },
    ],
    criteria: [
      "Script Python limpo usando json, datetime e funções modulares que identifica 100% dos riscos nos 2 arquivos sem quebrar.",
      "Saída clara agrupada por severidade (CRÍTICO / ALTO / MÉDIO) + exportação de relatório resumido em JSON ou Markdown.",
      "Saber explicar em voz alta por que cada achado (ex.: DeleteTrail ou Action:'*') representa risco real de invasão.",
    ],
  },
  {
    id: "cyber-bc-5",
    afterDay: marks.saaLessonsEnd,
    sprint: "Fase 3 · Desafio 5/5",
    timebox: "Tempo alvo: 75–90 min (Pré-SAA-C03 / Visão Arquiteto)",
    title: "Comitê ARB Relâmpago: Travar ou Aprovar com Condições?",
    clientBrief: "O diretor de produto quer colocar no ar em 15 dias um assistente de IA conectado ao banco de clientes na AWS. Você recebeu a proposta técnica do time dev e a matriz LGPD para dar o parecer de Arquitetura de Segurança.",
    aiWorkflowNote: "Modo Arquiteto: não basta listar erros — sua entrega precisa propor a arquitetura corrigida mantendo o prazo viável e explicando custo x risco para o CEO.",
    downloads: [
      { label: "proposta_arquitetura_dev.md", description: "Proposta fictícia com banco em subnet pública, chave de API no frontend e envio de CPF sem máscara para LLM.", href: "/evolution/cyber-challenges/bc5-arb-ia/proposta_arquitetura_dev.md" },
      { label: "matriz_riscos_lgpd.csv", description: "Inventário sintético de dados pessoais, impacto financeiro por vazamento e requisitos regulatórios.", href: "/evolution/cyber-challenges/bc5-arb-ia/matriz_riscos_lgpd.csv" },
    ],
    criteria: [
      "Aplicar STRIDE simplificado listando pelo menos 5 ameaças concretas (incluindo vazamento de PII/Prompt Injection).",
      "Emitir veredito estruturado ('Aprovado com Condições Bloqueantes') listando o que precisa ser corrigido antes do Go-Live.",
      "Desenhar o fluxo seguro na AWS (WAF + ALB + subnets privadas + Secrets Manager + mascaramento de PII + CloudWatch).",
    ],
  },
];

const totalPlannedMinutes = days.reduce((sum, d) => sum + d.plannedMinutes, 0);

const snapshot = {
  generatedAt: new Date().toISOString(),
  sourcePath: "Grades oficiais completas da Udemy (Cyber) registradas em data/evolution/udemy-cyber-curricula.json",
  period: {
    start: days[0].date,
    end: days.at(-1).date,
  },
  totalBusinessDays: days.length,
  totalPlannedMinutes,
  phases,
  holidays,
  careerMilestones,
  linkedinSkillMilestones,
  careerPosts,
  jobMilestones,
  freelanceMilestones,
  bootcampChallenges,
  curation: {
    basis: "46 vagas reais de Cibersegurança & Cloud (Brasil & Europa) — Caminho 1 até AWS CLF-C02 + SAA-C03",
    level: "Curadoria cirúrgica aula a aula (167h04m cortadas; 97h35m de vídeo útil + 2 provas AWS + 4 projetos Dupla Camada)",
    canonicalItems: totalCanonicalItems,
    activeUdemyItems: totalActiveUdemyItems,
    excludedItemsRemainInCanonicalSource: true,
  },
  days,
};

fs.writeFileSync(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");

console.log(`Roadmap Cyber gerado com sucesso em: ${outputPath}`);
console.log(`Período: ${snapshot.period.start} a ${snapshot.period.end} (${snapshot.totalBusinessDays} dias úteis · ${Math.round(totalPlannedMinutes / 60)}h planejadas)`);
console.log(`Marcos principais:`);
console.log(`  - Fim Redes/Linux: Dia ${marks.fase1Lab} (${days[marks.fase1Lab - 1].date})`);
console.log(`  - Prova 1 AWS CLF-C02: Dia ${marks.clfExamDay} (${days[marks.clfExamDay - 1].date})`);
console.log(`  - Projeto 1 (NovaPay Zero-Trust): Dia ${marks.proj1End} (${days[marks.proj1End - 1].date})`);
console.log(`  - Projeto 2 (DevSecOps Porteira): Dia ${marks.proj2End} (${days[marks.proj2End - 1].date})`);
console.log(`  - Projeto 3 (Auditor Mini-CSPM Python): Dia ${marks.proj3End} (${days[marks.proj3End - 1].date})`);
console.log(`  - Prova 2 AWS SAA-C03: Dia ${marks.saaExamDay} (${days[marks.saaExamDay - 1].date})`);
console.log(`  - Projeto 4 (Capstone ARB + IA Security): Dia ${marks.proj4End} (${days[marks.proj4End - 1].date})`);
console.log(`  - Encerramento & Lançamento: Dia ${marks.finalLaunchDay} (${days[marks.finalLaunchDay - 1].date})`);
