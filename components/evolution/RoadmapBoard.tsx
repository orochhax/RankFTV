"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Clock3 } from "lucide-react";
import { getSaoPauloTodayIso, resolveTodayDayIndex } from "@/lib/evolution/roadmap-focus";
import type { RoadmapDay, RoadmapJobMilestone, RoadmapSnapshot } from "@/lib/evolution/types";
import type { EvolutionTrackId } from "@/lib/evolution/tracks";
import { DayBodyContent, DaySummaryBadges, RoadmapFeaturedDay, type DayCareerContext } from "./RoadmapFeaturedDay";

function getActiveJobStage(roadmap: RoadmapSnapshot, dayNumber: number): RoadmapJobMilestone | null {
  const stages = roadmap.jobMilestones ?? [];
  let active: RoadmapJobMilestone | null = null;
  for (const stage of stages) if (stage.afterDay <= dayNumber) active = stage;
  return active;
}

function collectCareerTaskIds(input: {
  day: RoadmapDay;
  bioIds: string[];
  skillIds: string[];
  postIds: string[];
  jobMilestone: RoadmapJobMilestone | null;
  freelanceMilestone: RoadmapSnapshot["freelanceMilestones"] extends Array<infer T> | undefined ? T | null : null;
  bootcampChallenge: RoadmapSnapshot["bootcampChallenges"] extends Array<infer T> | undefined ? T | null : null;
  isFridayRoutine: boolean;
  taskPrefix: string;
}): string[] {
  const { day, bioIds, skillIds, postIds, jobMilestone, freelanceMilestone, bootcampChallenge, isFridayRoutine, taskPrefix } = input;
  const cvIds = jobMilestone ? jobMilestone.cvSteps.map((_, idx) => `career-cv-${jobMilestone.id}-${idx + 1}`) : [];
  const flIds = freelanceMilestone ? freelanceMilestone.platforms.map((p) => `career-freelance-${freelanceMilestone.id}-${p}`) : [];
  const bcIds = bootcampChallenge ? [`career-bootcamp-${bootcampChallenge.id}`] : [];
  const fridayIds = isFridayRoutine ? [`${taskPrefix}career-friday-apply-${day.date}`, `${taskPrefix}career-friday-notes-${day.date}`] : [];
  return [...bioIds, ...skillIds, ...postIds, ...cvIds, ...flIds, ...bcIds, ...fridayIds];
}

function getDayCareerContext(roadmap: RoadmapSnapshot, day: RoadmapDay, taskPrefix: string): DayCareerContext {
  const bioUpdates = (roadmap.careerMilestones ?? []).filter(
    (m) => m.afterDay === day.dayNumber || (day.dayNumber === 1 && m.afterDay === 0),
  );
  const skills = (roadmap.linkedinSkillMilestones ?? []).filter((m) => m.afterDay === day.dayNumber);
  const posts = (roadmap.careerPosts ?? []).filter((p) => p.afterDay === day.dayNumber);
  const jobMilestone = (roadmap.jobMilestones ?? []).find((j) => j.afterDay === day.dayNumber) ?? null;
  const freelanceMilestone = (roadmap.freelanceMilestones ?? []).find((f) => f.afterDay === day.dayNumber) ?? null;
  const bootcampChallenge = (roadmap.bootcampChallenges ?? []).find((c) => c.afterDay === day.dayNumber) ?? null;
  const activeJobStage = getActiveJobStage(roadmap, day.dayNumber);
  const isFridayRoutine = !jobMilestone && day.weekday === "sexta-feira" && Boolean(activeJobStage);

  const careerTaskIds = collectCareerTaskIds({
    day,
    bioIds: bioUpdates.map((m) => `career-bio-${m.id}`),
    skillIds: skills.map((s) => `career-skill-${s.id}`),
    postIds: posts.map((p) => `career-post-${p.id}`),
    jobMilestone,
    freelanceMilestone,
    bootcampChallenge,
    isFridayRoutine,
    taskPrefix,
  });

  return { bioUpdates, skills, posts, jobMilestone, freelanceMilestone, bootcampChallenge, activeJobStage, isFridayRoutine, careerTaskIds };
}

function findCurrentDay(roadmap: RoadmapSnapshot, completed: Set<string>) {
  for (const day of roadmap.days) {
    for (const section of day.sections) {
      for (const task of section.tasks) if (!completed.has(task.id)) return day;
    }
  }
  return roadmap.days.at(-1);
}

function countRoadmapTasks(roadmap: RoadmapSnapshot, completed: Set<string>, taskPrefix: string) {
  let total = 0;
  let done = 0;
  for (const day of roadmap.days) {
    for (const section of day.sections) {
      for (const task of section.tasks) {
        total += 1;
        if (completed.has(task.id)) done += 1;
      }
    }
    for (const id of getDayCareerContext(roadmap, day, taskPrefix).careerTaskIds) {
      total += 1;
      if (completed.has(id)) done += 1;
    }
  }
  return { total, done };
}

function DayCard({
  day,
  roadmap,
  isCurrent,
  isJumped,
  completed,
  copiedId,
  onToggle,
  onCopy,
  track,
  taskPrefix,
}: {
  day: RoadmapDay;
  roadmap: RoadmapSnapshot;
  isCurrent: boolean;
  isJumped: boolean;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  track: EvolutionTrackId;
  taskPrefix: string;
}) {
  const studyTasks = day.sections.flatMap((section) => section.tasks);
  const ctx = getDayCareerContext(roadmap, day, taskPrefix);
  const totalDayTasks = studyTasks.length + ctx.careerTaskIds.length;
  const doneDayTasks = studyTasks.filter((t) => completed.has(t.id)).length
    + ctx.careerTaskIds.filter((id) => completed.has(id)).length;

  return (
    <details
      id={`roadmap-day-${day.id}`}
      className={`${isCurrent ? "is-current" : ""}${day.kind === "project" ? " is-project" : ""}${isJumped ? " is-jumped" : ""}`}
    >
      <summary>
        <span className="evo-day-number">{String(day.dayNumber).padStart(2, "0")}</span>
        <div className="evo-day-summary-main">
          <div className="evo-day-title-row">
            <strong>{day.date} · {day.weekday}</strong>
            <DaySummaryBadges day={day} ctx={ctx} />
          </div>
          <small><Clock3 size={13} /> {Math.floor(day.plannedMinutes / 60)}h{String(day.plannedMinutes % 60).padStart(2, "0")} planejadas · {day.phaseTitle}</small>
        </div>
        <span className="evo-day-done">{doneDayTasks}/{totalDayTasks}</span>
      </summary>

      <DayBodyContent
        day={day}
        ctx={ctx}
        completed={completed}
        copiedId={copiedId}
        onToggle={onToggle}
        onCopy={onCopy}
        track={track}
        taskPrefix={taskPrefix}
      />
    </details>
  );
}

function useLiveToday(initialToday: string) {
  const [liveToday, setLiveToday] = useState(initialToday);
  useEffect(() => {
    const checkDateRollover = () => {
      const nextToday = getSaoPauloTodayIso();
      setLiveToday((current) => (current === nextToday ? current : nextToday));
    };
    const frame = window.requestAnimationFrame(checkDateRollover);
    const timer = window.setInterval(checkDateRollover, 60_000);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, []);
  return liveToday;
}

export function RoadmapBoard({
  roadmap,
  initialCompleted,
  today,
  onToggle,
  localStorageKey,
  track = "ai",
  taskPrefix = "",
}: {
  roadmap: RoadmapSnapshot;
  initialCompleted: string[];
  today: string;
  onToggle?: (taskId: string, completed: boolean) => Promise<void>;
  localStorageKey?: string;
  track?: EvolutionTrackId;
  taskPrefix?: string;
}) {
  const [completed, setCompleted] = useState(() => new Set(initialCompleted));
  const liveToday = useLiveToday(today);
  const initialFocus = resolveTodayDayIndex(roadmap.days, today, completed);
  const [selectedIndex, setSelectedIndex] = useState(initialFocus.index);
  const [jumpedDayId, setJumpedDayId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const prevTodayRef = useRef({ iso: today, index: initialFocus.index });

  const { index: todayIndex, isExactToday } = resolveTodayDayIndex(roadmap.days, liveToday, completed);
  const { total: taskCount, done: doneCount } = countRoadmapTasks(roadmap, completed, taskPrefix);
  const currentDay = findCurrentDay(roadmap, completed);
  const safeSelectedIndex = Math.min(Math.max(selectedIndex, 0), Math.max(0, roadmap.days.length - 1));
  const featuredDay = roadmap.days[safeSelectedIndex];

  useEffect(() => {
    if (prevTodayRef.current.iso !== liveToday) {
      const previousIndex = prevTodayRef.current.index;
      prevTodayRef.current = { iso: liveToday, index: todayIndex };
      const frame = window.requestAnimationFrame(() => {
        setSelectedIndex((current) => (current === previousIndex ? todayIndex : current));
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [liveToday, todayIndex]);

  useEffect(() => {
    if (!localStorageKey) return;
    let frame = 0;
    try {
      const stored = JSON.parse(window.localStorage.getItem(localStorageKey) ?? "[]");
      if (Array.isArray(stored)) {
        frame = window.requestAnimationFrame(() => {
          setCompleted(new Set(stored.filter((item): item is string => typeof item === "string")));
        });
      }
    } catch {
      // A prévia continua utilizável mesmo sem armazenamento local.
    }
    return () => window.cancelAnimationFrame(frame);
  }, [localStorageKey]);

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      // Ignora erro de permissão de clipboard.
    }
  };

  const toggle = (taskId: string, checked: boolean) => {
    setCompleted((previous) => {
      const next = new Set(previous);
      if (checked) next.add(taskId); else next.delete(taskId);
      if (localStorageKey) window.localStorage.setItem(localStorageKey, JSON.stringify([...next]));
      return next;
    });
    if (!onToggle) return;
    startTransition(async () => {
      try {
        await onToggle(taskId, checked);
      } catch {
        setCompleted((previous) => {
          const next = new Set(previous);
          if (checked) next.delete(taskId); else next.add(taskId);
          return next;
        });
      }
    });
  };

  const jumpToDay = (dayId: string) => {
    const target = document.getElementById(`roadmap-day-${dayId}`) as HTMLDetailsElement | null;
    if (!target) return;
    target.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setJumpedDayId(dayId);
    window.setTimeout(() => setJumpedDayId((prev) => (prev === dayId ? null : prev)), 2200);
  };

  return (
    <div className={`evo-roadmap${pending ? " is-saving" : ""}`}>
      <div className="evo-roadmap-summary">
        <div><span>Progresso das atividades (aulas, projetos e ações de carreira)</span><strong>{doneCount} / {taskCount}</strong></div>
        <div className="evo-progress"><span style={{ width: `${taskCount ? (doneCount / taskCount) * 100 : 0}%` }} /></div>
        <small>Dia atual do plano: {currentDay ? `Dia ${String(currentDay.dayNumber).padStart(2, "0")} · ${currentDay.date}` : "concluído"}</small>
      </div>

      {featuredDay ? (
        <RoadmapFeaturedDay
          day={featuredDay}
          ctx={getDayCareerContext(roadmap, featuredDay, taskPrefix)}
          selectedIndex={safeSelectedIndex}
          todayIndex={todayIndex}
          totalDays={roadmap.days.length}
          isExactToday={isExactToday}
          completed={completed}
          copiedId={copiedId}
          onPrev={() => setSelectedIndex((idx) => Math.max(0, idx - 1))}
          onNext={() => setSelectedIndex((idx) => Math.min(roadmap.days.length - 1, idx + 1))}
          onToday={() => setSelectedIndex(todayIndex)}
          onJumpToDay={() => jumpToDay(featuredDay.id)}
          onToggle={toggle}
          onCopy={copyText}
          track={track}
          taskPrefix={taskPrefix}
        />
      ) : null}

      <div className="evo-roadmap-list-head">
        <span>TODOS OS DIAS DO CALENDÁRIO ({roadmap.days.length})</span>
        <small>Clique em qualquer dia para abrir ou use &ldquo;Ir para esse dia&rdquo; acima.</small>
      </div>

      <div className="evo-roadmap-days">
        {roadmap.days.map((day) => (
          <DayCard
            key={day.id}
            day={day}
            roadmap={roadmap}
            isCurrent={currentDay?.id === day.id}
            isJumped={jumpedDayId === day.id}
            completed={completed}
            copiedId={copiedId}
            onToggle={toggle}
            onCopy={copyText}
            track={track}
            taskPrefix={taskPrefix}
          />
        ))}
      </div>
    </div>
  );
}
