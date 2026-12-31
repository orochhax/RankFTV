"use client";

import { useState } from "react";
import { AlertTriangle, Check, Copy, ExternalLink, FileText, Globe2, Sparkles } from "lucide-react";
import { cyberFreelancePlatformSetups, cyberFreelanceProposalTemplates } from "@/lib/evolution/cyber-freelance";
import type { FreelancePlatformId, FreelancePlatformSetup, ProposalTemplate, RoadmapFreelanceMilestone } from "@/lib/evolution/types";

function FreelanceLadderSection({
  milestones,
  copiedId,
  onCopy,
  eyebrow,
  title,
}: {
  milestones: RoadmapFreelanceMilestone[];
  copiedId: string | null;
  onCopy: (id: string, value: string) => void;
  eyebrow: string;
  title: string;
}) {
  if (!milestones.length) return null;
  return (
    <section className="evo-panel">
      <div className="evo-panel-heading">
        <div>
          <p className="evo-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        <Globe2 size={20} />
      </div>
      <div className="evo-freelance-ladder">
        {milestones.map((m) => (
          <details key={m.id} className="evo-inline-details" open={m.afterDay === 1}>
            <summary>
              <strong>Dia {String(m.afterDay).padStart(3, "0")}</strong> · {m.stageLabel} — <em>{m.rateBr}{m.rateGlobal ? ` | ${m.rateGlobal}` : ""}</em>
            </summary>
            <div className="evo-ladder-body">
              <div className="evo-role-chips is-freelance">
                {m.newServices.map((s) => <span key={s}><Sparkles size={11} /> {s}</span>)}
              </div>
              <div className="evo-copy-box">
                <div><small>TÍTULO ATUALIZADO (PT-BR)</small><strong>{m.taglineBr}</strong></div>
                <button type="button" onClick={() => onCopy(`lad-tag-${m.id}`, m.taglineBr)}>
                  <Copy size={12} /> {copiedId === `lad-tag-${m.id}` ? "Copiado!" : "Copiar"}
                </button>
              </div>
              <div className="evo-copy-box is-multiline">
                <div className="evo-field-head">
                  <small>BIO ATUALIZADA (LINGUAGEM DE CLIENTE)</small>
                  <button type="button" onClick={() => onCopy(`lad-bio-${m.id}`, m.bioBr)}>
                    <Copy size={12} /> {copiedId === `lad-bio-${m.id}` ? "Copiado!" : "Copiar bio"}
                  </button>
                </div>
                <p>{m.bioBr}</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function FreelanceProfilesPanel({
  milestones,
  completed,
  onToggle,
  platformSetups = cyberFreelancePlatformSetups,
  proposalTemplates = cyberFreelanceProposalTemplates,
  ladderEyebrow = "EVOLUÇÃO SINCRONIZADA COM A TRILHA CYBER 2027",
  ladderTitle = "Escada de Serviços, Bios e Reajuste de Preço (5 Marcos)",
}: {
  milestones: RoadmapFreelanceMilestone[];
  completed: Set<string>;
  onToggle: (taskId: string, checked: boolean) => void;
  platformSetups?: FreelancePlatformSetup[];
  proposalTemplates?: ProposalTemplate[];
  ladderEyebrow?: string;
  ladderTitle?: string;
}) {
  const [activePlatform, setActivePlatform] = useState<FreelancePlatformId>("99freelas");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const setup = platformSetups.find((p) => p.id === activePlatform) ?? platformSetups[0];

  const copy = (id: string, value: string) => {
    void navigator.clipboard?.writeText(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <div className="evo-freelance-hub">
      <section className="evo-panel evo-freelance-platforms">
        <div className="evo-panel-heading">
          <div>
            <p className="evo-eyebrow">MARCA PESSOAL · CARLOS ROCHA · DIA 01</p>
            <h2>Perfis prontos para copiar e colar</h2>
          </div>
          <a href={setup.profileUrl} target="_blank" rel="noreferrer" className="evo-action-link is-freelance">
            Abrir {setup.name} <ExternalLink size={12} />
          </a>
        </div>

        <div className="evo-platform-tabs" role="tablist">
          {platformSetups.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === activePlatform}
              className={`evo-platform-tab${item.id === activePlatform ? " is-active" : ""}`}
              onClick={() => setActivePlatform(item.id)}
            >
              <strong>{item.name}</strong>
              <span>{item.statusLabel}</span>
            </button>
          ))}
        </div>

        <div className="evo-platform-meta">
          <div><small>VALOR / HORA SUGERIDO</small><strong>{setup.suggestedRate}</strong></div>
          <div><small>TICKET POR PROJETO</small><strong>{setup.projectTicket}</strong></div>
          <div><small>FOCO ATUAL</small><strong>{setup.unlockNote}</strong></div>
        </div>

        {setup.warning ? (
          <div className="evo-freelance-warning">
            <AlertTriangle size={16} />
            <p>{setup.warning}</p>
          </div>
        ) : null}

        <div className="evo-cv-checklist evo-freelance-checklist">
          <small>PASSO A PASSO DE CONFIGURAÇÃO ({setup.name.toUpperCase()})</small>
          {setup.checklist.map((step) => {
            const isDone = completed.has(step.id);
            return (
              <label key={step.id} className={isDone ? "is-done" : ""}>
                <input type="checkbox" checked={isDone} onChange={(e) => onToggle(step.id, e.target.checked)} />
                <span className="evo-check"><Check size={13} /></span>
                <span>{step.label}</span>
              </label>
            );
          })}
        </div>

        <div className="evo-platform-fields">
          {setup.fields.map((field) => (
            <div key={field.id} className={`evo-copy-box${field.multiline ? " is-multiline" : ""}`}>
              <div className="evo-field-head">
                <div>
                  <small>{field.label.toUpperCase()}</small>
                  {field.hint ? <em className="evo-field-hint">{field.hint}</em> : null}
                </div>
                <button type="button" onClick={() => copy(field.id, field.value)}>
                  <Copy size={13} /> {copiedId === field.id ? "Copiado!" : "Copiar"}
                </button>
              </div>
              {field.multiline ? <p>{field.value}</p> : <strong>{field.value}</strong>}
            </div>
          ))}

          <div className="evo-copy-box is-multiline">
            <div className="evo-field-head">
              <small>HABILIDADES / TAGS PARA ADICIONAR ({setup.skills.length})</small>
              <button type="button" onClick={() => copy(`skills-${setup.id}`, setup.skills.join(", "))}>
                <Copy size={13} /> {copiedId === `skills-${setup.id}` ? "Copiado!" : "Copiar lista"}
              </button>
            </div>
            <div className="evo-role-chips is-freelance">
              {setup.skills.map((skill) => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="evo-panel">
        <div className="evo-panel-heading">
          <div>
            <p className="evo-eyebrow">CONVERSÃO SEM JARGÃO TÉCNICO</p>
            <h2>3 Modelos de Proposta Rápida</h2>
          </div>
          <FileText size={20} />
        </div>
        <div className="evo-proposals-grid">
          {proposalTemplates.map((tpl) => (
            <article key={tpl.id} className="evo-proposal-card">
              <div className="evo-career-action-top">
                <div>
                  <h3>{tpl.title}</h3>
                  <small>{tpl.whenToUse}</small>
                </div>
                <button type="button" className="evo-mini-copy" onClick={() => copy(tpl.id, tpl.body)}>
                  <Copy size={12} /> {copiedId === tpl.id ? "Copiado!" : "Copiar modelo"}
                </button>
              </div>
              <p>{tpl.body}</p>
            </article>
          ))}
        </div>
      </section>

      <FreelanceLadderSection milestones={milestones} copiedId={copiedId} onCopy={copy} eyebrow={ladderEyebrow} title={ladderTitle} />
    </div>
  );
}
