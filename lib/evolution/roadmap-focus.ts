import type { RoadmapDay } from "./types";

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

export function resolveTodayDayIndex(
  days: RoadmapDay[],
  todayIso: string,
  completed?: ReadonlySet<string>,
): { index: number; isExactToday: boolean } {
  if (!days.length) return { index: 0, isExactToday: false };

  const exactIdx = days.findIndex((day) => day.date === todayIso);
  if (exactIdx !== -1) return { index: exactIdx, isExactToday: true };

  // Se hoje é domingo em dez/2026 e o card de sábado ("sáb ou dom") ainda está pendente, ele representa o plantão de hoje.
  const yesterdayIso = shiftIsoDate(todayIso, -1);
  const weekendIdx = days.findIndex((day) => day.date === yesterdayIso && day.weekday.includes("sáb ou dom"));
  if (weekendIdx !== -1) {
    const tasks = days[weekendIdx].sections.flatMap((section) => section.tasks);
    const hasPending = !completed || tasks.some((task) => !completed.has(task.id));
    if (hasPending) return { index: weekendIdx, isExactToday: true };
  }

  const nextIdx = days.findIndex((day) => day.date >= todayIso);
  if (nextIdx !== -1) return { index: nextIdx, isExactToday: false };

  return { index: days.length - 1, isExactToday: false };
}
