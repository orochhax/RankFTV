import type { RoadmapDay } from "./types";

export type OverdueDaySummary = {
  index: number;
  day: RoadmapDay;
  doneTasks: number;
  totalTasks: number;
  remainingTasks: number;
  remainingMinutes: number;
};

export function getSaoPauloTodayIso(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function shiftIsoDate(iso: string, deltaDays: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + deltaDays, 12);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

export function isActiveDecWeekendCard(day: RoadmapDay, todayIso: string): boolean {
  return day.date === shiftIsoDate(todayIso, -1) && day.weekday.includes("sáb ou dom");
}

export function resolveTodayDayIndex(
  days: RoadmapDay[],
  todayIso: string,
  completed?: ReadonlySet<string>,
): { index: number; isExactToday: boolean } {
  if (!days.length) return { index: 0, isExactToday: false };

  const exactIdx = days.findIndex((day) => day.date === todayIso);
  if (exactIdx !== -1) return { index: exactIdx, isExactToday: true };

  // Se hoje é domingo em dez/2026 e o card de sábado ("sáb ou dom") ainda está pendente, ele representa o plantão de hoje.
  const weekendIdx = days.findIndex((day) => isActiveDecWeekendCard(day, todayIso));
  if (weekendIdx !== -1) {
    const tasks = days[weekendIdx].sections.flatMap((section) => section.tasks);
    const hasPending = !completed || tasks.some((task) => !completed.has(task.id));
    if (hasPending) return { index: weekendIdx, isExactToday: true };
  }

  const nextIdx = days.findIndex((day) => day.date >= todayIso);
  if (nextIdx !== -1) return { index: nextIdx, isExactToday: false };

  return { index: days.length - 1, isExactToday: false };
}

export function findOverdueDays(
  days: RoadmapDay[],
  todayIso: string,
  completed: ReadonlySet<string>,
  getExtraTaskIds?: (day: RoadmapDay) => string[],
): OverdueDaySummary[] {
  const overdue: OverdueDaySummary[] = [];
  for (let index = 0; index < days.length; index += 1) {
    const day = days[index];
    if (day.date >= todayIso || isActiveDecWeekendCard(day, todayIso)) continue;
    const studyTasks = day.sections.flatMap((section) => section.tasks);
    const extraIds = getExtraTaskIds ? getExtraTaskIds(day) : [];
    const totalTasks = studyTasks.length + extraIds.length;
    if (!totalTasks) continue;
    const doneStudy = studyTasks.filter((t) => completed.has(t.id)).length;
    const doneExtra = extraIds.filter((id) => completed.has(id)).length;
    const doneTasks = doneStudy + doneExtra;
    const remainingTasks = totalTasks - doneTasks;
    if (remainingTasks <= 0) continue;
    const remainingMinutes = Math.max(10, Math.round(day.plannedMinutes * (remainingTasks / totalTasks)));
    overdue.push({ index, day, doneTasks, totalTasks, remainingTasks, remainingMinutes });
  }
  return overdue;
}

export function resolveInitialFocusIndex(
  days: RoadmapDay[],
  todayIso: string,
  completed: ReadonlySet<string>,
  overdueDays: OverdueDaySummary[],
): number {
  if (overdueDays.length > 0) return overdueDays[0].index;
  return resolveTodayDayIndex(days, todayIso, completed).index;
}
