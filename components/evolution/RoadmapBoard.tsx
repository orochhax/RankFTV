"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { BookOpen, BriefcaseBusiness, Check, Clock3, ExternalLink } from "lucide-react";
import type { RoadmapDay, RoadmapJobMilestone, RoadmapSnapshot } from "@/lib/evolution/types";
import { trackHref, type EvolutionTrackId } from "@/lib/evolution/tracks";
import { FridayJobsBlock, JobMilestoneDayBlock, LinkedInDayBlock } from "./RoadmapCareerBlocks";
import { BootcampChallengeBlock, FreelanceDayBlock } from "./RoadmapFreelanceBlock";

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

function getDayCareerContext(roadmap: RoadmapSnapshot, day: RoadmapDay, taskPrefix: string) {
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

function DaySummaryBadges({ day, ctx }: { day: RoadmapDay; ctx: ReturnType<typeof getDayCareerContext> }) {
  const skillLabel = ctx.skills.length === 1 ? "Competência" : "Competências";
  const badges: Array<{ cls: string; label: string }> = [];
  if (day.kind === "project") badges.push({ cls: "is-project", label: "Projeto" });
  if (ctx.bioUpdates.length > 0) badges.push({ cls: "is-bio", label: "Bio/Sobre" });
  if (ctx.skills.length > 0) badges.push({ cls: "is-skill", label: `+${ctx.skills.length} ${skillLabel}` });
  if (ctx.posts.length > 0) badges.push({ cls: "is-post", label: "Post LinkedIn" });
  if (ctx.jobMilestone) badges.push({ cls: "is-jobs", label: "Vagas & CV" });
  if (ctx.freelanceMilestone) badges.push({ cls: "is-freelance", label: "Freelance" });
  if (ctx.bootcampChallenge) badges.push({ cls: "is-bootcamp", label: "Desafio Bootcamp" });
  if (ctx.isFridayRoutine) badges.push({ cls: "is-friday", label: "Sexta de Vagas" });
  return <div className="evo-day-badges">{badges.map((b) => <span key={b.label} className={`evo-badge ${b.cls}`}>{b.label}</span>)}</div>;
}

function DayCareerBlocks({
  day,
  ctx,
  completed,
  copiedId,
  onToggle,
  onCopy,
  track,
  taskPrefix,
}: {
  day: RoadmapDay;
  ctx: ReturnType<typeof getDayCareerContext>;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  track: EvolutionTrackId;
  taskPrefix: string;
}) {
  return (
    <>
      <LinkedInDayBlock
        bioUpdates={ctx.bioUpdates}
        skills={ctx.skills}
        posts={ctx.posts}
        completed={completed}
        copiedId={copiedId}
        onToggle={onToggle}
        onCopy={onCopy}
      />
      {ctx.jobMilestone ? (
        <JobMilestoneDayBlock dayNumber={day.dayNumber} job={ctx.jobMilestone} completed={completed} copiedId={copiedId} onToggle={onToggle} onCopy={onCopy} />
      ) : null}
      {ctx.bootcampChallenge ? (
        <BootcampChallengeBlock challenge={ctx.bootcampChallenge} completed={completed} onToggle={onToggle} />
      ) : null}
      {ctx.freelanceMilestone ? (
        <FreelanceDayBlock milestone={ctx.freelanceMilestone} completed={completed} copiedId={copiedId} onToggle={onToggle} onCopy={onCopy} servicesHref={trackHref("/admin/evolucao/datascience/servicos", track)} />
      ) : null}
      {ctx.isFridayRoutine && ctx.activeJobStage ? (
        <FridayJobsBlock dayNumber={day.dayNumber} date={day.date} stage={ctx.activeJobStage} completed={completed} copiedId={copiedId} onToggle={onToggle} onCopy={onCopy} taskPrefix={taskPrefix} />
      ) : null}
    </>
  );
}

function DayCard({
  day,
  roadmap,
  today,
  isCurrent,
  completed,
  copiedId,
  onToggle,
  onCopy,
  track,
  taskPrefix,
}: {
  day: RoadmapDay;
  roadmap: RoadmapSnapshot;
  today: string;
  isCurrent: boolean;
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
      open={isCurrent || day.date === today}
      className={`${isCurrent ? "is-current" : ""}${day.kind === "project" ? " is-project" : ""}`}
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

      <div className="evo-day-content">
        <div className="evo-day-block">
          <div className="evo-day-block-head">
            <BookOpen size={15} />
            <span>{day.kind === "project" ? "PROJETO DE HOJE" : "AULAS DE HOJE"}</span>
          </div>

          {day.kind === "project" && day.projectSlug ? (
            <div className="evo-roadmap-project-callout">
              <BriefcaseBusiness size={18} />
              <div>
                <strong>{day.note}</strong>
                <small>Baixe os arquivos sintéticos e siga o roteiro de execução na página do projeto.</small>
              </div>
              <Link href={trackHref(`/admin/evolucao/datascience/projetos/${day.projectSlug}`, track)}>Abrir projeto →</Link>
            </div>
          ) : null}

          {day.courses?.length ? (
            <div className="evo-day-courses">
              {day.courses.map((course) => (
                <article key={course.id} className="evo-course-bar">
                  <div>
                    <span className="evo-course-kicker">{day.phaseTitle}</span>
                    <h3>{course.title}</h3>
                  </div>
                  <a href={course.url} target="_blank" rel="noreferrer">
                    Abrir curso <ExternalLink size={12} />
                  </a>
                </article>
              ))}
            </div>
          ) : null}

          {day.sections.map((section) => (
            <section key={section.title}>
              <h3>{section.title}</h3>
              {section.tasks.map((task) => (
                <label key={task.id} className={completed.has(task.id) ? "is-done" : ""}>
                  <input type="checkbox" checked={completed.has(task.id)} onChange={(e) => onToggle(task.id, e.target.checked)} />
                  <span className="evo-check"><Check size={13} /></span>
                  <span>{task.label}</span>
                </label>
              ))}
            </section>
          ))}
        </div>

        <DayCareerBlocks day={day} ctx={ctx} completed={completed} copiedId={copiedId} onToggle={onToggle} onCopy={onCopy} track={track} taskPrefix={taskPrefix} />
      </div>
    </details>
  );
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
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const { total: taskCount, done: doneCount } = countRoadmapTasks(roadmap, completed, taskPrefix);
  const currentDay = findCurrentDay(roadmap, completed);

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

  return (
    <div className={`evo-roadmap${pending ? " is-saving" : ""}`}>
      <div className="evo-roadmap-summary">
        <div><span>Progresso das atividades (aulas, projetos e ações de carreira)</span><strong>{doneCount} / {taskCount}</strong></div>
        <div className="evo-progress"><span style={{ width: `${taskCount ? (doneCount / taskCount) * 100 : 0}%` }} /></div>
        <small>Dia atual do plano: {currentDay ? `Dia ${String(currentDay.dayNumber).padStart(2, "0")} · ${currentDay.date}` : "concluído"}</small>
      </div>

      <div className="evo-roadmap-days">
        {roadmap.days.map((day) => (
          <DayCard
            key={day.id}
            day={day}
            roadmap={roadmap}
            today={today}
            isCurrent={currentDay?.id === day.id}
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
