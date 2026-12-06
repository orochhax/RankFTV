"use client";

import Link from "next/link";
import { BrainCircuit, ShieldCheck } from "lucide-react";
import { trackHref, type EvolutionTrackId } from "@/lib/evolution/tracks";

const TRACK_OPTIONS: Array<{
  id: EvolutionTrackId;
  label: string;
  meta: string;
  icon: typeof BrainCircuit;
}> = [
  {
    id: "ai",
    label: "Engenharia de IA & FDE",
    meta: "6 Sprints · 6 Projetos · 177 dias",
    icon: BrainCircuit,
  },
  {
    id: "cyber",
    label: "Cibersegurança & Cloud AWS",
    meta: "2 Provas AWS · 4 Projetos · 92 dias",
    icon: ShieldCheck,
  },
];

export function TrackSwitcher({
  activeTrack,
  basePath,
}: {
  activeTrack: EvolutionTrackId;
  basePath: string;
}) {
  return (
    <nav className="evo-track-switcher" aria-label="Selecionar trilha de estudos">
      {TRACK_OPTIONS.map((option) => {
        const Icon = option.icon;
        const isActive = option.id === activeTrack;
        return (
          <Link
            key={option.id}
            href={trackHref(basePath, option.id)}
            className={`evo-track-option is-${option.id}${isActive ? " is-active" : ""}`}
            aria-current={isActive ? "page" : undefined}
          >
            <span className="evo-track-icon">
              <Icon size={18} />
            </span>
            <div>
              <strong>{option.label}</strong>
              <small>{option.meta}</small>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
