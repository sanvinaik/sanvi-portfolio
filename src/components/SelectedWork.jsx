import { Link } from "react-router-dom";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function SelectedWork() {
  return (
    <section
      id="work"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        {/* Section Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-tech text-xs tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              02 // SELECTED WORK
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Systems, Retrieval &amp; Developer Tools
            </h2>
          </div>
          <p
            className="font-mono-tech text-xs"
            style={{ color: "var(--muted)" }}
          >
            CLICK ANY NODE TO TRACE DATA FLOW · OPEN DOSSIER FOR FULL WRITEUP
          </p>
        </div>

        {/* Project Cards */}
        <div className="space-y-10">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-xl border p-6 transition-colors sm:p-8"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              {/* Top Meta Row + Immediate Repo Link */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 font-mono-tech text-xs"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-3">
                  <span
                    style={{ color: "var(--accent)" }}
                    className="font-semibold"
                  >
                    {project.index}
                  </span>
                  <span style={{ color: "var(--muted)" }}>{project.role}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className="hidden rounded border px-2.5 py-0.5 text-[11px] sm:inline-block"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg)",
                      color: "var(--muted)",
                    }}
                  >
                    {project.status}
                  </span>

                  {project.links?.repo && (
                    <a
                      href={project.links.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-medium uppercase transition-opacity hover:opacity-75"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: "var(--ink)",
                      }}
                    >
                      <GitBranch className="h-3 w-3" style={{ color: "var(--accent)" }} />
                      Repo <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title + Summary + Metrics */}
              <div className="my-6 grid gap-6 md:grid-cols-12">
                <div className="md:col-span-8">
                  <Link
                    to={`/work/${project.slug}`}
                    className="group inline-flex items-center gap-2"
                  >
                    <h3 className="font-display text-2xl font-bold tracking-tight group-hover:underline sm:text-3xl">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: "var(--accent)" }}
                    />
                  </Link>
                  <p className="mt-1 font-medium" style={{ color: "var(--ink)" }}>
                    {project.subtitle}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--muted)" }}
                  >
                    {project.summary}
                  </p>
                </div>

                {/* Right Spec Mini-Table */}
                <div
                  className="self-start rounded-lg border p-3.5 font-mono-tech text-xs md:col-span-4"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                  }}
                >
                  <div className="space-y-2">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="flex justify-between gap-2">
                        <span style={{ color: "var(--muted)" }}>{m.label}:</span>
                        <span className="text-right font-medium">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Architecture Diagram */}
              <ArchitectureDiagram stages={project.diagramStages} />

              {/* Bottom Tech Stack + Case Study CTA */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border px-2.5 py-1 font-mono-tech text-[11px]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: "var(--muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium uppercase tracking-wider underline underline-offset-4 hover:opacity-75"
                  style={{ color: "var(--accent)" }}
                >
                  Read Full Case Study <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}