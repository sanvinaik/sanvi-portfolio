import { Link } from "react-router-dom";
import { ArrowUpRight, FlaskConical, FileText } from "lucide-react";
import { EXPERIENCE } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-tech text-xs tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              02 // EXPERIENCE
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Research &amp; Engineering Experience
            </h2>
          </div>
          <span
            className="font-mono-tech text-xs"
            style={{ color: "var(--muted)" }}
          >
            INTERNSHIPS &amp; APPLIED RESEARCH
          </span>
        </div>

        <div className="space-y-8">
          {EXPERIENCE.map((exp) => (
            <article
              key={exp.id}
              className="rounded-xl border p-6 sm:p-8"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 font-mono-tech text-xs"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-2.5">
                  <FlaskConical
                    className="h-4 w-4"
                    style={{ color: "var(--accent)" }}
                  />
                  <span
                    className="font-semibold tracking-wider uppercase"
                    style={{ color: "var(--accent)" }}
                  >
                    {exp.status}
                  </span>
                  <span style={{ color: "var(--muted)" }}>
                    · {exp.timeframe}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span style={{ color: "var(--muted)" }}>{exp.location}</span>
                  {exp.offerLetterUrl && (
                    <a
                      href={exp.offerLetterUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-medium uppercase transition-opacity hover:opacity-75"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: "var(--ink)",
                      }}
                    >
                      <FileText
                        className="h-3 w-3"
                        style={{ color: "var(--accent)" }}
                      />
                      Offer Letter <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              <div className="my-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {exp.organization}
                  </h3>
                  <Link
                    to={`/work/${exp.caseStudySlug}`}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs font-medium uppercase underline underline-offset-4 hover:opacity-75"
                    style={{ color: "var(--accent)" }}
                  >
                    Read Research Dossier <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <p className="mt-1 font-medium" style={{ color: "var(--ink)" }}>
                  {exp.role}
                </p>

                <p
                  className="mt-3 max-w-3xl text-sm leading-relaxed sm:text-base"
                  style={{ color: "var(--muted)" }}
                >
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
                  {exp.highlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ArchitectureDiagram stages={exp.diagramStages} />

              <div className="mt-6 flex flex-wrap gap-2">
                {exp.stack.map((tech) => (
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}