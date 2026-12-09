import { ArrowUpRight, Award } from "lucide-react";
import { MILESTONES, NOW_ITEMS } from "../data/portfolioData";

export default function CpAndNow() {
  return (
    <>
      {/* 06 // MILESTONES */}
      <section
        id="achievements"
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
                06 // MILESTONES
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Competitive Programming &amp; Selections
              </h2>
            </div>
            <span
              className="font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              VJTI MUMBAI · ALGORITHMIC PROBLEM SOLVING
            </span>
          </div>

          {/* Competitive Programming 3-Column Telemetry */}
          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            {MILESTONES.platforms.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border p-5 transition-opacity hover:opacity-85"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span
                    className="font-semibold tracking-wider uppercase"
                    style={{ color: "var(--muted)" }}
                  >
                    {p.name}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--accent)" }}
                  />
                </div>

                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-bold sm:text-3xl">
                    {p.metric}
                  </span>
                  {p.submetric && (
                    <span
                      className="font-mono-tech text-xs"
                      style={{ color: "var(--accent)" }}
                    >
                      · {p.submetric}
                    </span>
                  )}
                </div>

                <p
                  className="mt-2 text-xs leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {p.focus}
                </p>
              </a>
            ))}
          </div>

          {/* Selective Achievements & Community Responsibility */}
          <div className="space-y-4">
            {MILESTONES.selections.map((item) => (
              <div
                key={item.badge}
                className="rounded-xl border p-6 sm:p-7"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                  <div className="flex items-center gap-2 font-semibold">
                    <Award
                      className="h-4 w-4 shrink-0"
                      style={{ color: "var(--accent)" }}
                    />
                    <span style={{ color: "var(--accent)" }}>{item.badge}</span>
                  </div>

                  {item.highlight && (
                    <span
                      className="rounded border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase"
                      style={{
                        borderColor: "var(--accent)",
                        backgroundColor: "var(--bg)",
                        color: "var(--accent)",
                      }}
                    >
                      {item.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-display mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                  {item.title}
                </h3>

                <p
                  className="mt-2 max-w-3xl text-sm leading-relaxed sm:text-base"
                  style={{ color: "var(--muted)" }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 // NOW (Live Activity Log) */}
      <section
        id="now"
        className="bg-editorial-rails border-t"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "color-mix(in srgb, var(--surface) 40%, var(--bg))",
        }}
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          {/* Header */}
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 font-mono-tech text-xs tracking-widest uppercase">
                <span style={{ color: "var(--muted)" }}>07 // NOW</span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                    color: "var(--accent)",
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  CURRENTLY ACTIVE
                </span>
              </div>

              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                What I&apos;m working on.
              </h2>
            </div>

            <span
              className="font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              UPDATED DEC 2026 · MUMBAI
            </span>
          </div>

          {/* Live Activity Log Table */}
          <div
            className="divide-y rounded-xl border"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {NOW_ITEMS.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs">
                    <span style={{ color: "var(--muted)" }}>{item.index}</span>
                    <span
                      className="font-semibold tracking-wider uppercase"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.tag}
                    </span>
                    <span style={{ color: "var(--muted)" }}>· {item.focus}</span>
                  </div>

                  <p
                    className="max-w-2xl text-sm leading-relaxed"
                    style={{ color: "var(--ink)" }}
                  >
                    {item.detail}
                  </p>
                </div>

                <span
                  className="shrink-0 self-start rounded border px-2.5 py-1 font-mono-tech text-[11px] font-medium"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                    color: "var(--muted)",
                  }}
                >
                  {item.context}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}