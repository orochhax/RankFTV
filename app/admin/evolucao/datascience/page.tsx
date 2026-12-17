import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Clock3, Layers3, ShieldCheck, Target } from "lucide-react";
import { CareerProgressPanel } from "@/components/evolution/CareerProgressPanel";
import { EvolutionThemeToggle } from "@/components/evolution/EvolutionThemeToggle";
import { RoadmapBoard } from "@/components/evolution/RoadmapBoard";
import { TrackSwitcher } from "@/components/evolution/TrackSwitcher";
import { cyberStudyProjects } from "@/lib/evolution/cyber-projects";
import { isEvolutionLocalPreview } from "@/lib/evolution/local-preview";
import { getEvolutionData } from "@/lib/evolution/queries";
import { studyProjects } from "@/lib/evolution/study-projects";
import { parseEvolutionTrack, trackHref, type EvolutionTrackId } from "@/lib/evolution/tracks";
import type { RoadmapSnapshot } from "@/lib/evolution/types";
import { setRoadmapTask } from "../actions";

export const dynamic = "force-dynamic";

function getTrackMeta(track: EvolutionTrackId, roadmap: RoadmapSnapshot, localPreview: boolean) {
  const activeItems = roadmap.curation?.activeUdemyItems ?? "conteúdo selecionado";
  if (track === "cyber") {
    return {
      eyebrow: "FORMAÇÃO PROFISSIONAL · CLOUD SECURITY, DEVSECOPS & ARQUITETURA AWS",
      title: "Cibersegurança & Arquitetura Cloud (AWS)",
      description: "Rota prática baseada em 46 vagas reais (Brasil & Europa): saia do NOC com base sólida de Redes e Linux, conquiste 2 certificações oficiais AWS (CLF-C02 + SAA-C03 com 50% OFF) e publique 4 projetos reais com Dupla Camada.",
      rampSubtitle: "progressão de 1h até 4h/dia (75% vídeo / 25% prática)",
      structureTitle: "3 Fases · 2 Provas AWS",
      structureSubtitle: "CLF-C02 + SAA-C03 · 4 Projetos · 5 Desafios",
      visionEyebrow: "VISÃO DA TRILHA · 3 FASES",
      visionTitle: "Do NOC à Nuvem Segura & Arquitetura AWS",
      visionCopy: `Rota progressiva de ${roadmap.totalBusinessDays} dias úteis baseada em 46 vagas reais + 5 Desafios Práticos de Bootcamp: ${activeItems} aulas cirúrgicas da Udemy (167h cortadas) + 2 certificações AWS + 4 projetos orientados a negócio.`,
      projectsEyebrow: "PROJETOS APROVADOS · SÉRIE NOVAPAY CLOUD SECURITY",
      projectsTitle: "Quatro provas de capacidade (Dupla Camada)",
      projectsCopy: "Cada projeto resolve uma dor real das 46 vagas e entrega camada técnica no GitHub + vitrine visual/vídeo de 60s para recrutadores e gestores leigos entenderem seu nível em segundos.",
      cardPrefix: "Projeto",
      calendarCopy: "Início em 09/12/2026 (retomada Dia 05 em 17/12). Em dezembro/2026: seg/ter livres (sem estudo) e 1 dia no fim de semana (sáb ou dom de plantão). A partir de janeiro/2027: seg–sex normal com sáb/dom livres, mantendo recessos, viagem (08–10/03) e feriados no seu plantão.",
      careerStorageKey: localPreview ? "rankftv-cyber-career-milestones-preview" : "rankftv-cyber-career-milestones",
      roadmapStorageKey: localPreview ? "rankftv-cyber-roadmap-preview" : undefined,
      taskPrefix: "cyber-",
      projectsSource: cyberStudyProjects,
    };
  }
  return {
    eyebrow: "FORMAÇÃO PROFISSIONAL · BOOTCAMP FREELANCE + FDE & APPLIED AI",
    title: "Engenharia de IA & Forward Deployed (FDE)",
    description: "Estruturado em 6 Sprints práticos (Curva C): comece pela Fase 1 Bootcamp Freelance (Automação WhatsApp/n8n + IA Privada para PDFs em 3 meses) e evolua em sprints anti-monotonia até Agentes LangGraph/MCP, Segurança LGPD e Cloud AWS.",
    rampSubtitle: "progressão de 1h até 3h30/dia (Curva C)",
    structureTitle: "6 Sprints · 2 Fases",
    structureSubtitle: "Bootcamp Freelance (61d) + FDE/AWS",
    visionEyebrow: "VISÃO DA TRILHA · 6 SPRINTS",
    visionTitle: "Bootcamp Freelance → Engenharia FDE",
    visionCopy: `Rota progressiva de ${roadmap.totalBusinessDays} dias úteis baseada em 32 vagas reais (Brasil & Europa) + 8 Desafios Práticos de Bootcamp: ${activeItems} aulas cirúrgicas + 6 grandes sistemas em ordem orientada a entrega.`,
    projectsEyebrow: "PROJETOS APROVADOS · ORDEM DOS 6 SPRINTS",
    projectsTitle: "Seis provas de capacidade (Dupla Camada)",
    projectsCopy: "Ordenados exatamente na sequência dos Sprints: os 2 primeiros fecham a Fase 1 Bootcamp Freelance (até 02/03/2027) e os 4 seguintes fecham Engenharia Full-Stack, Agentes, LGPD e Cloud AWS.",
    cardPrefix: "Sprint",
    calendarCopy: "Finais de semana, viagens programadas e feriados sem escala de plantão foram retirados. Feriados na sua escala de plantão (Carlos) permanecem como dias ativos de estudo.",
    careerStorageKey: localPreview ? "rankftv-career-milestones-preview" : "rankftv-career-milestones",
    roadmapStorageKey: localPreview ? "rankftv-datascience-roadmap-v2-preview" : undefined,
    taskPrefix: "",
    projectsSource: studyProjects,
  };
}

function sortProjectsByRoadmap(roadmap: RoadmapSnapshot, projectsSource: typeof studyProjects) {
  const projectOrder = new Map<string, number>();
  for (const day of roadmap.days) {
    if (day.projectSlug && !projectOrder.has(day.projectSlug)) projectOrder.set(day.projectSlug, day.dayNumber);
  }
  return [...projectsSource].sort((a, b) => (projectOrder.get(a.slug) ?? 999) - (projectOrder.get(b.slug) ?? 999));
}

export default async function DataSciencePage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string | string[] }>;
}) {
  const track = parseEvolutionTrack((await searchParams).track);
  const isCyber = track === "cyber";
  const localPreview = isEvolutionLocalPreview();
  const data = await getEvolutionData();
  const roadmap = isCyber ? data.cyberRoadmap : data.roadmap;
  const meta = getTrackMeta(track, roadmap, localPreview);
  const currentDay = roadmap.days.find((day) => day.sections.some((section) => section.tasks.some((task) => !data.roadmapProgress.has(task.id))));
  const totalHours = Math.round((roadmap.totalPlannedMinutes ?? 0) / 60);
  const orderedProjects = sortProjectsByRoadmap(roadmap, meta.projectsSource);

  return <main className={`evo-page evo-ds-v2${isCyber ? " is-cyber-track" : ""}`}>
    <div className="evo-top-bar">
      <TrackSwitcher activeTrack={track} basePath="/admin/evolucao/datascience" />
      <EvolutionThemeToggle />
    </div>
    <header className="evo-page-header"><div><p className="evo-eyebrow">{meta.eyebrow}</p><h1>{meta.title}</h1><p>{meta.description}</p></div>{isCyber ? <ShieldCheck size={28} /> : <BookOpen size={28} />}</header>
    <section className="evo-ds-overview">
      <article><CalendarDays /><div><span>Duração calculada</span><strong>{roadmap.totalBusinessDays} dias úteis</strong><small>{roadmap.period.start} a {roadmap.period.end}</small></div></article>
      <article><Clock3 /><div><span>Carga planejada</span><strong>{totalHours} horas</strong><small>{meta.rampSubtitle}</small></div></article>
      <article><Layers3 /><div><span>Estrutura</span><strong>{meta.structureTitle}</strong><small>{meta.structureSubtitle}</small></div></article>
      <article><Target /><div><span>Próximo passo</span><strong>{currentDay ? `Dia ${String(currentDay.dayNumber).padStart(3, "0")}` : "Concluído"}</strong><small>{currentDay?.phaseTitle ?? "trilha finalizada"}</small></div></article>
    </section>
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">{meta.visionEyebrow}</p><h2>{meta.visionTitle}</h2></div><p>{meta.visionCopy}</p></div><div className="evo-phase-grid">{roadmap.phases?.map((phase) => <article key={phase.id}><span>{phase.priority}</span><h3>{phase.title}</h3><p>{phase.description}</p><footer><strong>{phase.days} dias</strong><small>{phase.start} a {phase.end}</small></footer></article>)}</div></section>
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">{meta.projectsEyebrow}</p><h2>{meta.projectsTitle}</h2></div><p>{meta.projectsCopy}</p></div><div className="evo-project-grid">{orderedProjects.map((project, idx) => <Link className="evo-project-card" href={trackHref(`/admin/evolucao/datascience/projetos/${project.slug}`, track)} key={project.slug}><small>{meta.cardPrefix} {idx + 1} · {project.date}</small><h3>{project.clientShowcase.commercialTitle}</h3><p>{project.summary}</p><div className="evo-skill-tags">{project.skills.slice(0, 3).map((skill) => <em key={skill}>{skill}</em>)}</div><span>Abrir dupla camada <ArrowRight size={15} /></span></Link>)}</div></section>
    <CareerProgressPanel key={track} milestones={roadmap.careerMilestones ?? []} skills={roadmap.linkedinSkillMilestones ?? []} storageKey={meta.careerStorageKey} />
    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">CALENDÁRIO COMPLETO</p><h2>Roadmap por dia útil</h2></div><p>{meta.calendarCopy}</p></div><RoadmapBoard key={track} roadmap={roadmap} initialCompleted={[...data.roadmapProgress]} today={data.today} onToggle={localPreview ? undefined : setRoadmapTask} localStorageKey={meta.roadmapStorageKey} track={track} taskPrefix={meta.taskPrefix} /></section>
  </main>;
}
