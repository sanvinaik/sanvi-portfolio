import { ArrowUpRight } from "lucide-react";
import { CP_STATS, NOW_ITEMS } from "../data/portfolioData";

export default function CpAndNow() {
  return (
    <>
      {/* 04 // COMPETITIVE PROGRAMMING */}
      <section
        id="cp"
        className="border-t"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "color-mix(in srgb, var(--surface) 40%, var(--bg))",
        }}
      >
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span
                className="font-mono-tech text-xs tracking-widest uppercase"
                style={{ color: "var(--muted)" }}
              >
                04 // ALGORITHMIC TRAINING
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {CP_STATS.club}
              </h2>
            </div>
          </div>

          <p
            className="mb-8 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            {CP_STATS.summary}
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            {CP_STATS.platforms.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-lg border p-5 transition-opacity hover:opacity-85"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span style={{ color: "var(--muted)" }}>{p.name}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--accent)" }}
                  />
                </div>
                <div className="font-display mt-2 text-2xl font-bold">
                  {p.metric}
                </div>
                <p
                  className="mt-1.5 text-xs leading-relaxed"
                  style={{ color: "var(--muted)" }}
                >
                  {p.focus}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // NOW */}
      <section
        id="cp"
        className="border-t"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "color-mix(in srgb, var(--surface) 40%, var(--bg))",
        }}
      >
        <div className="mx-auto grid max-w-5xl gap-8 px-6 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <span
              className="font-mono-tech text-xs tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              05 // NOW
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Current Focus
            </h2>
            <p
              className="mt-2 font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              UPDATED DEC 2026 · MUMBAI
            </p>
          </div>

          <div className="space-y-4 md:col-span-8">
            {NOW_ITEMS.map((item) => (
              <div
                key={item.tag}
                className="flex flex-col gap-1.5 rounded-lg border p-4 sm:flex-row sm:items-baseline sm:gap-4"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <span
                  className="shrink-0 font-mono-tech text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: "var(--accent)" }}
                >
                  [{item.tag}]
                </span>
                <p className="text-sm leading-relaxed sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}