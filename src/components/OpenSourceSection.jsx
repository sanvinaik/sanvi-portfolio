import { ArrowUpRight, GitPullRequest, GitMerge } from "lucide-react";
import { OPEN_SOURCE } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

export default function OpenSourceSection() {
  return (
    <section
      id="opensource"
      className="border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-tech text-xs tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              03 // OPEN SOURCE
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              {OPEN_SOURCE.project}
            </h2>
            <p
              className="mt-1 font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              {OPEN_SOURCE.tagline}
            </p>
          </div>

          <a
            href={OPEN_SOURCE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono-tech text-xs font-medium uppercase transition-opacity hover:opacity-75"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            Upstream Repository <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <p
          className="mb-8 max-w-3xl text-base leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          {OPEN_SOURCE.summary}
        </p>

        {/* Interactive Transaction Pipeline */}
        <div className="mb-10">
          <ArchitectureDiagram stages={OPEN_SOURCE.diagramStages} />
        </div>

        {/* PR & JIRA Ledger */}
        <div
          className="divide-y rounded-xl border"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          {OPEN_SOURCE.contributions.map((item) => {
            const isMerged = item.status === "MERGED";
            return (
              <div
                key={item.ticket}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start sm:p-6"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs">
                    <span
                      className="inline-flex items-center gap-1 font-semibold"
                      style={{ color: "var(--accent)" }}
                    >
                      {isMerged ? (
                        <GitMerge className="h-3.5 w-3.5" />
                      ) : (
                        <GitPullRequest className="h-3.5 w-3.5" />
                      )}
                      {item.ticket}
                    </span>
                    <span style={{ color: "var(--muted)" }}>· {item.pr}</span>
                    <span
                      className="rounded border px-2 py-0.5 text-[10px]"
                      style={{
                        borderColor: isMerged
                          ? "var(--accent)"
                          : "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: isMerged ? "var(--accent)" : "var(--muted)",
                      }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p
                    className="max-w-2xl text-sm leading-relaxed"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.detail}
                  </p>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-mono-tech text-xs uppercase underline underline-offset-4 hover:opacity-75"
                  style={{ color: "var(--ink)" }}
                >
                  Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}