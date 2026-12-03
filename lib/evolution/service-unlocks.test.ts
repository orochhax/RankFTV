import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { freelancePlatformSetups, freelanceProposalTemplates } from "./freelance-profiles";
import { assessServiceUnlocks, serviceConfirmationId, serviceUnlockStages } from "./service-unlocks";
import { studyProjects } from "./study-projects";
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
