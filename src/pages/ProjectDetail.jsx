import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Compass, BarChart3 } from "lucide-react";
import { PROJECTS, EXTRA_CASE_STUDIES } from "../data/portfolioData";
import ArchitectureDiagram from "../components/ArchitectureDiagram";

export default function ProjectDetail() {
  const { slug } = useParams();
  const [imgError, setImgError] = useState(false);
  const project = [...PROJECTS, ...EXTRA_CASE_STUDIES].find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    setImgError(false);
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
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio
      </Link>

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

      <div className="my-10">
        <ArchitectureDiagram stages={project.diagramStages} />
      </div>

      {/* Optional Core Differentiator Block (e.g. Solved != Understood on CP-Compass) */}
      {project.differentiator && (
        <section
          className="mb-10 rounded-xl border p-6 sm:p-8"
          style={{
            borderColor: "var(--accent)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider uppercase">
            <Compass className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <span style={{ color: "var(--accent)" }}>THE CORE DIFFERENTIATOR</span>
          </div>

          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {project.differentiator.headline}
          </h2>

          <p
            className="mt-2.5 text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            {project.differentiator.body}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {project.differentiator.questions.map((q, idx) => (
              <div
                key={idx}
                className="rounded-lg border p-3.5 text-sm leading-snug"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <span
                  className="mr-2 font-mono-tech text-xs font-semibold"
                  style={{ color: "var(--accent)" }}
                >
                  0{idx + 1}.
                </span>
                {q}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Practice Insights / Dashboard Preview Block */}
      {project.practiceInsights && (
        <section
          className="mb-10 rounded-xl border p-6 sm:p-8"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-wider uppercase">
              <BarChart3 className="h-4 w-4" style={{ color: "var(--accent)" }} />
              <span>PRACTICE INSIGHTS // SAMPLE TELEMETRY VIEW</span>
            </div>
            <span className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
              LOCAL SQLITE SNAPSHOT
            </span>
          </div>

          <div className="my-5 grid gap-3 sm:grid-cols-3">
            {project.practiceInsights.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border p-3.5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div className="font-mono-tech text-[11px]" style={{ color: "var(--muted)" }}>
                  {stat.label}
                </div>
                <div className="font-display mt-1 text-xl font-bold">
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Renders real dashboard screenshot automatically once placed in public/cp-compass-dashboard.png */}
          {!imgError && project.practiceInsights.screenshotPath && (
            <div className="mb-5 overflow-hidden rounded-lg border" style={{ borderColor: "var(--border)" }}>
              <img
                src={project.practiceInsights.screenshotPath}
                alt="CP-Compass Practice Insights Dashboard"
                onError={() => setImgError(true)}
                className="w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-3">
            <div className="font-mono-tech text-xs uppercase" style={{ color: "var(--muted)" }}>
              TOPIC-LEVEL ANALYTICS BREAKDOWN
            </div>
            {project.practiceInsights.topics.map((item) => (
              <div
                key={item.topic}
                className="flex flex-col justify-between gap-2 rounded-lg border p-3.5 sm:flex-row sm:items-center"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div>
                  <div className="font-display font-semibold">{item.topic}</div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.detail}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded border px-2.5 py-1 font-mono-tech text-[10px] font-semibold uppercase"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--accent)",
                  }}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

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