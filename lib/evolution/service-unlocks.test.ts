import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { computeCareerProgress } from "./career-progress";
import { cyberFreelancePlatformSetups, cyberFreelanceProposalTemplates, cyberServiceUnlockStages } from "./cyber-freelance";
import { cyberStudyProjects } from "./cyber-projects";
import { findOverdueDays, resolveInitialFocusIndex, resolveTodayDayIndex } from "./roadmap-focus";
import { assessServiceUnlocks, serviceConfirmationId } from "./service-unlocks";
import type { RoadmapSnapshot, StudentProfileSnapshot } from "./types";

function loadCyberRoadmap(): RoadmapSnapshot {
  return JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/roadmap-cyber.json"), "utf8")) as RoadmapSnapshot;
}

function loadStudentProfile(): StudentProfileSnapshot {
  return JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "data/evolution/student-profile.json"), "utf8")) as StudentProfileSnapshot;
}

test("trilha Cyber 2027: 249 dias úteis (09/12/2026 a 17/12/2027), 5 fases, 3 provas AWS e IDs únicos", () => {
  const cyberSnapshot = loadCyberRoadmap();
  assert.equal(cyberSnapshot.period.start, "2026-12-09");
  assert.equal(cyberSnapshot.period.end, "2027-12-17");
  assert.equal(cyberSnapshot.totalBusinessDays, 249);
  assert.equal(cyberSnapshot.days.length, 249);
  assert.equal(cyberSnapshot.phases?.length, 5);

  // Datas-chave preservadas nas Fases 1-3 + SCS-C02 na Fase 5
  assert.equal(cyberSnapshot.days[4].date, "2026-12-17");
  assert.equal(cyberSnapshot.days[5].date, "2026-12-18");
  assert.equal(cyberSnapshot.days[6].date, "2026-12-30");
  assert.equal(cyberSnapshot.days[7].date, "2026-12-31");
  assert.equal(cyberSnapshot.days[8].date, "2027-01-04");
  assert.equal(cyberSnapshot.days[37].date, "2027-02-12"); // CLF-C02
  assert.equal(cyberSnapshot.days[82].date, "2027-04-22"); // SAA-C03
  assert.equal(cyberSnapshot.days[225].date, "2027-11-16"); // SCS-C02
  assert.ok(cyberSnapshot.days[225].sections[0].tasks[0].label.includes("SCS-C02"));
  assert.equal(cyberSnapshot.days.some((d) => d.date === "2027-01-01"), false, "01/01 deve ficar livre");

  const seenIds = new Set<string>();
  for (const day of cyberSnapshot.days) {
    const [y, m, dNum] = day.date.split("-").map(Number);
    const dow = new Date(y, m - 1, dNum, 12).getDay();
    assert.notEqual(dow, 0, `Domingo não deve aparecer (${day.date})`);
    if (day.date > "2026-12-18") assert.notEqual(dow, 6, `Sábado após 18/12 não deve aparecer (${day.date})`);

    for (const task of day.sections.flatMap((s) => s.tasks)) {
      assert.ok(task.id.startsWith("cyber-"), `Task Cyber sem prefixo: ${task.id}`);
      assert.ok(task.id.length <= 160, `Task ID excede 160 chars: ${task.id}`);
      assert.equal(seenIds.has(task.id), false, `Task ID duplicado: ${task.id}`);
      seenIds.add(task.id);
    }
  }
});

test("trilha Cyber 2027: 6 projetos Dupla Camada, 7 desafios, 12 estágios booleanos e freelance BR limpo", () => {
  const cyberSnapshot = loadCyberRoadmap();
  const assertDiskFiles = (files: Array<{ href: string }> | undefined, label: string) => {
    assert.ok(files && files.length > 0, `Sem arquivos em ${label}`);
    for (const file of files) {
      const diskPath = path.resolve(process.cwd(), "public", file.href.replace(/^\//, ""));
      assert.ok(fs.existsSync(diskPath), `Arquivo ausente (${label}): ${diskPath}`);
    }
  };

  assert.equal(cyberStudyProjects.length, 6);
  for (const project of cyberStudyProjects) {
    assert.ok(project.clientShowcase.commercialTitle.length > 10);
    assert.ok(project.clientShowcase.painSolved.length > 20);
    assert.ok(project.clientShowcase.businessImpact.length > 20);
    assert.ok(project.clientShowcase.visualDemo.length > 20);
    assertDiskFiles(project.downloads, project.slug);
  }

  const cyberChallenges = cyberSnapshot.bootcampChallenges ?? [];
  assert.equal(cyberChallenges.length, 7);
  for (const challenge of cyberChallenges) assertDiskFiles(challenge.downloads, challenge.id);

  const cyberJobs = cyberSnapshot.jobMilestones ?? [];
  assert.equal(cyberJobs.length, 12);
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
});

test("desbloqueio de serviços Cyber funciona por faixa explícita e exige pré-requisitos", () => {
  const cyberSnapshot = loadCyberRoadmap();
  const stages = assessServiceUnlocks(cyberSnapshot, new Set<string>(), {
    stages: cyberServiceUnlockStages,
    confirmationPrefix: "cyber-",
  });
  assert.equal(stages.length, 4);
  for (const stage of stages) assert.ok(stage.requiredTaskIds.length > 0, `Bloco Cyber ${stage.id} sem aulas`);

  const doneM1Tasks = new Set<string>(stages[0].requiredTaskIds);
  const reviewM1 = assessServiceUnlocks(cyberSnapshot, doneM1Tasks, { stages: cyberServiceUnlockStages, confirmationPrefix: "cyber-" });
  assert.equal(reviewM1[0].status, "revisao");

  cyberServiceUnlockStages[0].confirmations.forEach((_, idx) => doneM1Tasks.add(serviceConfirmationId("m1", idx, "cyber-")));
  const unlockedM1 = assessServiceUnlocks(cyberSnapshot, doneM1Tasks, { stages: cyberServiceUnlockStages, confirmationPrefix: "cyber-" });
  assert.equal(unlockedM1[0].status, "desbloqueado");
  assert.equal(unlockedM1[0].progress, 100);

  // M2 sem M1 permanece bloqueado mesmo com tarefas e confirmações concluídas
  const onlyM2 = new Set<string>(stages[1].requiredTaskIds);
  cyberServiceUnlockStages[1].confirmations.forEach((_, idx) => onlyM2.add(serviceConfirmationId("m2", idx, "cyber-")));
  const blockedM2 = assessServiceUnlocks(cyberSnapshot, onlyM2, { stages: cyberServiceUnlockStages, confirmationPrefix: "cyber-" });
  assert.equal(blockedM2[1].status, "bloqueado");
});

test("barra dinâmica de carreira (Visual B) avança proporcionalmente de NOC 24/7 até CLF-C02, SAA-C03, SCS-C02 e Security Architect", () => {
  const cyberSnapshot = loadCyberRoadmap();
  const profile = loadStudentProfile();

  const empty = computeCareerProgress(cyberSnapshot.days, new Set<string>(), profile.careerNodes);
  assert.equal(empty.barPercent, 0);
  assert.equal(empty.activeNodeIndex, 0);

  // Concluindo os 38 primeiros dias (até CLF-C02) -> exatamente 25% e nó CLF-C02 alcançado!
  const doneClf = new Set(cyberSnapshot.days.slice(0, 38).flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))));
  const atClf = computeCareerProgress(cyberSnapshot.days, doneClf, profile.careerNodes);
  assert.equal(atClf.barPercent, 25);
  assert.equal(atClf.activeNodeIndex, 1);
  assert.equal(atClf.nodeProgress[1].reached, true);

  // Concluindo todos os 249 dias -> 100% e Security Architect alcançado!
  const doneAll = new Set(cyberSnapshot.days.flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))));
  const atEnd = computeCareerProgress(cyberSnapshot.days, doneAll, profile.careerNodes);
  assert.equal(atEnd.barPercent, 100);
  assert.equal(atEnd.activeNodeIndex, 4);
  assert.equal(atEnd.heatmap.length, 48);
});

test("resolveTodayDayIndex e findOverdueDays mantêm comportamento exato em dias ativos, plantão 12/12 e folgas", () => {
  const cyberSnapshot = loadCyberRoadmap();
  const exact = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-30");
  assert.equal(exact.isExactToday, true);
  assert.equal(cyberSnapshot.days[exact.index].date, "2026-12-30");

  const dec31 = resolveTodayDayIndex(cyberSnapshot.days, "2026-12-31");
  assert.equal(dec31.isExactToday, true);
  assert.equal(cyberSnapshot.days[dec31.index].date, "2026-12-31");

  const holiday = resolveTodayDayIndex(cyberSnapshot.days, "2027-01-01");
  assert.equal(holiday.isExactToday, false);
  assert.equal(cyberSnapshot.days[holiday.index].date, "2027-01-04");

  const doneFirst4 = new Set(cyberSnapshot.days.slice(0, 4).flatMap((d) => d.sections.flatMap((s) => s.tasks.map((t) => t.id))));
  const overdue = findOverdueDays(cyberSnapshot.days, "2026-12-30", doneFirst4);
  assert.deepEqual(overdue.map((item) => item.day.date), ["2026-12-17", "2026-12-18"]);
  assert.equal(resolveInitialFocusIndex(cyberSnapshot.days, "2026-12-30", doneFirst4, overdue), overdue[0].index);
});

test("todos os 65 guias PDF das Fases 1–3 existem em public/ e preservam progresso dos Dias 01–05", () => {
  const cyberSnapshot = loadCyberRoadmap();
  const guidedDays = cyberSnapshot.days.filter((d) => Boolean(d.studyGuide));
  assert.equal(guidedDays.length, 65, "esperava todos os 65 dias de estudo das Fases 1–3 com guia PDF");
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
