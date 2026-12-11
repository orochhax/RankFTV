import { BriefcaseBusiness, ShieldCheck } from "lucide-react";
import { EvolutionThemeToggle } from "@/components/evolution/EvolutionThemeToggle";
import { ServiceUnlocksBoard } from "@/components/evolution/ServiceUnlocksBoard";
import { TrackSwitcher } from "@/components/evolution/TrackSwitcher";
import {
  cyberFreelancePlatformSetups,
  cyberFreelanceProposalTemplates,
  cyberServiceUnlockStages,
} from "@/lib/evolution/cyber-freelance";
import { getEvolutionData } from "@/lib/evolution/queries";
import { parseEvolutionTrack, type EvolutionTrackId } from "@/lib/evolution/tracks";
import type { RoadmapSnapshot } from "@/lib/evolution/types";
import { setRoadmapTask } from "../../actions";

export const dynamic = "force-dynamic";

function getServicesConfig(track: EvolutionTrackId, roadmap: RoadmapSnapshot) {
  if (track === "cyber") {
    return {
      eyebrow: "ECOSSISTEMA · CONSULTORIA CLOUD SECURITY & FREELANCE",
      title: "Freelance & Serviços — Cibersegurança & AWS",
      description: `Perfis prontos em linguagem de cliente (99Freelas, Workana e Upwork), 3 modelos de proposta e desbloqueios comerciais sincronizados com os ${roadmap.totalBusinessDays} dias úteis da trilha Cyber (${roadmap.period.start} a ${roadmap.period.end}).`,
      platformSetups: cyberFreelancePlatformSetups,
      proposalTemplates: cyberFreelanceProposalTemplates,
      stages: cyberServiceUnlockStages,
      confirmationPrefix: "cyber-",
      summaryText: "Cada bloco de serviços de Cibersegurança & Cloud só é liberado depois das aulas do marco correspondente e das três evidências confirmadas.",
      ladderEyebrow: "EVOLUÇÃO SINCRONIZADA COM A TRILHA CYBER",
      ladderTitle: "Escada de Serviços, Bios e Reajuste de Preço (4 Marcos)",
    };
  }
  return {
    eyebrow: "ECOSSISTEMA · MARCA PESSOAL & FREELANCE",
    title: "Central de Freelance & Serviços",
    description: `Perfis prontos em linguagem de cliente (99Freelas, Workana e Upwork), modelos de proposta e desbloqueios comerciais sincronizados com os ${roadmap.totalBusinessDays} dias úteis da Curva C (${roadmap.period.start} a ${roadmap.period.end}).`,
    platformSetups: undefined,
    proposalTemplates: undefined,
    stages: undefined,
    confirmationPrefix: "",
    summaryText: undefined,
    ladderEyebrow: undefined,
    ladderTitle: undefined,
  };
}

export default async function DataScienceServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string | string[] }>;
}) {
  const track = parseEvolutionTrack((await searchParams).track);
  const isCyber = track === "cyber";
  const data = await getEvolutionData();
  const roadmap = isCyber ? data.cyberRoadmap : data.roadmap;
  const config = getServicesConfig(track, roadmap);

  return <main className={`evo-page${isCyber ? " is-cyber-track" : ""}`}>
    <div className="evo-top-bar">
      <TrackSwitcher activeTrack={track} basePath="/admin/evolucao/datascience/servicos" />
      <EvolutionThemeToggle />
    </div>
    <header className="evo-page-header">
      <div>
        <p className="evo-eyebrow">{config.eyebrow}</p>
        <h1>{config.title}</h1>
        <p>{config.description}</p>
      </div>
      {isCyber ? <ShieldCheck size={28} /> : <BriefcaseBusiness size={28} />}
    </header>
    <ServiceUnlocksBoard
      key={track}
      roadmap={roadmap}
      initialCompleted={[...data.roadmapProgress]}
      onToggle={setRoadmapTask}
      track={track}
      platformSetups={config.platformSetups}
      proposalTemplates={config.proposalTemplates}
      stages={config.stages}
      confirmationPrefix={config.confirmationPrefix}
      summaryText={config.summaryText}
      ladderEyebrow={config.ladderEyebrow}
      ladderTitle={config.ladderTitle}
    />
  </main>;
}
