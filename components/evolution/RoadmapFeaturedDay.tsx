"use client";

import Link from "next/link";
import { AlertTriangle, ArrowDown, BookOpen, BriefcaseBusiness, CalendarCheck2, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock3, ExternalLink } from "lucide-react";
import type { OverdueDaySummary } from "@/lib/evolution/roadmap-focus";
import type { RoadmapBootcampChallenge, RoadmapCareerPost, RoadmapDay, RoadmapFreelanceMilestone, RoadmapJobMilestone } from "@/lib/evolution/types";
import { trackHref, type EvolutionTrackId } from "@/lib/evolution/tracks";
import { FridayJobsBlock, JobMilestoneDayBlock, LinkedInDayBlock } from "./RoadmapCareerBlocks";
import { BootcampChallengeBlock, FreelanceDayBlock } from "./RoadmapFreelanceBlock";
import { RoadmapStudyGuideCard } from "./RoadmapStudyGuideCard";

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

function formatShortDate(iso: string) {
  const [, month, day] = iso.split("-");
  return `${day}/${month}`;
}

function formatTotalMinutes(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (!h) return `${m}min`;
  return m ? `${h}h${String(m).padStart(2, "0")}` : `${h}h`;
}

export function OverdueDaysBanner({
  overdueDays,
  selectedIndex,
  onSelectDay,
  onGoToday,
}: {
  overdueDays: OverdueDaySummary[];
  selectedIndex: number;
  onSelectDay: (index: number) => void;
  onGoToday: () => void;
}) {
  if (!overdueDays.length) return null;
  const totalPendingTasks = overdueDays.reduce((sum, item) => sum + item.remainingTasks, 0);
  const totalPendingMin = overdueDays.reduce((sum, item) => sum + item.remainingMinutes, 0);
  const oldest = overdueDays[0];
  const viewingOldest = selectedIndex === oldest.index;

  return (
    <div className="evo-overdue-banner" role="status" aria-live="polite">
      <div className="evo-overdue-top">
        <div className="evo-overdue-title">
          <AlertTriangle size={16} />
          <div>
            <strong>
              {overdueDays.length === 1 ? "1 dia atrasado" : `${overdueDays.length} dias atrasados`} ·{" "}
              {totalPendingTasks === 1 ? "1 atividade pendente" : `${totalPendingTasks} atividades pendentes`} (~{formatTotalMinutes(totalPendingMin)})
            </strong>
            <small>Clique em um dia abaixo para abrir direto no card principal e quitar sem rolar a página.</small>
          </div>
        </div>
        <button type="button" className="evo-overdue-cta" onClick={() => (viewingOldest ? onGoToday() : onSelectDay(oldest.index))}>
          {viewingOldest ? "Pular para Hoje" : "Quitar mais antigo"}
        </button>
      </div>
      <div className="evo-overdue-chips">
        {overdueDays.map((item) => (
          <button key={item.day.id} type="button" className={`evo-overdue-chip${selectedIndex === item.index ? " is-active" : ""}`} onClick={() => onSelectDay(item.index)}>
            <strong>Dia {String(item.day.dayNumber).padStart(2, "0")}</strong>
            <span>{formatShortDate(item.day.date)}</span>
            <em>{item.doneTasks}/{item.totalTasks}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

export function DaySummaryBadges({
  day,
  ctx,
  overdueRemaining = 0,
  isCompleted = false,
}: {
  day: RoadmapDay;
  ctx: DayCareerContext;
  overdueRemaining?: number;
  isCompleted?: boolean;
}) {
  const skillLabel = ctx.skills.length === 1 ? "Competência" : "Competências";
  const statusBadge = overdueRemaining > 0
    ? { cls: "is-overdue", label: `Atrasado · faltam ${overdueRemaining}` }
    : isCompleted
      ? { cls: "is-done", label: "Concluído" }
      : null;
  const entries: Array<[boolean, string, string]> = [
    [Boolean(day.studyGuide?.hasLab), "is-pdf-lab", "PDF + Lab"],
    [day.studyGuide?.mode === "pdf" && !day.studyGuide?.hasLab, "is-pdf", "Guia PDF"],
    [day.kind === "project", "is-project", "Projeto"],
    [ctx.bioUpdates.length > 0, "is-bio", "Bio/Sobre"],
    [ctx.skills.length > 0, "is-skill", `+${ctx.skills.length} ${skillLabel}`],
    [ctx.posts.length > 0, "is-post", "Post LinkedIn"],
    [Boolean(ctx.jobMilestone), "is-jobs", "Vagas & CV"],
    [Boolean(ctx.freelanceMilestone), "is-freelance", "Freelance"],
    [Boolean(ctx.bootcampChallenge), "is-bootcamp", "Desafio Bootcamp"],
    [ctx.isFridayRoutine, "is-friday", "Sexta de Vagas"],
  ];
  const badges = [
    ...(statusBadge ? [statusBadge] : []),
    ...entries.filter(([active]) => active).map(([, cls, label]) => ({ cls, label })),
  ];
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

        {day.studyGuide ? (
          <RoadmapStudyGuideCard guide={day.studyGuide} phaseTitle={day.phaseTitle} />
        ) : day.courses?.length ? (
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

function getFeaturedPillState(input: {
  selectedIndex: number;
  todayIndex: number;
  isExactToday: boolean;
  overdueRemaining: number;
  isCompleted: boolean;
}) {
  const { selectedIndex, todayIndex, isExactToday, overdueRemaining, isCompleted } = input;
  if (overdueRemaining > 0) {
    return { cls: "is-overdue", label: `ATRASADO · FALTAM ${overdueRemaining}`, icon: AlertTriangle };
  }
  if (isCompleted) {
    return { cls: "is-done", label: selectedIndex === todayIndex ? "HOJE · CONCLUÍDO" : "DIA CONCLUÍDO", icon: CheckCircle2 };
  }
  if (selectedIndex === todayIndex) {
    return { cls: "is-today", label: isExactToday ? "HOJE" : "PRÓXIMO DIA · FOLGA HOJE", icon: CalendarCheck2 };
  }
  return { cls: "", label: selectedIndex < todayIndex ? "DIA ANTERIOR" : "DIA POSTERIOR", icon: CalendarCheck2 };
}

export function RoadmapFeaturedDay({
  day,
  ctx,
  selectedIndex,
  todayIndex,
  totalDays,
  isExactToday,
  overdueRemaining,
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
  overdueRemaining: number;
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
  const isCompleted = totalDayTasks > 0 && doneDayTasks === totalDayTasks;
  const isViewingToday = selectedIndex === todayIndex;
  const pill = getFeaturedPillState({ selectedIndex, todayIndex, isExactToday, overdueRemaining, isCompleted });
  const PillIcon = pill.icon;

  return (
    <section
      className={`evo-featured-day${day.kind === "project" ? " is-project" : ""}${overdueRemaining > 0 ? " is-overdue" : ""}`}
      aria-label="Card principal do dia em foco"
    >
      <div className="evo-featured-toolbar">
        <div className="evo-featured-status">
          <span className={`evo-featured-pill ${pill.cls}`}>
            <PillIcon size={13} />
            {pill.label}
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
