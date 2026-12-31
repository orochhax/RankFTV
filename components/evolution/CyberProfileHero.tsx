"use client";

import { AlertTriangle, CheckCircle2, Flame, Radar, ShieldCheck, TrendingDown, TrendingUp } from "lucide-react";
import { computeCareerProgress } from "@/lib/evolution/career-progress";
import type { RoadmapDay, StudentMetricTrend, StudentProfileSnapshot } from "@/lib/evolution/types";

const statusLabelMap = {
  regrediu: "Regrediu · Revisar urgente",
  revisar: "Em revisão",
  consolidando: "Consolidando",
  dominado: "Dominado",
  proximo: "Em breve",
};

function MetricTile({
  label,
  value,
  detail,
  trend = "flat",
  delta,
}: {
  label: string;
  value: string;
  detail: string;
  trend?: StudentMetricTrend;
  delta?: string;
}) {
  return (
    <div className={`evo-metric-tile is-${trend}`}>
      <div className="evo-metric-top">
        <span>{label}</span>
        {delta ? (
          <em className={`evo-metric-delta is-${trend}`}>
            {trend === "up" ? <TrendingUp size={11} /> : trend === "down" ? <TrendingDown size={11} /> : null}
            {delta}
          </em>
        ) : null}
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

export function CyberProfileHero({
  profile,
  days,
  completed,
}: {
  profile: StudentProfileSnapshot;
  days: RoadmapDay[];
  completed: ReadonlySet<string>;
}) {
  const summary = computeCareerProgress(days, completed, profile.careerNodes);
  const { metrics } = profile;
  const hasRegression =
    Boolean(profile.alertBanner)
    || metrics.technicalTrend === "down"
    || metrics.executiveCommsTrend === "down"
    || metrics.englishTrend === "down"
    || metrics.labsFirstTryTrend === "down"
    || profile.spiralTopics.some((topic) => topic.status === "regrediu");

  return (
    <section className="evo-carbon-profile" aria-label="Perfil e evolução real">
      <article className={`evo-carbon-card evo-carbon-career${hasRegression ? " has-regression" : ""}`}>
        <div className="evo-carbon-card-head">
          <span className="evo-carbon-pill">
            <ShieldCheck size={13} />
            Cloud Security em Formação · Fase {summary.currentPhaseIndex}/5
          </span>
          <small className="evo-carbon-days-count">
            {summary.completedDays}/{summary.totalDays} dias · notas reais (sobem e descem)
          </small>
        </div>

        {profile.alertBanner ? (
          <div className="evo-regression-alert" role="alert">
            <AlertTriangle size={15} />
            <span>{profile.alertBanner}</span>
          </div>
        ) : null}

        <div className="evo-career-track" aria-label="Linha de evolução de carreira até Security Architect">
          <div className="evo-career-track-rail">
            <span className="evo-career-track-fill" style={{ width: `${summary.barPercent}%` }} />
          </div>
          <div className="evo-career-nodes">
            {summary.nodeProgress.map((node) => (
              <div
                key={node.id}
                className={`evo-career-node${node.reached ? " is-reached" : ""}${node.current ? " is-current" : ""}`}
              >
                <span className="evo-career-dot" />
                <strong>{node.label}</strong>
                <small>{node.sub}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="evo-carbon-metrics">
          <MetricTile
            label="Técnico"
            value={`${metrics.technicalNoNotesPct}%`}
            detail={metrics.technicalDetail}
            trend={metrics.technicalTrend}
            delta={metrics.technicalDelta}
          />
          <MetricTile
            label="Comunicação"
            value={`${metrics.executiveCommsScore}/10`}
            detail={metrics.executiveCommsDetail}
            trend={metrics.executiveCommsTrend}
            delta={metrics.executiveCommsDelta}
          />
          <MetricTile
            label="Inglês"
            value={metrics.englishLevel}
            detail={metrics.englishDetail}
            trend={metrics.englishTrend}
            delta={metrics.englishDelta}
          />
          <MetricTile
            label="Labs de 1ª"
            value={metrics.labsFirstTryLabel}
            detail={metrics.labsFirstTryDetail}
            trend={metrics.labsFirstTryTrend}
            delta={metrics.labsFirstTryDelta}
          />
        </div>
      </article>

      <article className="evo-carbon-card evo-carbon-radar">
        <div className="evo-carbon-card-head">
          <div>
            <h2>Radar de Revisão Espiral</h2>
            <small>Assuntos que precisam de prática (regridem se errar)</small>
          </div>
          <Radar size={18} />
        </div>

        <div className="evo-spiral-pills">
          {profile.spiralTopics.map((topic) => (
            <span key={topic.id} className={`evo-spiral-pill is-${topic.status}`} title={`${topic.label} · ${statusLabelMap[topic.status]}`}>
              {topic.status === "regrediu" ? (
                <TrendingDown size={12} />
              ) : topic.status === "consolidando" || topic.status === "dominado" ? (
                <CheckCircle2 size={12} />
              ) : (
                <span className="evo-spiral-dot" />
              )}
              {topic.label}
            </span>
          ))}
        </div>

        <div className="evo-heatmap-wrap">
          <div className="evo-heatmap-grid" role="img" aria-label={`Mapa de consistência com ${summary.completedDays} dias concluídos`}>
            {summary.heatmap.map((cell) => (
              <span
                key={cell.dayNumber}
                className={`evo-heatmap-cell is-${cell.state}`}
                title={`Dia ${String(cell.dayNumber).padStart(2, "0")} (${cell.date}) · ${cell.state === "done" ? "Concluído" : cell.state === "partial" ? "Em andamento" : "Pendente"}`}
              />
            ))}
          </div>
          <div className="evo-heatmap-foot">
            <span>Consistência de Estudos (janela de 48 dias)</span>
            <strong>
              <Flame size={13} />
              {summary.streakDays} {summary.streakDays === 1 ? "dia ativo" : "dias ativos"}
            </strong>
          </div>
        </div>
      </article>
    </section>
  );
}
