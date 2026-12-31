import { ShieldCheck } from "lucide-react";
import { EvolutionThemeToggle } from "@/components/evolution/EvolutionThemeToggle";
import { ServiceUnlocksBoard } from "@/components/evolution/ServiceUnlocksBoard";
import {
  cyberFreelancePlatformSetups,
  cyberFreelanceProposalTemplates,
  cyberServiceUnlockStages,
} from "@/lib/evolution/cyber-freelance";
import { getEvolutionData } from "@/lib/evolution/queries";
import { setRoadmapTask } from "../../actions";

export const dynamic = "force-dynamic";

export default async function CyberServicesPage() {
  const data = await getEvolutionData();
  const roadmap = data.cyberRoadmap;

  return <main className="evo-page is-cyber-track">
    <div className="evo-top-bar">
      <div className="evo-top-bar-title">
        <span className="evo-track-tag"><ShieldCheck size={14} /> Consultoria &amp; Freelance · Cibersegurança &amp; AWS</span>
      </div>
      <EvolutionThemeToggle />
    </div>
    <header className="evo-page-header">
      <div>
        <p className="evo-eyebrow">ECOSSISTEMA · CONSULTORIA CLOUD SECURITY &amp; FREELANCE</p>
        <h1>Freelance &amp; Serviços — Cibersegurança &amp; AWS</h1>
        <p>
          Perfis prontos em linguagem de cliente (99Freelas, Workana e Upwork), 3 modelos de proposta e desbloqueios comerciais
          sincronizados com os {roadmap.totalBusinessDays} dias úteis da trilha Cyber ({roadmap.period.start} a {roadmap.period.end}).
        </p>
      </div>
      <ShieldCheck size={28} />
    </header>
    <ServiceUnlocksBoard
      roadmap={roadmap}
      initialCompleted={[...data.roadmapProgress]}
      onToggle={setRoadmapTask}
      platformSetups={cyberFreelancePlatformSetups}
      proposalTemplates={cyberFreelanceProposalTemplates}
      stages={cyberServiceUnlockStages}
      confirmationPrefix="cyber-"
      summaryText="Cada bloco de serviços de Cibersegurança & Cloud só é liberado depois das aulas do marco correspondente e das três evidências confirmadas."
      ladderEyebrow="EVOLUÇÃO SINCRONIZADA COM A TRILHA CYBER 2027"
      ladderTitle="Escada de Serviços, Bios e Reajuste de Preço (5 Marcos)"
    />
  </main>;
}
