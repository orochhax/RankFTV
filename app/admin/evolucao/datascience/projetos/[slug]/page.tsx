import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Download, ExternalLink, Eye, Sparkles, Wrench } from "lucide-react";
import { EvolutionThemeToggle } from "@/components/evolution/EvolutionThemeToggle";
import { cyberStudyProjects, getCyberStudyProject } from "@/lib/evolution/cyber-projects";

export function generateStaticParams() {
  return cyberStudyProjects.map(({ slug }) => ({ slug }));
}

export default async function StudyProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getCyberStudyProject(slug);
  if (!project) notFound();

  return <main className="evo-page evo-study-project-page is-cyber-track">
    <div className="evo-top-bar">
      <Link className="evo-back-link" href="/admin/evolucao/datascience"><ArrowLeft size={15} /> Voltar ao plano</Link>
      <EvolutionThemeToggle />
    </div>
    <header className="evo-project-hero">
      <div><p className="evo-eyebrow">PROJETO DE PORTFÓLIO · {project.date}</p><h1>{project.title}</h1><p>{project.summary}</p></div>
      <span>Regra Anti-IA Cega</span>
    </header>

    <section className="evo-panel evo-client-showcase">
      <div className="evo-panel-heading">
        <div>
          <p className="evo-eyebrow">CAMADA CLIENTE · VITRINE VISUAL (ENTREVISTAS &amp; PORTFÓLIO)</p>
          <h2>{project.clientShowcase.commercialTitle}</h2>
        </div>
        <Eye size={22} />
      </div>
      {project.clientShowcase.seriesNote ? (
        <p className="evo-series-banner"><Sparkles size={14} /> {project.clientShowcase.seriesNote}</p>
      ) : null}
      <div className="evo-client-showcase-grid">
        <div><strong>Dor explicada para cliente leigo</strong><p>{project.clientShowcase.painSolved}</p></div>
        <div><strong>Impacto Antes × Depois</strong><p>{project.clientShowcase.businessImpact}</p></div>
        <div><strong>O que a Demo Visual + Vídeo devem mostrar</strong><p>{project.clientShowcase.visualDemo}</p></div>
      </div>
    </section>

    <section className="evo-project-intro-grid">
      <article className="evo-panel"><h2>Cenário técnico (Recrutador / Cloud Security)</h2><p>{project.scenario}</p></article>
      <article className="evo-panel"><h2>Objetivo de arquitetura e segurança</h2><p>{project.objective}</p></article>
    </section>

    <section className="evo-panel evo-project-downloads">
      <div className="evo-panel-heading"><div><p className="evo-eyebrow">COMECE AQUI</p><h2>Arquivos para baixar</h2></div><Download size={22} /></div>
      {project.downloads.map((download) => <a key={download.href} href={download.href} download><div><strong>{download.label}</strong><small>{download.description}</small></div><ExternalLink size={17} /></a>)}
      <p>Mantenha os arquivos originais (raw) intactos como evidência do estado &ldquo;Antes&rdquo;. Desenhe suas decisões na mão primeiro, audite saídas de IA e valide na Defesa Técnica Sem Consulta.</p>
    </section>

    <section className="evo-section"><div className="evo-section-heading"><div><p className="evo-eyebrow">EXECUÇÃO</p><h2>Passo a passo</h2></div><p>Siga a ordem, registre suas decisões e prepare-se para defender cada linha sem consulta.</p></div>
      <div className="evo-project-step-grid">{project.steps.map((step) => <article className="evo-panel" key={step.title}><h3>{step.title}</h3><ul>{step.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>

    <section className="evo-project-detail-grid">
      <article className="evo-panel"><h2>Entregáveis</h2><ul>{project.deliverables.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></article>
      <article className="evo-panel"><h2>Critérios de aceite</h2><ul>{project.acceptance.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></article>
      <article className="evo-panel"><h2>Ferramentas</h2><ul>{project.tools.map((item) => <li key={item}><Wrench size={15} />{item}</li>)}</ul></article>
      <article className="evo-panel"><h2>Publicação no LinkedIn</h2><ol>{project.linkedin.map((item) => <li key={item}>{item}</li>)}</ol></article>
    </section>
  </main>;
}
