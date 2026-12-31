"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { Clock3 } from "lucide-react";
import { buildDayCardClasses, countRoadmapTasks, findCurrentDay, getDayCareerContext, getDayHeadline } from "@/lib/evolution/roadmap-day-helpers";
import { findOverdueDays, getSaoPauloTodayIso, resolveInitialFocusIndex, resolveTodayDayIndex } from "@/lib/evolution/roadmap-focus";
import type { RoadmapDay, RoadmapSnapshot, StudentProfileSnapshot } from "@/lib/evolution/types";
import { CyberProfileHero } from "./CyberProfileHero";
import { DayBodyContent, DaySummaryBadges, OverdueDaysBanner, RoadmapFeaturedDay } from "./RoadmapFeaturedDay";

function DayCard({
  day,
  roadmap,
  isCurrent,
  isJumped,
  overdueRemaining,
  completed,
  copiedId,
  onToggle,
  onCopy,
  taskPrefix,
}: {
  day: RoadmapDay;
  roadmap: RoadmapSnapshot;
  isCurrent: boolean;
  isJumped: boolean;
  overdueRemaining: number;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  taskPrefix: string;
}) {
  const studyTasks = day.sections.flatMap((section) => section.tasks);
  const ctx = getDayCareerContext(roadmap, day, taskPrefix);
  const totalDayTasks = studyTasks.length + ctx.careerTaskIds.length;
  const doneDayTasks = studyTasks.filter((t) => completed.has(t.id)).length
    + ctx.careerTaskIds.filter((id) => completed.has(id)).length;
  const isCompleted = totalDayTasks > 0 && doneDayTasks === totalDayTasks;
  const cardClass = buildDayCardClasses({
    isCurrent,
    isProject: day.kind === "project",
    isOverdue: overdueRemaining > 0,
    isCompleted,
    isJumped,
  });

  return (
    <details id={`roadmap-day-${day.id}`} className={cardClass}>
      <summary>
        <span className="evo-day-number">{String(day.dayNumber).padStart(2, "0")}</span>
        <div className="evo-day-summary-main">
          <div className="evo-day-title-row">
            <strong>{day.date} · {day.weekday}</strong>
            <span className="evo-day-topic-snippet">{getDayHeadline(day)}</span>
          </div>
          <small><Clock3 size={12} /> {Math.floor(day.plannedMinutes / 60)}h{String(day.plannedMinutes % 60).padStart(2, "0")} · {day.phaseTitle}</small>
        </div>
        <div className="evo-day-right">
          <DaySummaryBadges day={day} ctx={ctx} overdueRemaining={overdueRemaining} isCompleted={isCompleted} />
          <span className="evo-day-done">{doneDayTasks}/{totalDayTasks}</span>
        </div>
      </summary>

      <DayBodyContent day={day} ctx={ctx} completed={completed} copiedId={copiedId} onToggle={onToggle} onCopy={onCopy} taskPrefix={taskPrefix} />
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

function useCompletedTasks(
  initialCompleted: string[],
  onToggle?: (taskId: string, completed: boolean) => Promise<void>,
  localStorageKey?: string,
) {
  const [completed, setCompleted] = useState(() => new Set(initialCompleted));
  const [pending, startTransition] = useTransition();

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

  return { completed, pending, toggle };
}

export function RoadmapBoard({
  roadmap,
  studentProfile,
  initialCompleted,
  today,
  onToggle,
  localStorageKey,
  taskPrefix = "cyber-",
}: {
  roadmap: RoadmapSnapshot;
  studentProfile?: StudentProfileSnapshot;
  initialCompleted: string[];
  today: string;
  onToggle?: (taskId: string, completed: boolean) => Promise<void>;
  localStorageKey?: string;
  taskPrefix?: string;
}) {
  const { completed, pending, toggle } = useCompletedTasks(initialCompleted, onToggle, localStorageKey);
  const liveToday = useLiveToday(today);
  const extraIds = (day: RoadmapDay) => getDayCareerContext(roadmap, day, taskPrefix).careerTaskIds;
  const overdueDays = findOverdueDays(roadmap.days, liveToday, completed, extraIds);
  const overdueByDayId = new Map(overdueDays.map((item) => [item.day.id, item.remainingTasks]));
  const { index: todayIndex, isExactToday } = resolveTodayDayIndex(roadmap.days, liveToday, completed);

  const [selectedIndex, setSelectedIndex] = useState(() => {
    const initialSet = new Set(initialCompleted);
    const initialOverdue = findOverdueDays(roadmap.days, today, initialSet, extraIds);
    return resolveInitialFocusIndex(roadmap.days, today, initialSet, initialOverdue);
  });
  const [phaseFilter, setPhaseFilter] = useState<string>("all");
  const [jumpedDayId, setJumpedDayId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const prevTodayRef = useRef({ iso: today, index: todayIndex });

  const { total: taskCount, done: doneCount } = countRoadmapTasks(roadmap, completed, taskPrefix);
  const currentDay = findCurrentDay(roadmap, completed);
  const safeSelectedIndex = Math.min(Math.max(selectedIndex, 0), Math.max(0, roadmap.days.length - 1));
  const featuredDay = roadmap.days[safeSelectedIndex];
  const visibleDays = phaseFilter === "all" ? roadmap.days : roadmap.days.filter((d) => d.phaseId === phaseFilter);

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

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1600);
    } catch {
      // Ignora erro de permissão de clipboard.
    }
  };

  const jumpToDay = (dayId: string) => {
    setPhaseFilter("all");
    window.requestAnimationFrame(() => {
      const target = document.getElementById(`roadmap-day-${dayId}`) as HTMLDetailsElement | null;
      if (!target) return;
      target.open = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setJumpedDayId(dayId);
      window.setTimeout(() => setJumpedDayId((prev) => (prev === dayId ? null : prev)), 2200);
    });
  };

  return (
    <div className={`evo-roadmap${pending ? " is-saving" : ""}`}>
      {studentProfile ? <CyberProfileHero profile={studentProfile} days={roadmap.days} completed={completed} /> : null}

      <div className="evo-roadmap-summary">
        <div>
          <span>Progresso total das atividades (estudos, labs, projetos e carreira)</span>
          <strong>{doneCount} / {taskCount} ({taskCount ? Math.round((doneCount / taskCount) * 100) : 0}%)</strong>
        </div>
        <div className="evo-progress"><span style={{ width: `${taskCount ? (doneCount / taskCount) * 100 : 0}%` }} /></div>
        <small>Dia atual do plano: {currentDay ? `Dia ${String(currentDay.dayNumber).padStart(2, "0")} · ${currentDay.date}` : "concluído"}</small>
      </div>

      <OverdueDaysBanner overdueDays={overdueDays} selectedIndex={safeSelectedIndex} onSelectDay={setSelectedIndex} onGoToday={() => setSelectedIndex(todayIndex)} />

      {featuredDay ? (
        <RoadmapFeaturedDay
          day={featuredDay}
          ctx={getDayCareerContext(roadmap, featuredDay, taskPrefix)}
          selectedIndex={safeSelectedIndex}
          todayIndex={todayIndex}
          totalDays={roadmap.days.length}
          isExactToday={isExactToday}
          overdueRemaining={overdueByDayId.get(featuredDay.id) ?? 0}
          completed={completed}
          copiedId={copiedId}
          onPrev={() => setSelectedIndex((idx) => Math.max(0, idx - 1))}
          onNext={() => setSelectedIndex((idx) => Math.min(roadmap.days.length - 1, idx + 1))}
          onToday={() => setSelectedIndex(todayIndex)}
          onJumpToDay={() => jumpToDay(featuredDay.id)}
          onToggle={toggle}
          onCopy={copyText}
          taskPrefix={taskPrefix}
        />
      ) : null}

      <div className="evo-roadmap-list-head">
        <span>CALENDÁRIO DO PLANO ({visibleDays.length} dias)</span>
        <div className="evo-phase-filters" role="group" aria-label="Filtrar calendário por fase">
          <button type="button" className={phaseFilter === "all" ? "is-active" : ""} onClick={() => setPhaseFilter("all")}>Todas</button>
          {(roadmap.phases ?? []).map((phase, idx) => (
            <button key={phase.id} type="button" className={phaseFilter === phase.id ? "is-active" : ""} onClick={() => setPhaseFilter(phase.id)}>Fase {idx + 1}</button>
          ))}
        </div>
      </div>

      <div className="evo-roadmap-days">
        {visibleDays.map((day) => (
          <DayCard key={day.id} day={day} roadmap={roadmap} isCurrent={currentDay?.id === day.id} isJumped={jumpedDayId === day.id} overdueRemaining={overdueByDayId.get(day.id) ?? 0} completed={completed} copiedId={copiedId} onToggle={toggle} onCopy={copyText} taskPrefix={taskPrefix} />
        ))}
      </div>
    </div>
  );
}
