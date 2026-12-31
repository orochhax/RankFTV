import type { RoadmapDay, StudentProfileSnapshot } from "./types";

export type DayCompletionState = "done" | "partial" | "pending";

export type HeatmapCell = {
  dayNumber: number;
  date: string;
  state: DayCompletionState;
};

export type CareerProgressSummary = {
  completedDays: number;
  totalDays: number;
  barPercent: number;
  activeNodeIndex: number;
  currentPhaseIndex: number;
  streakDays: number;
  heatmap: HeatmapCell[];
  nodeProgress: Array<{ id: string; label: string; sub: string; day: number; reached: boolean; current: boolean }>;
};

function getDayState(day: RoadmapDay, completed: ReadonlySet<string>): DayCompletionState {
  const tasks = day.sections.flatMap((section) => section.tasks);
  if (!tasks.length) return "pending";
  const done = tasks.filter((task) => completed.has(task.id)).length;
  if (done === tasks.length) return "done";
  return done > 0 ? "partial" : "pending";
}

function countCompletedInRange(states: Map<number, DayCompletionState>, startDay: number, endDay: number) {
  let done = 0;
  let total = 0;
  for (let d = startDay; d <= endDay; d += 1) {
    if (!states.has(d)) continue;
    total += 1;
    if (states.get(d) === "done") done += 1;
  }
  return { done, total };
}

function computeSegmentedBarPercent(
  states: Map<number, DayCompletionState>,
  nodes: StudentProfileSnapshot["careerNodes"],
): { barPercent: number; activeNodeIndex: number } {
  if (nodes.length < 2) return { barPercent: 0, activeNodeIndex: 0 };
  const segmentWeight = 100 / (nodes.length - 1);
  let barPercent = 0;
  let activeNodeIndex = 0;

  for (let idx = 0; idx < nodes.length - 1; idx += 1) {
    const startDay = idx === 0 ? 1 : nodes[idx].day + 1;
    const endDay = nodes[idx + 1].day;
    const { done, total } = countCompletedInRange(states, startDay, endDay);
    const ratio = total > 0 ? done / total : 0;
    barPercent += ratio * segmentWeight;
    if (ratio >= 1) activeNodeIndex = idx + 1;
  }

  return {
    barPercent: Math.min(100, Math.max(0, Math.round(barPercent * 10) / 10)),
    activeNodeIndex,
  };
}

function computeStreak(days: RoadmapDay[], states: Map<number, DayCompletionState>) {
  let streak = 0;
  let seenDone = false;
  for (let i = days.length - 1; i >= 0; i -= 1) {
    const st = states.get(days[i].dayNumber) ?? "pending";
    if (st === "done") {
      seenDone = true;
      streak += 1;
    } else if (seenDone) {
      break;
    }
  }
  return streak;
}

function resolveCurrentPhase(days: RoadmapDay[], states: Map<number, DayCompletionState>) {
  const nextPending = days.find((d) => states.get(d.dayNumber) !== "done") ?? days.at(-1);
  const phaseId = nextPending?.phaseId ?? "cyber-p1";
  const match = phaseId.match(/p(\d+)$/);
  return match ? Number(match[1]) : 1;
}

export function computeCareerProgress(
  days: RoadmapDay[],
  completed: ReadonlySet<string>,
  nodes: StudentProfileSnapshot["careerNodes"],
): CareerProgressSummary {
  const states = new Map<number, DayCompletionState>();
  let completedDays = 0;
  for (const day of days) {
    const st = getDayState(day, completed);
    states.set(day.dayNumber, st);
    if (st === "done") completedDays += 1;
  }

  const { barPercent, activeNodeIndex } = computeSegmentedBarPercent(states, nodes);
  const currentPhaseIndex = resolveCurrentPhase(days, states);
  const streakDays = computeStreak(days, states);

  const firstPendingIdx = Math.max(0, days.findIndex((d) => states.get(d.dayNumber) !== "done"));
  const windowSize = 48;
  const startSlice = Math.max(0, Math.min(Math.max(0, firstPendingIdx - 12), Math.max(0, days.length - windowSize)));
  const heatmap: HeatmapCell[] = days.slice(startSlice, startSlice + windowSize).map((day) => ({
    dayNumber: day.dayNumber,
    date: day.date,
    state: states.get(day.dayNumber) ?? "pending",
  }));

  const nodeProgress = nodes.map((node, index) => ({
    ...node,
    reached: index <= activeNodeIndex,
    current: index === activeNodeIndex,
  }));

  return {
    completedDays,
    totalDays: days.length,
    barPercent,
    activeNodeIndex,
    currentPhaseIndex,
    streakDays,
    heatmap,
    nodeProgress,
  };
}
