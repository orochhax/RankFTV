"use client";

import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Check, Copy, Download, ExternalLink, Flame } from "lucide-react";
import type { RoadmapBootcampChallenge, RoadmapFreelanceMilestone } from "@/lib/evolution/types";

const PLATFORM_META: Record<"99freelas" | "workana" | "upwork", { label: string; url: string }> = {
  "99freelas": { label: "99Freelas", url: "https://www.99freelas.com.br/profile/edit" },
  workana: { label: "Workana", url: "https://www.workana.com/freelancers" },
  upwork: { label: "Upwork", url: "https://www.upwork.com/" },
};

export function FreelanceDayBlock({
  milestone,
  completed,
  copiedId,
  onToggle,
  onCopy,
  servicesHref = "/admin/evolucao/datascience/servicos",
}: {
  milestone: RoadmapFreelanceMilestone;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  servicesHref?: string;
}) {
  return (
    <div className="evo-day-block is-freelance">
      <div className="evo-day-block-head">
        <BriefcaseBusiness size={15} />
        <span>FREELANCE &amp; MARCA PESSOAL · ATUALIZAR PERFIS HOJE</span>
      </div>
      <div className="evo-freelance-card">
        <div className="evo-career-action-top">
          <div>
            <span className="evo-card-kicker is-freelance">{milestone.stageLabel}</span>
            <h4>Faixa sugerida: {milestone.rateBr}{milestone.rateGlobal ? ` · Global: ${milestone.rateGlobal}` : ""}</h4>
          </div>
          <Link href={servicesHref} className="evo-action-link is-freelance">
            Abrir Central de Freelance <ArrowRight size={12} />
          </Link>
        </div>

        <div className="evo-role-chips is-freelance">
          {milestone.newServices.map((service) => <span key={service}>{service}</span>)}
        </div>

        <div className="evo-copy-box">
          <div><small>NOVO TÍTULO / TAGLINE (99FREELAS &amp; WORKANA — SEM JARGÃO)</small><strong>{milestone.taglineBr}</strong></div>
          <button type="button" onClick={() => onCopy(`fl-tag-${milestone.id}`, milestone.taglineBr)}>
            <Copy size={13} /> {copiedId === `fl-tag-${milestone.id}` ? "Copiado!" : "Copiar título"}
          </button>
        </div>

        <details className="evo-inline-details">
          <summary>Ver texto de bio atualizado (linguagem de cliente) + competências</summary>
          <div className="evo-copy-box is-multiline">
            <p>{milestone.bioBr}</p>
            <div className="evo-btn-group">
              <button type="button" onClick={() => onCopy(`fl-bio-${milestone.id}`, milestone.bioBr)}>
                <Copy size={13} /> {copiedId === `fl-bio-${milestone.id}` ? "Copiado!" : "Copiar bio"}
              </button>
              <button type="button" onClick={() => onCopy(`fl-sk-${milestone.id}`, milestone.skillsToAdd.join(", "))}>
                <Copy size={13} /> {copiedId === `fl-sk-${milestone.id}` ? "Copiado!" : "Copiar habilidades"}
              </button>
            </div>
          </div>
        </details>

        {milestone.upworkTitle && milestone.upworkOverview ? (
          <details className="evo-inline-details is-english-cv">
            <summary>🌍 Texto pronto para Upwork (Inglês · Mercado Global USD)</summary>
            <div className="evo-english-cv-body">
              <div className="evo-cv-bullets-head">
                <small>TITLE &amp; OVERVIEW (UPWORK)</small>
                <button type="button" className="evo-mini-copy" onClick={() => onCopy(`fl-up-${milestone.id}`, `${milestone.upworkTitle}\n\n${milestone.upworkOverview}`)}>
                  <Copy size={12} /> {copiedId === `fl-up-${milestone.id}` ? "Copiado!" : "Copiar texto EN"}
                </button>
              </div>
              <p><strong>Title:</strong> {milestone.upworkTitle}</p>
              <p>{milestone.upworkOverview}</p>
            </div>
          </details>
        ) : null}

        {milestone.certificatesNote ? (
          <p className="evo-career-action-desc"><strong>Dica do marco:</strong> {milestone.certificatesNote}</p>
        ) : null}

        <div className="evo-cv-checklist">
          <small>CHECKLIST DE ATUALIZAÇÃO NAS PLATAFORMAS</small>
          {milestone.platforms.map((platformId) => {
            const meta = PLATFORM_META[platformId];
            const taskId = `career-freelance-${milestone.id}-${platformId}`;
            const isDone = completed.has(taskId);
            return (
              <div key={taskId} className="evo-skill-action-row">
                <label className={isDone ? "is-done" : ""}>
                  <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
                  <span className="evo-check"><Check size={13} /></span>
                  <span>Atualizar perfil, serviços e valor/hora no <strong>{meta.label}</strong></span>
                </label>
                <a href={meta.url} target="_blank" rel="noreferrer" className="evo-action-link">
                  Abrir {meta.label} <ExternalLink size={11} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function BootcampChallengeBlock({
  challenge,
  completed,
  onToggle,
}: {
  challenge: RoadmapBootcampChallenge;
  completed: Set<string>;
  onToggle: (id: string, checked: boolean) => void;
}) {
  const taskId = `career-bootcamp-${challenge.id}`;
  const isDone = completed.has(taskId);
  return (
    <div className="evo-day-block is-bootcamp">
      <div className="evo-day-block-head">
        <Flame size={15} />
        <span>DESAFIO PRÁTICO DE BOOTCAMP · MODO COMPETIÇÃO</span>
      </div>
      <div className={`evo-bootcamp-card${isDone ? " is-done-card" : ""}`}>
        <div className="evo-career-action-top">
          <div>
            <span className="evo-card-kicker is-bootcamp">{challenge.sprint} · {challenge.timebox}</span>
            <h4>{challenge.title}</h4>
          </div>
          <label className={`evo-action-check${isDone ? " is-done" : ""}`}>
            <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
            <span className="evo-check"><Check size={13} /></span>
            <span><strong>{isDone ? "Desafio aprovado!" : "Marcar como concluído"}</strong></span>
          </label>
        </div>
        <p className="evo-career-action-desc"><strong>Cenário de cliente real:</strong> {challenge.clientBrief}</p>
        {challenge.aiWorkflowNote ? (
          <p className="evo-bootcamp-ai-note"><strong>Uso de IA + Auditoria:</strong> {challenge.aiWorkflowNote}</p>
        ) : null}
        {challenge.downloads?.length ? (
          <div className="evo-bootcamp-downloads">
            <small>ARQUIVOS DO CLIENTE PARA BAIXAR (DADOS 100% FICTÍCIOS)</small>
            <div className="evo-bootcamp-download-list">
              {challenge.downloads.map((file) => (
                <a key={file.href} href={file.href} download className="evo-bootcamp-download-btn">
                  <div>
                    <strong><Download size={13} /> {file.label}</strong>
                    <small>{file.description}</small>
                  </div>
                  <span>Baixar</span>
                </a>
              ))}
            </div>
          </div>
        ) : null}
        <div className="evo-cv-bullets-box">
          <small>CRITÉRIOS RÍGIDOS DE APROVAÇÃO</small>
          <ul>{challenge.criteria.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
