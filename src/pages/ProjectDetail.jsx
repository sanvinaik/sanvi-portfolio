import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import ArchitectureDiagram from "../components/ArchitectureDiagram";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24 font-mono-tech text-sm">
        <p>404 // PROJECT DOSSIER NOT FOUND</p>
        <Link to="/" className="mt-4 inline-block underline">
          ← Return to Index
        </Link>
      </div>
    );
  }

  const sections = [
    { label: "01 // PROBLEM STATEMENT", content: project.caseStudy.problem },
    { label: "02 // CONSTRAINTS", content: project.caseStudy.constraints },
    { label: "03 // SYSTEM ARCHITECTURE", content: project.caseStudy.architecture },
    { label: "04 // KEY DESIGN TRADEOFFS", content: project.caseStudy.tradeoffs },
    { label: "05 // TECHNICAL CHALLENGES", content: project.caseStudy.challenges },
    { label: "06 // OUTCOME & IMPACT", content: project.caseStudy.impact },
    { label: "07 // WHAT I LEARNED", content: project.caseStudy.learned },
    { label: "08 // WHAT I'D IMPROVE NEXT", content: project.caseStudy.nextSteps },
  ];

  return (
    <article className="mx-auto max-w-4xl px-6 pt-12 pb-24">
      <Link
        to="/#work"
        className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider hover:opacity-70"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Selected Work
      </Link>

      {/* Header */}
      <header className="mt-8 border-b pb-8" style={{ borderColor: "var(--border)" }}>
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
          <span style={{ color: "var(--accent)" }}>DOSSIER {project.index}</span>
          <span style={{ color: "var(--muted)" }}>· {project.timeframe}</span>
          <span style={{ color: "var(--muted)" }}>· {project.role}</span>
        </div>

        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="font-display mt-2 text-xl font-medium" style={{ color: "var(--muted)" }}>
          {project.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border px-2.5 py-1 font-mono-tech text-xs"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {project.links?.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium uppercase underline underline-offset-4"
              style={{ color: "var(--accent)" }}
            >
              Source Repository <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </header>

      {/* Interactive Diagram */}
      <div className="my-10">
        <ArchitectureDiagram stages={project.diagramStages} />
      </div>

      {/* 8 Structured Engineering Sections */}
      <div className="space-y-8">
        {sections.map((sec) => (
          <section
            key={sec.label}
            className="grid gap-3 border-t pt-6 md:grid-cols-12"
            style={{ borderColor: "var(--border)" }}
          >
            <h2
              className="font-mono-tech text-xs tracking-wider uppercase md:col-span-4"
              style={{ color: "var(--muted)" }}
            >
              {sec.label}
            </h2>
            <p className="text-base leading-relaxed md:col-span-8">
              {sec.content}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}