import type { RoadmapSnapshot, RoadmapTask } from "./types";

export type ServiceUnlockStage = {
  id: "m1" | "m2" | "m3" | "m4" | "m5";
  title: string;
  service: string;
  unlockDay: number;
  dayRanges: Array<[number, number]>;
  prerequisites: Array<ServiceUnlockStage["id"]>;
  description: string;
  deliverables: string[];
  confirmations: string[];
};

export type ServiceUnlockAssessment = ServiceUnlockStage & {
  status: "preparando" | "revisao" | "bloqueado" | "desbloqueado";
  requiredTaskIds: string[];
  completedTasks: number;
  completedConfirmations: number;
  progress: number;
};

export function serviceConfirmationId(stageId: ServiceUnlockStage["id"], index: number, prefix = "cyber-") {
  return `${prefix}servico-${stageId}-confirmacao-${index + 1}`;
}

function isInRanges(dayNumber: number, ranges: Array<[number, number]>) {
  return ranges.some(([start, end]) => dayNumber >= start && dayNumber <= end);
}

function qualifyingTasks(roadmap: RoadmapSnapshot, dayRanges: Array<[number, number]>): RoadmapTask[] {
  return roadmap.days
    .filter((day) => isInRanges(day.dayNumber, dayRanges))
    .flatMap((day) => day.sections)
    .flatMap((section) => section.tasks)
    .filter((task) => task.kind === "aula");
}

export function assessServiceUnlocks(
  roadmap: RoadmapSnapshot,
  completed: ReadonlySet<string>,
  options: { stages: ServiceUnlockStage[]; confirmationPrefix?: string },
): ServiceUnlockAssessment[] {
  const { stages, confirmationPrefix = "cyber-" } = options;
  const unlocked = new Set<ServiceUnlockStage["id"]>();
  return stages.map((stage) => {
    const tasks = qualifyingTasks(roadmap, stage.dayRanges);
    const completedTasks = tasks.filter((task) => completed.has(task.id)).length;
    const confirmationIds = stage.confirmations.map((_, index) => serviceConfirmationId(stage.id, index, confirmationPrefix));
    const completedConfirmations = confirmationIds.filter((id) => completed.has(id)).length;
    const prerequisitesMet = stage.prerequisites.every((id) => unlocked.has(id));
    const evidenceComplete = completedTasks === tasks.length && tasks.length > 0;
    const confirmationsComplete = completedConfirmations === confirmationIds.length;
    const status = evidenceComplete && confirmationsComplete && prerequisitesMet
      ? "desbloqueado"
      : evidenceComplete && confirmationsComplete
        ? "bloqueado"
        : evidenceComplete
          ? "revisao"
          : "preparando";
    if (status === "desbloqueado") unlocked.add(stage.id);
    const total = tasks.length + confirmationIds.length;
    return {
      ...stage,
      status,
      requiredTaskIds: tasks.map((task) => task.id),
      completedTasks,
      completedConfirmations,
      progress: total ? Math.round(((completedTasks + completedConfirmations) / total) * 100) : 0,
    };
  });
}
