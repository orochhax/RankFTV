"use client";

import { ExternalLink, FileText, FlaskConical, PlayCircle } from "lucide-react";
import type { RoadmapStudyGuide } from "@/lib/evolution/types";

function buildMetaLine(guide: RoadmapStudyGuide) {
  const parts: string[] = [];
  if (guide.readingMinutes) parts.push(`~${guide.readingMinutes} min leitura`);
  if (guide.questionCount) parts.push(`${guide.questionCount} questões A–E (corrigir no chat)`);
  if (guide.hasLab) parts.push("inclui Laboratório Prático");
  return parts.join(" · ");
}

export function RoadmapStudyGuideCard({
  guide,
  phaseTitle,
}: {
  guide: RoadmapStudyGuide;
  phaseTitle?: string;
}) {
  const metaLine = buildMetaLine(guide);

  if (guide.mode === "video") {
    return (
      <div className="evo-study-guide-wrap">
        <article className="evo-course-bar is-video-primary">
          <div>
            <span className="evo-course-kicker">VIDEOAULA PRINCIPAL · {phaseTitle ?? "UDEMY"}</span>
            <h3>{guide.udemySummary}</h3>
          </div>
          {guide.udemyFirstLectureUrl ? (
            <a href={guide.udemyFirstLectureUrl} target="_blank" rel="noreferrer">
              <PlayCircle size={13} /> Abrir 1ª aula <ExternalLink size={12} />
            </a>
          ) : null}
        </article>

        <div className="evo-study-guide-secondary">
          <div className="evo-study-guide-secondary-info">
            <FileText size={14} />
            <span>
              <strong>Guia PDF complementar:</strong> {guide.title}
              {metaLine ? ` (${metaLine})` : ""}
            </span>
          </div>
          <a href={guide.pdfHref} target="_blank" rel="noreferrer" download={guide.localFileName}>
            Baixar PDF
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="evo-study-guide-wrap">
      <article className="evo-study-guide-primary">
        <div className="evo-study-guide-main">
          <div className="evo-study-guide-kicker-row">
            <span className="evo-study-guide-pill">
              <FileText size={12} /> GUIA PDF PRINCIPAL
            </span>
            {guide.hasLab ? (
              <span className="evo-study-guide-pill is-lab">
                <FlaskConical size={12} /> LAB PRÁTICO
              </span>
            ) : null}
          </div>
          <h3>{guide.title}</h3>
          {metaLine ? <p>{metaLine}</p> : null}
          <small>Cópia local: Documentos/Estudos-Cyber-PDFs/{guide.localFileName}</small>
        </div>

        <div className="evo-study-guide-actions">
          <a className="evo-study-guide-btn" href={guide.pdfHref} target="_blank" rel="noreferrer">
            <FileText size={14} /> Abrir PDF
          </a>
          <a className="evo-study-guide-dl" href={guide.pdfHref} download={guide.localFileName}>
            Baixar arquivo
          </a>
        </div>
      </article>

      {guide.udemyFirstLectureUrl ? (
        <div className="evo-study-guide-secondary">
          <div className="evo-study-guide-secondary-info">
            <PlayCircle size={14} />
            <span>
              <strong>Apoio opcional na Udemy:</strong> {guide.udemySummary}
            </span>
          </div>
          <a href={guide.udemyFirstLectureUrl} target="_blank" rel="noreferrer">
            Abrir 1ª aula <ExternalLink size={11} />
          </a>
        </div>
      ) : null}
    </div>
  );
}
