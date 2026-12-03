import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Clock3, Layers3, Target } from "lucide-react";
import { CareerProgressPanel } from "@/components/evolution/CareerProgressPanel";
import { RoadmapBoard } from "@/components/evolution/RoadmapBoard";
import { getEvolutionData } from "@/lib/evolution/queries";
import { studyProjects } from "@/lib/evolution/study-projects";
import { isEvolutionLocalPreview } from "@/lib/evolution/local-preview";
import { setRoadmapTask } from "../actions";

export const dynamic = "force-dynamic";

export default async function DataSciencePage() {
  const localPreview = isEvolutionLocalPreview();
  const data = await getEvolutionData();
  const currentDay = data.roadmap.days.find((day) => day.sections.some((section) => section.tasks.some((task) => !data.roadmapProgress.has(task.id))));
  const totalHours = Math.round((data.roadmap.totalPlannedMinutes ?? 0) / 60);
  const projectOrder = new Map<string, number>();
  for (const day of data.roadmap.days) {
    if (day.projectSlug && !projectOrder.has(day.projectSlug)) projectOrder.set(day.projectSlug, day.dayNumber);
  }
  const orderedProjects = [...studyProjects].sort((a, b) => (projectOrder.get(a.slug) ?? 999) - (projectOrder.get(b.slug) ?? 999));
  return <main className="evo-page evo-ds-v2">
    <header className="evo-page-header"><div><p className="evo-eyebrow">FORMAÇÃO PROFISSIONAL · BOOTCAMP FREELANCE + FDE &amp; APPLIED AI</p><h1>Engenharia de IA &amp; Forward Deployed (FDE)</h1><p>Estruturado em 6 Sprints práticos (Curva C): comece pela Fase 1 Bootcamp Freelance (Automação WhatsApp/n8n + IA Privada para PDFs em 3 meses) e evolua em sprints anti-monotonia até Agentes LangGraph/MCP, Segurança LGPD e Cloud AWS.</p></div><BookOpen size={28} /></header>
    <section className="evo-ds-overview">
      <article><CalendarDays /><div><span>Duração calculada</span><strong>{data.roadmap.totalBusinessDays} dias úteis</strong><small>{data.roadmap.period.start} a {data.roadmap.period.end}</small></div></article>
      <article><Clock3 /><div><span>Carga planejada</span><strong>{totalHours} horas</strong><small>progressão de 1h até 3h30/dia (Curva C)</small></div></article>
      <article><Layers3 /><div><span>Estrutura</span><strong>6 Sprints · 2 Fases</strong><small>Bootcamp Freelance (61d) + FDE/AWS</small></div></article>
      <article><Target /><div><span>Próximo passo</span><strong>{currentDay ? `Dia ${String(currentDay.dayNumber).padStart(3, "0")}` : "Concluído"}</strong><small>{currentDay?.phaseTitle ?? "trilha finalizada"}</small></div></article>
    </section>
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">VISÃO DA TRILHA · 6 SPRINTS</p><h2>Bootcamp Freelance → Engenharia FDE</h2></div><p>Rota progressiva de {data.roadmap.totalBusinessDays} dias úteis baseada em 32 vagas reais (Brasil &amp; Europa) + 8 Desafios Práticos de Bootcamp: {data.roadmap.curation?.activeUdemyItems ?? "conteúdo selecionado"} aulas cirúrgicas + 6 grandes sistemas em ordem orientada a entrega.</p></div><div className="evo-phase-grid">{data.roadmap.phases?.map((phase) => <article key={phase.id}><span>{phase.priority}</span><h3>{phase.title}</h3><p>{phase.description}</p><footer><strong>{phase.days} dias</strong><small>{phase.start} a {phase.end}</small></footer></article>)}</div></section>
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">PROJETOS APROVADOS · ORDEM DOS 6 SPRINTS</p><h2>Seis provas de capacidade (Dupla Camada)</h2></div><p>Ordenados exatamente na sequência dos Sprints: os 2 primeiros fecham a Fase 1 Bootcamp Freelance (até 02/03/2027) e os 4 seguintes fecham Engenharia Full-Stack, Agentes, LGPD e Cloud AWS.</p></div><div className="evo-project-grid">{orderedProjects.map((project, idx) => <Link className="evo-project-card" href={`/admin/evolucao/datascience/projetos/${project.slug}`} key={project.slug}><small>Sprint {idx + 1} · {project.date}</small><h3>{project.clientShowcase.commercialTitle}</h3><p>{project.summary}</p><div className="evo-skill-tags">{project.skills.slice(0, 3).map((skill) => <em key={skill}>{skill}</em>)}</div><span>Abrir dupla camada <ArrowRight size={15} /></span></Link>)}</div></section>
    <CareerProgressPanel milestones={data.roadmap.careerMilestones ?? []} skills={data.roadmap.linkedinSkillMilestones ?? []} storageKey={localPreview ? "rankftv-career-milestones-preview" : "rankftv-career-milestones"} />
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">CALENDÁRIO COMPLETO</p><h2>Roadmap por dia útil</h2></div><p>Finais de semana, viagens programadas e feriados sem escala de plantão foram retirados. Feriados na sua escala de plantão (Carlos) permanecem como dias ativos de estudo.</p></div><RoadmapBoard roadmap={data.roadmap} initialCompleted={[...data.roadmapProgress]} today={data.today} onToggle={localPreview ? undefined : setRoadmapTask} localStorageKey={localPreview ? "rankftv-datascience-roadmap-v2-preview" : undefined} /></section>
  </main>;
}
