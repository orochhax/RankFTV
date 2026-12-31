"use client";

import { CheckCircle2, Flame, Radar, ShieldCheck } from "lucide-react";
import { computeCareerProgress } from "@/lib/evolution/career-progress";
import type { RoadmapDay, StudentProfileSnapshot } from "@/lib/evolution/types";

const statusLabelMap = {
  revisar: "Revisar",
  consolidando: "Consolidando",
  dominado: "Dominado",
  proximo: "Em breve",
};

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

  return (
    <section className="evo-carbon-profile" aria-label="Perfil e evolução real">
      <article className="evo-carbon-card evo-carbon-career">
        <div className="evo-carbon-card-head">
          <span className="evo-carbon-pill">
            <ShieldCheck size={13} />
            Cloud Security em Formação · Fase {summary.currentPhaseIndex}/5
          </span>
          <small className="evo-carbon-days-count">
            {summary.completedDays}/{summary.totalDays} dias concluídos
          </small>
        </div>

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
          <div>
            <span>Técnico</span>
            <strong>{metrics.technicalNoNotesPct}%</strong>
            <small>{metrics.technicalDetail}</small>
          </div>
          <div>
            <span>Comunicação</span>
            <strong>{metrics.executiveCommsScore}/10</strong>
            <small>{metrics.executiveCommsDetail}</small>
          </div>
          <div>
            <span>Inglês</span>
            <strong>{metrics.englishLevel}</strong>
            <small>{metrics.englishDetail}</small>
          </div>
          <div>
            <span>Labs de 1ª</span>
            <strong>{metrics.labsFirstTryLabel}</strong>
            <small>{metrics.labsFirstTryDetail}</small>
          </div>
        </div>
      </article>

      <article className="evo-carbon-card evo-carbon-radar">
        <div className="evo-carbon-card-head">
          <div>
            <h2>Radar de Revisão Espiral</h2>
            <small>Tópicos que voltam na prática para zero esquecimento</small>
          </div>
          <Radar size={18} />
        </div>

        <div className="evo-spiral-pills">
          {profile.spiralTopics.map((topic) => (
            <span key={topic.id} className={`evo-spiral-pill is-${topic.status}`} title={`${topic.label} · ${statusLabelMap[topic.status]}`}>
              {topic.status === "consolidando" || topic.status === "dominado" ? <CheckCircle2 size={12} /> : <span className="evo-spiral-dot" />}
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
