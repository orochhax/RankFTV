import { BriefcaseBusiness } from "lucide-react";
import { ServiceUnlocksBoard } from "@/components/evolution/ServiceUnlocksBoard";
import { getEvolutionData } from "@/lib/evolution/queries";
import { setRoadmapTask } from "../../actions";

export const dynamic = "force-dynamic";

export default async function DataScienceServicesPage() {
  const data = await getEvolutionData();
  return <main className="evo-page">
    <header className="evo-page-header">
      <div><p className="evo-eyebrow">ECOSSISTEMA · MARCA PESSOAL &amp; FREELANCE</p><h1>Central de Freelance &amp; Serviços</h1><p>Perfis prontos em linguagem de cliente (99Freelas, Workana e Upwork), modelos de proposta e desbloqueios comerciais sincronizados com os {data.roadmap.totalBusinessDays} dias úteis da Curva C ({data.roadmap.period.start} a {data.roadmap.period.end}).</p></div>
      <BriefcaseBusiness size={28} />
    </header>
    <ServiceUnlocksBoard roadmap={data.roadmap} initialCompleted={[...data.roadmapProgress]} onToggle={setRoadmapTask} />
  </main>;
}
