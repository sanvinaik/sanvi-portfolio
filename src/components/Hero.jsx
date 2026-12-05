import { useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";

export default function Hero() {
  const [playing, setPlaying] = useState(true);
  const [hash, setHash] = useState("e3b0c442");

  const cycleHash = () => {
    const samples = ["9f86d081", "4b227777", "7902699b", "2c26b46b", "e3b0c442"];
    const next = samples[(samples.indexOf(hash) + 1) % samples.length];
    setHash(next);
  };

  return (
    <section
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* Subtle 1px architectural line grid */}
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 pt-16 pb-16 md:grid-cols-12 md:pt-24 md:pb-24">
        {/* Left Column: Typography & Intro */}
        <div className="md:col-span-8">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-xs"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              AVAILABLE FOR RESEARCH &amp; SWE OPPORTUNITIES
            </span>
            <span
              className="font-mono-tech text-xs"
              style={{ color: "var(--muted)" }}
            >
              MUMBAI, IN · VJTI &apos;29
            </span>
          </div>

          <div className="relative inline-block">
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
              SANVI NAIK
            </h1>
            <svg
              viewBox="0 0 320 14"
              fill="none"
              className="mt-1 w-48 sm:w-72"
              aria-hidden="true"
            >
              <path
                d="M2 10C85 3 210 2 318 9"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="font-display mt-6 max-w-xl text-xl font-semibold sm:text-2xl">
            Electronics by degree, software by stubborn habit. Curious by
            nature, building by choice.
          </p>

          <p
            className="mt-4 max-w-xl text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            I&apos;m a second-year Electronics Engineering undergrad at VJTI who
            has been writing code since I was a kid—mostly breaking systems down,
            building them from scratch, and losing track of time over hard
            backend and retrieval problems. Currently contributing to{" "}
            <span style={{ color: "var(--ink)" }} className="font-medium">
              Apache Fineract
            </span>
            , building version control for large AI artifacts, and researching
            vector matchmaking at{" "}
            <span style={{ color: "var(--ink)" }} className="font-medium">
              BrainChain
            </span>
            .
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs uppercase tracking-wider">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-b pb-1 font-medium transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--ink)" }}
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-b pb-1 font-medium transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--ink)" }}
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <FileText className="h-3.5 w-3.5" /> Resume (PDF)
            </a>
            <a
              href="mailto:sanvi.naik0103@gmail.com"
              className="inline-flex items-center gap-1.5 border-b pb-1 transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              sanvi.naik0103@gmail.com
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Bench / Signal Visual Card */}
        <div className="md:col-span-4">
          <div
            className="rounded-lg border p-5 shadow-sm"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <div
              className="flex items-center justify-between border-b pb-3 font-mono-tech text-[11px]"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <span>BENCH // TELEMETRY</span>
              <span className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                LIVE
              </span>
            </div>

            {/* Interactive Signal / Music Wave */}
            <div className="my-5">
              <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px]">
                <span style={{ color: "var(--muted)" }}>
                  SIGNAL // ON LOOP
                </span>
                <button
                  onClick={() => setPlaying(!playing)}
                  className="cursor-pointer underline hover:opacity-70"
                  style={{ color: "var(--accent)" }}
                >
                  {playing ? "PAUSE" : "RESUME"}
                </button>
              </div>

              <div
                className="flex h-16 items-center justify-center rounded border px-3"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <svg viewBox="0 0 220 48" className="h-10 w-full overflow-visible">
                  <path
                    d={
                      playing
                        ? "M0 24 Q 15 4, 30 24 T 60 24 T 90 24 T 120 24 T 150 24 T 180 24 T 210 24"
                        : "M0 24 L 220 24"
                    }
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="0"
                    y1="24"
                    x2="220"
                    y2="24"
                    stroke="var(--border)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                </svg>
              </div>
            </div>

            {/* Interactive SHA-256 Chunk Pill */}
            <div className="space-y-2.5 font-mono-tech text-xs">
              <div
                className="flex items-center justify-between rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <span style={{ color: "var(--muted)" }}>CHUNK_ID</span>
                <button
                  onClick={cycleHash}
                  title="Click to simulate FastCDC chunk hash"
                  className="cursor-pointer font-medium hover:opacity-75"
                  style={{ color: "var(--ink)" }}
                >
                  sha256:{hash} ↻
                </button>
              </div>

              <div
                className="flex items-center justify-between rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <span style={{ color: "var(--muted)" }}>STATUS</span>
                <span>230+ LC · 2★ CC</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}