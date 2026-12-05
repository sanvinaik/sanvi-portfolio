import { ArrowUpRight, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-16 pb-14 md:pt-24 md:pb-20">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-xs"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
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
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl">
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

      <p className="font-display mt-6 max-w-2xl text-xl font-semibold sm:text-2xl">
        Electronics by degree, software by stubborn habit. Curious by nature,
        building by choice.
      </p>

      <p
        className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
        style={{ color: "var(--muted)" }}
      >
        I&apos;m a second-year Electronics Engineering undergrad at VJTI who has
        been writing code since I was a kid—mostly breaking systems down,
        building them from scratch, and losing track of time over hard backend
        and retrieval problems. Currently contributing to{" "}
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
    </section>
  );
}