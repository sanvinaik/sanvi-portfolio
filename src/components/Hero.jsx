import { useState } from "react";
import { ArrowUpRight, FileText, Copy, Check, Terminal } from "lucide-react";

const PROBE_TARGETS = {
  default: {
    label: "BENCH // OVERVIEW",
    wave: "SINE",
    hash: "e3b0c442",
    hashNote: "HEAD -> main · sanvi-portfolio",
    hashUrl: "https://github.com/sanvinaik",
    proc: "building AI-Git, contributing to Fineract & BrainChain research",
    statusSummary: "230+ LC · 2★ CC · VJTI CP Club",
    statusDetail: "Active focus: Graphs, DP & Java/C++ systems internals.",
  },
  fineract: {
    label: "PROBE // APACHE FINERACT",
    wave: "SQUARE",
    hash: "7146a9c1",
    hashNote: "Several merged PRs across savings & ledger modules",
    hashUrl: "https://github.com/apache/fineract/pulls/sanvinaik",
    proc: "several merged PRs upstream · savings & accrual fixes",
    statusSummary: "MERGED PRs · POSTGRES & MARIADB",
    statusDetail: "Upstream bug fixes, JPA persistence flushes & integration tests.",
  },
  aigit: {
    label: "PROBE // AI-GIT ENGINE",
    wave: "CDC_CHUNKS",
    hash: "9f86d081",
    hashNote: "feat(cdc): 64KB avg gear-hash streaming slicer",
    hashUrl: "https://github.com/Aarya-2601/AI-GIT",
    proc: "chunking model.safetensors -> SHA-256 CAS + SQLite WAL",
    statusSummary: "C++ CORE · FASTCDC · MINIO S3",
    statusDetail: "Deduplicating multi-GB tensor checkpoints across fine-tunes.",
  },
  brainchain: {
    label: "PROBE // BRAINCHAIN SYSTEMS",
    wave: "SINE",
    hash: "4b227777",
    hashNote: "exp(hnsw): asymmetric dual-encoder + cross-encoder",
    hashUrl: "/work/brainchain",
    proc: "indexing asymmetric skill-need vectors (top-K=25 rerank)",
    statusSummary: "3-STAGE HNSW · PYTORCH · FASTAPI",
    statusDetail: "Complementary collaborator retrieval with hubness normalization.",
  },
};

const COMMIT_SAMPLES = [
  {
    hash: "7146a9c1",
    note: "Apache Fineract: several merged PRs upstream",
    url: "https://github.com/apache/fineract/pulls/sanvinaik",
  },
  {
    hash: "9f86d081",
    note: "AI-Git: variable-size FastCDC gear-hash chunker",
    url: "https://github.com/Aarya-2601/AI-GIT",
  },
  {
    hash: "4b227777",
    note: "BrainChain Systems: 3-stage asymmetric HNSW recall",
    url: "/work/brainchain",
  },
  {
    hash: "2c26b46b",
    note: "CP-Compass: Codeforces & LeetCode weak-tag telemetry",
    url: "/work/cp-compass",
  },
];

const WAVE_MODES = ["SINE", "SQUARE", "CDC_CHUNKS"];

export default function Hero() {
  const [activeProbe, setActiveProbe] = useState("default");
  const [waveOverride, setWaveOverride] = useState(null);
  const [glitch, setGlitch] = useState(false);
  const [commitIdx, setCommitIdx] = useState(0);
  const [customCommitActive, setCustomCommitActive] = useState(false);
  const [statusExpanded, setStatusExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const probe = PROBE_TARGETS[activeProbe];
  const currentWave = waveOverride || probe.wave;

  const activeHash = customCommitActive
    ? COMMIT_SAMPLES[commitIdx].hash
    : probe.hash;
  const activeHashNote = customCommitActive
    ? COMMIT_SAMPLES[commitIdx].note
    : probe.hashNote;
  const activeHashUrl = customCommitActive
    ? COMMIT_SAMPLES[commitIdx].url
    : probe.hashUrl;

  const cycleWave = () => {
    const next = WAVE_MODES[(WAVE_MODES.indexOf(currentWave) + 1) % WAVE_MODES.length];
    setWaveOverride(next);
  };

  const triggerGlitch = () => {
    setGlitch(true);
    setTimeout(() => setGlitch(false), 320);
  };

  const cycleCommit = () => {
    setCustomCommitActive(true);
    setCommitIdx((prev) => (prev + 1) % COMMIT_SAMPLES.length);
  };

  const handleSelectProbe = (key) => {
    setActiveProbe(key);
    setWaveOverride(null);
    setCustomCommitActive(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("sanvi.naik0103@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderWaveformPath = () => {
    if (glitch) {
      return "M0 24 L 35 24 L 48 4 L 58 44 L 68 8 L 78 40 L 90 24 L 140 24 L 152 6 L 160 42 L 172 24 L 220 24";
    }
    if (currentWave === "SQUARE") {
      return "M0 36 H 24 V 12 H 54 V 36 H 84 V 12 H 114 V 36 H 144 V 12 H 174 V 36 H 204 V 12 H 220";
    }
    if (currentWave === "CDC_CHUNKS") {
      return "M0 38 V 14 H 38 V 38 H 44 V 10 H 102 V 38 H 108 V 18 H 134 V 38 H 140 V 8 H 196 V 38 H 202 V 16 H 220";
    }
    return "M0 24 Q 15 4, 30 24 T 60 24 T 90 24 T 120 24 T 150 24 T 180 24 T 210 24 T 220 24";
  };

  return (
    <section
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--border)" }}
    >
      {/* 30° Isometric CAD Blueprint Mesh */}
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Top-aligned 12-column grid for balanced visual weight */}
      <div className="relative mx-auto grid max-w-5xl items-start gap-10 px-6 pt-14 pb-16 md:grid-cols-12 md:pt-20 md:pb-24">
        {/* Left Column: Editorial Typography & Tactile Bio */}
        <div className="md:col-span-7">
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

          {/* Display Name + Animated Signature Stroke */}
          <div className="group relative inline-block">
            <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">
              SANVI NAIK
            </h1>
            <svg
              viewBox="0 0 320 14"
              fill="none"
              className="mt-1 w-48 transition-transform duration-300 group-hover:scale-x-105 sm:w-72"
              aria-hidden="true"
            >
              <path
                d="M2 10C85 3 210 2 318 9"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-draw-stroke"
              />
            </svg>
          </div>

          <p className="font-display mt-6 max-w-xl text-xl font-semibold sm:text-2xl">
            Electronics by degree, software by stubborn habit. Curious by
            nature, building by choice.
          </p>

          {/* Interactive Bio with Keyword X-Ray Probes */}
          <div
            className="mt-4 max-w-xl space-y-3.5 text-base leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            <p>
              I&apos;ve been coding since 8th grade, and what started as
              curiosity has grown into a long-standing fascination with
              understanding how things work and figuring out how to build them
              myself. From experimenting with ideas to working on complex
              systems, I&apos;ve always found myself drawn to the process of
              breaking problems down and bringing solutions to life.
            </p>
            <p>
              Currently a second-year Electronics Engineering undergraduate at
              VJTI, contributing to{" "}
              <button
                type="button"
                onMouseEnter={() => handleSelectProbe("fineract")}
                onClick={() => handleSelectProbe("fineract")}
                className="cursor-crosshair border-b border-dashed font-medium transition-colors"
                style={{
                  color:
                    activeProbe === "fineract" ? "var(--accent)" : "var(--ink)",
                  borderColor:
                    activeProbe === "fineract"
                      ? "var(--accent)"
                      : "var(--muted)",
                }}
              >
                Apache Fineract
              </button>
              , building{" "}
              <button
                type="button"
                onMouseEnter={() => handleSelectProbe("aigit")}
                onClick={() => handleSelectProbe("aigit")}
                className="cursor-crosshair border-b border-dashed font-medium transition-colors"
                style={{
                  color:
                    activeProbe === "aigit" ? "var(--accent)" : "var(--ink)",
                  borderColor:
                    activeProbe === "aigit" ? "var(--accent)" : "var(--muted)",
                }}
              >
                AI-Git
              </button>
              , and exploring research at{" "}
              <button
                type="button"
                onMouseEnter={() => handleSelectProbe("brainchain")}
                onClick={() => handleSelectProbe("brainchain")}
                className="cursor-crosshair border-b border-dashed font-medium transition-colors"
                style={{
                  color:
                    activeProbe === "brainchain"
                      ? "var(--accent)"
                      : "var(--ink)",
                  borderColor:
                    activeProbe === "brainchain"
                      ? "var(--accent)"
                      : "var(--muted)",
                }}
              >
                BrainChain Systems
              </button>
              .
            </p>
          </div>

          {/* Primary Action Links + Copy Email Pill */}
          <div className="mt-8 flex flex-wrap items-center gap-4 font-mono-tech text-xs uppercase tracking-wider">
            <a
              href="https://github.com/sanvinaik"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border-b pb-1 font-medium transition-opacity hover:opacity-70"
              style={{ borderColor: "var(--ink)" }}
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://www.linkedin.com/in/sanvinaik/"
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
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 font-medium uppercase transition-opacity hover:opacity-80"
              style={{
                borderColor: copied ? "var(--accent)" : "var(--border)",
                backgroundColor: "var(--bg)",
                color: copied ? "var(--accent)" : "var(--muted)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied to Clipboard
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Email
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Lab Bench Control Panel */}
        <div className="md:col-span-5">
          <div
            className="rounded-lg border p-5 shadow-sm"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {/* Panel Header + Reset Probe */}
            <div
              className="flex items-center justify-between border-b pb-3 font-mono-tech text-[11px]"
              style={{ borderColor: "var(--border)", color: "var(--muted)" }}
            >
              <span
                className="truncate font-medium"
                style={{ color: "var(--ink)" }}
              >
                {probe.label}
              </span>
              <div className="flex items-center gap-2">
                {activeProbe !== "default" && (
                  <button
                    type="button"
                    onClick={() => handleSelectProbe("default")}
                    className="cursor-pointer underline hover:opacity-75"
                    style={{ color: "var(--accent)" }}
                  >
                    RESET
                  </button>
                )}
                <span className="flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: "var(--accent)" }}
                  />
                  LIVE
                </span>
              </div>
            </div>

            {/* Interactive Oscilloscope */}
            <div className="my-4">
              <div className="mb-2 flex items-center justify-between font-mono-tech text-[11px]">
                <span style={{ color: "var(--muted)" }}>
                  TRACE // {currentWave}
                </span>
                <button
                  type="button"
                  onClick={cycleWave}
                  className="cursor-pointer underline hover:opacity-75"
                  style={{ color: "var(--accent)" }}
                >
                  MODE: {currentWave} ↻
                </button>
              </div>

              <div
                onClick={triggerGlitch}
                title="Click oscilloscope screen to inject transient signal spike"
                className="flex h-16 cursor-crosshair items-center justify-center rounded border px-3 transition-colors"
                style={{
                  borderColor: glitch ? "var(--accent)" : "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <svg
                  viewBox="0 0 220 48"
                  className="h-10 w-full overflow-visible"
                >
                  <line
                    x1="0"
                    y1="24"
                    x2="220"
                    y2="24"
                    stroke="var(--border)"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <path
                    d={renderWaveformPath()}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Live Commit / Chunk Hash Inspector */}
            <div className="space-y-2.5 font-mono-tech text-xs">
              <div
                className="rounded border px-3 py-2"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--muted)" }}>COMMIT / CAS</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={activeHashUrl}
                      target={
                        activeHashUrl.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        activeHashUrl.startsWith("http")
                          ? "noreferrer"
                          : undefined
                      }
                      className="font-medium underline underline-offset-2 hover:opacity-75"
                      style={{ color: "var(--ink)" }}
                    >
                      {activeHash} ↗
                    </a>
                    <button
                      type="button"
                      onClick={cycleCommit}
                      title="Cycle recent commits & chunk digests"
                      className="cursor-pointer px-1 font-bold hover:opacity-75"
                      style={{ color: "var(--accent)" }}
                    >
                      ↻
                    </button>
                  </div>
                </div>
                <p
                  className="mt-1 truncate text-[11px]"
                  style={{ color: "var(--muted)" }}
                  title={activeHashNote}
                >
                  {activeHashNote}
                </p>
              </div>

              {/* Expandable Status Strip */}
              <div
                onClick={() => setStatusExpanded(!statusExpanded)}
                className="cursor-pointer rounded border px-3 py-2 transition-colors"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--muted)" }}>TELEMETRY</span>
                  <span className="font-medium">
                    {probe.statusSummary} {statusExpanded ? "▴" : "▾"}
                  </span>
                </div>
                {statusExpanded && (
                  <p
                    className="mt-1.5 border-t pt-1.5 text-[11px] leading-relaxed"
                    style={{
                      borderColor: "var(--border)",
                      color: "var(--muted)",
                    }}
                  >
                    {probe.statusDetail}
                  </p>
                )}
              </div>

              {/* Active Process Log */}
              <div
                className="flex items-start gap-2 rounded border px-3 py-2 text-[11px]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--muted)",
                }}
              >
                <Terminal
                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--accent)" }}
                />
                <span className="leading-snug">
                  <strong style={{ color: "var(--ink)" }}>PROC:</strong>{" "}
                  {probe.proc}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}