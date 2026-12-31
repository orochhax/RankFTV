import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, Layers3, ShieldCheck, Target } from "lucide-react";
import { CareerProgressPanel } from "@/components/evolution/CareerProgressPanel";
import { EvolutionThemeToggle } from "@/components/evolution/EvolutionThemeToggle";
import { RoadmapBoard } from "@/components/evolution/RoadmapBoard";
import { cyberStudyProjects } from "@/lib/evolution/cyber-projects";
import { isEvolutionLocalPreview } from "@/lib/evolution/local-preview";
import { getEvolutionData } from "@/lib/evolution/queries";
import type { RoadmapSnapshot, StudyProject } from "@/lib/evolution/types";
import { setRoadmapTask } from "../actions";

export const dynamic = "force-dynamic";

function sortProjectsByRoadmap(roadmap: RoadmapSnapshot, projectsSource: StudyProject[]) {
  const projectOrder = new Map<string, number>();
  for (const day of roadmap.days) {
    if (day.projectSlug && !projectOrder.has(day.projectSlug)) projectOrder.set(day.projectSlug, day.dayNumber);
  }
  return [...projectsSource].sort((a, b) => (projectOrder.get(a.slug) ?? 999) - (projectOrder.get(b.slug) ?? 999));
}

export default async function CyberRoadmapPage() {
  const localPreview = isEvolutionLocalPreview();
  const data = await getEvolutionData();
  const roadmap = data.cyberRoadmap;
  const currentDay = roadmap.days.find((day) => day.sections.some((section) => section.tasks.some((task) => !data.roadmapProgress.has(task.id))));
  const totalHours = Math.round((roadmap.totalPlannedMinutes ?? 0) / 60);
  const orderedProjects = sortProjectsByRoadmap(roadmap, cyberStudyProjects);
  const careerStorageKey = localPreview ? "rankftv-cyber-career-milestones-preview" : "rankftv-cyber-career-milestones";
  const roadmapStorageKey = localPreview ? "rankftv-cyber-roadmap-preview" : undefined;

  return (
    <main className="evo-page evo-ds-v2 is-cyber-track">
      <div className="evo-top-bar">
        <div className="evo-top-bar-title">
          <span className="evo-track-tag"><ShieldCheck size={14} /> Rota Cibersegurança &amp; Arquitetura AWS</span>
          <small>09/12/2026 a 17/12/2027 · 3 Provas AWS · Prática Espiral</small>
        </div>
        <EvolutionThemeToggle />
      </div>

      <header className="evo-page-header">
        <div>
          <p className="evo-eyebrow">FORMAÇÃO COMPLETA 2027 · CLOUD SECURITY, DEVSECOPS, AI SECURITY &amp; ARQUITETURA AWS</p>
          <h1>Cibersegurança &amp; Arquitetura Cloud (AWS)</h1>
          <p>
            Rota prática baseada em 70 vagas reais (Brasil &amp; Europa): fundamentos sem rendição cognitiva, Prática Espiral anti-esquecimento,
            3 certificações oficiais AWS (CLF-C02, SAA-C03 e SCS-C02 com 50% OFF) e 6 projetos reais incluindo 1 Micro-SaaS de Cyber em produção.
          </p>
        </div>
        <ShieldCheck size={28} />
      </header>

      <section className="evo-section evo-section-flush">
        <RoadmapBoard
          roadmap={roadmap}
          studentProfile={data.studentProfile}
          initialCompleted={[...data.roadmapProgress]}
          today={data.today}
          onToggle={localPreview ? undefined : setRoadmapTask}
          localStorageKey={roadmapStorageKey}
          taskPrefix="cyber-"
        />
      </section>

      <section className="evo-ds-overview">
        <article><CalendarDays /><div><span>Duração 2027</span><strong>{roadmap.totalBusinessDays} dias úteis</strong><small>{roadmap.period.start} a {roadmap.period.end}</small></div></article>
        <article><Clock3 /><div><span>Carga sustentável</span><strong>{totalHours} horas</strong><small>1h → 4h (F1–3) · 2h–3h/dia (F4–5)</small></div></article>
        <article><Layers3 /><div><span>Estrutura</span><strong>5 Fases · 3 Provas AWS</strong><small>CLF-C02 + SAA-C03 + SCS-C02 · 6 Projetos · 7 Desafios</small></div></article>
        <article><Target /><div><span>Próximo passo</span><strong>{currentDay ? `Dia ${String(currentDay.dayNumber).padStart(3, "0")}` : "Concluído"}</strong><small>{currentDay?.phaseTitle ?? "trilha finalizada"}</small></div></article>
      </section>

      <section className="evo-section">
        <div className="evo-section-heading">
          <div><p className="evo-eyebrow">VISÃO DA TRILHA · 5 FASES ATÉ DEZ/2027</p><h2>Do NOC 24/7 a Cloud Security Pleno &amp; Security Architect</h2></div>
          <p>Aplicando para vagas reais durante todo 2027 (Estágios 1 a 12 de buscas booleanas) enquanto consolida técnica, IA no fluxo, negócio e inglês falado.</p>
        </div>
        <div className="evo-phase-grid">
          {roadmap.phases?.map((phase) => (
            <article key={phase.id}>
              <span>{phase.priority}</span>
              <h3>{phase.title}</h3>
              <p>{phase.description}</p>
              <footer><strong>{phase.days} dias</strong><small>{phase.start} a {phase.end}</small></footer>
            </article>
          ))}
        </div>
      </section>

      <section className="evo-section">
        <div className="evo-section-heading">
          <div><p className="evo-eyebrow">PORTFÓLIO APROVADO · 6 PROJETOS DUPLA CAMADA</p><h2>Seis provas reais (Anti-Cognitive Surrender)</h2></div>
          <p>Todos os projetos seguem a regra Cérebro Primeiro → IA Depois → Defesa Técnica Sem Consulta, incluindo 1 Micro-SaaS real de Cyber em produção (C5) e Capstone Bilíngue (C6).</p>
        </div>
        <div className="evo-project-grid">
          {orderedProjects.map((project, idx) => (
            <Link className="evo-project-card" href={`/admin/evolucao/datascience/projetos/${project.slug}`} key={project.slug}>
              <small>Projeto {idx + 1} ({project.code}) · {project.date}</small>
              <h3>{project.clientShowcase.commercialTitle}</h3>
              <p>{project.summary}</p>
              <div className="evo-skill-tags">{project.skills.slice(0, 3).map((skill) => <em key={skill}>{skill}</em>)}</div>
              <span>Abrir dupla camada <ArrowRight size={15} /></span>
            </Link>
          ))}
        </div>
      </section>

      <CareerProgressPanel milestones={roadmap.careerMilestones ?? []} skills={roadmap.linkedinSkillMilestones ?? []} storageKey={careerStorageKey} />
    </main>
  );
}
