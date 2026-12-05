import { TECH_STACK } from "../data/portfolioData";

export default function TechStackSection() {
  return (
    <section
      id="stack"
      className="border-t"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "color-mix(in srgb, var(--surface) 40%, var(--bg))",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className="font-mono-tech text-xs tracking-widest uppercase"
              style={{ color: "var(--muted)" }}
            >
              05 // TECH STACK
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Tools, Languages &amp; Infrastructure
            </h2>
          </div>
          <span
            className="font-mono-tech text-xs"
            style={{ color: "var(--muted)" }}
          >
            SYSTEMS · BACKEND · RETRIEVAL
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {TECH_STACK.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <div
                className="mb-3.5 border-b pb-2 font-mono-tech text-xs font-semibold tracking-wider uppercase"
                style={{ borderColor: "var(--border)", color: "var(--accent)" }}
              >
                {group.category}
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border px-2.5 py-1 font-mono-tech text-xs"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg)",
                      color: "var(--ink)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}