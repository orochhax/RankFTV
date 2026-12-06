"use client";

import { BadgePlus, Check, Copy, ExternalLink, FileText, PenSquare, Target } from "lucide-react";
import type { RoadmapCareerPost, RoadmapJobMilestone } from "@/lib/evolution/types";

const LINKEDIN_PROFILE_URL = "https://www.linkedin.com/in/carlos-rocha-b7b09524b/";
const LINKEDIN_SKILLS_URL = "https://www.linkedin.com/in/carlos-rocha-b7b09524b/details/skills/";
const LINKEDIN_POST_URL = "https://www.linkedin.com/feed/?shareActive=true";

type CareerMilestone = { id: string; afterDay: number; title: string; rationale: string; linkedinTitle: string; linkedinAbout?: string };
type SkillMilestone = { id: string; afterDay: number; skill: string; evidence: string };

export function linkedInJobsUrl(keywords: string, location: string) {
  return `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(keywords)}&location=${encodeURIComponent(location)}&f_TPR=r2592000`;
}

function buildAiReviewPrompt(dayNumber: number, stage: RoadmapJobMilestone) {
  return `Estou no Dia ${String(dayNumber).padStart(2, "0")} (${stage.stageLabel}) e vou aplicar em 5 vagas desta busca hoje:\n${stage.booleanSearchBr}\n\nVeja se faz sentido eu aplicar nessas 5 vagas agora ou se devo trocar alguma:\n1. \n2. \n3. \n4. \n5. `;
}

export function LinkedInDayBlock({
  bioUpdates,
  skills,
  posts,
  completed,
  copiedId,
  onToggle,
  onCopy,
}: {
  bioUpdates: CareerMilestone[];
  skills: SkillMilestone[];
  posts: RoadmapCareerPost[];
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
}) {
  if (!bioUpdates.length && !skills.length && !posts.length) return null;
  return (
    <div className="evo-day-block is-linkedin">
      <div className="evo-day-block-head">
        <BadgePlus size={15} />
        <span>ATUALIZAÇÃO NO LINKEDIN HOJE</span>
      </div>

      {bioUpdates.map((milestone) => {
        const taskId = `career-bio-${milestone.id}`;
        const isDone = completed.has(taskId);
        const aboutText = milestone.linkedinAbout ?? "";
        return (
          <div key={milestone.id} className={`evo-career-action-card is-bio${isDone ? " is-done-card" : ""}`}>
            <div className="evo-career-action-top">
              <label className={`evo-action-check${isDone ? " is-done" : ""}`}>
                <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
                <span className="evo-check"><Check size={13} /></span>
                <span><strong>Trocar Título (Bio) e Sobre · {milestone.title}</strong></span>
              </label>
              <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer" className="evo-action-link">
                Abrir perfil <ExternalLink size={12} />
              </a>
            </div>
            <p className="evo-career-action-desc">{milestone.rationale}</p>
            <div className="evo-copy-box">
              <div><small>NOVO TÍTULO (BIO)</small><strong>{milestone.linkedinTitle}</strong></div>
              <button type="button" onClick={() => onCopy(`${taskId}-title`, milestone.linkedinTitle)}>
                <Copy size={13} /> {copiedId === `${taskId}-title` ? "Copiado!" : "Copiar Bio"}
              </button>
            </div>
            {aboutText ? (
              <details className="evo-inline-details">
                <summary>Ver texto completo do novo &quot;Sobre&quot;</summary>
                <div className="evo-copy-box is-multiline">
                  <p>{aboutText}</p>
                  <button type="button" onClick={() => onCopy(`${taskId}-about`, aboutText)}>
                    <Copy size={13} /> {copiedId === `${taskId}-about` ? "Copiado!" : "Copiar Sobre"}
                  </button>
                </div>
              </details>
            ) : null}
          </div>
        );
      })}

      {skills.length > 0 ? (
        <div className="evo-career-action-card is-skill">
          <div className="evo-career-action-top">
            <span className="evo-card-kicker">ADICIONAR COMPETÊNCIAS NO PERFIL</span>
            <a href={LINKEDIN_SKILLS_URL} target="_blank" rel="noreferrer" className="evo-action-link">
              Ir para Competências <ExternalLink size={12} />
            </a>
          </div>
          <div className="evo-skill-action-list">
            {skills.map((skill) => {
              const taskId = `career-skill-${skill.id}`;
              const isDone = completed.has(taskId);
              return (
                <div key={skill.id} className="evo-skill-action-row">
                  <label className={isDone ? "is-done" : ""}>
                    <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
                    <span className="evo-check"><Check size={13} /></span>
                    <span><strong>{skill.skill}</strong> — <em>{skill.evidence}</em></span>
                  </label>
                  <button type="button" className="evo-mini-copy" onClick={() => onCopy(taskId, skill.skill)}>
                    <Copy size={12} /> {copiedId === taskId ? "Copiado" : "Copiar"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {posts.map((post) => {
        const taskId = `career-post-${post.id}`;
        const isDone = completed.has(taskId);
        return (
          <div key={post.id} className={`evo-career-action-card is-post${isDone ? " is-done-card" : ""}`}>
            <div className="evo-career-action-top">
              <label className={`evo-action-check${isDone ? " is-done" : ""}`}>
                <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
                <span className="evo-check"><Check size={13} /></span>
                <span><strong><PenSquare size={13} /> Postagem sugerida: {post.title}</strong></span>
              </label>
              <div className="evo-btn-group">
                <button type="button" className="evo-mini-copy" onClick={() => onCopy(taskId, post.copyText)}>
                  <Copy size={12} /> {copiedId === taskId ? "Copiado!" : "Copiar rascunho"}
                </button>
                <a href={LINKEDIN_POST_URL} target="_blank" rel="noreferrer" className="evo-action-link">
                  Criar post <ExternalLink size={12} />
                </a>
              </div>
            </div>
            <p className="evo-post-hook"><strong>Gancho:</strong> &ldquo;{post.hook}&rdquo;</p>
            <p className="evo-post-visual"><strong>O que mostrar na tela:</strong> {post.visualTip}</p>
            <ul className="evo-post-outline">
              {post.outline.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function JobMilestoneDayBlock({
  dayNumber,
  job,
  completed,
  copiedId,
  onToggle,
  onCopy,
}: {
  dayNumber: number;
  job: RoadmapJobMilestone;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
}) {
  const englishCv = job.englishCv;
  const englishPayload = englishCv
    ? `${englishCv.headline}\n\nSUMMARY\n${englishCv.summary}\n\nHIGHLIGHTS\n${englishCv.bullets.map((b) => `• ${b}`).join("\n")}`
    : "";
  const aiPrompt = buildAiReviewPrompt(dayNumber, job);

  return (
    <div className="evo-day-block is-jobs">
      <div className="evo-day-block-head">
        <Target size={15} />
        <span>VAGAS DESTRAVADAS &amp; PASSO A PASSO DO CURRÍCULO · {job.stageLabel.toUpperCase()}</span>
      </div>
      <div className="evo-jobs-card">
        <div className="evo-jobs-header">
          <span className="evo-card-kicker">{job.mode}</span>
          <h4>Cargos que você já pode procurar hoje</h4>
          <div className="evo-role-chips">{job.roles.map((role) => <span key={role}>{role}</span>)}</div>
        </div>
        <div className="evo-jobs-search-bar">
          <a href={linkedInJobsUrl(job.booleanSearchBr, "Brasil")} target="_blank" rel="noreferrer" className="evo-job-btn is-primary">
            Buscar no LinkedIn (Brasil) <ExternalLink size={13} />
          </a>
          <a href={linkedInJobsUrl(job.booleanSearchGlobal, "European Union")} target="_blank" rel="noreferrer" className="evo-job-btn is-secondary">
            Buscar na Europa / Global <ExternalLink size={13} />
          </a>
          <button type="button" className="evo-mini-copy" onClick={() => onCopy(`bool-br-${job.id}`, job.booleanSearchBr)}>
            <Copy size={12} /> {copiedId === `bool-br-${job.id}` ? "Copiada!" : "Copiar busca BR"}
          </button>
          <button type="button" className="evo-mini-copy" onClick={() => onCopy(`bool-gl-${job.id}`, job.booleanSearchGlobal)}>
            <Copy size={12} /> {copiedId === `bool-gl-${job.id}` ? "Copiada!" : "Copiar busca Global"}
          </button>
          <button type="button" className="evo-mini-copy" onClick={() => onCopy(`ai-rev-${job.id}`, aiPrompt)}>
            <Copy size={12} /> {copiedId === `ai-rev-${job.id}` ? "Prompt copiado!" : "Copiar msg p/ validar 5 vagas na IA"}
          </button>
        </div>
        <div className="evo-copy-box">
          <div><small>PESQUISA BOOLEANA (LINKEDIN BRASIL · META: 5 VAGAS HOJE)</small><strong>{job.booleanSearchBr}</strong></div>
          <button type="button" onClick={() => onCopy(`bool-box-${job.id}`, job.booleanSearchBr)}>
            <Copy size={13} /> {copiedId === `bool-box-${job.id}` ? "Copiada!" : "Copiar"}
          </button>
        </div>
        <div className="evo-cv-guide">
          <div className="evo-cv-section-title">
            <FileText size={14} />
            <strong>Passo a passo para montar/atualizar seu Currículo (CV)</strong>
          </div>
          <div className="evo-copy-box">
            <div><small>TÍTULO NO TOPO DO CURRÍCULO</small><strong>{job.cvHeadline}</strong></div>
            <button type="button" onClick={() => onCopy(`cv-head-${job.id}`, job.cvHeadline)}>
              <Copy size={13} /> {copiedId === `cv-head-${job.id}` ? "Copiado!" : "Copiar título"}
            </button>
          </div>
          <div className="evo-copy-box">
            <div><small>PALAVRAS-CHAVE OBRIGATÓRIAS (FILTRO ATS)</small><strong>{job.atsKeywords.join(" · ")}</strong></div>
            <button type="button" onClick={() => onCopy(`cv-ats-${job.id}`, job.atsKeywords.join(", "))}>
              <Copy size={13} /> {copiedId === `cv-ats-${job.id}` ? "Copiado!" : "Copiar ATS"}
            </button>
          </div>
          <div className="evo-cv-bullets-box">
            <div className="evo-cv-bullets-head">
              <small>FRASES PRONTAS (BULLETS DE IMPACTO PARA COLAR NO CV)</small>
              <button type="button" className="evo-mini-copy" onClick={() => onCopy(`cv-bul-${job.id}`, job.cvBullets.map((b) => `• ${b}`).join("\n"))}>
                <Copy size={12} /> {copiedId === `cv-bul-${job.id}` ? "Copiado!" : "Copiar bullets"}
              </button>
            </div>
            <ul>{job.cvBullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
          <div className="evo-cv-checklist">
            <small>CHECKLIST DE EXECUÇÃO NO CURRÍCULO</small>
            {job.cvSteps.map((step, idx) => {
              const taskId = `career-cv-${job.id}-${idx + 1}`;
              const isDone = completed.has(taskId);
              return (
                <label key={taskId} className={isDone ? "is-done" : ""}>
                  <input type="checkbox" checked={isDone} onChange={(e) => onToggle(taskId, e.target.checked)} />
                  <span className="evo-check"><Check size={13} /></span>
                  <span>{step}</span>
                </label>
              );
            })}
          </div>
          {englishCv ? (
            <details className="evo-inline-details is-english-cv">
              <summary>🌍 Modelo de Currículo em Inglês (EN — Vagas Remoto USD &amp; Europa)</summary>
              <div className="evo-english-cv-body">
                <div className="evo-cv-bullets-head">
                  <small>BLOCO PRONTO EM INGLÊS</small>
                  <button type="button" className="evo-mini-copy" onClick={() => onCopy(`cv-en-${job.id}`, englishPayload)}>
                    <Copy size={12} /> {copiedId === `cv-en-${job.id}` ? "Copiado!" : "Copiar bloco EN"}
                  </button>
                </div>
                <p><strong>Headline:</strong> {englishCv.headline}</p>
                <p><strong>Summary:</strong> {englishCv.summary}</p>
                <ul>{englishCv.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function FridayJobsBlock({
  dayNumber,
  date,
  stage,
  completed,
  copiedId,
  onToggle,
  onCopy,
  taskPrefix = "",
}: {
  dayNumber: number;
  date: string;
  stage: RoadmapJobMilestone;
  completed: Set<string>;
  copiedId: string | null;
  onToggle: (id: string, checked: boolean) => void;
  onCopy: (id: string, value: string) => void;
  taskPrefix?: string;
}) {
  const aiPrompt = buildAiReviewPrompt(dayNumber, stage);
  const items = [
    { id: `${taskPrefix}career-friday-apply-${date}`, text: "Aplicar em 5 vagas reais desta busca (dica: mande as 5 no chat da IA antes para validarmos aderência)" },
    { id: `${taskPrefix}career-friday-notes-${date}`, text: "Anotar requisitos recorrentes ou perguntas técnicas das entrevistas/vagas da semana" },
  ];
  return (
    <div className="evo-day-block is-friday">
      <div className="evo-day-block-head">
        <Target size={15} />
        <span>SEXTA DE VAGAS · ROTINA SEMANAL ({stage.mode.toUpperCase()})</span>
      </div>
      <div className="evo-friday-card">
        <div className="evo-role-chips">{stage.roles.map((role) => <span key={role}>{role}</span>)}</div>
        <div className="evo-jobs-search-bar">
          <a href={linkedInJobsUrl(stage.booleanSearchBr, "Brasil")} target="_blank" rel="noreferrer" className="evo-job-btn is-primary">
            Abrir vagas Brasil <ExternalLink size={13} />
          </a>
          <a href={linkedInJobsUrl(stage.booleanSearchGlobal, "European Union")} target="_blank" rel="noreferrer" className="evo-job-btn is-secondary">
            Abrir vagas Europa / Global <ExternalLink size={13} />
          </a>
          <button type="button" className="evo-mini-copy" onClick={() => onCopy(`fri-br-${date}`, stage.booleanSearchBr)}>
            <Copy size={12} /> {copiedId === `fri-br-${date}` ? "Copiada!" : "Copiar busca BR"}
          </button>
          <button type="button" className="evo-mini-copy" onClick={() => onCopy(`fri-ai-${date}`, aiPrompt)}>
            <Copy size={12} /> {copiedId === `fri-ai-${date}` ? "Prompt copiado!" : "Copiar msg p/ validar 5 vagas na IA"}
          </button>
        </div>
        <div className="evo-copy-box">
          <div><small>PESQUISA BOOLEANA ATIVA NESTE NÍVEL ({stage.stageLabel.toUpperCase()})</small><strong>{stage.booleanSearchBr}</strong></div>
          <button type="button" onClick={() => onCopy(`fri-box-${date}`, stage.booleanSearchBr)}>
            <Copy size={13} /> {copiedId === `fri-box-${date}` ? "Copiada!" : "Copiar"}
          </button>
        </div>
        <div className="evo-cv-checklist">
          {items.map((item) => {
            const isDone = completed.has(item.id);
            return (
              <label key={item.id} className={isDone ? "is-done" : ""}>
                <input type="checkbox" checked={isDone} onChange={(e) => onToggle(item.id, e.target.checked)} />
                <span className="evo-check"><Check size={13} /></span>
                <span>{item.text}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
