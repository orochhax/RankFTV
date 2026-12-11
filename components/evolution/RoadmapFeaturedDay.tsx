"use client";

import Link from "next/link";
import { ArrowDown, BookOpen, BriefcaseBusiness, CalendarCheck2, Check, ChevronLeft, ChevronRight, Clock3, ExternalLink } from "lucide-react";
import type { RoadmapBootcampChallenge, RoadmapCareerPost, RoadmapDay, RoadmapFreelanceMilestone, RoadmapJobMilestone } from "@/lib/evolution/types";
import { trackHref, type EvolutionTrackId } from "@/lib/evolution/tracks";
import { FridayJobsBlock, JobMilestoneDayBlock, LinkedInDayBlock } from "./RoadmapCareerBlocks";
import { BootcampChallengeBlock, FreelanceDayBlock } from "./RoadmapFreelanceBlock";

export type DayCareerContext = {
  bioUpdates: Array<{ id: string; afterDay: number; title: string; rationale: string; linkedinTitle: string; linkedinAbout?: string }>;
  skills: Array<{ id: string; afterDay: number; skill: string; evidence: string }>;
  posts: RoadmapCareerPost[];
  jobMilestone: RoadmapJobMilestone | null;
  freelanceMilestone: RoadmapFreelanceMilestone | null;
  bootcampChallenge: RoadmapBootcampChallenge | null;
  activeJobStage: RoadmapJobMilestone | null;
  isFridayRoutine: boolean;
  careerTaskIds: string[];
};

export function DaySummaryBadges({ day, ctx }: { day: RoadmapDay; ctx: DayCareerContext }) {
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
  if (!badges.length) return null;
  return <div className="evo-day-badges">{badges.map((b) => <span key={b.label} className={`evo-badge ${b.cls}`}>{b.label}</span>)}</div>;
}

export function DayBodyContent({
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
  ctx: DayCareerContext;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  track: EvolutionTrackId;
  taskPrefix: string;
}) {
  return (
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
    </div>
  );
}

function getFeaturedStatusLabel(selectedIndex: number, todayIndex: number, isExactToday: boolean) {
  if (selectedIndex === todayIndex) return isExactToday ? "HOJE" : "PRÓXIMO DIA · FOLGA HOJE";
  return selectedIndex < todayIndex ? "DIA ANTERIOR" : "DIA POSTERIOR";
}

export function RoadmapFeaturedDay({
  day,
  ctx,
  selectedIndex,
  todayIndex,
  totalDays,
  isExactToday,
  completed,
  copiedId,
  onPrev,
  onNext,
  onToday,
  onJumpToDay,
  onToggle,
  onCopy,
  track,
  taskPrefix,
}: {
  day: RoadmapDay;
  ctx: DayCareerContext;
  selectedIndex: number;
  todayIndex: number;
  totalDays: number;
  isExactToday: boolean;
  completed: Set<string>;
  copiedId: string | null;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onJumpToDay: () => void;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  track: EvolutionTrackId;
  taskPrefix: string;
}) {
  const studyTasks = day.sections.flatMap((section) => section.tasks);
  const totalDayTasks = studyTasks.length + ctx.careerTaskIds.length;
  const doneDayTasks = studyTasks.filter((t) => completed.has(t.id)).length
    + ctx.careerTaskIds.filter((id) => completed.has(id)).length;
  const isViewingToday = selectedIndex === todayIndex;
  const statusLabel = getFeaturedStatusLabel(selectedIndex, todayIndex, isExactToday);

  return (
    <section className={`evo-featured-day${day.kind === "project" ? " is-project" : ""}`} aria-label="Card principal do dia em foco">
      <div className="evo-featured-toolbar">
        <div className="evo-featured-status">
          <span className={`evo-featured-pill${isViewingToday ? " is-today" : ""}`}>
            <CalendarCheck2 size={13} />
            {statusLabel}
          </span>
          <span className="evo-featured-counter">{doneDayTasks}/{totalDayTasks} concluídas</span>
        </div>

        <div className="evo-featured-controls">
          <div className="evo-featured-nav" role="group" aria-label="Navegar entre dias do plano">
            <button type="button" onClick={onPrev} disabled={selectedIndex <= 0} aria-label="Dia anterior" title="Dia anterior">
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className={`evo-featured-today-btn${isViewingToday ? " is-current" : ""}`}
              onClick={onToday}
              title="Voltar para o dia de hoje"
            >
              Hoje
            </button>
            <button type="button" onClick={onNext} disabled={selectedIndex >= totalDays - 1} aria-label="Próximo dia" title="Próximo dia">
              <ChevronRight size={16} />
            </button>
          </div>
          <button type="button" className="evo-featured-jump-btn" onClick={onJumpToDay}>
            Ir para esse dia <ArrowDown size={14} />
          </button>
        </div>
      </div>

      <div className="evo-featured-head">
        <span className="evo-day-number">{String(day.dayNumber).padStart(2, "0")}</span>
        <div className="evo-day-summary-main">
          <div className="evo-day-title-row">
            <strong>{day.date} · {day.weekday}</strong>
            <DaySummaryBadges day={day} ctx={ctx} />
          </div>
          <small><Clock3 size={13} /> {Math.floor(day.plannedMinutes / 60)}h{String(day.plannedMinutes % 60).padStart(2, "0")} planejadas · {day.phaseTitle}</small>
        </div>
      </div>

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
    </section>
  );
}
