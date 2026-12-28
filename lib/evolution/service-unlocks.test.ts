import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { cyberFreelancePlatformSetups, cyberFreelanceProposalTemplates, cyberServiceUnlockStages } from "./cyber-freelance";
import { cyberStudyProjects } from "./cyber-projects";
import { freelancePlatformSetups, freelanceProposalTemplates } from "./freelance-profiles";
import { findOverdueDays, resolveInitialFocusIndex, resolveTodayDayIndex } from "./roadmap-focus";
import { assessServiceUnlocks, serviceConfirmationId, serviceUnlockStages } from "./service-unlocks";
import { studyProjects } from "./study-projects";
import { parseEvolutionTrack, trackHref } from "./tracks";
import type { RoadmapSnapshot } from "./types";

function roadmap(): RoadmapSnapshot {
  return {
    generatedAt: "2026-10-27T00:00:00.000Z",
    sourcePath: "test.md",
    period: { start: "2026-10-28", end: "2027-01-25" },
    totalBusinessDays: 60,
    days: Array.from({ length: 60 }, (_, index) => ({
      id: `dia-${index + 1}`,
      dayNumber: index + 1,
      date: "2026-10-27",
      weekday: "terça-feira",
      plannedMinutes: 60,
      courses: [],
      sections: [{
        title: "Data Science",
        tasks: [{ id: `d${index + 1}`, label: "Aula", kind: "aula" as const, durationMinutes: 60 }],
      }],
    })),
  };
}

test("desbloqueia M1 apenas com aulas concluídas e confirmações", () => {
  const completed = new Set<string>();
  for (let day = 1; day <= 10; day += 1) {
    completed.add(`d${day}`);
  }
  let result = assessServiceUnlocks(roadmap(), completed);
  assert.equal(result[0].status, "revisao");
  serviceUnlockStages[0].confirmations.forEach((_, index) => completed.add(serviceConfirmationId("m1", index)));
  result = assessServiceUnlocks(roadmap(), completed);
  assert.equal(result[0].status, "desbloqueado");
  assert.equal(result[0].progress, 100);
});

test("mantém estágio bloqueado quando o pré-requisito não foi desbloqueado", () => {
  const completed = new Set<string>();
  for (let day = 11; day <= 22; day += 1) {
    completed.add(`d${day}`);
  }
  serviceUnlockStages[1].confirmations.forEach((_, index) => completed.add(serviceConfirmationId("m2", index)));
  const result = assessServiceUnlocks(roadmap(), completed);
  assert.equal(result[1].status, "bloqueado");
});

test("alinha faixas de serviços dinamicamente para o roadmap Curva C (177 dias)", () => {
  const curveC: RoadmapSnapshot = {
    generatedAt: "2026-12-02T00:00:00.000Z",
    sourcePath: "curve-c",
    period: { start: "2026-12-02", end: "2027-08-18" },
    totalBusinessDays: 177,
    days: Array.from({ length: 177 }, (_, index) => ({
      id: `dia-${index + 1}`,
      dayNumber: index + 1,
      date: "2026-12-02",
      weekday: "quarta-feira",
      plannedMinutes: 60,
      courses: [],
      sections: [{ title: "Trilha", tasks: [{ id: `t${index + 1}`, label: "Aula", kind: "aula" as const, durationMinutes: 60 }] }],
    })),
  };
  const result = assessServiceUnlocks(curveC, new Set<string>());
  assert.deepEqual(result.map((s) => s.unlockDay), [23, 61, 117, 177]);
});

test("perfis de freelance BR não contêm links externos nem dados de contato proibidos", () => {
  const forbidden = /(https?:\/\/|www\.|@|whatsapp\.com|\b\d{2}\s?9\d{4}[-\s]?\d{4}\b)/i;
  for (const platform of freelancePlatformSetups.filter((p) => p.id !== "upwork")) {
    for (const field of platform.fields) {
      assert.equal(forbidden.test(field.value), false, `Campo proibido em ${platform.id}/${field.id}`);
    }
  }
  assert.equal(freelanceProposalTemplates.length, 3);
});

test("todos os 6 projetos possuem Camada Cliente completa (Dupla Camada)", () => {
  assert.equal(studyProjects.length, 6);
  for (const project of studyProjects) {
    assert.ok(project.clientShowcase.commercialTitle.length > 10);
    assert.ok(project.clientShowcase.painSolved.length > 20);
    assert.ok(project.clientShowcase.businessImpact.length > 20);
    assert.ok(project.clientShowcase.visualDemo.length > 20);
  }
});

test("todos os arquivos dos 8 Desafios do Bootcamp existem em public/", () => {
  const roadmapPath = path.resolve(process.cwd(), "data/evolution/roadmap.json");
  const snapshot = JSON.parse(fs.readFileSync(roadmapPath, "utf8")) as RoadmapSnapshot;
  const challenges = snapshot.bootcampChallenges ?? [];
  assert.equal(challenges.length, 8);
  for (const challenge of challenges) {
    assert.ok(challenge.downloads && challenge.downloads.length > 0, `Sem arquivos em ${challenge.id}`);
    for (const file of challenge.downloads) {
      const diskPath = path.resolve(process.cwd(), "public", file.href.replace(/^\//, ""));
      assert.ok(fs.existsSync(diskPath), `Arquivo ausente: ${diskPath}`);
    }
  }
});

test("trilha Cyber: roteamento e isolamento total de IDs contra Engenharia de IA", () => {
  assert.equal(parseEvolutionTrack("cyber"), "cyber");
  assert.equal(parseEvolutionTrack("ai"), "ai");
  assert.equal(parseEvolutionTrack(undefined), "ai");
  assert.equal(trackHref("/admin/evolucao/datascience", "cyber"), "/admin/evolucao/datascience?track=cyber");
  assert.equal(trackHref("/admin/evolucao/datascience", "ai"), "/admin/evolucao/datascience");

  const aiSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap.json"), "utf8")) as RoadmapSnapshot;
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;

  const aiTaskIds = new Set(aiSnapshot.days.flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))));
  const cyberTaskIds = new Set<string>();
  const allCyberTasks = cyberSnapshot.days.flatMap((d) => d.sections.flatMap((s) => s.tasks));
  for (const task of allCyberTasks) {
    assert.ok(task.id.startsWith("cyber-"), `Task Cyber sem prefixo: ${task.id}`);
    assert.ok(task.id.length <= 160, `Task ID excede limite de 160 chars: ${task.id}`);
    assert.equal(aiTaskIds.has(task.id), false, `Colisão de taskId com IA: ${task.id}`);
    assert.equal(cyberTaskIds.has(task.id), false, `Task ID duplicado em Cyber: ${task.id}`);
    cyberTaskIds.add(task.id);
  }
});

test("trilha Cyber: 4 projetos Dupla Camada, 5 desafios, arquivos físicos e freelance BR limpo", () => {
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
  const assertDiskFiles = (files: Array<{ href: string }> | undefined, label: string) => {
    assert.ok(files && files.length > 0, `Sem arquivos em ${label}`);
    for (const file of files) {
      const diskPath = path.resolve(process.cwd(), "public", file.href.replace(/^\//, ""));
      assert.ok(fs.existsSync(diskPath), `Arquivo ausente (${label}): ${diskPath}`);
    }
  };

  assert.equal(cyberStudyProjects.length, 4);
  for (const project of cyberStudyProjects) {
    assert.ok(project.clientShowcase.commercialTitle.length > 10);
    assert.ok(project.clientShowcase.painSolved.length > 20);
    assert.ok(project.clientShowcase.businessImpact.length > 20);
    assert.ok(project.clientShowcase.visualDemo.length > 20);
    assertDiskFiles(project.downloads, project.slug);
  }

  const cyberChallenges = cyberSnapshot.bootcampChallenges ?? [];
  assert.equal(cyberChallenges.length, 5);
  for (const challenge of cyberChallenges) assertDiskFiles(challenge.downloads, challenge.id);

  const cyberJobs = cyberSnapshot.jobMilestones ?? [];
  assert.equal(cyberJobs.length, 8);
  assert.equal(cyberJobs[0].afterDay, 10);
  for (const job of cyberJobs) {
    assert.ok(job.booleanSearchBr.length > 20, `Busca booleana BR vazia em ${job.id}`);
    assert.ok(job.booleanSearchGlobal.length > 20, `Busca booleana Global vazia em ${job.id}`);
  }

  const forbidden = /(https?:\/\/|www\.|@|whatsapp\.com|\b\d{2}\s?9\d{4}[-\s]?\d{4}\b)/i;
  for (const platform of cyberFreelancePlatformSetups.filter((p) => p.id !== "upwork")) {
    for (const field of platform.fields) {
      assert.equal(forbidden.test(field.value), false, `Campo proibido em Cyber ${platform.id}/${field.id}`);
    }
  }
  assert.equal(cyberFreelanceProposalTemplates.length, 3);

  const stages = assessServiceUnlocks(cyberSnapshot, new Set<string>(), {
    stages: cyberServiceUnlockStages,
    confirmationPrefix: "cyber-",
  });
  assert.equal(stages.length, 4);
  for (const stage of stages) assert.ok(stage.requiredTaskIds.length > 0, `Bloco Cyber ${stage.id} sem aulas`);

  const doneAllM1 = new Set<string>(stages[0].requiredTaskIds);
  stages[0].confirmations.forEach((_, idx) => doneAllM1.add(serviceConfirmationId("m1", idx, "cyber-")));
  const afterM1 = assessServiceUnlocks(cyberSnapshot, doneAllM1, {
    stages: cyberServiceUnlockStages,
    confirmationPrefix: "cyber-",
  });
  assert.equal(afterM1[0].status, "desbloqueado");
});

test("trilha Cyber: retomada em 28/12 (Dia 07/08 com 2h, 31/12 ativo, 01/01 livre) e jan+ seg-sex", () => {
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
  assert.equal(cyberSnapshot.period.start, "2026-12-09");
  assert.equal(cyberSnapshot.period.end, "2027-04-30");
  assert.equal(cyberSnapshot.days[4].date, "2026-12-17");
  assert.equal(cyberSnapshot.days[5].date, "2026-12-18");
  assert.equal(cyberSnapshot.days[6].date, "2026-12-28");
  assert.equal(cyberSnapshot.days[6].plannedMinutes, 120);
  assert.equal(cyberSnapshot.days[7].date, "2026-12-29");
  assert.equal(cyberSnapshot.days[7].plannedMinutes, 120);
  assert.ok(cyberSnapshot.days.some((d) => d.date === "2026-12-31"), "31/12 deve ser dia ativo de estudo");
  assert.equal(cyberSnapshot.days.some((d) => d.date === "2027-01-01"), false, "01/01 deve ficar livre");
  assert.ok(cyberSnapshot.days[0].sections[0].title.includes("Revisão Expressa"));
  assert.ok(cyberSnapshot.days[1].sections[0].tasks[0].label.startsWith("Aula 18:"));
  assert.ok(cyberSnapshot.days[1].sections[1].tasks[0].label.startsWith("Aula 24:"));

  // Apenas o plantão histórico de 12/12 mantém sábado; a partir de 28/12 somente seg-sex
  const decWeekendDays = cyberSnapshot.days.filter((d) => d.weekday.includes("sáb ou dom"));
  assert.deepEqual(decWeekendDays.map((d) => d.date), ["2026-12-12"]);

  for (const day of cyberSnapshot.days) {
    const [y, m, dNum] = day.date.split("-").map(Number);
    const dow = new Date(y, m - 1, dNum, 12).getDay();
    assert.notEqual(dow, 0, `Domingo não deve aparecer no calendário (${day.date})`);
    if (day.date > "2026-12-18") {
      assert.notEqual(dow, 6, `Sábado após 18/12/2026 não deve aparecer (${day.date})`);
    }
  }
});

test("resolveTodayDayIndex foca o dia exato, respeita plantão histórico de 12/12 e avança em folgas", () => {
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
  const exact = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-10");
  assert.equal(exact.isExactToday, true);
  assert.equal(cyberSnapshot.days[exact.index].date, "2026-12-10");

  // Domingo 13/12 com sábado 12/12 ("sáb ou dom") pendente -> mantém foco no card do fim de semana
  const sundayPending = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-13", new Set<string>());
  assert.equal(sundayPending.isExactToday, true);
  assert.equal(cyberSnapshot.days[sundayPending.index].date, "2026-12-12");

  // Domingo 13/12 com sábado 12/12 já concluído -> avança para o próximo dia ativo (17/12)
  const satTasks = new Set(cyberSnapshot.days[sundayPending.index].sections.flatMap((s) => s.tasks.map((t) => t.id)));
  const sundayDone = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-13", satTasks);
  assert.equal(sundayDone.isExactToday, false);
  assert.equal(cyberSnapshot.days[sundayDone.index].date, "2026-12-17");

  // Véspera de Ano Novo 31/12 -> dia ativo exato!
  const dec31 = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-31");
  assert.equal(dec31.isExactToday, true);
  assert.equal(cyberSnapshot.days[dec31.index].date, "2026-12-31");

  // Ano Novo 01/01 -> aponta para o próximo dia ativo (04/01)
  const holiday = resolveTodayDayIndex(cyberSnapshot.days, "2027-01-01");
  assert.equal(holiday.isExactToday, false);
  assert.equal(cyberSnapshot.days[holiday.index].date, "2027-01-04");
});

test("findOverdueDays e resolveInitialFocusIndex (Opção B) detectam atrasos e abrem no mais antigo", () => {
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
  // Dias 01 a 04 concluídos; Dias 05 (17/12) e 06 (18/12) pendentes; hoje = 28/12 (Dia 07)
  const doneFirst4 = new Set(
    cyberSnapshot.days.slice(0, 4).flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))),
  );
  const overdue = findOverdueDays(cyberSnapshot.days, "2026-12-28", doneFirst4);
  assert.deepEqual(overdue.map((item) => item.day.date), ["2026-12-17", "2026-12-18"]);
  assert.equal(resolveInitialFocusIndex(cyberSnapshot.days, "2026-12-28", doneFirst4, overdue), overdue[0].index);

  // Sem atrasos (Dias 01-06 concluídos) -> foca automaticamente em hoje (28/12 · Dia 07)
  const doneFirst6 = new Set(
    cyberSnapshot.days.slice(0, 6).flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))),
  );
  const noneOverdue = findOverdueDays(cyberSnapshot.days, "2026-12-28", doneFirst6);
  assert.equal(noneOverdue.length, 0);
  const focusIdx = resolveInitialFocusIndex(cyberSnapshot.days, "2026-12-28", doneFirst6, noneOverdue);
  assert.equal(cyberSnapshot.days[focusIdx].date, "2026-12-28");

  // No domingo 13/12, o sábado 12/12 ("sáb ou dom") ainda está ativo e NÃO conta como atrasado
  const doneFirst3 = new Set(
    cyberSnapshot.days.slice(0, 3).flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))),
  );
  const sundayOverdue = findOverdueDays(cyberSnapshot.days, "2026-12-13", doneFirst3);
  assert.equal(sundayOverdue.length, 0);
});

test("trilha Cyber: todos os 65 guias PDF (studyGuide) existem em public/ e preservam progresso dos Dias 01–05", () => {
  const cyberSnapshot = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
  const guidedDays = cyberSnapshot.days.filter((d) => Boolean(d.studyGuide));
  assert.equal(guidedDays.length, 65, "esperava todos os 65 dias de estudo (Dias 05–91) com guia PDF");
  for (const day of guidedDays) {
    const guide = day.studyGuide;
    assert.ok(guide, `studyGuide ausente no Dia ${day.dayNumber}`);
    assert.ok(guide.pdfHref.startsWith("/evolution/cyber-guides/"), `href inválido no Dia ${day.dayNumber}`);
    const diskPath = path.resolve(process.cwd(), "public", guide.pdfHref.replace(/^\/+/, ""));
    assert.ok(fs.existsSync(diskPath), `PDF ausente em public/: ${guide.pdfHref}`);
    assert.ok(fs.statSync(diskPath).size > 20_000, `PDF vazio ou corrompido: ${guide.pdfHref}`);
    if (guide.udemyFirstLectureUrl) {
      assert.match(guide.udemyFirstLectureUrl, /^https:\/\/www\.udemy\.com\/course\/.+\/learn\/lecture\/\d+$/);
    }
  }
  const day5 = cyberSnapshot.days.find((d) => d.dayNumber === 5);
  assert.ok(day5);
  assert.equal(day5.sections[0].tasks.length, 5, "Dia 05 deve preservar as 5 primeiras tarefas já concluídas");
});
